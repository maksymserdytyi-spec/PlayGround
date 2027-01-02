// AURA DRIVE — closed-loop road generator.
// Builds a smooth closed circuit from a polar harmonic outline, samples it
// densely and provides fast nearest-point queries used by physics, AI-free
// barrier collisions, scenery scatter and lap timing.
import * as THREE from 'three';

const TAU = Math.PI * 2;

function makeLoopPoints({ R, harmonics, scaleX = 1, scaleZ = 1 }, n = 18) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const th = (i / n) * TAU;
    let r = R;
    for (const [amp, k, ph] of harmonics) r += R * amp * Math.sin(k * th + ph);
    pts.push(new THREE.Vector3(Math.cos(th) * r * scaleX, 0, Math.sin(th) * r * scaleZ));
  }
  return pts;
}

export class Track {
  constructor(cfg) {
    this.cfg = cfg;
    this.id = cfg.id;
    this.roadHalf = cfg.roadHalf;
    this.shoulderWidth = cfg.shoulder;
    this.barrier = cfg.roadHalf + cfg.shoulder + 0.12;

    const curve = new THREE.CatmullRomCurve3(makeLoopPoints(cfg), true, 'centripetal', 0.5);
    const approxLen = curve.getLength();
    const N = Math.round(approxLen / 1.35);
    const pts = curve.getSpacedPoints(N);
    this.curve = curve;
    this.N = N;

    this.samples = new Array(N);
    this.length = 0;
    for (let i = 0; i < N; i++) {
      const p = pts[i];
      const prev = pts[(i - 1 + N) % N];
      const next = pts[(i + 1) % N];
      let tx = next.x - prev.x, tz = next.z - prev.z;
      const len = Math.hypot(tx, tz) || 1;
      tx /= len; tz /= len;
      const s = {
        x: p.x, z: p.z, y: 0,
        tx, tz,
        rx: -tz, rz: tx,            // right-hand normal
        yaw: Math.atan2(-tx, -tz),  // heading for objects facing along the track
        d: this.length,
        i,
      };
      this.samples[i] = s;
      const q = pts[(i + 1) % N];
      this.length += Math.hypot(q.x - p.x, q.z - p.z);
    }

    // Spatial hash for nearest queries
    this.cell = 16;
    this.grid = new Map();
    for (let i = 0; i < N; i++) {
      const s = this.samples[i];
      const key = this._key(Math.floor(s.x / this.cell), Math.floor(s.z / this.cell));
      let arr = this.grid.get(key);
      if (!arr) { arr = []; this.grid.set(key, arr); }
      arr.push(i);
    }

    // Surfaces
    this.roadSurface = cfg.roadSurface;
    this.shoulderSurface = cfg.shoulderSurface;
  }

  _key(cx, cz) { return cx * 73856093 + cz * 19349663; }

  sample(i) {
    const n = this.N;
    return this.samples[((i % n) + n) % n];
  }

  /** Nearest point on the centreline. Returns signed lateral offset (+ = right). */
  nearest(x, z) {
    const c = this.cell;
    const cx = Math.floor(x / c), cz = Math.floor(z / c);
    let best = -1, bestD = Infinity;
    for (let ring = 1; ring <= 4 && best < 0; ring++) {
      for (let ox = -ring; ox <= ring; ox++) {
        for (let oz = -ring; oz <= ring; oz++) {
          if (ring > 1 && Math.abs(ox) !== ring && Math.abs(oz) !== ring) continue;
          const arr = this.grid.get(this._key(cx + ox, cz + oz));
          if (!arr) continue;
          for (let k = 0; k < arr.length; k++) {
            const s = this.samples[arr[k]];
            const dx = x - s.x, dz = z - s.z;
            const d = dx * dx + dz * dz;
            if (d < bestD) { bestD = d; best = arr[k]; }
          }
        }
      }
      // once we have a candidate the next ring cannot beat it in practice,
      // but check a 3x3 around the cell set for accuracy on curves
      if (best >= 0) break;
    }
    if (best < 0) {
      for (let i = 0; i < this.N; i++) {
        const s = this.samples[i];
        const dx = x - s.x, dz = z - s.z;
        const d = dx * dx + dz * dz;
        if (d < bestD) { bestD = d; best = i; }
      }
    }
    const s = this.samples[best];
    const dx = x - s.x, dz = z - s.z;
    const lat = dx * s.rx + dz * s.rz;
    return { i: best, s, lat, dist: Math.sqrt(bestD) };
  }

  surfaceAt(x, z) {
    const n = this.nearest(x, z);
    const a = Math.abs(n.lat);
    if (a <= this.roadHalf) return this.roadSurface;
    if (a <= this.barrier + 0.02) return this.shoulderSurface;
    return this.shoulderSurface;
  }

  /** Keep the car inside the barriers. Returns impact info or null. */
  clampToBarrier(phys) {
    const n = this.nearest(phys.x, phys.z);
    const s = n.lat;
    const lim = this.barrier;
    if (s > lim) {
      const impact = phys.resolveCollision(-n.s.rx, -n.s.rz, s - lim, 0.16);
      return { impact, lat: s, side: 1, i: n.i };
    }
    if (s < -lim) {
      const impact = phys.resolveCollision(n.s.rx, n.s.rz, -s - lim, 0.16);
      return { impact, lat: s, side: -1, i: n.i };
    }
    return null;
  }

  startPose(i = 0) {
    const s = this.sample(i);
    return { x: s.x, z: s.z, yaw: s.yaw };
  }
}

/* ------------------------------------------------------------------ */
/*  Road / barrier mesh builders                                       */
/* ------------------------------------------------------------------ */

export function buildRoadMeshes(track, textures, theme) {
  const group = new THREE.Group();
  group.name = 'road';
  const { samples, N, roadHalf, shoulderWidth, barrier } = track;

  // --- asphalt ribbon ---
  {
    const pos = new Float32Array((N + 1) * 2 * 3);
    const uv = new Float32Array((N + 1) * 2 * 2);
    const idx = [];
    const tile = 22;
    for (let i = 0; i <= N; i++) {
      const s = samples[i % N];
      const d = i === N ? track.length : s.d;
      const lx = s.x - s.rx * roadHalf, lz = s.z - s.rz * roadHalf;
      const rx = s.x + s.rx * roadHalf, rz = s.z + s.rz * roadHalf;
      const o = i * 6;
      pos[o] = lx; pos[o + 1] = 0.03; pos[o + 2] = lz;
      pos[o + 3] = rx; pos[o + 4] = 0.03; pos[o + 5] = rz;
      const u = i * 4;
      uv[u] = 0; uv[u + 1] = d / tile;
      uv[u + 2] = 1; uv[u + 3] = d / tile;
      if (i < N) {
        const a = i * 2, b = a + 1, c = a + 2, e = a + 3;
        idx.push(a, c, b, b, c, e);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    // make sure normals face up
    const nrm = geo.attributes.normal;
    for (let i = 0; i < nrm.count; i++) { nrm.setXYZ(i, 0, 1, 0); }
    const roadTex = textures.road;
    const mat = new THREE.MeshStandardMaterial({
      map: roadTex,
      color: theme === 'neon' ? 0xd2d8e6 : theme === 'desert' ? 0xfff6ec : 0xf2f4f8,
      roughness: theme === 'neon' ? 0.5 : theme === 'desert' ? 0.84 : 0.7,
      metalness: 0.0,
      // The procedural sky cube is bright; keep IBL low so the asphalt map and
      // lane markings are not washed out by specular haze.
      envMapIntensity: theme === 'neon' ? 0.35 : 1.0,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.renderOrder = 1;
    // The closed loop's bounding sphere does not reliably contain the camera
    // position at every point of the circuit, so never frustum-cull the ribbon.
    mesh.frustumCulled = false;
    group.add(mesh);
  }

  // --- shoulders ---
  const shoulderMat = new THREE.MeshStandardMaterial({
    map: textures.ground,
    color: theme === 'alpine' ? 0x9fae86 : theme === 'neon' ? 0x7f8798 : 0xc98e68,
    roughness: 0.95,
    metalness: 0.02,
  });
  for (const side of [-1, 1]) {
    const inner = roadHalf * side;
    const outer = (roadHalf + shoulderWidth + 0.35) * side;
    const pos = new Float32Array((N + 1) * 2 * 3);
    const uv = new Float32Array((N + 1) * 2 * 2);
    const idx = [];
    for (let i = 0; i <= N; i++) {
      const s = samples[i % N];
      const d = i === N ? track.length : s.d;
      const ax = s.x + s.rx * inner, az = s.z + s.rz * inner;
      const bx = s.x + s.rx * outer, bz = s.z + s.rz * outer;
      const o = i * 6;
      pos[o] = ax; pos[o + 1] = 0.022; pos[o + 2] = az;
      pos[o + 3] = bx; pos[o + 4] = 0.012; pos[o + 5] = bz;
      const u = i * 4;
      uv[u] = 0; uv[u + 1] = d / 7;
      uv[u + 2] = 1; uv[u + 3] = d / 7;
      if (i < N) {
        const a = i * 2, b = a + 1, c = a + 2, e = a + 3;
        if (side > 0) idx.push(a, c, b, b, c, e);
        else idx.push(a, b, c, b, e, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal;
    for (let i = 0; i < nrm.count; i++) nrm.setXYZ(i, 0, 1, 0);
    const mesh = new THREE.Mesh(geo, shoulderMat);
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
  }

  // --- barriers ---
  const barrierCfg = {
    alpine: { y0: 0.14, y1: 0.72, mat: { color: 0xb7c0cb, metalness: 0.82, roughness: 0.36 }, postColor: 0x4c545e },
    neon: { y0: 0.0, y1: 0.92, mat: { color: 0x232838, metalness: 0.35, roughness: 0.5 }, postColor: 0x12151f },
    desert: { y0: 0.26, y1: 0.78, mat: { color: 0x6a4832, metalness: 0.05, roughness: 0.92 }, postColor: 0x3d2a1e },
  }[theme];

  const bMat = new THREE.MeshStandardMaterial({ ...barrierCfg.mat, side: THREE.DoubleSide });
  for (const side of [-1, 1]) {
    const lat = barrier * side;
    const pos = new Float32Array((N + 1) * 2 * 3);
    const uv = new Float32Array((N + 1) * 2 * 2);
    const idx = [];
    for (let i = 0; i <= N; i++) {
      const s = samples[i % N];
      const d = i === N ? track.length : s.d;
      const x = s.x + s.rx * lat, z = s.z + s.rz * lat;
      const o = i * 6;
      pos[o] = x; pos[o + 1] = barrierCfg.y0; pos[o + 2] = z;
      pos[o + 3] = x; pos[o + 4] = barrierCfg.y1; pos[o + 5] = z;
      const u = i * 4;
      uv[u] = d / 4; uv[u + 1] = 0;
      uv[u + 2] = d / 4; uv[u + 3] = 1;
      if (i < N) {
        const a = i * 2, b = a + 1, c = a + 2, e = a + 3;
        idx.push(a, b, c, b, e, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, bMat);
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);

    if (theme === 'neon') {
      // glowing top strip (thin ribbon sitting on the barrier cap)
      const sPos = new Float32Array((N + 1) * 2 * 3);
      const sIdx = [];
      const yA = 0.94, yB = 1.03;
      for (let i = 0; i <= N; i++) {
        const sm = samples[i % N];
        const x = sm.x + sm.rx * lat, z = sm.z + sm.rz * lat;
        const o = i * 6;
        sPos[o] = x; sPos[o + 1] = yA; sPos[o + 2] = z;
        sPos[o + 3] = x; sPos[o + 4] = yB; sPos[o + 5] = z;
        if (i < N) {
          const a = i * 2, b = a + 1, c = a + 2, e = a + 3;
          sIdx.push(a, b, c, b, e, c);
        }
      }
      const stripGeo = new THREE.BufferGeometry();
      stripGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
      stripGeo.setIndex(sIdx);
      stripGeo.computeVertexNormals();
      const stripMat = new THREE.MeshBasicMaterial({
        color: side > 0 ? 0x52e5ff : 0xff4fc3, toneMapped: false, side: THREE.DoubleSide,
      });
      group.add(new THREE.Mesh(stripGeo, stripMat));
    }
    if (theme === 'alpine') {
      // second lower rail
      const low = new THREE.Mesh(geo.clone(), bMat);
      low.position.y = -0.3;
      group.add(low);
    }
  }

  // --- barrier posts (instanced) ---
  {
    const step = theme === 'neon' ? 6 : 4;
    const nPosts = Math.floor(N / step) * 2;
    const h = theme === 'neon' ? 1.02 : 0.9;
    const pg = new THREE.BoxGeometry(theme === 'neon' ? 0.24 : 0.12, h, theme === 'neon' ? 0.24 : 0.12);
    const pm = new THREE.MeshStandardMaterial({ color: barrierCfg.postColor, roughness: 0.6, metalness: 0.5 });
    const posts = new THREE.InstancedMesh(pg, pm, nPosts);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const sc = new THREE.Vector3(1, 1, 1);
    const v = new THREE.Vector3();
    let k = 0;
    for (let i = 0; i < N; i += step) {
      const s = samples[i];
      for (const side of [-1, 1]) {
        const lat = barrier * side;
        v.set(s.x + s.rx * lat, h / 2, s.z + s.rz * lat);
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.yaw);
        m.compose(v, q, sc);
        posts.setMatrixAt(k++, m);
      }
    }
    posts.count = k;
    posts.instanceMatrix.needsUpdate = true;
    posts.castShadow = theme !== 'neon';
    group.add(posts);
  }

  // --- reflectors / marker lights ---
  if (theme !== 'neon') {
    const step = 10;
    const n = Math.floor(N / step) * 2;
    const g = new THREE.BoxGeometry(0.07, 0.14, 0.07);
    const mat = new THREE.MeshBasicMaterial({ color: theme === 'desert' ? 0xffb04a : 0xff3b30, toneMapped: false });
    const inst = new THREE.InstancedMesh(g, mat, n);
    const m = new THREE.Matrix4();
    let k = 0;
    for (let i = 0; i < N; i += step) {
      const s = samples[i];
      for (const side of [-1, 1]) {
        const lat = barrier * side;
        m.makeTranslation(s.x + s.rx * lat, 0.98, s.z + s.rz * lat);
        inst.setMatrixAt(k++, m);
      }
    }
    inst.count = k;
    inst.instanceMatrix.needsUpdate = true;
    group.add(inst);
  }

  return group;
}

/** Start / finish gantry + checkered line. */
export function buildStartGate(track, theme, accentHex, textures) {
  const g = new THREE.Group();
  const s = track.sample(0);
  const half = track.roadHalf;
  const postMat = new THREE.MeshStandardMaterial({ color: 0x1a1d26, metalness: 0.6, roughness: 0.4 });
  const accentMat = new THREE.MeshBasicMaterial({ color: accentHex, toneMapped: false });

  // columns
  for (const side of [-1, 1]) {
    const lat = (half + 0.65) * side;
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.2, 0.45), postMat);
    col.position.set(s.x + s.rx * lat, 3.6, s.z + s.rz * lat);
    col.rotation.y = s.yaw;
    col.castShadow = true;
    g.add(col);
    // accent light strip on the road-facing side of each column
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 6.4, 0.5), accentMat);
    strip.position.set(s.x + s.rx * (lat - side * 0.24), 3.6, s.z + s.rz * (lat - side * 0.24));
    strip.rotation.y = s.yaw;
    g.add(strip);
  }
  // beam
  const beam = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 1.8, 0.7, 0.7), postMat);
  beam.position.set(s.x, 7.0, s.z);
  beam.rotation.y = s.yaw;
  beam.castShadow = true;
  g.add(beam);

  // banner facing oncoming cars (towards -tangent side, so readable before crossing)
  const bannerTex = textures.gate;
  const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, transparent: true, toneMapped: false, side: THREE.DoubleSide });
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(half * 2 - 0.6, 1.45), bannerMat);
  banner.position.set(s.x, 5.7, s.z);
  banner.rotation.y = s.yaw; // plane +Z faces back along track
  g.add(banner);

  // checkered start line
  const lineTex = textures.checker;
  const lineMat = new THREE.MeshBasicMaterial({ map: lineTex, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });
  const line = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, 1.6), lineMat);
  line.rotation.x = -Math.PI / 2;
  const wrap = new THREE.Group();
  wrap.position.set(s.x, 0.045, s.z);
  wrap.rotation.y = s.yaw;
  wrap.add(line);
  g.add(wrap);

  // floodlight glow for neon / dusk
  if (theme !== 'desert') {
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(half * 2 - 1, 3.4), new THREE.MeshBasicMaterial({
      map: textures.lightPool, color: accentHex, transparent: true, opacity: theme === 'neon' ? 0.42 : 0.18,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.2;
    wrap.add(glow);
  }
  return g;
}
