// AURA DRIVE — vehicle dynamics.
// Dynamic bicycle model with Pacejka-style tyre curves, load transfer,
// friction-circle traction limits, AWD torque distribution, automatic gearbox
// and a low-speed kinematic blend for confident parking.

const G = 9.81;
const RHO = 1.225;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

function torqueAt(curve, rpm) {
  if (rpm <= curve[0][0]) return curve[0][1];
  for (let i = 1; i < curve.length; i++) {
    if (rpm <= curve[i][0]) {
      const [r0, t0] = curve[i - 1], [r1, t1] = curve[i];
      return t0 + (t1 - t0) * ((rpm - r0) / (r1 - r0));
    }
  }
  return curve[curve.length - 1][1];
}

/** Normalised lateral tyre force (0..1) for a slip angle in radians. */
function pacejka(alpha) {
  const B = 8.6, C = 1.38, E = 0.92;
  const bx = B * alpha;
  return Math.sin(C * Math.atan(bx - E * (bx - Math.atan(bx))));
}

export class VehiclePhysics {
  constructor(def) {
    this.def = def;
    this.p = def.physics;
    this.L = def.dims.wheelbase;
    this.a = this.L * (1 - this.p.cgFront);
    this.b = this.L * this.p.cgFront;
    this.Iz = this.p.mass * (this.L * 0.55) ** 2 * this.p.izFactor * 0.55;
    this.r = this.p.wheelRadius;
    this.reset(0, 0, 0);
  }

  reset(x = 0, z = 0, yaw = 0) {
    this.x = x; this.z = z; this.yaw = yaw;
    this.u = 0; this.v = 0; this.omega = 0;      // body-frame velocities + yaw rate
    this.steer = 0;
    this.throttle = 0; this.brake = 0; this.handbrake = 0;
    this.gearMode = 1;                            // 1 drive, -1 reverse
    this.gear = 1;
    this.rpm = this.p.idleRpm;
    this.shiftTimer = 0;
    this.shiftFlash = 0;
    this.reverseTimer = 0;
    this.driveTimer = 0;
    this.axSmooth = 0; this.aySmooth = 0;
    this.wheelSpin = 0;
    this.rearSlip = 0;
    this.frontSlip = 0;
    this.lockRear = 0;
    this.offRoad = 0;
    this.speedLimitCut = 0;
    this.braking = 0;
    this.throttleRaw = 0; this.brakeRaw = 0; this.steerRaw = 0; this.handbrakeRaw = 0;
    this.bounce = 0;
    this.bounceVel = 0;
    this.elapsed = 0;
  }

  get speed() { return Math.hypot(this.u, this.v); }
  get speedKmh() { return this.speed * 3.6; }
  get signedSpeedKmh() { return this.u * 3.6; }
  get gearLabel() { return this.gearMode < 0 ? 'R' : String(this.gear); }
  get gearCount() { return this.p.gears.length; }

  ratio() {
    if (this.gearMode < 0) return -3.6;
    return this.p.gears[clamp(this.gear - 1, 0, this.p.gears.length - 1)];
  }

  /** input: { throttle, brake, steer (-1..1, positive = LEFT), handbrake } */
  update(dt, input, env = {}) {
    dt = Math.min(dt, 0.05);
    const steps = Math.max(1, Math.ceil(dt / 0.008333));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) this._substep(h, input, env);
    this.elapsed += dt;
    // visual suspension bounce from off-road / kerb impacts
    const k = 95, c = 13;
    this.bounceVel += (-k * this.bounce - c * this.bounceVel + (env.rumble || 0)) * dt;
    this.bounce += this.bounceVel * dt;
  }

  _substep(dt, input, env) {
    const p = this.p;
    const m = p.mass, r = this.r;

    // ---------------------------------------------------------------
    // Driver inputs with pedal / steering rate smoothing
    // ---------------------------------------------------------------
    const tThrottle = clamp(input.throttle || 0, 0, 1);
    const tBrake = clamp(input.brake || 0, 0, 1);
    const tHand = input.handbrake ? 1 : 0;
    const tSteer = clamp(input.steer || 0, -1, 1);
    this.throttleRaw = tThrottle; this.brakeRaw = tBrake;
    this.steerRaw = tSteer; this.handbrakeRaw = tHand;
    this.throttle += clamp(tThrottle - this.throttle, -7 * dt, 4.5 * dt);
    this.brake += clamp(tBrake - this.brake, -9 * dt, 6.5 * dt);
    this.handbrake += clamp(tHand - this.handbrake, -10 * dt, 12 * dt);

    const speed = Math.abs(this.u);
    // steering angle limit falls with speed for stability (keeps lateral g sane)
    const maxSteerNow = p.maxSteer / (1 + (speed / 6.2) ** 2);
    const steerTarget = tSteer * maxSteerNow;
    const centering = Math.sign(tSteer) !== Math.sign(this.steer) || tSteer === 0;
    const steerRate = p.steerSpeed * (centering ? 1.45 : 1.0) * (0.55 + 0.45 / (1 + speed * 0.02));
    this.steer += clamp(steerTarget - this.steer, -steerRate * dt, steerRate * dt);

    // ---------------------------------------------------------------
    // Drive / reverse mode logic
    // ---------------------------------------------------------------
    if (this.gearMode > 0) {
      if (tBrake > 0.08 && this.u < 0.55 && tThrottle < 0.08) {
        this.reverseTimer += dt;
        if (this.reverseTimer > 0.22) {
          this.gearMode = -1; this.gear = 1; this.reverseTimer = 0; this.shiftTimer = 0.12;
        }
      } else this.reverseTimer = 0;
    } else {
      if (tThrottle > 0.08 && this.u > -0.55) {
        this.driveTimer += dt;
        if (this.driveTimer > 0.12) {
          this.gearMode = 1; this.gear = 1; this.driveTimer = 0; this.shiftTimer = 0.12;
        }
      } else this.driveTimer = 0;
    }
    const reversing = this.gearMode < 0;
    const throttle = this.throttle;
    const brake = this.brake;
    const driveIn = reversing ? brake : throttle;   // reverse uses the brake pedal as throttle
    const brakeIn = reversing ? throttle : brake;
    this.braking = brakeIn;

    // ---------------------------------------------------------------
    // Gearbox
    // ---------------------------------------------------------------
    const ratio = this.ratio();
    const wheelRpm = Math.abs(this.u) / r * Math.abs(ratio) * p.finalDrive * 60 / (2 * Math.PI);
    let rpm = Math.max(wheelRpm, p.idleRpm);
    // clutch slip on launch in first gear
    if (this.gear === 1 && Math.abs(this.u) < 7) {
      const slip = 1 - smooth(0.5, 7, Math.abs(this.u));
      rpm = Math.max(rpm, p.idleRpm + (600 + driveIn * 2400) * slip * (this.shiftTimer > 0 ? 0.4 : 1));
    }
    if (this.shiftTimer > 0) {
      this.shiftTimer -= dt;
      this.shiftFlash = Math.max(0, this.shiftFlash - dt);
      rpm = lerp(rpm, Math.max(wheelRpm, p.idleRpm + driveIn * 1200), 0.5);
    }
    this.rpm = lerp(this.rpm, clamp(rpm, p.idleRpm, p.redline + 150), 1 - Math.exp(-dt * 18));

    // automatic shifts
    if (this.shiftTimer <= 0 && !reversing) {
      if (this.rpm > p.shiftUp && driveIn > 0.25 && this.gear < p.gears.length) {
        this.gear++; this.shiftTimer = p.shiftTime * 0.45; this.shiftFlash = p.shiftTime;
      } else if (this.rpm > p.shiftUp * 1.04 && driveIn > 0.25 && this.gear === p.gears.length) {
        // rev limiter
      } else if (this.rpm < p.shiftDown && this.gear > 1) {
        this.gear--; this.shiftTimer = p.shiftTime * 0.35; this.shiftFlash = p.shiftTime;
      }
    }

    // ---------------------------------------------------------------
    // Engine force
    // ---------------------------------------------------------------
    let engineTorque = 0;
    const limiter = Math.abs(this.u) > p.topSpeed / 3.6 ? 0 : 1;
    this.speedLimitCut = lerp(this.speedLimitCut, limiter, 0.2);
    if (this.shiftTimer <= 0 && driveIn > 0.001) {
      engineTorque = torqueAt(p.torque, this.rpm) * driveIn * (0.86 + 0.14 * driveIn);
      if (this.rpm > p.redline) engineTorque *= clamp(1 - (this.rpm - p.redline) / 120, 0, 1);
      // rev limiter bounce
      if (this.rpm > p.redline - 80 && this.gear === p.gears.length) engineTorque *= 0.25;
      if (speed < 0.8) engineTorque *= 0.8 + 0.2 * driveIn; // gentle launch
    }
    const direction = reversing ? -1 : 1;
    const driveForce = engineTorque * Math.abs(ratio) * p.finalDrive * p.efficiency / r * direction * (reversing ? 0.78 : 1) * this.speedLimitCut;

    // ---------------------------------------------------------------
    // Surface, axle loads, weight transfer
    // ---------------------------------------------------------------
    const surf = env.surface || { grip: 1, roll: 0, name: 'asphalt' };
    const muF = p.gripF * surf.grip, muR = p.gripR * surf.grip;
    this.offRoad = lerp(this.offRoad, surf.offRoad ?? 0, 1 - Math.exp(-dt * 6));

    const axPrev = this.axSmooth;
    let Fzf = m * G * this.b / this.L - m * axPrev * p.cgHeight / this.L;
    Fzf = clamp(Fzf, 0.16 * m * G, 0.84 * m * G);
    const Fzr = m * G - Fzf;

    const capF = muF * Fzf, capR = muR * Fzr;

    // ---------------------------------------------------------------
    // Longitudinal forces: drive + brakes, capped per axle
    // ---------------------------------------------------------------
    const shareF = p.driveSplitFront;
    const driveF = clamp(driveForce * shareF, -capF, capF);
    const driveR = clamp(driveForce * (1 - shareF), -capR, capR);

    // brakes oppose motion
    const moving = Math.abs(this.u) > 0.06 ? Math.sign(this.u) : 0;
    const brakeReq = brakeIn * p.brakeForce * (1 - 0.25 * this.offRoad);
    const brkF = Math.min(capF, brakeReq * p.brakeSplitFront);
    const brkR = Math.min(capR, brakeReq * (1 - p.brakeSplitFront));
    const hb = Math.min(capR, this.handbrake * p.handbrakeForce);
    let longF = 0, longR = 0;
    let wouldStop = false;
    if (moving !== 0) {
      // Force along the current direction of travel, positive = speeding up.
      let alongF = clamp(driveF * moving - brkF, -capF, capF);
      let alongR = clamp(driveR * moving - brkR - hb, -capR, capR);
      let along = alongF + alongR;
      if (brakeReq > 50 || hb > 50) {
        // Resist more strongly than drive can push.
        if (along > 0) { alongF = Math.min(alongF, 0); alongR = Math.min(alongR, 0); along = alongF + alongR; }
        const dv = along / m * dt;
        if (Math.abs(this.u) <= Math.abs(dv) + 0.04) { alongF = 0; alongR = 0; along = 0; wouldStop = true; }
      }
      longF = alongF * moving; longR = alongR * moving;
    } else if (brakeReq < 50 && hb < 50) {
      longF = driveF; longR = driveR;
    }

    // wheelspin flag (for smoke / audio)
    const overF = Math.abs(driveF) > capF * 0.98 && driveIn > 0.6;
    const overR = Math.abs(driveR) > capR * 0.98 && driveIn > 0.6;
    this.wheelSpin = lerp(this.wheelSpin, (overF || overR) ? 1 : 0, 1 - Math.exp(-dt * 12));

    // drag, rolling resistance and gravity along slope
    const drag = 0.5 * RHO * p.dragCd * p.frontalArea * this.u * Math.abs(this.u);
    const rollCoef = p.rollRes + (surf.roll || 0);
    const roll = rollCoef * m * G * Math.tanh(this.u / 0.6);
    const slope = -(env.slope || 0) * m * G;
    let F_long = longF + longR - drag - roll + slope;

    // ---------------------------------------------------------------
    // Lateral tyre forces (friction circle remaining after longitudinal)
    // ---------------------------------------------------------------
    const uRef = Math.max(Math.abs(this.u), 1.6);
    const steerSign = this.u >= 0 ? 1 : -1;
    const delta = this.steer;
    // front wheel lateral velocity in wheel frame
    const vfw = this.u * Math.sin(delta) + (this.v - this.omega * this.a) * Math.cos(delta);
    const alphaF = Math.atan2(vfw, uRef);
    const alphaR = Math.atan2(this.v + this.omega * this.b, uRef);
    // remaining lateral grip (friction ellipse)
    let remainF = Math.sqrt(Math.max(0, capF * capF - Math.min(capF * capF, longF * longF)));
    let remainR = Math.sqrt(Math.max(0, capR * capR - Math.min(capR * capR, longR * longR)));
    if (this.handbrake > 0.15) {
      const lock = this.handbrake;
      remainR *= lerp(1, 0.38, lock);
      // locked rear also gets extra drag while moving
      F_long -= moving * lock * m * G * 0.25;
    }
    // launch / power-oversteer courtesy of rear-biased AWD under throttle
    if (overR) remainR *= 0.82;

    const FyfRaw = -remainF * pacejka(alphaF);
    const FyrRaw = -remainR * pacejka(alphaR);
    const Fyf = FyfRaw * Math.cos(delta);
    const Fyr = FyrRaw;

    this.frontSlip = Math.abs(alphaF);
    this.rearSlip = Math.abs(alphaR);
    // lateral sliding speed of the rear axle for smoke effects
    this.lockRear = lerp(this.lockRear, this.handbrake > 0.15 ? 1 : 0, 1 - Math.exp(-dt * 10));

    const F_lat = Fyf + Fyr;
    const Mz = -this.a * Fyf + this.b * Fyr;

    // ---------------------------------------------------------------
    // Integrate body-frame equations
    // ---------------------------------------------------------------
    let u_dot = F_long / m - this.omega * this.v;
    let v_dot = F_lat / m + this.omega * this.u;
    let om_dot = Mz / this.Iz;

    // low-speed kinematic blend (stable, responsive parking manoeuvres)
    const lowBlend = 1 - smooth(1.2, 5.0, Math.abs(this.u));
    if (lowBlend > 0.001) {
      const omegaKin = (this.u * Math.tan(delta)) / this.L;
      const vKin = -omegaKin * this.b;
      const k = 1 - Math.exp(-dt * 9);
      this.omega = lerp(this.omega, omegaKin, lowBlend * k);
      this.v = lerp(this.v, vKin, lowBlend * k * 0.85);
      // damp artificial lateral forces at a standstill
      v_dot *= (1 - lowBlend * 0.65);
      om_dot *= (1 - lowBlend * 0.8);
    }

    this.u += u_dot * dt;
    this.v += v_dot * dt;
    this.omega += om_dot * dt;
    if (wouldStop) { this.u = 0; this.v *= 0.8; this.omega *= 0.75; }
    // yaw damping at very low speeds
    if (Math.abs(this.u) < 0.35) this.omega *= (1 - 5.0 * dt);

    // full stop when braking at walking pace
    if (Math.abs(this.u) < 0.6 && brakeReq > 200 && driveIn < 0.05) {
      this.u = lerp(this.u, 0, 1 - Math.exp(-dt * 14));
      this.omega *= 0.85;
    }
    if (Math.abs(this.u) < 0.04 && driveIn < 0.02) {
      this.u = 0; this.v *= 0.8; this.omega *= 0.8;
    }
    // hard clamp against numerical explosions
    this.u = clamp(this.u, -13, 92);
    this.v = clamp(this.v, -35, 35);
    this.omega = clamp(this.omega, -2.6, 2.6);

    // ---------------------------------------------------------------
    // Integrate pose in world space
    // ---------------------------------------------------------------
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const fx = -sy, fz = -cy;      // forward
    const rx = cy, rz = -sy;       // right
    this.x += (this.u * fx + this.v * rx) * dt;
    this.z += (this.u * fz + this.v * rz) * dt;
    this.yaw += this.omega * dt;

    // smoothed accelerations for weight transfer / body roll
    const axNow = (longF + longR - drag - roll) / m;
    this.axSmooth = lerp(this.axSmooth, axNow, 1 - Math.exp(-dt * 10));
    this.aySmooth = lerp(this.aySmooth, F_lat / m, 1 - Math.exp(-dt * 8));
  }

  /** Collision response: n = outward normal (away from obstacle), penetration in metres. */
  resolveCollision(nx, nz, penetration, restitution = 0.25) {
    if (penetration <= 0) return 0;
    this.x += nx * penetration;
    this.z += nz * penetration;
    const vx = this.u * (-Math.sin(this.yaw)) + this.v * Math.cos(this.yaw);
    const vz = this.u * (-Math.cos(this.yaw)) + this.v * (-Math.sin(this.yaw));
    const vn = vx * nx + vz * nz;
    if (vn < 0) {
      const j = -(1 + restitution) * vn;
      const nvx = vx + nx * j, nvz = vz + nz * j;
      const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
      // damp tangential speed a bit (scraping)
      const tx = -nz, tz = nx;
      const vt = nvx * tx + nvz * tz;
      const fvx = nvx - tx * vt * 0.05, fvz = nvz - tz * vt * 0.05;
      this.u = fvx * -sy + fvz * -cy;
      this.v = fvx * cy + fvz * -sy;
      this.omega *= 0.55;
      return -vn; // impact speed
    }
    return 0;
  }
}

export { torqueAt };
