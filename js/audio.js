// AURA DRIVE — lightweight procedural audio (WebAudio, no external files).
export class GameAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.running = false;
    this.nodes = null;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.7;
      master.connect(ctx.destination);
      this.master = master;

      // --- engine ---
      const engGain = ctx.createGain();
      engGain.gain.value = 0;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 500; lp.Q.value = 0.8;
      engGain.connect(lp); lp.connect(master);

      const oscs = [];
      for (const [type, gain, mult] of [['sawtooth', 0.5, 1], ['square', 0.22, 2.01], ['sine', 0.6, 0.5]]) {
        const o = ctx.createOscillator();
        o.type = type; o.frequency.value = 40 * mult;
        const g = ctx.createGain(); g.gain.value = gain;
        o.connect(g); g.connect(engGain); o.start();
        oscs.push({ o, g, mult });
      }
      // exhaust growl (filtered noise)
      const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const makeNoise = (type, freq, q, gain) => {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf; src.loop = true;
        const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
        const g = ctx.createGain(); g.gain.value = gain;
        src.connect(f); f.connect(g); g.connect(master); src.start();
        return { f, g };
      };
      const growl = makeNoise('bandpass', 170, 0.7, 0.0);
      const wind = makeNoise('bandpass', 800, 0.5, 0.0);
      const skid = makeNoise('highpass', 1700, 0.6, 0.0);
      const rain = makeNoise('highpass', 3200, 0.4, 0.0);

      this.nodes = { engGain, lp, oscs, growl, wind, skid, rain };
      return true;
    } catch (e) {
      return false;
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.7, this.ctx.currentTime, 0.05);
  }

  setEnginePreset(sound = {}) {
    if (!this.nodes) return;
    this.preset = { base: sound.base ?? 36, note: sound.note ?? 0.5, growl: sound.growl ?? 0.5, type: sound.type || 'v6' };
  }

  setActive(active) {
    this.running = active;
    if (!this.nodes) return;
    const t = this.ctx.currentTime;
    if (!active) {
      this.nodes.engGain.gain.setTargetAtTime(0, t, 0.08);
      this.nodes.growl.g.gain.setTargetAtTime(0, t, 0.08);
      this.nodes.wind.g.gain.setTargetAtTime(0, t, 0.08);
      this.nodes.skid.g.gain.setTargetAtTime(0, t, 0.08);
      this.nodes.rain.g.gain.setTargetAtTime(0, t, 0.08);
    }
  }

  update(state) {
    if (!this.nodes || !this.running || this.paused) return;
    const { rpm, redline, idle, throttle, speedKmh, slip, offRoad, wet } = state;
    const n = this.nodes;
    const t = this.ctx.currentTime;
    const p = this.preset || { base: 36, note: 0.5, growl: 0.5, type: 'v6' };
    const base = (rpm / 60) * p.note * 2;
    n.oscs.forEach(({ o, mult }) => {
      o.frequency.setTargetAtTime(base * mult + 8, t, 0.035);
    });
    const load = Math.min(1, throttle * 0.85 + (rpm - idle) / (redline - idle) * 0.35);
    n.engGain.gain.setTargetAtTime(0.035 + load * 0.115, t, 0.05);
    n.lp.frequency.setTargetAtTime(320 + rpm * 0.32 + throttle * 2200, t, 0.06);
    n.growl.g.gain.setTargetAtTime(0.015 + load * 0.075 * p.growl, t, 0.06);
    n.growl.f.frequency.setTargetAtTime(110 + rpm * 0.045, t, 0.08);
    n.wind.g.gain.setTargetAtTime(Math.min(0.1, (speedKmh / 240) ** 2 * 0.09 + offRoad * Math.min(0.06, speedKmh / 1200)), t, 0.1);
    n.wind.f.frequency.setTargetAtTime(500 + speedKmh * 4, t, 0.1);
    n.skid.g.gain.setTargetAtTime(Math.min(0.16, slip * 0.2), t, 0.05);
    n.rain.g.gain.setTargetAtTime(wet ? 0.028 : 0, t, 0.2);
  }

  thud(intensity = 1) {
    if (!this.ctx || this.muted) return;
    try {
      const ctx = this.ctx, t = ctx.currentTime;
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(Math.min(0.5, 0.18 * intensity), t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.25);
    } catch (e) { /* ignore */ }
  }

  blip(freq = 660, dur = 0.07, vol = 0.08) {
    if (!this.ctx || this.muted) return;
    try {
      const ctx = this.ctx, t = ctx.currentTime;
      const o = ctx.createOscillator(); o.type = 'triangle';
      o.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) { /* ignore */ }
  }
}
