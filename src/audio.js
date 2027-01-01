/* Tiny procedural WebAudio layer: engine hum, horn, stop chime and collision thud.
   Everything is generated in the browser, so there are no extra assets to load. */
export class GameAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.engine = null;
    this.engineFilter = null;
  }

  init() {
    if (!this.enabled) return;
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.enabled ? 0.85 : 0;
      this.master.connect(ctx.destination);
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch (e) {
      this.ctx = null;
    }
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) {
      this.stopEngine();
      if (this.master) this.master.gain.value = 0;
    } else {
      this.init();
      if (this.master) this.master.gain.value = 0.85;
    }
  }

  startEngine() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx || this.engine) return;
    try {
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      sub.type = 'triangle';
      osc.frequency.value = 48;
      sub.frequency.value = 24;
      filter.type = 'lowpass';
      filter.frequency.value = 240;
      filter.Q.value = 2.2;
      gain.gain.value = 0;
      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      osc.start();
      sub.start();
      this.engine = { osc, sub, gain };
      this.engineFilter = filter;
    } catch (e) { /* audio is optional */ }
  }

  updateEngine(ratio, throttle, moving) {
    if (!this.engine || !this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const r = Math.max(0, Math.min(1, ratio));
      const freq = 46 + r * 92 + (throttle ? 10 : 0);
      this.engine.osc.frequency.setTargetAtTime(freq, t, 0.08);
      this.engine.sub.frequency.setTargetAtTime(freq * 0.5, t, 0.08);
      this.engineFilter.frequency.setTargetAtTime(200 + r * 520 + (throttle ? 160 : 0), t, 0.1);
      const vol = moving ? 0.028 + r * 0.035 + (throttle ? 0.015 : 0) : 0.012;
      this.engine.gain.gain.setTargetAtTime(vol, t, 0.14);
    } catch (e) { /* ignore */ }
  }

  stopEngine() {
    if (!this.engine) return;
    try {
      const t = this.ctx.currentTime;
      this.engine.gain.gain.setTargetAtTime(0, t, 0.06);
      const eng = this.engine;
      this.engine = null;
      setTimeout(() => { try { eng.osc.stop(); eng.sub.stop(); } catch (e) {} }, 300);
    } catch (e) { this.engine = null; }
  }

  tone(freq, dur, vol, type, when = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const ctx = this.ctx, t0 = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain); gain.connect(this.master);
      osc.start(t0); osc.stop(t0 + dur + 0.03);
    } catch (e) { /* ignore */ }
  }

  horn() {
    this.tone(392, 0.42, 0.09, 'sawtooth');
    this.tone(494, 0.42, 0.065, 'square');
    this.tone(587, 0.38, 0.035, 'triangle');
  }

  chime() {
    this.tone(660, 0.24, 0.09, 'sine', 0);
    this.tone(880, 0.32, 0.09, 'sine', 0.11);
    this.tone(1174, 0.4, 0.06, 'sine', 0.22);
  }

  coin() {
    this.tone(988, 0.12, 0.055, 'square', 0);
    this.tone(1318, 0.2, 0.055, 'square', 0.07);
  }

  thud() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const ctx = this.ctx, t0 = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.24);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
      const src = ctx.createBufferSource(); src.buffer = buf;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 320;
      const g = ctx.createGain(); g.gain.value = 0.32;
      src.connect(f); f.connect(g); g.connect(this.master); src.start(t0);
    } catch (e) { /* ignore */ }
  }

  ui() { this.tone(720, 0.06, 0.035, 'triangle'); }
}
