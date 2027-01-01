import * as THREE from 'three';
import { buildBus, disposeBus } from './busBuilder.js';
import { STOPS, START, WAYPOINTS, legPoints, fullLoop } from './city.js';

/* The complete driving loop: arcade physics, collisions, stop boarding, camera. */

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);

/* Route polyline including the starting approach, used for off-route checks + minimap. */
export const ROUTE_POLY = [[START.x, START.z], ...fullLoop()];

function distToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz;
  let t = l2 > 0 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0;
  t = clamp(t, 0, 1);
  const qx = ax + dx * t, qz = az + dz * t;
  return { d: Math.hypot(px - qx, pz - qz), x: qx, z: qz, ux: dx, uz: dz, len: Math.sqrt(l2), t };
}

export function distanceToRoute(px, pz) {
  let best = Infinity;
  for (let i = 0; i < ROUTE_POLY.length - 1; i++) {
    const [ax, az] = ROUTE_POLY[i], [bx, bz] = ROUTE_POLY[i + 1];
    const d = distToSegment(px, pz, ax, az, bx, bz).d;
    if (d < best) best = d;
  }
  return best;
}

export class DriveGame {
  constructor({ city, camera, renderer, onEvent = () => {} }) {
    this.city = city;
    this.camera = camera;
    this.renderer = renderer;
    this.onEvent = onEvent;

    this.input = { up: false, down: false, left: false, right: false, hand: false };
    this.touch = { gas: false, brake: false, left: false, right: false };
    this.bus = null;
    this.built = null;
    this.headlights = [];
    this.active = false;
    this.paused = false;

    this.pose = { x: START.x, z: START.z, yaw: START.yaw, speed: 0, steer: 0 };
    this.nextStop = 0;
    this.lap = 1;
    this.stopsDone = 0;
    this.onboard = 0;
    this.totalBoard = 0;
    this.earnings = 0;
    this.elapsed = 0;
    this.lapTime = 0;
    this.dwell = 0;
    this.dwelling = false;
    this.stopCooldown = 0;
    this.collisionCooldown = 0;
    this.shake = 0;
    this.offRoute = false;
    this.offRouteTimer = 0;
    this.cameraMode = 0;
    this.cameraSnapped = false;
    this.camLook = new THREE.Vector3();
    this.camPos = new THREE.Vector3();
    this.lastDist = 0;
    this.maxAniso = renderer.capabilities.getMaxAnisotropy ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  }

  /* ---------------- lifecycle ---------------- */
  start(bus, presetKey) {
    this.clearBus();
    this.bus = bus;
    this.built = buildBus(bus, { anisotropy: this.maxAniso });
    this.city.scene.add(this.built.group);

    // headlights aim forward in bus-local space
    const L = bus.length, W = bus.width;
    this.headlights = [];
    for (const sx of [-1, 1]) {
      const light = new THREE.SpotLight('#fff2d4', 0, 68, 0.46, 0.55, 1.35);
      light.position.set(sx * W * 0.31, 1.0, L / 2 - (bus.hood ? 0.25 : 0.05));
      const target = new THREE.Object3D();
      target.position.set(sx * W * 0.36, 0.15, L / 2 + 24);
      this.built.group.add(target);
      light.target = target;
      this.built.group.add(light);
      light.visible = false;
      this.headlights.push(light);
    }
    this.city.headlights = this.headlights;
    this.city.applyPreset(presetKey || this.city.preset || 'day');

    this.active = true;
    this.paused = false;
    this.resetAll();
  }

  stop() {
    this.active = false;
    this.clearBus();
  }

  clearBus() {
    if (this.built) {
      this.city.scene.remove(this.built.group);
      disposeBus(this.built);
      this.built = null;
    }
    this.city.headlights = [];
    this.headlights = [];
  }

  /* ---------------- state ---------------- */
  resetAll() {
    const p = this.pose;
    p.x = START.x; p.z = START.z; p.yaw = START.yaw; p.speed = 0; p.steer = 0;
    this.nextStop = 0;
    this.lap = 1;
    this.stopsDone = 0;
    this.onboard = 0;
    this.totalBoard = 0;
    this.earnings = 0;
    this.elapsed = 0;
    this.lapTime = 0;
    this.dwell = 0; this.dwelling = false;
    this.stopCooldown = 0; this.collisionCooldown = 0;
    this.offRoute = false; this.offRouteTimer = 0;
    this.shake = 0;
    this.city.setNextStop(this.nextStop);
    this.placeBus();
    this.snapCamera();
    this.onEvent('reset', {});
  }

  restartLap() {
    this.nextStop = 0;
    this.stopsDone = 0;
    this.lap = 1;
    this.earnings = 0;
    this.onboard = 0;
    this.totalBoard = 0;
    this.elapsed = 0;
    this.lapTime = 0;
    this.city.setNextStop(0);
    this.offRoute = false;
    this.onEvent('reset', {});
  }

  currentLeg() {
    if (this.nextStop === 0) {
      if (this.lap === 1 && this.stopsDone === 0) return legPoints(-1, 0);
      return legPoints(STOPS.length - 1, 0);
    }
    return legPoints(this.nextStop - 1, this.nextStop);
  }

  /* Put the bus back in the correct lane on the current leg. */
  rescue() {
    const p = this.pose;
    const leg = this.currentLeg();
    let best = null;
    for (let i = 0; i < leg.length - 1; i++) {
      const [ax, az] = leg[i], [bx, bz] = leg[i + 1];
      const r = distToSegment(p.x, p.z, ax, az, bx, bz);
      if (!best || r.d < best.d) best = { ...r, i };
    }
    if (best) {
      const yaw = Math.atan2(best.ux, best.uz);
      p.x = best.x; p.z = best.z; p.yaw = yaw; p.speed = 0; p.steer = 0;
      this.offRoute = false; this.offRouteTimer = 0;
      this.shake = 0;
      this.placeBus();
      this.snapCamera();
      this.onEvent('rescue', {});
    }
  }

  placeBus() {
    if (!this.built) return;
    const p = this.pose;
    this.built.group.position.set(p.x, 0.035, p.z);
    this.built.group.rotation.y = p.yaw;
    // subtle body lean from cornering
    const lean = clamp(p.steer * p.speed * 0.004, -0.035, 0.035);
    this.built.group.rotation.z = lean;
  }

  /* ---------------- input ---------------- */
  setKey(code, down) {
    const k = this.input;
    switch (code) {
      case 'KeyW': case 'ArrowUp': k.up = down; break;
      case 'KeyS': case 'ArrowDown': k.down = down; break;
      case 'KeyA': case 'ArrowLeft': k.left = down; break;
      case 'KeyD': case 'ArrowRight': k.right = down; break;
      case 'Space': k.hand = down; break;
      default: return false;
    }
    return true;
  }

  clearInput() {
    for (const k of Object.keys(this.input)) this.input[k] = false;
    for (const k of Object.keys(this.touch)) this.touch[k] = false;
  }

  /* ---------------- update ---------------- */
  update(dt) {
    if (!this.active || !this.built) return;
    dt = Math.min(dt, 0.05);
    const p = this.pose, bus = this.bus;

    if (!this.paused) {
      this.elapsed += dt;
      this.lapTime += dt;
      this.stopCooldown = Math.max(0, this.stopCooldown - dt);
      this.collisionCooldown = Math.max(0, this.collisionCooldown - dt);
      this.shake = Math.max(0, this.shake - dt * 1.8);

      /* ---- driving physics ---- */
      const throttle = (this.input.up || this.touch.gas) ? 1 : 0;
      const brake = (this.input.down || this.touch.brake) ? 1 : 0;
      const steerIn = ((this.input.left || this.touch.left) ? 1 : 0) - ((this.input.right || this.touch.right) ? 1 : 0);
      const hand = this.input.hand;

      const top = bus.topSpeed / 3.6;
      const engine = bus.accel * 2.05;
      const brakeForce = bus.accel * 5.4 + 3.2;
      let v = p.speed;
      let accelNow = 0;

      if (hand) {
        const dec = 12.5 * dt;
        if (Math.abs(v) <= dec) { v = 0; } else { v -= Math.sign(v) * dec; }
      } else if (throttle) {
        if (v < -0.25) { v = Math.min(0, v + brakeForce * dt); }
        else {
          const ratio = clamp(v / top, 0, 1);
          accelNow = engine * (1 - ratio * ratio * 0.72);
          v += accelNow * dt;
        }
      } else if (brake) {
        if (v > 0.25) { v = Math.max(0, v - brakeForce * dt); }
        else {
          const revMax = top * 0.3;
          const ratio = clamp(-v / revMax, 0, 1);
          accelNow = -engine * 0.62 * (1 - ratio * ratio * 0.7);
          v += accelNow * dt;
        }
      } else {
        // rolling resistance + aerodynamic drag
        const drag = (1.25 + Math.abs(v) * 0.085) * dt;
        if (Math.abs(v) <= drag) v = 0; else v -= Math.sign(v) * drag;
      }
      if (hand && throttle && Math.abs(v) < 1.2) v = 0;
      v = clamp(v, -top * 0.3, top);

      const speedRatio = clamp(Math.abs(v) / top, 0, 1);
      const maxSteer = 0.56 - 0.34 * speedRatio;
      const steerTarget = steerIn * maxSteer;
      const steerRate = (1.9 + bus.handling * 0.34) * dt;
      p.steer += clamp(steerTarget - p.steer, -steerRate, steerRate);

      const wheelbase = Math.max(4.4, bus.length * 0.56);
      if (Math.abs(v) > 0.02) {
        const yawRate = (v / wheelbase) * Math.tan(p.steer) * (1 - 0.18 * speedRatio);
        p.yaw += yawRate * dt;
      }
      p.yaw = Math.atan2(Math.sin(p.yaw), Math.cos(p.yaw));
      p.speed = v;

      const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
      p.x += fx * v * dt;
      p.z += fz * v * dt;

      /* ---- collisions with the city ---- */
      const halfLen = bus.length / 2 - 0.7;
      const radius = bus.width / 2 + 0.16;
      let hit = false;
      for (const t of [-1, -0.5, 0, 0.5, 1]) {
        const off = halfLen * t;
        const cx = p.x + fx * off, cz = p.z + fz * off;
        for (const c of this.city.colliders) {
          if (cx < c.minX - radius || cx > c.maxX + radius || cz < c.minZ - radius || cz > c.maxZ + radius) continue;
          const qx = clamp(cx, c.minX, c.maxX), qz = clamp(cz, c.minZ, c.maxZ);
          let dx = cx - qx, dz = cz - qz;
          const d = Math.hypot(dx, dz);
          let push, nx, nz;
          if (d > 1e-4) {
            nx = dx / d; nz = dz / d; push = radius - d;
          } else {
            // circle centre inside the obstacle: push out through the nearest edge
            const dl = cx - c.minX, dr = c.maxX - cx, dtp = cz - c.minZ, db = c.maxZ - cz;
            const m = Math.min(dl, dr, dtp, db);
            if (m === dl) { nx = -1; nz = 0; push = dl + radius; }
            else if (m === dr) { nx = 1; nz = 0; push = dr + radius; }
            else if (m === dtp) { nx = 0; nz = -1; push = dtp + radius; }
            else { nx = 0; nz = 1; push = db + radius; }
          }
          p.x += nx * push; p.z += nz * push;
          hit = true;
        }
      }
      // world boundary
      const lim = 334;
      if (p.x < -lim) { p.x = -lim; hit = true; }
      if (p.x > lim) { p.x = lim; hit = true; }
      if (p.z < -lim) { p.z = -lim; hit = true; }
      if (p.z > lim) { p.z = lim; hit = true; }

      if (hit) {
        const impact = Math.abs(p.speed);
        if (this.collisionCooldown <= 0) {
          p.speed *= -0.18;
          this.collisionCooldown = 0.85;
          this.shake = Math.min(1, 0.35 + impact * 0.035);
          if (impact > 1.5) this.onEvent('collision', { speed: impact });
        } else {
          p.speed *= 0.86;
        }
      }

      /* ---- passenger stops ---- */
      const s = STOPS[this.nextStop];
      const ddx = p.x - s.x, ddz = p.z - s.z;
      const cos = Math.cos(s.yaw), sin = Math.sin(s.yaw);
      const lx = ddx * cos - ddz * sin;
      const lz = ddx * sin + ddz * cos;
      const inZone = Math.abs(lz) < 7.4 && Math.abs(lx) < 3.0;
      const slow = Math.abs(p.speed) < 2.6;

      if (this.dwelling) {
        if (Math.abs(p.speed) > 4.2) {
          this.dwelling = false; this.dwell = 0;
          this.onEvent('stopCancel', {});
        } else {
          this.dwell += dt * (inZone ? 1 : 0.35);
          if (this.dwell >= 2.6) this.completeStop();
        }
      } else if (inZone && slow && this.stopCooldown <= 0) {
        this.dwelling = true;
        this.dwell = 0;
        this.onEvent('stopStart', { index: this.nextStop, stop: s });
      }

      /* ---- off-route hint ---- */
      const off = distanceToRoute(p.x, p.z) > 15.5;
      if (off) {
        this.offRouteTimer += dt;
        if (!this.offRoute && this.offRouteTimer > 1.4) {
          this.offRoute = true;
          this.onEvent('offroute', { on: true });
        }
      } else {
        this.offRouteTimer = 0;
        if (this.offRoute) {
          this.offRoute = false;
          this.onEvent('offroute', { on: false });
        }
      }
    }

    /* ---- visuals (always, even while paused so wheels/marker stay alive) ---- */
    this.placeBus();
    const built = this.built;
    const wheelR = bus.wheelR;
    const spin = (this.pose.speed / wheelR) * dt;
    for (const w of built.wheels) {
      if (w.front) w.pivot.rotation.y = this.pose.steer * 0.85;
      w.spin.rotation.x += spin;
    }

    const camFwd = new THREE.Vector3(Math.sin(this.pose.yaw), 0, Math.cos(this.pose.yaw));
    const busPos = new THREE.Vector3(this.pose.x, 0.5, this.pose.z);
    this.city.update(dt, this.camera.position, busPos);

    this.updateCamera(dt, camFwd);
  }

  completeStop() {
    const idx = this.nextStop;
    const s = STOPS[idx];
    const capacity = this.bus.capacity;
    const alight = Math.min(this.onboard, Math.round(this.onboard * (0.12 + Math.random() * 0.2)));
    let room = capacity - (this.onboard - alight);
    const wanted = Math.round(capacity * (0.14 + Math.random() * 0.18));
    const boarded = Math.max(0, Math.min(room, wanted));
    const income = boarded * this.bus.fare + 25;
    this.onboard = this.onboard - alight + boarded;
    this.totalBoard += boarded;
    this.earnings += income;
    this.stopsDone += 1;
    this.dwell = 0;
    this.dwelling = false;
    this.stopCooldown = 1.2;

    const completedInLap = ((this.stopsDone - 1) % STOPS.length) + 1;
    const lapDone = completedInLap === STOPS.length;
    const next = lapDone ? 0 : idx + 1;

    this.onEvent('stopDone', { index: idx, stop: s, boarded, alight, income, onboard: this.onboard, next });

    if (lapDone) {
      const snapshot = {
        lap: this.lap, earnings: this.earnings, totalBoard: this.totalBoard,
        onboard: this.onboard, time: this.lapTime, stopsDone: this.stopsDone,
      };
      this.lap += 1;
      this.lapTime = 0;
      this.nextStop = 0;
      this.city.setNextStop(0);
      this.onEvent('lapComplete', snapshot);
    } else {
      this.nextStop = next;
      this.city.setNextStop(next);
    }
  }

  /* ---------------- camera ---------------- */
  cameraRig() {
    const p = this.pose, bus = this.bus;
    const L = bus ? bus.length : 12, H = bus ? bus.height : 3;
    const mobile = this.camera.aspect < 0.85;
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw);
    let dist, height, ahead, lookY, fov;
    if (this.cameraMode === 0) {
      dist = L * 0.62 + 7.2; height = H * 0.72 + 3.1; ahead = 5.5; lookY = 1.9; fov = 57;
      if (mobile) { dist *= 1.2; height += 1.7; ahead = 4.2; fov = 64; }
    } else {
      dist = L * 0.45 + 12.5; height = 13.5 + H * 0.7; ahead = 6.5; lookY = 0.8; fov = 50;
      if (mobile) { dist *= 1.05; height += 3.2; fov = 58; }
    }
    const pos = new THREE.Vector3(p.x - fx * dist, height, p.z - fz * dist);
    const look = new THREE.Vector3(p.x + fx * ahead, lookY, p.z + fz * ahead);
    return { pos, look, fov };
  }

  snapCamera() {
    const rig = this.cameraRig();
    this.camera.position.copy(rig.pos);
    this.camPos.copy(rig.pos);
    this.camLook.copy(rig.look);
    this.camera.fov = rig.fov;
    this.camera.lookAt(this.camLook);
    this.camera.updateProjectionMatrix();
    this.cameraSnapped = true;
  }

  cycleCamera() {
    this.cameraMode = (this.cameraMode + 1) % 2;
    const rig = this.cameraRig();
    this.camera.fov = rig.fov;
    this.camera.updateProjectionMatrix();
    this.onEvent('camera', { mode: this.cameraMode });
  }

  updateCamera(dt, camFwd) {
    const rig = this.cameraRig();
    const cam = this.camera;
    if (Math.abs(cam.fov - rig.fov) > 0.01) {
      cam.fov += (rig.fov - cam.fov) * damp(4, dt);
      cam.updateProjectionMatrix();
    }
    this.camPos.lerp(rig.pos, damp(4.2, dt));
    this.camLook.lerp(rig.look, damp(6.5, dt));
    let sx = 0, sy = 0;
    if (this.shake > 0.001) {
      sx = (Math.random() - 0.5) * this.shake * 0.55;
      sy = (Math.random() - 0.5) * this.shake * 0.4;
    }
    cam.position.set(this.camPos.x + sx, Math.max(0.8, this.camPos.y + sy), this.camPos.z + sx * 0.5);
    cam.lookAt(this.camLook.x + sx * 0.4, this.camLook.y + sy * 0.4, this.camLook.z);
  }
}
