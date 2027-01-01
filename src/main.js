import * as THREE from 'three';
import { createWorld } from './world.js';
import { buildHero } from './heroes.js';
import { buildCarModel, buildRivalCar } from './vehicles.js';
import {
  TRACK_LENGTH, TRACK_SOFT, TRACK_HALF, SAMPLE_COUNT, SAMPLE_STEP, PAD_POS,
  gridSlot, sampleAtDistance, sampleAtIndex, trackPoint, wrapS, nearestSample,
  closestSampleGlobal, getMinimapPoints
} from './track.js';
import {
  HEROES, CARS, EXTRAS, RIVALS, REWARDS, RACE,
  getHero, getCar, getExtra, formatMoney
} from './data.js';
import {
  ICONS, stepperHTML, infoPanelHTML, cardsHTML, showcaseTagHTML, dockLabel
} from './ui.js';
import { SoundEngine } from './audio.js';

/* ================================================================== */
/*  Small helpers                                                      */
/* ================================================================== */
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
const wrapAngle = a => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};

const STORAGE_KEY = 'jungle-rally-3d-v1';
const PAD_TOP = 0.335;
const RACE_HARD = TRACK_HALF + 4.0;       // invisible soft wall beside the road
const SHOW_DIR = { x: 0.662, z: 0.75 };   // pad -> showroom camera direction (matches world clearing)
const SHOW_YAW = Math.atan2(SHOW_DIR.x, SHOW_DIR.z);
const SHOW_RIGHT = { x: Math.cos(SHOW_YAW), z: -Math.sin(SHOW_YAW) };
const ROAD_LIFT = 0.04;
const FLAME_GEO = new THREE.ConeGeometry(0.13, 0.85, 7, 1, true);

/* ================================================================== */
/*  Elements                                                           */
/* ================================================================== */
const canvas = $('scene');
const els = {
  selectUi: $('select-ui'), stepper: $('stepper'), info: $('info-panel'),
  cards: $('cards'), dockLabel: $('dock-label'), dockStep: $('dock-step'),
  showcaseTag: $('showcase-tag'), wallet: $('wallet'), walletAmount: $('wallet-amount'),
  btnSound: $('btn-sound'), btnFullscreen: $('btn-fullscreen'),
  raceUi: $('race-ui'), hudPos: $('hud-pos'), hudLap: $('hud-lap'), hudTimer: $('hud-timer'),
  hudWallet: $('hud-wallet'), hudMsg: $('hud-msg'), hudSpeed: $('hud-speed'),
  hudGear: $('hud-gear'), hudCar: $('hud-car'), speedo: $('speedo'), speedoFill: $('speedo-fill'),
  minimap: $('minimap'), steerWheel: $('steer-wheel'), nitroBtn: $('btn-nitro'), nitroPips: $('nitro-pips'),
  gasBtn: $('btn-gas'), brakeBtn: $('btn-brake'), btnPause: $('btn-pause'), btnReset: $('btn-reset'),
  speedlines: $('speedlines'), countdown: $('countdown'), overlay: $('overlay-root'),
  toast: $('toast'), loading: $('loading'), loadingText: $('loading-text'),
  keysHint: document.querySelector('.race-keys-hint')
};

// fill static icons
document.querySelectorAll('[data-icon]').forEach(el => {
  const name = el.dataset.icon;
  if (ICONS[name] && !el.querySelector('svg')) el.innerHTML = ICONS[name];
});

/* ================================================================== */
/*  Persistent state                                                   */
/* ================================================================== */
const state = {
  screen: 'select',           // select | race | results
  step: 0, maxStep: 0,
  hero: 'ron', car: 'red', extra: 'nitro',
  owned: { red: true, lili: false },
  wallet: 500,
  sound: true
};

function loadPersisted() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!raw) return;
    if (Number.isFinite(raw.wallet)) state.wallet = Math.max(0, Math.round(raw.wallet));
    if (raw.owned && typeof raw.owned === 'object') {
      state.owned.red = true;
      state.owned.lili = !!raw.owned.lili;
    }
    if (typeof raw.sound === 'boolean') state.sound = raw.sound;
  } catch { /* ignore */ }
}
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ wallet: state.wallet, owned: state.owned, sound: state.sound }));
  } catch { /* ignore */ }
}
loadPersisted();

const audio = new SoundEngine();
audio.enabled = state.sound;

const carUnlocked = () => {
  const c = getCar(state.car);
  return c.price === 0 || !!state.owned[c.id];
};

/* ================================================================== */
/*  Three.js core                                                      */
/* ================================================================== */
let renderer, scene, camera, world;
let elapsed = 0;
let lastFrame = 0;
let SOFTWARE_GL = false;
let lastRenderAt = 0;
const isLowPower = () => {
  const touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  const small = Math.min(window.innerWidth, window.innerHeight) < 720;
  const cores = navigator.hardwareConcurrency || 4;
  return (touch && small) || cores <= 4;
};

const showcaseRoot = new THREE.Group();
showcaseRoot.name = 'Showcase';
let showcaseSig = '';
let showcaseHero = null, showcaseCar = null;
const camLook = new THREE.Vector3();
const desiredCam = new THREE.Vector3();
const desiredTarget = new THREE.Vector3();

function clearShowcase() {
  while (showcaseRoot.children.length) showcaseRoot.remove(showcaseRoot.children[0]);
  showcaseHero = null; showcaseCar = null; showcaseSig = '';
}

function buildShowcase() {
  const sig = [state.step, state.hero, state.car, state.extra].join('|');
  if (sig === showcaseSig) return;
  showcaseSig = sig;
  while (showcaseRoot.children.length) showcaseRoot.remove(showcaseRoot.children[0]);
  showcaseHero = null; showcaseCar = null;

  const px = PAD_POS.x, pz = PAD_POS.z;
  if (state.step === 0) {
    const h = buildHero(state.hero, { pose: 'stand', scale: 1.2 });
    h.position.set(px, PAD_TOP, pz);
    h.rotation.y = SHOW_YAW - 0.2;
    showcaseRoot.add(h);
    showcaseHero = h;
    return;
  }
  const lili = state.car === 'lili';
  const carExtra = state.step >= 2 ? state.extra : null;
  const car = buildCarModel(state.car, {
    extra: carExtra, detail: true, driver: lili, heroId: state.hero,
    plate: lili ? 'LILI' : 'RED 73'
  });
  showcaseCar = car;
  if (state.step === 3) {
    car.group.scale.setScalar(1.0);
    car.group.position.set(px - SHOW_RIGHT.x * 1.3, PAD_TOP, pz - SHOW_RIGHT.z * 1.3);
    car.group.rotation.y = SHOW_YAW - 0.1;
    showcaseRoot.add(car.group);
    if (!lili) {
      const h = buildHero(state.hero, { pose: 'stand', scale: 1.05 });
      h.position.set(px + SHOW_RIGHT.x * 2.95, PAD_TOP, pz + SHOW_RIGHT.z * 2.95);
      h.rotation.y = SHOW_YAW - 0.24;
      showcaseRoot.add(h);
      showcaseHero = h;
    }
  } else {
    car.group.scale.setScalar(1.1);
    car.group.position.set(px, PAD_TOP, pz);
    car.group.rotation.y = SHOW_YAW - 0.26;
    showcaseRoot.add(car.group);
  }
}

/* ================================================================== */
/*  Selection UI rendering                                             */
/* ================================================================== */
let toastTimer = 0;
function toast(msg, ms = 2300) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), ms);
}

function updateSoundButton() {
  els.btnSound.innerHTML = state.sound ? ICONS.soundOn : ICONS.soundOff;
  els.btnSound.classList.toggle('off', !state.sound);
  els.btnSound.setAttribute('aria-label', state.sound ? 'Вимкнути звук' : 'Увімкнути звук');
}

function bumpWallet() {
  els.wallet.classList.remove('bump');
  void els.wallet.offsetWidth;
  els.wallet.classList.add('bump');
}

function renderSelect() {
  els.stepper.innerHTML = stepperHTML(state);
  els.info.innerHTML = infoPanelHTML(state);
  els.cards.innerHTML = cardsHTML(state);
  els.dockLabel.textContent = dockLabel(state);
  els.dockStep.textContent = 'КРОК ' + (state.step + 1);
  els.showcaseTag.innerHTML = showcaseTagHTML(state);
  els.walletAmount.textContent = formatMoney(state.wallet);
  els.hudWallet.textContent = formatMoney(state.wallet);
  updateSoundButton();
  buildShowcase();
}

function scrollCardIntoView(selector = '.pick-card.selected', smooth = true) {
  const card = els.cards.querySelector(selector);
  if (!card) return;
  const wr = els.cards.getBoundingClientRect();
  const cr = card.getBoundingClientRect();
  const target = els.cards.scrollLeft + (cr.left - wr.left) - (wr.width - cr.width) / 2;
  try { els.cards.scrollTo({ left: Math.max(0, target), behavior: smooth ? 'smooth' : 'auto' }); }
  catch { els.cards.scrollLeft = Math.max(0, target); }
}

/* ---------------- selection actions ---------------- */
function syncSelection() {
  audio.ensure();
  audio.select();
  renderSelect();
  requestAnimationFrame(() => scrollCardIntoView());
}

function selectHero(id) {
  if (state.hero === id) return;
  state.hero = id; syncSelection();
}
function selectCar(id) {
  if (state.car === id) return;
  state.car = id;
  if (!carUnlocked()) state.maxStep = Math.min(state.maxStep, 1);
  syncSelection();
}
function selectExtra(id) {
  if (state.extra === id) return;
  state.extra = id; syncSelection();
}
function buyCar() {
  const c = getCar(state.car);
  if (state.owned[c.id] || c.price === 0) return;
  if (state.wallet < c.price) {
    audio.deny(); toast('Не вистачає грошей — заробляй у гонках ($10–55 за раунд)');
    return;
  }
  state.wallet -= c.price;
  state.owned[c.id] = true;
  persist();
  audio.coin(); bumpWallet();
  toast(`«${c.name}» тепер у твоєму гаражі!`);
  renderSelect();
  requestAnimationFrame(() => scrollCardIntoView());
}
function nextStep() {
  if (state.step === 3) { startRace(); return; }
  if (state.step === 1 && !carUnlocked()) {
    audio.deny(); toast('Спочатку купи машину, щоб продовжити');
    return;
  }
  state.step = Math.min(3, state.step + 1);
  state.maxStep = Math.max(state.maxStep, state.step);
  audio.click();
  renderSelect();
  requestAnimationFrame(() => scrollCardIntoView());
}
function backStep() {
  if (state.step <= 0) return;
  state.step -= 1;
  audio.click();
  renderSelect();
  requestAnimationFrame(() => scrollCardIntoView());
}
function gotoStep(raw) {
  let target = Number(raw);
  if (!Number.isFinite(target)) return;
  if (target > 1 && !carUnlocked()) target = 1;
  if (target > state.maxStep || target < 0 || target === state.step) return;
  state.step = target;
  audio.click();
  renderSelect();
  requestAnimationFrame(() => scrollCardIntoView());
}
function cycleSelection(dir) {
  if (state.screen !== 'select') return;
  if (state.step === 0) {
    const i = HEROES.findIndex(h => h.id === state.hero);
    selectHero(HEROES[(i + dir + HEROES.length) % HEROES.length].id);
  } else if (state.step === 1) {
    const i = CARS.findIndex(c => c.id === state.car);
    selectCar(CARS[(i + dir + CARS.length) % CARS.length].id);
  } else if (state.step === 2) {
    const i = EXTRAS.findIndex(x => x.id === state.extra);
    selectExtra(EXTRAS[(i + dir + EXTRAS.length) % EXTRAS.length].id);
  }
}

els.selectUi.addEventListener('click', (e) => {
  const brand = e.target.closest('.brand');
  if (brand) { e.preventDefault(); return; }
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  audio.ensure();
  switch (action) {
    case 'goto': gotoStep(btn.dataset.step); break;
    case 'select-hero': selectHero(btn.dataset.id); break;
    case 'select-car': selectCar(btn.dataset.id); break;
    case 'select-extra': selectExtra(btn.dataset.id); break;
    case 'next': nextStep(); break;
    case 'back': backStep(); break;
    case 'buy': buyCar(); break;
    case 'start': startRace(); break;
    case 'scroll-left': els.cards.scrollBy({ left: -340, behavior: 'smooth' }); audio.click(); break;
    case 'scroll-right': els.cards.scrollBy({ left: 340, behavior: 'smooth' }); audio.click(); break;
  }
});

els.btnSound.addEventListener('click', () => {
  audio.ensure();
  state.sound = !state.sound;
  audio.setEnabled(state.sound);
  updateSoundButton();
  persist();
  if (state.sound) audio.click();
});

els.btnFullscreen.addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch { /* ignore */ }
});

/* ================================================================== */
/*  Showcase camera                                                    */
/* ================================================================== */
function snapSelectCamera() {
  const wide = window.innerWidth > 900;
  const step = state.screen === 'select' ? state.step : 0;
  const dist = step === 0 ? 6.5 : (step === 3 ? 11.6 : 10.4);
  const height = step === 0 ? 2.3 : 3.5;
  const shift = wide ? 1.1 : 0;
  camera.position.set(
    PAD_POS.x + SHOW_DIR.x * dist - SHOW_RIGHT.x * shift,
    PAD_TOP + height,
    PAD_POS.z + SHOW_DIR.z * dist - SHOW_RIGHT.z * shift
  );
  const tx = PAD_POS.x + (step === 3 ? SHOW_RIGHT.x * 0.75 : 0);
  const tz = PAD_POS.z + (step === 3 ? SHOW_RIGHT.z * 0.75 : 0);
  camLook.set(tx, PAD_TOP + (step === 0 ? 1.2 : 1.0), tz);
  camera.lookAt(camLook);
  if (state.screen === 'select') {
    camera.fov = 42;
    camera.updateProjectionMatrix();
  }
}

function updateSelect(dt, t) {
  const wide = window.innerWidth > 900;
  const step = state.step;
  const dist = step === 0 ? 6.4 : (step === 3 ? 11.5 : 10.2);
  const height = step === 0 ? 2.3 : 3.4;
  const sway = Math.sin(t * 0.21) * 0.5;
  const shift = wide ? 1.1 : 0;
  const rx = SHOW_RIGHT.x, rz = SHOW_RIGHT.z;
  const cy = PAD_TOP + height + Math.sin(t * 0.17) * 0.1;
  desiredCam.set(
    PAD_POS.x + SHOW_DIR.x * dist + rx * (sway - shift),
    cy,
    PAD_POS.z + SHOW_DIR.z * dist + rz * (sway - shift)
  );
  const off = step === 3 ? 0.85 : 0;
  desiredTarget.set(PAD_POS.x + rx * off, PAD_TOP + (step === 0 ? 1.22 : 1.0), PAD_POS.z + rz * off);
  const k = damp(3.0, dt);
  camera.position.lerp(desiredCam, k);
  camLook.lerp(desiredTarget, k);
  camera.lookAt(camLook);
  if (Math.abs(camera.fov - 42) > 0.02) {
    camera.fov = lerp(camera.fov, 42, damp(3.5, dt));
    camera.updateProjectionMatrix();
  }
  world.setSunTarget(new THREE.Vector3(PAD_POS.x, 1.2, PAD_POS.z));

  if (showcaseHero) {
    showcaseHero.position.y = PAD_TOP + Math.sin(t * 1.5) * 0.012;
    const ud = showcaseHero.userData;
    if (ud?.head) ud.head.rotation.y = Math.sin(t * 0.75) * 0.16;
    if (ud?.tail) ud.tail.rotation.y = Math.sin(t * 1.35) * 0.2;
    if (ud?.body) ud.body.rotation.y = Math.sin(t * 0.6) * 0.045;
  }
  if (showcaseCar) {
    showcaseCar.group.rotation.y = (step === 3 ? SHOW_YAW - 0.1 : SHOW_YAW - 0.26) + Math.sin(t * 0.32) * 0.08;
    if (showcaseCar.driver) showcaseCar.driver.rotation.y = Math.sin(t * 0.8) * 0.15;
  }
}

/* ================================================================== */
/*  Race state                                                         */
/* ================================================================== */
let racers = [];
let player = null;
let race = null;
let camYaw = 0;
let resultsAngle = 0;
let countdownTimer = 0;
let hudCache = { visible: false, text: '', type: '' };
let nitroCache = '';

const keys = { gas: false, brake: false, left: false, right: false };
const touch = { steer: 0, gas: false, brake: false };

function resetKeys() {
  keys.gas = keys.brake = keys.left = keys.right = false;
  touch.gas = touch.brake = false;
  touch.steer = 0;
  [els.gasBtn, els.brakeBtn, els.nitroBtn, els.steerWheel].forEach(b => b && b.classList.remove('active', 'dragging'));
}
function getSteerInput() {
  let s = touch.steer;
  if (keys.left) s -= 1;
  if (keys.right) s += 1;
  return clamp(s, -1, 1);
}

/* ---------------- audio cue helpers ---------------- */
function updateNitroPips() {
  if (!player) return;
  const sig = state.extra === 'nitro' ? `n${player.boostCharges}` : 'none';
  if (sig === nitroCache) return;
  nitroCache = sig;
  if (state.extra !== 'nitro') {
    els.nitroPips.innerHTML = '';
    els.nitroBtn.classList.add('empty');
  } else {
    let html = '';
    for (let i = 0; i < 3; i++) html += `<i class="${i < player.boostCharges ? '' : 'used'}"></i>`;
    els.nitroPips.innerHTML = html;
    els.nitroBtn.classList.toggle('empty', player.boostCharges <= 0);
  }
}

function showCountdown(text, go) {
  els.countdown.textContent = text;
  els.countdown.classList.remove('hidden', 'go', 'pop');
  if (go) els.countdown.classList.add('go');
  void els.countdown.offsetWidth;
  els.countdown.classList.add('pop');
  clearTimeout(countdownTimer);
  countdownTimer = setTimeout(() => els.countdown.classList.add('hidden'), go ? 950 : 640);
}

function showHudMsg(text, type = '', duration = 1.4) {
  if (!race) return;
  race.msgText = text; race.msgType = type; race.msgTimer = duration;
}

/* ================================================================== */
/*  Race setup                                                         */
/* ================================================================== */
function makeRacer(opts) {
  const grid = gridSlot(opts.slot, RACE.gridSpacing, RACE.firstGridOffset, RACE.laneHalf);
  const s0 = wrapS(grid.s);
  return {
    ...opts,
    x: grid.pos.x, z: grid.pos.y, y: grid.y + ROAD_LIFT,
    heading: grid.heading, velHeading: grid.heading,
    speed: 0, prevSpeed: 0, steer: 0,
    s: s0, prevS: s0, totalDist: grid.s, hint: Math.round(s0 / SAMPLE_STEP) % SAMPLE_COUNT,
    lateral: grid.lateral, offroad: false, wheelSpin: 0,
    finished: false, finishTime: 0, place: 0,
    boostTime: 0, boostCharges: opts.boostCharges || 0,
    wrongTimer: 0, bumpCooldown: 0, seed: Math.random() * 20,
    flames: null
  };
}

function addFlames(rc) {
  const m = rc.model;
  if (!m || !m.exhausts || !m.body) return;
  const outerMat = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const innerMat = new THREE.MeshBasicMaterial({ color: 0xa8ecff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  rc.flames = [];
  for (const ex of m.exhausts) {
    const g = new THREE.Group();
    g.position.set(ex.x, ex.y, ex.z - 0.46);
    g.rotation.x = -Math.PI / 2;
    const outer = new THREE.Mesh(FLAME_GEO, outerMat);
    const inner = new THREE.Mesh(FLAME_GEO, innerMat);
    inner.scale.set(0.52, 0.78, 0.52);
    g.add(outer, inner);
    g.visible = false;
    m.body.add(g);
    rc.flames.push(g);
  }
}

function clearRace() {
  for (const rc of racers) scene.remove(rc.model.group);
  racers = [];
  player = null;
  race = null;
  nitroCache = '';
  els.speedlines.classList.remove('active');
  els.countdown.classList.add('hidden');
  els.hudMsg.className = 'hud-msg';
  hudCache = { visible: false, text: '', type: '' };
  audio.stopEngine();
}

function setupRace() {
  racers = [];
  const h = getHero(state.hero);
  const car = getCar(state.car);

  /* ---- player ---- */
  const pModel = buildCarModel(state.car, {
    extra: state.extra, detail: true, driver: state.car === 'lili',
    heroId: state.hero, plate: state.car === 'lili' ? 'LILI' : 'RED 73'
  });
  scene.add(pModel.group);

  let baseSpeed = car.speed, accel = car.accel, turn = car.turn * h.turn, grip = car.grip * h.grip;
  if (state.extra === 'tires') { grip *= 1.14; turn *= 1.08; }
  if (state.extra === 'frame') { baseSpeed *= 1.08; accel *= 1.05; }

  player = makeRacer({
    id: 'player', name: h.name, isPlayer: true, heroId: state.hero, carId: state.car,
    model: pModel, slot: 5, baseSpeed, accel, turn, grip,
    boostCharges: state.extra === 'nitro' ? 3 : 0,
    paintColor: state.car === 'lili' ? 0x8b3dd6 : 0xc8ced2,
    carName: car.name
  });
  addFlames(player);
  racers.push(player);

  /* ---- five rivals ---- */
  RIVALS.forEach((rival, i) => {
    const m = buildRivalCar(rival);
    scene.add(m.group);
    const cd = getCar(rival.carModel);
    const a = 0.86 + 0.11 * rival.skill;
    racers.push(makeRacer({
      id: rival.id, name: rival.name, isPlayer: false, heroId: rival.hero, carId: rival.carModel,
      model: m, slot: i,
      baseSpeed: cd.speed * a, accel: cd.accel * 0.96, turn: cd.turn * 1.04, grip: cd.grip * 1.02,
      lane: rival.lane, skill: rival.skill, aggr: rival.aggr,
      paintColor: rival.paint?.body ?? 0xffffff,
      carName: cd.name
    }));
  });

  race = {
    time: 0, phase: 'countdown', countdown: 3.0, lastCount: 99, goTimer: 0,
    finishDelay: 0, paused: false, finishOrder: [], resultsShown: false,
    msgText: '', msgType: '', msgTimer: 0, lapMsgShown: false
  };

  // reset HUD
  els.speedlines.classList.remove('active');
  els.countdown.classList.add('hidden');
  els.hudMsg.className = 'hud-msg';
  els.raceUi.classList.remove('hidden');
  els.hudCar.textContent = car.name;
  els.hudWallet.textContent = formatMoney(state.wallet);
  els.raceUi.classList.remove('keys-hint-off');
  if (els.keysHint) els.keysHint.classList.remove('fade');
  hudCache = { visible: false, text: '', type: '' };
  nitroCache = '';
  updateNitroPips();
  if (els.hudTimer) els.hudTimer.textContent = '00:00.00';
  if (els.hudLap) els.hudLap.textContent = '1';
  els.hudPos.textContent = '6';
  drawMinimap();

  // engine
  audio.ensure();
  audio.startEngine();
  audio.setEngine(0, 0, false, false);
}

function startRace() {
  if (!carUnlocked()) { state.step = 1; renderSelect(); return; }
  hideOverlay();
  audio.ensure(); audio.click();
  clearRace();
  clearShowcase();
  state.screen = 'race';
  els.selectUi.classList.add('is-hidden');
  setupRace();
  resetKeys();
  camYaw = player.heading;
  snapRaceCamera();
  lastFrame = performance.now();
}

/* ================================================================== */
/*  Camera                                                             */
/* ================================================================== */
function snapRaceCamera() {
  if (!player) return;
  const h = player.heading;
  const fx = Math.sin(h), fz = Math.cos(h);
  const rx = Math.cos(h), rz = -Math.sin(h);
  camera.position.set(player.x - fx * 7.4 + rx * 0.5, player.y + 3.1, player.z - fz * 7.4 + rz * 0.5);
  camLook.set(player.x + fx * 2.8, player.y + 1.1, player.z + fz * 2.8);
  camera.lookAt(camLook);
  camera.fov = 58;
  camera.updateProjectionMatrix();
  camYaw = h;
}

function snapChaseCamera() {
  if (!player) return;
  const h = player.heading;
  const fx = Math.sin(h), fz = Math.cos(h);
  camera.position.set(player.x - fx * 7.4, player.y + 3.0, player.z - fz * 7.4);
  camLook.set(player.x + fx * 3.0, player.y + 1.15, player.z + fz * 3.0);
  camera.lookAt(camLook);
  camYaw = h;
}

function updateRaceCamera(dt, t) {
  const p = player;
  if (!p || !race) return;
  const r = race;
  const boost = p.boostTime > 0;
  const speedPct = clamp(Math.abs(p.speed) / p.baseSpeed, 0, 1.2);
  const fovTarget = r.phase === 'countdown'
    ? 48
    : 58 + (boost ? 7 : 0) + speedPct * 2.2;
  camera.fov += (fovTarget - camera.fov) * damp(4, dt);
  camera.updateProjectionMatrix();

  if (r.phase === 'countdown') {
    const a = p.heading + 0.64 + Math.sin(t * 0.45) * 0.2;
    const dist = 7.0;
    desiredCam.set(p.x + Math.sin(a) * dist, p.y + 2.35 + Math.sin(t * 0.6) * 0.12, p.z + Math.cos(a) * dist);
    desiredTarget.set(p.x, p.y + 0.95, p.z);
    const k = damp(2.6, dt);
    camera.position.lerp(desiredCam, k);
    camLook.lerp(desiredTarget, k);
    camYaw = p.heading;
  } else {
    camYaw += wrapAngle(p.heading - camYaw) * Math.min(1, dt * 4.4);
    const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
    const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
    const dist = 7.15 + speedPct * 0.9 + (boost ? 0.7 : 0);
    const height = 2.95 + speedPct * 0.3;
    let shx = 0, shy = 0;
    if (p.offroad && Math.abs(p.speed) > 2) {
      shx = Math.sin(t * 41) * 0.03;
      shy = Math.sin(t * 53) * 0.04;
    }
    const side = -p.steer * 0.45;
    desiredCam.set(
      p.x - fx * dist + rx * side + shx,
      p.y + height + shy,
      p.z - fz * dist + rz * side
    );
    desiredTarget.set(p.x + fx * 3.0, p.y + 1.12, p.z + fz * 3.0);
    camera.position.lerp(desiredCam, damp(6.5, dt));
    camLook.lerp(desiredTarget, damp(9, dt));
  }
  camera.lookAt(camLook);
  world.setSunTarget(new THREE.Vector3(p.x, 1.2, p.z));
}

function updateResultsCamera(dt) {
  const p = player;
  if (!p) return;
  resultsAngle += dt * 0.24;
  const dist = 8.6;
  desiredCam.set(p.x + Math.sin(resultsAngle) * dist, p.y + 2.9, p.z + Math.cos(resultsAngle) * dist);
  desiredTarget.set(p.x, p.y + 0.9, p.z);
  camera.position.lerp(desiredCam, damp(2.2, dt));
  camLook.lerp(desiredTarget, damp(3.0, dt));
  camera.lookAt(camLook);
  if (Math.abs(camera.fov - 46) > 0.05) {
    camera.fov = lerp(camera.fov, 46, damp(3, dt));
    camera.updateProjectionMatrix();
  }
  world.setSunTarget(new THREE.Vector3(p.x, 1.2, p.z));
}

/* ================================================================== */
/*  Race simulation                                                    */
/* ================================================================== */
function constrainToTrack(rc, dt, isPlayer) {
  const near = nearestSample(rc.x, rc.z, rc.hint, 30);
  rc.hint = near.idx;
  const smp = sampleAtIndex(near.idx);
  const along = (rc.x - smp.x) * smp.tx + (rc.z - smp.z) * smp.tz;
  let lat = near.lateral;
  let absLat = Math.abs(lat);
  rc.offroad = absLat > TRACK_SOFT;

  if (absLat > RACE_HARD) {
    const sign = lat >= 0 ? 1 : -1;
    const clamped = sign * RACE_HARD;
    rc.x = smp.x + smp.sx * clamped + smp.tx * along;
    rc.z = smp.z + smp.sz * clamped + smp.tz * along;
    lat = clamped; absLat = RACE_HARD;
    rc.speed *= Math.max(0, 1 - 1.9 * dt);
    rc.heading += wrapAngle(smp.heading - rc.heading) * Math.min(1, dt * 3.2);
    rc.velHeading += wrapAngle(rc.heading - rc.velHeading) * Math.min(1, dt * 6);
    if (isPlayer && rc.bumpCooldown <= 0 && Math.abs(rc.speed) > 5) {
      rc.bumpCooldown = 0.5; audio.bump();
      // little camera kick
      camLook.x += (Math.random() - 0.5) * 0.2;
    }
  }
  rc.lateral = lat;

  const newS = wrapS(near.idx * SAMPLE_STEP + along);
  let ds = newS - rc.prevS;
  if (ds > TRACK_LENGTH / 2) ds -= TRACK_LENGTH;
  else if (ds < -TRACK_LENGTH / 2) ds += TRACK_LENGTH;
  if (Math.abs(ds) < 25) rc.totalDist += ds;
  rc.prevS = newS;
  rc.s = newS;

  const at = sampleAtDistance(newS);
  rc.y = at.y + ROAD_LIFT + (rc.offroad ? Math.max(0, (absLat - TRACK_SOFT) * 0.035) : 0);
}

function updatePlayerPhysics(dt, r, rc, steerIn, gasHeld, brakeHeld) {
  rc.bumpCooldown = Math.max(0, rc.bumpCooldown - dt);

  if (r.phase === 'countdown') {
    rc.speed = 0; rc.prevSpeed = 0;
    rc.steer += (0 - rc.steer) * Math.min(1, dt * 8);
    return;
  }

  const wasBoost = rc.boostTime > 0;
  if (rc.boostTime > 0) {
    rc.boostTime = Math.max(0, rc.boostTime - dt);
    if (rc.boostTime === 0) els.speedlines.classList.remove('active');
  }
  const boost = rc.boostTime > 0;
  if (wasBoost && !boost) audio.setEngine(0.4, 0, rc.offroad, false);

  const finished = rc.finished;
  const gas = finished ? 0.3 : (gasHeld ? 1 : 0);
  const brake = finished ? 0 : (brakeHeld ? 1 : 0);

  rc.steer += clamp(steerIn - rc.steer, -1, 1) * Math.min(1, dt * 7.5);

  let maxSpeed = rc.baseSpeed * (boost ? 1.22 : 1);
  if (rc.offroad) maxSpeed *= 0.62;

  /* longitudinal */
  if (gas > 0 && !(brake > 0)) {
    if (rc.speed < -0.2) {
      rc.speed = Math.min(0, rc.speed + 22 * dt);
    } else if (rc.speed < maxSpeed) {
      const ratio = clamp(rc.speed / Math.max(1, maxSpeed), 0, 1);
      const a = rc.accel * (boost ? 1.55 : 1) * (0.5 + 0.5 * (1 - ratio)) * (rc.offroad ? 0.72 : 1);
      rc.speed = Math.min(maxSpeed, rc.speed + a * dt * gas);
    }
  }
  if (brake > 0) {
    if (rc.speed > 0.4) rc.speed = Math.max(0, rc.speed - 25 * dt);
    else rc.speed = Math.max(-7, rc.speed - 7.5 * dt);
  }
  if (gas === 0 && brake === 0) {
    const drag = (1.2 + 0.03 * Math.abs(rc.speed)) * dt;
    if (rc.speed > 0) rc.speed = Math.max(0, rc.speed - drag);
    else if (rc.speed < 0) rc.speed = Math.min(0, rc.speed + drag);
  }
  if (rc.offroad) {
    const dec = 5.5 * dt;
    rc.speed = rc.speed > 0 ? Math.max(0, rc.speed - dec) : Math.min(0, rc.speed + dec);
  }
  if (rc.speed > maxSpeed) rc.speed = Math.max(maxSpeed, rc.speed - 11 * dt);

  /* steering */
  const absSpeed = Math.abs(rc.speed);
  const moving = clamp(absSpeed / 2.2, 0, 1);
  const speedRatio = clamp(absSpeed / rc.baseSpeed, 0, 1.3);
  const direction = rc.speed < -0.1 ? -1 : 1;
  const yawRate = 2.1 * rc.turn * moving * (1 - 0.32 * Math.min(1, speedRatio)) * (rc.offroad ? 0.86 : 1);
  rc.heading -= rc.steer * yawRate * dt * direction;

  const gripRate = 5.5 * rc.grip * (rc.offroad ? 0.72 : 1);
  rc.velHeading += wrapAngle(rc.heading - rc.velHeading) * Math.min(1, dt * gripRate);

  rc.x += Math.sin(rc.velHeading) * rc.speed * dt;
  rc.z += Math.cos(rc.velHeading) * rc.speed * dt;

  constrainToTrack(rc, dt, true);
}

function updateBot(dt, r, rc, playerDist) {
  if (r.phase === 'countdown') {
    rc.steer += (0 - rc.steer) * Math.min(1, dt * 8);
    return;
  }
  const spd = Math.max(3, Math.abs(rc.speed));
  const look = 5.2 + spd * 0.42;

  let maxCurv = 0;
  for (let k = 1; k <= 7; k++) {
    const sA = rc.s + k * (2.4 + spd * 0.15);
    const c = Math.abs(sampleAtDistance(sA).curvature);
    if (c > maxCurv) maxCurv = c;
  }
  const curvMid = sampleAtDistance(rc.s + look * 0.62).curvature;

  let lane = rc.lane + Math.sin(r.time * 0.33 + rc.seed) * 0.42;
  lane -= clamp(curvMid * 22, -1.05, 1.05);
  for (const o of racers) {
    if (o === rc) continue;
    const ds = o.totalDist - rc.totalDist;
    if (ds > 0.5 && ds < 6.8 && Math.abs(o.lateral - lane) < 1.75) {
      lane += (lane >= o.lateral ? 1 : -1) * 0.95;
    }
  }
  lane = clamp(lane, -RACE.laneHalf + 0.3, RACE.laneHalf - 0.3);

  const target = trackPoint(rc.s + look, lane, 0);
  const dh = wrapAngle(Math.atan2(target.x - rc.x, target.z - rc.z) - rc.heading);
  const steerIn = clamp(dh * 2.35, -1, 1);
  rc.steer += (steerIn - rc.steer) * Math.min(1, dt * 7);

  let targetSpeed = rc.baseSpeed;
  if (maxCurv > 0.006) targetSpeed = Math.min(targetSpeed, Math.sqrt(19 / maxCurv) + 1.4);
  if (!rc.finished) {
    const gap = rc.totalDist - playerDist;
    targetSpeed *= 1 + clamp(-gap * 0.00125, -0.09, 0.095);
  } else {
    targetSpeed *= 0.82;
  }
  if (rc.offroad) targetSpeed *= 0.68;
  if (Math.abs(dh) > 1.15) targetSpeed *= 0.5;

  if (rc.speed < targetSpeed) {
    const ratio = clamp(rc.speed / rc.baseSpeed, 0, 1);
    rc.speed = Math.min(targetSpeed, rc.speed + rc.accel * (0.62 + 0.38 * (1 - ratio)) * dt);
  } else {
    rc.speed = Math.max(targetSpeed, rc.speed - 17 * dt);
  }

  const speedRatio = clamp(Math.abs(rc.speed) / rc.baseSpeed, 0, 1.2);
  const yawRate = 2.05 * rc.turn * clamp(Math.abs(rc.speed) / 3.5, 0, 1) * (1 - 0.3 * Math.min(1, speedRatio));
  rc.heading -= rc.steer * yawRate * dt;
  rc.velHeading += wrapAngle(rc.heading - rc.velHeading) * Math.min(1, dt * 9);

  rc.x += Math.sin(rc.velHeading) * rc.speed * dt;
  rc.z += Math.cos(rc.velHeading) * rc.speed * dt;

  constrainToTrack(rc, dt, false);
}

function resolveCollisions(r) {
  const minD = 2.3;
  for (let i = 0; i < racers.length; i++) {
    const a = racers[i];
    for (let j = i + 1; j < racers.length; j++) {
      const b = racers[j];
      const dx = b.x - a.x, dz = b.z - a.z;
      const d2 = dx * dx + dz * dz;
      if (d2 >= minD * minD || d2 < 1e-5) continue;
      const d = Math.sqrt(d2);
      const nx = dx / d, nz = dz / d;
      const push = (minD - d) * 0.5;
      a.x -= nx * push; a.z -= nz * push;
      b.x += nx * push; b.z += nz * push;
      const rel = a.speed - b.speed;
      if (Math.abs(rel) > 1.2) {
        a.speed -= rel * 0.14;
        b.speed += rel * 0.14;
      }
      if ((a.isPlayer || b.isPlayer) && r.phase === 'racing') {
        if (a.bumpCooldown <= 0 && b.bumpCooldown <= 0) {
          a.bumpCooldown = 0.45; b.bumpCooldown = 0.45;
          audio.bump();
        }
      }
    }
  }
}

function checkFinish(rc, r) {
  if (rc.finished) return;
  if (rc.totalDist >= TRACK_LENGTH * RACE.laps) {
    rc.finished = true;
    rc.finishTime = r.time;
    rc.place = r.finishOrder.length + 1;
    r.finishOrder.push(rc);
    if (rc.isPlayer) {
      r.phase = 'finished';
      r.finishDelay = 1.7;
      r.goTimer = 0;
      audio.finish(rc.place);
      showHudMsg(rc.place === 1 ? 'ФІНІШ! ПЕРЕМОГА!' : `ФІНІШ! ${rc.place} МІСЦЕ`, rc.place <= 3 ? 'good' : '', 1.7);
    }
  }
}

function updateRacerVisual(rc, dt, t) {
  const m = rc.model;
  if (!m) return;
  const speedPct = clamp(Math.abs(rc.speed) / rc.baseSpeed, 0, 1.3);
  rc.wheelSpin += (rc.speed * dt) / 0.35;
  for (const w of m.wheels) {
    w.spin.rotation.x = rc.wheelSpin;
    if (w.front) w.pivot.rotation.y = -rc.steer * 0.48;
  }
  if (m.body) {
    const roll = -rc.steer * 0.065 * Math.min(1, speedPct) * (rc.speed >= 0 ? 1 : -1);
    m.body.rotation.z += (roll - m.body.rotation.z) * Math.min(1, dt * 8);
    const accel = (rc.speed - rc.prevSpeed) / Math.max(dt, 0.001);
    const pitch = clamp(-accel * 0.0032, -0.04, 0.05);
    m.body.rotation.x += (pitch - m.body.rotation.x) * Math.min(1, dt * 6);
  }
  let bob = 0;
  if (rc.offroad && Math.abs(rc.speed) > 2) {
    bob = (Math.sin(t * 43 + rc.seed) * 0.03 + Math.sin(t * 31 + rc.seed * 2.3) * 0.022) * Math.min(1, speedPct * 1.6);
  }
  m.group.position.set(rc.x, rc.y + Math.max(0, bob), rc.z);
  m.group.rotation.y = rc.heading;

  if (rc.flames) {
    const on = rc.boostTime > 0;
    for (const f of rc.flames) {
      f.visible = on;
      if (on) {
        const s = 0.85 + 0.28 * Math.sin(t * 46 + f.position.x * 10);
        f.scale.set(s, 0.86 + 0.22 * Math.sin(t * 57 + 1.3), s);
      }
    }
  }
  rc.prevSpeed = rc.speed;
}

function activateNitro() {
  if (state.screen !== 'race' || !race || race.paused || race.phase === 'countdown' || !player || player.finished) return;
  if (state.extra !== 'nitro') {
    showHudMsg('Нітро не встановлено', '', 1.2); audio.deny(); return;
  }
  if (player.boostTime > 0) return;
  if (player.boostCharges <= 0) {
    showHudMsg('Нітро закінчилось', '', 1.0); audio.deny(); return;
  }
  player.boostCharges -= 1;
  player.boostTime = 2.2;
  audio.nitro();
  els.speedlines.classList.add('active');
  updateNitroPips();
}

function resetPlayerToTrack() {
  if (!player || !race || race.paused || race.finished || race.phase === 'countdown') return;
  if (state.screen !== 'race') return;
  const near = closestSampleGlobal(player.x, player.z, player.s);
  const smp = sampleAtIndex(near.idx);
  player.x = smp.x; player.z = smp.z;
  player.heading = smp.heading; player.velHeading = smp.heading;
  player.speed = 0; player.prevSpeed = 0; player.steer = 0; player.boostTime = 0;
  player.hint = near.idx;
  const ns = wrapS(near.idx * SAMPLE_STEP);
  player.prevS = ns; player.s = ns; player.offroad = false; player.wrongTimer = 0;
  player.y = smp.y + ROAD_LIFT;
  camYaw = player.heading;
  els.speedlines.classList.remove('active');
  snapChaseCamera();
  showHudMsg('На трасу!', 'good', 0.9);
}

/* ================================================================== */
/*  HUD + minimap                                                      */
/* ================================================================== */
function formatTime(t) {
  t = Math.max(0, t);
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  const cs = Math.floor((t * 100) % 100);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

const miniCtx = els.minimap ? els.minimap.getContext('2d') : null;
const miniPts = getMinimapPoints(5);
const miniBounds = (() => {
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of miniPts) {
    if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
  }
  return { minX, maxX, minZ, maxZ, midX: (minX + maxX) / 2, midZ: (minZ + maxZ) / 2, w: maxX - minX, h: maxZ - minZ };
})();

function mapMini(x, z) {
  const W = els.minimap.width, H = els.minimap.height, pad = 16;
  const s = Math.min((W - pad * 2) / miniBounds.w, (H - pad * 2) / miniBounds.h);
  return [W / 2 + (x - miniBounds.midX) * s, H / 2 + (z - miniBounds.midZ) * s];
}

function drawMinimap() {
  if (!miniCtx) return;
  const ctx = miniCtx;
  const W = els.minimap.width, H = els.minimap.height;
  ctx.clearRect(0, 0, W, H);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath();
  miniPts.forEach((p, i) => {
    const [x, y] = mapMini(p.x, p.z);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 11; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = 'rgba(233,255,106,0.62)'; ctx.lineWidth = 2.6; ctx.stroke();

  // start / finish tick
  const s0 = sampleAtIndex(0);
  const [sx, sy] = mapMini(s0.x, s0.z);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(-s0.heading);
  ctx.fillStyle = '#f4f7ec';
  ctx.fillRect(-5, -1.6, 10, 3.2);
  ctx.restore();

  for (const rc of racers) {
    if (rc.isPlayer) continue;
    const [x, y] = mapMini(rc.x, rc.z);
    ctx.beginPath();
    ctx.arc(x, y, 4.4, 0, Math.PI * 2);
    ctx.fillStyle = '#' + (rc.paintColor ?? 0xffffff).toString(16).padStart(6, '0');
    ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(4,16,12,0.9)'; ctx.stroke();
  }
  if (player) {
    const [x, y] = mapMini(player.x, player.z);
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#e9ff6a';
    ctx.fill();
    ctx.lineWidth = 2.4; ctx.strokeStyle = '#071c16'; ctx.stroke();
    // heading tick
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.sin(player.heading) * 11, y + Math.cos(player.heading) * 11);
    ctx.strokeStyle = '#e9ff6a'; ctx.lineWidth = 2.4; ctx.stroke();
  }
}

function updateHud(r, dt) {
  if (!player) return;
  /* position */
  let ahead = 0;
  for (const o of racers) if (o !== player && o.totalDist > player.totalDist) ahead++;
  const place = ahead + 1;
  const posTxt = String(place);
  if (els.hudPos.textContent !== posTxt) els.hudPos.textContent = posTxt;

  /* lap */
  const lap = clamp(Math.floor(Math.max(0, player.totalDist) / TRACK_LENGTH) + 1, 1, RACE.laps);
  const lapTxt = String(lap);
  if (els.hudLap.textContent !== lapTxt) els.hudLap.textContent = lapTxt;

  /* timer */
  const timeTxt = formatTime(r.time);
  if (els.hudTimer.textContent !== timeTxt) els.hudTimer.textContent = timeTxt;

  /* speed */
  const kmh = Math.round(Math.abs(player.speed) * 3.6);
  const spTxt = String(kmh);
  if (els.hudSpeed.textContent !== spTxt) els.hudSpeed.textContent = spTxt;
  const ringPct = clamp(kmh / (player.baseSpeed * 3.6 * 1.24), 0, 1);
  els.speedoFill.style.strokeDashoffset = String(414.69 * (1 - ringPct));
  els.speedo.classList.toggle('boost', player.boostTime > 0);

  /* gear */
  let gear = 'D';
  if (r.phase === 'countdown') gear = 'P';
  else if (player.finished) gear = 'D';
  else if (player.speed < -0.4) gear = 'R';
  else if (Math.abs(player.speed) < 0.4) gear = 'N';
  else {
    const pct = Math.abs(player.speed) / (player.baseSpeed * 1.22);
    gear = String(clamp(Math.ceil(pct * 4), 1, 4));
  }
  if (els.hudGear.textContent !== gear) els.hudGear.textContent = gear;

  /* steering wheel */
  const steer = r.phase === 'countdown' ? 0 : player.steer;
  els.steerWheel.style.transform = `rotate(${(steer * 125).toFixed(1)}deg)`;
  els.steerWheel.setAttribute('aria-valuenow', String(Math.round(steer * 100)));

  updateNitroPips();

  /* message */
  let msgText = '', msgType = '';
  if (r.msgTimer > 0) { msgText = r.msgText; msgType = r.msgType; }
  else if (player.wrongTimer > 0.9 && r.phase === 'racing') { msgText = 'НЕ ТУДИ! РОЗВЕРНИСЯ'; msgType = 'bad'; }
  const visible = msgText !== '';
  if (visible !== hudCache.visible || msgText !== hudCache.text || msgType !== hudCache.type) {
    hudCache = { visible, text: msgText, type: msgType };
    els.hudMsg.textContent = msgText;
    els.hudMsg.className = 'hud-msg' + (visible ? ' show' : '') + (msgType === 'good' ? ' good' : '');
  }

  drawMinimap();
}

/* ================================================================== */
/*  Race loop                                                          */
/* ================================================================== */
function updateRace(dt) {
  const r = race;
  if (!r) return;

  if (r.phase === 'countdown') {
    r.countdown -= dt;
    const n = Math.max(0, Math.ceil(r.countdown));
    if (n !== r.lastCount && n > 0) {
      r.lastCount = n;
      showCountdown(String(n), false);
      audio.countdown(false);
    }
    if (r.countdown <= 0) {
      r.phase = 'racing'; r.time = 0; r.goTimer = 1.04;
      showCountdown('ГО!', true);
      audio.countdown(true);
      showHudMsg('ПОЇХАЛИ!', 'good', 1.0);
      snapChaseCamera();
    }
  } else {
    if (r.goTimer > 0) r.goTimer = Math.max(0, r.goTimer - dt);
    if (r.phase === 'racing') r.time += dt;
  }
  if (r.msgTimer > 0) r.msgTimer = Math.max(0, r.msgTimer - dt);

  const racing = r.phase !== 'countdown';
  const gasHeld = keys.gas || touch.gas;
  const brakeHeld = keys.brake || touch.brake;
  const steerIn = racing ? getSteerInput() : 0;

  if (!racing) audio.setEngine(gasHeld ? 0.26 : 0.04, gasHeld ? 1 : 0, false, false);

  updatePlayerPhysics(dt, r, player, steerIn, gasHeld, brakeHeld);

  const playerDist = player.totalDist;
  for (const rc of racers) if (!rc.isPlayer) updateBot(dt, r, rc, playerDist);
  resolveCollisions(r);
  for (const rc of racers) checkFinish(rc, r);
  for (const rc of racers) updateRacerVisual(rc, dt, elapsed);

  /* wrong way */
  if (r.phase === 'racing' && !player.finished) {
    const smp = sampleAtIndex(player.hint);
    const dot = Math.sin(player.heading) * smp.tx + Math.cos(player.heading) * smp.tz;
    if (dot < -0.3 && Math.abs(player.speed) > 2) player.wrongTimer += dt;
    else player.wrongTimer = Math.max(0, player.wrongTimer - dt * 2.2);
  } else {
    player.wrongTimer = 0;
  }

  updateHud(r, dt);

  if (!r.paused) {
    updateRaceCamera(dt, elapsed);
    if (racing) {
      audio.setEngine(clamp(Math.abs(player.speed) / 28, 0, 1.1), gasHeld ? 1 : 0.15, player.offroad, player.boostTime > 0);
      if (r.time > 9 && !r.hintFaded) {
        r.hintFaded = true;
        if (els.keysHint) els.keysHint.classList.add('fade');
      }
    }
    if (r.phase === 'finished') {
      r.finishDelay -= dt;
      if (r.finishDelay <= 0) showResults();
    }
  }
}

/* ================================================================== */
/*  Overlays: pause, results                                           */
/* ================================================================== */
function hideOverlay() {
  els.overlay.classList.remove('show');
  els.overlay.innerHTML = '';
}

function showPauseOverlay() {
  if (!race || !player) return;
  let ahead = 0;
  for (const o of racers) if (o !== player && o.totalDist > player.totalDist) ahead++;
  const lap = clamp(Math.floor(Math.max(0, player.totalDist) / TRACK_LENGTH) + 1, 1, RACE.laps);
  els.overlay.innerHTML = `
    <div class="overlay-card" role="dialog" aria-modal="true" aria-label="Пауза">
      <div class="overlay-eyebrow"><span class="eyebrow-dot"></span>ГРА НА ПАУЗІ</div>
      <h2 class="overlay-title">Пауза</h2>
      <p class="overlay-sub">Джунглі чекають. Перепочинь і повертайся на трасу.</p>
      <div class="pause-grid">
        <div class="row"><span>Місце</span><b>${ahead + 1} / ${RACE.totalRacers}</b></div>
        <div class="row"><span>Коло</span><b>${lap} / ${RACE.laps}</b></div>
        <div class="row"><span>Час</span><b>${formatTime(race.time)}</b></div>
        <div class="row"><span>Швидкість</span><b>${Math.round(Math.abs(player.speed) * 3.6)} км/год</b></div>
      </div>
      <div class="overlay-actions">
        <button type="button" class="cta primary" data-action="resume">${ICONS.play}<span>ПРОДОВЖИТИ</span></button>
        <button type="button" class="cta secondary" data-action="pause-restart">${ICONS.reset}<span>ЗАНОВО</span></button>
        <button type="button" class="cta secondary" data-action="pause-garage">${ICONS.arrowLeft}<span>ДО ГАРАЖУ</span></button>
      </div>
    </div>`;
  els.overlay.classList.add('show');
}

function togglePause(force) {
  if (state.screen !== 'race' || !race || race.resultsShown) return;
  const want = force != null ? !!force : !race.paused;
  if (want === race.paused) return;
  if (want) {
    race.paused = true;
    resetKeys();
    audio.stopEngine();
    showPauseOverlay();
  } else {
    race.paused = false;
    hideOverlay();
    resetKeys();
    audio.startEngine();
    lastFrame = performance.now();
  }
}

function showResults() {
  const r = race;
  if (!r || r.resultsShown || state.screen !== 'race') return;
  r.resultsShown = true;
  r.phase = 'done';

  const finalOrder = [
    ...r.finishOrder,
    ...racers.filter(x => !x.finished).sort((a, b) => b.totalDist - a.totalDist)
  ];
  let place = finalOrder.findIndex(x => x.isPlayer) + 1;
  if (place < 1) place = player.place || RACE.totalRacers;
  const reward = REWARDS[place - 1] ?? 10;
  state.wallet += reward;
  persist();
  els.hudWallet.textContent = formatMoney(state.wallet);

  state.screen = 'results';
  resultsAngle = player.heading + 0.9;
  els.speedlines.classList.remove('active');
  audio.stopEngine();
  audio.coin();

  const h = getHero(state.hero), c = getCar(state.car);
  const titles = { 1: 'Перемога в джунглях!', 2: 'Срібло на трасі!', 3: 'Бронза на трасі!' };
  const title = titles[place] || 'Фініш у джунглях';

  const rows = finalOrder.map((rc, i) => {
    const name = rc.isPlayer ? getHero(rc.heroId).name : rc.name;
    const tag = rc.carName || '';
    return `<div class="result-row ${rc.isPlayer ? 'you' : ''}">
      <span class="r-pos">${i + 1}</span>
      <span class="r-name">${name}</span><span class="r-tag">${tag}</span>
      <span class="r-prize">${formatMoney(REWARDS[i] ?? 0)}</span>
    </div>`;
  }).join('');

  let hint = '';
  if (!state.owned.lili) {
    if (state.wallet >= getCar('lili').price) {
      hint = `<p class="result-hint good">У гаманці ${formatMoney(state.wallet)} — час купити «Лі-Лі» в гаражі!</p>`;
    } else {
      hint = `<p class="result-hint">Накопичуй на «Лі-Лі» за ${formatMoney(getCar('lili').price)} — залишилось ${formatMoney(getCar('lili').price - state.wallet)}.</p>`;
    }
  }

  els.overlay.innerHTML = `
    <div class="overlay-card" role="dialog" aria-modal="true" aria-label="Результати гонки">
      <div class="overlay-eyebrow"><span class="eyebrow-dot"></span>ЗАЇЗД ЗАВЕРШЕНО · ${RACE.laps} КОЛА</div>
      <div class="result-hero">
        <div class="result-place p${place}"><b>${place}</b><small>МІСЦЕ</small></div>
        <div class="result-title-wrap">
          <h2 class="overlay-title">${title}</h2>
          <p class="overlay-sub">${h.name} × ${c.name} · час ${formatTime(player.finishTime)}</p>
        </div>
        <div class="result-reward"><small>Нагорода</small><b>+${formatMoney(reward)}</b><span>Гаманець: ${formatMoney(state.wallet)}</span></div>
      </div>
      ${hint}
      <div class="result-table">${rows}</div>
      <div class="overlay-actions">
        <button type="button" class="cta primary" data-action="race-again">${ICONS.play}<span>ЩЕ РАЗ</span></button>
        <button type="button" class="cta secondary" data-action="race-garage">${ICONS.arrowLeft}<span>ДО ГАРАЖУ</span></button>
      </div>
    </div>`;
  els.overlay.classList.add('show');
}

function goGarage() {
  hideOverlay();
  clearRace();
  state.screen = 'select';
  els.raceUi.classList.add('hidden');
  els.selectUi.classList.remove('is-hidden');
  state.step = 3;
  state.maxStep = 3;
  renderSelect();
  snapSelectCamera();
  requestAnimationFrame(() => scrollCardIntoView('.lineup-card.you', false));
  audio.click();
}

els.overlay.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  audio.ensure();
  switch (btn.dataset.action) {
    case 'resume': togglePause(false); break;
    case 'pause-restart': hideOverlay(); startRace(); break;
    case 'pause-garage': goGarage(); break;
    case 'race-again': hideOverlay(); startRace(); break;
    case 'race-garage': goGarage(); break;
  }
});

/* ================================================================== */
/*  Input wiring                                                       */
/* ================================================================== */
function bindHold(el, onDown, onUp) {
  if (!el) return;
  let activeId = null;
  el.addEventListener('pointerdown', (e) => {
    if (activeId !== null) return;
    activeId = e.pointerId;
    try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    el.classList.add('active');
    onDown && onDown(e);
    e.preventDefault();
  });
  const end = (e) => {
    if (activeId === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== activeId) return;
    activeId = null;
    el.classList.remove('active');
    onUp && onUp(e);
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

function setupInput() {
  /* steering wheel: drag horizontally */
  const wheel = els.steerWheel;
  let dragId = null, dragStartX = 0, dragStartSteer = 0;
  wheel.addEventListener('pointerdown', (e) => {
    if (dragId !== null) return;
    dragId = e.pointerId;
    dragStartX = e.clientX;
    dragStartSteer = touch.steer;
    try { wheel.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    wheel.classList.add('dragging');
    e.preventDefault();
  });
  wheel.addEventListener('pointermove', (e) => {
    if (e.pointerId !== dragId) return;
    const dx = e.clientX - dragStartX;
    touch.steer = clamp(dragStartSteer + dx / 70, -1, 1);
  });
  const endDrag = (e) => {
    if (e && e.pointerId !== undefined && e.pointerId !== dragId) return;
    if (dragId === null) return;
    dragId = null;
    touch.steer = 0;
    wheel.classList.remove('dragging');
  };
  wheel.addEventListener('pointerup', endDrag);
  wheel.addEventListener('pointercancel', endDrag);
  wheel.addEventListener('lostpointercapture', endDrag);

  /* pedals */
  bindHold(els.gasBtn, () => { touch.gas = true; }, () => { touch.gas = false; });
  bindHold(els.brakeBtn, () => { touch.brake = true; }, () => { touch.brake = false; });

  if (els.nitroBtn) {
    els.nitroBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      audio.ensure();
      els.nitroBtn.classList.add('active');
      activateNitro();
    });
    const nitUp = () => els.nitroBtn.classList.remove('active');
    els.nitroBtn.addEventListener('pointerup', nitUp);
    els.nitroBtn.addEventListener('pointercancel', nitUp);
    els.nitroBtn.addEventListener('lostpointercapture', nitUp);
    els.nitroBtn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  els.btnPause.addEventListener('click', () => togglePause(true));
  if (els.btnReset) els.btnReset.addEventListener('click', () => resetPlayerToTrack());

  /* keyboard */
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (state.screen === 'select') {
      if (e.code === 'ArrowLeft') { e.preventDefault(); cycleSelection(-1); }
      else if (e.code === 'ArrowRight') { e.preventDefault(); cycleSelection(1); }
      else if (e.code === 'Enter') {
        const b = els.info.querySelector('.cta.primary:not(:disabled)');
        if (b) { e.preventDefault(); b.click(); }
      }
      return;
    }
    if (state.screen === 'results') {
      if (e.code === 'Enter') {
        const b = els.overlay.querySelector('[data-action="race-again"]');
        if (b) { e.preventDefault(); b.click(); }
      } else if (e.code === 'Escape') {
        const b = els.overlay.querySelector('[data-action="race-garage"]');
        if (b) b.click();
      }
      return;
    }
    if (state.screen !== 'race' || !race) return;

    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    switch (e.code) {
      case 'KeyW': case 'ArrowUp': keys.gas = true; break;
      case 'KeyS': case 'ArrowDown': keys.brake = true; break;
      case 'KeyA': case 'ArrowLeft': keys.left = true; break;
      case 'KeyD': case 'ArrowRight': keys.right = true; break;
      case 'Space': if (!e.repeat) { audio.ensure(); activateNitro(); } break;
      case 'KeyR': if (!e.repeat) resetPlayerToTrack(); break;
      case 'KeyP': case 'Escape': if (!e.repeat) togglePause(); break;
    }
  }, { passive: false });

  window.addEventListener('keyup', (e) => {
    switch (e.code) {
      case 'KeyW': case 'ArrowUp': keys.gas = false; break;
      case 'KeyS': case 'ArrowDown': keys.brake = false; break;
      case 'KeyA': case 'ArrowLeft': keys.left = false; break;
      case 'KeyD': case 'ArrowRight': keys.right = false; break;
    }
  });

  window.addEventListener('blur', () => { resetKeys(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resetKeys();
      if (state.screen === 'race' && race && !race.paused && !race.resultsShown) togglePause(true);
    }
  });
}

/* ================================================================== */
/*  Resize + main loop                                                 */
/* ================================================================== */
function resize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
}

function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastFrame) / 1000;
  if (!Number.isFinite(dt) || dt < 0) dt = 0.016;
  dt = Math.min(dt, 0.05);
  lastFrame = now;
  elapsed += dt;

  if (state.screen === 'select') {
    updateSelect(dt, elapsed);
  } else if (state.screen === 'race') {
    if (race && !race.paused) updateRace(dt);
  } else if (state.screen === 'results') {
    updateResultsCamera(dt);
  }

  if (world) world.update(dt, elapsed, camera);

  if (SOFTWARE_GL) {
    // Keep the software GL queue short so the browser stays responsive and
    // screenshots / input events are processed between frames.
    if (now - lastRenderAt < 45) return;
    lastRenderAt = now;
    renderer.render(scene, camera);
    try { renderer.getContext().finish(); } catch { /* ignore */ }
  } else {
    renderer.render(scene, camera);
  }
}

/* ================================================================== */
/*  Bootstrap                                                          */
/* ================================================================== */
function detectSoftwareGL(gl) {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const r = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    return /swiftshader|llvmpipe|software|basic render/i.test(String(r));
  } catch { return false; }
}

async function init() {
  let lowPower = isLowPower();
  renderer = new THREE.WebGLRenderer({
    canvas, antialias: !lowPower, powerPreference: 'high-performance', alpha: false, stencil: false
  });
  const softwareGL = detectSoftwareGL(renderer.getContext());
  SOFTWARE_GL = softwareGL;
  if (softwareGL) lowPower = true;
  renderer.setPixelRatio(softwareGL ? 0.62 : Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = !softwareGL;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 950);
  scene.add(camera);

  // let the loading screen paint before the heavy world generation
  await new Promise(res => requestAnimationFrame(() => setTimeout(res, 30)));

  if (new URLSearchParams(location.search).has('noworld')) {
    scene.background = new THREE.Color(0x163a2c);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x223311, 1.4));
    const dl = new THREE.DirectionalLight(0xffeedd, 2.6); dl.position.set(20, 30, 20); scene.add(dl);
    world = { update() {}, setSunTarget() {}, terrainHeight() { return 0; }, PAD_TOP };
  } else {
    world = createWorld(scene, renderer, { low: lowPower });
    if (softwareGL) scene.environment = null;
  }
  scene.add(showcaseRoot);

  setupInput();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 200));

  renderSelect();
  state.screen = 'select';
  snapSelectCamera();
  resize();

  // pre-warm a frame, then hide the loader
  world.update(0.016, 0, camera);
  renderer.render(scene, camera);

  els.loading.classList.add('done');
  setTimeout(() => { if (els.loading && els.loading.parentNode) els.loading.remove(); }, 900);

  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

init().catch((err) => {
  console.error('Jungle Rally init failed:', err);
  if (els.loadingText) {
    els.loadingText.textContent = 'Не вдалося запустити 3D-сцену: ' + (err && err.message ? err.message : 'невідома помилка');
  }
});
