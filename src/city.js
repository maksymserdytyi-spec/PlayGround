import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TIME_PRESETS } from './busData.js';
import { SkyDome } from './sky.js';

/* ------------------------------------------------------------------ *
 *  МАРШРУТ 16 — the city of Nove Misto.
 *  A 720 m procedural city: 6×6 road grid, 25 blocks, five landmarks.
 * ------------------------------------------------------------------ */

export const ROAD_LINES = [-300, -180, -60, 60, 180, 300];
export const BLOCK_CENTERS = [-240, -120, 0, 120, 240];
export const ROAD_HALF = 14;
export const BLOCK_HALF = 46;
export const WORLD_LIMIT = 338;
export const BLOCK_TOP = 0.28;

export const START = { x: -25, z: 56.5, yaw: -Math.PI / 2 };

export const STOPS = [
  { name: 'Центральний вокзал', hint: 'Площа перед вокзалом', x: -90, z: 56.5, yaw: -Math.PI / 2 },
  { name: 'Ботанічний сад', hint: 'Оранжерея та ставок', x: -296.5, z: -60, yaw: Math.PI },
  { name: 'Південний ринок', hint: 'Торгові ряди', x: -120, z: -296.5, yaw: Math.PI / 2 },
  { name: 'Медіацентр', hint: 'Скляні вежі', x: 296.5, z: -120, yaw: 0 },
  { name: 'Східний парк', hint: 'Колесо огляду', x: 296.5, z: 120, yaw: 0 },
  { name: 'Північна брама', hint: 'Бульвар і арки', x: 60, z: 296.5, yaw: -Math.PI / 2 },
  { name: 'Парк Перемоги', hint: 'Фонтан і алеї', x: -56.5, z: 120, yaw: Math.PI },
];

/* The city-loop polyline. Stops sit on indices STOP_WP. */
export const WAYPOINTS = [
  [-90, 56.5], [-296.5, 56.5], [-296.5, -60], [-296.5, -296.5], [-120, -296.5],
  [296.5, -296.5], [296.5, -120], [296.5, 120], [296.5, 296.5], [60, 296.5],
  [-56.5, 296.5], [-56.5, 120], [-56.5, 56.5],
];
export const STOP_WP = [0, 2, 4, 6, 7, 9, 11];

export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function legPoints(fromStop, toStop) {
  // fromStop === -1 represents the initial station approach.
  if (fromStop === -1) return [[START.x, START.z], [STOPS[0].x, STOPS[0].z]];
  const a = STOP_WP[fromStop], b = STOP_WP[toStop];
  if (fromStop < toStop) return WAYPOINTS.slice(a, b + 1);
  // wrapping from stop 6 back to stop 0
  return [...WAYPOINTS.slice(a), ...WAYPOINTS.slice(0, b + 1)];
}
export function fullLoop() { return [...WAYPOINTS, WAYPOINTS[0]]; }

/* ---------- geometry helpers ---------- */
function fitR(r, w, h, d) { return Math.max(0.01, Math.min(r, w / 2 - 0.003, h / 2 - 0.003, d / 2 - 0.003)); }
function rbox(w, h, d, r = 0.1, seg = 2) { return new RoundedBoxGeometry(w, h, d, seg, fitR(r, w, h, d)); }
function mesh(parent, geo, mat, x = 0, y = 0, z = 0, cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = receive; parent.add(m); return m;
}
function facadeBox(w, h, d, tileW, tileH, uOff = 0, vOff = 0) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  for (let i = 0; i < 24; i++) {
    const face = Math.floor(i / 4);
    let u = uv.getX(i), v = uv.getY(i);
    if (face === 0 || face === 1) uv.setXY(i, (u * d) / tileW + uOff, (v * h) / tileH + vOff);
    else if (face === 4 || face === 5) uv.setXY(i, (u * w) / tileW + uOff, (v * h) / tileH + vOff);
    else uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
  return geo;
}

/* ================================================================== *
 *  PROCEDURAL TEXTURES
 * ================================================================== */

function canvasTex(w, h, draw, { repeat = null, srgb = true, aniso = 8 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.needsUpdate = true;
  return t;
}

function makeAsphaltTexture() {
  return canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = '#2b2f36'; x.fillRect(0, 0, w, h);
    const rnd = seeded(77);
    for (let i = 0; i < 9000; i++) {
      const g = 38 + Math.floor(rnd() * 30);
      x.fillStyle = `rgba(${g},${g + 2},${g + 6},${0.15 + rnd() * 0.35})`;
      const s = rnd() < 0.85 ? 1.3 : 2.6;
      x.fillRect(rnd() * w, rnd() * h, s, s);
    }
    for (let i = 0; i < 16; i++) {
      x.strokeStyle = `rgba(18,20,25,${0.12 + rnd() * 0.14})`; x.lineWidth = 1 + rnd() * 2;
      x.beginPath(); let px = rnd() * w, py = rnd() * h; x.moveTo(px, py);
      for (let k = 0; k < 5; k++) { px += (rnd() - 0.5) * 60; py += (rnd() - 0.5) * 60; x.lineTo(px, py); }
      x.stroke();
    }
  }, { repeat: [20, 20], aniso: 8 });
}

function makeSidewalkTexture() {
  return canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#c2beb4'; x.fillRect(0, 0, w, h);
    const rnd = seeded(15);
    for (let i = 0; i < 1600; i++) {
      x.fillStyle = `rgba(${rnd() > 0.5 ? 255 : 40},${rnd() > 0.5 ? 250 : 42},${rnd() > 0.5 ? 240 : 46},${rnd() * 0.07})`;
      x.fillRect(rnd() * w, rnd() * h, 2, 2);
    }
    x.strokeStyle = 'rgba(70,68,64,0.28)'; x.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 4); x.lineTo(w, i * h / 4); x.stroke(); }
  }, { repeat: [22, 22], aniso: 8 });
}

function makeGrassTexture() {
  return canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#6a9552'; x.fillRect(0, 0, w, h);
    const rnd = seeded(31);
    for (let i = 0; i < 5200; i++) {
      const c = rnd();
      x.fillStyle = c < 0.4 ? 'rgba(50,92,46,0.35)' : c < 0.8 ? 'rgba(132,170,88,0.3)' : 'rgba(84,130,74,0.35)';
      x.fillRect(rnd() * w, rnd() * h, 1.6, 3 + rnd() * 2);
    }
    for (let i = 0; i < 26; i++) {
      x.fillStyle = 'rgba(50,86,44,0.14)'; x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 12 + rnd() * 25, 7 + rnd() * 14, rnd() * 3, 0, 6.3); x.fill();
    }
  }, { repeat: [6, 6], aniso: 4 });
}

function makePavingTexture(base = '#b9aa93', line = 'rgba(70,55,40,0.28)', accent = '#9e7d5f') {
  return canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const rnd = seeded(9 + base.length);
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = (rnd() - 0.5) * 20;
      x.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 250 : 0},${v > 0 ? 240 : 0},${Math.abs(v) / 170})`;
      x.fillRect(i * s, j * s, s, s);
      if ((i + j) % 5 === 0) { x.fillStyle = accent; x.globalAlpha = 0.18; x.fillRect(i * s + s * 0.3, j * s + s * 0.3, s * 0.4, s * 0.4); x.globalAlpha = 1; }
    }
    x.strokeStyle = line; x.lineWidth = 2.5;
    for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, h); x.stroke(); x.beginPath(); x.moveTo(0, i * s); x.lineTo(w, i * s); x.stroke(); }
  }, { repeat: [3, 3], aniso: 8 });
}

function makePathTexture() {
  return canvasTex(128, 256, (x, w, h) => {
    x.fillStyle = '#d9cdb8'; x.fillRect(0, 0, w, h);
    const rnd = seeded(4);
    for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(${rnd() > 0.5 ? 255 : 80},${rnd() > 0.5 ? 250 : 72},${rnd() > 0.5 ? 240 : 60},0.08)`; x.fillRect(rnd() * w, rnd() * h, 2, 2); }
    x.strokeStyle = 'rgba(110,90,70,0.3)'; x.lineWidth = 2;
    for (let j = 0; j < 8; j++) { x.beginPath(); x.moveTo(0, j * h / 8); x.lineTo(w, j * h / 8); x.stroke(); }
  }, { repeat: [1, 6], aniso: 4 });
}

/* Six facade styles × (albedo + lit windows) */
function makeFacadeKit() {
  const defs = [
    { key: 'glass', wall: '#4c6d80', wall2: '#3b586c', winA: '#b9def2', winB: '#4d86ac', frame: '#2f4a5b', lit: 0.4, litWarm: 0.75, cols: 4, rows: 4, win: [0.12, 0.14, 0.76, 0.72] },
    { key: 'teal', wall: '#3d6a6c', wall2: '#2e5258', winA: '#9fd3d4', winB: '#315f6b', frame: '#254448', lit: 0.38, litWarm: 0.7, cols: 4, rows: 4, win: [0.16, 0.16, 0.68, 0.66] },
    { key: 'sand', wall: '#c8b89d', wall2: '#b5a386', winA: '#7ea4ba', winB: '#334c5e', frame: '#7f705d', lit: 0.44, litWarm: 0.85, cols: 4, rows: 4, win: [0.2, 0.18, 0.6, 0.62] },
    { key: 'brick', wall: '#a45f48', wall2: '#8a4c3a', winA: '#7d9fb2', winB: '#2c3f4e', frame: '#d7c8b2', lit: 0.45, litWarm: 0.9, cols: 4, rows: 4, win: [0.22, 0.2, 0.56, 0.6] },
    { key: 'dark', wall: '#3e444f', wall2: '#2f343e', winA: '#86b4cf', winB: '#24394a', frame: '#1d2129', lit: 0.34, litWarm: 0.55, cols: 5, rows: 4, win: [0.18, 0.12, 0.64, 0.74] },
    { key: 'cream', wall: '#d8d2c4', wall2: '#c4bcab', winA: '#86a9bd', winB: '#374e5f', frame: '#8f8677', lit: 0.42, litWarm: 0.88, cols: 4, rows: 4, win: [0.2, 0.18, 0.6, 0.62] },
  ];
  const S = 256;
  const facades = {};
  for (const d of defs) {
    const map = canvasTex(S, S, (x, w, h) => {
      x.fillStyle = d.wall; x.fillRect(0, 0, w, h);
      // panel shading
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,0.1)'); g.addColorStop(1, 'rgba(0,0,0,0.13)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      const cw = w / d.cols, ch = h / d.rows;
      // subtle wall joints / brick courses
      if (d.key === 'brick') {
        x.strokeStyle = 'rgba(50,25,18,0.25)'; x.lineWidth = 1;
        for (let r = 0; r < 32; r++) { x.beginPath(); x.moveTo(0, r * 8); x.lineTo(w, r * 8); x.stroke(); }
      } else if (d.key === 'dark') {
        x.fillStyle = 'rgba(255,255,255,0.045)';
        for (let c = 0; c < d.cols; c++) x.fillRect(c * cw + cw * 0.04, 0, 2, h);
      }
      for (let r = 0; r < d.rows; r++) for (let c = 0; c < d.cols; c++) {
        const wx = c * cw + cw * d.win[0], wy = r * ch + ch * d.win[1], ww = cw * d.win[2], wh = ch * d.win[3];
        // sill / shadow
        if (d.key !== 'glass' && d.key !== 'dark') { x.fillStyle = rgbaMix(d.wall2, 0.8); x.fillRect(wx - 3, wy - 3, ww + 6, wh + 6); }
        const wg = x.createLinearGradient(wx, wy, wx + ww, wy + wh);
        wg.addColorStop(0, d.winA); wg.addColorStop(0.48, d.winB); wg.addColorStop(1, d.winB);
        x.fillStyle = wg; x.fillRect(wx, wy, ww, wh);
        // reflection slash
        x.save(); x.beginPath(); x.rect(wx, wy, ww, wh); x.clip();
        x.fillStyle = 'rgba(255,255,255,0.2)'; x.beginPath(); x.moveTo(wx - 6, wy + wh * 0.75); x.lineTo(wx + ww * 0.45, wy - 6); x.lineTo(wx + ww * 0.68, wy - 6); x.lineTo(wx - 6, wy + wh * 1.08); x.closePath(); x.fill();
        x.fillStyle = 'rgba(8,16,26,0.24)'; x.fillRect(wx, wy + wh * 0.52, ww, 2.5);
        if (d.key === 'glass' || d.key === 'dark' || d.key === 'teal') { x.fillRect(wx + ww / 2 - 1.2, wy, 2.4, wh); }
        x.restore();
        if (d.key === 'brick' || d.key === 'sand' || d.key === 'cream') { x.fillStyle = d.frame; x.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); }
        x.strokeStyle = d.frame; x.lineWidth = d.key === 'glass' ? 3 : 2; x.strokeRect(wx, wy, ww, wh);
        if (d.key === 'sand' || d.key === 'cream') { x.fillStyle = d.wall2; x.fillRect(wx - 4, wy + wh + 2, ww + 8, 4); }
        // AC unit on some windows
        if ((r * 3 + c * 5) % 7 === 2) { x.fillStyle = '#8e949b'; x.fillRect(wx + ww * 0.62, wy + wh + 4, ww * 0.28, 8); x.fillStyle = '#5a6068'; x.fillRect(wx + ww * 0.64, wy + wh + 6, ww * 0.24, 2); }
      }
      // horizontal floor slab line
      x.fillStyle = 'rgba(0,0,0,0.12)'; for (let r = 0; r <= d.rows; r++) x.fillRect(0, r * ch - 1.5, w, 3);
    });
    const emissiveMap = canvasTex(S, S, (x, w, h) => {
      x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
      const rnd = seeded(d.key.length * 991 + 17);
      const cw = w / d.cols, ch = h / d.rows;
      for (let r = 0; r < d.rows; r++) for (let c = 0; c < d.cols; c++) {
        if (rnd() > d.lit) continue;
        const wx = c * cw + cw * d.win[0], wy = r * ch + ch * d.win[1], ww = cw * d.win[2], wh = ch * d.win[3];
        const warm = rnd() < d.litWarm;
        const g = x.createLinearGradient(wx, wy, wx, wy + wh);
        if (warm) { g.addColorStop(0, '#ffe4ad'); g.addColorStop(0.55, '#ffc56e'); g.addColorStop(1, '#e69a48'); }
        else { g.addColorStop(0, '#d8f1ff'); g.addColorStop(1, '#7fb4d8'); }
        x.fillStyle = g; x.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
        // curtains / furniture silhouettes
        x.fillStyle = 'rgba(40,24,14,0.35)'; x.fillRect(wx + 2, wy + 2, ww * 0.2, wh - 4);
        if (rnd() < 0.55) x.fillRect(wx + 2, wy + wh * 0.62, ww - 4, wh * 0.38);
        if (rnd() < 0.6) { x.fillStyle = 'rgba(0,0,0,0.45)'; x.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); }
        x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(wx, wy + wh * 0.48, ww, 2.5);
      }
    });
    facades[d.key] = {
      key: d.key,
      material: new THREE.MeshStandardMaterial({ map, emissiveMap, emissive: '#ffffff', emissiveIntensity: 0, roughness: d.key === 'glass' ? 0.45 : 0.82, metalness: d.key === 'glass' ? 0.28 : 0.06, envMapIntensity: 0.55 }),
      map, emissiveMap,
    };
  }
  return facades;
}
function rgbaMix(hex, a) {
  const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/* Shop-front podiums: three colourways, 2 shops per repeating tile. */
function makeStorefrontKits() {
  const variants = [
    { wall: '#3a3f49', trim: '#f0b23e', trim2: '#e86252', sign: '#ffd88a', shop: ['#ffe2a8', '#ffc87a'], name: 'КАВА · КНИГИ' },
    { wall: '#5a463c', trim: '#3d9b8f', trim2: '#f2c14e', sign: '#bff5ea', shop: ['#fff0c4', '#ffe0a3'], name: 'МАРКЕТ · КВІТИ' },
    { wall: '#4b4e59', trim: '#d6504c', trim2: '#2f7fd4', sign: '#ffe3d0', shop: ['#d8f0ff', '#ffdfad'], name: 'ПЕКАРНЯ · 16' },
  ];
  const kits = [];
  const rnd = seeded(551);
  for (let vi = 0; vi < variants.length; vi++) {
    const v = variants[vi];
    const w = 512, h = 256;
    const map = canvasTex(w, h, (x) => {
      x.fillStyle = v.wall; x.fillRect(0, 0, w, h);
      // top fascia
      x.fillStyle = '#232831'; x.fillRect(0, 0, w, 44);
      for (let s = 0; s < 2; s++) {
        const bx = s * 256;
        // sign board
        x.fillStyle = s === 0 ? '#f4efe4' : '#1c2129';
        x.beginPath(); x.roundRect(bx + 26, 8, 204, 28, 6); x.fill();
        x.fillStyle = s === 0 ? '#232831' : v.trim; x.font = '800 17px "Manrope", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText(s === 0 ? v.name.split(' · ')[0] : v.name.split(' · ')[1], bx + 128, 23);
        // windows + door
        const glassW = s === 0 ? 164 : 188, glassX = bx + (s === 0 ? 22 : 44);
        const gg = x.createLinearGradient(glassX, 70, glassX + glassW, h - 8);
        gg.addColorStop(0, '#9fc3d9'); gg.addColorStop(0.4, '#48677d'); gg.addColorStop(1, '#1c2c3b');
        x.fillStyle = gg; x.fillRect(glassX, 72, glassW, h - 86);
        // display silhouettes
        for (let k = 0; k < 5; k++) { x.fillStyle = `rgba(${20 + k * 18},${26 + k * 12},${34 + k * 9},0.55)`; const bx2 = glassX + 12 + k * glassW / 5; x.fillRect(bx2, 146 + (k % 2) * 16, glassW / 5 - 12, 80); }
        x.fillStyle = 'rgba(255,255,255,0.22)'; x.beginPath(); x.moveTo(glassX, 160); x.lineTo(glassX + 70, 72); x.lineTo(glassX + 114, 72); x.lineTo(glassX, 194); x.closePath(); x.fill();
        // mullions
        x.fillStyle = v.wall; x.fillRect(glassX + glassW / 2 - 4, 72, 8, h - 86);
        if (s === 1) { x.fillRect(glassX + 44, 72, 7, h - 86); x.fillStyle = '#1b2027'; x.fillRect(glassX + 106, 104, 6, 46); }
        // stripe awning
        const aw = 34; const n = Math.floor(glassW / aw);
        for (let k = 0; k < n; k++) { x.fillStyle = k % 2 ? v.trim : '#f2ede4'; x.fillRect(glassX + k * (glassW / n), 56, glassW / n, 32); }
        x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(glassX, 88, glassW, 6);
        // door
        if (s === 0) {
          x.fillStyle = '#1c2129'; x.fillRect(bx + 198, 92, 44, h - 92);
          x.fillStyle = '#7ba6be'; x.fillRect(bx + 203, 100, 34, 112);
          x.fillStyle = v.trim; x.fillRect(bx + 230, 152, 5, 26);
        } else {
          x.fillStyle = '#1c2129'; x.fillRect(bx + 12, 92, 28, h - 92);
          x.fillStyle = '#7ba6be'; x.fillRect(bx + 16, 100, 20, 112);
        }
        // base plinth
        x.fillStyle = '#262b33'; x.fillRect(bx, h - 12, 256, 12);
      }
      // pilasters
      x.fillStyle = v.wall; x.fillRect(250, 44, 12, h - 44); x.fillRect(0, 44, 8, h - 44); x.fillRect(w - 8, 44, 8, h - 44);
      // grime gradient
      const gr = x.createLinearGradient(0, 44, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0.0)'); gr.addColorStop(1, 'rgba(0,0,0,0.25)'); x.fillStyle = gr; x.fillRect(0, 44, w, h - 44);
      x.fillStyle = v.trim2; x.fillRect(0, 43, w, 4);
    }, { aniso: 8 });
    const emissiveMap = canvasTex(w, h, (x) => {
      x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
      for (let s = 0; s < 2; s++) {
        const bx = s * 256, glassW = s === 0 ? 164 : 188, glassX = bx + (s === 0 ? 22 : 44);
        const g = x.createLinearGradient(glassX, 72, glassX, h - 14);
        g.addColorStop(0, v.shop[0]); g.addColorStop(1, v.shop[1]);
        x.fillStyle = g; x.globalAlpha = 0.82; x.fillRect(glassX + 3, 74, glassW - 6, h - 92); x.globalAlpha = 1;
        x.fillStyle = 'rgba(0,0,0,0.6)'; x.fillRect(glassX + glassW / 2 - 4, 72, 8, h - 86);
        x.fillStyle = v.sign; x.globalAlpha = 0.85; x.beginPath(); x.roundRect(bx + 26, 8, 204, 28, 6); x.fill(); x.globalAlpha = 1;
        x.fillStyle = 'rgba(0,0,0,0.35)'; x.font = '800 17px "Manrope", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText(s === 0 ? v.name.split(' · ')[0] : v.name.split(' · ')[1], bx + 128, 23);
      }
    });
    kits.push(new THREE.MeshStandardMaterial({ map, emissiveMap, emissive: '#ffffff', emissiveIntensity: 0, roughness: 0.68, metalness: 0.08, envMapIntensity: 0.6 }));
  }
  return kits;
}

/* ---------- landmark / signage textures ---------- */
function textBoard({ w = 1024, h = 192, bg = '#11151b', fg = '#ffffff', accent = '#FFC83D', lines = [], radius = 34, border = null, stripe = false, font = 'Unbounded' }) {
  return canvasTex(w, h, (x) => {
    x.clearRect(0, 0, w, h);
    if (bg !== 'transparent') {
      x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, radius); x.fill();
    }
    if (stripe) {
      x.save(); x.beginPath(); x.roundRect(0, 0, w, h, radius); x.clip();
      x.fillStyle = accent; x.fillRect(0, 0, 20, h); x.fillRect(w - 20, 0, 20, h);
      x.restore();
    }
    if (border) { x.strokeStyle = border; x.lineWidth = 8; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, radius); x.stroke(); }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    for (const ln of lines) {
      x.fillStyle = ln.color || fg;
      x.font = `${ln.weight || 800} ${ln.size || 62}px "${ln.font || font}", "Arial", sans-serif`;
      if (ln.shadow) { x.shadowColor = ln.shadow; x.shadowBlur = 16; } else { x.shadowBlur = 0; }
      if (ln.spacing) { try { x.letterSpacing = ln.spacing; } catch {} }
      x.fillText(ln.text, ln.x ?? w / 2, ln.y ?? h / 2);
    }
    x.shadowBlur = 0;
  }, { aniso: 8 });
}

function makeShelterPoster() {
  return canvasTex(256, 384, (x, w, h) => {
    x.fillStyle = '#FFC83D'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#101318'; x.font = '900 98px "Unbounded", Arial, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    x.fillText('16', 20, 112);
    x.font = '800 22px "Unbounded", Arial, sans-serif'; x.fillText('МАРШРУТ', 22, 148);
    // bus drawing
    x.fillStyle = '#101318'; x.beginPath(); x.roundRect(22, 176, 212, 96, 22); x.fill();
    x.fillStyle = '#FFC83D'; for (let i = 0; i < 4; i++) x.fillRect(40 + i * 46, 194, 34, 32);
    x.fillStyle = '#101318'; x.beginPath(); x.arc(66, 274, 20, 0, 6.3); x.arc(190, 274, 20, 0, 6.3); x.fill();
    x.fillStyle = '#101318'; x.beginPath(); x.arc(66, 274, 9, 0, 6.3); x.arc(190, 274, 9, 0, 6.3); x.fill();
    x.fillStyle = '#101318'; x.font = '800 25px "Unbounded", Arial, sans-serif'; x.fillText('УСЕ МІСТО', 22, 328);
    x.fillText('ЗА ОДИН КВИТОК', 22, 360);
  });
}

function makeStopZoneTexture() {
  return canvasTex(256, 640, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.strokeStyle = '#FFC83D'; x.lineWidth = 12;
    x.beginPath(); x.roundRect(14, 14, w - 28, h - 28, 42); x.stroke();
    x.setLineDash([26, 20]); x.lineWidth = 6; x.beginPath(); x.roundRect(32, 32, w - 64, h - 64, 30); x.stroke(); x.setLineDash([]);
    x.save(); x.translate(w / 2, h / 2); x.rotate(-Math.PI / 2);
    x.fillStyle = '#FFC83D'; x.font = '900 92px "Unbounded", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('АВТОБУС', 0, -2);
    x.restore();
    x.fillStyle = '#FFC83D'; x.font = '900 88px "Unbounded", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('16', w / 2, 74);
    x.fillText('16', w / 2, h - 74);
  });
}

function makeStopFlagTexture() {
  return canvasTex(256, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.fillStyle = '#FFC83D'; x.beginPath(); x.roundRect(8, 8, 240, 240, 46); x.fill();
    x.strokeStyle = '#11151b'; x.lineWidth = 10; x.beginPath(); x.roundRect(14, 14, 228, 228, 42); x.stroke();
    x.fillStyle = '#11151b'; x.font = '900 124px "Unbounded", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('16', 128, 112);
    // tiny bus glyph
    x.fillStyle = '#11151b'; x.beginPath(); x.roundRect(72, 184, 112, 30, 9); x.fill();
    x.fillStyle = '#FFC83D'; x.fillRect(84, 190, 26, 12); x.fillRect(116, 190, 26, 12); x.fillRect(148, 190, 24, 12);
    x.fillStyle = '#11151b'; x.beginPath(); x.arc(96, 216, 8, 0, 6.3); x.arc(160, 216, 8, 0, 6.3); x.fill();
  });
}

function makeClockTexture() {
  return canvasTex(256, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h);
    x.fillStyle = '#f7f1e3'; x.beginPath(); x.arc(128, 128, 122, 0, 6.3); x.fill();
    x.strokeStyle = '#20242c'; x.lineWidth = 12; x.beginPath(); x.arc(128, 128, 118, 0, 6.3); x.stroke();
    x.fillStyle = '#20242c';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2; x.save(); x.translate(128 + Math.cos(a) * 94, 128 + Math.sin(a) * 94); x.rotate(a);
      x.fillRect(i % 3 === 0 ? -4 : -2, -13, i % 3 === 0 ? 8 : 4, 26); x.restore();
    }
    // hands at 10:10-ish (route 16 o'clock vibe)
    const hand = (angle, len, width, color) => { x.save(); x.translate(128, 128); x.rotate(angle); x.strokeStyle = color; x.lineWidth = width; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 14); x.lineTo(0, -len); x.stroke(); x.restore(); };
    hand(-Math.PI * 0.25, 58, 11, '#20242c'); hand(Math.PI * 0.56, 84, 8, '#20242c'); hand(-Math.PI * 0.82, 98, 4, '#D24B3F');
    x.fillStyle = '#FFC83D'; x.beginPath(); x.arc(128, 128, 11, 0, 6.3); x.fill();
  }, { aniso: 8 });
}

function makeStripeTexture(a, b, n = 8) {
  return canvasTex(256, 64, (x, w, h) => {
    for (let i = 0; i < n * 2; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect(i * w / (n * 2), 0, w / (n * 2) + 1, h); }
    x.fillStyle = 'rgba(0,0,0,0.1)'; x.fillRect(0, h - 10, w, 10);
  }, { repeat: [2, 1], aniso: 4 });
}

function makeArchSign(text, bg = '#12161d', fg = '#FFC83D') {
  return textBoard({ w: 1024, h: 200, bg: 'transparent', lines: [{ text, size: 80, color: fg, weight: 900, y: 105 }], radius: 0 });
}

/* ================================================================== *
 *  CITY BUILDER
 * ================================================================== */
export class City {
  constructor(scene, renderer, opts = {}) {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = opts.quality || 'high';
    this.colliders = [];
    this.walkAreas = [];
    this.litMaterials = [];
    this.blocks = [];
    this.animated = [];
    this.stopObjects = [];
    this.treeSpots = [];
    this.benches = [];
    this.flowerBeds = [];
    this.flagPoles = [];
    this.extraProps = [];
    this.preset = 'day';
    this.sunDir = new THREE.Vector3(0.4, 0.7, -0.5).normalize();
    this.focus = new THREE.Vector3();
    this.time = 0;
    this.markerIndex = -1;

    this.tex = {
      asphalt: makeAsphaltTexture(),
      sidewalk: makeSidewalkTexture(),
      grass: makeGrassTexture(),
      path: makePathTexture(),
      plazaStation: makePavingTexture('#b8aa93', 'rgba(84,68,48,0.32)', '#a17e5d'),
      plazaMarket: makePavingTexture('#a99a86', 'rgba(64,50,40,0.32)', '#b5654a'),
      parkPlaza: makePavingTexture('#cdbb9e', 'rgba(95,78,54,0.3)', '#b99a73'),
      shelterPoster: makeShelterPoster(),
      stopZone: makeStopZoneTexture(),
      stopFlag: makeStopFlagTexture(),
      clock: makeClockTexture(),
    };
    this.facades = makeFacadeKit();
    this.storefronts = makeStorefrontKits();
    for (const f of Object.values(this.facades)) this.litMaterials.push({ mat: f.material, mul: 1.0 });
    for (const s of this.storefronts) this.litMaterials.push({ mat: s, mul: 1.55 });

    this.mats = {
      road: new THREE.MeshStandardMaterial({ map: this.tex.asphalt, color: '#ffffff', roughness: 0.93, metalness: 0.02 }),
      sidewalk: new THREE.MeshStandardMaterial({ map: this.tex.sidewalk, color: '#ffffff', roughness: 0.9, metalness: 0.0 }),
      innerUrban: new THREE.MeshStandardMaterial({ color: '#8c8880', roughness: 0.92 }),
      grass: new THREE.MeshStandardMaterial({ map: this.tex.grass, color: '#ffffff', roughness: 0.95 }),
      path: new THREE.MeshStandardMaterial({ map: this.tex.path, color: '#ffffff', roughness: 0.88 }),
      roof: new THREE.MeshStandardMaterial({ color: '#4b515b', roughness: 0.86, metalness: 0.15 }),
      roofDark: new THREE.MeshStandardMaterial({ color: '#252b34', roughness: 0.8, metalness: 0.25 }),
      metal: new THREE.MeshStandardMaterial({ color: '#20252d', roughness: 0.42, metalness: 0.75 }),
      steel: new THREE.MeshStandardMaterial({ color: '#cfd6de', roughness: 0.32, metalness: 0.82, envMapIntensity: 1.0 }),
      white: new THREE.MeshStandardMaterial({ color: '#e9e6dc', roughness: 0.7 }),
      cream: new THREE.MeshStandardMaterial({ color: '#e6dcc8', roughness: 0.72 }),
      stone: new THREE.MeshStandardMaterial({ color: '#c8b89f', roughness: 0.82 }),
      glass: new THREE.MeshPhysicalMaterial({ color: '#173044', roughness: 0.08, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.45, transparent: true, opacity: 0.82 }),
      glassOpaque: new THREE.MeshPhysicalMaterial({ color: '#11283b', roughness: 0.07, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.45 }),
      greenhouse: new THREE.MeshPhysicalMaterial({ color: '#bfe8e3', roughness: 0.1, metalness: 0.2, clearcoat: 1, transparent: true, opacity: 0.38, side: THREE.DoubleSide, envMapIntensity: 1.2 }),
      water: new THREE.MeshPhysicalMaterial({ color: '#2b8aa5', roughness: 0.06, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.4, transparent: true, opacity: 0.9 }),
      wood: new THREE.MeshStandardMaterial({ color: '#9b6b43', roughness: 0.78 }),
      woodLight: new THREE.MeshStandardMaterial({ color: '#c69a68', roughness: 0.75 }),
      laneWhite: new THREE.MeshStandardMaterial({ color: '#e9e5d8', roughness: 0.75 }),
      laneYellow: new THREE.MeshStandardMaterial({ color: '#f5bf38', roughness: 0.7, emissive: '#3a2800', emissiveIntensity: 0.15 }),
    };
    this.lampMat = new THREE.MeshStandardMaterial({ color: '#fff3d4', emissive: '#ffd28a', emissiveIntensity: 0.2, roughness: 0.35 });
    this.lampGlowMat = new THREE.MeshBasicMaterial({ map: this._makeGlowTexture(), color: '#ffca7a', transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    this.beaconMat = new THREE.MeshBasicMaterial({ color: '#FFC83D', transparent: true, opacity: 0.9, toneMapped: false, depthWrite: false });

    this.sky = new SkyDome(1600);
    this.scene.add(this.sky.group);
    this.scene.fog = new THREE.Fog('#bcd9f2', 170, 700);

    this.hemi = new THREE.HemisphereLight('#d6ecff', '#8d8576', 1.0);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff0d2', 3.0);
    this.sun.castShadow = true;
    const ms = this.quality === 'low' ? 1024 : 2048;
    this.sun.shadow.mapSize.set(ms, ms);
    this.sun.shadow.camera.left = -95; this.sun.shadow.camera.right = 95;
    this.sun.shadow.camera.top = 95; this.sun.shadow.camera.bottom = -95;
    this.sun.shadow.camera.near = 1; this.sun.shadow.camera.far = 380;
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.09;
    this.scene.add(this.sun); this.scene.add(this.sun.target);

    this.buildGroundAndRoads();
    this.buildBlocks();
    this.buildStops();
    this.buildOuterTreeLine();
    this.buildStreetFurniture();
    this.buildParkedCars();
    this.buildRouteVisuals();
    this.headlights = [];
    this.applyPreset('day');
  }

  _makeGlowTexture() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,236,196,1)'); g.addColorStop(0.35, 'rgba(255,196,110,0.55)'); g.addColorStop(1, 'rgba(255,160,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  _makeHeadlightTexture() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,250,232,1)'); g.addColorStop(0.3, 'rgba(255,232,180,0.6)'); g.addColorStop(1, 'rgba(255,210,130,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  _instanced(geo, mat, matrices, colors = null, cast = false, receive = true) {
    const im = new THREE.InstancedMesh(geo, mat, Math.max(1, matrices.length));
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < matrices.length; i++) { if (matrices[i].isMatrix4) m4.copy(matrices[i]); else m4.compose(matrices[i].p, matrices[i].q || new THREE.Quaternion(), matrices[i].s || new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m4); if (colors) im.setColorAt(i, colors[i]); }
    im.count = matrices.length;
    im.castShadow = cast; im.receiveShadow = receive;
    im.instanceMatrix.needsUpdate = true;
    if (colors) im.instanceColor.needsUpdate = true;
    im.computeBoundingSphere();
    this.scene.add(im);
    return im;
  }
  _mat4(x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0, rz = 0) {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));
    return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
  }

  /* ---------------- ground, roads, markings ---------------- */
  buildGroundAndRoads() {
    const ground = mesh(this.scene, new THREE.PlaneGeometry(840, 840), this.mats.road, 0, 0, 0, false, true);
    ground.rotation.x = -Math.PI / 2;

    // Green belt outside the ring road
    const gmat = this.mats.grass;
    for (const s of [-1, 1]) {
      mesh(this.scene, new THREE.BoxGeometry(840, 0.24, 62), gmat, 0, 0.1, s * 348, false, true);
      mesh(this.scene, new THREE.BoxGeometry(62, 0.24, 840), gmat, s * 348, 0.1, 0, false, true);
    }

    const white = [];
    const yellow = [];
    const zebra = [];
    // dashed lane dividers
    for (const v of ROAD_LINES) {
      for (let z = -345; z <= 345; z += 7.2) {
        if (ROAD_LINES.some(r => Math.abs(z - r) < 20.5)) continue;
        white.push(this._mat4(v - 7.1, 0.016, z));
        white.push(this._mat4(v + 7.1, 0.016, z));
      }
      for (let x = -345; x <= 345; x += 7.2) {
        if (ROAD_LINES.some(r => Math.abs(x - r) < 20.5)) continue;
        white.push(this._mat4(x, 0.016, v - 7.1, 1, 1, 1, Math.PI / 2));
        white.push(this._mat4(x, 0.016, v + 7.1, 1, 1, 1, Math.PI / 2));
      }
    }
    // solid double yellow centre lines between intersections
    const segs = [];
    let start = -346;
    for (const r of ROAD_LINES) { if (r - 14.9 > start) segs.push([start, r - 14.9]); start = r + 14.9; }
    segs.push([start, 346]);
    for (const v of ROAD_LINES) for (const [a, b] of segs) {
      const mid = (a + b) / 2, len = b - a;
      yellow.push(this._mat4(v - 0.22, 0.017, mid, 1, 1, len));
      yellow.push(this._mat4(v + 0.22, 0.017, mid, 1, 1, len));
      yellow.push(this._mat4(mid, 0.017, v - 0.22, 1, 1, len, Math.PI / 2));
      yellow.push(this._mat4(mid, 0.017, v + 0.22, 1, 1, len, Math.PI / 2));
    }
    // zebra crossings on all four arms of each intersection
    for (const rx of ROAD_LINES) for (const rz of ROAD_LINES) {
      for (const dz of [-17.3, 17.3]) for (let k = -10; k <= 10; k++) zebra.push(this._mat4(rx + k * 1.22, 0.018, rz + dz));
      for (const dx of [-17.3, 17.3]) for (let k = -10; k <= 10; k++) zebra.push(this._mat4(rx + dx, 0.018, rz + k * 1.22, 1, 1, 1, Math.PI / 2));
    }
    this._instanced(new THREE.BoxGeometry(0.15, 0.02, 2.6), this.mats.laneWhite, white, null, false, false);
    this._instanced(new THREE.BoxGeometry(0.15, 0.02, 1), this.mats.laneYellow, yellow, null, false, false);
    this._instanced(new THREE.BoxGeometry(0.62, 0.02, 3.1), this.mats.laneWhite, zebra, null, false, false);
  }

  /* ---------------- blocks ---------------- */
  buildBlocks() {
    for (let j = 0; j < 5; j++) {
      for (let i = 0; i < 5; i++) {
        const cx = BLOCK_CENTERS[i], cz = BLOCK_CENTERS[j];
        let theme = 'urban';
        if (i === 1 && j === 2) theme = 'station';
        else if (i === 0 && j === 1) theme = 'botanical';
        else if (i === 2 && j === 3) theme = 'victory';
        else if (i === 4 && j === 3) theme = 'eastpark';
        else if (i === 1 && j === 0) theme = 'market';
        this.blocks.push({ i, j, cx, cz, theme });
        // raised sidewalk slab (92×92 leaves 28 m carriageway between blocks)
        mesh(this.scene, new THREE.BoxGeometry(92, 0.24, 92), this.mats.sidewalk, cx, 0.12, cz, false, true);
        if (theme === 'urban') {
          mesh(this.scene, new THREE.BoxGeometry(88.4, 0.045, 88.4), this.mats.innerUrban, cx, 0.262, cz, false, true);
          this.buildUrbanBlock(i, j, cx, cz);
        } else {
          this.buildSpecialBlock(theme, i, j, cx, cz);
        }
      }
    }
  }

  buildUrbanBlock(i, j, cx, cz) {
    const rnd = seeded(i * 131 + j * 977 + 42);
    const dist = Math.hypot(cx, cz);
    const centrality = Math.max(0, 1 - dist / 380);
    const isCore = i === 2 && j === 2;
    const coreHeights = [126, 86, 76, 66];
    const lots = [[-22, -22], [22, -22], [-22, 22], [22, 22]];
    // Shuffle lot order so the skyline never looks gridded.
    const order = [0, 1, 2, 3].sort(() => rnd() - 0.5);
    for (let n = 0; n < 4; n++) {
      const li = order[n];
      const [lx, lz] = lots[li];
      const w = 26.5 + rnd() * 6.6, d = 26.5 + rnd() * 6.6;
      let h;
      if (isCore) h = coreHeights[li] + (rnd() - 0.5) * 8;
      else {
        const base = 14 + centrality * 26;
        h = base + rnd() * (11 + centrality * 48);
        if (centrality > 0.56 && rnd() < 0.34) h += 12 + rnd() * 12;
        if (centrality < 0.35) h = 15 + rnd() * 21;
      }
      h = Math.max(13, Math.round(h));
      let style;
      const r = rnd();
      if (centrality > 0.55) style = r < 0.3 ? 'glass' : r < 0.52 ? 'teal' : r < 0.72 ? 'dark' : r < 0.86 ? 'cream' : 'sand';
      else if (centrality > 0.3) style = r < 0.18 ? 'glass' : r < 0.34 ? 'teal' : r < 0.56 ? 'sand' : r < 0.76 ? 'brick' : r < 0.9 ? 'cream' : 'dark';
      else style = r < 0.36 ? 'brick' : r < 0.64 ? 'sand' : r < 0.84 ? 'cream' : r < 0.93 ? 'teal' : 'dark';
      const kit = Math.floor(rnd() * this.storefronts.length);
      this.addBuilding(cx + lx, cz + lz, w, d, h, style, kit, rnd, isCore && li === 0);
    }
  }

  addBuilding(cx, cz, w, d, totalH, styleKey, kitIndex, rnd, hero = false) {
    const baseY = BLOCK_TOP + 0.004;
    const fMat = this.facades[styleKey].material;
    const sMat = this.storefronts[kitIndex];
    const pH = 4.9;
    const pW = w + 1.5, pD = d + 1.5;
    const podium = mesh(this.scene, facadeBox(pW, pH, pD, 8, pH, rnd() * 2, 0), sMat, cx, baseY + pH / 2, cz, true, true);
    // fascia band + cornice
    mesh(this.scene, new THREE.BoxGeometry(pW + 0.5, 0.3, pD + 0.5), this.mats.roofDark, cx, baseY + pH + 0.08, cz, true, true);
    // warm under-eave light strip
    mesh(this.scene, new THREE.BoxGeometry(pW * 0.96, 0.06, pD * 0.96), new THREE.MeshBasicMaterial({ color: '#ffd58a', toneMapped: false }), cx, baseY + pH - 0.04, cz, false, false).visible = false;

    let topY = baseY + pH + 0.25;
    const towerH = Math.max(3.5, totalH - pH - 0.25);
    const uOff = Math.floor(rnd() * 4) * 0.25, vOff = Math.floor(rnd() * 4) * 0.25;
    if (totalH > 44) {
      const frac = hero ? 0.86 : 0.8 + rnd() * 0.06;
      const t1 = towerH * frac, t2 = towerH - t1;
      mesh(this.scene, facadeBox(w, t1, d, 13.6, 13.2, uOff, vOff), fMat, cx, topY + t1 / 2, cz, true, true);
      const w2 = w * (0.68 + rnd() * 0.08), d2 = d * (0.68 + rnd() * 0.08);
      mesh(this.scene, facadeBox(w2, t2, d2, 13.6, 13.2, uOff + 0.5, vOff + 0.5), fMat, cx, topY + t1 + t2 / 2, cz, true, true);
      topY += t1 + t2;
      // crown + mechanical penthouse
      mesh(this.scene, new THREE.BoxGeometry(w2 + 0.5, 0.4, d2 + 0.5), this.mats.roofDark, cx, topY + 0.1, cz, true, true);
      mesh(this.scene, rbox(w2 * 0.42, 2.1, d2 * 0.42, 0.25, 2), this.mats.roof, cx - w2 * 0.1, topY + 1.35, cz - d2 * 0.08, true, true);
      mesh(this.scene, new THREE.CylinderGeometry(0.85, 0.85, 1.7, 12), this.mats.steel, cx + w2 * 0.22, topY + 1.15, cz + d2 * 0.16, true, true);
      if (totalH > 62) {
        const mastH = hero ? 15 : 6 + rnd() * 7;
        mesh(this.scene, new THREE.CylinderGeometry(0.1, 0.22, mastH, 8), this.mats.steel, cx, topY + 2.2 + mastH / 2, cz, true, false);
        const lightMat = new THREE.MeshBasicMaterial({ color: '#ff4040', toneMapped: false });
        const bulb = mesh(this.scene, new THREE.SphereGeometry(0.32, 10, 8), lightMat, cx, topY + 2.2 + mastH, cz, false, false);
        this.animated.push({ type: 'beacon', mesh: bulb, phase: rnd() * 6 });
      }
    } else {
      mesh(this.scene, facadeBox(w, towerH, d, 13.6, 13.2, uOff, vOff), fMat, cx, topY + towerH / 2, cz, true, true);
      topY += towerH;
      mesh(this.scene, new THREE.BoxGeometry(w + 0.45, 0.34, d + 0.45), this.mats.roof, cx, topY + 0.08, cz, true, true);
      // rooftop clutter
      const n = 2 + Math.floor(rnd() * 2);
      for (let k = 0; k < n; k++) {
        const ox = (rnd() - 0.5) * w * 0.5, oz = (rnd() - 0.5) * d * 0.5;
        if (rnd() < 0.55) mesh(this.scene, rbox(1.6 + rnd() * 1.6, 0.9 + rnd() * 0.5, 1.3 + rnd() * 1.3, 0.16, 2), this.mats.roof, cx + ox, topY + 0.6, cz + oz, true, true);
        else mesh(this.scene, new THREE.CylinderGeometry(0.65, 0.65, 1.5, 12), this.mats.roofDark, cx + ox, topY + 0.8, cz + oz, true, true);
      }
    }
    this.colliders.push({ type: 'building', minX: cx - pW / 2 - 0.12, maxX: cx + pW / 2 + 0.12, minZ: cz - pD / 2 - 0.12, maxZ: cz + pD / 2 + 0.12, h: topY });
    return { cx, cz, pW, pD };
  }

  /* ---------------- landmark blocks ---------------- */
  buildSpecialBlock(theme, i, j, cx, cz) {
    // lawn/paving under every landmark is laid first
    this._innerSlab(cx, cz, theme === 'station' ? this.tex.plazaStation : theme === 'market' ? this.tex.plazaMarket : this.tex.grass, theme === 'station' || theme === 'market');
    if (theme === 'station') this.buildStation(cx, cz);
    else if (theme === 'botanical') this.buildBotanical(cx, cz);
    else if (theme === 'victory') this.buildVictoryPark(cx, cz);
    else if (theme === 'eastpark') this.buildEastPark(cx, cz);
    else if (theme === 'market') this.buildMarket(cx, cz);
  }

  _innerSlab(cx, cz, tex, paving = false, size = 88.4) {
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.86, metalness: 0.02 });
    // clone texture so it can repeat differently from the shared instance
    mat.map = tex.clone(); mat.map.wrapS = mat.map.wrapT = THREE.RepeatWrapping;
    mat.map.repeat.set(paving ? 3 : 4.5, paving ? 3 : 4.5); mat.map.anisotropy = 8; mat.map.needsUpdate = true;
    mesh(this.scene, new THREE.BoxGeometry(size, 0.045, size), mat, cx, 0.262, cz, false, true);
  }

  _addTree(x, z, scale = 1, baseY = 0.3, tone = null) { this.treeSpots.push({ x, z, s: scale, y: baseY, tone: tone ?? Math.random() }); }
  _addBench(x, z, ry = 0, y = 0.3) { this.benches.push({ x, z, ry, y }); }
  _addFlowerBed(cx, cz, w, d, ry = 0, y = 0.3, palette = 0) { this.flowerBeds.push({ x: cx, z: cz, w, d, ry, y, palette }); }

  _path(x, z, w, d, y = 0.294) {
    const p = mesh(this.scene, new THREE.BoxGeometry(w, 0.035, d), this.mats.path, x, y, z, false, true);
    return p;
  }

  _addPond(x, z, rx, rz, y = 0.292) {
    const water = mesh(this.scene, new THREE.CircleGeometry(1, 56), this.mats.water, x, y, z, false, true);
    water.rotation.x = -Math.PI / 2; water.scale.set(rx, rz, 1);
    const rim = mesh(this.scene, new THREE.TorusGeometry(1, 0.075, 8, 64), this.mats.stone, x, y + 0.01, z, false, true);
    rim.rotation.x = Math.PI / 2; rim.scale.set(rx, rz, 1);
    // lily pads
    const padMat = new THREE.MeshStandardMaterial({ color: '#4d8c56', roughness: 0.7 });
    const rnd = seeded(Math.floor(x * 3 + z * 7));
    for (let i = 0; i < 7; i++) {
      const a = rnd() * Math.PI * 2, r = 0.2 + rnd() * 0.45;
      const pad = mesh(this.scene, new THREE.CircleGeometry(0.35 + rnd() * 0.25, 10, 0.3, 5.4), padMat, x + Math.cos(a) * rx * r, y + 0.012, z + Math.sin(a) * rz * r, false, false);
      pad.rotation.x = -Math.PI / 2; pad.rotation.z = rnd() * 5;
    }
    this.colliders.push({ type: 'pond', minX: x - rx * 0.82, maxX: x + rx * 0.82, minZ: z - rz * 0.82, maxZ: z + rz * 0.82, h: 0.3 });
  }

  buildStation(cx, cz) {
    const GY = 0.286, hx = cx - 16, hz = cz - 2;
    const stoneMat = this.facades.cream.material;
    // main hall
    mesh(this.scene, new THREE.BoxGeometry(37, 1.0, 49), this.mats.stone, hx, GY + 0.5, hz, true, true);
    mesh(this.scene, facadeBox(36, 9.7, 48, 13.6, 13.2, 0.2, 0.1), stoneMat, hx, GY + 0.9 + 4.85, hz, true, true);
    // grand cornice
    mesh(this.scene, new THREE.BoxGeometry(37.6, 0.55, 49.6), this.mats.cream, hx, GY + 10.8, hz, true, true);
    // glass barrel roof over the platforms
    const roof = mesh(this.scene, rbox(23, 2.7, 39, 1.22, 5), this.mats.glass, hx, GY + 11.9, hz - 2, true, false);
    for (let k = 0; k < 7; k++) mesh(this.scene, new THREE.BoxGeometry(23.4, 0.12, 0.28), this.mats.steel, hx, GY + 13.1, hz - 19 + k * 5.6, false, false);
    mesh(this.scene, rbox(24.5, 0.4, 1.0, 0.12, 2), this.mats.metal, hx, GY + 11.1, hz + 18.7, true, true);
    // clock tower
    const tx = hx, tz = cz + 26.8, towerTop = GY + 29;
    mesh(this.scene, new THREE.BoxGeometry(11.6, 1.3, 9.2), this.mats.stone, tx, GY + 0.65, tz, true, true);
    mesh(this.scene, facadeBox(10.4, 28.4, 7.8, 13.6, 13.2, 0.5, 0.25), stoneMat, tx, GY + 1.1 + 14.2, tz, true, true);
    mesh(this.scene, new THREE.BoxGeometry(11.4, 0.55, 8.8), this.mats.cream, tx, GY + 19.6, tz, true, true);
    mesh(this.scene, new THREE.BoxGeometry(11.6, 0.7, 9.0), this.mats.cream, tx, towerTop, tz, true, true);
    // clock on the north face
    const clockMat = new THREE.MeshBasicMaterial({ map: this.tex.clock, transparent: true, toneMapped: false });
    const cyl = mesh(this.scene, new THREE.CylinderGeometry(2.48, 2.48, 0.16, 40), this.mats.cream, tx, GY + 24.7, tz + 3.92, false, false); cyl.rotation.x = Math.PI / 2;
    const clockFace = mesh(this.scene, new THREE.PlaneGeometry(4.7, 4.7), clockMat, tx, GY + 24.7, tz + 4.03, false, false);
    const ring = mesh(this.scene, new THREE.TorusGeometry(2.52, 0.14, 10, 44), this.mats.metal, tx, GY + 24.7, tz + 4.06, false, false);
    // little roof lantern + copper spire
    mesh(this.scene, new THREE.BoxGeometry(7.4, 2.0, 5.6), this.mats.cream, tx, towerTop + 1.1, tz, true, true);
    const spireMat = new THREE.MeshStandardMaterial({ color: '#2f5e60', roughness: 0.5, metalness: 0.5 });
    const spire = mesh(this.scene, new THREE.ConeGeometry(6.4, 6.6, 4), spireMat, tx, towerTop + 5.2, tz, true, true); spire.rotation.y = Math.PI / 4;
    const spireTip = mesh(this.scene, new THREE.CylinderGeometry(0.05, 0.12, 2.6, 8), this.mats.steel, tx, towerTop + 9.6, tz, true, false);
    mesh(this.scene, new THREE.SphereGeometry(0.28, 12, 10), this.mats.laneYellow, tx, towerTop + 11.0, tz, false, false);
    // station name board
    const signTex = textBoard({ w: 1024, h: 128, bg: '#11151c', border: '#FFC83D', radius: 16, lines: [{ text: 'ЦЕНТРАЛЬНИЙ ВОКЗАЛ', size: 64, color: '#FFD15C', weight: 900, y: 68 }] });
    mesh(this.scene, new THREE.BoxGeometry(19.4, 2.5, 0.3), this.mats.roofDark, tx, GY + 15.1, tz + 3.92, true, true);
    const signMat = new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false });
    mesh(this.scene, new THREE.PlaneGeometry(18.8, 2.3), signMat, tx, GY + 15.1, tz + 4.09, false, false);
    // entrance: dark glazed doors at the tower base
    mesh(this.scene, rbox(7.8, 4.1, 0.22, 0.12, 2), this.mats.roofDark, tx, GY + 2.1, tz + 3.9, true, true);
    for (let k = -2; k <= 2; k++) {
      mesh(this.scene, rbox(1.32, 3.5, 0.08, 0.06, 2), this.mats.glassOpaque, tx + k * 1.46, GY + 2.02, tz + 4.02, false, true);
      mesh(this.scene, new THREE.BoxGeometry(0.05, 0.55, 0.06), this.mats.steel, tx + k * 1.46 + (k < 0 ? 0.5 : 0.42), GY + 1.95, tz + 4.09, false, false);
    }
    // entrance canopy and its columns
    mesh(this.scene, rbox(22, 0.34, 6.2, 0.14, 3), this.mats.metal, tx, GY + 4.42, tz + 7.0, true, true);
    mesh(this.scene, new THREE.BoxGeometry(21.2, 0.08, 5.4), new THREE.MeshBasicMaterial({ color: '#ffd58a', toneMapped: false }), tx, GY + 4.22, tz + 7.0, false, false);
    for (const ox of [-9.6, -3.2, 3.2, 9.6]) {
      mesh(this.scene, new THREE.CylinderGeometry(0.2, 0.24, 4.26, 12), this.mats.metal, tx + ox, GY + 2.13, tz + 9.4, true, true);
    }
    this.colliders.push({ type: 'building', minX: hx - 18.6, maxX: hx + 18.6, minZ: hz - 24.6, maxZ: hz + 24.6, h: GY + 12 });
    this.colliders.push({ type: 'building', minX: tx - 5.9, maxX: tx + 5.9, minZ: tz - 4.6, maxZ: tz + 4.5, h: towerTop + 8 });
    // plaza furniture (east half of the block, around the bus stop)
    this._addFlowerBed(cx + 27, cz - 24, 8.5, 2.4, 0.0, GY, 0);
    this._addFlowerBed(cx + 27, cz + 13.5, 8.5, 2.4, 0.0, GY, 1);
    this._addBench(cx + 25, cz - 9, Math.PI / 2, GY);
    this._addBench(cx + 25, cz + 4, -Math.PI / 2, GY);
    this._addBench(cx + 36, cz + 18, Math.PI, GY);
    for (const [ox, oz, s] of [[23, -34, 1.1], [37, -16, 0.95], [38, 30, 1.05], [16, 34, 1.0], [30, 33, 0.9], [-38, 36, 1.0], [-31, 36, 0.9]]) this._addTree(cx + ox, cz + oz, s, GY, 0.3 + ox * 0.01);
    // flag poles
    for (const [ox, oz] of [[18, 21], [21.5, 21], [25, 21]]) this.flagPoles.push({ x: cx + ox, z: cz + oz, y: GY, h: 8.5, color: this.flagPoles.length % 2 === 0 ? '#2f6fdb' : '#ffcb3d' });
  }

  buildBotanical(cx, cz) {
    const GY = 0.286;
    // crossing promenade + circular plaza around the greenhouse
    this._path(cx, cz, 3.6, 86);
    this._path(cx, cz, 86, 3.6);
    const circle = mesh(this.scene, new THREE.CircleGeometry(15, 48), this.mats.path, cx, 0.305, cz, false, true); circle.rotation.x = -Math.PI / 2;
    // glass dome greenhouse in the north-west quadrant
    const gx = cx - 21, gz = cz - 21;
    mesh(this.scene, new THREE.CylinderGeometry(10.8, 11.2, 2.3, 32), this.mats.stone, gx, GY + 1.15, gz, true, true);
    const dome = mesh(this.scene, new THREE.SphereGeometry(10.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), this.mats.greenhouse, gx, GY + 2.3, gz, false, false);
    for (let k = 0; k < 8; k++) {
      const rib = mesh(this.scene, new THREE.TorusGeometry(10.25, 0.075, 6, 36, Math.PI), this.mats.steel, gx, GY + 2.3, gz, false, false);
      rib.rotation.y = k * Math.PI / 8;
    }
    const band = mesh(this.scene, new THREE.TorusGeometry(10.3, 0.1, 6, 48), this.mats.steel, gx, GY + 4.6, gz, false, false); band.rotation.x = Math.PI / 2;
    mesh(this.scene, new THREE.SphereGeometry(0.55, 12, 10), this.mats.laneYellow, gx, GY + 12.65, gz, false, false);
    // plants glimpsed through the glass
    const plantMat = new THREE.MeshStandardMaterial({ color: '#357a48', roughness: 0.85 });
    const rndP = seeded(88);
    for (let k = 0; k < 9; k++) {
      const a = rndP() * Math.PI * 2, r = rndP() * 6.5;
      mesh(this.scene, new THREE.IcosahedronGeometry(1.0 + rndP() * 1.2, 1), plantMat, gx + Math.cos(a) * r, GY + 3.3 + rndP() * 1.8, gz + Math.sin(a) * r, false, false);
    }
    this.colliders.push({ type: 'building', minX: gx - 10.9, maxX: gx + 10.9, minZ: gz - 10.9, maxZ: gz + 10.9, h: GY + 12 });
    // pond in the south-west quadrant
    this._addPond(cx - 22, cz + 22, 13.5, 9.5);
    // parterre flower beds in the south-east quadrant (symmetrical embroidery)
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
      if (a === 1 && b === 1) continue;
      this._addFlowerBed(cx + 14 + a * 8.2, cz + 13 + b * 8.2, 6.0, 2.3, (a + b) % 2 ? Math.PI / 2 : 0, GY, (a * 3 + b) % 4);
    }
    this._addFlowerBed(cx + 22.2, cz + 22.2, 4.4, 4.4, 0, GY, 2);
    // north-east grove: winding secondary path and benches
    this._path(cx + 21, cz - 8, 3.0, 26);
    this._addBench(cx + 7, cz - 23, Math.PI / 2, GY);
    this._addBench(cx + 10, cz + 28, -Math.PI / 2, GY);
    this._addBench(cx - 8, cz + 9, Math.PI, GY);
    this._addBench(cx - 8, cz - 9, 0, GY);
    // trees, deliberately kept off the paths and buildings
    const spots = [[-36, 4], [-32, 36], [-36, 16], [10, -34], [18, -32], [34, -36], [35, -15], [37, 6], [34, 34], [24, 37], [10, 37], [37, 20], [-10, -12], [-14, -5], [9, -9], [28, -22]];
    spots.forEach(([ox, oz], k) => this._addTree(cx + ox, cz + oz, 0.9 + (k % 4) * 0.08, GY, 0.25 + k * 0.05));
  }

  buildVictoryPark(cx, cz) {
    const GY = 0.286;
    // radial paths from a central round plaza to all four sides
    const plaza = mesh(this.scene, new THREE.CircleGeometry(16, 56), new THREE.MeshStandardMaterial({ map: this.tex.parkPlaza.clone(), roughness: 0.88 }), cx, 0.306, cz, false, true);
    plaza.material.map.wrapS = plaza.material.map.wrapT = THREE.RepeatWrapping; plaza.material.map.repeat.set(2.2, 2.2); plaza.material.map.needsUpdate = true;
    plaza.rotation.x = -Math.PI / 2;
    this._path(cx, cz, 4.2, 86, 0.3);
    this._path(cx, cz, 86, 4.2, 0.3);
    this._path(cx + 20, cz + 20, 3.0, 34, 0.299).rotation.y = Math.PI / 4;
    this._path(cx - 20, cz - 20, 3.0, 34, 0.299).rotation.y = Math.PI / 4;
    // fountain
    const fx = cx, fz = cz;
    mesh(this.scene, new THREE.CylinderGeometry(7.4, 7.8, 0.75, 48), this.mats.stone, fx, GY + 0.375, fz, true, true);
    mesh(this.scene, new THREE.CylinderGeometry(6.6, 6.6, 0.22, 48), this.mats.water, fx, GY + 0.7, fz, false, true);
    const rim = mesh(this.scene, new THREE.TorusGeometry(7.4, 0.22, 10, 56), this.mats.cream, fx, GY + 0.78, fz, true, true); rim.rotation.x = Math.PI / 2;
    mesh(this.scene, new THREE.CylinderGeometry(1.0, 1.45, 1.75, 20), this.mats.stone, fx, GY + 1.2, fz, true, true);
    mesh(this.scene, new THREE.CylinderGeometry(2.7, 2.2, 0.34, 32), this.mats.cream, fx, GY + 2.25, fz, true, true);
    mesh(this.scene, new THREE.CylinderGeometry(2.35, 2.35, 0.1, 32), this.mats.water, fx, GY + 2.44, fz, false, false);
    mesh(this.scene, new THREE.CylinderGeometry(0.28, 0.5, 1.2, 14), this.mats.stone, fx, GY + 2.95, fz, true, true);
    mesh(this.scene, new THREE.SphereGeometry(0.46, 14, 10), this.mats.laneYellow, fx, GY + 3.65, fz, false, false);
    // stylised water jets (animated in update)
    const jetMat = new THREE.MeshBasicMaterial({ color: '#d6f4ff', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    this.fountainJets = [];
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2;
      const jet = mesh(this.scene, new THREE.CylinderGeometry(0.035, 0.12, 2.9, 7), jetMat, fx + Math.cos(a) * 1.05, GY + 3.3, fz + Math.sin(a) * 1.05, false, false);
      jet.rotation.z = Math.cos(a) * 0.52; jet.rotation.x = -Math.sin(a) * 0.52;
      jet.userData.base = jet.position.clone(); jet.userData.angle = a; this.fountainJets.push(jet);
    }
    const centerJet = mesh(this.scene, new THREE.CylinderGeometry(0.04, 0.16, 4.2, 8), jetMat, fx, GY + 5.9, fz, false, false);
    this.fountainJets.push(centerJet); centerJet.userData.base = centerJet.position.clone(); centerJet.userData.center = true;
    this.colliders.push({ type: 'building', minX: fx - 7.7, maxX: fx + 7.7, minZ: fz - 7.7, maxZ: fz + 7.7, h: GY + 2.6 });
    // ring of benches and flower beds around the fountain
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + k * Math.PI / 2;
      this._addBench(fx + Math.cos(a) * 11.2, fz + Math.sin(a) * 11.2, -a + Math.PI / 2, GY);
      this._addFlowerBed(fx + Math.cos(a + 0.78) * 11.6, fz + Math.sin(a + 0.78) * 11.6, 5.0, 1.8, -a - 0.78 + Math.PI / 2, GY, k % 4);
    }
    // pond in the south-west quadrant with a small wooden bridge
    this._addPond(cx - 22, cz + 22, 12.0, 8.2);
    // trees in all four quadrants
    const spots = [[-34, -34], [-26, -36], [-36, -22], [-14, -35], [-35, 12], [-35, 33], [35, -34], [25, -36], [36, -24], [12, -34], [34, -14], [35, 35], [26, 36], [37, 22], [14, 35], [36, 12], [-10, 34], [-28, 38]];
    spots.forEach(([ox, oz], k) => this._addTree(cx + ox, cz + oz, 0.92 + (k % 3) * 0.1, GY, 0.2 + (k % 5) * 0.08));
    // park entrance arches on the west (facing the bus stop) and north
    this._parkArch(cx - 43.2, cz, Math.PI / 2, 'ПАРК ПЕРЕМОГИ');
    this._parkArch(cx, cz - 43.2, 0, 'ПАРК ПЕРЕМОГИ');
  }

  _parkArch(x, z, ry, text) {
    const g = new THREE.Group(); g.position.set(x, 0.28, z); g.rotation.y = ry; this.scene.add(g);
    for (const side of [-1, 1]) {
      mesh(g, new THREE.BoxGeometry(0.62, 5.4, 0.62), this.mats.cream, side * 5.6, 2.7, 0, true, true);
      mesh(g, new THREE.BoxGeometry(0.9, 0.35, 0.9), this.mats.stone, side * 5.6, 0.2, 0, true, true);
      mesh(g, new THREE.SphereGeometry(0.42, 12, 10), this.mats.laneYellow, side * 5.6, 5.7, 0, true, true);
    }
    mesh(g, rbox(13.2, 1.4, 0.5, 0.16, 2), this.mats.roofDark, 0, 5.25, 0, true, true);
    const tex = textBoard({ w: 1024, h: 112, bg: 'transparent', lines: [{ text, size: 62, color: '#FFD15C', weight: 900, y: 62 }] });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
    for (const side of [-1, 1]) {
      const p = mesh(g, new THREE.PlaneGeometry(12.4, 1.35), mat, 0, 5.25, side * 0.27, false, false);
      if (side === -1) p.rotation.y = Math.PI;
    }
  }

  buildEastPark(cx, cz) {
    const GY = 0.286;
    const wx = cx - 5, wz = cz + 3; // ferris wheel centre on the ground plane
    const hubY = 19.6, R = 15.6;
    // promenade from the east edge to the wheel plaza
    this._path(cx, cz + 3, 90, 4.4, 0.3);
    this._path(cx - 8, cz, 4.2, 88, 0.299);
    const plaza = mesh(this.scene, new THREE.CircleGeometry(14.5, 52), new THREE.MeshStandardMaterial({ map: this.tex.parkPlaza.clone(), roughness: 0.88 }), wx, 0.308, wz, false, true);
    plaza.material.map.wrapS = plaza.material.map.wrapT = THREE.RepeatWrapping; plaza.material.map.repeat.set(2, 2); plaza.material.map.needsUpdate = true; plaza.rotation.x = -Math.PI / 2;

    /* --- Ferris wheel --- */
    const root = new THREE.Group(); root.position.set(wx, GY, wz); root.rotation.y = 0.66; this.scene.add(root);
    const wheel = new THREE.Group(); wheel.position.set(0, hubY, 0); root.add(wheel);
    const rimMat = new THREE.MeshStandardMaterial({ color: '#f3ead8', roughness: 0.35, metalness: 0.5, envMapIntensity: 1.0 });
    const rim2Mat = new THREE.MeshStandardMaterial({ color: '#ffc83d', roughness: 0.4, metalness: 0.4, emissive: '#ffc83d', emissiveIntensity: 0.12 });
    const r1 = mesh(wheel, new THREE.TorusGeometry(R, 0.28, 10, 80), rimMat, 0, 0, 0, true, false);
    const r2 = mesh(wheel, new THREE.TorusGeometry(R - 1.25, 0.11, 8, 72), rim2Mat, 0, 0, 0, false, false);
    const r3 = mesh(wheel, new THREE.TorusGeometry(R * 0.42, 0.09, 8, 48), rimMat, 0, 0, -0.0, false, false);
    for (let k = 0; k < 16; k++) {
      const a = k / 16 * Math.PI * 2;
      const spoke = mesh(wheel, new THREE.CylinderGeometry(0.075, 0.075, R - 0.4, 6), k % 2 ? rimMat : rim2Mat, Math.sin(a) * (R - 0.4) / 2, Math.cos(a) * (R - 0.4) / 2, 0, k % 2 === 0, false);
      spoke.rotation.z = -a;
      if (k % 4 === 0) {
        const brace = mesh(wheel, new THREE.CylinderGeometry(0.05, 0.05, R * 0.63, 5), rimMat, 0, 0, 0.32, false, false);
        // decorative cross-bracing between spokes
        const a2 = a + Math.PI / 8;
        brace.geometry.dispose(); brace.geometry = new THREE.CylinderGeometry(0.045, 0.045, 2 * R * Math.sin(Math.PI / 16), 5);
        brace.position.set(Math.sin(a2) * R * Math.cos(Math.PI / 16), Math.cos(a2) * R * Math.cos(Math.PI / 16), 0); brace.rotation.z = -a2 + Math.PI / 2;
      }
    }
    const hub = mesh(wheel, new THREE.CylinderGeometry(1.25, 1.25, 1.5, 24), this.mats.metal, 0, 0, 0, true, false); hub.rotation.x = Math.PI / 2;
    const hubCap = mesh(wheel, new THREE.CylinderGeometry(0.7, 0.7, 1.7, 20), rim2Mat, 0, 0, 0, false, false); hubCap.rotation.x = Math.PI / 2;
    // A-frame supports
    const strut = (ax, ay, az, bx, by, bz, radius, mat) => {
      const a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz), d = new THREE.Vector3().subVectors(b, a), len = d.length();
      const m = mesh(root, new THREE.CylinderGeometry(radius, radius, len, 10), mat, (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2, true, true);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
    };
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) strut(sx * 6.6, 0.35, sz * 2.4, 0, hubY, sz * 0.8, 0.34, this.mats.metal);
    strut(-6.0, 8.2, 2.2, 6.0, 8.2, 2.2, 0.16, this.mats.metal);
    strut(-6.0, 8.2, -2.2, 6.0, 8.2, -2.2, 0.16, this.mats.metal);
    // boarding platform
    mesh(root, rbox(15.5, 0.55, 8.5, 0.16, 2), this.mats.stone, 0, 0.28, 0.4, true, true);
    mesh(root, rbox(11, 0.16, 2.6, 0.06, 2), this.mats.wood, 0, 0.63, 3.6, true, true);
    const edge = mesh(root, new THREE.BoxGeometry(15.8, 0.08, 8.8), this.mats.laneYellow, 0, 0.57, 0.4, false, false);

    // gondolas are kept upright in root space and orbited manually in update()
    const gondolaColors = ['#e8524a', '#ffc83d', '#2e86de', '#39b980', '#f28c28', '#8e5bd9', '#e85d9e', '#22b8cf', '#f5e9d0', '#4f6bd8', '#e8524a', '#39b980'];
    const gondolas = [];
    for (let k = 0; k < 12; k++) {
      const g = new THREE.Group();
      const c = gondolaColors[k];
      const body = mesh(g, rbox(1.72, 1.38, 1.34, 0.34, 3), new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.25, envMapIntensity: 0.8 }), 0, 0, 0, true, false);
      mesh(g, rbox(1.78, 0.52, 1.38, 0.2, 2), this.mats.glassOpaque, 0, 0.22, 0, false, false);
      mesh(g, rbox(1.92, 0.16, 1.5, 0.07, 2), this.mats.cream, 0, 0.76, 0, true, false);
      mesh(g, new THREE.BoxGeometry(0.08, 0.9, 0.09), this.mats.metal, 0, 1.26, 0, false, false);
      mesh(g, new THREE.CylinderGeometry(0.09, 0.09, 0.42, 8), this.mats.metal, 0, 1.62, 0, false, false).rotation.z = Math.PI / 2;
      root.add(g); gondolas.push({ group: g, phase: k / 12 * Math.PI * 2 });
    }
    this.ferris = { root, wheel, gondolas, hubY, R, t: 0 };
    const baseWorld = new THREE.Vector3(wx, GY, wz);
    this.colliders.push({ type: 'building', minX: wx - 8.6, maxX: wx + 8.6, minZ: wz - 8.6, maxZ: wz + 8.6, h: 4 });

    // pond in the south-west quadrant
    this._addPond(cx - 25, cz + 25, 11.5, 8.0);
    // photo-point flower beds on the east side
    for (let k = 0; k < 4; k++) this._addFlowerBed(cx + 22, cz - 22 + k * 9.5, 7.5, 2.2, 0, GY, (k + 1) % 4);
    for (let k = 0; k < 2; k++) this._addFlowerBed(cx + 35, cz - 14 + k * 16, 7.0, 2.2, Math.PI / 2, GY, k);
    this._addBench(cx + 14, cz - 16, -Math.PI / 2, GY);
    this._addBench(cx + 14, cz + 24, Math.PI / 2, GY);
    this._addBench(cx - 11, cz - 20, 0, GY);
    this._addBench(cx - 20, cz + 6, Math.PI, GY);
    // ticket kiosk
    const kx = cx + 18, kz = cz - 1.5;
    const kiosk = new THREE.Group(); kiosk.position.set(kx, GY, kz); kiosk.rotation.y = -0.5; this.scene.add(kiosk);
    mesh(kiosk, rbox(3.4, 3.2, 3.0, 0.2, 3), this.mats.cream, 0, 1.6, 0, true, true);
    mesh(kiosk, rbox(4.0, 0.28, 3.6, 0.1, 2), this.mats.roofDark, 0, 3.34, 0, true, true);
    mesh(kiosk, rbox(2.6, 1.3, 0.1, 0.08, 2), this.mats.glassOpaque, 0, 2.1, 1.52, false, false);
    mesh(kiosk, rbox(2.4, 0.24, 0.7, 0.08, 2), this.mats.wood, 0, 1.15, 1.8, true, true);
    const kioskSign = textBoard({ w: 768, h: 160, bg: '#11151c', border: '#FFC83D', radius: 18, lines: [{ text: 'КОЛЕСО ОГЛЯДУ', size: 54, color: '#FFD15C', weight: 900, y: 68 }, { text: 'КВИТКИ · 16', size: 34, color: '#ffffff', weight: 700, y: 122 }] });
    mesh(kiosk, new THREE.PlaneGeometry(3.6, 0.75), new THREE.MeshBasicMaterial({ map: kioskSign, toneMapped: false }), 0, 3.86, 0.6, false, false);
    this.colliders.push({ type: 'building', minX: kx - 2.2, maxX: kx + 2.2, minZ: kz - 2.2, maxZ: kz + 2.2, h: GY + 3.6 });
    // trees around the perimeter
    const spots = [[-36, -36], [-24, -37], [-37, -22], [36, -36], [24, -36], [37, -26], [-36, 12], [-37, 35], [36, 36], [24, 38], [38, 30], [-14, 37], [-30, 33], [8, 38]];
    spots.forEach(([ox, oz], k) => this._addTree(cx + ox, cz + oz, 0.92 + (k % 4) * 0.07, GY, 0.2 + (k % 5) * 0.07));
  }

  buildMarket(cx, cz) {
    const GY = 0.286;
    // welcome arch at the south entrance (facing the bus stop)
    const arch = new THREE.Group(); arch.position.set(cx + 1, GY, cz - 32); this.scene.add(arch);
    for (const side of [-1, 1]) {
      mesh(arch, rbox(0.75, 6.8, 0.75, 0.1, 2), this.mats.cream, side * 9.2, 3.4, 0, true, true);
      mesh(arch, rbox(1.25, 0.45, 1.25, 0.12, 2), this.mats.stone, side * 9.2, 0.22, 0, true, true);
    }
    mesh(arch, rbox(20.6, 2.3, 0.55, 0.16, 2), this.mats.roofDark, 0, 6.65, 0, true, true);
    const atex = textBoard({ w: 1024, h: 112, bg: 'transparent', lines: [{ text: 'ПІВДЕННИЙ РИНОК', size: 62, color: '#FFD15C', weight: 900, y: 62 }] });
    const amat = new THREE.MeshBasicMaterial({ map: atex, transparent: true, toneMapped: false });
    const ap1 = mesh(arch, new THREE.PlaneGeometry(19.2, 2.0), amat, 0, 6.65, 0.29, false, false);
    const ap2 = mesh(arch, new THREE.PlaneGeometry(19.2, 2.0), amat, 0, 6.65, -0.29, false, false); ap2.rotation.y = Math.PI;
    // festive little flag pennants over the entrance
    const penMats = ['#e8524a', '#ffc83d', '#2e86de', '#39b980', '#f28c28', '#8e5bd9'].map(c => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, toneMapped: false }));
    for (let k = 0; k < 21; k++) {
      const x = -8.4 + k * 0.84;
      const y = 5.42 - Math.cos((k / 20 - 0.5) * Math.PI) * 0.34;
      const tri = new THREE.BufferGeometry();
      tri.setAttribute('position', new THREE.Float32BufferAttribute([-0.3, 0, 0, 0.3, 0, 0, 0, -0.68, 0], 3));
      tri.computeVertexNormals();
      const f = mesh(arch, tri, penMats[k % penMats.length], x, y, 0.31, false, false);
      f.rotation.z = (k % 2 ? -1 : 1) * 0.06;
    }
    const line = mesh(arch, new THREE.BoxGeometry(18.8, 0.035, 0.035), this.mats.metal, 0, 5.28, 0.31, false, false);

    // four striped awning styles
    const awningMats = [
      new THREE.MeshStandardMaterial({ map: makeStripeTexture('#ffc83d', '#f7f1e3', 7), roughness: 0.8, side: THREE.DoubleSide }),
      new THREE.MeshStandardMaterial({ map: makeStripeTexture('#d94a3f', '#f7efe2', 7), roughness: 0.8, side: THREE.DoubleSide }),
      new THREE.MeshStandardMaterial({ map: makeStripeTexture('#2b9c92', '#f5f0e6', 7), roughness: 0.8, side: THREE.DoubleSide }),
      new THREE.MeshStandardMaterial({ map: makeStripeTexture('#3f6fd8', '#f5f0e6', 7), roughness: 0.8, side: THREE.DoubleSide }),
    ];
    const woodMats = [this.mats.wood, this.mats.woodLight, new THREE.MeshStandardMaterial({ color: '#80573c', roughness: 0.8 })];
    const goodsMats = ['#d94a3f', '#ffb627', '#6fae48', '#f08c3a', '#8d58c9', '#e3c35a', '#e4547c'].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }));
    const stallSpots = [
      [-26, -13, Math.PI / 2], [-26, 0, Math.PI / 2], [-26, 13, Math.PI / 2],
      [26, -13, -Math.PI / 2], [26, 0, -Math.PI / 2], [26, 13, -Math.PI / 2],
      [-11, 25, Math.PI], [0, 25, Math.PI], [11, 25, Math.PI],
    ];
    stallSpots.forEach(([ox, oz, ry], idx) => {
      const g = new THREE.Group(); g.position.set(cx + ox, GY, cz + oz); g.rotation.y = ry; this.scene.add(g);
      const wm = woodMats[idx % woodMats.length];
      // counter & skirt
      mesh(g, rbox(4.5, 1.05, 1.85, 0.08, 2), wm, 0, 0.56, 0, true, true);
      mesh(g, new THREE.BoxGeometry(4.7, 0.16, 2.05), this.mats.cream, 0, 1.12, 0, true, true);
      mesh(g, new THREE.BoxGeometry(4.3, 0.82, 0.08), awningMats[idx % 4], 0, 0.52, 0.96, false, false);
      // posts
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(g, new THREE.BoxGeometry(0.12, 3.15, 0.12), this.mats.metal, sx * 2.1, 1.58, sz * 0.82, true, true);
      // pitched canopy (two slanted leaves)
      const leafF = mesh(g, new THREE.BoxGeometry(5.15, 0.09, 2.0), awningMats[idx % 4], 0, 3.32, 0.62, true, true); leafF.rotation.x = 0.24;
      const leafB = mesh(g, new THREE.BoxGeometry(5.15, 0.09, 2.0), awningMats[idx % 4], 0, 3.32, -0.62, true, true); leafB.rotation.x = -0.24;
      mesh(g, new THREE.BoxGeometry(5.15, 0.1, 0.14), this.mats.metal, 0, 3.56, 0, true, true);
      // scalloped valance
      for (let k = -2; k <= 2; k++) mesh(g, new THREE.BoxGeometry(0.96, 0.34, 0.05), awningMats[idx % 4], k * 1.0, 2.89, 1.5, false, false);
      // crates of produce
      const rnd = seeded(300 + idx * 17);
      for (let k = 0; k < 4; k++) {
        const gx = -1.55 + k * 1.03, gm = goodsMats[Math.floor(rnd() * goodsMats.length)];
        mesh(g, rbox(0.82, 0.3, 0.72, 0.05, 2), woodMats[(idx + k) % 3], gx, 1.36, 0.16 + (k % 2) * 0.16, true, true);
        for (let n = 0; n < 5; n++) {
          const r = 0.115 + rnd() * 0.035;
          mesh(g, new THREE.SphereGeometry(r, 8, 6), goodsMats[Math.floor(rnd() * goodsMats.length)], gx - 0.28 + (n % 3) * 0.25, 1.55 + Math.floor(n / 3) * 0.12, 0.02 + Math.floor(n / 3) * 0.18, false, false);
        }
        if (k === 1 && idx % 2 === 0) { const sp = Math.floor(rnd() * goodsMats.length); mesh(g, rbox(0.82, 0.34, 0.72, 0.05, 2), woodMats[0], gx, 1.78, 0.18, true, true); mesh(g, new THREE.SphereGeometry(0.2, 10, 8), goodsMats[sp], gx, 2.05, 0.18, false, false); }
      }
      // hanging price board
      mesh(g, rbox(1.25, 0.42, 0.06, 0.05, 2), this.mats.roofDark, 1.35, 2.55, 1.46, false, false);
      mesh(g, new THREE.BoxGeometry(0.9, 0.05, 0.04), this.mats.cream, 1.35, 2.6, 1.5, false, false);
      mesh(g, new THREE.BoxGeometry(0.62, 0.04, 0.04), this.mats.cream, 1.28, 2.48, 1.5, false, false);
      // collision footprint (square approximation)
      this.colliders.push({ type: 'building', minX: cx + ox - (Math.abs(Math.sin(ry)) > 0.5 ? 1.7 : 2.8), maxX: cx + ox + (Math.abs(Math.sin(ry)) > 0.5 ? 1.7 : 2.8), minZ: cz + oz - (Math.abs(Math.sin(ry)) > 0.5 ? 2.8 : 1.7), maxZ: cz + oz + (Math.abs(Math.sin(ry)) > 0.5 ? 2.8 : 1.7), h: GY + 3.5 });
    });

    // central clock pillar in a round flower island
    const px = cx, pz = cz + 5;
    mesh(this.scene, new THREE.CylinderGeometry(3.3, 3.5, 0.55, 28), this.mats.stone, px, GY + 0.27, pz, true, true);
    this._addFlowerBed(px, pz, 5.4, 5.4, 0, GY + 0.5, 4);
    mesh(this.scene, new THREE.BoxGeometry(0.95, 4.6, 0.95), this.mats.cream, px, GY + 3.0, pz, true, true);
    mesh(this.scene, new THREE.BoxGeometry(1.3, 0.3, 1.3), this.mats.metal, px, GY + 5.36, pz, true, true);
    mesh(this.scene, new THREE.ConeGeometry(0.95, 1.1, 4), this.mats.roofDark, px, GY + 6.05, pz, true, true).rotation.y = Math.PI / 4;
    for (let k = 0; k < 4; k++) {
      const face = mesh(this.scene, new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: this.tex.clock, transparent: true, toneMapped: false }), px + Math.sin(k * Math.PI / 2) * 0.49, GY + 4.55, pz + Math.cos(k * Math.PI / 2) * 0.49, false, false);
      face.rotation.y = k * Math.PI / 2;
    }
    this.colliders.push({ type: 'building', minX: px - 3.3, maxX: px + 3.3, minZ: pz - 3.3, maxZ: pz + 3.3, h: GY + 5.5 });

    // string of warm bulbs criss-crossing the aisle
    const bulbs = [];
    for (const bz of [-16, -2, 12]) for (let k = 0; k <= 22; k++) {
      const t = k / 22, x = cx - 24 + t * 48, z = cz + bz + Math.sin(t * Math.PI) * 2.2, y = GY + 5.75 - Math.sin(t * Math.PI) * 0.9;
      bulbs.push(this._mat4(x, y, z, 0.13, 0.13, 0.13));
    }
    const bulbMat = new THREE.MeshBasicMaterial({ color: '#FFE3A1', toneMapped: false });
    this._instanced(new THREE.SphereGeometry(1, 8, 6), bulbMat, bulbs, null, false, false);
    // slender poles holding the strings
    for (const bz of [-16, -2, 12]) for (const sx of [-1, 1]) {
      mesh(this.scene, new THREE.CylinderGeometry(0.08, 0.11, 5.8, 8), this.mats.metal, cx + sx * 24, GY + 2.9, cz + bz, true, true);
    }
    this._addBench(cx - 15, cz - 27, 0, GY);
    this._addBench(cx + 15, cz - 27, 0, GY);
    for (const [ox, oz, s] of [[-39, -37, 1.0], [39, -37, 1.0], [-39, -20, 0.9], [39, -20, 0.9], [-39, 20, 0.95], [39, 20, 0.95], [-39, 38, 1.0], [39, 38, 1.0], [-14, 38, 0.85], [14, 38, 0.85]]) this._addTree(cx + ox, cz + oz, s, GY, 0.3 + ox * 0.01);
  }

  /* ---------------- bus stops ---------------- */
  buildStops() {
    const posterTex = this.tex.shelterPoster;
    const flagTex = this.tex.stopFlag;
    const posterMat = new THREE.MeshBasicMaterial({ map: posterTex, toneMapped: false });
    const flagMat = new THREE.MeshBasicMaterial({ map: flagTex, transparent: true, alphaTest: 0.1, toneMapped: false });
    const zoneMat = new THREE.MeshBasicMaterial({ map: this.tex.stopZone, transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, toneMapped: false });
    const glassMat = this.mats.glass;
    STOPS.forEach((s, idx) => {
      const g = new THREE.Group(); g.position.set(s.x, 0.286, s.z); g.rotation.y = s.yaw; this.scene.add(g);
      // painted zone on the carriageway
      const zone = mesh(g, new THREE.PlaneGeometry(2.8, 12.5), zoneMat, 0, -0.256, 0, false, false);
      zone.rotation.x = -Math.PI / 2; zone.renderOrder = 3;
      // small yellow curb mark
      mesh(g, new THREE.BoxGeometry(0.18, 0.035, 9.5), this.mats.laneYellow, -10.72, 0.02, 0, false, false);
      // shelter (local -X is curb side)
      const sx = -12.65;
      mesh(g, rbox(2.05, 0.14, 5.6, 0.065, 2), this.mats.roofDark, sx, 2.76, 0, true, true);
      mesh(g, rbox(0.24, 0.16, 5.6, 0.055, 2), this.mats.laneYellow, sx + 0.98, 2.79, 0, true, true);
      mesh(g, new THREE.BoxGeometry(0.1, 0.1, 4.8), this.mats.metal, sx - 0.8, 2.67, 0, true, true);
      mesh(g, new THREE.BoxGeometry(0.1, 0.1, 4.8), this.mats.metal, sx - 0.8, 0.52, 0, true, true);
      const back = mesh(g, new THREE.BoxGeometry(0.055, 2.12, 4.65), glassMat, sx - 0.92, 1.6, 0, false, false);
      for (const pz of [-2.42, 2.42]) mesh(g, new THREE.CylinderGeometry(0.06, 0.065, 2.7, 8), this.mats.metal, sx + 0.78, 1.35, pz, true, true);
      // bench
      mesh(g, rbox(0.54, 0.085, 3.15, 0.035, 2), this.mats.woodLight, sx - 0.45, 0.62, -0.35, true, true);
      mesh(g, rbox(0.075, 0.42, 3.15, 0.03, 2), this.mats.woodLight, sx - 0.73, 0.93, -0.35, true, true);
      for (const pz of [-1.5, 0.8]) mesh(g, new THREE.BoxGeometry(0.46, 0.5, 0.09), this.mats.metal, sx - 0.47, 0.33, pz, true, true);
      // advertising lightbox
      mesh(g, rbox(0.13, 1.72, 1.18, 0.05, 2), this.mats.roofDark, sx - 0.9, 1.62, 1.55, true, true);
      const poster = mesh(g, new THREE.PlaneGeometry(0.92, 1.38), posterMat, sx - 0.825, 1.62, 1.55, false, false);
      poster.rotation.y = Math.PI / 2;
      // stop flag on a pole by the curb
      mesh(g, new THREE.CylinderGeometry(0.055, 0.065, 3.62, 8), this.mats.metal, -10.82, 1.81, 4.28, true, true);
      mesh(g, rbox(0.76, 0.92, 0.13, 0.08, 2), this.mats.roofDark, -10.82, 3.35, 4.28, true, true);
      const f1 = mesh(g, new THREE.PlaneGeometry(0.72, 0.86), flagMat, -10.82, 3.35, 4.352, false, false);
      const f2 = mesh(g, new THREE.PlaneGeometry(0.72, 0.86), flagMat, -10.82, 3.35, 4.208, false, false); f2.rotation.y = Math.PI;
      // stop name plate along the roof (readable when approaching along +Z)
      const nameTex = textBoard({ w: 768, h: 96, bg: '#11151c', border: null, radius: 12, lines: [{ text: s.name.toUpperCase(), size: 46, color: '#FFD15C', weight: 800, y: 52 }] });
      const nameMat = new THREE.MeshBasicMaterial({ map: nameTex, toneMapped: false });
      mesh(g, new THREE.BoxGeometry(3.5, 0.44, 0.08), this.mats.roofDark, sx + 0.1, 2.52, -2.86, true, true);
      const np = mesh(g, new THREE.PlaneGeometry(3.32, 0.38), nameMat, sx + 0.1, 2.52, -2.91, false, false); np.rotation.y = Math.PI;
      const np2 = mesh(g, new THREE.PlaneGeometry(3.32, 0.38), nameMat, sx + 0.1, 2.52, -2.81, false, false);
      // bold number plaque on the outer shelter roof
      // collider around the shelter
      const r = { x: -Math.cos(s.yaw), z: Math.sin(s.yaw) };
      const cxS = s.x + r.x * 12.85, czS = s.z + r.z * 12.85;
      const hx = Math.abs(r.x) < 0.5 ? 1.2 : 2.95, hz = Math.abs(r.x) < 0.5 ? 2.95 : 1.2;
      this.colliders.push({ type: 'shelter', minX: cxS - hx, maxX: cxS + hx, minZ: czS - hz, maxZ: czS + hz, h: 3.1 });
      this.stopObjects.push({ group: g, def: s, index: idx });
    });
  }

  /* ---------------- outer tree belt ---------------- */
  buildOuterTreeLine() {
    const rnd = seeded(9091);
    for (const d of [343, 362]) for (let v = -350; v <= 350; v += 28) {
      const jitter = (rnd() - 0.5) * 7;
      this.treeSpots.push({ x: v + jitter, z: d + (rnd() - 0.5) * 4, s: 1.0 + rnd() * 0.38, y: 0.22, tone: rnd() });
      this.treeSpots.push({ x: v + jitter, z: -d + (rnd() - 0.5) * 4, s: 1.0 + rnd() * 0.38, y: 0.22, tone: rnd() });
      this.treeSpots.push({ x: d + (rnd() - 0.5) * 4, z: v + jitter, s: 1.0 + rnd() * 0.38, y: 0.22, tone: rnd() });
      this.treeSpots.push({ x: -d + (rnd() - 0.5) * 4, z: v + jitter, s: 1.0 + rnd() * 0.38, y: 0.22, tone: rnd() });
    }
  }

  /* ---------------- trees, lamps, benches, flowers ---------------- */
  buildStreetFurniture() {
    const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    const RY = (a) => new THREE.Matrix4().makeRotationY(a);
    const RX = (a) => new THREE.Matrix4().makeRotationX(a);
    const mul = (...ms) => ms.reduce((a, b) => new THREE.Matrix4().multiplyMatrices(a, b));
    const rnd = seeded(2026016);

    // Perimeter street trees (3 per side of every block), skipping shelters.
    const shelterPts = STOPS.map(s => ({ x: s.x - Math.cos(s.yaw) * 12.8, z: s.z + Math.sin(s.yaw) * 12.8 }));
    for (const b of this.blocks) {
      const offs = [-30, 0, 30];
      for (const off of offs) for (const side of [0, 1, 2, 3]) {
        const x = side < 2 ? b.cx + off : b.cx + (side === 2 ? 43.3 : -43.3);
        const z = side >= 2 ? b.cz + off : b.cz + (side === 0 ? 43.3 : -43.3);
        if (shelterPts.some(p => Math.hypot(p.x - x, p.z - z) < 5.6)) continue;
        this.treeSpots.push({ x, z, s: 0.9 + rnd() * 0.2, y: 0.287, tone: rnd() });
      }
    }

    // --- trees ---
    const trunkGeo = new THREE.CylinderGeometry(0.15, 0.24, 2.9, 7);
    const leafGeo = new THREE.IcosahedronGeometry(1, 1);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#6b4e37', roughness: 0.92 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.86, metalness: 0.0, flatShading: true, envMapIntensity: 0.35 });
    const tMats = [], c1Mats = [], c2Mats = [], c1Cols = [], c2Cols = [];
    const col = new THREE.Color();
    for (const tp of this.treeSpots) {
      const s = tp.s, y = tp.y, ry = (tp.tone * 6.28) % 6.28;
      tMats.push(mul(T(tp.x, y + 1.45 * s, tp.z), RY(ry), new THREE.Matrix4().makeScale(s, s, s)));
      c1Mats.push(mul(T(tp.x, y + 4.15 * s, tp.z), RY(ry), new THREE.Matrix4().makeScale(1.72 * s, 2.0 * s, 1.72 * s)));
      const ox = Math.cos(ry * 1.7) * 0.62 * s, oz = Math.sin(ry * 1.7) * 0.62 * s;
      c2Mats.push(mul(T(tp.x + ox, y + 5.18 * s, tp.z + oz), RY(ry * 2), new THREE.Matrix4().makeScale(1.08 * s, 1.24 * s, 1.08 * s)));
      const hue = 0.265 + (tp.tone - 0.5) * 0.055;
      col.setHSL(hue, 0.38 + tp.tone * 0.1, 0.3 + tp.tone * 0.1); c1Cols.push(col.clone());
      col.setHSL(hue + 0.015, 0.4 + tp.tone * 0.08, 0.36 + tp.tone * 0.1); c2Cols.push(col.clone());
    }
    this._instanced(trunkGeo, trunkMat, tMats, null, true, false);
    this._instanced(leafGeo, leafMat, c1Mats, c1Cols, true, false);
    this._instanced(leafGeo, leafMat, c2Mats, c2Cols, true, false);

    // --- street lamps ---
    const lampSpots = [];
    for (const b of this.blocks) {
      const sides = [
        { dir: [0, 1], ry: 0, pos: (off) => [b.cx + off, b.cz + 44.0] },
        { dir: [0, -1], ry: Math.PI, pos: (off) => [b.cx + off, b.cz - 44.0] },
        { dir: [1, 0], ry: Math.PI / 2, pos: (off) => [b.cx + 44.0, b.cz + off] },
        { dir: [-1, 0], ry: -Math.PI / 2, pos: (off) => [b.cx - 44.0, b.cz + off] },
      ];
      for (const side of sides) for (const off of [-19, 19]) {
        const [lx, lz] = side.pos(off);
        if (shelterPts.some(p => Math.hypot(p.x - lx, p.z - lz) < 4.8)) continue;
        const baseY = 0.286;
        lampSpots.push({ ...side, x: lx, z: lz, baseY });
      }
    }
    const poleGeo = new THREE.CylinderGeometry(0.07, 0.11, 5.45, 8);
    const armGeo = new THREE.BoxGeometry(0.09, 0.09, 2.15);
    const headGeo = rbox(0.46, 0.14, 0.86, 0.06, 2);
    const poleM = [], armM = [], headM = [], poolM = [];
    for (const lp of lampSpots) {
      const root = mul(T(lp.x, lp.baseY, lp.z), RY(lp.ry));
      poleM.push(mul(root, T(0, 2.72, 0)));
      armM.push(mul(root, T(0, 5.37, 0.96)));
      headM.push(mul(root, T(0, 5.24, 1.74)));
      const hw = new THREE.Vector3(0, 0, 1.74).applyMatrix4(root);
      poolM.push(mul(T(hw.x, 0.038, hw.z), RX(-Math.PI / 2), new THREE.Matrix4().makeScale(13.5, 13.5, 1)));
    }
    this._instanced(poleGeo, this.mats.metal, poleM, null, true, false);
    this._instanced(armGeo, this.mats.metal, armM, null, false, false);
    this._instanced(headGeo, this.lampMat, headM, null, false, false);
    this.lampPools = this._instanced(new THREE.PlaneGeometry(1, 1), this.lampGlowMat, poolM, null, false, false);
    this.lampPools.renderOrder = 4;

    // --- benches ---
    for (const b of this.benches) {
      const root = mul(T(b.x, b.y, b.z), RY(b.ry));
      // store matrices on the bench for the three instanced meshes
      b.root = root;
    }
    const seatGeo = rbox(1.95, 0.1, 0.54, 0.035, 2), backGeo = rbox(1.95, 0.42, 0.085, 0.03, 2), legGeo = new THREE.BoxGeometry(0.11, 0.56, 0.5);
    const seatM = [], backM = [], legM = [];
    for (const b of this.benches) {
      seatM.push(mul(b.root, T(0, 0.57, 0)));
      backM.push(mul(b.root, T(0, 0.89, -0.25), RX(-0.1)));
      legM.push(mul(b.root, T(-0.76, 0.29, 0.02))); legM.push(mul(b.root, T(0.76, 0.29, 0.02)));
    }
    this._instanced(seatGeo, this.mats.woodLight, seatM, null, true, true);
    this._instanced(backGeo, this.mats.woodLight, backM, null, true, true);
    this._instanced(legGeo, this.mats.metal, legM, null, false, true);

    // --- flowers ---
    const palette = ['#f2544b', '#ffc83d', '#ff8fb3', '#ffffff', '#a46cf0', '#ff8a3d', '#f2d24b'];
    const stemM = [], bloomM = [], bloomCols = [];
    const cTmp = new THREE.Color();
    for (const bed of this.flowerBeds) {
      const root = mul(T(bed.x, bed.y, bed.z), RY(bed.ry));
      // planter box
      const boxMesh = mesh(this.scene, new THREE.BoxGeometry(bed.w + 0.3, 0.3, bed.d + 0.3), this.mats.stone, bed.x, bed.y + 0.12, bed.z, true, true); boxMesh.rotation.y = bed.ry;
      const soil = mesh(this.scene, new THREE.BoxGeometry(bed.w - 0.05, 0.08, bed.d - 0.05), new THREE.MeshStandardMaterial({ color: '#4d3a2a', roughness: 0.95 }), bed.x, bed.y + 0.27, bed.z, false, true); soil.rotation.y = bed.ry;
      const cols = Math.max(2, Math.round(bed.w / 0.55)), rows = Math.max(2, Math.round(bed.d / 0.5));
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const lx = (c + 0.5) / cols * bed.w - bed.w / 2 + (rnd() - 0.5) * 0.2;
        const lz = (r + 0.5) / rows * bed.d - bed.d / 2 + (rnd() - 0.5) * 0.16;
        const hgt = 0.28 + rnd() * 0.22;
        const base = mul(root, T(lx, 0.31, lz));
        stemM.push(mul(base, new THREE.Matrix4().makeScale(1, hgt / 0.34, 1)));
        bloomM.push(mul(base, T(0, hgt + 0.1, 0), new THREE.Matrix4().makeScale(1.0 + rnd() * 0.5, 0.9 + rnd() * 0.4, 1.0 + rnd() * 0.5)));
        cTmp.set(palette[(bed.palette + (c % 2) * 2 + Math.floor(rnd() * 2)) % palette.length]);
        bloomCols.push(cTmp.clone());
      }
    }
    const stemGeo = new THREE.BoxGeometry(0.04, 0.34, 0.04);
    const stemMat = new THREE.MeshStandardMaterial({ color: '#4d8a45', roughness: 0.9 });
    const bloomGeo = new THREE.IcosahedronGeometry(0.115, 0);
    const bloomMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7, flatShading: true });
    if (stemM.length) { this._instanced(stemGeo, stemMat, stemM, null, false, false); this._instanced(bloomGeo, bloomMat, bloomM, bloomCols, false, false); }

    // --- flags at the station ---
    for (const f of this.flagPoles) {
      mesh(this.scene, new THREE.CylinderGeometry(0.06, 0.09, f.h, 10), this.mats.steel, f.x, f.y + f.h / 2, f.z, true, true);
      mesh(this.scene, new THREE.SphereGeometry(0.16, 10, 8), this.mats.laneYellow, f.x, f.y + f.h + 0.1, f.z, false, false);
      const flag = mesh(this.scene, new THREE.PlaneGeometry(1.7, 1.05), new THREE.MeshStandardMaterial({ color: f.color, roughness: 0.7, side: THREE.DoubleSide }), f.x + 0.88, f.y + f.h - 0.62, f.z, true, false);
      this.animated.push({ type: 'flag', mesh: flag, phase: f.x * 0.3 });
    }
  }

  /* ---------------- parked cars along the kerbs ---------------- */
  buildParkedCars() {
    const bodyGeo = rbox(1.86, 0.58, 4.25, 0.22, 3);
    const cabinGeo = rbox(1.58, 0.54, 2.25, 0.24, 3);
    const skirtGeo = new THREE.BoxGeometry(1.68, 0.3, 3.7);
    const bodyMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.34, metalness: 0.45, envMapIntensity: 0.95 });
    const glassMat = new THREE.MeshStandardMaterial({ color: '#182734', roughness: 0.16, metalness: 0.6, envMapIntensity: 1.1 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: '#12151a', roughness: 0.85 });
    const palette = ['#e8e6df', '#2b3038', '#c0392b', '#2e6fb5', '#e2b13c', '#5e6b75', '#3c8f6a', '#8a4f9e', '#d9d2c4', '#b7442f', '#f0f0ec', '#39424f'];
    const rnd = seeded(4242);
    const bodyM = [], cabinM = [], skirtM = [], bodyCols = [];
    const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    const RY = (a) => new THREE.Matrix4().makeRotationY(a);
    const mul = (a, b) => new THREE.Matrix4().multiplyMatrices(a, b);
    const col = new THREE.Color();

    const addStreet = (vertical, line) => {
      for (const side of [-1, 1]) {
        const lateral = side * 12.15;
        for (let along = -334; along <= 334; along += 12.6) {
          if (ROAD_LINES.some(r => Math.abs(along - r) < 25)) continue;
          const px = vertical ? line + lateral : along;
          const pz = vertical ? along : line + lateral;
          if (STOPS.some(s => Math.hypot(s.x - px, s.z - pz) < 20)) continue;
          if (rnd() < 0.44) continue;
          const x = px + (vertical ? 0 : (rnd() - 0.5) * 1.2);
          const z = pz + (vertical ? (rnd() - 0.5) * 1.2 : 0);
          const ry = vertical ? (side > 0 ? 0 : Math.PI) : (side > 0 ? Math.PI / 2 : -Math.PI / 2);
          const root = mul(T(x, 0, z), RY(ry));
          bodyM.push(mul(root, T(0, 0.58, 0)));
          cabinM.push(mul(root, T(0, 1.1, -0.22)));
          skirtM.push(mul(root, T(0, 0.2, 0)));
          col.set(palette[Math.floor(rnd() * palette.length)]);
          bodyCols.push(col.clone());
        }
      }
    };
    for (const v of ROAD_LINES) { addStreet(true, v); addStreet(false, v); }
    this._instanced(bodyGeo, bodyMat, bodyM, bodyCols, true, true);
    this._instanced(cabinGeo, glassMat, cabinM, null, false, true);
    this._instanced(skirtGeo, skirtMat, skirtM, null, false, true);
  }

  /* ---------------- route chevrons & next-stop beacon ---------------- */
  buildRouteVisuals() {
    const arrowTex = canvasTex(128, 256, (x, w, h) => {
      x.clearRect(0, 0, w, h);
      x.fillStyle = '#ffcf4a';
      const chev = (y0) => {
        x.beginPath();
        x.moveTo(w * 0.5, y0); x.lineTo(w * 0.9, y0 + 58); x.lineTo(w * 0.9, y0 + 96);
        x.lineTo(w * 0.5, y0 + 38); x.lineTo(w * 0.1, y0 + 96); x.lineTo(w * 0.1, y0 + 58);
        x.closePath(); x.fill();
      };
      chev(28); chev(122);
    }, { aniso: 4 });
    const arrowMat = new THREE.MeshBasicMaterial({ map: arrowTex, transparent: true, opacity: 0.82, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, toneMapped: false });
    const mats = [];
    const loop = fullLoop();
    const up = new THREE.Vector3(0, 1, 0);
    const qx = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    for (let i = 0; i < loop.length - 1; i++) {
      const [ax, az] = loop[i], [bx, bz] = loop[i + 1];
      const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz);
      if (len < 1) continue;
      const ux = dx / len, uz = dz / len;
      const a = Math.atan2(-ux, -uz);
      const qy = new THREE.Quaternion().setFromAxisAngle(up, a);
      const q = qy.clone().multiply(qx);
      for (let d = 18; d < len - 8; d += 23) {
        const x = ax + ux * d, z = az + uz * d;
        if (STOPS.some(s => Math.hypot(s.x - x, s.z - z) < 10.5)) continue;
        mats.push(new THREE.Matrix4().compose(new THREE.Vector3(x, 0.043, z), q, new THREE.Vector3(1.5, 2.75, 1)));
      }
    }
    this.routeArrows = this._instanced(new THREE.PlaneGeometry(1, 1), arrowMat, mats, null, false, false);
    this.routeArrows.renderOrder = 2;

    /* next-stop marker: an additive searchlight beam, ground rings and a spinning gem */
    const mg = new THREE.Group();
    const beamMat = new THREE.MeshBasicMaterial({ color: '#ffd35a', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false });
    const coreMat = new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false });
    const ringMat = new THREE.MeshBasicMaterial({ color: '#FFC83D', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, fog: false });
    const beam = mesh(mg, new THREE.CylinderGeometry(0.55, 0.95, 34, 20, 1, true), beamMat, 0, 17, 0, false, false);
    const core = mesh(mg, new THREE.CylinderGeometry(0.11, 0.2, 34, 10, 1, true), coreMat, 0, 17, 0, false, false);
    const ring = mesh(mg, new THREE.TorusGeometry(2.55, 0.12, 8, 56), ringMat, 0, 0.16, 0, false, false); ring.rotation.x = Math.PI / 2;
    const ring2 = mesh(mg, new THREE.TorusGeometry(3.5, 0.07, 8, 56), ringMat, 0, 0.16, 0, false, false); ring2.rotation.x = Math.PI / 2;
    const gem = mesh(mg, new THREE.OctahedronGeometry(0.8, 0), new THREE.MeshStandardMaterial({ color: '#FFC83D', emissive: '#FFB020', emissiveIntensity: 1.6, roughness: 0.25, metalness: 0.4 }), 0, 11.5, 0, false, false);
    gem.scale.set(0.85, 1.35, 0.85);
    mg.visible = false;
    this.scene.add(mg);
    this.marker = { group: mg, beam, core, ring, ring2, gem, beamMat, coreMat, ringMat };
    this.markerIndex = -1;
  }

  setNextStop(index) {
    this.markerIndex = index;
    if (!this.marker) return;
    if (index == null || index < 0 || !STOPS[index]) { this.marker.group.visible = false; return; }
    const s = STOPS[index];
    this.marker.group.position.set(s.x, 0.04, s.z);
    this.marker.group.visible = true;
  }

  /* ---------------- time-of-day preset ---------------- */
  applyPreset(key) {
    const k = TIME_PRESETS[key] ? key : 'day';
    this.preset = k;
    const p = TIME_PRESETS[k];
    this.sky.setMode(k, 'city');
    this.scene.fog.color.set(p.fog);
    this.scene.fog.near = p.fogNear; this.scene.fog.far = p.fogFar;
    this.hemi.color.set(p.hemiSky); this.hemi.groundColor.set(p.hemiGround); this.hemi.intensity = p.hemiIntensity;
    this.sun.color.set(p.sunLight); this.sun.intensity = p.sunIntensity;
    this.sunDir.set(...p.sunDir).normalize();
    if (this.renderer) this.renderer.toneMappingExposure = p.exposure;
    this.scene.environmentIntensity = p.envIntensity;
    for (const lm of this.litMaterials) lm.mat.emissiveIntensity = p.litWindows * lm.mul;
    this.lampMat.emissiveIntensity = 0.2 + p.lampGlow * 2.4;
    this.lampGlowMat.opacity = p.glowPools * 0.6;
    if (this.lampPools) this.lampPools.visible = p.glowPools > 0.02;
    if (this.headlights) for (const l of this.headlights) { l.intensity = p.headlights * 2.6; l.visible = p.headlights > 0.5; }
    // shrink the lamp cone so the additive decals do not wash out daytime streets
    if (this.lampPools) this.lampPools.scale.set(1, 1, 1);
    this.presetData = p;
  }

  setPreset(key) { this.applyPreset(key); }

  /* ---------------- per-frame world animation ---------------- */
  update(dt, cameraPos, focusPos) {
    const t = (this.time += dt);
    this.sky.update(dt, cameraPos);
    if (focusPos) {
      this.focus.lerp(focusPos, 1 - Math.exp(-dt * 9));
    }
    if (this.sun) {
      this.sun.position.set(this.focus.x + this.sunDir.x * 150, this.focus.y + this.sunDir.y * 150, this.focus.z + this.sunDir.z * 150);
      this.sun.target.position.copy(this.focus);
      this.sun.target.updateMatrixWorld();
    }
    // Ferris wheel
    const f = this.ferris;
    if (f) {
      const spin = 0.11;
      f.t += dt;
      f.wheel.rotation.z += dt * spin;
      for (let i = 0; i < f.gondolas.length; i++) {
        const g = f.gondolas[i];
        const a = g.phase + f.t * spin;
        g.group.position.set(Math.cos(a) * f.R * 0.955, f.hubY + Math.sin(a) * f.R * 0.955 - 1.7, 0);
        g.group.rotation.z = Math.sin(t * 1.4 + g.phase) * 0.04;
      }
    }
    // fountain jets
    if (this.fountainJets) for (let i = 0; i < this.fountainJets.length; i++) {
      const j = this.fountainJets[i];
      const w = Math.sin(t * (j.userData.center ? 4.2 : 3.4) + i * 1.7);
      j.scale.y = j.userData.center ? 0.93 + 0.1 * w : 0.84 + 0.24 * w;
      if (!j.userData.center) j.scale.x = j.scale.z = 0.85 + 0.28 * w;
    }
    // flags & rooftop beacons
    for (const a of this.animated) {
      if (a.type === 'flag') {
        a.mesh.rotation.y = Math.sin(t * 2.7 + a.phase) * 0.36;
        a.mesh.scale.x = 0.92 + Math.sin(t * 5.4 + a.phase) * 0.08;
      } else if (a.type === 'beacon') {
        const k = 0.55 + 0.45 * Math.sin(t * 3.2 + a.phase);
        a.mesh.scale.setScalar(0.65 + k * 0.75);
      }
    }
    // next-stop beacon
    if (this.marker && this.marker.group.visible) {
      const m = this.marker;
      m.gem.rotation.y += dt * 1.7;
      m.gem.position.y = 11.5 + Math.sin(t * 2.1) * 0.55;
      const pulse = (t * 0.62) % 1;
      m.ring.scale.setScalar(0.82 + pulse * 0.42);
      m.ring2.rotation.z += dt * 0.5;
      m.beamMat.opacity = 0.15 + 0.07 * Math.sin(t * 2.6);
      m.coreMat.opacity = 0.42 + 0.2 * Math.sin(t * 4.4);
      m.ringMat.opacity = 0.9 * (1 - pulse * 0.75);
    }
  }
}
