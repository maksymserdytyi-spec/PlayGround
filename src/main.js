import '@fontsource-variable/manrope';
import '@fontsource-variable/unbounded';
import './styles.css';
import * as THREE from 'three';
import { BUSES, TIME_PRESETS } from './busData.js';
import { buildBus, disposeBus } from './busBuilder.js';
import { Showroom } from './showroom.js';
import { City, STOPS, ROAD_LINES, BLOCK_CENTERS, STOP_WP, WAYPOINTS } from './city.js';
import { DriveGame, ROUTE_POLY } from './drive.js';
import { GameAudio } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvas = $('scene');
const garageUI = $('garage-ui');
const driveUI = $('drive-ui');
const backdrop = $('modal-backdrop');
const modal = $('modal');
const loading = $('loading');
const toastEl = $('toast');

let renderer, showroom, city, cityScene, cityCam, drive, audio;
let ready = false;
let mode = 'garage';
let paused = false;
let modalOpen = false;
let modalMode = null; // 'pause' | 'summary'
let presetKey = 'day';
let currentIndex = 0;
let showroomBuilt = null;
let lastNow = performance.now();
let switchGuard = 0;
let toastTimer = 0;
let frozen = false;
let softGL = false;

const PRESET_ORDER = ['day', 'sunset', 'night'];
const PRESET_ICON = { day: '☀', sunset: '◐', night: '☾' };
const titleCase = (s) => s;

/* ════════════════════════════════════════════════════════════════
   Boot
   ════════════════════════════════════════════════════════════════ */
function detectSoftwareGL() {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
  } catch (err) { return false; }
}

async function boot() {
  softGL = detectSoftwareGL();
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !softGL, powerPreference: 'high-performance', preserveDrawingBuffer: softGL });
  } catch (err) {
    showBootError('Не вдалося запустити WebGL. Увімкніть апаратне прискорення або відкрийте гру в іншому браузері.');
    console.error(err);
    return;
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = !softGL;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const setPixelRatio = () => {
    if (softGL) { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 0.55)); return; }
    const cap = coarse ? 1.75 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
  };
  const onResize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    setPixelRatio();
    renderer.setSize(w, h, false);
    if (showroom) showroom.setSize(w, h);
    if (cityCam) { cityCam.aspect = w / h; cityCam.updateProjectionMatrix(); }
    if (drive && drive.active) drive.snapCamera();
  };
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 150));

  await nextFrame();
  $('loading-sub').textContent = 'Готуємо шоурум…';
  await nextFrame();
  showroom = new Showroom(renderer);
  if (softGL) {
    showroom.key.castShadow = false;
    showroom.scene.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  }
  audio = new GameAudio();

  $('loading-sub').textContent = 'Будуємо місто: 36 кварталів, 5 пам’яток…';
  await nextFrame();
  cityScene = new THREE.Scene();
  cityScene.background = new THREE.Color('#0a1019');
  cityCam = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 2600);
  city = new City(cityScene, renderer, { quality: (coarse && Math.min(window.innerWidth, window.innerHeight) < 720) ? 'low' : 'high' });
  if (softGL) { city.sun.castShadow = false; }
  cityScene.environment = showroom.envMap;

  drive = new DriveGame({ city, camera: cityCam, renderer, onEvent: handleDriveEvent });

  onResize();
  buildGarageUI();
  setPreset(presetKey, true);
  selectBus(0, { force: true });
  applyGarageUIVisible();

  // expose a small debug/automation handle
  window.__game = {
    get mode() { return mode; }, get paused() { return paused; }, get modalOpen() { return modalOpen; },
    get currentIndex() { return currentIndex; }, get preset() { return presetKey; },
    get city() { return city; }, get showroom() { return showroom; }, get drive() { return drive; },
    get renderer() { return renderer; }, get cityScene() { return cityScene; }, get cityCam() { return cityCam; },
    selectBus, startDriving, goToGarage, setPreset, pauseGame, resumeFromPause, audio,
    freeze(v = true) { frozen = !!v; if (!frozen) { lastNow = performance.now(); requestAnimationFrame(animate); } },
    step(dt = 1 / 60, n = 1) {
      for (let i = 0; i < n; i++) {
        if (mode === 'driving') { drive.update(paused ? 0 : dt); } else { showroom.update(dt, true); }
      }
      if (mode === 'driving') { renderer.render(cityScene, cityCam); updateHud(); if (!paused) drawMinimap(performance.now()); }
      else { renderer.toneMappingExposure = showroom.exposure; showroom.render(); }
    },
    get softGL() { return softGL; },
  };

  ready = true;
  lastNow = performance.now();
  requestAnimationFrame(animate);
  await nextFrame();
  loading.classList.add('done');
  setTimeout(() => { const d = $('drag-hint'); if (d) d.classList.add('fade'); }, 10000);
}

function showBootError(msg) {
  const sub = $('loading-sub');
  if (sub) { sub.textContent = msg; sub.classList.add('error'); }
  const bar = document.querySelector('.loading-bar');
  if (bar) bar.style.display = 'none';
}

const nextFrame = () => new Promise((res) => requestAnimationFrame(() => res()));

/* ════════════════════════════════════════════════════════════════
   Garage / showroom
   ════════════════════════════════════════════════════════════════ */
function buildGarageUI() {
  const strip = $('bus-strip');
  strip.innerHTML = '';
  BUSES.forEach((bus, i) => {
    const b = document.createElement('button');
    b.className = 'bus-chip';
    b.dataset.index = i;
    b.type = 'button';
    b.title = `${bus.num} · ${bus.name}`;
    b.innerHTML = `<i style="background:${bus.primary}"></i><b>${bus.num}</b><span>${bus.short}</span>`;
    b.addEventListener('click', () => { selectBus(i); audio.ui(); });
    strip.appendChild(b);
  });

  $('prev-bus').addEventListener('click', () => { selectBus(currentIndex - 1); audio.ui(); });
  $('next-bus').addEventListener('click', () => { selectBus(currentIndex + 1); audio.ui(); });
  $('random-bus').addEventListener('click', () => {
    let n = currentIndex;
    while (n === currentIndex) n = Math.floor(Math.random() * BUSES.length);
    selectBus(n); audio.ui();
  });
  $('drive-btn').addEventListener('click', () => startDriving());

  document.querySelectorAll('#preset-switch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      setPreset(btn.dataset.preset, false);
      if (audio) { audio.init(); audio.ui(); }
    });
  });
}

function applyGarageUIVisible() {
  garageUI.classList.toggle('hidden', mode !== 'garage');
  driveUI.classList.toggle('hidden', mode !== 'driving');
}

function setPreset(key, silent = false) {
  if (!TIME_PRESETS[key]) key = 'day';
  presetKey = key;
  if (showroom) showroom.setPreset(key);
  if (city) city.applyPreset(key);
  document.querySelectorAll('#preset-switch button').forEach((b) => b.classList.toggle('active', b.dataset.preset === key));
  const tbtn = $('time-btn');
  if (tbtn) tbtn.textContent = PRESET_ICON[key] || '☀';
}

function selectBus(index, { force = false, scroll = true } = {}) {
  if (mode !== 'garage' || !showroom) return;
  index = ((index % BUSES.length) + BUSES.length) % BUSES.length;
  if (!force && index === currentIndex && showroomBuilt) return;
  // avoid pile-ups when the user scrolls rapidly through the fleet
  const now = performance.now();
  if (!force && now < switchGuard) return;
  switchGuard = now + 70;

  currentIndex = index;
  const bus = BUSES[index];

  if (showroomBuilt) {
    showroom.busSlot.remove(showroomBuilt.group);
    showroom.currentBuilt = null;
    disposeBus(showroomBuilt);
    showroomBuilt = null;
  }
  const built = buildBus(bus, { anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()) });
  showroomBuilt = built;
  showroom.setBus(built);
  showroom.setPreset(presetKey);

  updateTicketUI(bus, index);
  updateStripActive(index, scroll);
}

function updateTicketUI(bus, index) {
  $('ticket-num').textContent = bus.num;
  $('ticket-category').textContent = bus.category;
  $('ticket-name').textContent = bus.name;
  $('ticket-tagline').textContent = bus.tagline;
  $('ticket-desc').textContent = bus.description;
  $('ticket-tags').innerHTML = bus.tags.map((t) => `<span class="tag">${t}</span>`).join('');

  const stats = [
    { label: 'Швидкість', value: `${bus.topSpeed} км/год`, pct: bus.topSpeed / 112, tone: '' },
    { label: 'Розгін', value: `${bus.accel.toFixed(1)} м/с²`, pct: bus.accel / 4.5, tone: '' },
    { label: 'Керованість', value: `${bus.handling.toFixed(1)} / 10`, pct: bus.handling / 9.2, tone: 'tone-cool' },
    { label: 'Місткість', value: `${bus.capacity} осіб`, pct: bus.capacity / 148, tone: 'tone-good' },
    { label: 'Квиток', value: `${bus.fare} ₴`, pct: bus.fare / 50, tone: 'tone-good' },
  ];
  const wrap = $('ticket-stats');
  wrap.innerHTML = stats.map((s) => (
    `<div class="stat ${s.tone}"><div class="stat-head"><span>${s.label}</span><b>${s.value}</b></div>` +
    `<div class="stat-bar"><i data-w="${Math.round(Math.min(1, s.pct) * 100)}" style="width:0%"></i></div></div>`
  )).join('');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    wrap.querySelectorAll('.stat-bar i').forEach((el) => { el.style.width = el.dataset.w + '%'; });
  }));
}

function updateStripActive(index, scroll) {
  const chips = document.querySelectorAll('.bus-chip');
  chips.forEach((c, i) => c.classList.toggle('active', i === index));
  const chip = chips[index];
  if (chip && scroll) chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

/* ════════════════════════════════════════════════════════════════
   Mode changes
   ════════════════════════════════════════════════════════════════ */
function startDriving() {
  if (mode !== 'garage' || !ready && !city) return;
  if (!city || !drive) return;
  audio.init();
  audio.ui();

  if (showroomBuilt) {
    showroom.busSlot.remove(showroomBuilt.group);
    showroom.currentBuilt = null;
    disposeBus(showroomBuilt);
    showroomBuilt = null;
  }

  mode = 'driving';
  paused = false; modalOpen = false; modalMode = null;
  backdrop.classList.add('hidden');
  applyGarageUIVisible();

  drive.paused = false;
  drive.start(BUSES[currentIndex], presetKey);
  resetHudCache();
  $('speed-bus').textContent = BUSES[currentIndex].name;
  $('gear-val').textContent = 'N';
  $('sound-btn').textContent = audio.enabled ? '🔊' : '🔇';
  $('stop-progress').classList.add('hidden');
  $('offroute').classList.add('hidden');
  $('toast').classList.remove('show');
  audio.startEngine();
  lastNow = performance.now();
  setTimeout(() => {
    if (mode === 'driving' && !paused) showToast('Вирушайте до зупинки «Центральний вокзал»', '', 2600);
  }, 500);
}

function goToGarage() {
  if (!drive) return;
  audio.stopEngine();
  drive.stop();
  mode = 'garage';
  paused = false; modalOpen = false; modalMode = null;
  backdrop.classList.add('hidden');
  $('stop-progress').classList.add('hidden');
  $('toast').classList.remove('show');
  applyGarageUIVisible();
  showroom.setPreset(presetKey);
  selectBus(currentIndex, { force: true });
  renderer.toneMappingExposure = showroom.exposure;
  audio.ui();
}

function toggleSound() {
  audio.setEnabled(!audio.enabled);
  $('sound-btn').textContent = audio.enabled ? '🔊' : '🔇';
  if (audio.enabled && mode === 'driving' && !paused) audio.startEngine();
  if (mode === 'driving') showToast(audio.enabled ? 'Звук увімкнено' : 'Звук вимкнено', '', 1400);
}

/* ════════════════════════════════════════════════════════════════
   Pause / summary modals
   ════════════════════════════════════════════════════════════════ */
function pauseGame() {
  if (mode !== 'driving' || modalOpen || paused) return;
  paused = true;
  drive.paused = true;
  drive.clearInput();
  clearTouchPressed();
  audio.stopEngine();
  modalMode = 'pause';
  modalOpen = true;
  const stop = STOPS[drive.nextStop];
  modal.innerHTML = `
    <div class="m-kicker">ПАУЗА · МАРШРУТ 16</div>
    <h2 class="m-title">Автобус відпочиває</h2>
    <p class="m-sub">Наступна зупинка — <b style="color:#ffd978">${stop.name}</b>. Зміна триває ${formatTime(drive.elapsed)}.</p>
    <div class="m-keys">
      <div class="m-key"><span>Газ / гальмо / кермо</span><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> або стрілки</span></div>
      <div class="m-key"><span>Ручне гальмо</span><span><kbd>Space</kbd></span></div>
      <div class="m-key"><span>Камера / час доби</span><span><kbd>C</kbd><kbd>T</kbd></span></div>
      <div class="m-key"><span>На маршрут / гудок / звук</span><span><kbd>R</kbd><kbd>H</kbd><kbd>M</kbd></span></div>
      <div class="m-key"><span>Зупинка для посадки</span><span>жовта зона біля знака «16»</span></div>
    </div>
    <div class="m-actions">
      <button class="m-btn primary" id="m-resume">Продовжити</button>
      <button class="m-btn ghost" id="m-restart">Спочатку</button>
      <button class="m-btn ghost" id="m-garage">У гараж</button>
    </div>`;
  backdrop.classList.remove('hidden');
  $('m-resume').addEventListener('click', resumeFromPause);
  $('m-restart').addEventListener('click', restartShift);
  $('m-garage').addEventListener('click', goToGarage);
}

function resumeFromPause() {
  if (modalMode !== 'pause') return;
  modalOpen = false; modalMode = null; paused = false;
  backdrop.classList.add('hidden');
  drive.paused = false;
  drive.clearInput();
  if (audio.enabled) audio.startEngine();
  lastNow = performance.now();
}

function restartShift() {
  modalOpen = false; modalMode = null; paused = false;
  backdrop.classList.add('hidden');
  drive.paused = false;
  drive.clearInput();
  drive.resetAll();
  resetHudCache();
  if (audio.enabled) audio.startEngine();
  lastNow = performance.now();
  showToast('Зміну розпочато заново — до вокзалу!', '', 2200);
}

function showSummary(data) {
  paused = true;
  drive.paused = true;
  drive.clearInput();
  clearTouchPressed();
  audio.stopEngine();
  audio.chime();
  modalMode = 'summary';
  modalOpen = true;
  const totalTime = formatTime(data.time);
  modal.innerHTML = `
    <div class="m-kicker">КОЛО ${data.lap} ЗАВЕРШЕНО</div>
    <h2 class="m-title">Маршрут <em>16</em> пройдено!</h2>
    <p class="m-sub">Усі сім зупинок позаду: вокзал, ботанічний сад, ринок, медіацентр, східний парк, північна брама й парк Перемоги. Місто вам аплодує.</p>
    <div class="m-stats">
      <div class="m-stat"><small>ЗАРОБІТОК ЗА ЗМІНУ</small><b>${data.earnings.toLocaleString('uk-UA')} ₴</b></div>
      <div class="m-stat"><small>ПЕРЕВЕЗЕНО ПАСАЖИРІВ</small><b>${data.totalBoard}</b></div>
      <div class="m-stat"><small>ЗУПИНОК</small><b>7 / 7</b></div>
      <div class="m-stat"><small>ЧАС КОЛА</small><b>${totalTime}</b></div>
    </div>
    <p class="m-sub">Маршрут нескінченний — вирушайте на наступне коло або повернійтеся в гараж, щоб обрати інший автобус.</p>
    <div class="m-actions" style="margin-top:16px">
      <button class="m-btn primary" id="m-next-lap">Наступне коло</button>
      <button class="m-btn ghost" id="m-garage">У гараж</button>
    </div>`;
  backdrop.classList.remove('hidden');
  $('m-next-lap').addEventListener('click', resumeAfterSummary);
  $('m-garage').addEventListener('click', goToGarage);
}

function resumeAfterSummary() {
  modalOpen = false; modalMode = null; paused = false;
  backdrop.classList.add('hidden');
  drive.paused = false;
  drive.clearInput();
  if (audio.enabled) audio.startEngine();
  resetHudCache();
  lastNow = performance.now();
  showToast(`Коло ${drive.lap} — вирушайте до вокзалу!`, 'good', 2400);
}

function primaryModalAction() {
  if (modalMode === 'pause') resumeFromPause();
  else if (modalMode === 'summary') resumeAfterSummary();
}

/* ════════════════════════════════════════════════════════════════
   Drive events & toasts
   ════════════════════════════════════════════════════════════════ */
function showToast(msg, kind = '', ms = 2200) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.className = 'toast ' + kind;
  void toastEl.offsetWidth;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.classList.remove('show'); }, ms);
}

function flashDamage() {
  const el = $('damage-flash');
  if (!el) return;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 130);
}

function handleDriveEvent(type, data = {}) {
  switch (type) {
    case 'stopStart':
      audio.ui();
      break;
    case 'stopCancel':
      $('stop-progress').classList.add('hidden');
      hudCache.showProg = false;
      showToast('Автобус рушив! Зупиніться в жовтій зоні', 'warn', 1900);
      break;
    case 'stopDone':
      $('stop-progress').classList.add('hidden');
      hudCache.showProg = false;
      audio.coin();
      showToast(`«${data.stop.name}»: +${data.boarded} пасажирів · +${data.income} ₴`, 'good', 2700);
      break;
    case 'lapComplete':
      showSummary(data);
      break;
    case 'collision':
      audio.thud();
      flashDamage();
      showToast('Зіткнення! Обережно на дорозі', 'warn', 1500);
      break;
    case 'offroute':
      $('offroute').classList.toggle('hidden', !data.on);
      hudCache.off = data.on;
      break;
    case 'rescue':
      audio.ui();
      showToast('Автобус повернуто на маршрут', '', 1500);
      break;
    case 'camera':
      showToast(data.mode === 0 ? 'Камера: погоня' : 'Камера: огляд згори', '', 1400);
      break;
    case 'reset':
      $('stop-progress').classList.add('hidden');
      hudCache.showProg = false;
      break;
    default:
      break;
  }
}

/* ════════════════════════════════════════════════════════════════
   HUD helpers
   ════════════════════════════════════════════════════════════════ */
const hudCache = {};
function resetHudCache() { for (const k in hudCache) delete hudCache[k]; }
function setText(id, val) {
  const el = $(id);
  if (el && el.textContent !== String(val)) el.textContent = String(val);
}
function formatTime(sec) {
  sec = Math.max(0, Math.floor(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  if (m >= 60) { const h = Math.floor(m / 60); return `${h}:${String(m % 60).padStart(2, '0')}:${String(s).padStart(2, '0')}`; }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateHud() {
  if (!drive || !drive.bus) return;
  const p = drive.pose, bus = drive.bus;
  const stop = STOPS[drive.nextStop];

  setText('next-stop-name', stop.name);
  setText('next-stop-hint', stop.hint);
  const dist = Math.round(Math.hypot(stop.x - p.x, stop.z - p.z));
  if (hudCache.dist !== dist) { hudCache.dist = dist; setText('next-stop-dist', dist); }

  const kmh = Math.round(Math.abs(p.speed) * 3.6);
  if (hudCache.kmh !== kmh) {
    hudCache.kmh = kmh;
    setText('speed-val', kmh);
    const ratio = Math.min(1, kmh / Math.max(1, bus.topSpeed));
    const arc = $('speed-arc');
    arc.style.strokeDashoffset = (270.18 * (1 - ratio)).toFixed(1);
    arc.style.stroke = ratio > 0.9 ? '#ff8a5e' : '';
  }

  const reversing = p.speed < -0.15 || ((drive.input.down || drive.touch.brake) && p.speed <= 0.25 && !(drive.input.up || drive.touch.gas));
  const gear = reversing ? 'R' : (Math.abs(p.speed) < 0.12 ? 'N' : 'D');
  if (hudCache.gear !== gear) {
    hudCache.gear = gear;
    setText('gear-val', gear);
    $('gear-val').classList.toggle('rev', gear === 'R');
  }

  if (hudCache.earn !== drive.earnings) {
    hudCache.earn = drive.earnings;
    setText('hud-earnings', `${drive.earnings.toLocaleString('uk-UA')} ₴`);
  }
  const pass = `${drive.onboard} / ${bus.capacity}`;
  if (hudCache.pass !== pass) { hudCache.pass = pass; setText('hud-passengers', pass); }
  const stops = `${drive.stopsDone % STOPS.length} / ${STOPS.length}`;
  if (hudCache.stops !== stops) { hudCache.stops = stops; setText('hud-stops', stops); }
  const tstr = formatTime(drive.lapTime);
  if (hudCache.time !== tstr) { hudCache.time = tstr; setText('hud-time', tstr); }
  const lapStr = `Коло ${drive.lap} · ${STOPS.length} зупинок`;
  if (hudCache.lap !== lapStr) { hudCache.lap = lapStr; setText('lap-label', lapStr); }

  // boarding widget
  const showProg = drive.dwelling;
  if (hudCache.showProg !== showProg) {
    hudCache.showProg = showProg;
    $('stop-progress').classList.toggle('hidden', !showProg);
    if (!showProg) { hudCache.spPct = null; hudCache.spSub = null; }
  }
  if (showProg) {
    const prog = Math.min(1, drive.dwell / 2.6);
    const pct = Math.round(prog * 100);
    $('sp-arc').style.strokeDashoffset = (113.1 * (1 - prog)).toFixed(1);
    if (hudCache.spPct !== pct) { hudCache.spPct = pct; setText('sp-count', pct + '%'); }
    const dx = p.x - stop.x, dz = p.z - stop.z;
    const lx = dx * Math.cos(stop.yaw) - dz * Math.sin(stop.yaw);
    const lz = dx * Math.sin(stop.yaw) + dz * Math.cos(stop.yaw);
    const inZone = Math.abs(lz) < 7.4 && Math.abs(lx) < 3.0;
    const sub = inZone ? 'Тримайте автобус у жовтій зоні' : 'Поверніться в жовту зону зупинки!';
    if (hudCache.spSub !== sub) { hudCache.spSub = sub; setText('sp-sub', sub); }
  }

  const off = drive.offRoute;
  if (hudCache.off !== off) {
    hudCache.off = off;
    $('offroute').classList.toggle('hidden', !off);
  }
}

/* ════════════════════════════════════════════════════════════════
   Minimap
   ════════════════════════════════════════════════════════════════ */
const mmCanvas = $('minimap');
const mmCtx = mmCanvas.getContext('2d');
const MM_SIZE = 320;
const MM_RANGE = 356;
const mmX = (x) => ((x + MM_RANGE) / (2 * MM_RANGE)) * MM_SIZE;
const mmZ = (z) => ((z + MM_RANGE) / (2 * MM_RANGE)) * MM_SIZE;

const PARK_BLOCKS = [
  { x: -120, z: 0, color: 'rgba(214, 190, 150, 0.20)' },   // station plaza
  { x: -240, z: -120, color: 'rgba(96, 165, 102, 0.30)' },  // botanical garden
  { x: 0, z: 120, color: 'rgba(96, 165, 102, 0.26)' },      // victory park
  { x: 240, z: 120, color: 'rgba(96, 165, 102, 0.28)' },    // east park
  { x: -120, z: -240, color: 'rgba(210, 150, 120, 0.20)' }, // market
];

function drawMinimap(now) {
  if (!drive || !drive.bus) return;
  const ctx = mmCtx;
  const t = now / 1000;
  ctx.clearRect(0, 0, MM_SIZE, MM_SIZE);

  const bg = ctx.createLinearGradient(0, 0, MM_SIZE, MM_SIZE);
  bg.addColorStop(0, '#111c2b'); bg.addColorStop(1, '#09111a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, MM_SIZE, MM_SIZE);

  // blocks
  const blockPx = (92 / (2 * MM_RANGE)) * MM_SIZE;
  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  for (const bx of BLOCK_CENTERS) for (const bz of BLOCK_CENTERS) {
    ctx.fillRect(mmX(bx) - blockPx / 2, mmZ(bz) - blockPx / 2, blockPx, blockPx);
  }
  for (const pb of PARK_BLOCKS) {
    ctx.fillStyle = pb.color;
    ctx.fillRect(mmX(pb.x) - blockPx / 2, mmZ(pb.z) - blockPx / 2, blockPx, blockPx);
  }

  // roads
  const roadW = (28 / (2 * MM_RANGE)) * MM_SIZE;
  ctx.strokeStyle = 'rgba(126, 150, 188, 0.36)';
  ctx.lineWidth = roadW;
  ctx.beginPath();
  for (const r of ROAD_LINES) {
    ctx.moveTo(mmX(r), 0); ctx.lineTo(mmX(r), MM_SIZE);
    ctx.moveTo(0, mmZ(r)); ctx.lineTo(MM_SIZE, mmZ(r));
  }
  ctx.stroke();

  // route
  ctx.strokeStyle = 'rgba(255, 200, 61, 0.28)';
  ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  ROUTE_POLY.forEach(([x, z], i) => { if (i === 0) ctx.moveTo(mmX(x), mmZ(z)); else ctx.lineTo(mmX(x), mmZ(z)); });
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 205, 80, 0.92)';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = -(t * 14) % 13;
  ctx.beginPath();
  ROUTE_POLY.forEach(([x, z], i) => { if (i === 0) ctx.moveTo(mmX(x), mmZ(z)); else ctx.lineTo(mmX(x), mmZ(z)); });
  ctx.stroke();
  ctx.setLineDash([]);

  // stops
  const visited = drive.stopsDone % STOPS.length;
  STOPS.forEach((s, i) => {
    const x = mmX(s.x), y = mmZ(s.z);
    const isNext = i === drive.nextStop;
    if (isNext) {
      const pulse = (Math.sin(t * 4) + 1) / 2;
      ctx.strokeStyle = `rgba(255, 200, 61, ${0.85 - pulse * 0.55})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x, y, 7 + pulse * 8, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffd15c';
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#12161e'; ctx.lineWidth = 1.6; ctx.stroke();
    } else {
      ctx.fillStyle = i < visited ? 'rgba(120, 220, 160, 0.9)' : 'rgba(225, 232, 244, 0.55)';
      ctx.beginPath(); ctx.arc(x, y, 3.1, 0, Math.PI * 2); ctx.fill();
    }
  });

  // player arrow
  const px = mmX(drive.pose.x), py = mmZ(drive.pose.z);
  ctx.save();
  ctx.translate(px, py);
  ctx.shadowColor = 'rgba(255, 205, 80, 0.95)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  ctx.beginPath();
  ctx.rotate(Math.PI - drive.pose.yaw);
  ctx.moveTo(0, -10); ctx.lineTo(7, 8); ctx.lineTo(0, 4.5); ctx.lineTo(-7, 8); ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.strokeStyle = '#111722'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();

  // compass
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '800 13px "Manrope Variable", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('Пн', 16, 17);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(16, 24); ctx.lineTo(16, 34); ctx.lineTo(12, 29); ctx.moveTo(16, 34); ctx.lineTo(20, 29); ctx.stroke();

  // inner border
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, MM_SIZE - 2, MM_SIZE - 2);
}

/* ════════════════════════════════════════════════════════════════
   Input
   ════════════════════════════════════════════════════════════════ */
const DRIVE_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);

window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (!ready) return;
  if (mode === 'garage') {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); selectBus(currentIndex - 1); audio.init(); audio.ui(); }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); selectBus(currentIndex + 1); audio.init(); audio.ui(); }
    else if (e.code === 'Enter' && !e.repeat) { e.preventDefault(); startDriving(); }
    else if (e.code === 'Digit1') setPreset('day');
    else if (e.code === 'Digit2') setPreset('sunset');
    else if (e.code === 'Digit3') setPreset('night');
    else if (e.code === 'KeyR' && !e.repeat) { selectBus(Math.floor(Math.random() * BUSES.length)); audio.init(); audio.ui(); }
    return;
  }

  // driving
  if (modalOpen) {
    if (e.repeat) return;
    if (e.code === 'Enter') { e.preventDefault(); primaryModalAction(); }
    else if ((e.code === 'Escape' || e.code === 'KeyP') && modalMode === 'pause') { e.preventDefault(); resumeFromPause(); }
    return;
  }
  if (drive.setKey(e.code, true)) {
    if (DRIVE_KEYS.has(e.code)) e.preventDefault();
    audio.init();
    return;
  }
  if (e.repeat) return;
  if (e.code === 'KeyP' || e.code === 'Escape') { e.preventDefault(); pauseGame(); }
  else if (e.code === 'KeyC') drive.cycleCamera();
  else if (e.code === 'KeyT') {
    const next = PRESET_ORDER[(PRESET_ORDER.indexOf(presetKey) + 1) % PRESET_ORDER.length];
    setPreset(next, true);
    showToast(`Час доби: ${TIME_PRESETS[presetKey].label}`, '', 1500);
  }
  else if (e.code === 'KeyR') drive.rescue();
  else if (e.code === 'KeyH') { audio.horn(); }
  else if (e.code === 'KeyM') toggleSound();
});

window.addEventListener('keyup', (e) => {
  if (!ready || !drive) return;
  if (mode === 'driving' && drive.setKey(e.code, false)) {
    if (DRIVE_KEYS.has(e.code)) e.preventDefault();
  }
});

window.addEventListener('blur', () => {
  if (!ready) return;
  if (drive) drive.clearInput();
  clearTouchPressed();
  if (mode === 'driving' && !paused && !modalOpen) pauseGame();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && ready && mode === 'driving' && !paused && !modalOpen) pauseGame();
});

/* showroom turntable drag */
let dragId = null, dragLastX = 0;
canvas.addEventListener('pointerdown', (e) => {
  if (mode !== 'garage' || !ready || e.button > 0) return;
  dragId = e.pointerId; dragLastX = e.clientX;
  showroom.beginDrag();
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  $('drag-hint').classList.add('fade');
});
canvas.addEventListener('pointermove', (e) => {
  if (dragId !== e.pointerId) return;
  const dx = e.clientX - dragLastX; dragLastX = e.clientX;
  showroom.dragBy(dx);
});
const endDrag = (e) => {
  if (dragId !== e.pointerId) return;
  dragId = null;
  showroom.endDrag();
};
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

/* HUD buttons */
$('pause-btn').addEventListener('click', () => { if (mode === 'driving') pauseGame(); });
$('cam-btn').addEventListener('click', () => { if (mode === 'driving') drive.cycleCamera(); });
$('time-btn').addEventListener('click', () => {
  if (mode !== 'driving') return;
  const next = PRESET_ORDER[(PRESET_ORDER.indexOf(presetKey) + 1) % PRESET_ORDER.length];
  setPreset(next, true);
  showToast(`Час доби: ${TIME_PRESETS[presetKey].label}`, '', 1500);
});
$('sound-btn').addEventListener('click', () => { audio.init(); toggleSound(); });
$('reset-btn').addEventListener('click', () => { if (mode === 'driving' && !paused) { audio.init(); drive.rescue(); } });

/* touch controls */
function clearTouchPressed() {
  document.querySelectorAll('#touch-controls [data-touch]').forEach((b) => b.classList.remove('pressed'));
  if (drive) for (const k of Object.keys(drive.touch)) drive.touch[k] = false;
}
document.querySelectorAll('#touch-controls [data-touch]').forEach((btn) => {
  const key = btn.dataset.touch;
  const press = (e) => {
    e.preventDefault();
    if (mode !== 'driving' || paused) return;
    try { btn.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    drive.touch[key] = true;
    btn.classList.add('pressed');
    audio.init();
    if (audio.enabled && !paused) audio.startEngine();
  };
  const release = (e) => {
    if (e) e.preventDefault();
    drive.touch[key] = false;
    btn.classList.remove('pressed');
  };
  btn.addEventListener('pointerdown', press);
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointercancel', release);
  btn.addEventListener('lostpointercapture', release);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
});

/* stop audio on page hide */
document.addEventListener('visibilitychange', () => { if (document.hidden && audio) audio.stopEngine(); });

/* ════════════════════════════════════════════════════════════════
   Main loop
   ════════════════════════════════════════════════════════════════ */
function animate(now) {
  if (!ready || frozen) return;
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
  lastNow = now;

  if (mode === 'garage') {
    showroom.update(dt, true);
    renderer.toneMappingExposure = showroom.exposure;
    showroom.render();
    return;
  }

  if (mode === 'driving') {
    drive.update(paused ? 0 : dt);
    renderer.render(cityScene, cityCam);
    if (!paused) {
      audio.updateEngine(
        Math.abs(drive.pose.speed) / Math.max(1, drive.bus.topSpeed / 3.6),
        drive.input.up || drive.touch.gas,
        Math.abs(drive.pose.speed) > 0.15
      );
    }
    updateHud();
    if (!paused) drawMinimap(now);
  }
}

boot().catch((err) => {
  console.error(err);
  showBootError('Помилка запуску гри: ' + (err && err.message ? err.message : err));
});
