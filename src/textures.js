import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/*  Deterministic RNG + small canvas helpers                           */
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

function cv(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })];
}

function addNoise(ctx, w, h, rng, amount, mono = true) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (mono) {
      const n = (rng() * 2 - 1) * amount;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    } else {
      d[i] = Math.max(0, Math.min(255, d[i] + (rng() * 2 - 1) * amount));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + (rng() * 2 - 1) * amount));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + (rng() * 2 - 1) * amount));
    }
  }
  ctx.putImageData(img, 0, 0);
}

function blotch(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color.replace('ALPHA', alpha.toFixed(3)));
  g.addColorStop(1, color.replace('ALPHA', '0'));
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function speckle(ctx, w, h, rng, count, colors, maxR = 1.4) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    const r = 0.4 + rng() * maxR;
    ctx.beginPath();
    ctx.arc(rng() * w, rng() * h, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function makeTex(canvas, aniso, srgb = true, repeat = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

/* ------------------------------------------------------------------ */
/*  Ground + wall materials                                            */
/* ------------------------------------------------------------------ */
function makeAsphalt(aniso) {
  const S = 512, rng = mulberry32(101);
  const [c, x] = cv(S, S);
  x.fillStyle = '#2b2d30'; x.fillRect(0, 0, S, S);
  addNoise(x, S, S, rng, 17);
  for (let i = 0; i < 7; i++) blotch(x, rng() * S, rng() * S, 70 + rng() * 120, i % 2 ? 'rgba(16,17,19,ALPHA)' : 'rgba(78,80,82,ALPHA)', 0.16 + rng() * 0.12);
  speckle(x, S, S, rng, 5200, ['rgba(160,160,158,.30)', 'rgba(12,12,13,.45)', 'rgba(105,105,106,.32)', 'rgba(200,198,190,.16)'], 1.3);
  // cracks
  x.lineCap = 'round';
  for (let k = 0; k < 5; k++) {
    let px = rng() * S, py = rng() * S;
    x.strokeStyle = `rgba(10,10,11,${0.4 + rng() * 0.25})`;
    x.lineWidth = 1 + rng() * 1.3;
    x.beginPath(); x.moveTo(px, py);
    for (let s = 0; s < 14; s++) { px += (rng() - 0.5) * 46; py += 16 + rng() * 24; x.lineTo(px, py); }
    x.stroke();
  }
  // tar patch lines
  for (let k = 0; k < 3; k++) {
    x.strokeStyle = 'rgba(15,15,17,.35)'; x.lineWidth = 5 + rng() * 5;
    const yy = rng() * S; x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(150, yy + 12, 320, yy - 14, S, yy + 4); x.stroke();
  }
  const [bc, b] = cv(S, S);
  b.fillStyle = '#808080'; b.fillRect(0, 0, S, S); addNoise(b, S, S, rng, 34);
  speckle(b, S, S, rng, 2500, ['rgba(30,30,30,.45)', 'rgba(230,230,230,.25)'], 1.6);
  return { map: makeTex(c, aniso), bump: makeTex(bc, aniso, false) };
}

function makePaving(aniso) {
  const S = 512, rng = mulberry32(202);
  const [c, x] = cv(S, S);
  x.fillStyle = '#a9a296'; x.fillRect(0, 0, S, S);
  // 2x2 concrete slabs with subtle individual variation
  for (let iy = 0; iy < 4; iy++) for (let ix = 0; ix < 4; ix++) {
    const shade = 160 + Math.floor(rng() * 22);
    x.fillStyle = `rgb(${shade + 8},${shade + 3},${shade - 7})`;
    x.fillRect(ix * 128 + 3, iy * 128 + 3, 122, 122);
  }
  addNoise(x, S, S, rng, 9);
  for (let i = 0; i < 14; i++) blotch(x, rng() * S, rng() * S, 26 + rng() * 60, i % 2 ? 'rgba(70,64,55,ALPHA)' : 'rgba(225,220,205,ALPHA)', 0.12 + rng() * 0.14);
  speckle(x, S, S, rng, 1800, ['rgba(60,55,48,.3)', 'rgba(220,215,200,.25)'], 1.1);
  // joints
  x.strokeStyle = 'rgba(72,68,61,.7)'; x.lineWidth = 4;
  for (let i = 0; i <= 4; i++) {
    x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, S); x.stroke();
    x.beginPath(); x.moveTo(0, i * 128); x.lineTo(S, i * 128); x.stroke();
  }
  x.strokeStyle = 'rgba(230,225,212,.22)'; x.lineWidth = 1.4;
  for (let i = 0; i <= 4; i++) {
    x.beginPath(); x.moveTo(i * 128 + 4, 0); x.lineTo(i * 128 + 4, S); x.stroke();
    x.beginPath(); x.moveTo(0, i * 128 + 4); x.lineTo(S, i * 128 + 4); x.stroke();
  }
  // a few hairline cracks + gum spots
  for (let k = 0; k < 5; k++) {
    let px = rng() * S, py = rng() * S;
    x.strokeStyle = 'rgba(50,46,40,.45)'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(px, py);
    for (let s = 0; s < 6; s++) { px += (rng() - .5) * 30; py += (rng() - .5) * 30; x.lineTo(px, py); }
    x.stroke();
  }
  const [bc, b] = cv(S, S);
  b.fillStyle = '#7f7f7f'; b.fillRect(0, 0, S, S);
  for (let iy = 0; iy < 4; iy++) for (let ix = 0; ix < 4; ix++) {
    const shade = 122 + Math.floor(rng() * 20);
    b.fillStyle = `rgb(${shade},${shade},${shade})`; b.fillRect(ix * 128 + 4, iy * 128 + 4, 120, 120);
  }
  b.strokeStyle = '#353535'; b.lineWidth = 6;
  for (let i = 0; i <= 4; i++) { b.beginPath(); b.moveTo(i * 128, 0); b.lineTo(i * 128, S); b.stroke(); b.beginPath(); b.moveTo(0, i * 128); b.lineTo(S, i * 128); b.stroke(); }
  addNoise(b, S, S, rng, 20);
  return { map: makeTex(c, aniso), bump: makeTex(bc, aniso, false) };
}

function makeBrick(aniso, palette, mortar = '#b6ad9f', seed = 303) {
  const S = 512, rng = mulberry32(seed);
  const cols = 4, rows = 10, bw = S / cols, bh = S / rows;
  const [c, x] = cv(S, S);
  const [bc, b] = cv(S, S);
  x.fillStyle = mortar; x.fillRect(0, 0, S, S);
  b.fillStyle = '#383838'; b.fillRect(0, 0, S, S);
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw / 2);
    for (let i = -1; i <= cols; i++) {
      const bx = i * bw + off + 3, by = r * bh + 3, w = bw - 6, h = bh - 6;
      const p = palette[Math.floor(rng() * palette.length)];
      const g = x.createLinearGradient(bx, by, bx, by + h);
      g.addColorStop(0, p[0]); g.addColorStop(1, p[1]);
      x.fillStyle = g; rr(x, bx, by, w, h, 3); x.fill();
      // brick face texture
      for (let k = 0; k < 4; k++) {
        x.strokeStyle = `rgba(${rng() > .5 ? '30,18,14' : '235,205,180'},${0.05 + rng() * 0.08})`;
        x.lineWidth = 1 + rng(); x.beginPath();
        x.moveTo(bx + rng() * w, by + rng() * h); x.lineTo(bx + rng() * w, by + rng() * h); x.stroke();
      }
      x.fillStyle = 'rgba(255,235,215,.1)'; x.fillRect(bx + 2, by + 1, w - 4, 2);
      x.fillStyle = 'rgba(20,10,8,.25)'; x.fillRect(bx + 2, by + h - 3, w - 4, 2);
      const bs = 160 + Math.floor(rng() * 50);
      b.fillStyle = `rgb(${bs},${bs},${bs})`; rr(b, bx, by, w, h, 3); b.fill();
      b.fillStyle = 'rgba(255,255,255,.15)'; b.fillRect(bx + 2, by + 2, w - 4, 4);
    }
  }
  addNoise(x, S, S, rng, 9);
  addNoise(b, S, S, rng, 18);
  for (let i = 0; i < 8; i++) blotch(x, rng() * S, rng() * S, 30 + rng() * 60, 'rgba(25,16,12,ALPHA)', 0.12 + rng() * 0.1);
  return { map: makeTex(c, aniso), bump: makeTex(bc, aniso, false) };
}

function makeConcrete(aniso, base = [199, 194, 184], seed = 404, joints = true) {
  const S = 512, rng = mulberry32(seed);
  const [c, x] = cv(S, S);
  x.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 10; i++) blotch(x, rng() * S, rng() * S, 40 + rng() * 100, i % 2 ? 'rgba(255,250,240,ALPHA)' : 'rgba(60,56,50,ALPHA)', 0.10 + rng() * 0.12);
  addNoise(x, S, S, rng, 10);
  speckle(x, S, S, rng, 900, ['rgba(40,36,32,.25)', 'rgba(255,250,235,.2)'], 1.0);
  // vertical weather streaks
  for (let i = 0; i < 9; i++) {
    const sx = rng() * S, sw = 2 + rng() * 12;
    const g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(45,42,38,.20)'); g.addColorStop(.7, 'rgba(45,42,38,.05)'); g.addColorStop(1, 'rgba(45,42,38,0)');
    x.fillStyle = g; x.fillRect(sx, 0, sw, S);
  }
  if (joints) {
    x.strokeStyle = 'rgba(40,38,34,.36)'; x.lineWidth = 3;
    for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * 256, 0); x.lineTo(i * 256, S); x.stroke(); }
    x.beginPath(); x.moveTo(0, 256); x.lineTo(S, 256); x.stroke();
    x.strokeStyle = 'rgba(255,252,240,.15)'; x.lineWidth = 1.2;
    for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * 256 + 3, 0); x.lineTo(i * 256 + 3, S); x.stroke(); }
    x.beginPath(); x.moveTo(0, 256 + 3); x.lineTo(S, 256 + 3); x.stroke();
  }
  const [bc, b] = cv(256, 256);
  b.fillStyle = '#808080'; b.fillRect(0, 0, 256, 256); addNoise(b, 256, 256, rng, 22);
  return { map: makeTex(c, aniso), bump: makeTex(bc, aniso, false) };
}

function makeStone(aniso, seed = 505) {
  const S = 512, rng = mulberry32(seed);
  const [c, x] = cv(S, S);
  x.fillStyle = '#b5a186'; x.fillRect(0, 0, S, S);
  const rows = 4, bh = S / rows, bw = S / 2;
  const palettes = [['#cdb999', '#b7a180'], ['#c5af8d', '#ad9776'], ['#d3c1a3', '#baa483'], ['#c0a987', '#a78f6e']];
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw / 2);
    for (let i = -1; i <= 2; i++) {
      const bx = i * bw + off + 3, by = r * bh + 3, w = bw - 6, h = bh - 6;
      const p = palettes[Math.floor(rng() * palettes.length)];
      const g = x.createLinearGradient(bx, by, bx + w, by + h);
      g.addColorStop(0, p[0]); g.addColorStop(1, p[1]);
      x.fillStyle = g; x.fillRect(bx, by, w, h);
      for (let k = 0; k < 5; k++) {
        x.strokeStyle = `rgba(90,70,45,${0.05 + rng() * 0.08})`; x.lineWidth = 1 + rng() * 1.4;
        x.beginPath(); const yy = by + rng() * h; x.moveTo(bx + rng() * 40, yy); x.bezierCurveTo(bx + w * .35, yy + (rng() - .5) * 18, bx + w * .65, yy + (rng() - .5) * 18, bx + w - rng() * 40, yy); x.stroke();
      }
      x.fillStyle = 'rgba(255,245,225,.14)'; x.fillRect(bx, by, w, 2);
      x.fillStyle = 'rgba(45,30,15,.24)'; x.fillRect(bx, by + h - 3, w, 3);
    }
  }
  addNoise(x, S, S, rng, 8);
  for (let i = 0; i < 6; i++) blotch(x, rng() * S, rng() * S, 40 + rng() * 80, 'rgba(70,50,30,ALPHA)', 0.08 + rng() * 0.08);
  return { map: makeTex(c, aniso) };
}

function makePlaster(aniso, base = [233, 227, 215], seed = 606) {
  const S = 512, rng = mulberry32(seed);
  const [c, x] = cv(S, S);
  x.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 26; i++) {
    x.strokeStyle = i % 2 ? 'rgba(255,255,250,.07)' : 'rgba(80,72,60,.055)';
    x.lineWidth = 5 + rng() * 14; x.lineCap = 'round';
    const px = rng() * S, py = rng() * S, len = 60 + rng() * 150, ang = rng() * Math.PI;
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(ang) * len * .5 + 20, py + Math.sin(ang) * len * .5 - 12, px + Math.cos(ang) * len, py + Math.sin(ang) * len); x.stroke();
  }
  for (let i = 0; i < 8; i++) blotch(x, rng() * S, rng() * S, 30 + rng() * 80, 'rgba(100,90,75,ALPHA)', 0.05 + rng() * 0.07);
  addNoise(x, S, S, rng, 6);
  return { map: makeTex(c, aniso) };
}

function makeDarkPanel(aniso, seed = 707) {
  const S = 512, rng = mulberry32(seed);
  const [c, x] = cv(S, S);
  x.fillStyle = '#373f48'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 8; i++) {
    const bx = i * 64;
    const g = x.createLinearGradient(bx, 0, bx + 64, 0);
    g.addColorStop(0, '#2c333b'); g.addColorStop(.18, '#4a5560'); g.addColorStop(.5, '#3d4650'); g.addColorStop(.84, '#333b44'); g.addColorStop(1, '#252b32');
    x.fillStyle = g; x.fillRect(bx, 0, 64, S);
    x.fillStyle = 'rgba(10,12,14,.55)'; x.fillRect(bx, 0, 3, S);
    x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(bx + 4, 0, 2, S);
  }
  for (let y = 0; y < S; y += 128) { x.fillStyle = 'rgba(8,10,12,.45)'; x.fillRect(0, y, S, 3); x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(0, y + 3, S, 1); }
  addNoise(x, S, S, rng, 7);
  for (let i = 0; i < 5; i++) blotch(x, rng() * S, rng() * S, 50 + rng() * 90, 'rgba(10,12,15,ALPHA)', 0.18);
  return { map: makeTex(c, aniso) };
}

/* ------------------------------------------------------------------ */
/*  Interior floors                                                    */
/* ------------------------------------------------------------------ */
function makeWood(aniso) {
  const S = 512, rng = mulberry32(808);
  const [c, x] = cv(S, S);
  x.fillStyle = '#1b120b'; x.fillRect(0, 0, S, S);
  const rows = 8, rh = S / rows;
  const cols = ['#8c5d39', '#7a4e2e', '#996a43', '#6f462a', '#855836', '#a0764f'];
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * 90 + Math.floor(rng() * 30);
    for (let j = -1; j < 3; j++) {
      const bx = j * 200 + off, by = r * rh + 1.5, w = 200 - 3, h = rh - 3;
      x.fillStyle = cols[Math.floor(rng() * cols.length)];
      x.fillRect(bx, by, w, h);
      for (let k = 0; k < 7; k++) {
        x.strokeStyle = `rgba(${rng() > .5 ? '40,22,10' : '230,190,140'},${0.06 + rng() * 0.1})`; x.lineWidth = 0.8 + rng() * 1.2;
        const yy = by + rng() * h;
        x.beginPath(); x.moveTo(bx, yy); x.bezierCurveTo(bx + w * .3, yy + (rng() - .5) * 7, bx + w * .7, yy + (rng() - .5) * 7, bx + w, yy + (rng() - .5) * 4); x.stroke();
      }
      x.fillStyle = 'rgba(255,225,185,.07)'; x.fillRect(bx, by, w, 2);
      x.fillStyle = 'rgba(10,5,2,.4)'; x.fillRect(bx, by + h - 3, w, 2.5);
    }
  }
  addNoise(x, S, S, rng, 7);
  return makeTex(c, aniso);
}

function makeTileFloor(aniso, colA, colB, seed = 909, cells = 4) {
  const S = 512, rng = mulberry32(seed);
  const [c, x] = cv(S, S);
  const s = S / cells;
  for (let iy = 0; iy < cells; iy++) for (let ix = 0; ix < cells; ix++) {
    x.fillStyle = (ix + iy) % 2 === 0 ? colA : colB;
    x.fillRect(ix * s, iy * s, s, s);
    x.fillStyle = `rgba(${rng() > .5 ? '255,255,250' : '0,0,0'},${rng() * 0.045})`;
    x.fillRect(ix * s, iy * s, s, s);
  }
  addNoise(x, S, S, rng, 6);
  for (let i = 0; i < 10; i++) blotch(x, rng() * S, rng() * S, 25 + rng() * 65, 'rgba(80,70,55,ALPHA)', 0.05 + rng() * 0.08);
  x.strokeStyle = 'rgba(60,55,48,.5)'; x.lineWidth = 2;
  for (let i = 0; i <= cells; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, S); x.stroke(); x.beginPath(); x.moveTo(0, i * s); x.lineTo(S, i * s); x.stroke(); }
  x.strokeStyle = 'rgba(255,255,245,.22)'; x.lineWidth = 1;
  for (let i = 0; i <= cells; i++) { x.beginPath(); x.moveTo(i * s + 2, 0); x.lineTo(i * s + 2, S); x.stroke(); x.beginPath(); x.moveTo(0, i * s + 2); x.lineTo(S, i * s + 2); x.stroke(); }
  return makeTex(c, aniso);
}

function makeMarble(aniso) {
  const S = 512, rng = mulberry32(1010);
  const [c, x] = cv(S, S);
  x.fillStyle = '#24272b'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 20; i++) blotch(x, rng() * S, rng() * S, 40 + rng() * 90, i % 2 ? 'rgba(90,95,104,ALPHA)' : 'rgba(8,9,11,ALPHA)', 0.14 + rng() * 0.15);
  for (let k = 0; k < 16; k++) {
    let px = rng() * S, py = rng() * S, ang = rng() * Math.PI * 2;
    x.strokeStyle = k % 4 === 0 ? `rgba(196,170,118,${0.2 + rng() * 0.2})` : `rgba(205,205,202,${0.12 + rng() * 0.22})`;
    x.lineWidth = 0.8 + rng() * 2.4; x.beginPath(); x.moveTo(px, py);
    for (let s = 0; s < 9; s++) { ang += (rng() - .5) * 1.1; px += Math.cos(ang) * (26 + rng() * 36); py += Math.sin(ang) * (26 + rng() * 36); x.lineTo(px, py); }
    x.stroke();
  }
  addNoise(x, S, S, rng, 4);
  x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 3;
  x.strokeRect(0, 0, S, S); x.beginPath(); x.moveTo(S / 2, 0); x.lineTo(S / 2, S); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke();
  x.strokeStyle = 'rgba(210,205,190,.14)'; x.lineWidth = 1.2; x.strokeRect(2, 2, S - 4, S - 4);
  return makeTex(c, aniso);
}

function makeTerrazzo(aniso) {
  const S = 512, rng = mulberry32(1111);
  const [c, x] = cv(S, S);
  x.fillStyle = '#8d8b85'; x.fillRect(0, 0, S, S);
  const cols = ['#d9d3c6', '#5d5a55', '#b09c7e', '#c47b52', '#7b8c8b', '#efe6d4', '#3a3937', '#a7b6ad'];
  for (let i = 0; i < 1600; i++) {
    x.fillStyle = cols[Math.floor(rng() * cols.length)]; x.globalAlpha = 0.55 + rng() * 0.4;
    const px = rng() * S, py = rng() * S, s = 1.5 + rng() * 5;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + s, py + (rng() - .5) * 5); x.lineTo(px + s * .6, py + s); x.lineTo(px - s * .5, py + s * .7); x.closePath(); x.fill();
  }
  x.globalAlpha = 1;
  addNoise(x, S, S, rng, 5);
  x.strokeStyle = 'rgba(215,198,150,.7)'; x.lineWidth = 4;
  x.strokeRect(0, 0, S, S); x.beginPath(); x.moveTo(S / 2, 0); x.lineTo(S / 2, S); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke();
  return makeTex(c, aniso);
}

function makeRoof(aniso) {
  const S = 512, rng = mulberry32(1212);
  const [c, x] = cv(S, S);
  x.fillStyle = '#3c3f41'; x.fillRect(0, 0, S, S);
  addNoise(x, S, S, rng, 18);
  speckle(x, S, S, rng, 3600, ['rgba(140,140,138,.3)', 'rgba(15,16,17,.45)', 'rgba(85,85,84,.35)'], 1.6);
  x.strokeStyle = 'rgba(15,16,17,.45)'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(S / 2, 0); x.lineTo(S / 2, S); x.moveTo(0, S / 2); x.lineTo(S, S / 2); x.stroke();
  for (let i = 0; i < 5; i++) blotch(x, rng() * S, rng() * S, 40 + rng() * 80, 'rgba(10,11,12,ALPHA)', 0.25);
  return makeTex(c, aniso);
}

function makeGrass(aniso) {
  const S = 256, rng = mulberry32(1313);
  const [c, x] = cv(S, S);
  x.fillStyle = '#4a6236'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 4200; i++) {
    const px = rng() * S, py = rng() * S;
    x.strokeStyle = ['rgba(112,142,77,.6)', 'rgba(55,80,40,.7)', 'rgba(138,155,86,.4)', 'rgba(40,62,32,.55)'][Math.floor(rng() * 4)];
    x.lineWidth = 1 + rng() * 1.2; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (rng() - .5) * 4, py - 3 - rng() * 6); x.stroke();
  }
  addNoise(x, S, S, rng, 10);
  return makeTex(c, aniso);
}

/* ------------------------------------------------------------------ */
/*  Sky + FX sprites                                                   */
/* ------------------------------------------------------------------ */
function makeSky() {
  const W = 1024, H = 512, rng = mulberry32(2024);
  const [c, x] = cv(W, H);
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.0, '#1e456f');
  g.addColorStop(0.22, '#3f76a6');
  g.addColorStop(0.40, '#8fb6d3');
  g.addColorStop(0.495, '#f0d9b8');
  g.addColorStop(0.52, '#ffd49c');
  g.addColorStop(0.56, '#d6b98f');
  g.addColorStop(0.72, '#746e61');
  g.addColorStop(1.0, '#3a3732');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // warm sun bloom
  const sx = 250, sy = 222;
  let sg = x.createRadialGradient(sx, sy, 0, sx, sy, 230);
  sg.addColorStop(0, 'rgba(255,246,220,1)'); sg.addColorStop(.05, 'rgba(255,230,180,.95)'); sg.addColorStop(.22, 'rgba(255,190,110,.42)'); sg.addColorStop(.6, 'rgba(255,160,90,.12)'); sg.addColorStop(1, 'rgba(255,150,80,0)');
  x.fillStyle = sg; x.fillRect(0, 0, W, H);
  // soft cloud banks above horizon
  const cloud = (cx, cy, scale, alpha, tint) => {
    for (let i = 0; i < 26; i++) {
      const ox = cx + (rng() - .5) * 190 * scale, oy = cy + (rng() - .5) * 44 * scale;
      const r = (18 + rng() * 46) * scale;
      const cg = x.createRadialGradient(ox, oy - r * .25, r * .1, ox, oy, r);
      cg.addColorStop(0, `rgba(${tint},${alpha})`); cg.addColorStop(.6, `rgba(${tint},${alpha * .45})`); cg.addColorStop(1, `rgba(${tint},0)`);
      x.fillStyle = cg; x.beginPath(); x.ellipse(ox, oy, r * 1.65, r * .62, (rng() - .5) * .25, 0, Math.PI * 2); x.fill();
    }
  };
  for (let i = 0; i < 11; i++) cloud(rng() * W, 150 + rng() * 125, 0.75 + rng() * 0.8, 0.22 + rng() * 0.22, '255,240,225');
  for (let i = 0; i < 6; i++) cloud(rng() * W, 100 + rng() * 80, 0.6 + rng() * 0.5, 0.12 + rng() * 0.12, '235,242,250');
  // thin haze at horizon
  const hz = x.createLinearGradient(0, 205, 0, 270);
  hz.addColorStop(0, 'rgba(255,220,180,0)'); hz.addColorStop(.45, 'rgba(255,218,172,.36)'); hz.addColorStop(1, 'rgba(240,205,165,0)');
  x.fillStyle = hz; x.fillRect(0, 205, W, 65);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.needsUpdate = true;
  return t;
}

function makeRadialSprite(size, stops) {
  const [c, x] = cv(size, size);
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  return t;
}

function makeScorch() {
  const S = 256, rng = mulberry32(3131);
  const [c, x] = cv(S, S);
  x.clearRect(0, 0, S, S);
  for (let i = 0; i < 42; i++) {
    const a = rng() * Math.PI * 2, d = rng() * 70;
    const px = S / 2 + Math.cos(a) * d, py = S / 2 + Math.sin(a) * d;
    const r = 22 + rng() * 42;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, `rgba(8,7,6,${0.25 + rng() * 0.2})`); g.addColorStop(.6, 'rgba(12,10,8,.12)'); g.addColorStop(1, 'rgba(12,10,8,0)');
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  }
  // radial streaks
  for (let i = 0; i < 32; i++) {
    const a = rng() * Math.PI * 2, r0 = 30, r1 = 60 + rng() * 55;
    x.strokeStyle = `rgba(6,5,4,${0.12 + rng() * 0.2})`; x.lineWidth = 2 + rng() * 6;
    x.beginPath(); x.moveTo(S / 2 + Math.cos(a) * r0, S / 2 + Math.sin(a) * r0); x.lineTo(S / 2 + Math.cos(a) * r1, S / 2 + Math.sin(a) * r1); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}

/* ------------------------------------------------------------------ */
/*  Signs                                                              */
/* ------------------------------------------------------------------ */
export function makeSignTexture({ text, sub = '', bg = '#141414', fg = '#f2ede2', accent = '#ff7a1a', align = 'center', width = 1024, height = 160, mark = '' }) {
  const [c, x] = cv(width, height);
  const g = x.createLinearGradient(0, 0, width, height);
  g.addColorStop(0, bg); g.addColorStop(1, '#07090a');
  x.fillStyle = g; x.fillRect(0, 0, width, height);
  // subtle panel border + lines
  x.strokeStyle = 'rgba(255,255,255,.10)'; x.lineWidth = 4; x.strokeRect(5, 5, width - 10, height - 10);
  x.fillStyle = accent; x.fillRect(0, 0, width, 10);
  // accent geometric mark
  if (mark) {
    x.save(); x.globalAlpha = 0.95;
    x.fillStyle = accent;
    const mx = align === 'center' ? 42 : 36;
    x.fillRect(mx, 44, 10, height - 88); x.fillRect(mx + 18, 44, 10, height - 88);
    x.restore();
  }
  // brand text
  const hasSub = Boolean(sub);
  const mainSize = Math.floor(height * (hasSub ? 0.55 : 0.64));
  x.textBaseline = 'middle';
  x.fillStyle = fg;
  x.font = `700 ${mainSize}px Oswald, "Arial Narrow", sans-serif`;
  const textX = align === 'center' ? width / 2 + (mark ? 14 : 0) : 50 + (mark ? 54 : 0);
  x.textAlign = align === 'center' ? 'center' : 'left';
  // measure to fit
  let tw = x.measureText(text).width;
  const maxW = width - 120;
  if (tw > maxW) { const s = maxW / tw; x.font = `700 ${Math.floor(mainSize * s)}px Oswald, "Arial Narrow", sans-serif`; }
  x.shadowColor = fg; x.shadowBlur = 14;
  x.fillText(text, textX, hasSub ? height * 0.42 : height * 0.52);
  x.shadowBlur = 0;
  if (hasSub) {
    x.fillStyle = accent;
    x.font = `600 ${Math.floor(height * 0.14)}px Oswald, "Arial Narrow", sans-serif`;
    x.textAlign = align === 'center' ? 'center' : 'left';
    // letter spacing manual
    const subSize = Math.floor(height * 0.135);
    const sp = subSize * 0.18;
    let total = 0; for (const ch of sub) total += x.measureText(ch).width + sp;
    let sx = align === 'center' ? (width - total + sp) / 2 : textX;
    const sy = height * 0.78;
    for (const ch of sub) { x.fillText(ch, sx, sy); sx += x.measureText(ch).width + sp; }
  }
  // light streak
  const sh = x.createLinearGradient(0, 0, 0, height * .5);
  sh.addColorStop(0, 'rgba(255,255,255,.12)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = sh; x.fillRect(10, 10, width - 20, height * .5);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

/* ------------------------------------------------------------------ */
/*  Public factory                                                     */
/* ------------------------------------------------------------------ */
export function createTextures(renderer) {
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const asphalt = makeAsphalt(aniso);
  const paving = makePaving(aniso);
  const brickRed = makeBrick(aniso, [['#8e4d3a', '#6f382b'], ['#9c5c47', '#7c4231'], ['#7c4130', '#5e2f24'], ['#a56a52', '#814a38']], '#b3a797', 303);
  const brickDark = makeBrick(aniso, [['#5d4b43', '#3f322c'], ['#6c584d', '#4a3b34'], ['#4f4039', '#352a26'], ['#786257', '#55443b']], '#958b80', 343);
  const brickBrown = makeBrick(aniso, [['#8c6b4e', '#6b4d35'], ['#9b7a5a', '#76553a'], ['#7b5c42', '#5a412e'], ['#a88665', '#7f5f43']], '#c2b39f', 383);
  const concrete = makeConcrete(aniso, [199, 194, 184], 404, true);
  const concreteLight = makeConcrete(aniso, [222, 217, 207], 414, true);
  const concreteDark = makeConcrete(aniso, [92, 98, 104], 424, true);
  const stone = makeStone(aniso, 505);
  const plaster = makePlaster(aniso, [233, 227, 215], 606);
  const plasterWarm = makePlaster(aniso, [226, 212, 190], 616);
  const darkPanel = makeDarkPanel(aniso, 707);
  const wood = makeWood(aniso);
  const terrazzo = makeTerrazzo(aniso);
  const marble = makeMarble(aniso);
  const roof = makeRoof(aniso);
  const grass = makeGrass(aniso);
  return {
    asphalt, paving, brickRed, brickDark, brickBrown, concrete, concreteLight, concreteDark, stone, plaster, plasterWarm, darkPanel,
    roof, grass, sky: makeSky(),
    wood, terrazzo, marble,
    tileCream: makeTileFloor(aniso, '#ded8c8', '#b8b1a0', 909, 4),
    tileMarket: makeTileFloor(aniso, '#d9d3c4', '#a9a394', 919, 4),
    tileClinic: makeTileFloor(aniso, '#dfe7e4', '#b9c9c6', 929, 4),
    tileCafe: makeTileFloor(aniso, '#7c4c34', '#d8c6ad', 939, 4),
    particle: makeRadialSprite(64, [[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,255,255,.9)'], [.6, 'rgba(255,255,255,.28)'], [1, 'rgba(255,255,255,0)']]),
    glow: makeRadialSprite(128, [[0, 'rgba(255,255,255,1)'], [.18, 'rgba(255,255,255,.7)'], [.5, 'rgba(255,255,255,.18)'], [1, 'rgba(255,255,255,0)']]),
    scorch: makeScorch()
  };
}
