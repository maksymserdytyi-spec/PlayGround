/* Procedural WebAudio soundscape: city ambience, quadcopter buzz, SFX. */

export class AudioSys {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.buzzGain = null;
    this.buzzOsc = [];
    this.buzzFilter = null;
    this.muted = false;
    this._buzzLevel = 0;
    this._buzzPitch = 1;
  }

  ensure() {
    if (this.ctx) { this.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.9;
      master.connect(ctx.destination);
      this.master = master;

      // 2.5 s of white noise, reused for every noisy effect
      const len = Math.floor(ctx.sampleRate * 2.5);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;

      // --- ambience: soft filtered city rumble
      const amb = ctx.createBufferSource();
      amb.buffer = buf; amb.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; lp.Q.value = 0.4;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 45;
      const ag = ctx.createGain(); ag.gain.value = 0.075;
      amb.connect(lp).connect(hp).connect(ag).connect(master);
      amb.start();
      // distant traffic hum
      for (const [f, g] of [[52, 0.014], [78, 0.008], [104, 0.004]]) {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        const og = ctx.createGain(); og.gain.value = g;
        const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08 + Math.random() * 0.1;
        const lg = ctx.createGain(); lg.gain.value = g * 0.45;
        lfo.connect(lg).connect(og.gain); lfo.start();
        o.connect(og).connect(master); o.start();
      }

      // --- quadcopter buzz (gain driven per frame)
      const bg = ctx.createGain(); bg.gain.value = 0;
      const bf = ctx.createBiquadFilter(); bf.type = 'lowpass'; bf.frequency.value = 900; bf.Q.value = 2.2;
      bf.connect(bg).connect(master);
      for (const [f, type, g] of [[92, 'sawtooth', 0.55], [139, 'sawtooth', 0.3], [185, 'square', 0.12]]) {
        const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
        const og = ctx.createGain(); og.gain.value = g;
        const lfo = ctx.createOscillator(); lfo.frequency.value = 11.5;
        const lg = ctx.createGain(); lg.gain.value = 0.16;
        lfo.connect(lg).connect(og.gain); lfo.start();
        o.connect(og).connect(bf); o.start();
        this.buzzOsc.push({ osc: o, base: f, mul: 1 });
      }
      this.buzzGain = bg; this.buzzFilter = bf;
    } catch (e) { /* audio is optional */ }
  }

  resume() { try { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); } catch (e) { /* ignore */ } }

  setMuted(m) {
    this.muted = !!m;
    if (this.master) { try { this.master.gain.setTargetAtTime(this.muted ? 0 : 0.9, this.ctx.currentTime, 0.03); } catch (e) { /* */ } }
  }

  /** Continuous rotor sound. level 0..1, pitch multiplier, boost 0..1 */
  setBuzz(level, pitch = 1, boost = 0) {
    this._buzzLevel = level;
    if (!this.ctx || !this.buzzGain) return;
    try {
      const t = this.ctx.currentTime;
      this.buzzGain.gain.setTargetAtTime(Math.min(0.5, level * 0.26), t, 0.07);
      if (Math.abs(pitch - this._buzzPitch) > 0.01) {
        this._buzzPitch = pitch;
        for (const b of this.buzzOsc) b.osc.frequency.setTargetAtTime(b.base * pitch, t, 0.08);
        this.buzzFilter.frequency.setTargetAtTime(780 + boost * 900, t, 0.08);
      }
    } catch (e) { /* */ }
  }

  _noise(dur, { type = 'lowpass', f0 = 1200, f1 = 200, q = 0.8, gain = 0.4, when = 0 } = {}) {
    if (!this.ctx || !this.master) return;
    try {
      const ctx = this.ctx, t = ctx.currentTime + when;
      const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
      const filt = ctx.createBiquadFilter(); filt.type = type; filt.Q.value = q;
      filt.frequency.setValueAtTime(Math.max(30, f0), t);
      filt.frequency.exponentialRampToValueAtTime(Math.max(25, f1), t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + Math.min(0.02, dur * 0.2));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filt).connect(g).connect(this.master);
      src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.06);
    } catch (e) { /* */ }
  }

  _tone(freq, dur, { type = 'sine', gain = 0.18, when = 0, f1 = null } = {}) {
    if (!this.ctx || !this.master) return;
    try {
      const ctx = this.ctx, t = ctx.currentTime + when;
      const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.master);
      o.start(t); o.stop(t + dur + 0.05);
    } catch (e) { /* */ }
  }

  click() { this._tone(660, 0.07, { type: 'triangle', gain: 0.1 }); this._tone(990, 0.06, { type: 'triangle', gain: 0.06, when: 0.04 }); }
  step(sprint) { this._noise(0.085, { type: 'bandpass', f0: sprint ? 950 : 700, f1: 380, q: 1.4, gain: sprint ? 0.13 : 0.07 }); }
  hide() { this._tone(520, 0.22, { type: 'sine', gain: 0.09, f1: 330 }); this._noise(0.28, { type: 'bandpass', f0: 420, f1: 240, q: 1.2, gain: 0.07 }); }
  alert() { this._tone(1320, 0.07, { type: 'square', gain: 0.06 }); this._tone(1320, 0.07, { type: 'square', gain: 0.05, when: 0.11 }); }
  spotted() { this._tone(880, 0.11, { type: 'sawtooth', gain: 0.07 }); this._tone(1175, 0.16, { type: 'sawtooth', gain: 0.07, when: 0.1 }); }
  ping() { this._tone(1560, 0.16, { type: 'sine', gain: 0.06, f1: 1240 }); }
  armBeep(rate = 1) { this._tone(1500 + rate * 500, 0.07, { type: 'square', gain: 0.09 }); }
  hurt() { this._tone(180, 0.2, { type: 'sawtooth', gain: 0.16, f1: 90 }); this._noise(0.16, { type: 'lowpass', f0: 900, f1: 200, gain: 0.2 }); }
  explosion(dist = 0) {
    const att = Math.max(0.08, 1 - dist / 62);
    this._noise(1.5, { type: 'lowpass', f0: 2400, f1: 70, q: 0.9, gain: 0.66 * att });
    this._noise(0.3, { type: 'highpass', f0: 1800, f1: 600, gain: 0.3 * att });
    this._tone(88, 0.85, { type: 'sine', gain: 0.7 * att, f1: 28 });
  }
  win() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this._tone(f, 0.34, { type: 'triangle', gain: 0.13, when: i * 0.11 })); }
  lose() { [392, 329.6, 261.6, 196].forEach((f, i) => this._tone(f, 0.42, { type: 'sawtooth', gain: 0.085, when: i * 0.14 })); }
}
