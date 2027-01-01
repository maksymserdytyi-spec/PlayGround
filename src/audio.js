/* ------------------------------------------------------------------ */
/*  Tiny WebAudio engine + UI blips (no external assets)               */
/* ------------------------------------------------------------------ */
export class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.master = null;
    this.engine = null;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.55 : 0;
      this.master.connect(this.ctx.destination);
      return true;
    } catch {
      this.ctx = null;
      return false;
    }
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.enabled ? 0.55 : 0, this.ctx.currentTime, 0.03);
    }
  }

  /* ---------------- engine ---------------- */
  startEngine() {
    if (!this.ensure() || this.engine) return;
    const c = this.ctx;
    const o1 = c.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 55;
    const o2 = c.createOscillator(); o2.type = 'square'; o2.frequency.value = 27;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 340; f.Q.value = 1.4;
    const g = c.createGain(); g.gain.value = 0;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.master);
    o1.start(); o2.start();
    this.engine = { o1, o2, f, g };
  }

  setEngine(speedPct, throttle, offroad = false, boosting = false) {
    if (!this.engine || !this.ctx) return;
    const t = this.ctx.currentTime;
    const e = this.engine;
    const pct = Math.max(0, Math.min(1.15, speedPct));
    const base = 46 + pct * 150 + (boosting ? 32 : 0) + (offroad ? Math.sin(t * 36) * 5 : 0);
    e.o1.frequency.setTargetAtTime(base, t, 0.06);
    e.o2.frequency.setTargetAtTime(base * 0.5, t, 0.08);
    e.f.frequency.setTargetAtTime(280 + pct * 1100 + (boosting ? 700 : 0), t, 0.08);
    const vol = 0.05 + 0.07 * Math.abs(throttle) + pct * 0.055 + (boosting ? 0.04 : 0);
    e.g.gain.setTargetAtTime(vol, t, 0.08);
  }

  stopEngine() {
    if (!this.engine || !this.ctx) return;
    this.engine.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
  }

  /* ---------------- one-shots ---------------- */
  tone(freq, dur = 0.12, type = 'triangle', vol = 0.12, slideTo = null, delay = 0) {
    if (!this.ensure() || !this.enabled) return;
    try {
      const c = this.ctx, t = c.currentTime + delay;
      const o = c.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + 0.03);
    } catch { /* ignore */ }
  }

  click() { this.tone(620, 0.06, 'triangle', 0.08); }
  select() { this.tone(440, 0.07, 'triangle', 0.09); this.tone(660, 0.09, 'triangle', 0.08, null, 0.05); }
  deny() { this.tone(210, 0.16, 'square', 0.07, 150); }
  coin() { this.tone(880, 0.09, 'triangle', 0.11); this.tone(1320, 0.18, 'triangle', 0.1, null, 0.07); }
  nitro() { this.tone(120, 0.5, 'sawtooth', 0.14, 760); }
  bump() { this.tone(95, 0.14, 'square', 0.1, 55); }
  countdown(go) {
    if (go) { this.tone(880, 0.5, 'square', 0.16); this.tone(1320, 0.6, 'triangle', 0.1, null, 0.02); }
    else this.tone(440, 0.18, 'square', 0.14);
  }
  finish(place) {
    const seq = place === 1 ? [523, 659, 784, 1046] : place <= 3 ? [440, 554, 659] : [392, 330];
    seq.forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.12, null, i * 0.11));
  }
}
