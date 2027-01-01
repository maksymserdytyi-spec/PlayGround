import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/*  Deterministic RNG + tiny procedural helpers                        */
/* ------------------------------------------------------------------ */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2(x, y, seed = 0) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function valueNoise(x, y, seed = 0) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed), b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed), d = hash2(xi + 1, yi + 1, seed);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

export function fbm(x, y, octaves = 4, seed = 0, lacunarity = 2, gain = 0.5) {
  let s = 0, amp = 0.5, f = 1, norm = 0;
  for (let i = 0; i < octaves; i++) {
    s += amp * valueNoise(x * f, y * f, seed + i * 17);
    norm += amp; amp *= gain; f *= lacunarity;
  }
  return s / norm;
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function finish(canvas, { repeat = true, srgb = true, anisotropy = 8 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (repeat) { tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; }
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function hsl(h, s, l, a = 1) { return `hsla(${h},${s}%,${l}%,${a})`; }

/* ------------------------------------------------------------------ */
/*  Dirt road surface (U = across track, V = along)                    */
/* ------------------------------------------------------------------ */
export function makeRoadTextures(anisotropy = 8) {
  const W = 512, H = 1024;
  const c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  const d = img.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H;
      // periodic noise in v so the tile repeats smoothly along the road
      const nx = Math.cos(v * Math.PI * 2), ny = Math.sin(v * Math.PI * 2);
      const n1 = fbm(x * 0.025, y * 0.018 + nx * 0.3, 4, 11);
      const n2 = fbm(x * 0.09 + ny * 0.4, y * 0.065, 3, 23);
      const fine = hash2(x, y, 5);
      // packed earth with darker damp ruts around wheel lines
      const rut = Math.exp(-Math.pow((u - 0.305) / 0.052, 2)) + Math.exp(-Math.pow((u - 0.695) / 0.052, 2));
      const centerRidge = Math.exp(-Math.pow((u - 0.5) / 0.07, 2));
      const edge = Math.min(1, Math.min(u, 1 - u) / 0.12);
      let r = 118 + n1 * 52 + n2 * 26 + fine * 16;
      let g = 88 + n1 * 42 + n2 * 22 + fine * 14;
      let b = 58 + n1 * 30 + n2 * 16 + fine * 10;
      const dark = rut * (0.22 + n2 * 0.12);
      const edgeMoss = (1 - edge) * 0.5;
      r = r * (1 - dark) * (1 - edgeMoss * 0.58) + 8 * edgeMoss;
      g = g * (1 - dark) * (1 - edgeMoss * 0.35) + 22 * edgeMoss;
      b = b * (1 - dark) * (1 - edgeMoss * 0.5) + 9 * edgeMoss;
      r += centerRidge * 12; g += centerRidge * 9; b += centerRidge * 5;
      if (rut > 0.45) { r += 12; g += 10; b += 8; } // pale dust in ruts
      const i = (y * W + x) * 4;
      d[i] = Math.max(0, Math.min(255, r));
      d[i + 1] = Math.max(0, Math.min(255, g));
      d[i + 2] = Math.max(0, Math.min(255, b));
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const rnd = mulberry32(4411);
  // damp patches
  for (let i = 0; i < 26; i++) {
    const x = rnd() * W, y = rnd() * H, rx = 14 + rnd() * 42, ry = 8 + rnd() * 26;
    for (const oy of [-H, 0, H]) {
      const g = ctx.createRadialGradient(x, y + oy, 0, x, y + oy, rx);
      g.addColorStop(0, 'rgba(35,26,18,0.34)'); g.addColorStop(1, 'rgba(35,26,18,0)');
      ctx.save(); ctx.translate(x, y + oy); ctx.scale(1, ry / rx); ctx.translate(-x, -(y + oy));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y + oy, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
  }
  // scattered pebbles
  for (let i = 0; i < 520; i++) {
    const x = 18 + rnd() * (W - 36), y = rnd() * H, r = 0.8 + rnd() * 3.4;
    const hue = 28 + rnd() * 22, li = 28 + rnd() * 34;
    for (const oy of [-H, 0, H]) {
      ctx.fillStyle = hsl(hue, 16 + rnd() * 12, li, 0.72);
      ctx.beginPath(); ctx.ellipse(x, y + oy, r * (1 + rnd() * 0.7), r * 0.62, rnd() * 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,235,205,0.22)';
      ctx.beginPath(); ctx.ellipse(x - r * 0.25, y + oy - r * 0.25, r * 0.55, r * 0.28, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  // fallen jungle leaves
  for (let i = 0; i < 120; i++) {
    const x = 22 + rnd() * (W - 44), y = rnd() * H, len = 4 + rnd() * 9, wid = len * (0.28 + rnd() * 0.2), rot = rnd() * Math.PI;
    const colors = ['rgba(94,112,42,0.8)', 'rgba(148,105,38,0.82)', 'rgba(62,92,34,0.8)', 'rgba(180,131,42,0.75)', 'rgba(86,58,28,0.85)'];
    for (const oy of [-H, 0, H]) {
      ctx.save(); ctx.translate(x, y + oy); ctx.rotate(rot);
      ctx.fillStyle = colors[(i + (rnd() * 5 | 0)) % colors.length];
      ctx.beginPath(); ctx.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(30,24,12,0.35)'; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(len, 0); ctx.stroke();
      ctx.restore();
    }
  }
  // twigs
  ctx.lineCap = 'round';
  for (let i = 0; i < 35; i++) {
    const x = 20 + rnd() * (W - 40), y = rnd() * H, l = 8 + rnd() * 22, a = rnd() * Math.PI;
    ctx.strokeStyle = 'rgba(48,34,20,0.75)'; ctx.lineWidth = 1 + rnd() * 2;
    for (const oy of [-H, 0, H]) {
      ctx.beginPath(); ctx.moveTo(x, y + oy); ctx.lineTo(x + Math.cos(a) * l, y + oy + Math.sin(a) * l); ctx.stroke();
    }
  }
  const map = finish(c, { anisotropy });

  // bump map (grayscale, slightly blurred version of features)
  const bc = makeCanvas(256, 512), bctx = bc.getContext('2d');
  const bimg = bctx.createImageData(256, 512), bd = bimg.data;
  for (let y = 0; y < 512; y++) for (let x = 0; x < 256; x++) {
    const n = fbm(x * 0.06, y * 0.04, 3, 77) * 0.6 + hash2(x, y, 9) * 0.4;
    const v = 90 + n * 120;
    const i = (y * 256 + x) * 4; bd[i] = bd[i + 1] = bd[i + 2] = v; bd[i + 3] = 255;
  }
  bctx.putImageData(bimg, 0, 0);
  const bump = finish(bc, { srgb: false, anisotropy: 4 });
  return { map, bump };
}

/* ------------------------------------------------------------------ */
/*  Ground moss / jungle floor                                         */
/* ------------------------------------------------------------------ */
export function makeGroundTexture(anisotropy = 8) {
  const S = 512, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    // periodic coordinates blending to hide seams
    const nx = Math.cos((x / S) * Math.PI * 2), ny = Math.sin((x / S) * Math.PI * 2);
    const n1 = fbm(x * 0.02 + nx, y * 0.02 + ny, 4, 31);
    const n2 = fbm(x * 0.08 + ny, y * 0.08 + nx, 3, 67);
    const f = hash2(x, y, 3);
    let r = 24 + n1 * 34 + n2 * 24 + f * 10;
    let g = 44 + n1 * 62 + n2 * 36 + f * 16;
    let b = 20 + n1 * 24 + n2 * 16 + f * 6;
    const moss = Math.max(0, n2 - 0.52) * 2.2;
    r = r * (1 - moss * 0.3) + 50 * moss; g += 30 * moss; b += 6 * moss;
    const i = (y * S + x) * 4;
    d[i] = Math.min(255, r); d[i + 1] = Math.min(255, g); d[i + 2] = Math.min(255, b); d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const rnd = mulberry32(909);
  for (let i = 0; i < 240; i++) {
    const x = rnd() * S, y = rnd() * S, l = 3 + rnd() * 6, a = rnd() * 6.3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = rnd() > 0.55 ? 'rgba(82,116,40,0.6)' : (rnd() > 0.5 ? 'rgba(122,84,34,0.55)' : 'rgba(12,36,16,0.55)');
    ctx.beginPath(); ctx.ellipse(0, 0, l, l * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  return finish(c, { anisotropy });
}

/* ------------------------------------------------------------------ */
/*  Bark, rock, foliage                                                */
/* ------------------------------------------------------------------ */
export function makeBarkTexture(anisotropy = 4) {
  const W = 256, H = 512, c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ridge = Math.sin((x + Math.sin(y * 0.03) * 9) * 0.23) * 0.5 + 0.5;
    const n = fbm(x * 0.07, y * 0.015, 4, 7);
    const fine = hash2(x, y, 8);
    const v = 0.32 + ridge * 0.25 + n * 0.34 + fine * 0.1;
    const moss = Math.max(0, fbm(x * 0.025, y * 0.01, 3, 44) - 0.55) * 2.4;
    const i = (y * W + x) * 4;
    d[i] = Math.min(255, (78 * v + 40) + moss * 6);
    d[i + 1] = Math.min(255, (64 * v + 36) + moss * 52);
    d[i + 2] = Math.min(255, (48 * v + 25) + moss * 12);
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finish(c, { anisotropy });
}

export function makeRockTexture(anisotropy = 4) {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const n1 = fbm(x * 0.03, y * 0.03, 4, 13);
    const n2 = fbm(x * 0.11, y * 0.11, 3, 51);
    const crack = Math.abs(fbm(x * 0.02, y * 0.02, 3, 99) - 0.5) < 0.014 ? 0.55 : 1;
    const moss = Math.max(0, fbm(x * 0.018, y * 0.018, 3, 41) - 0.56) * 3.4;
    let v = (0.5 + n1 * 0.36 + n2 * 0.22) * crack;
    let r = 118 * v, g = 118 * v, b = 108 * v;
    g += moss * 56; r += moss * 10; b += moss * 8;
    const i = (y * S + x) * 4;
    d[i] = Math.min(255, r); d[i + 1] = Math.min(255, g); d[i + 2] = Math.min(255, b); d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finish(c, { anisotropy });
}

export function makeFoliageTexture(anisotropy = 4) {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.fillStyle = '#3f7d33'; ctx.fillRect(0, 0, S, S);
  const rnd = mulberry32(761);
  for (let i = 0; i < 520; i++) {
    const x = rnd() * S, y = rnd() * S, l = 4 + rnd() * 12, a = rnd() * 6.3;
    const lgt = 22 + rnd() * 38;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = `hsla(${86 + rnd() * 40},${42 + rnd() * 22}%,${lgt}%,${0.45 + rnd() * 0.4})`;
    ctx.beginPath(); ctx.ellipse(0, 0, l, l * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  return finish(c, { anisotropy });
}

/* ------------------------------------------------------------------ */
/*  Showroom dais, checkers, banners, plates                           */
/* ------------------------------------------------------------------ */
export function makeDaisTexture() {
  const S = 1024, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const cx = S / 2;
  const g = ctx.createRadialGradient(cx, cx, 20, cx, cx, cx);
  g.addColorStop(0, '#38453f'); g.addColorStop(0.55, '#2a3632'); g.addColorStop(0.9, '#1a2522'); g.addColorStop(1, '#0f1715');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  const rnd = mulberry32(31337);
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = `rgba(${rnd() > 0.5 ? '180,200,180' : '0,0,0'},${rnd() * 0.08})`;
    const r = 4 + rnd() * 26, a = rnd() * 6.3, rr = rnd() * cx;
    ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr, cx + Math.sin(a) * rr, r, 0, 6.3); ctx.fill();
  }
  // concentric rings
  const rings = [[0.97, 10, '#d7b25a'], [0.91, 3, '#1d2b26'], [0.82, 2, '#8a6d32'], [0.62, 6, '#c9a24a'], [0.58, 2, '#1b2a26'], [0.36, 3, '#4ed9c2']];
  for (const [r, w, col] of rings) {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cx, cx * r, 0, 6.3); ctx.stroke();
  }
  // runes & compass ticks
  ctx.save(); ctx.translate(cx, cx);
  for (let i = 0; i < 48; i++) {
    const r0 = cx * (i % 2 ? 0.86 : 0.87), r1 = cx * 0.9;
    ctx.strokeStyle = i % 4 === 0 ? '#f0c765' : '#8f7339'; ctx.lineWidth = i % 4 === 0 ? 5 : 2.5;
    ctx.beginPath(); ctx.moveTo(Math.cos(i / 48 * 6.283) * r0, Math.sin(i / 48 * 6.283) * r0);
    ctx.lineTo(Math.cos(i / 48 * 6.283) * r1, Math.sin(i / 48 * 6.283) * r1); ctx.stroke();
  }
  // tribal glyphs
  ctx.strokeStyle = '#4ed9c2'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * 6.283, r = cx * 0.72;
    ctx.save(); ctx.translate(Math.cos(a) * r, Math.sin(a) * r); ctx.rotate(a + Math.PI / 2);
    ctx.beginPath();
    if (i % 3 === 0) { ctx.moveTo(-12, -12); ctx.lineTo(0, 12); ctx.lineTo(12, -12); ctx.moveTo(-8, 2); ctx.lineTo(8, 2); }
    else if (i % 3 === 1) { ctx.arc(0, 0, 11, 0.4, 5.2); ctx.moveTo(-4, -6); ctx.lineTo(4, 6); }
    else { ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.moveTo(0, -13); ctx.lineTo(0, 13); ctx.moveTo(-8, -8); ctx.lineTo(8, 8); }
    ctx.stroke(); ctx.restore();
  }
  // central emerald emblem
  ctx.strokeStyle = '#e8c25f'; ctx.lineWidth = 5; ctx.beginPath();
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 - Math.PI / 2; const x = Math.cos(a) * cx * 0.53, y = Math.sin(a) * cx * 0.53; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.closePath(); ctx.stroke();
  ctx.restore();
  return finish(c, { repeat: false, anisotropy: 8 });
}

export function makeCheckerTexture(cols = 16, rows = 4) {
  const S = 512, c = makeCanvas(S, 128), ctx = c.getContext('2d');
  const cw = S / cols, ch = 128 / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    ctx.fillStyle = (x + y) % 2 ? '#f4f1e4' : '#121714';
    ctx.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
  }
  return finish(c, { repeat: false });
}

export function makeStartBannerTexture() {
  const W = 1024, H = 200, c = makeCanvas(W, H), ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#102b22'); g.addColorStop(0.5, '#0a1c17'); g.addColorStop(1, '#07120f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // checker edges
  const sq = 25;
  for (let y = 0; y < 2; y++) for (let x = 0; x < 6; x++) {
    ctx.fillStyle = (x + y) % 2 ? '#f5f2df' : '#0b0d0c';
    ctx.fillRect(x * sq, y * sq, sq, sq); ctx.fillRect(W - (x + 1) * sq, y * sq, sq, sq);
    ctx.fillRect(x * sq, H - (y + 1) * sq, sq, sq); ctx.fillRect(W - (x + 1) * sq, H - (y + 1) * sq, sq, sq);
  }
  ctx.strokeStyle = '#d9b553'; ctx.lineWidth = 5; ctx.strokeRect(8, 8, W - 16, H - 16);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 84px Unbounded, Arial Black, sans-serif';
  ctx.fillStyle = '#e9ff6a';
  ctx.shadowColor = 'rgba(200,255,80,0.55)'; ctx.shadowBlur = 20;
  ctx.fillText('ДЖУНГЛІ РАЛІ', W / 2, H / 2 - 14);
  ctx.shadowBlur = 0;
  ctx.font = '700 26px Manrope, Arial, sans-serif';
  ctx.fillStyle = '#f6f2df';
  ctx.fillText('S T A R T   •   F I N I S H', W / 2, H - 38);
  return finish(c, { repeat: false, anisotropy: 8 });
}

export function makeArchBannerTexture() {
  const W = 1024, H = 200, c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = '#271a10'; ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(4);
  for (let i = 0; i < 500; i++) { ctx.fillStyle = `rgba(${rnd() > 0.5 ? '255,220,160' : '0,0,0'},${rnd() * 0.08})`; ctx.fillRect(rnd() * W, rnd() * H, 10 + rnd() * 60, 2 + rnd() * 6); }
  ctx.strokeStyle = '#d1a64a'; ctx.lineWidth = 8; ctx.strokeRect(10, 10, W - 20, H - 20);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 76px Unbounded, Arial Black, sans-serif';
  ctx.fillStyle = '#f2d27a'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10;
  ctx.fillText('ХРАМ ЯГУАРА', W / 2, H / 2 - 10);
  ctx.font = '600 24px Manrope, Arial, sans-serif'; ctx.fillStyle = '#b8e9c8';
  ctx.fillText('ЗАЧАРОВАНІ ДЖУНГЛІ  •  CHECKPOINT', W / 2, H - 38);
  return finish(c, { repeat: false, anisotropy: 8 });
}

export function makeChevronTexture(mirror = false) {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d');
  ctx.fillStyle = '#ffcf33'; ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = '#161616'; ctx.lineWidth = 16;
  for (let i = -2; i < 5; i++) {
    ctx.beginPath();
    if (!mirror) { ctx.moveTo(i * 72, 16); ctx.lineTo(i * 72 + 80, S / 2); ctx.lineTo(i * 72, S - 16); }
    else { ctx.moveTo(S - i * 72, 16); ctx.lineTo(S - i * 72 - 80, S / 2); ctx.lineTo(S - i * 72, S - 16); }
    ctx.stroke();
  }
  ctx.strokeStyle = '#111'; ctx.lineWidth = 14; ctx.strokeRect(7, 7, S - 14, S - 14);
  return finish(c, { repeat: false });
}

export function makePlateTexture(text, bg = '#f2efe2', fg = '#17201c', accent = '#1f5f4a') {
  const W = 512, H = 128, c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = fg; ctx.lineWidth = 8; ctx.strokeRect(7, 7, W - 14, H - 14);
  ctx.fillStyle = accent; ctx.fillRect(16, 16, 54, H - 32);
  ctx.fillStyle = '#ffd95a'; ctx.beginPath(); ctx.arc(43, H / 2, 13, 0, 6.3); ctx.fill();
  ctx.fillStyle = fg; ctx.font = '900 78px Unbounded, Arial Black, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2 + 30, H / 2 + 6);
  return finish(c, { repeat: false, anisotropy: 8 });
}

/* ------------------------------------------------------------------ */
/*  Water, particles, glow sprites                                     */
/* ------------------------------------------------------------------ */
export function makeWaterNormalTexture() {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  const h = (x, y) => fbm(x * 0.035, y * 0.035, 3, 55) + 0.5 * fbm(x * 0.09 + 10, y * 0.09, 2, 56);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = h(x + 1, y) - h(x - 1, y), dy = h(x, y + 1) - h(x, y - 1);
    const nx = -dx * 5, ny = -dy * 5, nz = 1;
    const l = Math.hypot(nx, ny, nz);
    const i = (y * S + x) * 4;
    d[i] = (nx / l * 0.5 + 0.5) * 255; d[i + 1] = (ny / l * 0.5 + 0.5) * 255; d[i + 2] = (nz / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finish(c, { srgb: false });
}

export function makeWaterfallTexture() {
  const W = 256, H = 1024, c = makeCanvas(W, H), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  const rnd = mulberry32(1212);
  // body of water: soft vertical gradient with translucent blue-white streaks
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(190,235,240,0.55)'); g.addColorStop(0.2, 'rgba(140,215,228,0.48)');
  g.addColorStop(0.8, 'rgba(215,245,248,0.62)'); g.addColorStop(1, 'rgba(255,255,255,0.85)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 190; i++) {
    const x = rnd() * W, w = 1 + rnd() * 7, a = 0.12 + rnd() * 0.38, y0 = rnd() * H, len = 60 + rnd() * 520;
    const grd = ctx.createLinearGradient(0, y0, 0, y0 + len);
    grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.3, `rgba(255,255,255,${a})`);
    grd.addColorStop(0.75, `rgba(230,250,255,${a})`); grd.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grd; ctx.fillRect(x, y0, w, len);
    if (y0 + len > H) { ctx.fillRect(x, y0 - H, w, len); }
  }
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.2 + rnd() * 0.55})`;
    ctx.beginPath(); ctx.ellipse(rnd() * W, rnd() * H, 1 + rnd() * 4, 4 + rnd() * 18, 0, 0, 6.3); ctx.fill();
  }
  const t = finish(c, { anisotropy: 4 });
  return t;
}

export function makeMistTexture() {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.45, 'rgba(240,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  const t = finish(c, { repeat: false }); return t;
}

export function makeGlowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,210,110,0.65)') {
  const S = 128, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner); g.addColorStop(0.35, mid); g.addColorStop(1, 'rgba(255,180,60,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  return finish(c, { repeat: false });
}

export function makeFlameTexture() {
  const W = 128, H = 128, c = makeCanvas(W, H), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(W / 2, H * 0.62, 2, W / 2, H * 0.55, H * 0.5);
  g.addColorStop(0, 'rgba(255,255,230,1)'); g.addColorStop(0.25, 'rgba(255,225,120,0.95)');
  g.addColorStop(0.55, 'rgba(255,140,40,0.8)'); g.addColorStop(1, 'rgba(255,60,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(W / 2, 4); ctx.bezierCurveTo(W * 0.86, H * 0.45, W * 0.82, H * 0.9, W / 2, H * 0.95);
  ctx.bezierCurveTo(W * 0.18, H * 0.9, W * 0.14, H * 0.45, W / 2, 4); ctx.fill();
  return finish(c, { repeat: false });
}

export function makeParticleTexture(color = '#fff6cf') {
  const S = 64, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, color); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  return finish(c, { repeat: false });
}

/* ------------------------------------------------------------------ */
/*  Equirectangular sky: blue tropics, sun and dramatic clouds         */
/* ------------------------------------------------------------------ */
export function makeSkyTexture() {
  const W = 2048, H = 1024, c = makeCanvas(W, H), ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.0, '#0d4f9a');
  g.addColorStop(0.16, '#2178c4');
  g.addColorStop(0.32, '#5fb0e2');
  g.addColorStop(0.46, '#b5dfe9');
  g.addColorStop(0.505, '#e0ead6');
  g.addColorStop(0.54, '#8eb694');
  g.addColorStop(0.72, '#3f6842');
  g.addColorStop(1.0, '#1b3320');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // warm sun glow near the horizon
  const sx = W * 0.27, sy = H * 0.36;
  let sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 440);
  sg.addColorStop(0, 'rgba(255,248,214,0.98)'); sg.addColorStop(0.06, 'rgba(255,240,185,0.95)');
  sg.addColorStop(0.16, 'rgba(255,224,150,0.42)'); sg.addColorStop(0.45, 'rgba(255,215,160,0.13)'); sg.addColorStop(1, 'rgba(255,220,170,0)');
  ctx.fillStyle = sg; ctx.fillRect(sx - 450, sy - 450, 900, 900);

  // cumulus clouds with soft edges
  const rnd = mulberry32(2027);
  ctx.save();
  ctx.filter = 'blur(10px)';
  const clouds = [
    [0.10, 0.28, 1.2, 0.55], [0.2, 0.34, 1.0, 0.5], [0.42, 0.25, 1.35, 0.7], [0.55, 0.33, 1.1, 0.65],
    [0.68, 0.22, 1.5, 0.75], [0.82, 0.31, 1.15, 0.6], [0.93, 0.25, 1.0, 0.55], [0.33, 0.4, 0.9, 0.38],
    [0.75, 0.42, 1.0, 0.36], [0.04, 0.4, 0.8, 0.3], [0.5, 0.45, 1.4, 0.28]
  ];
  for (const [cx, cy, sc, al] of clouds) {
    for (let k = 0; k < 16; k++) {
      const px = cx * W + (rnd() - 0.5) * 230 * sc, py = cy * H + (rnd() - 0.5) * 54 * sc;
      const rx = (48 + rnd() * 92) * sc, ry = (18 + rnd() * 36) * sc;
      // purple-grey underbelly first
      ctx.fillStyle = `rgba(122,140,165,${al * 0.28})`;
      ctx.beginPath(); ctx.ellipse(px + 6, py + ry * 0.55, rx, ry * 0.8, 0, 0, 6.3); ctx.fill();
      // sunlit top
      ctx.fillStyle = `rgba(255,252,244,${al * 0.68})`;
      ctx.beginPath(); ctx.ellipse(px, py, rx, ry, rnd() * 0.3 - 0.15, 0, 6.3); ctx.fill();
    }
  }
  ctx.restore();

  // thin hazy band at horizon
  const hz = ctx.createLinearGradient(0, H * 0.4, 0, H * 0.56);
  hz.addColorStop(0, 'rgba(255,250,235,0)'); hz.addColorStop(0.55, 'rgba(255,248,230,0.35)'); hz.addColorStop(1, 'rgba(255,240,215,0)');
  ctx.fillStyle = hz; ctx.fillRect(0, H * 0.4, W, H * 0.16);

  // subtle distant tree-line silhouette right below horizon
  ctx.fillStyle = 'rgba(30,64,48,0.55)';
  for (let i = 0; i < 120; i++) {
    const x = (i / 120) * W + rnd() * 10, w = 24 + rnd() * 44, h = 10 + rnd() * 26;
    ctx.beginPath(); ctx.ellipse(x, H * 0.51 + rnd() * 5, w, h, 0, 0, 6.3); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* ------------------------------------------------------------------ */
/*  Scale pattern for Ron the fish master                              */
/* ------------------------------------------------------------------ */
export function makeScaleTextures() {
  const S = 256, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const bc = makeCanvas(S, S), bctx = bc.getContext('2d');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, S, S);
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, S, S);
  const step = 32;
  for (let row = -1; row < S / (step * 0.72) + 1; row++) {
    for (let col = -1; col < S / step + 1; col++) {
      const x = col * step + (row % 2 ? step / 2 : 0), y = row * step * 0.72;
      for (const [cx, cy] of [[x, y], [x + S, y], [x - S, y], [x, y + S], [x, y - S]]) {
        // gradient petal-like scale (rounded lower edge)
        const g = ctx.createLinearGradient(cx, cy - step * 0.4, cx, cy + step * 0.6);
        g.addColorStop(0, 'rgba(86,142,212,0.85)'); g.addColorStop(0.45, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(178,214,255,0.95)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, step * 0.58, 0.08, Math.PI - 0.08); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(20,55,110,0.55)'; ctx.lineWidth = 2.4; ctx.stroke();
        bctx.strokeStyle = '#d8d8d8'; bctx.lineWidth = 4; bctx.beginPath(); bctx.arc(cx, cy, step * 0.58, 0.08, Math.PI - 0.08); bctx.stroke();
      }
    }
  }
  const map = finish(c, { anisotropy: 4 }); const bump = finish(bc, { srgb: false, anisotropy: 4 });
  return { map, bump };
}

/* ------------------------------------------------------------------ */
/*  Soft fabric / denim / leather procedural bump                      */
/* ------------------------------------------------------------------ */
export function makeFabricTexture() {
  const S = 128, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const n = (Math.sin(x * 1.4) * Math.sin(y * 1.4) * 0.5 + 0.5) * 0.35 + hash2(x, y, 2) * 0.3 + 0.35;
    const i = (y * S + x) * 4; d[i] = d[i + 1] = d[i + 2] = n * 255; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = finish(c, { srgb: false }); return t;
}

export function makeMetalFlakeTexture() {
  const S = 128, c = makeCanvas(S, S), ctx = c.getContext('2d');
  const img = ctx.createImageData(S, S), d = img.data;
  for (let i = 0; i < S * S; i++) { const v = hash2(i % S, (i / S) | 0, 7) > 0.82 ? 220 : 120; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  const t = finish(c, { srgb: false }); return t;
}

export function makeWoodTexture() {
  const W = 256, H = 256, c = makeCanvas(W, H), ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = Math.sin((y + Math.sin(x * 0.05) * 5) * 0.34) * 0.5 + 0.5;
    const f = fbm(x * 0.02, y * 0.05, 3, 17);
    const v = 0.35 + n * 0.25 + f * 0.35;
    const i = (y * W + x) * 4;
    d[i] = 120 * v + 26; d[i + 1] = 82 * v + 18; d[i + 2] = 46 * v + 10; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finish(c);
}
