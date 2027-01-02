// AURA DRIVE — procedural environments for the three locations.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  makeRoadTexture, makeGroundTexture, makeBuildingMaterial, makeNeonSign,
  makeGlowTexture, makeLightPoolTexture, canvasTexture,
} from './textures.js';
import { Track, buildRoadMeshes, buildStartGate } from './track.js';

const TAU = Math.PI * 2;

export const TRACK_CFG = {
  alpine: {
    id: 'alpine', R: 150,
    harmonics: [[0.17, 2, 0.5], [0.11, 3, 1.9], [0.055, 5, 0.4]],
    scaleX: 1.08, scaleZ: 0.96,
    roadHalf: 5.6, shoulder: 2.1,
    roadSurface: { grip: 1.0, roll: 0, offRoad: 0, rumble: 0 },
    shoulderSurface: { grip: 0.78, roll: 0.06, offRoad: 0.55, rumble: 0.55 },
  },
  neon: {
    id: 'neon', R: 122,
    harmonics: [[0.15, 2, 2.3], [0.10, 3, 0.2], [0.075, 4, 1.2]],
    scaleX: 1.12, scaleZ: 0.95,
    roadHalf: 6.4, shoulder: 2.4,
    roadSurface: { grip: 0.9, roll: 0, offRoad: 0, rumble: 0.04 },
    shoulderSurface: { grip: 0.84, roll: 0.012, offRoad: 0.15, rumble: 0.22 },
  },
  desert: {
    id: 'desert', R: 165,
    harmonics: [[0.2, 2, 1.1], [0.07, 3, 0.7], [0.045, 5, 2.1]],
    scaleX: 1.2, scaleZ: 0.86,
    roadHalf: 5.8, shoulder: 2.6,
    roadSurface: { grip: 0.97, roll: 0.006, offRoad: 0, rumble: 0.03 },
    shoulderSurface: { grip: 0.7, roll: 0.09, offRoad: 0.85, rumble: 0.75 },
  },
};

/* ------------------------------------------------------------------ */
/*  Small utilities                                                    */
/* ------------------------------------------------------------------ */

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20270102);
const rr = (a, b) => a + (b - a) * rand();
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

function scatterAround(track, { count, radius, minLat, maxLat, excludeR = 0, accept, tries = 14 }) {
  const out = [];
  let attempts = 0;
  const maxAttempts = count * tries;
  while (out.length < count && attempts < maxAttempts) {
    attempts++;
    const th = rand() * TAU;
    const rad = Math.sqrt(rand()) * radius;
    const x = Math.cos(th) * rad, z = Math.sin(th) * rad;
    if (Math.hypot(x, z) < excludeR) continue;
    const n = track.nearest(x, z);
    const a = Math.abs(n.lat);
    if (a < minLat || a > maxLat) continue;
    if (accept && !accept(x, z, n, a)) continue;
    out.push({ x, z, lat: n.lat, i: n.i, sample: n.s });
  }
  return out;
}

function setInstances(mesh, items) {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  items.forEach((it, i) => {
    p.set(it.x, it.y ?? 0, it.z);
    q.setFromAxisAngle(up, it.ry ?? 0);
    const sc = it.s ?? 1;
    s.set(it.sx ?? sc, it.sy ?? sc, it.sz ?? sc);
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
    if (it.color) mesh.setColorAt(i, it.color);
  });
  mesh.count = items.length;
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  return mesh;
}

function std(color, roughness = 0.85, metalness = 0.05, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function makeGateTextures(accent = '#ffb45f') {
  const gate = canvasTexture(1024, 192, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(8,10,16,0.92)';
    ctx.beginPath(); ctx.roundRect(4, 4, w - 8, h - 8, 16); ctx.fill();
    ctx.strokeStyle = accent; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(10, 10, w - 20, h - 20, 12); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 76px Unbounded, Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = accent; ctx.shadowBlur = 22;
    ctx.fillText('AURA DRIVE', w / 2, h * 0.42);
    ctx.shadowBlur = 0;
    ctx.font = '600 30px Manrope, Arial, sans-serif';
    ctx.fillStyle = accent;
    ctx.fillText('С Т А Р Т   ·   Ф І Н І Ш', w / 2, h * 0.76);
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
  const checker = canvasTexture(512, 64, (ctx, w, h) => {
    const n = 16, m = 2;
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
      ctx.fillStyle = (x + y) % 2 ? '#f2f2f2' : '#101010';
      ctx.fillRect(x * (w / n), y * (h / m), w / n + 1, h / m + 1);
    }
  }, { wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping });
  return { gate, checker };
}

function makeSky(cfg, stars = false) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uTop: { value: new THREE.Color(cfg.top) },
      uHorizon: { value: new THREE.Color(cfg.horizon) },
      uBottom: { value: new THREE.Color(cfg.bottom) },
      uSunDir: { value: cfg.sunDir.clone().normalize() },
      uSunColor: { value: new THREE.Color(cfg.sunColor) },
      uGlow: { value: cfg.glow ?? 0.4 },
      uSunSize: { value: cfg.sunSize ?? 0.9993 },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uBottom;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uGlow; uniform float uSunSize;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0) * 1.6, 0.62));
        col = mix(col, uBottom, smoothstep(0.0, -0.28, h));
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunColor * (pow(sd, 5.0) * uGlow * 0.55);
        col += uSunColor * smoothstep(uSunSize, uSunSize + 0.0007, sd) * 1.7;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1100, 32, 20), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  if (stars) {
    const r = mulberry32(77);
    const n = 700;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const th = r() * TAU, ph = Math.acos(0.08 + r() * 0.92);
      const R = 950;
      pos[i * 3] = Math.sin(ph) * Math.cos(th) * R;
      pos[i * 3 + 1] = Math.cos(ph) * R;
      pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * R;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pm = new THREE.PointsMaterial({
      color: 0xcfe0ff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.85,
      depthWrite: false, fog: false, toneMapped: false,
    });
    const starsMesh = new THREE.Points(g, pm);
    starsMesh.frustumCulled = false;
    mesh.add(starsMesh);
  }
  return mesh;
}

function makeEnvMap(renderer, pal) {
  const s = new THREE.Scene();
  const add = (w, h, d, x, y, z, hex, k = 1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) }));
    m.position.set(x, y, z);
    s.add(m);
  };
  add(40, 0.2, 40, 0, 14, 0, pal.top, 4.5);
  add(0.2, 16, 40, -16, 5, 0, pal.sideA, 3.2);
  add(40, 14, 0.2, 0, 4, -17, pal.front, 3.6);
  add(40, 12, 0.2, 0, 4, 17, pal.sideB, 2.4);
  add(40, 0.2, 40, 0, -4, 0, pal.ground, 1.0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const tex = pmrem.fromScene(s, 0.03).texture;
  pmrem.dispose();
  s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
  return tex;
}

function setupSun(scene, color, intensity, sunDir, shadowSpan = 42) {
  const sun = new THREE.DirectionalLight(color, intensity);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const cam = sun.shadow.camera;
  cam.left = -shadowSpan; cam.right = shadowSpan;
  cam.top = shadowSpan; cam.bottom = -shadowSpan;
  cam.near = 25; cam.far = 260;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.035;
  sun.position.copy(sunDir).multiplyScalar(110);
  scene.add(sun);
  scene.add(sun.target);
  return sun;
}

function makeMesaGeometry(radius, height, seed, segs = 9) {
  const g = new THREE.CylinderGeometry(radius * 0.72, radius, height, segs, 5);
  const p = g.attributes.position;
  const r = mulberry32(seed);
  const p1 = r() * TAU, p2 = r() * TAU;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ang = Math.atan2(z, x);
    const rad = Math.hypot(x, z);
    if (rad < 1e-4) continue;
    const k = 1 + 0.12 * Math.sin(ang * 3 + p1 + y * 0.05) + 0.08 * Math.sin(ang * 5 + p2 - y * 0.08);
    p.setXYZ(i, x * k, y + height / 2, z * k);
  }
  // Sedimentary strata: banded vertex colours that multiply the rock tint.
  const colors = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const ang = Math.atan2(z, x);
    const y01 = Math.max(0, Math.min(1, (y + height / 2) / height));
    const wob = 0.5 + 0.5 * Math.sin(ang * 2.3 + seed * 0.7);
    const band = 0.5 + 0.5 * Math.sin(y01 * height * 0.42 + seed * 1.3 + wob * 2.2);
    const fine = 0.5 + 0.5 * Math.sin(y01 * height * 1.35 + seed * 0.4);
    const v = 0.58 + 0.26 * band + 0.12 * fine;
    colors[i * 3] = v;
    colors[i * 3 + 1] = v * (0.9 + 0.08 * band);
    colors[i * 3 + 2] = v * (0.82 + 0.1 * fine);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

/* ------------------------------------------------------------------ */
/*  ALPINE PASS                                                        */
/* ------------------------------------------------------------------ */

function buildAlpine(renderer, track) {
  const scene = new THREE.Scene();
  const fogCol = 0xd99a6e;
  scene.fog = new THREE.Fog(fogCol, 140, 900);
  scene.background = new THREE.Color(fogCol);
  scene.environment = makeEnvMap(renderer, { top: 0x7fa6ff, sideA: 0xffb56b, sideB: 0x8bc4e8, front: 0xffc27d, ground: 0x4a5a34 });
  scene.environmentIntensity = 0.6;

  const sunDir = new THREE.Vector3(0.52, 0.27, -0.81).normalize();
  const sky = makeSky({ top: 0x1c3f7d, horizon: 0xf4a45f, bottom: 0xa95638, sunDir, sunColor: 0xffd9a0, glow: 0.62, sunSize: 0.9992 });
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xbcd4ff, 0x6a4f36, 0.62));
  const sun = setupSun(scene, 0xffc68c, 2.35, sunDir);

  // Ground
  const groundTex = makeGroundTexture('alpine');
  groundTex.repeat.set(150, 150);
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(950, 64),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.96, metalness: 0.0, color: 0x9fae90 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.03;
  ground.receiveShadow = true;
  scene.add(ground);

  // Lake in the middle of the loop
  const lake = new THREE.Mesh(
    new THREE.CircleGeometry(54, 64),
    new THREE.MeshStandardMaterial({ color: 0x1f6e86, roughness: 0.05, metalness: 0.55, envMapIntensity: 1.7 })
  );
  lake.rotation.x = -Math.PI / 2;
  lake.position.y = 0.01;
  scene.add(lake);
  const shore = new THREE.Mesh(
    new THREE.RingGeometry(53, 61, 64),
    std(0xb6a478, 1.0, 0.0)
  );
  shore.rotation.x = -Math.PI / 2;
  shore.position.y = 0.008;
  scene.add(shore);

  // Rolling hills around the circuit
  {
    const r = mulberry32(5);
    const geos = new THREE.SphereGeometry(1, 20, 12);
    const mats = [std(0x4b6a43, 0.95), std(0x56744a, 0.95), std(0x3f5c3a, 0.95)];
    for (let i = 0; i < 18; i++) {
      const th = (i / 18) * TAU + r() * 0.2;
      const rad = 285 + r() * 80;
      const s = 55 + r() * 55;
      const hill = new THREE.Mesh(geos, mats[i % 3]);
      hill.position.set(Math.cos(th) * rad, -10 - r() * 8, Math.sin(th) * rad);
      hill.scale.set(s, s * (0.5 + r() * 0.25), s * (0.8 + r() * 0.4));
      scene.add(hill);
    }
    // Snow-capped peaks
    const peakMat = new THREE.MeshStandardMaterial({ color: 0x5c6377, roughness: 0.95, flatShading: true });
    const snowMat = new THREE.MeshStandardMaterial({ color: 0xf2f5fa, roughness: 0.85, flatShading: true });
    for (let i = 0; i < 14; i++) {
      const th = (i / 14) * TAU + r() * 0.3;
      const rad = 540 + r() * 130;
      const R = 95 + r() * 70, H = 150 + r() * 100;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(R, H, 7), peakMat);
      peak.position.set(Math.cos(th) * rad, H / 2 - 8, Math.sin(th) * rad);
      peak.rotation.y = r() * TAU;
      scene.add(peak);
      const capH = H * 0.36;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(R * 0.37 + 3, capH, 7), snowMat);
      cap.position.set(peak.position.x, H - capH / 2 - 8, peak.position.z);
      cap.rotation.y = peak.rotation.y;
      scene.add(cap);
    }
  }

  // Pine forest
  {
    const spots = scatterAround(track, {
      count: 340, radius: 330, minLat: 13.5, maxLat: 85, excludeR: 64,
      accept: (x, z) => Math.hypot(x, z) > 66,
    });
    const trunkGeo = new THREE.CylinderGeometry(0.2, 0.3, 2.2, 7);
    trunkGeo.translate(0, 1.1, 0);
    const c1 = new THREE.ConeGeometry(1.95, 3.1, 8); c1.translate(0, 2.8, 0);
    const c2 = new THREE.ConeGeometry(1.5, 2.7, 8); c2.translate(0, 4.1, 0);
    const c3 = new THREE.ConeGeometry(0.95, 2.3, 8); c3.translate(0, 5.45, 0);
    const foliageGeo = mergeGeometries([c1, c2, c3], false);
    const trunkMat = std(0x4b3527, 0.95);
    const folMat = std(0xc9d6c4, 0.92);
    const r = mulberry32(31);
    const items = spots.map((s) => ({
      x: s.x, z: s.z, ry: r() * TAU, s: 0.75 + r() * 0.8,
      color: new THREE.Color().setHSL(0.31 + r() * 0.045, 0.36 + r() * 0.14, 0.2 + r() * 0.1, THREE.SRGBColorSpace),
    }));
    const trunks = setInstances(new THREE.InstancedMesh(trunkGeo, trunkMat, items.length), items);
    const foliage = setInstances(new THREE.InstancedMesh(foliageGeo, folMat, items.length), items);
    trunks.castShadow = true; foliage.castShadow = true; foliage.receiveShadow = true;
    scene.add(trunks, foliage);
  }

  // Boulders near the barriers
  {
    const spots = scatterAround(track, { count: 60, radius: 320, minLat: 9.8, maxLat: 18 });
    const r = mulberry32(44);
    const geo = new THREE.DodecahedronGeometry(0.8, 0);
    const items = spots.map((s) => ({
      x: s.x, y: 0.25 + r() * 0.2, z: s.z, ry: r() * TAU, sx: 0.7 + r() * 1.2, sy: 0.6 + r() * 0.8, sz: 0.7 + r() * 1.2,
    }));
    const rocks = setInstances(new THREE.InstancedMesh(geo, std(0x777d86, 0.95, 0.02, { flatShading: true }), items.length), items);
    rocks.castShadow = true;
    scene.add(rocks);
  }

  // Alpine chalets
  {
    const spots = scatterAround(track, { count: 9, radius: 280, minLat: 17, maxLat: 40 });
    const bodyGeo = new THREE.BoxGeometry(7.5, 4.8, 6.4);
    const roofGeo = new THREE.ConeGeometry(6.2, 3.4, 4);
    const bodyMat = std(0xe0d2b6, 0.9);
    const roofMat = std(0x7a3a28, 0.85);
    const woodMat = std(0x53341f, 0.9);
    spots.forEach((s) => {
      const g = new THREE.Group();
      g.position.set(s.x, 0, s.z);
      g.rotation.y = rand() * TAU;
      const b = new THREE.Mesh(bodyGeo, bodyMat); b.position.y = 2.4; b.castShadow = true; b.receiveShadow = true; g.add(b);
      const rf = new THREE.Mesh(roofGeo, roofMat); rf.position.y = 6.4; rf.rotation.y = Math.PI / 4; rf.scale.set(1.25, 1, 1.08); rf.castShadow = true; g.add(rf);
      const base = new THREE.Mesh(new THREE.BoxGeometry(7.7, 0.8, 6.6), woodMat); base.position.y = 0.4; g.add(base);
      scene.add(g);
    });
  }

  const tex = {
    road: makeRoadTexture('alpine', 8),
    ground: makeGroundTexture('alpine'),
    ...makeGateTextures('#ffb45f'),
    lightPool: makeLightPoolTexture('rgba(255,205,140,1)'),
  };
  scene.add(buildRoadMeshes(track, tex, 'alpine'));
  scene.add(buildStartGate(track, 'alpine', 0xffb45f, tex));

  return {
    theme: 'alpine',
    scene, track, sun, sunDir,
    headlightIntensity: 40,
    exposure: 0.98,
    update(dt, t, carPos, camera, physics) {
      sky.position.copy(camera.position);
      sun.position.set(carPos.x + sunDir.x * 110, sunDir.y * 110, carPos.z + sunDir.z * 110);
      sun.target.position.set(carPos.x, 0, carPos.z);
      sun.target.updateMatrixWorld();
    },
  };
}

/* ------------------------------------------------------------------ */
/*  NEON HARBOR                                                        */
/* ------------------------------------------------------------------ */

const NEON_TEXTS = [
  ['AURA', '#52e5ff', '#ff3ea5'], ['DRIVE', '#ff3ea5', '#52e5ff'], ['НЕОН', '#52e5ff', '#b98cff'],
  ['ГАВАНЬ', '#ffb84d', '#ff3ea5'], ['VOLT', '#b6ff5c', '#52e5ff'], ['КІБЕР', '#b98cff', '#ff3ea5'],
  ['24/7', '#ff6a3d', '#ffd84d'], ['NIGHT', '#52e5ff', '#ff3ea5'], ['МОТОР', '#ff3ea5', '#ffb84d'],
  ['ХВИЛЯ', '#52e5ff', '#ffffff'], ['TURBO', '#ffd84d', '#ff6a3d'], ['СІТІ', '#ff3ea5', '#52e5ff'],
];

function buildNeon(renderer, track) {
  const scene = new THREE.Scene();
  const fogCol = 0x070a18;
  scene.fog = new THREE.Fog(fogCol, 55, 330);
  scene.background = new THREE.Color(fogCol);
  scene.environment = makeEnvMap(renderer, { top: 0x3b4c8f, sideA: 0x2bb8ff, sideB: 0x6a58e0, front: 0x4f7cff, ground: 0x0b0e18 });
  scene.environmentIntensity = 0.85;

  const sunDir = new THREE.Vector3(-0.36, 0.56, -0.75).normalize();
  const sky = makeSky({ top: 0x03040d, horizon: 0x1c1148, bottom: 0x05060f, sunDir, sunColor: 0xa9c2ff, glow: 0.2, sunSize: 0.99955 }, true);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0x5d70c0, 0x14121f, 0.62));
  const sun = setupSun(scene, 0x8ea8ff, 0.5, sunDir);

  // Wet city ground
  const groundTex = makeGroundTexture('neon');
  groundTex.repeat.set(130, 130);
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(950, 64),
    new THREE.MeshStandardMaterial({ map: groundTex, color: 0x9aa2b8, roughness: 0.6, metalness: 0.04, envMapIntensity: 0.3 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.025;
  ground.receiveShadow = true;
  scene.add(ground);

  // Harbor basin in the eye of the loop
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(46, 64),
    new THREE.MeshStandardMaterial({ color: 0x040a18, roughness: 0.06, metalness: 0.92, envMapIntensity: 1.9 })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.012;
  scene.add(water);
  const quay = new THREE.Mesh(new THREE.RingGeometry(45.5, 55, 64), std(0x262b3a, 0.45, 0.4));
  quay.rotation.x = -Math.PI / 2;
  quay.position.y = 0.02;
  scene.add(quay);
  // Glowing marker buoys on the basin
  {
    const glowTex = makeGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0.32)');
    const cols = [0x52e5ff, 0xff4fc3, 0xffd166, 0x8f7bff];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + 0.3;
      const col = cols[i % cols.length];
      const buoy = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 10), new THREE.MeshBasicMaterial({ color: col, toneMapped: false }));
      buoy.position.set(Math.cos(a) * 40, 0.8, Math.sin(a) * 40);
      scene.add(buoy);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      sp.position.copy(buoy.position);
      sp.scale.set(9, 9, 1);
      scene.add(sp);
    }
  }

  // Building materials
  const bMats = [];
  for (let i = 0; i < 10; i++) bMats.push(makeBuildingMaterial(i * 3 + 1, i % 4));
  const roofMat = std(0x121624, 0.6, 0.4);
  const glowTex = makeGlowTexture('rgba(215,245,255,1)', 'rgba(90,170,255,0.35)');
  const signMats = [];

  const makeTower = (w, h, d, mat, signIdx) => {
    const g = new THREE.Group();
    const geo = new THREE.BoxGeometry(w, h, d);
    const uv = geo.attributes.uv;
    const ru = Math.max(1, Math.round(w / 8));
    const rv = Math.max(1, Math.round(h / 13));
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * ru, uv.getY(i) * rv);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = h / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    g.add(mesh);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.55, d + 0.6), roofMat);
    roof.position.y = h + 0.27;
    g.add(roof);
    if (h > 55) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 9, 6), roofMat);
      mast.position.y = h + 4.8;
      g.add(mast);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3b30, toneMapped: false }));
      lamp.position.y = h + 9.3;
      g.add(lamp);
    }
    g.userData = { w, d, h, signIdx };
    return g;
  };

  // Facade signs facing the road
  const addSign = (tower, dir, opts = {}) => {
    const { w, d, h } = tower.userData;
    const [text, a, b] = pick(NEON_TEXTS);
    const vertical = !!opts.vertical;
    const tex = makeNeonSign(text, a, b, { vertical });
    const aspect = tex.userData.aspect;
    let sw, sh;
    if (vertical) { sh = Math.min(h * 0.42, 9.5); sw = sh * aspect; }
    else { sw = Math.min((Math.abs(dir.x) > Math.abs(dir.z) ? d : w) * 0.82, 10.5); sh = sw / aspect; }
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: THREE.DoubleSide, depthWrite: false });
    signMats.push(mat);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), mat);
    const ext = (Math.abs(dir.x) * w + Math.abs(dir.z) * d) / 2 + 0.22;
    const y = opts.y ?? (3.4 + rand() * Math.max(2, h * 0.42));
    sign.position.set(tower.position.x + dir.x * ext, y, tower.position.z + dir.z * ext);
    sign.rotation.y = Math.atan2(dir.x, dir.z);
    scene.add(sign);
  };

  // Buildings lining both sides of the circuit
  const step = 16;
  const sideCount = { '-1': 0, '1': 0 };
  for (let i = 0; i < track.N; i += step) {
    const s = track.samples[i];
    for (const side of [-1, 1]) {
      // leave the start straight a little open
      const dStart = Math.min(i, track.N - i);
      if (dStart < 12) continue;
      if (rand() < 0.12) continue;
      sideCount[side]++;
      const w = rr(11, 22), d = rr(10, 18), h = rand() < 0.24 ? rr(58, 96) : rr(18, 54);
      const off = track.barrier + 6.5 + rand() * 9 + d / 2;
      const x = s.x + s.rx * side * off;
      const z = s.z + s.rz * side * off;
      const tower = makeTower(w, h, d, pick(bMats));
      tower.position.set(x, 0, z);
      scene.add(tower);
      if (rand() < 0.72) {
        // face the road: direction from the building toward its road sample
        const dir = new THREE.Vector3(s.x - x, 0, s.z - z).normalize();
        addSign(tower, dir, { vertical: rand() < 0.24 });
      }
    }
  }

  // Second row skyline towers outside the ring
  {
    const spots = scatterAround(track, { count: 22, radius: 250, minLat: 32, maxLat: 78 });
    spots.forEach((sp) => {
      const w = rr(15, 24), d = rr(14, 22), h = rr(48, 108);
      const tower = makeTower(w, h, d, pick(bMats));
      tower.position.set(sp.x, 0, sp.z);
      scene.add(tower);
    });
    // Skyline inside the harbor (far ring)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU + 0.3;
      const rad = 74 + (i % 3) * 7;
      const w = rr(12, 19), d = rr(12, 18), h = rr(36, 82);
      const tower = makeTower(w, h, d, pick(bMats));
      tower.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad);
      scene.add(tower);
    }
  }

  // Street lamps with pools of light and glows
  {
    const stepL = 22;
    const poleGeo = new THREE.CylinderGeometry(0.07, 0.11, 7.2, 6);
    poleGeo.translate(0, 3.6, 0);
    const arms = [], heads = [], glows = [], pools = [];
    const lampCols = [0x9fe6ff, 0xffd9a8, 0x8fd0ff, 0xffa8dd];
    let idx = 0;
    for (let i = 0; i < track.N; i += stepL) {
      const s = track.samples[i];
      for (const side of [-1, 1]) {
        const baseLat = (track.barrier + 0.5) * side;
        const px = s.x + s.rx * baseLat, pz = s.z + s.rz * baseLat;
        const col = lampCols[idx++ % lampCols.length];
        arms.push({ x: s.x + s.rx * (baseLat - side * 0.95), y: 7.05, z: s.z + s.rz * (baseLat - side * 0.95), ry: s.yaw });
        heads.push({ x: s.x + s.rx * (baseLat - side * 1.9), y: 6.98, z: s.z + s.rz * (baseLat - side * 1.9), ry: s.yaw });
        glows.push({ x: s.x + s.rx * (baseLat - side * 1.9), y: 6.95, z: s.z + s.rz * (baseLat - side * 1.9), col });
        pools.push({ x: s.x + s.rx * (-side * track.roadHalf * 0.42), y: 0.055, z: s.z + s.rz * (-side * track.roadHalf * 0.42), ry: s.yaw, col });
        void px; void pz;
      }
    }
    // poles
    const poles = setInstances(new THREE.InstancedMesh(poleGeo, std(0x1b2030, 0.5, 0.6), arms.length), arms.map((a, k) => ({
      x: a.x + (a.x - heads[k].x) * 0.5, y: 0, z: a.z + (a.z - heads[k].z) * 0.5, ry: 0,
    })));
    poles.castShadow = true;
    scene.add(poles);
    scene.add(setInstances(new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.08, 2.2), std(0x1b2030, 0.5, 0.6), arms.length), arms));
    scene.add(setInstances(new THREE.InstancedMesh(new THREE.BoxGeometry(0.95, 0.16, 0.36), new THREE.MeshBasicMaterial({ color: 0xdaf2ff, toneMapped: false }), heads.length), heads));

    const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xbfe4ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    glows.forEach((g) => {
      const sp = new THREE.Sprite(glowMat);
      sp.position.set(g.x, g.y, g.z);
      sp.scale.set(5.2, 5.2, 1);
      scene.add(sp);
    });

    // Light pools on the wet road (instanced additive planes)
    const poolGeo = new THREE.PlaneGeometry(14, 20);
    poolGeo.rotateX(-Math.PI / 2);
    const poolMat = new THREE.MeshBasicMaterial({
      map: makeLightPoolTexture('rgba(140,205,255,1)'), color: 0x9ed4ff, transparent: true, opacity: 0.16,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const poolItems = pools.map((p) => ({ x: p.x, y: p.y, z: p.z, ry: p.ry }));
    const poolMesh = setInstances(new THREE.InstancedMesh(poolGeo, poolMat, poolItems.length), poolItems);
    poolMesh.renderOrder = 2;
    poolMesh.frustumCulled = false;
    scene.add(poolMesh);
  }

  // Rain
  const rain = (() => {
    const count = 1500;
    const pos = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    const r = mulberry32(909);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (r() - 0.5) * 64;
      pos[i * 3 + 1] = r() * 34;
      pos[i * 3 + 2] = (r() - 0.5) * 64;
      speed[i] = 20 + r() * 14;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xa9c6ff, size: 0.085, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    scene.add(pts);
    return { pts, pos, speed, count };
  })();

  const tex = {
    road: makeRoadTexture('neon', 8),
    ground: makeGroundTexture('neon'),
    ...makeGateTextures('#52e5ff'),
    lightPool: makeLightPoolTexture('rgba(120,215,255,1)'),
  };
  scene.add(buildRoadMeshes(track, tex, 'neon'));
  scene.add(buildStartGate(track, 'neon', 0x52e5ff, tex));

  return {
    theme: 'neon',
    scene, track, sun, sunDir,
    headlightIntensity: 120,
    exposure: 1.08,
    update(dt, t, carPos, camera, physics) {
      sky.position.copy(camera.position);
      sun.position.set(carPos.x + sunDir.x * 110, sunDir.y * 110, carPos.z + sunDir.z * 110);
      sun.target.position.set(carPos.x, 0, carPos.z);
      sun.target.updateMatrixWorld();
      // rain follows the camera
      rain.pts.position.set(camera.position.x, 0, camera.position.z);
      const p = rain.pos;
      for (let i = 0; i < rain.count; i++) {
        let y = p[i * 3 + 1] - rain.speed[i] * dt;
        if (y < 0) y += 34;
        p[i * 3 + 1] = y;
      }
      rain.pts.geometry.attributes.position.needsUpdate = true;
      // gentle neon flicker
      const flick = 0.9 + 0.1 * Math.sin(t * 23.0) * Math.sin(t * 7.3);
      if (signMats.length) signMats[0].opacity = flick;
    },
  };
}

/* ------------------------------------------------------------------ */
/*  RED CANYON                                                         */
/* ------------------------------------------------------------------ */

function buildCactusGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.3, 0.36, 3.4, 7);
  trunk.translate(0, 1.7, 0);
  parts.push(trunk);
  const armL = new THREE.CylinderGeometry(0.17, 0.19, 1.25, 6);
  armL.rotateZ(-0.45); armL.translate(-0.72, 1.75, 0);
  parts.push(armL);
  const upL = new THREE.CylinderGeometry(0.17, 0.18, 1.15, 6);
  upL.translate(-1.02, 2.45, 0);
  parts.push(upL);
  const armR = new THREE.CylinderGeometry(0.16, 0.18, 1.05, 6);
  armR.rotateZ(0.42); armR.translate(0.66, 1.45, 0);
  parts.push(armR);
  const upR = new THREE.CylinderGeometry(0.16, 0.17, 0.95, 6);
  upR.translate(0.9, 2.02, 0);
  parts.push(upR);
  const g = mergeGeometries(parts.map((p) => { const q = p.toNonIndexed(); p.dispose(); return q; }), false);
  g.computeVertexNormals();
  return g;
}

function buildDesert(renderer, track) {
  const scene = new THREE.Scene();
  const fogCol = 0xd98656;
  scene.fog = new THREE.Fog(fogCol, 110, 820);
  scene.background = new THREE.Color(fogCol);
  scene.environment = makeEnvMap(renderer, { top: 0x8058a0, sideA: 0xff9a55, sideB: 0xb86878, front: 0xffc070, ground: 0x6a2e1c });
  scene.environmentIntensity = 0.55;

  const sunDir = new THREE.Vector3(-0.5, 0.19, -0.84).normalize();
  const sky = makeSky({ top: 0x2a1c5c, horizon: 0xff9550, bottom: 0xa13c28, sunDir, sunColor: 0xffd28a, glow: 0.78, sunSize: 0.9990 });
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffd3b0, 0x5c2b1c, 0.62));
  const sun = setupSun(scene, 0xffa565, 2.35, sunDir);

  const groundTex = makeGroundTexture('desert');
  groundTex.repeat.set(160, 160);
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(950, 64),
    new THREE.MeshStandardMaterial({ map: groundTex, color: 0xffffff, roughness: 0.96, metalness: 0.0 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.03;
  ground.receiveShadow = true;
  scene.add(ground);

  // Mesas
  {
    const mats = [
      std(0xd07a52, 0.95, 0.0, { flatShading: true, vertexColors: true }),
      std(0xe08a60, 0.95, 0.0, { flatShading: true, vertexColors: true }),
      std(0xbc6644, 0.95, 0.0, { flatShading: true, vertexColors: true }),
      std(0xe6986e, 0.95, 0.0, { flatShading: true, vertexColors: true }),
    ];
    const clusterMat = std(0xc26646, 0.95, 0.0, { flatShading: true, vertexColors: true });
    // Hero cluster in the middle of the loop
    const centerSpots = [[0, 0, 26, 58], [30, 14, 14, 34], [-26, 20, 12, 26], [16, -30, 15, 38], [-22, -26, 10, 22]];
    centerSpots.forEach(([x, z, r, h], i) => {
      const m = new THREE.Mesh(makeMesaGeometry(r, h, 400 + i, 11), clusterMat);
      m.position.set(x, 0, z);
      m.castShadow = true; m.receiveShadow = true;
      scene.add(m);
    });
    // Scattered roadside mesas with minimum spacing
    const placed = [];
    const spots = scatterAround(track, {
      count: 34, radius: 335, minLat: 25, maxLat: 95, tries: 40,
      accept: (x, z) => {
        // keep the scenic center cluster clear
        if (Math.hypot(x, z) < 75) return false;
        for (const p of placed) {
          if (Math.hypot(p.x - x, p.z - z) < p.r + 16) return false;
        }
        const r = rr(6.5, 14);
        placed.push({ x, z, r });
        return true;
      },
    });
    spots.forEach((sp, i) => {
      const r = placed[i].r;
      const h = r * rr(2.0, 3.6);
      const m = new THREE.Mesh(makeMesaGeometry(r, h, 500 + i, 9), mats[i % mats.length]);
      m.position.set(sp.x, 0, sp.z);
      m.rotation.y = rand() * TAU;
      m.castShadow = true; m.receiveShadow = true;
      scene.add(m);
    });
    // Distant giant buttes ring
    const rrnd = mulberry32(123);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * TAU + rrnd() * 0.25;
      const rad = 400 + rrnd() * 120;
      const r = 45 + rrnd() * 45, h = 70 + rrnd() * 90;
      const m = new THREE.Mesh(makeMesaGeometry(r, h, 700 + i, 8), mats[i % 2]);
      m.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad);
      m.rotation.y = rrnd() * TAU;
      scene.add(m);
    }
  }

  // Cacti
  {
    const spots = scatterAround(track, { count: 105, radius: 330, minLat: 10.8, maxLat: 55 });
    const r = mulberry32(88);
    const geo = buildCactusGeometry();
    const mat = std(0x3f6b3f, 0.86);
    const items = spots.map((s) => ({
      x: s.x, z: s.z, ry: r() * TAU, s: 0.7 + r() * 0.85,
      color: new THREE.Color().setHSL(0.29 + r() * 0.04, 0.32 + r() * 0.1, 0.3 + r() * 0.09, THREE.SRGBColorSpace),
    }));
    const cacti = setInstances(new THREE.InstancedMesh(geo, mat, items.length), items);
    cacti.castShadow = true;
    scene.add(cacti);
  }

  // Rocks
  {
    const spots = scatterAround(track, { count: 170, radius: 330, minLat: 10, maxLat: 60 });
    const r = mulberry32(66);
    const items = spots.map((s) => ({
      x: s.x, y: 0.15, z: s.z, ry: r() * TAU, sx: 0.5 + r() * 1.8, sy: 0.4 + r() * 1.3, sz: 0.5 + r() * 1.8,
    }));
    const rocks = setInstances(new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.7, 0), std(0x8f4b33, 0.96, 0.0, { flatShading: true }), items.length), items);
    rocks.castShadow = true; rocks.receiveShadow = true;
    scene.add(rocks);

    const bigSpots = scatterAround(track, { count: 26, radius: 330, minLat: 11, maxLat: 20 });
    const bigItems = bigSpots.map((s) => ({
      x: s.x, y: 0.5, z: s.z, ry: r() * TAU, s: 2.0 + r() * 2.4,
    }));
    const boulders = setInstances(new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.8, 0), std(0x9a5437, 0.96, 0.0, { flatShading: true }), bigItems.length), bigItems);
    boulders.castShadow = true; boulders.receiveShadow = true;
    scene.add(boulders);
  }

  // Dry shrubs
  {
    const spots = scatterAround(track, { count: 170, radius: 330, minLat: 9.6, maxLat: 48 });
    const r = mulberry32(121);
    const items = spots.map((s) => ({
      x: s.x, y: 0.25, z: s.z, ry: r() * TAU, sx: 0.5 + r() * 0.9, sy: 0.4 + r() * 0.6, sz: 0.5 + r() * 0.9,
      color: new THREE.Color().setHSL(0.17 + r() * 0.05, 0.28 + r() * 0.12, 0.34 + r() * 0.1, THREE.SRGBColorSpace),
    }));
    const shrubs = setInstances(new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.6, 0), std(0xffffff, 0.95), items.length), items);
    scene.add(shrubs);
  }

  const tex = {
    road: makeRoadTexture('desert', 8),
    ground: makeGroundTexture('desert'),
    ...makeGateTextures('#ff7a45'),
    lightPool: makeLightPoolTexture('rgba(255,170,110,1)'),
  };
  scene.add(buildRoadMeshes(track, tex, 'desert'));
  scene.add(buildStartGate(track, 'desert', 0xff7a45, tex));

  return {
    theme: 'desert',
    scene, track, sun, sunDir,
    headlightIntensity: 55,
    exposure: 1.01,
    update(dt, t, carPos, camera, physics) {
      sky.position.copy(camera.position);
      sun.position.set(carPos.x + sunDir.x * 110, sunDir.y * 110, carPos.z + sunDir.z * 110);
      sun.target.position.set(carPos.x, 0, carPos.z);
      sun.target.updateMatrixWorld();
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Factory                                                            */
/* ------------------------------------------------------------------ */

export function createMap(id, renderer) {
  const cfg = TRACK_CFG[id] || TRACK_CFG.alpine;
  const track = new Track(cfg);
  const builder = { alpine: buildAlpine, neon: buildNeon, desert: buildDesert }[id] || buildAlpine;
  const map = builder(renderer, track);
  map.id = id;
  map.dispose = () => disposeObject(map.scene);
  return map;
}

export function disposeObject(root) {
  const seen = new Set();
  root.traverse((o) => {
    if (o.geometry && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); }
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      if (seen.has(m)) continue;
      seen.add(m);
      for (const k of ['map', 'emissiveMap', 'alphaMap', 'normalMap', 'roughnessMap']) {
        if (m[k] && m[k].dispose && !seen.has(m[k])) { seen.add(m[k]); m[k].dispose(); }
      }
      m.dispose();
    }
  });
  if (root.environment && root.environment.dispose && !seen.has(root.environment)) root.environment.dispose();
}
