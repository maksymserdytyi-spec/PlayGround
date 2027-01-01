import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  makeRoadTextures, makeGroundTexture, makeBarkTexture, makeRockTexture, makeFoliageTexture,
  makeDaisTexture, makeCheckerTexture, makeStartBannerTexture, makeArchBannerTexture, makeChevronTexture,
  makeWaterNormalTexture, makeWaterfallTexture, makeMistTexture, makeGlowTexture, makeFlameTexture,
  makeParticleTexture, makeSkyTexture, makeWoodTexture, mulberry32, fbm
} from './textures.js';
import {
  TRACK, TRACK_HALF, PAD_POS, LAGOON, SAMPLE_COUNT, SAMPLE_STEP, TRACK_LENGTH,
  sampleAtIndex, sampleAtDistance, trackPoint, gridSlot
} from './track.js';
import { RACE } from './data.js';
import { getMats, add, mesh, rounded, cylinder, sphere, capsule, torus } from './modelUtils.js';

const clamp01 = v => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

function distToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const t = clamp01(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz));
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}

/* ================================================================== */
/*  Geometry factories                                                 */
/* ================================================================== */
function makeFrondGeometry(len, width, arch = 0.22, droop = 0.48, segs = 7, fold = 0.12) {
  const rows = segs + 1;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < rows; i++) {
    const t = i / segs;
    const z = len * t;
    const y = len * (arch * Math.sin(t * Math.PI * 0.82) - droop * t * t);
    const halfW = width * 0.5 * Math.pow(Math.sin(Math.PI * clamp01(0.03 + t * 0.97)), 0.58);
    const valley = fold * width * Math.sin(Math.PI * t);
    pos.push(-halfW, y + valley * 0.55, z);
    pos.push(0, y, z);
    pos.push(halfW, y + valley * 0.55, z);
    uv.push(0, t * 2, 0.5, t * 2, 1, t * 2);
    if (i < segs) {
      const a = i * 3, b = (i + 1) * 3;
      idx.push(a, b, a + 1, a + 1, b, b + 1, a + 1, b + 1, a + 2, a + 2, b + 1, b + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function transformGeo(geo, matrix) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.applyMatrix4(matrix);
  g.deleteAttribute('normal'); g.computeVertexNormals();
  return g;
}

function makePalmCrownGeometry() {
  const rnd = mulberry32(515);
  const parts = [];
  const count = 12;
  for (let i = 0; i < count; i++) {
    const len = 3.3 + rnd() * 1.1;
    const f = makeFrondGeometry(len, 0.86 + rnd() * 0.3, 0.2 + rnd() * 0.12, 0.5 + rnd() * 0.16, 7, 0.16);
    const m = new THREE.Matrix4();
    const yaw = (i / count) * Math.PI * 2 + (rnd() - 0.5) * 0.35;
    const tilt = (i % 3 === 0 ? 0.35 : 0.02) + (rnd() - 0.5) * 0.22;
    const sc = 0.82 + rnd() * 0.35;
    m.makeRotationY(yaw).multiply(new THREE.Matrix4().makeRotationX(tilt)).multiply(new THREE.Matrix4().makeScale(sc, sc, sc));
    parts.push(transformGeo(f, m));
  }
  // young central shoot
  for (let i = 0; i < 4; i++) {
    const f = makeFrondGeometry(1.7, 0.45, 0.55, 0.2, 4, 0.1);
    const m = new THREE.Matrix4().makeRotationY(i * 1.7 + 0.4).multiply(new THREE.Matrix4().makeRotationX(0.85));
    parts.push(transformGeo(f, m));
  }
  return mergeGeometries(parts, false);
}

function makeBlobGeometry() {
  const g = new THREE.SphereGeometry(1, 10, 7);
  const p = g.attributes.position;
  const rnd = mulberry32(88);
  // perturb by a smooth trig function so shared vertices stay consistent
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = 1 + 0.12 * Math.sin(x * 4.1 + y * 2.3) * Math.cos(z * 3.7 - y * 1.9) + 0.06 * Math.sin(y * 6.1 + z * 5.3);
    p.setXYZ(i, x * n, y * n, z * n);
  }
  g.computeVertexNormals();
  return g;
}

function makeRockGeometry() {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = 0.86 + 0.22 * Math.sin(x * 5.3 + y * 3.1) * Math.cos(z * 4.7 + y * 2.2);
    p.setXYZ(i, x * n, y * n * 0.88, z * n);
  }
  g.computeVertexNormals();
  return g;
}

/* ================================================================== */
/*  Main world builder                                                 */
/* ================================================================== */
export function createWorld(scene, renderer, quality = {}) {
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const maxTex = quality.low ? 1024 : 2048;
  const rnd = mulberry32(20260101);

  /* ---------------- sky, fog, lights ---------------- */
  const skyTex = makeSkyTexture();
  scene.background = skyTex;
  scene.backgroundIntensity = 1.0;
  scene.environment = skyTex;
  scene.environmentIntensity = 0.7;
  scene.fog = new THREE.FogExp2(0x9ec8ad, 0.0029);

  const hemi = new THREE.HemisphereLight(0xd4efff, 0x2d4a24, 1.25);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d0, 3.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(maxTex >= 2048 ? 2048 : 1024, maxTex >= 2048 ? 2048 : 1024);
  sun.shadow.camera.left = -42; sun.shadow.camera.right = 42;
  sun.shadow.camera.top = 42; sun.shadow.camera.bottom = -42;
  sun.shadow.camera.near = 2; sun.shadow.camera.far = 190;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.04;
  scene.add(sun); scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0xa8d8ff, 0.5);
  fill.position.set(-40, 30, -55);
  scene.add(fill);
  const SUN_OFFSET = new THREE.Vector3(40, 78, 38);
  let sunTarget = new THREE.Vector3(PAD_POS.x, 1.2, PAD_POS.z);
  function setSunTarget(v) {
    sunTarget.copy(v);
    sun.position.copy(sunTarget).add(SUN_OFFSET);
    sun.target.position.copy(sunTarget);
    sun.target.updateMatrixWorld();
  }
  setSunTarget(sunTarget);

  /* ---------------- textures & materials ---------------- */
  const roadTex = makeRoadTextures(anisotropy);
  roadTex.map.wrapS = THREE.ClampToEdgeWrapping;
  const groundTex = makeGroundTexture(anisotropy); groundTex.repeat.set(64, 64);
  const barkTex = makeBarkTexture(anisotropy); barkTex.repeat.set(2, 3);
  const rockTex = makeRockTexture(anisotropy);
  const foliageTex = makeFoliageTexture(anisotropy); foliageTex.repeat.set(1.5, 1.5);
  const woodTex = makeWoodTexture(); woodTex.repeat.set(1, 2);
  const waterNormal = makeWaterNormalTexture();
  const waterfallTex1 = makeWaterfallTexture(); waterfallTex1.repeat.set(1, 1);
  const waterfallTex2 = waterfallTex1.clone(); waterfallTex2.needsUpdate = true; waterfallTex2.repeat.set(2.1, 1.6);
  const mistTex = makeMistTexture();
  const glowWarm = makeGlowTexture('rgba(255,240,200,1)', 'rgba(255,170,70,0.65)');
  const flameTex = makeFlameTexture();
  const pollenTex = makeParticleTexture('rgba(255,238,170,1)');

  const roadMat = new THREE.MeshStandardMaterial({
    map: roadTex.map, bumpMap: roadTex.bump, bumpScale: 0.24, roughness: 0.9, metalness: 0.02,
    color: 0xffffff, envMapIntensity: 0.45
  });
  const shoulderMat = new THREE.MeshStandardMaterial({
    map: groundTex, roughness: 1.0, metalness: 0, color: 0xa79a7e
  });
  const groundMat = new THREE.MeshStandardMaterial({
    map: groundTex, roughness: 0.97, metalness: 0, vertexColors: true
  });
  const stoneMat = new THREE.MeshStandardMaterial({ map: rockTex, color: 0xb9b6a4, roughness: 0.86, metalness: 0.02, bumpMap: rockTex, bumpScale: 0.12 });
  const stoneDarkMat = new THREE.MeshStandardMaterial({ map: rockTex, color: 0x7a7b70, roughness: 0.9, metalness: 0.02, bumpMap: rockTex, bumpScale: 0.12 });
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xb08a62, roughness: 0.8, metalness: 0 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xb59b6c, roughness: 0.92 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 0.85 });

  /* ================================================================== */
  /*  TERRAIN                                                            */
  /* ================================================================== */
  const trackRef = [];
  for (let i = 0; i < SAMPLE_COUNT; i += 5) trackRef.push(samplesSafe(i));
  function samplesSafe(i) { return sampleAtIndex(i); }

  function nearestTrackInfo(x, z) {
    let best = Infinity, y = 0, idx = 0;
    for (let k = 0; k < trackRef.length; k++) {
      const s = trackRef[k], dx = x - s.x, dz = z - s.z, d = dx * dx + dz * dz;
      if (d < best) { best = d; y = s.y; idx = k; }
    }
    return { dist: Math.sqrt(best), y, idx };
  }

  function terrainHeight(x, z) {
    const nt = nearestTrackInfo(x, z);
    const r = Math.hypot(x, z * 0.95);
    const noise = fbm(x * 0.013 + 11.3, z * 0.013 + 4.7, 4, 51);
    const noise2 = fbm(x * 0.04 + 3.1, z * 0.04 + 8.9, 2, 17);
    let hill = (noise - 0.48) * 9 + (noise2 - 0.5) * 2.2;
    hill += smoothstep(58, 200, r) * 22 * (0.55 + noise * 0.7);
    hill += smoothstep(150, 280, r) * 16;
    const flatTrack = smoothstep(9.5, 27, nt.dist);
    let y = lerp(nt.y - 0.16, nt.y + 2.2 + hill, flatTrack);
    // keep the showroom clearing flat
    const pd = Math.hypot(x - PAD_POS.x, z - PAD_POS.z);
    const padW = 1 - smoothstep(6.6, 12.5, pd);
    y = lerp(y, -0.04, padW);
    // lagoon basin
    const lx = (x - LAGOON.x) / LAGOON.rx, lz = (z - LAGOON.z) / LAGOON.rz;
    const q = lx * lx + lz * lz;
    const lakeW = 1 - smoothstep(0.72, 1.1, q);
    if (lakeW > 0) y = lerp(y, -1.55 + (noise2 - 0.5) * 0.5, lakeW);
    // gentle basin for waterfall cliff foot
    return y;
  }

  const TERR_SIZE = 580, TERR_SEG = 150;
  const terrGeo = new THREE.PlaneGeometry(TERR_SIZE, TERR_SIZE, TERR_SEG, TERR_SEG);
  terrGeo.rotateX(-Math.PI / 2);
  {
    const pos = terrGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const y = terrainHeight(x, z);
      pos.setY(i, y);
      const n = fbm(x * 0.05 + 5, z * 0.05 + 2, 3, 23);
      const n2 = fbm(x * 0.012, z * 0.012, 2, 5);
      // richer greens, slightly sandy near the water
      const pd = Math.hypot((x - LAGOON.x) / LAGOON.rx, (z - LAGOON.z) / LAGOON.rz);
      const sand = smoothstep(1.18, 0.98, pd);
      c.setHSL(0.255 + (n2 - 0.5) * 0.06 + sand * 0.04, 0.3 + n * 0.14 - sand * 0.05, 0.4 + n * 0.22 + sand * 0.1);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    terrGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrGeo.computeVertexNormals();
  }
  const terrain = new THREE.Mesh(terrGeo, groundMat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  /* ================================================================== */
  /*  ROAD, SHOULDERS, START LINE, PUDDLES                               */
  /* ================================================================== */
  function buildRibbon(latMin, latMax, yOff, material, vScale = 12, step = 1) {
    const N = SAMPLE_COUNT;
    const pos = [], uv = [], idx = [];
    for (let k = 0; k <= N; k++) {
      const i = k % N, s = sampleAtIndex(i);
      const extra = k === N ? TRACK_LENGTH : s.dist;
      // handle non-uniform index when k==N: use sample 0 lifted to L
      const base = k === N ? sampleAtIndex(0) : s;
      const y = base.y + yOff + (k === N ? (sampleAtIndex(0).y - s.y) : 0);
      for (const lat of [latMin, latMax]) {
        pos.push(base.x + base.sx * lat, base.y + yOff, base.z + base.sz * lat);
      }
      uv.push(0, extra / vScale, 1, extra / vScale);
      if (k < N) {
        const a = k * 2;
        idx.push(a, a + 1, a + 3, a, a + 3, a + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, material);
    m.receiveShadow = true;
    return m;
  }
  // NOTE: vertex layout per ring is [latMin, latMax] = [left, right].
  // triangles (a, a+1, a+3) = left_i, right_i, right_{i+1} -> faces up (verified).
  const road = buildRibbon(-TRACK_HALF, TRACK_HALF, 0.035, roadMat, 13);
  scene.add(road);
  const shoulderL = buildRibbon(-(TRACK_HALF + 2.3), -TRACK_HALF + 0.05, 0.015, shoulderMat, 6);
  const shoulderR = buildRibbon(TRACK_HALF - 0.05, TRACK_HALF + 2.3, 0.015, shoulderMat, 6);
  scene.add(shoulderL, shoulderR);

  // start / finish checker strip
  {
    const s0 = sampleAtIndex(0);
    const checkerMat = new THREE.MeshStandardMaterial({ map: makeCheckerTexture(16, 3), roughness: 0.8, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 });
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(TRACK_HALF * 2, 1.7), checkerMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(s0.x, s0.y + 0.058, s0.z);
    // plane local +Y becomes -Z after rotateX; align local Y with track tangent
    strip.rotation.z = -(s0.heading) + Math.PI; // plane local +Y (world -Z before z rot) -> tangent
    // Simpler & robust: use quaternion from local axes
    strip.rotation.set(-Math.PI / 2, 0, 0);
    const holder = new THREE.Group();
    holder.position.set(s0.x, s0.y + 0.058, s0.z);
    holder.rotation.y = s0.heading;
    strip.position.set(0, 0, 0); strip.rotation.set(-Math.PI / 2, 0, 0);
    holder.add(strip); scene.add(holder);
  }

  // grid slot marks
  {
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf1f0dc, transparent: true, opacity: 0.58, depthWrite: false });
    for (let slot = 0; slot < RACE.totalRacers; slot++) {
      const g = gridSlot(slot, RACE.gridSpacing, RACE.firstGridOffset, RACE.laneHalf);
      const holder = new THREE.Group();
      holder.position.set(g.pos.x, g.y + 0.06, g.pos.y);
      holder.rotation.y = g.heading;
      // front bar + two short side bars
      const front = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.12), lineMat);
      front.rotation.x = -Math.PI / 2; front.position.set(0, 0, 2.05); holder.add(front);
      for (const side of [-1, 1]) {
        const sb = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.7), lineMat);
        sb.rotation.x = -Math.PI / 2; sb.position.set(side * 0.95, 0, 1.7); holder.add(sb);
      }
      scene.add(holder);
    }
  }

  // puddles
  const waterNormalPud = waterNormal.clone(); waterNormalPud.needsUpdate = true; waterNormalPud.repeat.set(2, 2);
  const puddleMat = new THREE.MeshPhysicalMaterial({
    color: 0x22322f, roughness: 0.04, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.02,
    normalMap: waterNormalPud, normalScale: new THREE.Vector2(0.25, 0.25), envMapIntensity: 1.35,
    transparent: true, opacity: 0.82, depthWrite: false
  });
  const puddleGeo = new THREE.CircleGeometry(1, 28); puddleGeo.rotateX(-Math.PI / 2);
  const puddleDefs = [[0.075, 2.2, 1.9, 0.6], [0.185, -2.7, 1.4, 0.55], [0.335, 1.4, 2.2, 0.7], [0.5, -1.4, 1.7, 0.6], [0.635, 2.5, 1.5, 0.5], [0.77, -2.3, 1.9, 0.65], [0.9, 1.1, 1.5, 0.55]];
  for (const [f, lat, sx, sz] of puddleDefs) {
    const s = f * TRACK_LENGTH;
    const p = trackPoint(s, lat, 0.068);
    const m = new THREE.Mesh(puddleGeo, puddleMat);
    m.position.copy(p); m.scale.set(sx, 1, sz * 1.4);
    m.rotation.y = sampleAtDistance(s).heading + f * 3.1;
    m.renderOrder = 1;
    scene.add(m);
  }

  /* ================================================================== */
  /*  FENCE — posts + sagging rope around the circuit                    */
  /* ================================================================== */
  {
    const postGeo = new THREE.CylinderGeometry(0.085, 0.115, 1.15, 6);
    postGeo.translate(0, 0.55, 0);
    const postCount = Math.floor(TRACK_LENGTH / 6.5) * 2;
    const posts = new THREE.InstancedMesh(postGeo, darkWoodMat, postCount);
    posts.castShadow = true; posts.receiveShadow = true;
    const dummy = new THREE.Object3D();
    let pi = 0;
    const step = TRACK_LENGTH / Math.floor(TRACK_LENGTH / 6.5);
    for (let k = 0; k < Math.floor(TRACK_LENGTH / 6.5); k++) {
      const s = k * step + 2.2;
      for (const side of [-1, 1]) {
        const lat = side * (TRACK_HALF + 2.4);
        const p = trackPoint(s, lat);
        const y = terrainHeight(p.x, p.z);
        dummy.position.set(p.x, y + 0.02, p.z);
        dummy.rotation.set((rnd() - 0.5) * 0.1, rnd() * 6.28, (rnd() - 0.5) * 0.1);
        dummy.scale.set(1, 0.9 + rnd() * 0.25, 1); dummy.updateMatrix();
        posts.setMatrixAt(pi++, dummy.matrix);
      }
    }
    posts.count = pi; scene.add(posts);
    // ropes
    for (const side of [-1, 1]) {
      for (const h of [0.78, 0.45]) {
        const pts = [];
        const spans = Math.floor(TRACK_LENGTH / 6.5);
        for (let k = 0; k < spans; k++) {
          const sA = k * step + 2.2, sB = sA + step;
          const A = trackPoint(sA, side * (TRACK_HALF + 2.4));
          const B = trackPoint(sB, side * (TRACK_HALF + 2.4));
          const M = trackPoint(sA + step * 0.5, side * (TRACK_HALF + 2.4));
          A.y = terrainHeight(A.x, A.z) + h; B.y = terrainHeight(B.x, B.z) + h; M.y = terrainHeight(M.x, M.z) + h - 0.2;
          if (k === 0) pts.push(A);
          pts.push(M, B);
        }
        const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5);
        const tube = new THREE.TubeGeometry(curve, spans * 6, 0.032, 4, true);
        const rope = new THREE.Mesh(tube, ropeMat); rope.castShadow = false; rope.receiveShadow = true;
        scene.add(rope);
      }
    }
  }

  /* ================================================================== */
  /*  TORCHES, BANNERS, GANTRIES, CHEVRONS                               */
  /* ================================================================== */
  const flames = []; // {sprite, base, phase, light?}
  function addTorch(parent, x, y, z, scale = 1, withLight = false) {
    const g = add(parent, new THREE.Group(), x, y, z);
    const bowlMat = new THREE.MeshStandardMaterial({ color: 0x3b3026, roughness: 0.65, metalness: 0.55 });
    cylinder(g, bowlMat, 0.32 * scale, 0.16 * scale, 0.28 * scale, 0, 0.14 * scale, 0, { radial: 14 });
    torus(g, M_gold(bowlMat), 0.3 * scale, 0.035 * scale, 0, 0.28 * scale, 0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 18 });
    // coals
    sphere(g, new THREE.MeshBasicMaterial({ color: 0xff7a1a }), 0.22 * scale, 0, 0.27 * scale, 0, 1, 0.35, 1, { cast: false });
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: 0xffffff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.95 }));
    spr.position.set(0, 0.78 * scale, 0); spr.scale.set(0.95 * scale, 1.45 * scale, 1);
    g.add(spr);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowWarm, color: 0xffb35a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.65 }));
    glow.position.set(0, 0.7 * scale, 0); glow.scale.set(3.2 * scale, 3.2 * scale, 1);
    g.add(glow);
    flames.push({ sprite: spr, glow, phase: rnd() * 20, baseScale: [0.95 * scale, 1.45 * scale], glowScale: 3.2 * scale });
    if (withLight) {
      const light = new THREE.PointLight(0xff9c45, 18 * scale, 14 * scale, 2);
      light.position.set(0, 0.8 * scale, 0); g.add(light);
      flames[flames.length - 1].light = light;
    }
    return g;
  }
  function M_gold() { return new THREE.MeshStandardMaterial({ color: 0xd8a13a, metalness: 0.9, roughness: 0.3 }); }

  function localFrame(s) {
    const sm = sampleAtDistance(s);
    const g = new THREE.Group();
    g.position.set(sm.x, sm.y + 0.035, sm.z);
    g.rotation.y = sm.heading;
    return g;
  }

  function buildBanner(width, height, tex, z, flip = false) {
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78, metalness: 0.02, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.14 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
    m.position.set(0, 0, z);
    if (flip) m.rotation.y = Math.PI;
    m.castShadow = false; m.receiveShadow = true;
    return m;
  }

  // Start / finish gantry at s = 0
  {
    const g = localFrame(0);
    scene.add(g);
    const H = 7.15;
    for (const side of [-1, 1]) {
      const x = side * 7.9;
      rounded(g, stoneMat, 1.5, 0.75, 1.5, 0.14, x, 0.38, 0);
      rounded(g, stoneMat, 1.18, 0.5, 1.18, 0.11, x, 0.95, 0);
      cylinder(g, stoneMat, 0.46, 0.55, H - 1.4, x, 1.1 + (H - 1.4) / 2, 0, { radial: 14, heightSeg: 3 });
      // carved stone rings
      for (const yy of [1.45, 3.05, 4.85, 6.55]) torus(g, stoneDarkMat, 0.52, 0.07, x, yy, 0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 20 });
      // mossy cap
      rounded(g, stoneDarkMat, 1.2, 0.42, 1.2, 0.12, x, H + 0.2, 0);
      sphere(g, new THREE.MeshStandardMaterial({ color: 0x4f8a3d, roughness: 0.95 }), 0.45, x - side * 0.25, H + 0.45, 0.15, 1.2, 0.45, 1.0);
      // climbing vines
      for (let v = 0; v < 2; v++) {
        const vx = x + (side * -0.42) + v * side * 0.28;
        const pts = [];
        for (let k = 0; k < 6; k++) pts.push(new THREE.Vector3(vx + Math.sin(k * 1.7 + v + side) * 0.18, 1.2 + k * 0.85, -0.44 + Math.cos(k * 1.3 + v) * 0.07));
        const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.035, 5, false);
        g.add(mesh(tube, new THREE.MeshStandardMaterial({ color: 0x3d7a2e, roughness: 0.8 }), 0, 0, 0, { cast: false }));
        for (let k = 1; k < 5; k++) {
          const p = pts[k];
          sphere(g, new THREE.MeshStandardMaterial({ color: 0x5da13d, roughness: 0.8 }), 0.16, p.x + (k % 2 ? 0.14 : -0.14), p.y, -0.47, 1.25, 0.7, 0.25, { seg: 8, rings: 6, cast: false });
        }
      }
      // torch bowl on top
      addTorch(g, x, H + 0.42, 0, 0.72, false);
    }
    // bamboo / wooden crossbeam and braces
    const beamMat = woodMat;
    rounded(g, beamMat, 17.4, 0.6, 0.72, 0.16, 0, H, 0);
    rounded(g, darkWoodMat, 17.7, 0.18, 0.82, 0.06, 0, H + 0.38, 0);
    for (const side of [-1, 1]) {
      for (const dz of [-0.32, 0.32]) {
        const brace = cylinder(g, darkWoodMat, 0.11, 0.11, 2.6, side * 7.1, H - 0.85, dz, { rot: [0, 0, side * 0.75], radial: 8 });
      }
      // tiny checkered flags on top corners
      const flagMat = new THREE.MeshStandardMaterial({ map: makeCheckerTexture(4, 4), roughness: 0.7, side: THREE.DoubleSide });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), flagMat);
      flag.position.set(side * 8.25, H + 0.95, 0); g.add(flag);
      cylinder(g, darkWoodMat, 0.035, 0.035, 1.5, side * 7.8, H + 0.9, 0, { radial: 6 });
    }
    const startTex = makeStartBannerTexture();
    const b1 = buildBanner(11.6, 2.15, startTex, -0.38); b1.position.y = H - 1.38; g.add(b1);
    const b2 = buildBanner(11.6, 2.15, startTex, 0.38, true); b2.position.y = H - 1.38; g.add(b2);
    // hanging lantern strings
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const lx = side * (3.2 + k * 1.35), ly = H - 2.72 - Math.sin(k * 1.2) * 0.14 - (k === 1 ? 0.12 : 0);
        cylinder(g, darkWoodMat, 0.015, 0.015, 0.34, lx, ly + 0.2, -0.38, { radial: 5, cast: false });
        sphere(g, new THREE.MeshStandardMaterial({ color: 0xffc66b, emissive: 0xff9a2a, emissiveIntensity: 1.4, roughness: 0.4 }), 0.16, lx, ly - 0.12, -0.38, 0.9, 1.1, 0.9, { seg: 12, rings: 10, cast: false });
      }
    }
  }

  // Temple checkpoint arch around 46% of the lap
  {
    const archS = TRACK_LENGTH * 0.455;
    const g = localFrame(archS);
    scene.add(g);
    const H = 6.6;
    for (const side of [-1, 1]) {
      const x = side * 8.0;
      rounded(g, stoneDarkMat, 2.0, 0.7, 1.6, 0.14, x, 0.35, 0);
      rounded(g, stoneMat, 1.55, 0.55, 1.3, 0.12, x, 0.95, 0);
      // stacked blocks for a ruined temple look
      const blockHs = [1.25, 1.05, 1.25, 0.95, 1.1];
      let by = 1.2;
      for (const bh of blockHs) {
        rounded(g, stoneMat, 0.95 + (rnd() - 0.5) * 0.1, bh, 0.9, 0.09, x + (rnd() - 0.5) * 0.06, by + bh / 2, (rnd() - 0.5) * 0.05, { seg: 3 });
        torus(g, stoneDarkMat, 0.58, 0.05, x, by + bh, 0, { rot: [Math.PI / 2, 0, 0], radial: 6, tubular: 16 });
        by += bh;
      }
      rounded(g, stoneDarkMat, 1.35, 0.42, 1.2, 0.1, x, H + 0.2, 0);
      // vines
      for (let v = 0; v < 3; v++) {
        const pts = [];
        for (let k = 0; k < 5; k++) pts.push(new THREE.Vector3(x + (v - 1) * 0.25 + Math.sin(k * 1.5 + v) * 0.16, 1.00 + k * 0.82, 0.52 + Math.sin(k * 1.1) * 0.04));
        g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.035, 5, false), new THREE.MeshStandardMaterial({ color: 0x39742d, roughness: 0.82 }), 0, 0, 0, { cast: false }));
        for (let k = 1; k < 4; k++) {
          sphere(g, new THREE.MeshStandardMaterial({ color: 0x65a640, roughness: 0.8 }), 0.2, pts[k].x + (k % 2 ? 0.16 : -0.16), pts[k].y, 0.56, 1.2, 0.75, 0.22, { seg: 8, rings: 6, cast: false });
        }
      }
      addTorch(g, x, H + 0.42, 0, 0.72, false);
    }
    // lintel + carved beam
    rounded(g, stoneDarkMat, 18.0, 0.7, 0.95, 0.16, 0, H, 0);
    rounded(g, stoneMat, 16.2, 0.38, 1.12, 0.1, 0, H + 0.48, 0);
    // central jaguar mask
    rounded(g, stoneDarkMat, 2.0, 1.5, 0.5, 0.22, 0, H + 1.2, 0.0);
    for (const side of [-1, 1]) {
      sphere(g, new THREE.MeshStandardMaterial({ color: 0x16211d, roughness: 0.8 }), 0.27, side * 0.48, H + 1.36, 0.26, 1.1, 0.8, 0.35, { seg: 12, rings: 8 });
      sphere(g, new THREE.MeshStandardMaterial({ color: 0xffc14a, emissive: 0xff9a1f, emissiveIntensity: 1.3, roughness: 0.3 }), 0.11, side * 0.47, H + 1.35, 0.38, 1, 0.8, 0.4, { seg: 10, rings: 8, cast: false });
      rounded(g, stoneMat, 0.5, 0.3, 0.3, 0.1, side * 0.68, H + 2.15, 0, { rot: [0, 0, side * 0.35] });
    }
    rounded(g, stoneMat, 0.52, 0.62, 0.36, 0.13, 0, H + 1.08, 0.28);
    rounded(g, new THREE.MeshStandardMaterial({ color: 0x1a211c, roughness: 0.9 }), 1.1, 0.32, 0.16, 0.1, 0, H + 0.72, 0.29);
    for (let i = -2; i <= 2; i++) rounded(g, stoneMat, 0.14, 0.22, 0.14, 0.04, i * 0.2, H + 0.74, 0.38, { cast: false });
    const archTex = makeArchBannerTexture();
    const b1 = buildBanner(9.6, 1.85, archTex, 0.52); b1.position.y = H - 1.35; g.add(b1);
    const b2 = buildBanner(9.6, 1.85, archTex, -0.52, true); b2.position.y = H - 1.35; g.add(b2);
  }

  // chevron signs at the sharpest corners
  {
    const candidates = [];
    const tmp = [];
    for (let i = 0; i < SAMPLE_COUNT; i += 30) tmp.push({ i, c: sampleAtIndex(i).curvature });
    const sorted = tmp.slice().sort((a, b) => Math.abs(b.c) - Math.abs(a.c));
    const picked = [];
    for (const c of sorted) {
      if (picked.every(p => Math.min(Math.abs(p.i - c.i), SAMPLE_COUNT - Math.abs(p.i - c.i)) > 100)) picked.push(c);
      if (picked.length >= 6) break;
    }
    for (const p of picked) {
      const sm = sampleAtIndex(p.i + 6);
      const dir = Math.sign(sm.curvature) || 1; // + = turns right (increasing heading)
      // outside of a right turn is to the left (negative lateral)
      const lat = -dir * (TRACK_HALF + 3.2);
      const base = trackPoint(sm.dist + 4, lat);
      const g = new THREE.Group();
      g.position.set(base.x, terrainHeight(base.x, base.z), base.z);
      g.rotation.y = sm.heading + Math.PI; // face oncoming racers
      const tex = makeChevronTexture(dir < 0);
      const board = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.55), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0.05, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18, side: THREE.DoubleSide }));
      board.position.y = 1.85; board.castShadow = false; g.add(board);
      for (const dx of [-0.52, 0.52]) {
        cylinder(g, darkWoodMat, 0.075, 0.095, 1.45, dx, 0.72, -0.06, { radial: 7 });
      }
      scene.add(g);
    }
  }

  /* ================================================================== */
  /*  SHOWROOM DAIS, TIKI, RUINS                                         */
  /* ================================================================== */
  const PAD_TOP = 0.335;
  {
    const daisMat = new THREE.MeshStandardMaterial({ map: makeDaisTexture(), roughness: 0.52, metalness: 0.32, emissive: 0x4ed9c2, emissiveMap: null, emissiveIntensity: 0.0 });
    const dais = new THREE.Group();
    dais.position.set(PAD_POS.x, 0, PAD_POS.z);
    scene.add(dais);
    // stepped rings
    cylinder(dais, stoneDarkMat, 4.75, 4.95, 0.22, 0, 0.11, 0, { radial: 64, cast: false });
    cylinder(dais, stoneMat, 4.35, 4.6, 0.14, 0, 0.28, 0, { radial: 64, cast: false });
    // top surface with carved texture
    const top = new THREE.Mesh(new THREE.CircleGeometry(4.22, 72), new THREE.MeshStandardMaterial({ map: daisMat.map, roughness: 0.48, metalness: 0.34, envMapIntensity: 0.8 }));
    top.rotation.x = -Math.PI / 2; top.position.y = PAD_TOP; top.receiveShadow = true; dais.add(top);
    // glowing edge ring
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x4ed9c2, emissive: 0x2fb9a6, emissiveIntensity: 1.3, roughness: 0.3, metalness: 0.4 });
    torus(dais, ringMat, 4.24, 0.035, 0, PAD_TOP + 0.005, 0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 72, cast: false });
    // rim stones
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      rounded(dais, stoneMat, 0.5, 0.22, 0.42, 0.08, Math.cos(a) * 4.62, 0.23, Math.sin(a) * 4.62, { rot: [0, -a, 0], cast: false });
    }
    // warm showroom spotlight
    const spot = new THREE.SpotLight(0xffe6bf, 260, 30, 0.52, 0.75, 1.5);
    spot.position.set(PAD_POS.x + 7, 12, PAD_POS.z + 8);
    spot.target.position.set(PAD_POS.x, 1.0, PAD_POS.z);
    scene.add(spot, spot.target);
    // pad torches
    addTorch(scene, PAD_POS.x - 5.3, 0.05, PAD_POS.z + 1.5, 1.0, false);
    addTorch(scene, PAD_POS.x + 4.6, 0.05, PAD_POS.z - 4.1, 1.0, false);
    // bamboo pole props behind the dais
    for (const [dx, dz, h] of [[-4.4, -2.6, 3.4], [-3.7, -3.2, 4.0], [-4.9, -1.7, 2.9]]) {
      cylinder(dais, woodMat, 0.07, 0.09, h, dx, h / 2, dz, { radial: 8, cast: true });
      for (let k = 1; k < 4; k++) torus(dais, darkWoodMat, 0.085, 0.018, dx, (h * k) / 4, dz, { rot: [Math.PI / 2, 0, 0], radial: 5, tubular: 10, cast: false });
    }
  }

  // Stone tiki guardian watching the lagoon & dais
  {
    const g = new THREE.Group();
    const tx = 0.6, tz = 28.2;
    g.position.set(tx, terrainHeight(tx, tz) - 0.1, tz);
    g.rotation.y = Math.atan2(PAD_POS.x - tx, PAD_POS.z - tz);
    scene.add(g);
    const tikiMat = new THREE.MeshStandardMaterial({ map: rockTex, color: 0x8f9384, roughness: 0.9, bumpMap: rockTex, bumpScale: 0.15 });
    const tikiMoss = new THREE.MeshStandardMaterial({ color: 0x4a7a3d, roughness: 0.96 });
    rounded(g, stoneDarkMat, 3.0, 0.7, 2.5, 0.15, 0, 0.35, 0);
    // head block
    rounded(g, tikiMat, 2.3, 2.9, 2.1, 0.45, 0, 2.2, 0, { seg: 4 });
    // heavy brows
    for (const side of [-1, 1]) {
      rounded(g, tikiMat, 1.02, 0.38, 0.5, 0.14, side * 0.52, 3.02, 0.88, { rot: [0.1, 0, side * -0.16] });
      // eye sockets + glowing eyes
      rounded(g, new THREE.MeshStandardMaterial({ color: 0x0e1614, roughness: 0.9 }), 0.62, 0.42, 0.18, 0.12, side * 0.52, 2.66, 1.0, { cast: false });
      sphere(g, new THREE.MeshStandardMaterial({ color: 0x54f0d8, emissive: 0x34e0c8, emissiveIntensity: 1.7, roughness: 0.25 }), 0.17, side * 0.5, 2.65, 1.07, 1.1, 0.78, 0.35, { seg: 14, rings: 10, cast: false });
    }
    // nose
    rounded(g, tikiMat, 0.6, 1.1, 0.62, 0.18, 0, 2.28, 1.04, { seg: 3 });
    rounded(g, tikiMat, 0.82, 0.3, 0.5, 0.12, 0, 1.83, 1.08);
    // mouth, teeth
    rounded(g, new THREE.MeshStandardMaterial({ color: 0x101a15, roughness: 0.95 }), 1.5, 0.55, 0.3, 0.13, 0, 1.35, 1.02, { cast: false });
    for (let i = -2; i <= 2; i++) {
      rounded(g, tikiMat, 0.22, 0.32, 0.24, 0.06, i * 0.29, 1.47, 1.13);
      rounded(g, tikiMat, 0.2, 0.26, 0.22, 0.05, i * 0.29 + 0.14, 1.22, 1.13);
    }
    // ears / side ornaments
    for (const side of [-1, 1]) {
      rounded(g, tikiMat, 0.4, 1.2, 0.7, 0.14, side * 1.28, 2.35, 0.05);
      torus(g, tikiMat, 0.26, 0.08, side * 1.5, 2.3, 0.15, { rot: [0, Math.PI / 2, 0], radial: 8, tubular: 18 });
    }
    // moss crown
    sphere(g, tikiMoss, 0.75, -0.35, 3.62, 0.1, 1.3, 0.45, 1.1);
    sphere(g, tikiMoss, 0.55, 0.6, 3.7, -0.2, 1.25, 0.42, 1.0);
    sphere(g, tikiMoss, 0.35, 0.25, 3.78, 0.35, 1.2, 0.45, 1.0);
    // vines
    for (let v = 0; v < 3; v++) {
      const pts = [];
      for (let k = 0; k < 5; k++) pts.push(new THREE.Vector3(-0.85 + v * 0.8 + Math.sin(k * 1.4 + v) * 0.18, 3.5 - k * 0.55, 1.05 + Math.sin(k * 0.9) * 0.05));
      g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.035, 5, false), new THREE.MeshStandardMaterial({ color: 0x3d7c31, roughness: 0.82 }), 0, 0, 0, { cast: false }));
    }
  }

  // Ruined columns on the shore
  {
    const ruins = new THREE.Group();
    const rx = 4.6, rz = 24.7;
    ruins.position.set(rx, terrainHeight(rx, rz) - 0.1, rz);
    ruins.rotation.y = 0.4;
    scene.add(ruins);
    for (let i = 0; i < 4; i++) {
      const x = i * 1.65 - 2.4, h = [3.0, 3.7, 3.2, 1.6][i];
      rounded(ruins, stoneDarkMat, 0.95, 0.35, 0.95, 0.08, x, 0.17, 0);
      cylinder(ruins, stoneMat, 0.33, 0.38, h, x, 0.35 + h / 2, 0, { radial: 12, heightSeg: 2 });
      for (let k = 1; k <= Math.floor(h / 1.0); k++) torus(ruins, stoneDarkMat, 0.36, 0.045, x, 0.35 + k * 0.95, 0, { rot: [Math.PI / 2, 0, 0], radial: 6, tubular: 16, cast: false });
      if (i < 2 && h > 2.5) {
        cylinder(ruins, stoneMat, 0.47, 0.36, 0.3, x, 0.35 + h + 0.15, 0, { radial: 12 });
        rounded(ruins, stoneMat, 1.1, 0.26, 1.1, 0.07, x, 0.35 + h + 0.43, 0);
      }
    }
    // fallen lintel between first two
    rounded(ruins, stoneMat, 2.25, 0.35, 0.85, 0.08, -1.575, 4.15, 0);
    // moss
    sphere(ruins, new THREE.MeshStandardMaterial({ color: 0x4e8440, roughness: 0.95 }), 0.42, -2.0, 4.42, 0.05, 1.3, 0.4, 1.0);
  }

  /* ================================================================== */
  /*  LAGOON, WATERFALL, CLIFF                                           */
  /* ================================================================== */
  const waterNormalPool = waterNormal.clone(); waterNormalPool.needsUpdate = true; waterNormalPool.repeat.set(7, 5);
  const poolMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d7e82, roughness: 0.07, metalness: 0.28, clearcoat: 1, clearcoatRoughness: 0.03,
    normalMap: waterNormalPool, normalScale: new THREE.Vector2(0.42, 0.42), envMapIntensity: 1.45,
    transparent: true, opacity: 0.9
  });
  const poolGeo = new THREE.CircleGeometry(1, 72); poolGeo.rotateX(-Math.PI / 2);
  const pool = new THREE.Mesh(poolGeo, poolMat);
  pool.position.set(LAGOON.x, LAGOON.level, LAGOON.z);
  pool.scale.set(LAGOON.rx + 0.35, 1, LAGOON.rz + 0.35);
  pool.receiveShadow = true; pool.renderOrder = 1;
  scene.add(pool);

  // lily pads
  {
    const padParts = [];
    const padMat = new THREE.MeshStandardMaterial({ color: 0x3d8a4a, roughness: 0.55, side: THREE.DoubleSide });
    for (let i = 0; i < 14; i++) {
      const a = rnd() * Math.PI * 2, rr = 0.25 + rnd() * 0.58;
      const x = LAGOON.x + Math.cos(a) * LAGOON.rx * rr, z = LAGOON.z + Math.sin(a) * LAGOON.rz * rr;
      const s = 0.38 + rnd() * 0.5;
      const g = new THREE.CircleGeometry(1, 14, 0.3, Math.PI * 2 - 0.6);
      g.rotateX(-Math.PI / 2);
      const m = new THREE.Matrix4().makeScale(s, 1, s * (0.8 + rnd() * 0.4)).setPosition(x, LAGOON.level + 0.035, z + 0);
      g.applyMatrix4(m);
      const ng = g.toNonIndexed(); padParts.push(ng);
    }
    const pads = new THREE.Mesh(mergeGeometries(padParts, false), padMat);
    pads.castShadow = false; pads.receiveShadow = true; pads.renderOrder = 2;
    scene.add(pads);
  }

  const waterfallGroup = new THREE.Group();
  scene.add(waterfallGroup);
  const FALL_X = -28.2, FALL_Z = 12.0, FALL_TOP = 13.4, FALL_H = 13.3, FALL_W = 4.8;
  {
    // waterfall planes
    const fallMat1 = new THREE.MeshBasicMaterial({ map: waterfallTex1, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, color: 0xe4f8ff });
    const fallMat2 = new THREE.MeshBasicMaterial({ map: waterfallTex2, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide, color: 0xffffff });
    const planeGeo = new THREE.PlaneGeometry(FALL_W, FALL_H, 1, 8);
    const f1 = new THREE.Mesh(planeGeo, fallMat1);
    f1.rotation.y = Math.PI / 2; f1.position.set(FALL_X, FALL_TOP - FALL_H / 2, FALL_Z);
    fallMat1.map.wrapS = fallMat1.map.wrapT = THREE.RepeatWrapping;
    fallMat2.map.wrapS = fallMat2.map.wrapT = THREE.RepeatWrapping;
    fallMat2.map.offset.y = 0.37;
    const f2 = new THREE.Mesh(new THREE.PlaneGeometry(FALL_W * 0.72, FALL_H, 1, 8), fallMat2);
    f2.rotation.y = Math.PI / 2; f2.position.set(FALL_X + 0.16, FALL_TOP - FALL_H / 2 - 0.1, FALL_Z + 0.25);
    f1.renderOrder = 2; f2.renderOrder = 3;
    waterfallGroup.add(f1, f2);
    // white curtain where the water pours over the top rock
    const lipMat = new THREE.MeshStandardMaterial({ color: 0xd7f4f8, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.9 });
    const lip = mesh(new THREE.CylinderGeometry(0.35, 0.45, FALL_W + 0.3, 14, 1, false, 0, Math.PI), lipMat, FALL_X - 0.1, FALL_TOP + 0.05, FALL_Z, { rot: [0, 0, Math.PI / 2] });
    lip.scale.z = 1; // geometry axis: cylinder along X after rotation; half cylinder acts as a rounded crest
    waterfallGroup.add(lip);
    // rocks around the spout
    const lipRock = mesh(new THREE.DodecahedronGeometry(1.1, 0), stoneDarkMat, FALL_X - 0.6, FALL_TOP + 0.25, FALL_Z - 1.8, { scale: [1.5, 0.8, 1.3], rot: [0.3, 0.5, 0.1] });
    waterfallGroup.add(lipRock);
    const lipRock2 = mesh(new THREE.DodecahedronGeometry(1.0, 0), stoneDarkMat, FALL_X - 0.7, FALL_TOP + 0.1, FALL_Z + 1.9, { scale: [1.4, 0.9, 1.2], rot: [0.1, 0.2, 0.2] });
    waterfallGroup.add(lipRock2);
  }

  // cliff wall made of big chunky rocks
  {
    const cliffRocks = [];
    const rockGeo = makeRockGeometry();
    const dummy = new THREE.Object3D();
    const rows = [
      { y: 1.4, n: 8, spread: 14.5 }, { y: 4.3, n: 8, spread: 14.0 }, { y: 7.2, n: 7, spread: 12.2 },
      { y: 10.0, n: 6, spread: 10.0 }, { y: 12.6, n: 5, spread: 7.4 }, { y: 14.4, n: 3, spread: 4.6 }
    ];
    for (const row of rows) {
      for (let k = 0; k < row.n; k++) {
        const t = row.n === 1 ? 0.5 : k / (row.n - 1);
        const z = FALL_Z + (t - 0.5) * 2 * row.spread + (rnd() - 0.5) * 1.2;
        // keep the waterfall channel mostly clear of rocks
        if (Math.abs(z - FALL_Z) < 2.0 && row.y < 13 && row.y > 2.2) continue;
        const x = FALL_X - 2.0 - (0.8 - Math.abs(t - 0.5)) * 2.4 - rnd() * 1.6;
        cliffRocks.push({ x, y: row.y + (rnd() - 0.5) * 0.8, z, sx: 2.3 + rnd() * 1.6, sy: 2.1 + rnd() * 1.3, sz: 2.0 + rnd() * 1.5, ry: rnd() * 6.3 });
      }
    }
    // fill the side shoulders of the cliff
    for (const side of [-1, 1]) {
      for (let k = 0; k < 7; k++) {
        const z = FALL_Z + side * (4.2 + k * 1.75), h = Math.max(0.5, 12.2 - k * 1.7);
        const x = FALL_X - 1.5 - rnd() * 1.3;
        cliffRocks.push({ x, y: h + 0.2, z, sx: 2.2 + rnd(), sy: 2.0 + rnd() * 1.4, sz: 1.9 + rnd(), ry: rnd() * 6.3 });
      }
    }
    const cliffMat = new THREE.MeshStandardMaterial({ map: rockTex, color: 0x7d8177, roughness: 0.95, metalness: 0.02, flatShading: true, bumpMap: rockTex, bumpScale: 0.3 });
    const cliffs = new THREE.InstancedMesh(rockGeo, cliffMat, cliffRocks.length);
    cliffs.castShadow = true; cliffs.receiveShadow = true;
    const c = new THREE.Color();
    cliffRocks.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z); dummy.rotation.set(rnd() * 0.3, r.ry, rnd() * 0.3); dummy.scale.set(r.sx, r.sy, r.sz); dummy.updateMatrix();
      cliffs.setMatrixAt(i, dummy.matrix);
      c.setHSL(0.25 + rnd() * 0.06, 0.08 + rnd() * 0.12, 0.42 + rnd() * 0.2); cliffs.setColorAt(i, c);
    });
    cliffs.instanceMatrix.needsUpdate = true; if (cliffs.instanceColor) cliffs.instanceColor.needsUpdate = true;
    scene.add(cliffs);
  }

  // mist sprites at the waterfall base
  const mistSprites = [];
  {
    const baseX = FALL_X + 1.2, baseZ = FALL_Z, baseY = LAGOON.level + 0.6;
    for (let i = 0; i < 7; i++) {
      const m = new THREE.SpriteMaterial({ map: mistTex, color: 0xffffff, transparent: true, opacity: 0.28, depthWrite: false });
      const s = new THREE.Sprite(m);
      const sc = 4.5 + rnd() * 4.0;
      s.position.set(baseX + rnd() * 1.8, baseY + rnd() * 1.3, baseZ + (rnd() - 0.5) * 4.2);
      s.scale.set(sc, sc * 0.62, 1);
      s.userData = { baseX: s.position.x, baseY: s.position.y, baseZ: s.position.z, phase: rnd() * 20, speed: 0.25 + rnd() * 0.25, baseScale: sc };
      scene.add(s); mistSprites.push(s);
    }
    // foamy ring at the base
    for (let i = 0; i < 4; i++) {
      const foam = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistTex, color: 0xe8fbff, transparent: true, opacity: 0.55, depthWrite: false }));
      foam.position.set(baseX + 0.4 + rnd() * 1.0, LAGOON.level + 0.12, baseZ + (rnd() - 0.5) * 3.2);
      foam.scale.set(3.2, 1.05, 1);
      scene.add(foam); mistSprites.push(foam);
    }
  }

  /* ================================================================== */
  /*  VEGETATION (instanced)                                             */
  /* ================================================================== */
  const poolQ = (x, z) => { const a = (x - LAGOON.x) / LAGOON.rx, b = (z - LAGOON.z) / LAGOON.rz; return a * a + b * b; };
  const CAM_X = PAD_POS.x + 9.0, CAM_Z = PAD_POS.z + 10.2;
  function inShowroomCorridor(x, z, clearance) {
    return distToSegment(x, z, CAM_X, CAM_Z, PAD_POS.x, PAD_POS.z) < clearance ||
           distToSegment(x, z, PAD_POS.x, PAD_POS.z, FALL_X, FALL_Z) < clearance;
  }

  const veg = new THREE.Group(); scene.add(veg);
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();

  /* ---- big jungle trees + palms ---- */
  const treeSpots = [];
  let attempts = 0;
  while (treeSpots.length < 148 && attempts < 8000) {
    attempts++;
    const inner = treeSpots.length % 3 !== 0;
    const ang = rnd() * Math.PI * 2, rad = inner ? 18 + rnd() * 96 : 95 + rnd() * 120;
    const x = -2 + Math.cos(ang) * rad, z = 12 + Math.sin(ang) * rad * 0.9;
    if (Math.abs(x) > 235 || Math.abs(z) > 235) continue;
    const nt = nearestTrackInfo(x, z);
    if (nt.dist < 10.6) continue;
    const q = poolQ(x, z); if (q < 1.15) continue;
    if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 11.5) continue;
    if (inShowroomCorridor(x, z, 8.2)) continue;
    if (treeSpots.some(t => (t.x - x) ** 2 + (t.z - z) ** 2 < 34)) continue;
    const kind = rnd() < 0.24 ? 'palm' : (rnd() < 0.14 ? 'emergent' : 'giant');
    treeSpots.push({ x, z, kind, y: terrainHeight(x, z), rot: rnd() * 6.283, s: 0.82 + rnd() * 0.42, r: rnd() });
  }

  {
    const trunkGeo = new THREE.CylinderGeometry(0.66, 1.0, 1, 9, 4);
    const rootGeo = new THREE.ConeGeometry(0.36, 2.1, 6);
    rootGeo.translate(0, 1.05, 0);
    const blobGeo = makeBlobGeometry();
    const barkMat = new THREE.MeshStandardMaterial({ map: barkTex, color: 0xd7c7ac, roughness: 0.9, metalness: 0, bumpMap: barkTex, bumpScale: 0.12 });
    const leafMat = new THREE.MeshStandardMaterial({ map: foliageTex, color: 0xffffff, roughness: 0.86, metalness: 0, envMapIntensity: 0.35 });
    const palmBarkMat = new THREE.MeshStandardMaterial({ map: barkTex, color: 0xc9b48e, roughness: 0.85 });
    const palmLeafMat = new THREE.MeshStandardMaterial({ map: foliageTex, color: 0xd8f0b0, roughness: 0.7, side: THREE.DoubleSide, envMapIntensity: 0.3 });

    const trunkM = [], rootM = [], blobM = [], blobC = [];
    const palmSpots = [];

    for (const t of treeSpots) {
      if (t.kind === 'palm') { palmSpots.push(t); continue; }
      const emergent = t.kind === 'emergent';
      const h = (emergent ? 18.5 : 11.5) + t.r * (emergent ? 6.5 : 6.0) * t.s;
      const baseR = (emergent ? 0.56 : 0.62) + t.r * 0.22;
      dummy.position.set(t.x, t.y + h / 2 - 0.25, t.z);
      dummy.rotation.set((t.r - 0.5) * 0.1, t.rot, (t.r - 0.4) * 0.08);
      dummy.scale.set(baseR, h, baseR); dummy.updateMatrix();
      trunkM.push({ m: dummy.matrix.clone(), c: 0.8 + t.r * 0.35 });
      // buttress roots
      for (let k = 0; k < 4; k++) {
        const a = t.rot + k * Math.PI / 2 + (k % 2) * 0.25;
        const dir = new THREE.Vector3(Math.cos(a), -0.42, Math.sin(a)).normalize();
        dummy.position.set(t.x + Math.cos(a) * 0.45 * baseR, t.y + 0.45, t.z + Math.sin(a) * 0.45 * baseR);
        dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        dummy.scale.set(0.8 + t.r * 0.3, 0.8 + t.s * 0.4, 0.8 + t.r * 0.3); dummy.updateMatrix();
        rootM.push({ m: dummy.matrix.clone(), c: 0.75 + t.r * 0.3 });
      }
      // canopy blobs
      const nBlobs = emergent ? 6 : 7;
      const topY = t.y + h - 0.3;
      for (let k = 0; k < nBlobs; k++) {
        const a = t.rot + k * 2.399963 + (rnd() - 0.5) * 0.4;
        const ring = k === 0 ? 0 : (2.2 + rnd() * 2.1) * t.s;
        const s = (k === 0 ? 3.4 : 2.1 + rnd() * 1.55) * t.s * (emergent ? 1.08 : 1);
        dummy.position.set(t.x + Math.cos(a) * ring, topY + (k === 0 ? 1.0 : (rnd() - 0.32) * 2.2 * t.s), t.z + Math.sin(a) * ring);
        dummy.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
        dummy.scale.set(s * (0.95 + rnd() * 0.2), s * (0.68 + rnd() * 0.16), s * (0.95 + rnd() * 0.2)); dummy.updateMatrix();
        const shade = 0.6 + rnd() * 0.24 + (k === 0 ? 0.08 : 0);
        blobM.push(dummy.matrix.clone());
        blobC.push([shade * (0.82 + rnd() * 0.12), shade * (0.95 + rnd() * 0.1), shade * (0.7 + rnd() * 0.14)]);
      }
    }

    // trunks
    const trunks = new THREE.InstancedMesh(trunkGeo, barkMat, trunkM.length);
    trunks.castShadow = true; trunks.receiveShadow = true;
    trunkM.forEach((t, i) => { trunks.setMatrixAt(i, t.m); tmpColor.setRGB(t.c, t.c * 0.98, t.c * 0.9); trunks.setColorAt(i, tmpColor); });
    trunks.instanceMatrix.needsUpdate = true; if (trunks.instanceColor) trunks.instanceColor.needsUpdate = true;
    veg.add(trunks);
    // roots
    const roots = new THREE.InstancedMesh(rootGeo, barkMat, rootM.length);
    roots.castShadow = true; roots.receiveShadow = true;
    rootM.forEach((t, i) => { roots.setMatrixAt(i, t.m); tmpColor.setRGB(t.c, t.c * 0.96, t.c * 0.88); roots.setColorAt(i, tmpColor); });
    roots.instanceMatrix.needsUpdate = true; if (roots.instanceColor) roots.instanceColor.needsUpdate = true;
    veg.add(roots);
    // canopy
    const blobs = new THREE.InstancedMesh(blobGeo, leafMat, blobM.length);
    blobs.castShadow = true; blobs.receiveShadow = true;
    blobM.forEach((m, i) => { blobs.setMatrixAt(i, m); tmpColor.setRGB(blobC[i][0], blobC[i][1], blobC[i][2]); blobs.setColorAt(i, tmpColor); });
    blobs.instanceMatrix.needsUpdate = true; if (blobs.instanceColor) blobs.instanceColor.needsUpdate = true;
    veg.add(blobs);

    // palms
    if (palmSpots.length) {
      const palmH = 9.8, bend = 1.45;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0), new THREE.Vector3(bend * 0.35, palmH * 0.35, 0),
        new THREE.Vector3(bend * 0.95, palmH * 0.72, 0), new THREE.Vector3(bend, palmH, 0)
      ]);
      const pTrunkGeo = new THREE.TubeGeometry(curve, 12, 0.19, 7, false);
      const crownGeo = makePalmCrownGeometry();
      const pTrunks = new THREE.InstancedMesh(pTrunkGeo, palmBarkMat, palmSpots.length);
      const pCrowns = new THREE.InstancedMesh(crownGeo, palmLeafMat, palmSpots.length);
      pTrunks.castShadow = true; pTrunks.receiveShadow = true; pCrowns.castShadow = true; pCrowns.receiveShadow = true;
      palmSpots.forEach((t, i) => {
        dummy.position.set(t.x, t.y - 0.15, t.z);
        dummy.rotation.set(0, t.rot, 0);
        const sc = 0.82 + t.r * 0.5;
        dummy.scale.set(sc, sc, sc); dummy.updateMatrix();
        pTrunks.setMatrixAt(i, dummy.matrix);
        tmpColor.setRGB(0.88 + t.r * 0.16, 0.85 + t.r * 0.14, 0.76 + t.r * 0.12); pTrunks.setColorAt(i, tmpColor);
        // crown at the top of the bent trunk
        const top = new THREE.Vector3(bend, palmH + 0.05, 0).applyMatrix4(dummy.matrix);
        dummy.position.copy(top); dummy.rotation.set(0, t.rot * 1.7 + t.r * 3, 0); dummy.scale.set(sc, sc, sc); dummy.updateMatrix();
        pCrowns.setMatrixAt(i, dummy.matrix);
        tmpColor.setRGB(0.8 + t.r * 0.2, 0.9 + t.r * 0.1, 0.68 + t.r * 0.16); pCrowns.setColorAt(i, tmpColor);
      });
      pTrunks.instanceMatrix.needsUpdate = true; if (pTrunks.instanceColor) pTrunks.instanceColor.needsUpdate = true;
      pCrowns.instanceMatrix.needsUpdate = true; if (pCrowns.instanceColor) pCrowns.instanceColor.needsUpdate = true;
      veg.add(pTrunks, pCrowns);
    }
  }

  /* ---- bushes, ferns and giant leaves (instanced leaf blades) ---- */
  {
    const leafGeo = makeFrondGeometry(1.0, 0.46, 0.16, 0.12, 5, 0.09);
    const leafMat = new THREE.MeshStandardMaterial({ map: foliageTex, color: 0xe8ffcc, roughness: 0.66, side: THREE.DoubleSide, envMapIntensity: 0.3 });
    const fernGeo = makeFrondGeometry(1.0, 0.2, 0.26, 0.06, 6, 0.04);
    const fernMat = new THREE.MeshStandardMaterial({ map: foliageTex, color: 0xd6ffb6, roughness: 0.72, side: THREE.DoubleSide, envMapIntensity: 0.25 });
    const bushLeaves = [], fernLeaves = [];

    const bushAnchors = [];
    let tries = 0;
    while (bushAnchors.length < 165 && tries < 3000) {
      tries++;
      const mode = rnd();
      let x, z;
      if (mode < 0.72) {
        // along the circuit, mostly at the jungle edge
        const s = rnd() * TRACK_LENGTH, side = rnd() < 0.5 ? -1 : 1;
        const lat = side * (TRACK_HALF + 2.2 + Math.pow(rnd(), 1.6) * 30);
        const p = trackPoint(s, lat); x = p.x; z = p.z;
      } else if (mode < 0.9) {
        const a = rnd() * Math.PI * 2, q = 1.1 + rnd() * 0.22;
        x = LAGOON.x + Math.cos(a) * LAGOON.rx * q; z = LAGOON.z + Math.sin(a) * LAGOON.rz * q;
      } else {
        const a = rnd() * Math.PI * 2, rr = 7 + rnd() * 12;
        x = PAD_POS.x + Math.cos(a) * rr; z = PAD_POS.z + Math.sin(a) * rr;
      }
      if (nearestTrackInfo(x, z).dist < TRACK_HALF + 2.0) continue;
      if (poolQ(x, z) < 1.03) continue;
      if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 6.2) continue;
      if (inShowroomCorridor(x, z, 3.2) && rnd() < 0.55) continue;
      if (bushAnchors.some(b => (b.x - x) ** 2 + (b.z - z) ** 2 < 6.2)) continue;
      bushAnchors.push({ x, z, y: terrainHeight(x, z) });
    }

    for (const b of bushAnchors) {
      const n = 5 + Math.floor(rnd() * 4);
      const giant = rnd() < 0.16;
      for (let k = 0; k < n; k++) {
        const yaw = (k / n) * Math.PI * 2 + rnd() * 0.7;
        const tilt = giant ? 0.28 + rnd() * 0.4 : 0.45 + rnd() * 0.55;
        const sc = giant ? 1.35 + rnd() * 1.15 : 0.55 + rnd() * 0.85;
        dummy.position.set(b.x + Math.cos(yaw) * 0.08, b.y + 0.02, b.z + Math.sin(yaw) * 0.08);
        dummy.rotation.set(-tilt, yaw, (rnd() - 0.5) * 0.35, 'YXZ');
        dummy.scale.set(sc * (0.82 + rnd() * 0.3), sc, sc); dummy.updateMatrix();
        bushLeaves.push({ m: dummy.matrix.clone(), col: [0.62 + rnd() * 0.32, 0.82 + rnd() * 0.26, 0.5 + rnd() * 0.24] });
      }
    }
    // ferns — lighter, upright, nearer the road
    tries = 0; let fernCount = 0;
    while (fernCount < 95 && tries < 2000) {
      tries++;
      const s = rnd() * TRACK_LENGTH, side = rnd() < 0.5 ? -1 : 1;
      const lat = side * (TRACK_HALF + 2.1 + Math.pow(rnd(), 1.5) * 13);
      const p = trackPoint(s, lat); const x = p.x, z = p.z;
      if (nearestTrackInfo(x, z).dist < TRACK_HALF + 1.9) continue;
      if (poolQ(x, z) < 1.04) continue;
      if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 7.0) continue;
      if (inShowroomCorridor(x, z, 3.4)) continue;
      const y = terrainHeight(x, z);
      const n = 5 + Math.floor(rnd() * 4);
      for (let k = 0; k < n; k++) {
        const yaw = (k / n) * Math.PI * 2 + rnd() * 0.5;
        const tilt = 0.72 + rnd() * 0.42;
        const sc = 0.65 + rnd() * 0.75;
        dummy.position.set(x, y + 0.02, z);
        dummy.rotation.set(-tilt, yaw, (rnd() - 0.5) * 0.3, 'YXZ');
        dummy.scale.set(sc * 0.9, sc, sc); dummy.updateMatrix();
        fernLeaves.push({ m: dummy.matrix.clone(), col: [0.7 + rnd() * 0.25, 0.88 + rnd() * 0.18, 0.5 + rnd() * 0.22] });
      }
      fernCount++;
    }

    const bushes = new THREE.InstancedMesh(leafGeo, leafMat, bushLeaves.length);
    bushes.castShadow = true; bushes.receiveShadow = true;
    bushLeaves.forEach((l, i) => { bushes.setMatrixAt(i, l.m); tmpColor.setRGB(l.col[0], l.col[1], l.col[2]); bushes.setColorAt(i, tmpColor); });
    bushes.instanceMatrix.needsUpdate = true; if (bushes.instanceColor) bushes.instanceColor.needsUpdate = true;
    veg.add(bushes);
    const ferns = new THREE.InstancedMesh(fernGeo, fernMat, fernLeaves.length);
    ferns.castShadow = true; ferns.receiveShadow = true;
    fernLeaves.forEach((l, i) => { ferns.setMatrixAt(i, l.m); tmpColor.setRGB(l.col[0], l.col[1], l.col[2]); ferns.setColorAt(i, tmpColor); });
    ferns.instanceMatrix.needsUpdate = true; if (ferns.instanceColor) ferns.instanceColor.needsUpdate = true;
    veg.add(ferns);
  }

  /* ---- scattered rocks ---- */
  {
    const rockGeo = makeRockGeometry();
    const rockMat = new THREE.MeshStandardMaterial({ map: rockTex, color: 0xa6a391, roughness: 0.92, metalness: 0.02, flatShading: true, bumpMap: rockTex, bumpScale: 0.2 });
    const rocks = [];
    for (let i = 0; i < 130; i++) {
      const s = rnd() * TRACK_LENGTH, side = rnd() < 0.5 ? -1 : 1;
      const lat = side * (TRACK_HALF + 1.9 + Math.pow(rnd(), 1.4) * 12);
      const p = trackPoint(s, lat); const x = p.x + (rnd() - 0.5) * 1.2, z = p.z + (rnd() - 0.5) * 1.2;
      if (nearestTrackInfo(x, z).dist < TRACK_HALF + 1.7) continue;
      if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 6.5) continue;
      if (poolQ(x, z) < 1.0) continue;
      const big = rnd() < 0.13;
      const sc = big ? 0.8 + rnd() * 0.9 : 0.16 + rnd() * 0.45;
      rocks.push({ x, y: terrainHeight(x, z) + sc * 0.18, z, sx: sc * (0.9 + rnd() * 0.5), sy: sc * (0.62 + rnd() * 0.4), sz: sc * (0.9 + rnd() * 0.5), ry: rnd() * 6.3, rx: rnd() * 0.5, rz: rnd() * 0.5, shade: 0.52 + rnd() * 0.3 });
    }
    // extra shoreline stones
    for (let i = 0; i < 28; i++) {
      const a = rnd() * Math.PI * 2, q = 1.0 + rnd() * 0.12;
      const x = LAGOON.x + Math.cos(a) * LAGOON.rx * q, z = LAGOON.z + Math.sin(a) * LAGOON.rz * q;
      if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 6.5) continue;
      if (inShowroomCorridor(x, z, 3.0)) continue;
      const sc = 0.18 + rnd() * 0.5;
      rocks.push({ x, y: terrainHeight(x, z) + sc * 0.15, z, sx: sc * 1.3, sy: sc * 0.65, sz: sc * 1.1, ry: rnd() * 6.3, rx: rnd() * 0.3, rz: rnd() * 0.3, shade: 0.48 + rnd() * 0.3 });
    }
    const inst = new THREE.InstancedMesh(rockGeo, rockMat, rocks.length);
    inst.castShadow = true; inst.receiveShadow = true;
    rocks.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z); dummy.rotation.set(r.rx, r.ry, r.rz); dummy.scale.set(r.sx, r.sy, r.sz); dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      tmpColor.setHSL(0.2 + rnd() * 0.08, 0.08 + rnd() * 0.1, r.shade); inst.setColorAt(i, tmpColor);
    });
    inst.instanceMatrix.needsUpdate = true; if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    scene.add(inst);
  }

  /* ---- wildflowers ---- */
  {
    const petal = new THREE.SphereGeometry(1, 6, 5);
    const p0 = petal.clone().applyMatrix4(new THREE.Matrix4().makeScale(0.05, 0.075, 0.025).setPosition(0, 0.065, 0));
    const p1 = p0.clone().applyMatrix4(new THREE.Matrix4().makeRotationZ(1.256));
    const p2 = p0.clone().applyMatrix4(new THREE.Matrix4().makeRotationZ(2.513));
    const p3 = p0.clone().applyMatrix4(new THREE.Matrix4().makeRotationZ(3.769));
    const p4 = p0.clone().applyMatrix4(new THREE.Matrix4().makeRotationZ(5.026));
    const c0 = petal.clone().applyMatrix4(new THREE.Matrix4().makeScale(0.045, 0.045, 0.035).setPosition(0, 0, 0.03));
    const toNI = g => g.index ? g.toNonIndexed() : g;
    const flowerGeo = mergeGeometries([toNI(p0), toNI(p1), toNI(p2), toNI(p3), toNI(p4), toNI(c0)], false);
    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0, emissive: 0x221100, emissiveIntensity: 0.12 });
    const spots = [];
    const palette = [0xff5f8a, 0xffd34d, 0xc388ff, 0xff8a4c, 0xfff2e0, 0x6fc4ff];
    for (let i = 0; i < 90; i++) {
      const s = rnd() * TRACK_LENGTH, side = rnd() < 0.5 ? -1 : 1;
      const lat = side * (TRACK_HALF + 2.2 + rnd() * 10), p = trackPoint(s, lat);
      const x = p.x, z = p.z;
      if (nearestTrackInfo(x, z).dist < TRACK_HALF + 2.0) continue;
      if (poolQ(x, z) < 1.02) continue;
      if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 6.5) continue;
      if (inShowroomCorridor(x, z, 2.6)) continue;
      const cnt = 1 + Math.floor(rnd() * 3);
      for (let k = 0; k < cnt; k++) {
        spots.push({ x: x + (rnd() - 0.5) * 1.1, z: z + (rnd() - 0.5) * 1.1, y: terrainHeight(x, z) + 0.08 + rnd() * 0.14, s: 0.6 + rnd() * 0.75, c: palette[Math.floor(rnd() * palette.length)] });
      }
    }
    // extra flowers near the lagoon shore and showroom edges
    for (let i = 0; i < 36; i++) {
      const a = rnd() * Math.PI * 2, q = 1.1 + rnd() * 0.16;
      const x = LAGOON.x + Math.cos(a) * LAGOON.rx * q, z = LAGOON.z + Math.sin(a) * LAGOON.rz * q;
      if (Math.hypot(x - PAD_POS.x, z - PAD_POS.z) < 5.8) continue;
      spots.push({ x, z, y: terrainHeight(x, z) + 0.12, s: 0.65 + rnd() * 0.7, c: palette[Math.floor(rnd() * palette.length)] });
    }
    const inst = new THREE.InstancedMesh(flowerGeo, flowerMat, spots.length);
    inst.castShadow = false; inst.receiveShadow = false;
    spots.forEach((f, i) => {
      dummy.position.set(f.x, f.y, f.z);
      dummy.rotation.set(-Math.PI / 2 + (rnd() - 0.5) * 0.7, 0, rnd() * 6.3);
      dummy.scale.setScalar(f.s); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix);
      inst.setColorAt(i, tmpColor.setHex(f.c));
    });
    inst.instanceMatrix.needsUpdate = true; if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    scene.add(inst);
  }

  /* ---- distant mountains / hills ---- */
  {
    const mountMat = new THREE.MeshStandardMaterial({ color: 0x31584b, roughness: 1, flatShading: false });
    const mtns = new THREE.Group();
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + rnd() * 0.2;
      const rad = 205 + rnd() * 78;
      const h = 34 + rnd() * 46;
      const geo = new THREE.ConeGeometry(38 + rnd() * 38, h, 7, 3);
      const m = new THREE.Mesh(geo, mountMat);
      m.position.set(Math.cos(a) * rad, h / 2 - 4, Math.sin(a) * rad);
      m.rotation.y = rnd() * 6.3;
      m.scale.z = 0.7 + rnd() * 0.5;
      mtns.add(m);
    }
    scene.add(mtns);
  }

  /* ================================================================== */
  /*  PARTICLES, BUTTERFLIES, FALLING LEAVES                             */
  /* ================================================================== */
  // fireflies / pollen
  const pollenCount = 260;
  const pollenPos = new Float32Array(pollenCount * 3);
  const pollenSeed = [];
  for (let i = 0; i < pollenCount; i++) {
    const nearPool = i < 150;
    const x = nearPool ? -34 + rnd() * 62 : -60 + rnd() * 150;
    const z = nearPool ? -4 + rnd() * 48 : -40 + rnd() * 110;
    const y = 0.5 + rnd() * (nearPool ? 5.5 : 9);
    pollenPos[i * 3] = x; pollenPos[i * 3 + 1] = y; pollenPos[i * 3 + 2] = z;
    pollenSeed.push({ x, y, z, ph: rnd() * 20, sp: 0.2 + rnd() * 0.4, amp: 0.3 + rnd() * 0.8 });
  }
  const pollenGeo = new THREE.BufferGeometry();
  pollenGeo.setAttribute('position', new THREE.BufferAttribute(pollenPos, 3));
  const pollenMat = new THREE.PointsMaterial({ map: pollenTex, color: 0xffefb0, size: 0.3, sizeAttenuation: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending });
  const pollen = new THREE.Points(pollenGeo, pollenMat);
  pollen.frustumCulled = false;
  scene.add(pollen);

  // butterflies
  const butterflies = [];
  {
    const wingGeo = new THREE.CircleGeometry(0.14, 8, 0, Math.PI);
    const cols = [0x4fc3ff, 0xff9f43, 0xffe15a, 0xd98bff, 0x7df2c7, 0xff7e6e];
    const centers = [[-4, 22], [3, 16], [-10, 11], [-22, 19], [7, 27], [-29, 8], [18, 16], [2, 6], [-6, 33], [-18, 30], [22, 30], [14, 6]];
    for (let i = 0; i < centers.length; i++) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: cols[i % cols.length], side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
      const wl = new THREE.Mesh(wingGeo, mat); wl.rotation.z = Math.PI / 2; wl.scale.set(1, 1.35, 1);
      const wr = new THREE.Mesh(wingGeo, mat); wr.rotation.z = -Math.PI / 2; wr.scale.set(1, 1.35, 1);
      const bodyB = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.12, 3, 6), new THREE.MeshBasicMaterial({ color: 0x2d2118 }));
      bodyB.rotation.x = Math.PI / 2;
      g.add(wl, wr, bodyB);
      const [cx, cz] = centers[i];
      g.position.set(cx, terrainHeight(cx, cz) + 1.5 + rnd() * 1.6, cz);
      g.userData = { wl, wr, cx, cz, cy: g.position.y, ph: rnd() * 20, rad: 1.2 + rnd() * 2.2, sp: 0.5 + rnd() * 0.6, phase2: rnd() * 20 };
      scene.add(g); butterflies.push(g);
    }
  }

  // drifting leaves (instanced small quads)
  const falling = { count: 26, inst: null, data: [] };
  {
    const geo = new THREE.PlaneGeometry(0.22, 0.12);
    // curl the leaf slightly
    const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, (p.getX(i) * 1.6) ** 2 * 0.8);
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ color: 0x8fb04a, roughness: 0.8, side: THREE.DoubleSide });
    falling.inst = new THREE.InstancedMesh(geo, mat, falling.count);
    falling.inst.castShadow = false; falling.inst.frustumCulled = false;
    const palette = [0x9ab84c, 0xc7a33c, 0x6f9a3c, 0xd07f3a, 0xa5c65a];
    for (let i = 0; i < falling.count; i++) {
      falling.data.push({ ox: (rnd() - 0.5) * 34, oy: (rnd() - 0.5) * 14, oz: (rnd() - 0.5) * 34, ph: rnd() * 20, sp: 0.5 + rnd() * 0.7, spin: 0.6 + rnd() * 1.6, fall: 0.55 + rnd() * 0.7, sw: 0.8 + rnd() * 1.2 });
      falling.inst.setColorAt(i, tmpColor.setHex(palette[i % palette.length]));
    }
    if (falling.inst.instanceColor) falling.inst.instanceColor.needsUpdate = true;
    scene.add(falling.inst);
  }

  /* ================================================================== */
  /*  PER-FRAME ANIMATION                                                */
  /* ================================================================== */
  const leafDummy = new THREE.Object3D();

  function update(dt, time, camera) {
    // waterfall flow
    waterfallTex1.offset.y += dt * 0.62;
    waterfallTex2.offset.y += dt * 0.92;
    // pool ripples
    waterNormalPool.offset.x += dt * 0.012;
    waterNormalPool.offset.y += dt * 0.017;
    waterNormalPud.offset.x = Math.sin(time * 0.3) * 0.05;
    // flames
    for (const f of flames) {
      const n = Math.sin(time * 9.5 + f.phase) * 0.5 + Math.sin(time * 13.7 + f.phase * 1.7) * 0.35;
      f.sprite.scale.set(f.baseScale[0] * (0.92 + n * 0.12), f.baseScale[1] * (0.9 + n * 0.16), 1);
      f.sprite.material.opacity = 0.82 + n * 0.14;
      f.glow.material.opacity = 0.5 + n * 0.12;
      if (f.light) f.light.intensity = 18 + n * 5;
    }
    // mist drifting
    for (const s of mistSprites) {
      const u = s.userData;
      if (u) {
        const n = Math.sin(time * u.speed + u.phase);
        s.position.x = u.baseX + n * 0.8;
        s.position.z = u.baseZ + Math.cos(time * u.speed * 0.8 + u.phase) * 0.8;
        s.position.y = u.baseY + Math.sin(time * 0.6 + u.phase) * 0.3;
        s.material.opacity = 0.22 + 0.1 * (0.5 + 0.5 * Math.sin(time * 0.9 + u.phase));
        const sc = u.baseScale * (0.94 + 0.08 * Math.sin(time * 0.7 + u.phase));
        s.scale.set(sc, sc * 0.62, 1);
      }
    }
    // pollen drift
    const arr = pollenGeo.attributes.position.array;
    for (let i = 0; i < pollenCount; i++) {
      const s = pollenSeed[i];
      arr[i * 3] = s.x + Math.sin(time * s.sp + s.ph) * s.amp;
      arr[i * 3 + 1] = s.y + Math.sin(time * s.sp * 0.7 + s.ph * 1.3) * 0.5;
      arr[i * 3 + 2] = s.z + Math.cos(time * s.sp * 0.8 + s.ph) * s.amp;
    }
    pollenGeo.attributes.position.needsUpdate = true;
    pollenMat.opacity = 0.68 + 0.18 * Math.sin(time * 1.4);

    // butterflies
    for (const b of butterflies) {
      const u = b.userData;
      const t = time * u.sp + u.ph;
      b.position.x = u.cx + Math.sin(t) * u.rad + Math.sin(t * 2.3) * 0.35;
      b.position.z = u.cz + Math.cos(t * 0.8 + 0.5) * u.rad * 0.8;
      b.position.y = u.cy + Math.sin(t * 1.7 + u.phase2) * 0.5;
      b.rotation.y = t * 1.2 + 0.5;
      const flap = Math.sin(time * 15 * u.sp + u.ph) * 0.85;
      u.wl.rotation.y = flap; u.wr.rotation.y = -flap;
    }

    // falling leaves drift around the camera
    if (camera) {
      const cp = camera.position;
      for (let i = 0; i < falling.count; i++) {
        const d = falling.data[i];
        const t = time;
        const x = cp.x + ((d.ox + Math.sin(t * d.sp + d.ph) * 3 + t * 0.5 + 17) % 34 + 34) % 34 - 17;
        const z = cp.z + ((d.oz + Math.cos(t * d.sp * 0.8 + d.ph) * 3 + 17) % 34 + 34) % 34 - 17;
        const y = ((d.oy - t * d.fall + 30) % 14 + 14) % 14 + Math.max(0.2, cp.y - 8);
        leafDummy.position.set(x, y, z);
        leafDummy.rotation.set(t * d.spin + d.ph, t * d.spin * 0.7 + d.ph, Math.sin(t * d.sp + d.ph) * 0.9);
        leafDummy.scale.setScalar(0.8 + d.sw * 0.35);
        leafDummy.updateMatrix();
        falling.inst.setMatrixAt(i, leafDummy.matrix);
      }
      falling.inst.instanceMatrix.needsUpdate = true;
    }
  }

  // two subtle light shafts near the waterfall (additive cones, no depth write)
  const rays = [];
  {
    const rayMat = new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.055, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    for (const [x, z, ry, w, h] of [[-26, 10, 0.25, 7, 20], [-18, 20, -0.35, 9, 22], [8, 12, 0.1, 6, 18]]) {
      const geo = new THREE.ConeGeometry(w * 0.18, h, 6, 1, true);
      const m = new THREE.Mesh(geo, rayMat);
      m.position.set(x, h / 2 + 4, z);
      m.rotation.z = ry; m.rotation.x = 0.15;
      m.renderOrder = 4;
      scene.add(m); rays.push(m);
    }
  }

  return {
    update, setSunTarget, terrainHeight, PAD_TOP, pad: PAD_POS,
    sun, hemi, sunOffset: SUN_OFFSET
  };
}
