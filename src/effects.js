import * as THREE from 'three';

/* Explosion, smoke, sparks, shockwave, scorch decals and camera shake. */

const FIRE_COLORS = [0xfff0c2, 0xffd074, 0xff9a3a, 0xff6a1c, 0xe8480e];
const rnd = (a, b) => a + Math.random() * (b - a);

export class Effects {
  constructor(scene, T) {
    this.scene = scene;
    this.T = T;
    this.shake = 0;
    this.parts = [];      // active animated effect entries
    this.decals = [];
    this.flashes = [];
    this.sphereGeo = new THREE.IcosahedronGeometry(1, 1);
    this.sparkGeo = new THREE.BoxGeometry(1, 1, 1);
    this.ringGeo = new THREE.RingGeometry(0.72, 1.0, 40);
    this.decalGeo = new THREE.PlaneGeometry(1, 1);
    this.rockGeo = new THREE.BoxGeometry(1, 1, 1);

    // small pool of flash lights
    for (let i = 0; i < 3; i++) {
      const l = new THREE.PointLight(0xffa552, 0, 34, 2);
      l.visible = false; scene.add(l);
      this.flashes.push({ light: l, t: 0, life: 0, max: 0 });
    }
  }

  _addFire(x, y, z, scale) {
    const n = 9;
    for (let i = 0; i < n; i++) {
      const col = FIRE_COLORS[Math.min(FIRE_COLORS.length - 1, Math.floor(Math.random() * FIRE_COLORS.length))];
      const mat = new THREE.MeshBasicMaterial({
        color: col, transparent: true, opacity: 0.95, depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(this.sphereGeo, mat);
      const a = Math.random() * Math.PI * 2, r = rnd(0.2, 1.4) * scale;
      mesh.position.set(x + Math.cos(a) * r * 0.45, y + rnd(-0.2, 0.9) * scale, z + Math.sin(a) * r * 0.45);
      const s0 = rnd(0.5, 1.05) * scale;
      mesh.scale.setScalar(s0);
      this.scene.add(mesh);
      const life = rnd(0.34, 0.62);
      this.parts.push({
        mesh, mat, life, maxLife: life, kind: 'fire',
        vel: new THREE.Vector3(Math.cos(a) * rnd(0.6, 2.8) * scale, rnd(0.5, 2.6) * scale, Math.sin(a) * rnd(0.6, 2.8) * scale),
        s0, s1: s0 * rnd(1.9, 2.8), drag: 2.6
      });
    }
  }

  _addSmoke(x, y, z, scale) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.T.particle, color: i % 3 === 0 ? 0x5a5048 : 0x27231f,
        transparent: true, opacity: 0.0, depthWrite: false
      });
      const sp = new THREE.Sprite(mat);
      const a = Math.random() * Math.PI * 2, r = rnd(0.2, 1.6) * scale;
      sp.position.set(x + Math.cos(a) * r * 0.5, y + rnd(-0.3, 1.2) * scale, z + Math.sin(a) * r * 0.5);
      this.scene.add(sp);
      const life = rnd(1.3, 2.3);
      this.parts.push({
        mesh: sp, mat, life, maxLife: life, kind: 'smoke',
        vel: new THREE.Vector3(Math.cos(a) * rnd(0.3, 1.3) * scale, rnd(0.9, 2.1) * scale, Math.sin(a) * rnd(0.3, 1.3) * scale),
        s0: rnd(0.9, 1.5) * scale, s1: rnd(2.8, 4.4) * scale, drag: 1.2, peak: rnd(0.38, 0.58)
      });
    }
  }

  _addSparks(x, y, z, scale) {
    const n = 16;
    for (let i = 0; i < n; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 ? 0xffd27a : 0xff9a3a, transparent: true, opacity: 1, depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.set(x, y + rnd(-0.1, 0.3), z);
      const s = rnd(0.035, 0.075);
      mesh.scale.set(s, s, s * rnd(1.5, 3));
      this.scene.add(mesh);
      const a = Math.random() * Math.PI * 2, sp = rnd(4.5, 11) * scale;
      const life = rnd(0.45, 0.95);
      this.parts.push({
        mesh, mat, life, maxLife: life, kind: 'spark', gravity: 12,
        vel: new THREE.Vector3(Math.cos(a) * sp, rnd(2.5, 7.5), Math.sin(a) * sp), drag: 0.9
      });
    }
  }

  _addRocks(x, y, z, scale) {
    const mat = new THREE.MeshStandardMaterial({ color: 0x38332e, roughness: 0.95 });
    for (let i = 0; i < 7; i++) {
      const mesh = new THREE.Mesh(this.rockGeo, mat);
      const s = rnd(0.07, 0.17) * scale;
      mesh.scale.set(s, s * rnd(0.6, 1), s * rnd(0.7, 1.4));
      mesh.position.set(x + rnd(-0.3, 0.3), y + rnd(0, 0.4), z + rnd(-0.3, 0.3));
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      this.scene.add(mesh);
      const a = Math.random() * Math.PI * 2, sp = rnd(2.5, 6.5) * scale;
      const life = rnd(0.7, 1.1);
      this.parts.push({
        mesh, mat, life, maxLife: life, kind: 'rock', gravity: 16, sharedMat: true,
        vel: new THREE.Vector3(Math.cos(a) * sp, rnd(3.6, 7.5), Math.sin(a) * sp), drag: 0.4,
        rotVel: new THREE.Vector3(rnd(-9, 9), rnd(-9, 9), rnd(-9, 9))
      });
    }
  }

  _addShock(x, y, z, scale, groundY) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe2b8, transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const ring = new THREE.Mesh(this.ringGeo, mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, groundY + 0.03, z);
    ring.scale.setScalar(0.4 * scale);
    this.scene.add(ring);
    const life = 0.42;
    this.parts.push({ mesh: ring, mat, life, maxLife: life, kind: 'shock', s0: 0.4 * scale, s1: 8.5 * scale, vel: new THREE.Vector3() });
  }

  addDecal(x, groundY, z, scale = 1) {
    const mat = new THREE.MeshBasicMaterial({
      map: this.T.scorch, transparent: true, opacity: 0.86, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4
    });
    const m = new THREE.Mesh(this.decalGeo, mat);
    m.rotation.x = -Math.PI / 2; m.rotation.z = Math.random() * Math.PI * 2;
    const s = 5.4 * scale * rnd(0.9, 1.1);
    m.scale.set(s, s, 1);
    m.position.set(x, groundY + 0.02, z);
    m.renderOrder = 1;
    this.scene.add(m);
    this.decals.push(m);
    while (this.decals.length > 14) {
      const old = this.decals.shift();
      this.scene.remove(old); old.material.dispose();
    }
  }

  explosion(x, y, z, { scale = 1, groundY = 0, decal = true } = {}) {
    this._addFire(x, y, z, scale);
    this._addSmoke(x, y, z, scale);
    this._addSparks(x, y, z, scale);
    this._addRocks(x, y, z, scale);
    this._addShock(x, y, z, scale, groundY);
    if (decal) this.addDecal(x, groundY, z, scale);

    // flash light
    const f = this.flashes.find(f => f.t >= f.life) || this.flashes[0];
    f.t = 0; f.life = 0.5; f.max = 380 * scale;
    f.light.position.set(x, y + 1.1, z); f.light.intensity = f.max; f.light.visible = true;
    this.shake = Math.min(1.2, Math.max(this.shake, 0.72 * scale));
  }

  update(dt) {
    this.shake = Math.max(0, this.shake - dt * 1.65);
    if (this.shake < 0.002) this.shake = 0;

    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        if (!p.sharedMat) p.mat.dispose();
        this.parts.splice(i, 1);
        continue;
      }
      const k = 1 - p.life / p.maxLife; // 0 → 1
      const v = p.vel;
      if (p.gravity) v.y -= p.gravity * dt;
      if (p.drag) { const d = Math.max(0, 1 - p.drag * dt); v.x *= d; v.z *= d; if (!p.gravity) v.y *= d; }
      p.mesh.position.x += v.x * dt; p.mesh.position.y += v.y * dt; p.mesh.position.z += v.z * dt;
      if (p.rotVel) {
        p.mesh.rotation.x += p.rotVel.x * dt; p.mesh.rotation.y += p.rotVel.y * dt; p.mesh.rotation.z += p.rotVel.z * dt;
      }
      switch (p.kind) {
        case 'fire': {
          const s = p.s0 + (p.s1 - p.s0) * Math.sqrt(k);
          p.mesh.scale.setScalar(s);
          p.mat.opacity = 0.95 * Math.pow(1 - k, 1.4);
          p.mat.color.offsetHSL(0, 0, 0); // keep colour
          break;
        }
        case 'smoke': {
          const s = p.s0 + (p.s1 - p.s0) * Math.pow(k, 0.65);
          p.mesh.scale.set(s, s, 1);
          const op = p.peak * Math.min(1, k * 8) * Math.pow(1 - k, 1.15);
          p.mat.opacity = op;
          p.mesh.position.y += dt * 0.35;
          break;
        }
        case 'shock': {
          const s = p.s0 + (p.s1 - p.s0) * Math.pow(k, 0.55);
          p.mesh.scale.setScalar(s);
          p.mat.opacity = 0.75 * Math.pow(1 - k, 1.6);
          break;
        }
        case 'spark': {
          p.mesh.scale.y *= 0.97;
          p.mat.opacity = 1 - k * k;
          break;
        }
        case 'rock': {
          if (p.mesh.position.y < 0.06) { p.mesh.position.y = 0.06; v.set(0, 0, 0); p.rotVel = null; }
          break;
        }
        default: break;
      }
    }

    for (const f of this.flashes) {
      if (f.t >= f.life) { if (f.light.visible) { f.light.visible = false; f.light.intensity = 0; } continue; }
      f.t += dt;
      const k = Math.min(1, f.t / f.life);
      f.light.intensity = f.max * Math.pow(1 - k, 2.2);
    }
  }

  reset() {
    for (const p of this.parts) { this.scene.remove(p.mesh); if (!p.sharedMat) p.mat.dispose(); }
    this.parts.length = 0;
    for (const d of this.decals) { this.scene.remove(d); d.material.dispose(); }
    this.decals.length = 0;
    for (const f of this.flashes) { f.t = f.life; f.light.visible = false; f.light.intensity = 0; }
    this.shake = 0;
  }
}
