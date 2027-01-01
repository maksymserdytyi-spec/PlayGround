import * as THREE from 'three';
import { BOUND, FLOOR_Y, SIDEWALK_Y, ROAD_HALF, BUILDING_DEFS, STREET_POINTS } from './world/constants.js';
import { createHumanModel, createDroneModel } from './actors.js';

export const GAME_TIME = 90;

const SPAWN_HUMAN = { x: 2.2, z: 13.8 };
const SPAWN_DRONE = { x: 1.6, z: 30.5, y: 2.45 };
const SPAWN_AI_HUMAN = { x: -1.6, z: 13.4 };
const SPAWN_AI_DRONE = { x: 0.8, z: 29.0, y: 2.6 };

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));
function angDiff(a, b) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
const dampAngle = (a, b, rate, dt) => a + angDiff(a, b) * (1 - Math.exp(-rate * dt));
const fmtTime = (s) => {
  s = Math.max(0, Math.ceil(s));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export function createGame({ scene, camera, renderer, ctx, hud, audio, fx, isTouch }) {
  const nav = ctx.nav;
  const canvas = renderer.domElement;
  const ENTERABLES = BUILDING_DEFS.filter((b) => b.enterable);
  const WALL_OBS = ctx.obstacles.filter((o) => o.tag === 'wall');
  const SOFT_OBS = ctx.obstacles.filter((o) => o.tag !== 'wall');

  /* ------------------------------------------------------------------ */
  /*  Actors                                                             */
  /* ------------------------------------------------------------------ */
  const humanModel = createHumanModel();
  const droneModel = createDroneModel(ctx.T.glow);
  humanModel.group.visible = false;
  droneModel.group.visible = false;
  scene.add(humanModel.group);
  scene.add(droneModel.group);

  /* ------------------------------------------------------------------ */
  /*  Input                                                              */
  /* ------------------------------------------------------------------ */
  const keys = new Set();
  const input = { joyX: 0, joyY: 0, joyActive: false, sprint: false, lookDX: 0, lookDY: 0, up: false, down: false };
  let dragging = false, lastMX = 0, lastMY = 0;
  let state = 'idle';       // idle | playing | paused | ended
  let mode = 'human';
  let elapsed = 0, remain = GAME_TIME;
  let camYaw = 0, camPitch = -0.16;
  let camDist = 4.3;
  let lockWanted = false;

  const player = { x: SPAWN_HUMAN.x, z: SPAWN_HUMAN.z, y: 0, yaw: 0, vx: 0, vz: 0, speed: 0, stamina: 1, hidden: false, interior: null, phase: 0, stepAcc: 0 };
  const drone = { x: SPAWN_DRONE.x, z: SPAWN_DRONE.z, y: SPAWN_DRONE.y, yaw: 0, pitch: 0, vx: 0, vy: 0, vz: 0, speed: 0, battery: 100, cooldown: 0, fov: 82, boost: 0, tracked: false, seenT: 99, lastSeen: null, lastSeenAge: 0 };
  const aiDrone = { x: SPAWN_AI_DRONE.x, z: SPAWN_AI_DRONE.z, y: SPAWN_AI_DRONE.y, yaw: 0, state: 'patrol', awareness: 0, seen: false, lastSeen: null, path: [], pathIdx: 0, repathT: 0, lostT: 0, armT: 0, beepT: 0, rechargeT: 0, investigateT: 0, active: true, bob: Math.random() * 6, scanT: 0, dirX: 0, dirZ: -1 };
  const aiHuman = { x: SPAWN_AI_HUMAN.x, z: SPAWN_AI_HUMAN.z, y: 0, yaw: Math.PI, state: 'wander', path: [], pathIdx: 0, repathT: 0, speed: 0, phase: 0, vx: 0, vz: 0, hideT: 0, hideSpot: null, targetHide: null, fleeBias: 0, stuckT: 0, crouch: 0, stepAcc: 0, planT: 0, grace: 2.2 };
  const stats = { hideCount: 0, hideDist: 0, distance: 0, shots: 0, hits: 0, seenCount: 0, hideVisits: [] };

  /* ---------- keyboard ---------- */
  const onKeyDown = (e) => {
    if (e.code === 'Escape') {
      if (state === 'playing') { pause(); e.preventDefault(); }
      else if (state === 'paused') { resume(); e.preventDefault(); }
      return;
    }
    if (state !== 'playing') return;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    keys.add(e.code);
    if (e.code === 'KeyF' && mode === 'drone') fireDrone();
  };
  const onKeyUp = (e) => { keys.delete(e.code); };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { keys.clear(); input.sprint = false; input.up = input.down = false; dragging = false; });

  /* ---------- pointer lock / mouse ---------- */
  const isLocked = () => document.pointerLockElement === canvas;
  function requestLock() {
    if (isTouch) return;
    try {
      const p = canvas.requestPointerLock?.();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) { /* optional */ }
  }
  function exitLock() {
    if (document.pointerLockElement) { try { document.exitPointerLock(); } catch (e) { /* */ } }
  }
  document.addEventListener('pointerlockchange', () => {
    if (state === 'playing' && !isLocked() && !isTouch && lockWanted) {
      lockWanted = false;
      pause();
    }
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('mousedown', (e) => {
    if (state !== 'playing') return;
    audio.ensure();
    if (e.button !== 0) return;
    if (isLocked()) {
      if (mode === 'drone') fireDrone();
    } else if (!isTouch) {
      dragging = true; lastMX = e.clientX; lastMY = e.clientY;
      lockWanted = true; requestLock();
    }
  });
  window.addEventListener('mouseup', () => { dragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (state !== 'playing') return;
    let dx = 0, dy = 0;
    if (isLocked()) { dx = e.movementX || 0; dy = e.movementY || 0; }
    else if (dragging) { dx = e.clientX - lastMX; dy = e.clientY - lastMY; lastMX = e.clientX; lastMY = e.clientY; }
    else return;
    camYaw -= dx * 0.0023;
    camPitch = clamp(camPitch - dy * 0.0021, mode === 'human' ? -0.85 : -1.15, mode === 'human' ? 0.5 : 1.1);
  });

  /* ---------- touch ---------- */
  const joyBase = document.getElementById('joyBase');
  const joyKnob = document.getElementById('joyKnob');
  const actionBtn = document.getElementById('actionBtn');
  let joyId = null, lookId = null, lookX = 0, lookY = 0;

  if (joyBase) {
    const setJoy = (e) => {
      const r = joyBase.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const maxR = r.width * 0.36;
      const len = Math.hypot(dx, dy);
      if (len > maxR) { dx = dx / len * maxR; dy = dy / len * maxR; }
      input.joyX = dx / maxR; input.joyY = -dy / maxR;
      if (joyKnob) joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    };
    joyBase.addEventListener('pointerdown', (e) => {
      if (state !== 'playing') return;
      e.preventDefault(); e.stopPropagation();
      joyId = e.pointerId; input.joyActive = true;
      joyBase.classList.add('active');
      try { joyBase.setPointerCapture(e.pointerId); } catch (err) { /* */ }
      setJoy(e); audio.ensure();
    });
    joyBase.addEventListener('pointermove', (e) => { if (e.pointerId === joyId) { e.preventDefault(); setJoy(e); } });
    const endJoy = (e) => {
      if (e.pointerId !== joyId) return;
      joyId = null; input.joyActive = false; input.joyX = 0; input.joyY = 0;
      joyBase.classList.remove('active');
      if (joyKnob) joyKnob.style.transform = 'translate(0px,0px)';
    };
    joyBase.addEventListener('pointerup', endJoy);
    joyBase.addEventListener('pointercancel', endJoy);
  }

  if (actionBtn) {
    actionBtn.addEventListener('pointerdown', (e) => {
      if (state !== 'playing') return;
      e.preventDefault(); e.stopPropagation();
      audio.ensure();
      actionBtn.classList.add('active');
      if (mode === 'drone') fireDrone();
      else input.sprint = true;
    });
    const endAct = () => { actionBtn.classList.remove('active'); input.sprint = false; };
    actionBtn.addEventListener('pointerup', endAct);
    actionBtn.addEventListener('pointercancel', endAct);
    actionBtn.addEventListener('pointerleave', endAct);
  }

  // Altitude buttons for drone on touch
  const touchUi = document.getElementById('touchUi');
  if (touchUi) {
    const mk = (id, label, cls, onDown, onUp) => {
      const b = document.createElement('button');
      b.id = id; b.type = 'button'; b.className = 'touch-alt ' + cls; b.textContent = label;
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); onDown(); });
      for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(ev, onUp);
      touchUi.appendChild(b);
    };
    mk('touchUp', '▲', 'up', () => { input.up = true; }, () => { input.up = false; });
    mk('touchDown', '▼', 'down', () => { input.down = true; }, () => { input.down = false; });
  }

  // Look drag on the canvas (touch + desktop fallback)
  canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'playing') return;
    audio.ensure();
    if (e.pointerType === 'touch') {
      if (lookId !== null) return;
      lookId = e.pointerId; lookX = e.clientX; lookY = e.clientY;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* */ }
      e.preventDefault();
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'touch' || e.pointerId !== lookId || state !== 'playing') return;
    const dx = e.clientX - lookX, dy = e.clientY - lookY;
    lookX = e.clientX; lookY = e.clientY;
    camYaw -= dx * 0.0052;
    camPitch = clamp(camPitch - dy * 0.0044, mode === 'human' ? -0.85 : -1.15, mode === 'human' ? 0.5 : 1.1);
    e.preventDefault();
  }, { passive: false });
  const endLook = (e) => { if (e.pointerId === lookId) lookId = null; };
  canvas.addEventListener('pointerup', endLook);
  canvas.addEventListener('pointercancel', endLook);
  document.addEventListener('touchmove', (e) => {
    if (state === 'playing' && e.target === canvas) e.preventDefault();
  }, { passive: false });

  /* ------------------------------------------------------------------ */
  /*  Helpers                                                            */
  /* ------------------------------------------------------------------ */
  function groundHeightAt(x, z) {
    for (const b of ENTERABLES) {
      const r = b.inside;
      if (x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1) return { y: FLOOR_Y, b };
    }
    if (Math.abs(x) < ROAD_HALF + 0.6 || Math.abs(z) < ROAD_HALF + 0.6) return { y: 0, b: null };
    return { y: SIDEWALK_Y, b: null };
  }

  function resolveDronePos(pos, y) {
    const r = 0.42;
    for (let iter = 0; iter < 2; iter++) {
      for (const o of WALL_OBS) {
        if (pos.x < o.minX - r || pos.x > o.maxX + r || pos.z < o.minZ - r || pos.z > o.maxZ + r) continue;
        const cx = clamp(pos.x, o.minX, o.maxX), cz = clamp(pos.z, o.minZ, o.maxZ);
        let dx = pos.x - cx, dz = pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-9) { const d = Math.sqrt(d2), push = r - d; pos.x += (dx / d) * push; pos.z += (dz / d) * push; }
        else {
          const l = pos.x - o.minX, rr = o.maxX - pos.x, t = pos.z - o.minZ, bb = o.maxZ - pos.z;
          const m = Math.min(l, rr, t, bb);
          if (m === l) pos.x = o.minX - r; else if (m === rr) pos.x = o.maxX + r;
          else if (m === t) pos.z = o.minZ - r; else pos.z = o.maxZ + r;
        }
      }
      if (y > 2.55) {
        // Above doorway height: treat enterable buildings as solid blocks.
        for (const b of ENTERABLES) {
          if (pos.x < b.x0 - r || pos.x > b.x1 + r || pos.z < b.z0 - r || pos.z > b.z1 + r) continue;
          const cx = clamp(pos.x, b.x0, b.x1), cz = clamp(pos.z, b.z0, b.z1);
          let dx = pos.x - cx, dz = pos.z - cz;
          const d2 = dx * dx + dz * dz;
          if (d2 >= r * r) continue;
          if (d2 > 1e-9) { const d = Math.sqrt(d2), push = r - d; pos.x += (dx / d) * push; pos.z += (dz / d) * push; }
          else {
            const l = pos.x - b.x0, rr = b.x1 - pos.x, t = pos.z - b.z0, bb = b.z1 - pos.z;
            const m = Math.min(l, rr, t, bb);
            if (m === l) pos.x = b.x0 - r; else if (m === rr) pos.x = b.x1 + r;
            else if (m === t) pos.z = b.z0 - r; else pos.z = b.z1 + r;
          }
        }
      }
      if (y < 1.9) {
        for (const o of SOFT_OBS) {
          if (pos.x < o.minX - r || pos.x > o.maxX + r || pos.z < o.minZ - r || pos.z > o.maxZ + r) continue;
          const cx = clamp(pos.x, o.minX, o.maxX), cz = clamp(pos.z, o.minZ, o.maxZ);
          let dx = pos.x - cx, dz = pos.z - cz;
          const d2 = dx * dx + dz * dz;
          if (d2 >= r * r) continue;
          if (d2 > 1e-9) { const d = Math.sqrt(d2), push = r - d; pos.x += (dx / d) * push; pos.z += (dz / d) * push; }
          else {
            const l = pos.x - o.minX, rr = o.maxX - pos.x, t = pos.z - o.minZ, bb = o.maxZ - pos.z;
            const m = Math.min(l, rr, t, bb);
            if (m === l) pos.x = o.minX - r; else if (m === rr) pos.x = o.maxX + r;
            else if (m === t) pos.z = o.minZ - r; else pos.z = o.maxZ + r;
          }
        }
      }
    }
    pos.x = clamp(pos.x, -BOUND + 0.6, BOUND - 0.6);
    pos.z = clamp(pos.z, -BOUND + 0.6, BOUND - 0.6);
    return pos;
  }

  function followPath(ent, path, idx, tx, tz, speed, dt, radius = 0.3, stopDist = 0.5) {
    if (!path || idx >= path.length) {
      return { moved: 0, done: true, idx };
    }
    let wp = path[idx];
    let dx = wp.x - ent.x, dz = wp.z - ent.z;
    let dist = Math.hypot(dx, dz);
    while (dist < stopDist && idx < path.length - 1) {
      idx++; wp = path[idx]; dx = wp.x - ent.x; dz = wp.z - ent.z; dist = Math.hypot(dx, dz);
    }
    if (idx >= path.length - 1 && dist < stopDist) {
      return { moved: 0, done: true, idx };
    }
    const step = Math.min(dist, speed * dt);
    if (dist > 1e-4) {
      const vx = dx / dist * step, vz = dz / dist * step;
      nav.move(ent, vx, vz, radius);
    }
    return { moved: step, done: false, idx };
  }

  function pickPatrolPoint(fromX, fromZ, awayFromX, awayFromZ, minD = 5, maxD = 28) {
    let best = null, bestScore = -Infinity;
    for (const [x, z] of STREET_POINTS) {
      const d = Math.hypot(x - fromX, z - fromZ);
      if (d < minD || d > maxD) continue;
      const away = Math.hypot(x - awayFromX, z - awayFromZ);
      const score = away * 0.6 + Math.random() * 8 - d * 0.25;
      if (score > bestScore) { bestScore = score; best = { x, z }; }
    }
    return best || { x: STREET_POINTS[Math.floor(Math.random() * STREET_POINTS.length)][0], z: STREET_POINTS[0][1] };
  }

  /* ------------------------------------------------------------------ */
  /*  Lifecycle                                                          */
  /* ------------------------------------------------------------------ */
  function resetActors() {
    player.x = SPAWN_HUMAN.x; player.z = SPAWN_HUMAN.z; player.y = 0; player.yaw = Math.PI;
    player.vx = player.vz = 0; player.speed = 0; player.stamina = 1; player.hidden = false; player.interior = null; player.phase = 0; player.stepAcc = 0;

    drone.x = SPAWN_DRONE.x; drone.z = SPAWN_DRONE.z; drone.y = SPAWN_DRONE.y;
    drone.yaw = 0; drone.pitch = -0.05; drone.vx = drone.vy = drone.vz = 0; drone.speed = 0;
    drone.battery = 100; drone.cooldown = 0; drone.fov = 82; drone.boost = 0;
    drone.tracked = false; drone.seenT = 99; drone.lastSeen = { x: SPAWN_AI_HUMAN.x, z: SPAWN_AI_HUMAN.z }; drone.lastSeenAge = 0;

    aiDrone.x = SPAWN_AI_DRONE.x; aiDrone.z = SPAWN_AI_DRONE.z; aiDrone.y = SPAWN_AI_DRONE.y;
    aiDrone.yaw = 0; aiDrone.state = 'patrol'; aiDrone.awareness = 0; aiDrone.seen = false;
    aiDrone.lastSeen = null; aiDrone.path = []; aiDrone.pathIdx = 0; aiDrone.repathT = 0;
    aiDrone.lostT = 0; aiDrone.armT = 0; aiDrone.beepT = 0; aiDrone.rechargeT = 0;
    aiDrone.active = true; aiDrone.bob = 0; aiDrone.scanT = 0; aiDrone.dirX = 0; aiDrone.dirZ = -1;
    aiDrone.investigateT = 0;

    aiHuman.x = SPAWN_AI_HUMAN.x; aiHuman.z = SPAWN_AI_HUMAN.z; aiHuman.y = 0; aiHuman.yaw = Math.PI;
    aiHuman.state = 'wander'; aiHuman.path = []; aiHuman.pathIdx = 0; aiHuman.repathT = 0;
    aiHuman.speed = 0; aiHuman.phase = 0; aiHuman.vx = aiHuman.vz = 0; aiHuman.hideT = 0;
    aiHuman.hideSpot = null; aiHuman.targetHide = null; aiHuman.fleeBias = 0; aiHuman.stuckT = 0;
    aiHuman.crouch = 1; aiHuman.stepAcc = 0; aiHuman.planT = 0; aiHuman.grace = 1.7;

    stats.hideCount = 0; stats.hideDist = 0; stats.distance = 0; stats.shots = 0; stats.hits = 0; stats.seenCount = 0; stats.hideVisits = [];

    humanModel.body.scale.set(1, 1, 1);
    humanModel.body.position.set(0, 0, 0);
    humanModel.setPose(0, 0, 0.016);
    droneModel.spin(0, 1);
  }

  function start(m) {
    mode = m === 'drone' ? 'drone' : 'human';
    audio.ensure();
    audio.resume();
    fx.reset();
    resetActors();
    elapsed = 0; remain = GAME_TIME;
    input.joyX = input.joyY = 0; input.sprint = false; input.up = input.down = false;
    dragging = false;

    if (mode === 'human') {
      camYaw = Math.PI; camPitch = -0.14; camDist = 4.3;
      humanModel.group.visible = true;
      droneModel.group.visible = true;
      humanModel.group.position.set(player.x, player.y, player.z);
      humanModel.group.rotation.y = player.yaw;
      droneModel.group.position.set(aiDrone.x, aiDrone.y, aiDrone.z);
      droneModel.group.rotation.set(0, 0, 0);
      // Ensure locomotion facial orientation is coherent
      droneModel.group.rotation.order = 'YXZ';
    } else {
      camYaw = 0; camPitch = -0.05; camDist = 4.3;
      humanModel.group.visible = true;
      droneModel.group.visible = false;
      humanModel.group.position.set(aiHuman.x, aiHuman.y, aiHuman.z);
      humanModel.group.rotation.y = aiHuman.yaw;
    }

    hud.configure(mode);
    hud.setScreen('play');
    hud.setTimer(remain, GAME_TIME);
    state = 'playing';
    lockWanted = !isTouch;
    if (!isTouch) requestLock();
    update(0.016);
  }

  function pause() {
    if (state !== 'playing') return;
    state = 'paused';
    lockWanted = false;
    exitLock();
    keys.clear();
    input.sprint = false; input.joyX = input.joyY = 0;
    audio.setBuzz(0);
    hud.setScreen('pause');
  }
  function resume() {
    if (state !== 'paused') return;
    state = 'playing';
    hud.setScreen('play');
    if (!isTouch) { lockWanted = true; requestLock(); }
  }
  function restart() { start(mode); }
  function toMenu() {
    state = 'idle';
    lockWanted = false;
    exitLock();
    keys.clear();
    audio.setBuzz(0);
    hud.hideMarkers();
    hud.setScreen('menu');
    humanModel.group.visible = false;
    droneModel.group.visible = false;
    fx.reset();
  }

  function endRun(win, reason) {
    if (state === 'ended') return;
    state = 'ended';
    lockWanted = false;
    exitLock();
    keys.clear();
    input.sprint = false; input.joyX = input.joyY = 0;
    audio.setBuzz(0);
    audio[win ? 'win' : 'lose']();
    const used = clamp(GAME_TIME - remain, 0, GAME_TIME);
    let payload;
    if (mode === 'human') {
      payload = {
        win,
        kicker: win ? 'МІСІЯ ВИКОНАНА' : 'МІСІЮ ПРОВАЛЕНО',
        title: win ? 'ТИ ВИЖИВ' : 'ТЕБЕ ЗНЕШКОДЖЕНО',
        sub: win
          ? 'Дрон втратив тебе в районі. Час вичерпано — ти втримався.'
          : reason === 'blast'
            ? 'Дрон наздогнав тебе й підірвав. Наступного разу ховайся глибше в будівлях.'
            : 'Дрон виявив тебе і знешкодив.',
        stats: [
          { label: 'ЧАС', value: fmtTime(used) },
          { label: 'СХОВАВСЯ', value: String(stats.hideCount) },
          { label: 'ДИСТАНЦІЯ', value: `${Math.round(stats.distance)} м` }
        ]
      };
    } else {
      const acc = stats.shots ? Math.round(stats.hits / stats.shots * 100) : 0;
      payload = {
        win,
        kicker: win ? 'ЦІЛЬ ЗНЕШКОДЖЕНО' : (reason === 'battery' ? 'БАТАРЕЯ СІЛА' : 'ЧАС ВИЧЕРПАНО'),
        title: win ? 'МІСІЮ ВИКОНАНО' : (reason === 'battery' ? 'ДРОН ВТРАЧЕНО' : 'ЦІЛЬ ВТЕКЛА'),
        sub: win
          ? 'Людина не встигла сховатися. Район знову під контролем.'
          : reason === 'battery'
            ? 'Заряд вичерпано до завершення полювання. Слідкуй за батареєю.'
            : 'Людина протрималася до кінця таймера. Перекривай виходи з будівель.',
        stats: [
          { label: 'ЧАС', value: fmtTime(used) },
          { label: 'ВЛУЧАНЬ', value: `${stats.hits} / ${stats.shots}` },
          { label: reason === 'battery' ? 'БАТАРЕЯ' : 'ТОЧНІСТЬ', value: reason === 'battery' ? '0%' : `${acc}%` }
        ]
      };
    }
    hud.showResult(payload);
    hud.setScreen('result');
  }

  /* ------------------------------------------------------------------ */
  /*  HUMAN MODE                                                         */
  /* ------------------------------------------------------------------ */
  function updateHuman(dt) {
    // keyboard look fallback
    const turn = (keys.has('ArrowLeft') ? 1 : 0) - (keys.has('ArrowRight') ? 1 : 0);
    const tilt = (keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0);
    camYaw += turn * 1.9 * dt;
    camPitch = clamp(camPitch + tilt * 1.3 * dt, -0.85, 0.5);

    let f = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) + input.joyY;
    let s = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + input.joyX;
    const inLen = Math.hypot(f, s);
    if (inLen > 1) { f /= inLen; s /= inLen; }
    const moving = inLen > 0.08;

    const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw);
    const rgtX = Math.cos(camYaw), rgtZ = -Math.sin(camYaw);
    let dx = fwdX * f + rgtX * s, dz = fwdZ * f + rgtZ * s;
    const dl = Math.hypot(dx, dz);
    if (dl > 1) { dx /= dl; dz /= dl; }

    const sprintHeld = keys.has('ShiftLeft') || keys.has('ShiftRight') || input.sprint;
    const sprinting = sprintHeld && player.stamina > 0.02 && moving && dl > 0.1;
    const maxSpeed = sprinting ? 5.5 : 3.25;
    const tvx = moving ? dx * maxSpeed : 0, tvz = moving ? dz * maxSpeed : 0;
    player.vx = damp(player.vx, tvx, moving ? 13 : 11, dt);
    player.vz = damp(player.vz, tvz, moving ? 13 : 11, dt);
    if (!moving && Math.hypot(player.vx, player.vz) < 0.04) { player.vx = 0; player.vz = 0; }

    const prevX = player.x, prevZ = player.z;
    if (dt > 0) nav.move(player, player.vx * dt, player.vz * dt, 0.34);
    const moved = Math.hypot(player.x - prevX, player.z - prevZ);
    const actualSpeed = dt > 0 ? moved / Math.max(dt, 1e-4) : 0;
    player.speed = actualSpeed;
    stats.distance += moved;

    if (sprinting) player.stamina = Math.max(0, player.stamina - dt * 0.12);
    else player.stamina = Math.min(1, player.stamina + dt * (moving ? 0.11 : 0.22));

    const gh = groundHeightAt(player.x, player.z);
    player.y = damp(player.y, gh.y, 16, dt);
    player.interior = gh.b;

    if (moving && actualSpeed > 0.4) {
      player.yaw = dampAngle(player.yaw, Math.atan2(-player.vx, -player.vz), 12, dt);
    }

    // auto-hide when standing still on a hide spot inside a building
    let nearSpot = null;
    if (player.interior) {
      for (const [hx, hz] of player.interior.hideSpots) {
        if (Math.hypot(player.x - hx, player.z - hz) < 1.55) { nearSpot = { x: hx, z: hz, bid: player.interior.id }; break; }
      }
    }
    const shouldHide = !!nearSpot && actualSpeed < 0.55;
    if (shouldHide && !player.hidden) {
      player.hidden = true;
      const key = `${nearSpot.bid}:${nearSpot.x.toFixed(1)}:${nearSpot.z.toFixed(1)}`;
      if (!stats.hideVisits.includes(key)) { stats.hideVisits.push(key); stats.hideCount++; }
      audio.hide();
      hud.toast('ТИ СХОВАВСЯ · ДРОН ВТРАЧАЄ СЛІД', 1700);
    } else if (!shouldHide && player.hidden) {
      player.hidden = false;
    }

    // model pose
    humanModel.body.scale.y = damp(humanModel.body.scale.y, player.hidden ? 0.6 : 1, 10, dt);
    humanModel.group.position.set(player.x, player.y, player.z);
    humanModel.group.rotation.y = player.yaw;
    player.phase += actualSpeed * dt * 2.25;
    humanModel.setPose(player.phase, player.hidden ? 0 : clamp(actualSpeed / 5.5 * 1.12, 0, 1.1), dt);

    if (actualSpeed > 0.7 && !player.hidden) {
      player.stepAcc += moved;
      if (player.stepAcc > (sprinting ? 2.05 : 1.55)) { player.stepAcc = 0; audio.step(sprinting); }
    }

    updateAiDrone(dt);
    if (state !== 'playing') return;

    const ddx = aiDrone.x - player.x, ddz = aiDrone.z - player.z;
    const dist = Math.hypot(ddx, ddz);

    // audio: rotor proximity
    audio.setBuzz(aiDrone.active ? clamp(1 - dist / 27, 0.02, 1) : 0, aiDrone.state === 'chase' ? 1.1 : 1, 0);

    // HUD
    hud.setTimer(remain, GAME_TIME);
    hud.setTelemetry({ value: player.stamina, low: player.stamina < 0.25, speed: actualSpeed, dist });
    let status, cls;
    if (!aiDrone.active) { status = 'ДРОН ПЕРЕЗАРЯДЖАЄТЬСЯ'; cls = 'good'; }
    else if (aiDrone.state === 'arm') { status = 'ВИБУХ ЗА МИТЬ — ТІКАЙ!'; cls = 'bad'; }
    else if (aiDrone.state === 'chase') { status = aiDrone.seen ? 'ТЕБЕ ПЕРЕСЛІДУЄ ДРОН' : 'ДРОН ВТРАЧАЄ СЛІД'; cls = aiDrone.seen ? 'bad' : 'warn'; }
    else if (aiDrone.state === 'investigate') { status = 'ДРОН ШУКАЄ ТЕБЕ ПОРУЧ'; cls = 'warn'; }
    else if (aiDrone.awareness > 0.25) { status = 'ДРОН ЩОСЬ ЗАСІК'; cls = 'warn'; }
    else if (player.hidden) { status = 'ТИ СХОВАНИЙ · ТЕБЕ НЕ ВИДНО'; cls = 'good'; }
    else if (player.interior) { status = 'ТИ В БУДІВЛІ · СТІНИ ХОВАЮТЬ'; cls = 'good'; }
    else { status = 'ДРОН ПАТРУЛЮЄ РАЙОН'; cls = ''; }
    hud.setStatus(status, cls);

    // camera
    updateHumanCamera(dt);

    // markers + minimap
    if (aiDrone.active) {
      hud.updateMarkers(camera, {
        x: aiDrone.x, y: aiDrone.y + 0.35, z: aiDrone.z,
        tag: aiDrone.state === 'arm' ? 'ВИБУХ' : 'ДРОН', dist,
        cls: (aiDrone.state === 'chase' || aiDrone.state === 'arm') ? 'danger' : 'search'
      });
    } else hud.hideMarkers();
    hud.drawMinimap({
      mode: 'human',
      player: { x: player.x, z: player.z, yaw: camYaw },
      target: null,
      aiDrone: { active: aiDrone.active, x: aiDrone.x, z: aiDrone.z, dirX: aiDrone.dirX, dirZ: aiDrone.dirZ, alert: aiDrone.state === 'chase' || aiDrone.state === 'arm' }
    });
  }

  function updateHumanCamera(dt) {
    const tx = player.x, ty = player.y + 1.42, tz = player.z;
    const cp = Math.cos(camPitch), sp = Math.sin(camPitch);
    const fx_ = -Math.sin(camYaw) * cp, fy_ = sp, fz_ = -Math.cos(camYaw) * cp;
    const want = 4.0;
    const ax = tx - fx_ * want, az = tz - fz_ * want;
    const hit = nav.cameraHit(tx, tz, ax, az, 0.26);
    const useDist = want * clamp(hit, 0.22, 1);
    camDist = damp(camDist, useDist, 14, dt);
    const fd = Math.min(camDist, useDist);
    let cx = tx - fx_ * fd, cy = ty - fy_ * fd, cz = tz - fz_ * fd;
    const gi = groundHeightAt(cx, cz);
    cy = clamp(cy, gi.y + 0.3, gi.b ? FLOOR_Y + 2.9 : 999);
    camera.position.set(cx, cy, cz);
    camera.lookAt(tx, ty, tz);
    if (fx.shake > 0.002) {
      const amp = fx.shake * 0.16;
      camera.position.x += (Math.random() - 0.5) * amp;
      camera.position.y += (Math.random() - 0.5) * amp;
      camera.position.z += (Math.random() - 0.5) * amp;
      camera.rotation.z += (Math.random() - 0.5) * amp * 0.35;
    }
  }

  function updateAiDrone(dt) {
    const d = aiDrone;
    d.bob += dt;
    const px = player.x, pz = player.z;
    const dxp = px - d.x, dzp = pz - d.z;
    const dist = Math.hypot(dxp, dzp);

    if (d.state === 'recharge') {
      d.rechargeT -= dt;
      if (d.rechargeT <= 0) {
        const p = pickPatrolPoint(px, pz, px, pz, 22, 36);
        d.x = p.x; d.z = p.z; d.y = 2.6;
        d.state = 'patrol'; d.awareness = 0; d.active = true;
        d.path = []; d.repathT = 0; d.lostT = 0; d.yaw = Math.random() * Math.PI * 2;
        droneModel.group.visible = true;
        audio.alert();
        hud.toast('НОВИЙ ДРОН У РАЙОНІ', 1500);
      }
      return;
    }

    // --- perception ---
    const los = nav.hasLOS(d.x, d.z, px, pz);
    const fdx = -Math.sin(d.yaw), fdz = -Math.cos(d.yaw);
    const facing = dist > 0.01 ? (dxp * fdx + dzp * fdz) / dist : 1;
    let range;
    if (player.hidden) range = 4.4;
    else if (player.interior) range = 14;
    else range = 27;
    const seen = los && dist < range && (facing > 0.1 || dist < 5.5);
    d.seen = seen;
    if (seen) {
      d.awareness = Math.min(1, d.awareness + dt * (dist < 9 ? 2.8 : 1.7));
      d.lastSeen = { x: px, z: pz };
      if (d.state !== 'arm') d.lostT = 0;
    } else {
      d.lostT += dt;
      if (d.lostT > 0.7) d.awareness = Math.max(0, d.awareness - dt * 0.42);
    }

    // --- state transitions ---
    if ((d.state === 'patrol' || d.state === 'investigate') && d.awareness >= 1 && seen) {
      d.state = 'chase'; d.lostT = 0; audio.spotted();
      hud.toast('ДРОН ПОМІЧАВ ТЕБЕ!', 1600);
    }
    if (d.state === 'chase' && !seen && d.lostT > 3.4) {
      d.state = 'investigate'; d.investigateT = 8;
      d.awareness = Math.min(d.awareness, 0.55);
      if (d.lastSeen) { d.path = nav.findPath(d.x, d.z, d.lastSeen.x, d.lastSeen.z); d.pathIdx = 0; }
    }
    if (d.state === 'chase' && seen && dist < 3.9) {
      d.state = 'arm'; d.armT = 0.95; d.beepT = 0; d.path = [];
    }
    if (d.state === 'arm') {
      d.armT -= dt; d.beepT -= dt;
      if (d.beepT <= 0) { d.beepT = 0.16; audio.armBeep(0.4 + (1 - d.armT) * 2.4); }
      if (dist > 0.01) d.yaw = dampAngle(d.yaw, Math.atan2(-dxp, -dzp), 9, dt);
      if (d.armT <= 0) detonateAiDrone(dist);
      droneModel.group.position.set(d.x, d.y + Math.sin(d.bob * 2.6) * 0.06, d.z);
      droneModel.group.rotation.y = d.yaw;
      droneModel.spin(dt, 1.6);
      return;
    }

    // --- movement ---
    const ox = d.x, oz = d.z;
    if (d.state === 'patrol') {
      d.repathT -= dt;
      if (!d.path.length || d.pathIdx >= d.path.length || d.repathT <= 0) {
        // Hunt nearby: pick street points that sweep through the player's part of the district.
        let cand = null;
        // Occasionally sweep through a shop or lobby close to where the trail went cold.
        if (Math.random() < 0.34 && HIDE_SPOTS.length) {
          const cx = d.lastSeen ? d.lastSeen.x : px, cz = d.lastSeen ? d.lastSeen.z : pz;
          let best = null, bestScore = Infinity;
          for (let k = 0; k < 5; k++) {
            const s = HIDE_SPOTS[Math.floor(Math.random() * HIDE_SPOTS.length)];
            const ds = Math.hypot(s.x - d.x, s.z - d.z);
            const dl = Math.hypot(s.x - cx, s.z - cz);
            if (ds > 5 && ds < 36 && dl < 26) {
              const score = ds + dl * 0.7;
              if (score < bestScore) { bestScore = score; best = s; }
            }
          }
          if (best) cand = best;
        }
        if (!cand) {
          for (let tries = 0; tries < 14; tries++) {
            const p = STREET_POINTS[Math.floor(Math.random() * STREET_POINTS.length)];
            const dP = Math.hypot(p[0] - px, p[1] - pz);
            const dS = Math.hypot(p[0] - d.x, p[1] - d.z);
            if (dP >= 4.5 && dP <= (tries < 8 ? 21 : 34) && dS >= 4 && dS <= 28) { cand = { x: p[0], z: p[1] }; break; }
          }
        }
        if (!cand) cand = pickPatrolPoint(d.x, d.z, d.x, d.z, 5, 28);
        const nf = nav.nearestFreePoint(clamp(cand.x, -BOUND + 2, BOUND - 2), clamp(cand.z, -BOUND + 2, BOUND - 2));
        d.path = nav.findPath(d.x, d.z, nf.x, nf.z); d.pathIdx = 0; d.repathT = 2.4;
      }
      const res = followPath(d, d.path, d.pathIdx, 0, 0, 3.3, dt, 0.3, 0.7);
      d.pathIdx = res.idx;
    } else if (d.state === 'chase') {
      const tgt = d.lastSeen || { x: px, z: pz };
      d.repathT -= dt;
      const direct = seen && dist < 9 && nav.lineWalkable(d.x, d.z, tgt.x, tgt.z, 0.28);
      if (direct) {
        if (dist > 2.2) nav.move(d, dxp / dist * 5.1 * dt, dzp / dist * 5.1 * dt, 0.3);
        d.path = []; d.pathIdx = 0;
      } else {
        if (d.repathT <= 0 || !d.path.length) {
          d.path = nav.findPath(d.x, d.z, tgt.x, tgt.z); d.pathIdx = 0; d.repathT = 0.7;
        }
        const res = followPath(d, d.path, d.pathIdx, 0, 0, 5.1, dt, 0.3, 0.45);
        d.pathIdx = res.idx;
      }
    } else if (d.state === 'investigate') {
      d.investigateT -= dt;
      if (d.path.length && d.pathIdx < d.path.length) {
        const res = followPath(d, d.path, d.pathIdx, 0, 0, 4.0, dt, 0.3, 0.6);
        d.pathIdx = res.idx;
      }
      if (d.investigateT <= 0) { d.state = 'patrol'; d.path = []; d.repathT = 0; }
    }

    const mvx = d.x - ox, mvz = d.z - oz;
    const mvd = Math.hypot(mvx, mvz);
    if (mvd > 0.004 && dt > 0) {
      d.dirX = mvx / mvd; d.dirZ = mvz / mvd;
      d.yaw = dampAngle(d.yaw, Math.atan2(-mvx, -mvz), 7.5, dt);
    } else if (d.state === 'patrol' || d.state === 'investigate') {
      d.scanT += dt;
      d.yaw += Math.sin(d.scanT * 1.25) * dt * 1.25;
      d.dirX = -Math.sin(d.yaw); d.dirZ = -Math.cos(d.yaw);
    }

    d.y = damp(d.y, 2.6, 4, dt);
    droneModel.group.position.set(d.x, d.y + Math.sin(d.bob * 2.6) * 0.08, d.z);
    droneModel.group.rotation.y = d.yaw;
    droneModel.spin(dt, 1 + (d.state === 'chase' ? 0.35 : 0));
  }

  function detonateAiDrone(_dist) {
    const d = aiDrone;
    d.active = false; d.state = 'recharge'; d.rechargeT = 4.2; d.path = []; d.pathIdx = 0;
    droneModel.group.visible = false;
    const gy = groundHeightAt(d.x, d.z).y;
    fx.explosion(d.x, Math.max(gy + 0.6, d.y - 0.5), d.z, { scale: 1.15, groundY: gy });
    audio.explosion(_dist);
    hud.flash();
    const dd = Math.hypot(player.x - d.x, player.z - d.z);
    const losNow = nav.hasLOS(d.x, d.z, player.x, player.z);
    if (dd < 4.4 && (losNow || dd < 2.2)) {
      endRun(false, 'blast');
    } else if (dd < 8.5) {
      player.stamina = Math.max(0.08, player.stamina - 0.4);
      hud.toast('ВИБУХ ПОРУЧ! ТІКАЙ', 1700);
    } else {
      hud.toast('ДРОН ПІДІРВАВСЯ · ПЕРЕЗАРЯДКА', 1500);
    }
  }

  /* ------------------------------------------------------------------ */
  /*  DRONE MODE                                                         */
  /* ------------------------------------------------------------------ */
  const HIDE_SPOTS = [];
  for (const b of ENTERABLES) {
    for (const [hx, hz] of b.hideSpots) {
      let door = null, best = Infinity;
      for (const dr of b.doors) {
        let px, pz;
        if (dr.side === 'N') { px = dr.pos; pz = b.z0 - 1.1; }
        else if (dr.side === 'S') { px = dr.pos; pz = b.z1 + 1.1; }
        else if (dr.side === 'W') { px = b.x0 - 1.1; pz = dr.pos; }
        else { px = b.x1 + 1.1; pz = dr.pos; }
        const dd = Math.hypot(px - hx, pz - hz);
        if (dd < best) { best = dd; door = { x: px, z: pz }; }
      }
      if (door) HIDE_SPOTS.push({ x: hx, z: hz, bid: b.id, door });
    }
  }

  function chooseHideSpot(fromX, fromZ, droneX, droneZ, panic = false) {
    let best = null, bestScore = Infinity;
    for (const s of HIDE_SPOTS) {
      if (panic && Math.hypot(s.x - fromX, s.z - fromZ) < 2.4) continue;
      const dDoor = Math.hypot(s.door.x - fromX, s.door.z - fromZ);
      const dIn = Math.hypot(s.x - s.door.x, s.z - s.door.z);
      const route = dDoor + dIn * 0.9;
      if (route > 58) continue;
      const ds = Math.hypot(s.x - droneX, s.z - droneZ);
      const ddoor = Math.hypot(s.door.x - droneX, s.door.z - droneZ);
      let score = route + Math.max(0, 18 - ds) * 1.35 + Math.max(0, 9 - ddoor) * 1.6;
      if (ds < 6.5 || ddoor < 4) score += 65;
      if (score < bestScore) { bestScore = score; best = s; }
    }
    return best;
  }

  function startFlee(panic = false) {
    const h = aiHuman, d = drone;
    h.planT = 0.75;
    const spot = chooseHideSpot(h.x, h.z, d.x, d.z, panic);
    if (spot) {
      const path = nav.findPath(h.x, h.z, spot.x, spot.z, 14000);
      if (path.length) {
        h.state = 'flee'; h.targetHide = spot; h.path = path; h.pathIdx = 0; h.stuckT = 0;
        return;
      }
    }
    let best = null, bestScore = -Infinity;
    for (const [x, z] of STREET_POINTS) {
      const dd = Math.hypot(x - d.x, z - d.z), dh = Math.hypot(x - h.x, z - h.z);
      if (dh < 6 || dh > 46) continue;
      const score = dd - dh * 0.35;
      if (score > bestScore) { bestScore = score; best = { x, z }; }
    }
    if (!best) best = { x: clamp(-h.x, -40, 40), z: clamp(-h.z, -40, 40) };
    h.state = 'flee'; h.targetHide = null;
    h.path = nav.findPath(h.x, h.z, best.x, best.z); h.pathIdx = 0; h.stuckT = 0;
  }

  function updateAiHuman(dt) {
    const h = aiHuman, d = drone;
    const ddx = h.x - d.x, ddz = h.z - d.z;
    const dist = Math.hypot(ddx, ddz);
    const los = nav.hasLOS(d.x, d.z, h.x, h.z);
    if (h.grace > 0) h.grace -= dt;
    const aware = h.grace <= 0 && (dist < 18 || (los && dist < 30));
    h.repathT -= dt; h.planT -= dt;

    const gh = groundHeightAt(h.x, h.z);
    h.y = damp(h.y, gh.y, 14, dt);

    if (h.state === 'wander') {
      if (aware) startFlee();
      else if (!h.path.length || h.pathIdx >= h.path.length || h.repathT <= 0) {
        const p = pickPatrolPoint(h.x, h.z, d.x, d.z, 4, 22);
        const nf = nav.nearestFreePoint(clamp(p.x, -BOUND + 2, BOUND - 2), clamp(p.z, -BOUND + 2, BOUND - 2));
        h.path = nav.findPath(h.x, h.z, nf.x, nf.z); h.pathIdx = 0;
        h.repathT = 2.4 + Math.random() * 1.6;
      }
    } else if (h.state === 'flee') {
      if (h.planT <= 0) {
        if (!h.targetHide) {
          if (!h.path.length || h.pathIdx >= h.path.length) startFlee(true);
          else if (aware) startFlee(false);
        } else if (aware) {
          const ds = Math.hypot(h.targetHide.x - d.x, h.targetHide.z - d.z);
          const ddoor = Math.hypot(h.targetHide.door.x - d.x, h.targetHide.door.z - d.z);
          if (ds < 7.5 || ddoor < 3.8) startFlee(true);
          else h.planT = 0.5;
        }
      }
      if (h.targetHide && Math.hypot(h.targetHide.x - h.x, h.targetHide.z - h.z) < 1.35) {
        h.state = 'hide'; h.hideT = 0; h.path = []; h.pathIdx = 0;
        if (dist < 20) audio.hide();
      }
    } else if (h.state === 'hide') {
      h.hideT += dt;
      const droneNear = dist < 6.8 || (los && dist < 10.5);
      if (droneNear) startFlee(true);
      else if (h.hideT > 17 && dist > 21) {
        h.state = 'wander'; h.path = []; h.pathIdx = 0; h.repathT = 0; h.targetHide = null;
      }
    }

    // movement
    let moved = 0, ox = h.x, oz = h.z;
    const moving = (h.state === 'flee' || h.state === 'wander') && h.path.length && h.pathIdx < h.path.length;
    if (moving) {
      const speed = h.state === 'flee' ? 5.25 : 2.45;
      const res = followPath(h, h.path, h.pathIdx, 0, 0, speed, dt, 0.3, 0.55);
      h.pathIdx = res.idx;
      moved = Math.hypot(h.x - ox, h.z - oz);
      if (h.state === 'flee' && moved < speed * dt * 0.25) {
        h.stuckT += dt;
        if (h.stuckT > 0.65) {
          h.stuckT = 0; h.pathIdx++;
          if (h.pathIdx >= h.path.length) {
            if (h.targetHide && Math.hypot(h.targetHide.x - h.x, h.targetHide.z - h.z) < 2.6) {
              h.state = 'hide'; h.hideT = 0; h.path = [];
            } else startFlee(true);
          }
        }
      } else h.stuckT = 0;
    }
    const actualSpeed = dt > 0 ? moved / dt : 0;
    h.speed = actualSpeed;

    if (actualSpeed > 0.5) {
      h.yaw = dampAngle(h.yaw, Math.atan2(-(h.x - ox), -(h.z - oz)), 12, dt);
    } else if (h.state === 'hide' && dist > 0.1) {
      h.yaw = dampAngle(h.yaw, Math.atan2(-ddx, -ddz), 3.5, dt);
    }

    // model
    h.phase += actualSpeed * dt * 2.3;
    h.crouch = damp(h.crouch, h.state === 'hide' ? 0.62 : 1, 9, dt);
    humanModel.body.scale.y = h.crouch;
    humanModel.group.position.set(h.x, h.y, h.z);
    humanModel.group.rotation.y = h.yaw;
    humanModel.setPose(h.phase, h.state === 'hide' ? 0 : clamp(actualSpeed / 5.25 * 1.1, 0, 1.1), dt);

    if (actualSpeed > 1.4 && dist < 9) {
      h.stepAcc += moved;
      if (h.stepAcc > 2.1) { h.stepAcc = 0; audio.step(true); }
    }
  }

  function fireDrone() {
    if (state !== 'playing' || mode !== 'drone') return;
    if (drone.cooldown > 0 || drone.battery <= 0) return;
    drone.cooldown = 1.9;
    drone.battery = Math.max(0, drone.battery - 11);
    stats.shots++;
    const gy = groundHeightAt(drone.x, drone.z).y;
    fx.explosion(drone.x, Math.max(gy + 0.55, drone.y - 0.85), drone.z, { scale: 1.12, groundY: gy });
    audio.explosion(0);
    hud.flash();
    fx.shake = Math.max(fx.shake, 0.45);

    const d = Math.hypot(aiHuman.x - drone.x, aiHuman.z - drone.z);
    const clear = nav.hasLOS(drone.x, drone.z, aiHuman.x, aiHuman.z);
    if (d < 4.8 && (clear || d < 2.3)) {
      stats.hits++;
      fx.explosion(aiHuman.x, aiHuman.y + 0.8, aiHuman.z, { scale: 0.85, groundY: groundHeightAt(aiHuman.x, aiHuman.z).y });
      endRun(true, 'hit');
    } else {
      hud.toast(d < 8.5 ? 'ПОВЗ! ЦІЛЬ ЗАЧЕПЛЕНА ВИБУХОМ' : 'ПОВЗ! ЦІЛЬ НЕ ЗАЧЕПЛЕНО', 1400);
      aiHuman.planT = 0;
      if (d < 17) startFlee(true);
    }
  }

  function updateDrone(dt) {
    const turn = (keys.has('ArrowLeft') ? 1 : 0) - (keys.has('ArrowRight') ? 1 : 0);
    const tilt = (keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0);
    camYaw += turn * 1.8 * dt;
    camPitch = clamp(camPitch + tilt * 1.2 * dt, -1.15, 1.1);
    drone.yaw = camYaw; drone.pitch = camPitch;

    let f = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0) + input.joyY;
    let s = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) + input.joyX;
    const il = Math.hypot(f, s);
    if (il > 1) { f /= il; s /= il; }

    const boostHeld = keys.has('ShiftLeft') || keys.has('ShiftRight') || input.sprint;
    const boosting = boostHeld && drone.battery > 0.5;
    drone.boost = damp(drone.boost, boosting ? 1 : 0, 6, dt);
    const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw);
    const rgtX = Math.cos(camYaw), rgtZ = -Math.sin(camYaw);
    const spd = lerp(5.6, 9.6, drone.boost);
    drone.vx = damp(drone.vx, (fwdX * f + rgtX * s) * spd, 4.2, dt);
    drone.vz = damp(drone.vz, (fwdZ * f + rgtZ * s) * spd, 4.2, dt);
    const up = ((keys.has('Space') || input.up) ? 1 : 0) - ((keys.has('KeyC') || keys.has('ControlLeft') || input.down) ? 1 : 0);
    drone.vy = damp(drone.vy, up * 3.2, 6, dt);

    const prevX = drone.x, prevY = drone.y, prevZ = drone.z;
    const np = { x: drone.x + drone.vx * dt, z: drone.z + drone.vz * dt };
    let ny = drone.y + drone.vy * dt;
    const insideNow = !!nav.interiorAt(np.x, np.z);
    ny = clamp(ny, 0.95, insideNow ? 2.72 : 6.4);
    resolveDronePos(np, ny);
    if (nav.interiorAt(np.x, np.z)) ny = Math.min(ny, 2.72);
    drone.x = np.x; drone.z = np.z; drone.y = ny;

    drone.speed = dt > 0 ? Math.hypot(drone.x - prevX, drone.y - prevY, drone.z - prevZ) / dt : 0;
    drone.battery = Math.max(0, drone.battery - dt * (0.3 + (boosting ? 2.2 : 0) + drone.speed * 0.018));
    drone.cooldown = Math.max(0, drone.cooldown - dt);
    drone.fov = damp(drone.fov, boosting ? 90 : 82, 5, dt);

    if (drone.battery <= 0) { endRun(false, 'battery'); return; }

    // --- scan for the target from the FPV camera ---
    const hdx = aiHuman.x - drone.x, hdz = aiHuman.z - drone.z;
    const hdist = Math.hypot(hdx, hdz);
    const cp = Math.cos(camPitch), sp = Math.sin(camPitch);
    const cfx = -Math.sin(camYaw) * cp, cfy = sp, cfz = -Math.cos(camYaw) * cp;
    const tx = hdx, ty = (aiHuman.y + 1.05) - drone.y, tz = hdz;
    const tl = Math.hypot(tx, ty, tz) || 1;
    const dot = (tx * cfx + ty * cfy + tz * cfz) / tl;
    const fovLimit = lerp(Math.cos(0.78), Math.cos(0.55), drone.boost);
    const inView = dot > fovLimit || hdist < 3.4;
    const los = nav.hasLOS(drone.x, drone.z, aiHuman.x, aiHuman.z);
    const spotted = los && hdist < 36 && inView && drone.battery > 0;
    if (spotted) {
      if (!drone.tracked) {
        audio.spotted();
        hud.toast('ЦІЛЬ ВИЯВЛЕНО!', 1400);
      }
      drone.lastSeen = { x: aiHuman.x, z: aiHuman.z };
      drone.seenT = 0;
      drone.tracked = true;
      drone.lastSeenAge = 0;
    } else {
      drone.seenT += dt;
      drone.lastSeenAge += dt;
      if (drone.seenT > 2.8) drone.tracked = false;
    }

    if (state === 'playing') updateAiHuman(dt);
    if (state !== 'playing') return;

    // --- camera ---
    camera.position.set(drone.x, drone.y, drone.z);
    camera.rotation.set(camPitch, camYaw, 0);
    if (Math.abs(camera.fov - drone.fov) > 0.05) { camera.fov = drone.fov; camera.updateProjectionMatrix(); }
    if (fx.shake > 0.002) {
      const amp = fx.shake * 0.035;
      camera.rotation.x += (Math.random() - 0.5) * amp;
      camera.rotation.y += (Math.random() - 0.5) * amp;
      camera.position.x += (Math.random() - 0.5) * fx.shake * 0.12;
      camera.position.y += (Math.random() - 0.5) * fx.shake * 0.12;
    }

    // --- audio ---
    audio.setBuzz(0.55 + (boosting ? 0.25 : 0), 1 + Math.min(0.45, drone.speed * 0.035), drone.boost);

    // --- HUD ---
    const distShown = drone.tracked ? hdist : (drone.lastSeen ? Math.hypot(drone.lastSeen.x - drone.x, drone.lastSeen.z - drone.z) : 0);
    hud.setTimer(remain, GAME_TIME);
    hud.setTelemetry({ value: drone.battery / 100, low: drone.battery < 25, speed: drone.speed, dist: distShown });
    hud.setFpv({
      x: drone.x, z: drone.z, batt: drone.battery, alt: drone.y, spd: drone.speed, fov: drone.fov,
      head: ((-camYaw * 180 / Math.PI) % 360 + 360) % 360
    });
    hud.text(hud.el.actionLabel, drone.cooldown > 0 ? `${drone.cooldown.toFixed(1)} С` : 'ВИБУХ');
    hud._cache.actLabel = drone.cooldown > 0 ? 'cd' : 'ready';

    if (drone.tracked) hud.setStatus(`ЦІЛЬ ЗАХОПЛЕНО · ${Math.round(hdist)} М`, 'bad');
    else if (drone.lastSeen) hud.setStatus('СЛІД ВТРАЧЕНО · ШУКАЙ', 'warn');
    else hud.setStatus('СКАНУЙ КВАРТАЛ', '');

    if (drone.tracked) {
      hud.updateMarkers(camera, { x: aiHuman.x, y: aiHuman.y + 1.35, z: aiHuman.z, tag: 'ЦІЛЬ', dist: hdist, cls: 'danger' });
    } else if (drone.lastSeen) {
      hud.updateMarkers(camera, { x: drone.lastSeen.x, y: 1.3, z: drone.lastSeen.z, tag: 'СЛІД', dist: distShown, cls: 'search' });
    } else hud.hideMarkers();

    hud.drawMinimap({
      mode: 'drone',
      player: { x: drone.x, z: drone.z, yaw: camYaw },
      target: drone.tracked
        ? { x: aiHuman.x, z: aiHuman.z, cls: 'locked' }
        : (drone.lastSeen ? { x: drone.lastSeen.x, z: drone.lastSeen.z, cls: 'search' } : null),
      aiDrone: null
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Frame update                                                       */
  /* ------------------------------------------------------------------ */
  function update(dt) {
    if (state !== 'playing') return;
    dt = Math.min(Math.max(dt, 0), 0.05);
    elapsed += dt;
    remain = Math.max(0, GAME_TIME - elapsed);
    if (mode === 'human') {
      updateHuman(dt);
      if (state === 'playing' && camera.fov !== 64) { camera.fov = 64; camera.updateProjectionMatrix(); }
    } else {
      updateDrone(dt);
    }
    if (state === 'playing') {
      hud.setLockHint(!isTouch && !isLocked());
      if (remain <= 0) {
        if (mode === 'human') endRun(true, 'time');
        else endRun(false, 'time');
      }
    } else {
      hud.setLockHint(false);
    }
  }

  function debug() {
    const cp = (o) => ({ x: o.x, z: o.z, y: o.y });
    return {
      state, mode, elapsed, remain,
      player: { ...cp(player), stamina: player.stamina, hidden: player.hidden, speed: player.speed, interior: player.interior ? player.interior.id : null },
      drone: { ...cp(drone), battery: drone.battery, tracked: drone.tracked, cooldown: drone.cooldown, lastSeen: drone.lastSeen ? { ...drone.lastSeen } : null },
      aiDrone: { ...cp(aiDrone), state: aiDrone.state, awareness: aiDrone.awareness, seen: aiDrone.seen, active: aiDrone.active, rechargeT: aiDrone.rechargeT, armT: aiDrone.armT, pathLen: aiDrone.path.length, pathIdx: aiDrone.pathIdx },
      aiHuman: { ...cp(aiHuman), state: aiHuman.state, grace: aiHuman.grace, crouch: aiHuman.crouch, targetHide: aiHuman.targetHide ? { ...aiHuman.targetHide } : null, pathLen: aiHuman.path.length, pathIdx: aiHuman.pathIdx },
      stats: { ...stats }
    };
  }

  return { start, restart, pause, resume, toMenu, update, debug, get state() { return state; }, get mode() { return mode; } };
}
