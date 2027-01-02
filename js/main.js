// AURA DRIVE — application entry point.
import * as THREE from 'three';
import { CARS, MAPS } from './cars.js';
import { buildCar } from './carFactory.js';
import { VehiclePhysics } from './physics.js';
import { createMap, disposeObject } from './maps.js';
import { makeSmokeTexture } from './textures.js';
import { GameAudio } from './audio.js';

window.__errors = [];
window.addEventListener('error', (e) => window.__errors.push(String(e.message || e.error)));
window.addEventListener('unhandledrejection', (e) => window.__errors.push(String(e.reason)));

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 18)));

const MAP_ICONS = {
  alpine: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="34" cy="14" r="6" fill="#ffe3ad"/><path d="M3 41 L18 15 L27 31 L33 22 L45 41 Z" fill="#24344f"/><path d="M18 15 L22.6 23.6 L19.2 22 L16.2 24.8 L13.2 23 Z" fill="#fff"/></svg>`,
  neon: `<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="19" width="9" height="25" fill="#52e5ff"/><rect x="17" y="7" width="12" height="37" fill="#ff3ea5"/><rect x="31" y="14" width="12" height="30" fill="#b98cff"/><path d="M20 13h6M20 19h6M20 25h6M20 31h6M34 19h6M34 25h6M34 31h5M8 24h3M8 30h3" stroke="#0a0c18" stroke-width="2"/><path d="M17 7l12 0" stroke="#fff" stroke-width="2"/></svg>`,
  desert: `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="9" fill="#ffe0a0"/><path d="M2 42 L2 29 L12 25 L18 31 L24 26 L30 33 L37 25 L46 29 L46 42 Z" fill="#7d3624"/><path d="M2 42 L14 35 L27 39 L38 33 L46 37 L46 42 Z" fill="#421b14"/></svg>`,
};
const CAM_NAMES = ['ЧЕЙЗ', 'БЛИЗЬКО', 'КАПОТ'];

const state = {
  view: 'menu',
  busy: false,
  paused: false,
  carIndex: 0,
  mapIndex: 0,
  colors: CARS.map((c) => c.defaultColor || 0),
  car: null,
  phys: null,
  map: null,
  track: null,
  lights: null,
  camMode: 0,
  camInit: false,
  camTarget: new THREE.Vector3(),
  wheelAngle: 0,
  shake: 0,
  time: 0,
  lap: { time: 0, best: null, count: 0, lastIndex: 0, lapCount: 1 },
  muted: false,
  hintTimer: 0,
  labelTimer: 0,
};

function detectSoftwareGL() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const r = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(String(r));
  } catch (e) { return false; }
}
const LOW_POWER = detectSoftwareGL() || new URLSearchParams(location.search).has('low');

function lowPowerCar(car) {
  if (!LOW_POWER || !car) return;
  const seen = new Set();
  car.group.traverse((o) => {
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      if (seen.has(m)) continue;
      seen.add(m);
      if (m.isMeshPhysicalMaterial) {
        m.clearcoat = 0; m.clearcoatRoughness = 0; m.sheen = 0; m.transmission = 0; m.iridescence = 0;
        m.needsUpdate = true;
      }
    }
  });
}

const audio = new GameAudio();
let renderer, camera, clockLast = 0;
let studioEnv = null;
let showroom = null;
let smoke = null;

/* ------------------------------------------------------------------ */
/*  Renderer / camera                                                  */
/* ------------------------------------------------------------------ */

function initRenderer() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: !LOW_POWER, powerPreference: 'high-performance', alpha: false });
  } catch (err) {
    fatal('WebGL недоступний у цьому браузері. Спробуйте увімкнути апаратне прискорення.');
    throw err;
  }
  renderer.setPixelRatio(pixelRatioFor());
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !LOW_POWER;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1700);
  studioEnv = makeStudioEnv();
}

function pixelRatioFor() {
  const dpr = window.devicePixelRatio || 1;
  return LOW_POWER ? Math.min(dpr, 1) * 0.72 : Math.min(dpr, 2);
}

function makeBlobShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  g.addColorStop(0, 'rgba(0,0,0,0.82)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.5)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false })
  );
  mesh.rotation.order = 'YXZ';
  mesh.rotation.set(-Math.PI / 2, 0, 0);
  mesh.scale.set(3.4, 6.6, 1);
  mesh.renderOrder = 2;
  return mesh;
}

function makeStudioEnv() {
  const s = new THREE.Scene();
  const add = (w, h, d, x, y, z, hex, k = 1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) }));
    m.position.set(x, y, z);
    s.add(m);
  };
  add(40, 0.2, 40, 0, 12, 0, 0xdfe8ff, 5.0);
  add(0.2, 12, 40, -13, 5, 0, 0x8fb4ff, 2.6);
  add(0.2, 12, 40, 13, 5, 0, 0xeaf1ff, 3.1);
  add(40, 10, 0.2, 0, 4, 12, 0xf4f7ff, 2.5);
  add(14, 12, 0.2, 0, 4, -13, 0xffb45f, 2.6);
  add(40, 0.2, 40, 0, -3, 0, 0x0a0c12, 1.0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const tex = pmrem.fromScene(s, 0.03).texture;
  pmrem.dispose();
  s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  return tex;
}

/* ------------------------------------------------------------------ */
/*  Showroom                                                           */
/* ------------------------------------------------------------------ */

function buildShowroom() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090b11);
  scene.fog = new THREE.Fog(0x090b11, 16, 46);
  scene.environment = studioEnv;
  scene.environmentIntensity = 0.95;

  scene.add(new THREE.HemisphereLight(0xdbe8ff, 0x1a1612, 0.8));
  const key = new THREE.DirectionalLight(0xfff6ea, 2.6);
  key.position.set(5, 9, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(LOW_POWER ? 1024 : 2048, LOW_POWER ? 1024 : 2048);
  key.shadow.camera.left = -7; key.shadow.camera.right = 7;
  key.shadow.camera.top = 7; key.shadow.camera.bottom = -7;
  key.shadow.camera.near = 1; key.shadow.camera.far = 30;
  key.shadow.bias = -0.0005; key.shadow.normalBias = 0.025;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc0ff, 2.1);
  rim.position.set(-7, 4.5, -6);
  scene.add(rim);
  const accentLight = new THREE.PointLight(0xffb45f, 7, 22, 1.8);
  accentLight.position.set(0, 0.6, -5.5);
  scene.add(accentLight);

  // Floor
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(30, 72),
    new THREE.MeshStandardMaterial({ color: 0x0c0e14, roughness: 0.3, metalness: 0.6, envMapIntensity: 0.75 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.PolarGridHelper(22, 18, 9, 72, 0x2b3345, 0x181d29);
  grid.position.y = 0.006;
  grid.material.transparent = true;
  grid.material.opacity = 0.55;
  scene.add(grid);

  // Turntable
  const platformGroup = new THREE.Group();
  scene.add(platformGroup);
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(3.35, 3.52, 0.16, 72),
    new THREE.MeshStandardMaterial({ color: 0x141821, roughness: 0.28, metalness: 0.72, envMapIntensity: 0.9 })
  );
  base.position.y = 0.08;
  base.receiveShadow = true;
  base.castShadow = true;
  platformGroup.add(base);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffb45f, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.022, 8, 120), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.168;
  platformGroup.add(ring);
  const glowTex = makeGlowTex();
  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(13, 13),
    new THREE.MeshBasicMaterial({ map: glowTex, color: 0xffb45f, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.012;
  scene.add(halo);

  const def = CARS[state.carIndex];
  let car = state.car && state.car.def && state.car.def.id === def.id ? state.car : null;
  if (car) {
    car.setPaint(state.colors[state.carIndex]);
    car.setSteer(0); car.setBrake(0); car.setHeadlights(0.45);
    car.applyVisual({ roll: 0, pitch: 0, heave: 0 });
    car.group.position.set(0, 0.16, 0);
    car.group.rotation.set(0, 0, 0);
  } else {
    car = buildCar(def, state.colors[state.carIndex]);
    lowPowerCar(car);
    car.group.position.y = 0.16;
  }
  platformGroup.add(car.group);

  let blob = null;
  if (LOW_POWER) {
    blob = makeBlobShadow();
    blob.position.y = 0.172;
    blob.scale.set(3.3, 6.4, 1);
    platformGroup.add(blob);
  }

  showroom = {
    scene, platformGroup, car, ringMat, halo, accentLight, rim, key, blob,
    rot: Math.PI - 0.62, dragging: false, lastX: 0,
    camBase: new THREE.Vector3(7.2, 2.9, 10.2), look: new THREE.Vector3(0, 0.98, 0),
    portrait: false, swirl: 0,
  };
  state.car = car;
  computeShowroomCamera();
  applyShowroomTheme();
}

function makeGlowTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.42)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function computeShowroomCamera() {
  if (!showroom || !camera) return;
  const w = window.innerWidth, h = window.innerHeight;
  const aspect = w / h;
  const portrait = aspect < 0.85;
  showroom.portrait = portrait;
  const fov = 31;
  const desiredWidth = portrait ? (w < 520 ? 7.8 : 8.6) : w < 1150 ? 15.2 : w < 1400 ? 15.0 : 14.2;
  const d = desiredWidth / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)) * aspect);
  const dir = new THREE.Vector3(0.56, 0.26, 0.79).normalize().multiplyScalar(d);
  showroom.camBase.copy(dir);
  showroom.look.set(0, 0.96, 0);
  camera.fov = fov;
  camera.near = 0.1; camera.far = 200;
  camera.updateProjectionMatrix();
  if (portrait) camera.setViewOffset(w, h, 0, h * 0.215, w, h);
  else camera.clearViewOffset();
}

function applyShowroomTheme() {
  if (!showroom) return;
  const m = MAPS[state.mapIndex];
  const accent = m.accent;
  showroom.ringMat.color.set(accent);
  showroom.halo.material.color.set(accent);
  showroom.accentLight.color.set(accent);
  showroom.rim.color.set(accent).lerp(new THREE.Color(0x8fb4ff), 0.55);
  const bg = new THREE.Color(0x090b11).lerp(new THREE.Color(accent), 0.055);
  showroom.scene.background.copy(bg);
  showroom.scene.fog.color.copy(bg);
}

function disposeCar(car) {
  if (!car || !car.group) return;
  const seen = new Set();
  car.group.traverse((o) => {
    if (o.geometry && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); }
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      if (seen.has(m)) continue;
      seen.add(m);
      for (const k of ['map', 'emissiveMap', 'alphaMap']) {
        if (m[k] && m[k].dispose && !seen.has(m[k])) { seen.add(m[k]); m[k].dispose(); }
      }
      m.dispose();
    }
  });
}

function rebuildShowroomCar() {
  if (!showroom) return;
  const old = showroom.car;
  if (old) {
    showroom.platformGroup.remove(old.group);
    disposeCar(old);
  }
  const def = CARS[state.carIndex];
  const car = buildCar(def, state.colors[state.carIndex]);
  lowPowerCar(car);
  car.group.position.y = 0.16;
  showroom.platformGroup.add(car.group);
  showroom.car = car;
  state.car = car;
}

function updateShowroom(dt, t) {
  if (!showroom) return;
  if (!showroom.dragging) showroom.rot += dt * 0.2;
  showroom.platformGroup.rotation.y = showroom.rot;
  const pulse = 0.3 + 0.07 * Math.sin(t * 2.1);
  showroom.halo.material.opacity = pulse;
  camera.position.set(
    showroom.camBase.x + Math.sin(t * 0.21) * 0.14,
    showroom.camBase.y + Math.sin(t * 0.33) * 0.07,
    showroom.camBase.z + Math.cos(t * 0.19) * 0.1
  );
  camera.lookAt(showroom.look);
}

/* ------------------------------------------------------------------ */
/*  Menu UI                                                            */
/* ------------------------------------------------------------------ */

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function setAccent(hex) {
  const [r, g, b] = hexToRgb(hex);
  document.documentElement.style.setProperty('--accent', hex);
  document.documentElement.style.setProperty('--accent-rgb', `${r}, ${g}, ${b}`);
}

function renderStaticUI() {
  $('car-tabs').innerHTML = CARS.map((c, i) => `
    <button class="car-tab" type="button" data-car="${i}" role="tab">
      <small>${c.brand}</small><b>${c.model}</b>
    </button>`).join('');
  $('map-list').innerHTML = MAPS.map((m, i) => `
    <button class="map-card" type="button" data-map="${i}" role="tab">
      <span class="map-thumb ${m.id}">${MAP_ICONS[m.id]}</span>
      <span class="map-info">
        <b>${m.name}</b>
        <small>${m.subtitle}</small>
        <span class="map-pills">${m.tags.slice(0, 2).map((t) => `<span class="map-mini-tag">${t}</span>`).join('')}</span>
      </span>
    </button>`).join('');
}

function renderCarUI() {
  const def = CARS[state.carIndex];
  const ci = state.colors[state.carIndex];
  const color = def.colors[ci] || def.colors[0];
  document.querySelectorAll('#car-tabs .car-tab').forEach((el) => {
    const on = +el.dataset.car === state.carIndex;
    el.classList.toggle('active', on);
    el.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  $('car-count').textContent = `${String(state.carIndex + 1).padStart(2, '0')} / ${String(CARS.length).padStart(2, '0')}`;
  $('car-brand').textContent = def.brand;
  $('car-model').textContent = def.model;
  $('car-trim').textContent = def.trim;
  $('car-year').textContent = def.year;
  $('car-tagline').textContent = def.tagline;
  $('car-desc').textContent = def.description;
  const s = def.specs;
  $('car-specs').innerHTML = `
    <div class="spec"><b>${s.power}<i>к.с.</i></b><span>Потужність</span></div>
    <div class="spec"><b>${s.accel.toFixed(1)}<i>с</i></b><span>0–100 км/год</span></div>
    <div class="spec"><b>${s.topSpeed}<i>км/год</i></b><span>Максимум</span></div>
    <div class="spec"><b>${s.weight}<i>кг</i></b><span>Маса</span></div>`;
  $('car-drivetrain').innerHTML = `
    <span class="dt-chip"><em>Двигун</em>${def.engine}</span>
    <span class="dt-chip"><em>КПП</em>${def.gearbox}</span>
    <span class="dt-chip"><em>Привід</em>${s.drive}</span>
    <span class="dt-chip"><em>Крутний момент</em>${s.torque} Н·м</span>`;
  $('swatches').innerHTML = def.colors.map((c, i) => `
    <button class="swatch${i === ci ? ' active' : ''}" type="button" data-color="${i}"
      style="background:#${c.hex.toString(16).padStart(6, '0')}" title="${c.name}" aria-label="${c.name}"></button>`).join('');
  $('color-name').textContent = color.name;
  $('foot-car').textContent = `${def.brand} ${def.model}`;
  $('hud-car-name').textContent = `${def.brand} ${def.model}`;
  $('hud-car-trim').textContent = def.trim;
}

function renderMapUI() {
  const m = MAPS[state.mapIndex];
  document.querySelectorAll('#map-list .map-card').forEach((el) => {
    const on = +el.dataset.map === state.mapIndex;
    el.classList.toggle('active', on);
    el.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  $('map-count').textContent = `${String(state.mapIndex + 1).padStart(2, '0')} / ${String(MAPS.length).padStart(2, '0')}`;
  $('map-tags').innerHTML = m.tags.map((t) => `<span class="map-tag">${t}</span>`).join('');
  $('map-desc').textContent = m.description;
  $('map-length').textContent = m.length;
  $('map-weather').textContent = m.weather;
  $('top-map-label').textContent = m.envLabel;
  $('top-weather').textContent = m.weather;
  $('foot-map').textContent = m.name;
  $('hud-map-name').textContent = m.name.toUpperCase();
}

function selectCar(idx) {
  if (idx === state.carIndex || state.view !== 'menu') return;
  state.carIndex = idx;
  rebuildShowroomCar();
  renderCarUI();
  audio.blip(620, 0.06, 0.06);
}

function selectMap(idx) {
  if (idx === state.mapIndex || state.view !== 'menu') return;
  state.mapIndex = idx;
  setAccent(MAPS[idx].accent);
  applyShowroomTheme();
  renderMapUI();
  audio.blip(760, 0.06, 0.06);
}

function selectColor(idx) {
  if (state.view !== 'menu' || !showroom || !showroom.car) return;
  state.colors[state.carIndex] = idx;
  showroom.car.setPaint(idx);
  renderCarUI();
  audio.blip(920, 0.05, 0.05);
}

/* ------------------------------------------------------------------ */
/*  Smoke                                                              */
/* ------------------------------------------------------------------ */

function createSmoke() {
  const map = makeSmokeTexture();
  const group = new THREE.Group();
  group.visible = false;
  const pool = [];
  for (let i = 0; i < 42; i++) {
    const mat = new THREE.SpriteMaterial({ map, color: 0xdde2ea, transparent: true, opacity: 0, depthWrite: false });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    group.add(sp);
    pool.push({ sp, mat, active: false, age: 0, maxLife: 1, vx: 0, vy: 0, vz: 0, s0: 0.5, s1: 2.4, o0: 0.4 });
  }
  smoke = { group, pool, cursor: 0, accum: 0 };
}

function resetSmoke() {
  if (!smoke) return;
  for (const p of smoke.pool) { p.active = false; p.sp.visible = false; p.mat.opacity = 0; }
  smoke.accum = 0;
}

function spawnSmoke(x, y, z, vx, vy, vz, big = 1) {
  if (!smoke) return;
  const p = smoke.pool[smoke.cursor];
  smoke.cursor = (smoke.cursor + 1) % smoke.pool.length;
  p.active = true; p.age = 0; p.maxLife = 0.8 + Math.random() * 0.7;
  p.sp.position.set(x, y, z);
  p.sp.visible = true;
  p.vx = vx; p.vy = vy; p.vz = vz;
  p.s0 = (0.45 + Math.random() * 0.35) * big;
  p.s1 = (2.0 + Math.random() * 1.3) * big;
  p.o0 = 0.32 + Math.random() * 0.16;
  p.sp.scale.set(p.s0, p.s0, 1);
  p.mat.opacity = p.o0;
  p.mat.rotation = Math.random() * Math.PI * 2;
}

function updateSmoke(dt, phys, fx, fz, rx, rz, wet) {
  if (!smoke) return;
  const pool = smoke.pool;
  for (const p of pool) {
    if (!p.active) continue;
    p.age += dt;
    const k = p.age / p.maxLife;
    if (k >= 1) { p.active = false; p.sp.visible = false; p.mat.opacity = 0; continue; }
    p.sp.position.x += p.vx * dt;
    p.sp.position.y += p.vy * dt;
    p.sp.position.z += p.vz * dt;
    p.vy += 0.25 * dt;
    const s = lerp(p.s0, p.s1, Math.sqrt(k));
    p.sp.scale.set(s, s, 1);
    p.mat.opacity = p.o0 * (1 - k) * (1 - k);
  }
  // spawn
  const speed = Math.abs(phys.u);
  if (speed < 3.5) { smoke.accum = 0; return; }
  const slip = clamp(phys.rearSlip - 0.13, 0, 1) * 1.1 + phys.wheelSpin * 0.7 + (phys.handbrake > 0.4 ? 0.5 : 0);
  if (slip < 0.12) { smoke.accum = 0; return; }
  smoke.accum += dt * slip * (wet ? 26 : 38) * Math.min(1, speed / 12);
  while (smoke.accum >= 1) {
    smoke.accum -= 1;
    const side = Math.random() < 0.5 ? -1 : 1;
    const rear = 1.55;
    const x = phys.x - fx * rear + rx * side * 0.82;
    const z = phys.z - fz * rear + rz * side * 0.82;
    const lateral = (Math.random() - 0.5) * 1.6;
    spawnSmoke(x, 0.28, z,
      rx * lateral - fx * (1.2 + Math.random()) + phys.v * 0.25,
      0.7 + Math.random() * 0.9,
      rz * lateral - fz * (1.2 + Math.random()) + phys.v * 0.25,
      wet ? 0.8 : 1);
  }
}

/* ------------------------------------------------------------------ */
/*  Driving                                                             */
/* ------------------------------------------------------------------ */

const keys = new Set();
const touchInput = { left: false, right: false, throttle: false, brake: false, hand: false };

function readInput() {
  const left = keys.has('KeyA') || keys.has('ArrowLeft') || touchInput.left;
  const right = keys.has('KeyD') || keys.has('ArrowRight') || touchInput.right;
  const throttle = keys.has('KeyW') || keys.has('ArrowUp') || touchInput.throttle;
  const brake = keys.has('KeyS') || keys.has('ArrowDown') || touchInput.brake;
  const handbrake = keys.has('Space') || touchInput.hand;
  return {
    throttle: throttle ? 1 : 0,
    brake: brake ? 1 : 0,
    steer: (left ? 1 : 0) - (right ? 1 : 0),
    handbrake,
  };
}

function setupHeadlights(map) {
  const spots = [];
  for (const sx of [-0.64, 0.64]) {
    const sl = new THREE.SpotLight(0xd9ecff, map.headlightIntensity, 70, 0.55, 0.6, 1.35);
    sl.position.set(0, 0.9, 0);
    sl.target.position.set(0, 0.1, -16);
    map.scene.add(sl);
    map.scene.add(sl.target);
    spots.push({ sl, sx });
  }
  const tail = new THREE.PointLight(0xff2a1a, map.theme === 'neon' ? 3.2 : 1.6, 7, 2);
  map.scene.add(tail);
  state.lights = { spots, tail };
}

function updateLights(phys, fx, fz, rx, rz) {
  if (!state.lights) return;
  const { spots, tail } = state.lights;
  for (const { sl, sx } of spots) {
    sl.position.set(phys.x + fx * 2.25 + rx * sx, 0.92, phys.z + fz * 2.25 + rz * sx);
    sl.target.position.set(phys.x + fx * 19 + rx * sx * 0.35, 0.1, phys.z + fz * 19 + rz * sx * 0.35);
    sl.target.updateMatrixWorld();
  }
  tail.position.set(phys.x - fx * 2.95, 0.9, phys.z - fz * 2.95);
}

function placeCarAt(index) {
  const track = state.track;
  const s = track.sample(index);
  state.phys.reset(s.x, s.z, s.yaw);
  state.camInit = false;
  state.wheelAngle = 0;
  state.shake = 0;
  state.lap.lastIndex = index;
  resetSmoke();
  syncCarVisual(0);
}

const START_INDEX = 8;

function restartLap() {
  state.lap = { time: 0, best: state.lap.best, count: 0, lastIndex: START_INDEX, lapCount: 1 };
  placeCarAt(START_INDEX);
}

function resetToTrack() {
  const n = state.track.nearest(state.phys.x, state.phys.z);
  const prevBest = state.lap.best;
  state.phys.reset(state.track.sample(n.i).x, state.track.sample(n.i).z, state.track.sample(n.i).yaw);
  state.phys.gearMode = 1;
  state.camInit = false;
  state.shake = 0;
  state.lap.best = prevBest;
  resetSmoke();
  showToast('Авто повернено на трасу', false, 1600);
}

function syncCarVisual(dt) {
  const phys = state.phys, car = state.car;
  if (!phys || !car) return;
  const sy = Math.sin(phys.yaw), cy = Math.cos(phys.yaw);
  const fx = -sy, fz = -cy, rx = cy, rz = -sy;
  car.group.position.set(phys.x, 0, phys.z);
  car.group.rotation.y = phys.yaw;
  if (state.blob) {
    state.blob.position.set(phys.x, 0.055, phys.z);
    state.blob.rotation.set(-Math.PI / 2, phys.yaw, 0);
  }
  state.wheelAngle += (phys.u / phys.r) * dt;
  car.setSpin(state.wheelAngle);
  car.setSteer(phys.steer);
  const roll = clamp(phys.aySmooth * 0.011 + phys.v * phys.omega * 0.006, -0.075, 0.075);
  const pitch = clamp(phys.axSmooth * 0.0085, -0.06, 0.05);
  car.applyVisual({ roll, pitch, heave: phys.bounce * 0.85 });
  car.setBrake(Math.max(phys.braking * 0.85, phys.handbrake > 0.15 ? 0.7 : 0, phys.u < -0.2 && phys.gearMode < 0 ? 0.5 : 0));
  car.setHeadlights(state.map.theme === 'neon' ? 1.0 : state.map.theme === 'desert' ? 0.65 : 0.55);
  void fx; void fz; void rx; void rz;
}

function updateCamera(dt, now) {
  const phys = state.phys;
  const sy = Math.sin(phys.yaw), cy = Math.cos(phys.yaw);
  const fx = -sy, fz = -cy, rx = cy, rz = -sy;
  const spd = Math.abs(phys.u);
  const mode = state.camMode;
  // Tall phone screens have a very narrow horizontal field of view, so pull
  // the camera back and widen the lens to keep the road and car in frame.
  const portrait = window.innerWidth / Math.max(1, window.innerHeight) < 0.78;
  const pk = portrait ? 1.6 : 1;
  const fovBoost = portrait ? 11 : 0;

  if (mode === 2) {
    // bonnet / bumper camera
    const bob = phys.bounce * 0.5 + Math.sin(now * 26) * Math.min(0.012, spd * 0.0004);
    const pos = new THREE.Vector3(phys.x + fx * 0.55, 1.46 + bob, phys.z + fz * 0.55);
    if (!state.camInit) { camera.position.copy(pos); state.camInit = true; state.camTarget.set(phys.x + fx * 16, 1.15, phys.z + fz * 16); }
    camera.position.lerp(pos, 1 - Math.exp(-dt * 35));
    const target = new THREE.Vector3(phys.x + fx * 16, 1.12, phys.z + fz * 16);
    state.camTarget.lerp(target, 1 - Math.exp(-dt * 20));
    camera.lookAt(state.camTarget);
    camera.fov = lerp(camera.fov, 66 + fovBoost + Math.min(14, spd * 0.48), 1 - Math.exp(-dt * 4));
  } else {
    const cfg = mode === 0
      ? { dist: 8.4, height: 3.15, ahead: 5.6, lookY: 1.3, lag: 5.2, fov: 56 }
      : { dist: 5.9, height: 2.3, ahead: 5.0, lookY: 1.12, lag: 8.5, fov: 61 };
    const d = (cfg.dist + Math.min(1.9, spd * 0.045)) * pk;
    const h = (cfg.height + Math.min(0.45, spd * 0.011)) * (portrait ? 1.45 : 1);
    const ahead = cfg.ahead * (portrait ? 1.5 : 1);
    const drift = clamp(-phys.v * 0.09, -0.8, 0.8);
    const desired = new THREE.Vector3(
      phys.x - fx * d + rx * drift,
      Math.max(0.75, h + phys.bounce * 1.2),
      phys.z - fz * d + rz * drift
    );
    if (!state.camInit) {
      camera.position.copy(desired);
      state.camTarget.set(phys.x + fx * ahead, cfg.lookY, phys.z + fz * ahead);
      state.camInit = true;
    }
    camera.position.lerp(desired, 1 - Math.exp(-dt * cfg.lag));
    const target = new THREE.Vector3(phys.x + fx * ahead, cfg.lookY, phys.z + fz * ahead);
    state.camTarget.lerp(target, 1 - Math.exp(-dt * 9));
    camera.lookAt(state.camTarget);
    camera.fov = lerp(camera.fov, cfg.fov + fovBoost + Math.min(16, spd * 0.42), 1 - Math.exp(-dt * 3));
    // shake + subtle road vibration
    const sh = state.shake;
    if (sh > 0.001) {
      camera.position.x += (Math.random() - 0.5) * sh * 0.38;
      camera.position.y += (Math.random() - 0.5) * sh * 0.26;
      camera.position.z += (Math.random() - 0.5) * sh * 0.38;
      state.shake = Math.max(0, sh - dt * 2.6);
    }
    camera.position.y += Math.sin(now * 31) * Math.min(0.012, spd * 0.00035) + (phys.offRoad * Math.min(1, spd / 14)) * Math.sin(now * 47) * 0.025;
  }
  camera.updateProjectionMatrix();
}

let hudCache = { kmh: -1, rpm: -1, gear: '', time: '', best: '', lap: -1, redline: false };
function fmtTime(t) {
  if (t == null) return '—';
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s < 10 ? '0' : ''}${s.toFixed(2)}`;
}

function updateHud() {
  const phys = state.phys;
  const p = phys.p;
  const kmh = Math.round(Math.abs(phys.u) * 3.6);
  if (kmh !== hudCache.kmh) {
    hudCache.kmh = kmh;
    $('spd-num').textContent = String(kmh);
  }
  const rpmFrac = clamp((phys.rpm - p.idleRpm) / (p.redline - p.idleRpm), 0, 1);
  $('rpm-fill').style.width = `${(rpmFrac * 100).toFixed(1)}%`;
  $('speedo').querySelector('.spd-ring').style.setProperty('--deg', `${(rpmFrac * 270).toFixed(1)}deg`);
  const rpmInt = Math.round(phys.rpm / 10) * 10;
  if (rpmInt !== hudCache.rpm) { hudCache.rpm = rpmInt; $('rpm-num').textContent = String(rpmInt); }
  const gear = phys.gearLabel;
  if (gear !== hudCache.gear) { hudCache.gear = gear; $('gear-label').textContent = gear; }
  const red = phys.rpm > p.redline - 350;
  if (red !== hudCache.redline) { hudCache.redline = red; $('speedo').classList.toggle('redline', red); }
  const lt = fmtTime(state.lap.time);
  if (lt !== hudCache.time) { hudCache.time = lt; $('hud-lap-time').textContent = lt; }
  const bt = fmtTime(state.lap.best);
  if (bt !== hudCache.best) { hudCache.best = bt; $('hud-best-time').textContent = bt; }
  if (state.lap.lapCount !== hudCache.lap) { hudCache.lap = state.lap.lapCount; $('hud-lap-count').textContent = String(state.lap.lapCount); }
}

const toastEl = $('toast');
let toastTimer = 0;
function showToast(text, good = false, ms = 2000) {
  toastEl.textContent = text;
  toastEl.classList.toggle('good', good);
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
}

function updateDrive(dt, now) {
  const phys = state.phys, map = state.map, track = state.track, car = state.car;
  const input = readInput();

  // Surface + rumble
  const nearBefore = track.nearest(phys.x, phys.z);
  const onRoad = Math.abs(nearBefore.lat) <= track.roadHalf;
  const surface = onRoad ? track.roadSurface : track.shoulderSurface;
  const rumble = surface.rumble * Math.min(1, Math.abs(phys.u) / 9) * 9;

  phys.update(dt, input, { surface, slope: 0, rumble });

  // Barrier collision
  const hit = track.clampToBarrier(phys);
  if (hit && hit.impact > 0.6) {
    const k = clamp(hit.impact / 11, 0.1, 1.4);
    state.shake = Math.max(state.shake, k);
    audio.thud(k);
  }

  // Lap progress
  const near = track.nearest(phys.x, phys.z);
  const i = near.i, N = track.N;
  const prev = state.lap.lastIndex;
  state.lap.time += dt;
  if (prev > N * 0.86 && i < N * 0.14 && phys.u > 0 && state.lap.time > 5) {
    const lapTime = state.lap.time;
    const isBest = state.lap.best == null || lapTime < state.lap.best;
    if (isBest) state.lap.best = lapTime;
    state.lap.count++;
    state.lap.lapCount++;
    state.lap.time = 0;
    showToast(isBest ? `Найкраще коло · ${fmtTime(lapTime)}` : `Коло ${state.lap.count} · ${fmtTime(lapTime)}`, true, 2800);
    audio.blip(isBest ? 1040 : 820, 0.12, 0.09);
  }
  state.lap.lastIndex = i;

  // Car visuals
  syncCarVisual(dt);
  const sy = Math.sin(phys.yaw), cy = Math.cos(phys.yaw);
  const fx = -sy, fz = -cy, rx = cy, rz = -sy;
  updateLights(phys, fx, fz, rx, rz);

  // Smoke
  smoke.group.visible = true;
  updateSmoke(dt, phys, fx, fz, rx, rz, map.theme === 'neon');

  // Camera + environment
  updateCamera(dt, now);
  map.update(dt, now, { x: phys.x, z: phys.z }, camera, phys);
  updateHud();

  // Audio
  const slip = clamp((phys.rearSlip - 0.14) * 1.6, 0, 1) + phys.wheelSpin * 0.5;
  audio.update({
    rpm: phys.rpm, redline: phys.p.redline, idle: phys.p.idleRpm,
    throttle: phys.throttle, speedKmh: phys.speedKmh, slip,
    offRoad: phys.offRoad, wet: map.theme === 'neon',
  });

  // Auto-fade desktop hints after a while
  if (state.hintTimer < 9) {
    state.hintTimer += dt;
    if (state.hintTimer >= 8 && !$('desktop-hints').classList.contains('fade')) $('desktop-hints').classList.add('fade');
  }
  if (state.labelTimer > 0) {
    state.labelTimer -= dt;
    if (state.labelTimer <= 0) $('cam-label').classList.remove('show');
  }
}

/* ------------------------------------------------------------------ */
/*  Transitions                                                        */
/* ------------------------------------------------------------------ */

function setLoading(p, title, sub) {
  $('loading').classList.remove('hidden');
  $('loading-fill').style.width = `${p}%`;
  if (title) $('loading-title').textContent = title;
  if (sub) $('loading-sub').textContent = sub;
}

async function startDrive() {
  if (state.busy || state.view !== 'menu') return;
  state.busy = true;
  audio.ensure();
  audio.blip(560, 0.08, 0.08);
  const def = CARS[state.carIndex];
  const mapDef = MAPS[state.mapIndex];
  setLoading(12, 'Готуємо трасу…', `${mapDef.name} · ${def.brand} ${def.model}`);
  await nextFrame();

  // Detach car from showroom and tear the studio down
  const car = showroom.car;
  showroom.platformGroup.remove(car.group);
  if (smoke) { if (smoke.group.parent) smoke.group.parent.remove(smoke.group); }
  showroom.scene.environment = null;
  disposeObject(showroom.scene);
  showroom.halo.material.map.dispose();
  showroom = null;
  $('menu').classList.add('hidden');

  setLoading(38, 'Генеруємо локацію…', 'Дорога, світло та оточення');
  await nextFrame();

  let map;
  try {
    map = createMap(mapDef.id, renderer);
  } catch (err) {
    console.error(err);
    fatal('Не вдалося згенерувати локацію: ' + err.message);
    state.busy = false;
    return;
  }
  state.map = map;
  state.track = map.track;
  if (LOW_POWER && map.sun) {
    map.sun.shadow.mapSize.set(1024, 1024);
    if (map.sun.shadow.map) { map.sun.shadow.map.dispose(); map.sun.shadow.map = null; }
  }
  renderer.toneMappingExposure = map.exposure;

  setLoading(72, 'Готуємо автомобіль…', `${def.brand} ${def.model} · ${def.trim}`);
  await nextFrame();

  map.scene.add(car.group);
  car.group.position.set(0, 0, 0);
  car.group.rotation.set(0, 0, 0);
  car.applyVisual({ roll: 0, pitch: 0, heave: 0 });
  car.group.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  state.car = car;
  state.phys = new VehiclePhysics(def);

  if (LOW_POWER) {
    if (!state.blob) state.blob = makeBlobShadow();
    state.blob.material.map.repeat.set(1, 1);
    map.scene.add(state.blob);
  }
  if (smoke) { map.scene.add(smoke.group); smoke.group.visible = true; }

  setupHeadlights(map);
  state.camMode = 0;
  state.camInit = false;
  state.wheelAngle = 0;
  state.shake = 0;
  state.hintTimer = 0;
  state.labelTimer = 0;
  $('desktop-hints').classList.remove('fade');
  camera.clearViewOffset();
  camera.fov = 56;
  camera.updateProjectionMatrix();

  state.lap = { time: 0, best: null, count: 0, lastIndex: START_INDEX, lapCount: 1 };
  placeCarAt(START_INDEX);
  hudCache = { kmh: -1, rpm: -1, gear: '', time: '', best: '', lap: -1, redline: false };
  $('hud-map-name').textContent = mapDef.name.toUpperCase();
  $('hud-car-name').textContent = `${def.brand} ${def.model}`;
  $('hud-car-trim').textContent = def.trim;
  $('hud-lap-count').textContent = '1';
  $('hud-lap-time').textContent = '0:00.00';
  $('hud-best-time').textContent = '—';
  setLoading(94, 'Запускаємо двигун…', 'Приємної поїздки');

  // warm up shaders / render first frame while loading overlay is still visible
  updateCamera(0.016, 0);
  map.update(0.016, 0, { x: state.phys.x, z: state.phys.z }, camera, state.phys);
  renderer.render(map.scene, camera);
  await nextFrame();

  setLoading(100, 'Поїхали!', mapDef.name);
  await new Promise((r) => setTimeout(r, 220));
  $('loading').classList.add('hidden');
  $('hud').classList.remove('hidden');
  state.view = 'drive';
  state.paused = false;
  state.busy = false;
  audio.setEnginePreset(def.physics.engineSound);
  audio.setActive(true);
  showToast(`${mapDef.name} · Погнали!`, false, 2400);
}

function exitToMenu() {
  if (state.view !== 'drive' || !state.map) return;
  setPaused(false);
  audio.setActive(false);
  $('hud').classList.add('hidden');
  $('pause').classList.add('hidden');
  $('toast').classList.remove('show');

  const car = state.car;
  state.map.scene.remove(car.group);
  if (smoke) { if (smoke.group.parent) smoke.group.parent.remove(smoke.group); smoke.group.visible = false; resetSmoke(); }
  if (state.blob && state.blob.parent) state.blob.parent.remove(state.blob);
  state.lights = null;
  state.map.dispose();
  state.map = null;
  state.track = null;
  state.phys = null;
  state.view = 'menu';
  state.paused = false;
  renderer.toneMappingExposure = 1.05;

  car.group.position.set(0, 0.16, 0);
  car.group.rotation.set(0, 0, 0);
  car.applyVisual({ roll: 0, pitch: 0, heave: 0 });
  car.setSteer(0);
  car.setBrake(0);
  car.setHeadlights(0.45);
  buildShowroom();
  if (smoke) smoke.group.visible = false;
  renderCarUI();
  renderMapUI();
  setAccent(MAPS[state.mapIndex].accent);
  $('menu').classList.remove('hidden');
  $('menu').scrollTop = 0;
  camera.clearViewOffset();
  computeShowroomCamera();
}

function setPaused(p) {
  if (state.view !== 'drive' || state.busy) return;
  state.paused = p;
  $('pause').classList.toggle('hidden', !p);
  audio.setActive(!p);
  if (p) {
    const def = CARS[state.carIndex];
    $('pause-sub').textContent = `${MAPS[state.mapIndex].name} · ${def.brand} ${def.model}`;
    keys.clear();
    for (const k of Object.keys(touchInput)) touchInput[k] = false;
    document.querySelectorAll('#touch-controls .tbtn.active').forEach((b) => b.classList.remove('active'));
  }
}

function cycleCamera() {
  if (state.view !== 'drive') return;
  state.camMode = (state.camMode + 1) % CAM_NAMES.length;
  $('cam-label').textContent = `КАМЕРА · ${CAM_NAMES[state.camMode]}`;
  $('cam-label').classList.add('show');
  state.labelTimer = 2.0;
  audio.blip(700, 0.05, 0.05);
}

function toggleMute() {
  state.muted = !state.muted;
  audio.setMuted(state.muted);
  $('btn-mute').classList.toggle('off', state.muted);
  const wave = $('ico-wave');
  if (wave) wave.style.display = state.muted ? 'none' : '';
  showToast(state.muted ? 'Звук вимкнено' : 'Звук увімкнено', false, 1200);
}

function fatal(msg) {
  const el = $('fatal');
  if (!el) return;
  $('fatal-msg').textContent = msg;
  el.classList.remove('hidden');
  $('loading').classList.add('hidden');
}

/* ------------------------------------------------------------------ */
/*  Events                                                             */
/* ------------------------------------------------------------------ */

function bindEvents() {
  $('car-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-car]');
    if (b) { selectCar(+b.dataset.car); b.blur(); }
  });
  $('map-list').addEventListener('click', (e) => {
    const b = e.target.closest('[data-map]');
    if (b) { selectMap(+b.dataset.map); b.blur(); }
  });
  $('swatches').addEventListener('click', (e) => {
    const b = e.target.closest('[data-color]');
    if (b) { selectColor(+b.dataset.color); b.blur(); }
  });
  $('start-btn').addEventListener('click', (e) => { e.currentTarget.blur(); startDrive(); });

  // Showroom drag-to-rotate
  const canvas = $('gl');
  canvas.addEventListener('pointerdown', (e) => {
    if (state.view !== 'menu' || !showroom) return;
    showroom.dragging = true;
    showroom.lastX = e.clientX;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!showroom || !showroom.dragging) return;
    const dx = e.clientX - showroom.lastX;
    showroom.lastX = e.clientX;
    showroom.rot += dx * 0.0085;
  });
  const endDrag = () => { if (showroom) showroom.dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // HUD buttons
  $('btn-camera').addEventListener('click', (e) => { e.currentTarget.blur(); cycleCamera(); });
  $('btn-mute').addEventListener('click', (e) => { e.currentTarget.blur(); toggleMute(); });
  $('btn-pause').addEventListener('click', (e) => { e.currentTarget.blur(); setPaused(true); });
  $('btn-resume').addEventListener('click', () => setPaused(false));
  $('btn-reset').addEventListener('click', () => { setPaused(false); resetToTrack(); });
  $('btn-restart').addEventListener('click', () => { setPaused(false); restartLap(); showToast('Нове коло розпочато', false, 1600); });
  $('btn-home').addEventListener('click', () => exitToMenu());

  // Touch controls
  document.querySelectorAll('#touch-controls .tbtn').forEach((btn) => {
    const act = btn.dataset.act;
    const press = (e) => {
      e.preventDefault();
      audio.ensure();
      touchInput[act] = true;
      btn.classList.add('active');
      try { btn.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    };
    const release = () => { touchInput[act] = false; btn.classList.remove('active'); };
    btn.addEventListener('pointerdown', press);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  // Keyboard
  window.addEventListener('keydown', (e) => {
    if (e.repeat && keys.has(e.code)) { if (state.view === 'drive') e.preventDefault(); return; }
    if (state.view === 'drive') {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if (e.code === 'Escape' || e.code === 'KeyP') { setPaused(!state.paused); return; }
      if (state.paused) return;
      if (e.code === 'KeyC') { cycleCamera(); return; }
      if (e.code === 'KeyR') { resetToTrack(); return; }
      if (e.code === 'KeyM') { toggleMute(); return; }
      keys.add(e.code);
    } else if (state.view === 'menu') {
      if (e.code === 'Enter' && $('loading').classList.contains('hidden')) {
        const tag = document.activeElement && document.activeElement.tagName;
        if (tag !== 'BUTTON') startDrive();
      }
    }
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); });
  window.addEventListener('blur', () => {
    keys.clear();
    for (const k of Object.keys(touchInput)) touchInput[k] = false;
    document.querySelectorAll('#touch-controls .tbtn.active').forEach((b) => b.classList.remove('active'));
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.view === 'drive' && !state.paused) setPaused(true);
  });

  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 150));
}

function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(pixelRatioFor());
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (state.view === 'menu') computeShowroomCamera();
}

/* ------------------------------------------------------------------ */
/*  Main loop                                                          */
/* ------------------------------------------------------------------ */

function loop(now) {
  requestAnimationFrame(loop);
  const t = now / 1000;
  let dt = clockLast ? t - clockLast : 0.016;
  clockLast = t;
  dt = Math.min(Math.max(dt, 0.001), 0.05);

  if (state.view === 'menu' && showroom) {
    updateShowroom(dt, t);
    renderer.render(showroom.scene, camera);
  } else if (state.view === 'drive' && state.map && state.phys) {
    if (!state.paused) updateDrive(dt, t);
    renderer.render(state.map.scene, camera);
  }
}

/* ------------------------------------------------------------------ */
/*  Boot                                                               */
/* ------------------------------------------------------------------ */

async function boot() {
  const forceTouch = new URLSearchParams(location.search).has('touch');
  const noTouch = new URLSearchParams(location.search).has('notouch');
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (forceTouch || (!noTouch && (coarse || 'ontouchstart' in window))) document.body.classList.add('touch-mode');
  if (LOW_POWER) document.body.classList.add('low-power');
  window.addEventListener('touchstart', () => document.body.classList.add('touch-mode'), { once: true, passive: true });

  renderStaticUI();
  initRenderer();
  if (!renderer) return;
  createSmoke();
  try { await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]); } catch (e) { /* noop */ }

  $('menu').classList.remove('hidden');
  setAccent(MAPS[state.mapIndex].accent);
  buildShowroom();
  renderCarUI();
  renderMapUI();
  bindEvents();
  requestAnimationFrame(loop);

  // Debug / automation hooks
  window.__game = {
    state, startDrive, exitToMenu, setPaused, selectCar, selectMap, selectColor, cycleCamera, resetToTrack, restartLap,
    get ready() { return state.view === 'menu' && !!showroom; },
    get driving() { return state.view === 'drive' && !!state.map; },
    press(code, on = true) { if (on) keys.add(code); else keys.delete(code); },
    touch(act, on = true) { if (act in touchInput) touchInput[act] = on; },
    sim(seconds, dtStep = 1 / 60) {
      const steps = Math.max(1, Math.round(seconds / dtStep));
      const t0 = (window.performance ? performance.now() : 0) / 1000;
      for (let i = 0; i < steps; i++) {
        if (state.view !== 'drive' || state.paused) break;
        state.time += dtStep;
        updateDrive(dtStep, t0 + i * dtStep);
      }
      return { x: state.phys && state.phys.x, z: state.phys && state.phys.z, kmh: state.phys && state.phys.speedKmh, lap: state.lap.time, lapCount: state.lap.lapCount };
    },
    get renderer() { return renderer; },
    get camera() { return camera; },
    get scene() { return state.view === 'menu' && showroom ? showroom.scene : state.map ? state.map.scene : null; },
  };
}

boot().catch((err) => {
  console.error(err);
  window.__errors.push(String(err && err.stack || err));
  fatal('Помилка запуску: ' + (err && err.message ? err.message : err));
});
