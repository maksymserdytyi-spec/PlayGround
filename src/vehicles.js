import * as THREE from 'three';
import {
  getMats, makePaint, add, mesh, sphere, rounded, capsule, cylinder, torus, beam,
  extrudeProfile, sidePanel, roundedPanel, finGeometry, prepGeo, mergeGeometries, sphereGeo
} from './modelUtils.js';
import { buildHero } from './heroes.js';
import { makePlateTexture } from './textures.js';

/* ================================================================== */
/*  Wheels                                                             */
/* ================================================================== */
const wheelGeoCache = new Map();

function wheelGeos(radius, width, whitewall, tread) {
  const key = [radius, width, whitewall, tread].join('|');
  if (wheelGeoCache.has(key)) return wheelGeoCache.get(key);
  const rimR = radius * 0.63;
  // tire lathe profile: [radius, axial]
  const prof = [
    [rimR * 0.97, -width * 0.48], [rimR * 1.08, -width * 0.53], [radius * 0.82, -width * 0.53],
    [radius * 0.95, -width * 0.43], [radius * 0.995, -width * 0.28], [radius, -width * 0.1],
    [radius, width * 0.1], [radius * 0.995, width * 0.28], [radius * 0.95, width * 0.43],
    [radius * 0.82, width * 0.53], [rimR * 1.08, width * 0.53], [rimR * 0.97, width * 0.48]
  ];
  const tire = new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 30);
  tire.rotateZ(Math.PI / 2);
  tire.computeVertexNormals();
  const rim = new THREE.CylinderGeometry(rimR, rimR, width * 0.72, 26, 1, false);
  rim.rotateZ(Math.PI / 2);
  const hub = new THREE.CylinderGeometry(rimR * 0.34, rimR * 0.38, width * 0.86, 18);
  hub.rotateZ(Math.PI / 2);
  const disc = new THREE.CylinderGeometry(rimR * 0.82, rimR * 0.82, 0.035, 24);
  disc.rotateZ(Math.PI / 2);
  const sidewall = new THREE.TorusGeometry(radius * 0.83, 0.02, 6, 30);
  sidewall.rotateY(Math.PI / 2);
  let treadGeo = null;
  if (tread) {
    const geos = [];
    const n = 18;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const g = new THREE.BoxGeometry(width * 0.8, 0.03, 0.085);
      const m = new THREE.Matrix4().makeRotationX(a);
      m.setPosition(0, Math.cos(a) * (radius + 0.008), Math.sin(a) * (radius + 0.008));
      // orient the block tangent to the wheel
      const rot = new THREE.Matrix4().makeRotationX(a + Math.PI / 2);
      const pos = new THREE.Matrix4().makeTranslation(0, Math.cos(a) * (radius + 0.006), Math.sin(a) * (radius + 0.006));
      g.applyMatrix4(rot); g.applyMatrix4(pos);
      geos.push(prepGeo(g));
    }
    treadGeo = mergeGeometries(geos, false);
  }
  const out = { tire, rim, hub, disc, sidewall, treadGeo };
  wheelGeoCache.set(key, out);
  return out;
}

/** Returns a wheel group whose local X axis is the axle. Rotating spin.rotation.x rolls it. */
export function buildWheel({ radius = 0.35, width = 0.26, rimMat = null, whitewall = false, spokes = 5, tread = false } = {}) {
  const M = getMats();
  const g = new THREE.Group();
  const geo = wheelGeos(radius, width, whitewall, tread);
  const rimM = rimMat || M.chrome;
  g.add(mesh(geo.tire, M.rubber, 0, 0, 0));
  if (geo.treadGeo) g.add(mesh(geo.treadGeo, M.rubber));
  g.add(mesh(geo.rim, rimM, 0, 0, 0));
  g.add(mesh(geo.disc, M.darkMetal, 0, 0, 0));
  g.add(mesh(geo.hub, rimM, 0, 0, 0));
  // brake caliper (non-rotating look is fine, it is subtle)
  rounded(g, M.paintRed, 0.06, 0.12, 0.08, 0.025, 0, radius * 0.23, -radius * 0.28);
  const rimR = radius * 0.63;
  for (const side of [-1, 1]) {
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2 + (spokes === 5 ? 0.31 : 0);
      const sp = rounded(g, rimM, 0.045, rimR * 0.82, 0.065, 0.018, side * width * 0.34, 0, 0, { seg: 2 });
      sp.rotation.x = a;
      sp.position.y = -Math.sin(a) * rimR * 0.42;
      sp.position.z = Math.cos(a) * rimR * 0.42;
    }
    const cap = mesh(new THREE.CylinderGeometry(rimR * 0.22, rimR * 0.28, 0.05, 16), rimM, side * (width * 0.42), 0, 0, { rot: [0, 0, Math.PI / 2] });
    g.add(cap);
    // lug nuts
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const nut = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.03, 6), M.steel, side * (width * 0.46), Math.sin(a) * rimR * 0.24, Math.cos(a) * rimR * 0.24, { rot: [0, 0, Math.PI / 2], cast: false });
      g.add(nut);
    }
    if (whitewall) {
      const ww = mesh(geo.sidewall, M.creamLeather, side * (width * 0.53), 0, 0, { cast: false });
      ww.material = M.creamLeather;
      g.add(ww);
    }
  }
  return g;
}

/* ================================================================== */
/*  Skeletons — hood & bumper ornaments for the "Ред"                  */
/* ================================================================== */
function makeSkull(parent, M, scale = 1, detail = true) {
  const g = add(parent, new THREE.Group(), 0, 0, 0);
  g.scale.setScalar(scale);
  sphere(g, M.bone, 0.118, 0, 0.025, 0, 1.0, 1.06, 0.95, { seg: 18, rings: 14 });
  sphere(g, M.bone, 0.083, 0, -0.06, 0.038, 1.05, 0.82, 0.9, { seg: 16, rings: 12 });
  rounded(g, M.bone, 0.135, 0.064, 0.105, 0.024, 0, -0.128, 0.038);
  // cheekbones
  for (const side of [-1, 1]) {
    sphere(g, M.bone, 0.035, side * 0.072, -0.05, 0.072, 0.8, 0.75, 0.7, { seg: 10, rings: 8 });
    // eye sockets
    sphere(g, M.socket, 0.044, side * 0.048, 0.012, 0.098, 1.0, 1.16, 0.55, { seg: 14, rings: 10, cast: false });
    sphere(g, M.eyeGlow, 0.0135, side * 0.047, 0.008, 0.121, 1, 1, 0.55, { seg: 8, rings: 6, cast: false });
    // brow ridge
    capsule(g, M.boneShade, 0.017, 0.062, side * 0.048, 0.062, 0.098, { rot: [0.2, 0, Math.PI / 2 + side * 0.16], radial: 8 });
  }
  // nose hole
  const nose = mesh(new THREE.OctahedronGeometry(0.026, 0), M.socket, 0, -0.045, 0.115, { cast: false, scale: [0.85, 1.35, 0.45] });
  g.add(nose);
  // teeth
  if (detail) {
    for (let i = 0; i < 5; i++) {
      rounded(g, M.eyeWhite, 0.021, 0.034, 0.022, 0.007, (i - 2) * 0.025, -0.112, 0.092, { cast: false, seg: 2 });
      rounded(g, M.boneShade, 0.02, 0.026, 0.02, 0.006, (i - 2) * 0.024, -0.146, 0.088, { cast: false, seg: 2 });
    }
  } else {
    rounded(g, M.eyeWhite, 0.115, 0.032, 0.022, 0.007, 0, -0.112, 0.092, { cast: false, seg: 2 });
  }
  return g;
}

function skeletonFigure(mode, detail = true) {
  const M = getMats();
  const g = new THREE.Group();
  const bone = M.bone, joint = M.boneShade;

  if (mode === 'sit') {
    // pelvis
    rounded(g, bone, 0.19, 0.075, 0.13, 0.035, 0, 0.045, 0, { seg: 3 });
    for (const side of [-1, 1]) sphere(g, bone, 0.062, side * 0.06, 0.055, 0.01, 1, 0.85, 0.9, { seg: 12, rings: 8 });
    // spine
    beam(g, bone, [0, 0.07, -0.005], [0, 0.47, -0.025], 0.028);
    // ribcage rings
    for (let i = 0; i < 4; i++) {
      const y = 0.17 + i * 0.078, w = 0.108 + (i < 2 ? 0.02 : 0.0) - i * 0.006;
      const ring = mesh(new THREE.TorusGeometry(w, 0.017, 6, 16, Math.PI * 1.55), bone, 0, y, 0.026, { rot: [Math.PI / 2, 0, -Math.PI * 0.2 + Math.PI * 0.5], scale: [1.22, 0.86, 1], seg: 0 });
      g.add(ring);
    }
    // sternum
    capsule(g, bone, 0.022, 0.24, 0, 0.29, 0.122, { radial: 8 });
    // neck
    beam(g, bone, [0, 0.46, -0.02], [0, 0.535, 0.005], 0.026);
    // shoulders
    beam(g, joint, [-0.17, 0.46, -0.02], [0.17, 0.46, -0.02], 0.025);
    // arms: left raised waving, right resting on leg
    beam(g, bone, [-0.17, 0.46, -0.02], [-0.29, 0.56, 0.03], 0.027);
    sphere(g, joint, 0.036, -0.29, 0.56, 0.03, 1, 1, 1, { seg: 10, rings: 8 });
    beam(g, bone, [-0.29, 0.56, 0.03], [-0.26, 0.72, 0.09], 0.024);
    sphere(g, bone, 0.045, -0.26, 0.77, 0.095, 0.85, 1.1, 0.6, { seg: 12, rings: 8 });
    beam(g, bone, [0.17, 0.46, -0.02], [0.27, 0.36, 0.03], 0.027);
    sphere(g, joint, 0.036, 0.27, 0.36, 0.03, 1, 1, 1, { seg: 10, rings: 8 });
    beam(g, bone, [0.27, 0.36, 0.03], [0.2, 0.27, 0.23], 0.024);
    sphere(g, bone, 0.042, 0.185, 0.255, 0.255, 0.85, 0.7, 1.1, { seg: 12, rings: 8 });
    // legs dangling off the bumper
    for (const side of [-1, 1]) {
      beam(g, bone, [side * 0.075, 0.035, 0.03], [side * 0.12, 0.02, 0.3], 0.03);
      sphere(g, joint, 0.038, side * 0.12, 0.02, 0.3, 1, 1, 1, { seg: 10, rings: 8 });
      beam(g, bone, [side * 0.12, 0.02, 0.3], [side * 0.125, -0.19, 0.36], 0.025);
      sphere(g, bone, 0.043, side * 0.125, -0.22, 0.39, 0.9, 0.7, 1.35, { seg: 12, rings: 8 });
    }
    // skull
    const skull = add(g, new THREE.Group(), 0, 0.66, 0.035);
    makeSkull(skull, M, 1.0, detail);
    skull.rotation.x = -0.06;
  } else {
    // crawling / sprawled skeleton on the hood, facing +Z
    rounded(g, bone, 0.18, 0.075, 0.12, 0.035, 0, 0.095, -0.34, { seg: 3 });
    beam(g, bone, [0, 0.105, -0.34], [0, 0.13, -0.12], 0.028);
    beam(g, bone, [0, 0.13, -0.12], [0, 0.14, 0.1], 0.028);
    beam(g, bone, [0, 0.14, 0.1], [0, 0.175, 0.25], 0.026);
    // rib rings stacked along Z
    for (let i = 0; i < 4; i++) {
      const z = -0.13 + i * 0.075, r = 0.075 + Math.sin((i + 0.5) / 4 * Math.PI) * 0.035;
      const ring = mesh(new THREE.TorusGeometry(r, 0.017, 6, 18, Math.PI * 1.6), bone, 0, 0.11 + i * 0.006, z, { rot: [0, 0, Math.PI * 0.2 + Math.PI], scale: [1.18, 0.82, 1] });
      g.add(ring);
    }
    // sternum
    capsule(g, bone, 0.02, 0.25, 0, 0.035, 0.02, { rot: [Math.PI / 2 - 0.06, 0, 0], radial: 8 });
    // shoulders / clavicles
    beam(g, joint, [-0.16, 0.17, 0.22], [0.16, 0.17, 0.22], 0.024);
    // arms stretched forward, hands gripping the hood edge
    for (const side of [-1, 1]) {
      beam(g, bone, [side * 0.16, 0.17, 0.22], [side * 0.24, 0.08, 0.37], 0.028);
      sphere(g, joint, 0.037, side * 0.24, 0.08, 0.37, 1, 1, 1, { seg: 10, rings: 8 });
      beam(g, bone, [side * 0.24, 0.08, 0.37], [side * 0.2, 0.025, 0.54], 0.025);
      // hand + fingers
      sphere(g, bone, 0.044, side * 0.2, 0.012, 0.575, 0.95, 0.55, 1.15, { seg: 12, rings: 8 });
      if (detail) for (let f = -1; f <= 1; f++) capsule(g, bone, 0.011, 0.045, side * 0.2 + f * 0.025, 0.002, 0.645, { rot: [Math.PI / 2, 0, 0], radial: 6, cast: false });
    }
    // legs trail behind
    for (const side of [-1, 1]) {
      beam(g, bone, [side * 0.07, 0.095, -0.36], [side * 0.17, 0.085, -0.58], 0.032);
      sphere(g, joint, 0.04, side * 0.17, 0.085, -0.58, 1, 1, 1, { seg: 10, rings: 8 });
      beam(g, bone, [side * 0.17, 0.085, -0.58], [side * 0.22, 0.035, -0.8], 0.026);
      sphere(g, bone, 0.045, side * 0.225, 0.022, -0.84, 0.85, 0.65, 1.35, { seg: 12, rings: 8 });
    }
    // skull, lifted and peering forward
    const skull = add(g, new THREE.Group(), 0, 0.35, 0.31);
    makeSkull(skull, M, 1.12, detail);
    skull.rotation.set(-0.16, 0, 0.04);
  }
  return g;
}

/* ================================================================== */
/*  Violets for Li-Li                                                  */
/* ================================================================== */
const VIOLET_PALETTE = [0x6a24c9, 0x8d3de6, 0xb06bff];
const FLOWER_LEAF = 0x2f8e45;

function flowerPlacements() {
  const list = [];
  const push = (x, y, z, nx, ny, nz, s = 1) => list.push({ x, y, z, nx, ny, nz, s });
  // big bouquet on the hood
  push(-0.22, 0.925, 1.14, 0, 1, 0.15, 1.0);
  push(0.04, 0.925, 1.22, 0.1, 1, 0.15, 0.8);
  push(-0.38, 0.92, 1.32, -0.1, 1, 0.2, 0.8);
  push(-0.12, 0.9, 1.4, 0, 1, 0.25, 0.9);
  push(0.2, 0.905, 1.4, 0.1, 1, 0.25, 0.72);
  push(-0.3, 0.9, 1.52, 0, 0.9, 0.45, 0.75);
  push(0.0, 0.89, 1.58, 0, 0.85, 0.5, 0.7);
  push(0.3, 0.89, 1.34, 0.1, 1, 0.2, 0.62);
  // hood edges near the fenders
  push(0.55, 0.84, 1.5, 0.35, 0.8, 0.45, 0.85);
  push(-0.56, 0.84, 1.48, -0.35, 0.8, 0.45, 0.8);
  // front nose garland around the grille & lights
  for (const [x, y, s] of [[-0.42, 0.68, 0.75], [-0.22, 0.62, 0.65], [0.0, 0.65, 0.72], [0.22, 0.62, 0.65], [0.42, 0.68, 0.75]]) {
    push(x, y, 1.975, x * 0.4, 0.12, 1, s);
  }
  push(-0.68, 0.83, 1.86, -0.55, 0.25, 0.8, 0.72);
  push(0.68, 0.83, 1.86, 0.55, 0.25, 0.8, 0.72);
  // side garlands (both sides)
  for (const side of [-1, 1]) {
    const zs = [0.72, 0.46, 0.18, -0.1, -0.38, -0.66, -0.94];
    zs.forEach((z, i) => {
      const y = 0.8 + (i === 0 || i === zs.length - 1 ? 0.03 : Math.sin(i * 1.7) * 0.025);
      push(side * 0.822, y, z, side, 0.18, 0, i % 2 ? 0.62 : 0.76);
    });
    // rear fender cluster
    push(side * 0.76, 1.0, -1.18, side * 0.75, 0.65, -0.1, 0.72);
    push(side * 0.66, 0.94, -0.98, side * 0.5, 0.85, 0, 0.62);
  }
  // rear deck bouquet behind the seats
  push(-0.56, 0.97, -1.32, -0.2, 1, -0.3, 0.82);
  push(-0.34, 1.0, -1.26, 0, 1, -0.25, 0.9);
  push(-0.12, 0.985, -1.36, 0, 1, -0.3, 0.7);
  push(-0.46, 0.96, -1.56, 0, 0.9, -0.5, 0.7);
  push(0.56, 0.97, -1.34, 0.2, 1, -0.3, 0.78);
  push(0.36, 0.985, -1.44, 0.1, 1, -0.35, 0.68);
  // rear bumper
  for (const [x, s] of [[-0.4, 0.72], [-0.14, 0.62], [0.14, 0.66], [0.4, 0.72]]) {
    push(x, 0.67, -1.99, x * 0.4, 0.12, -1, s);
  }
  // base of windshield
  push(-0.48, 0.97, 0.64, 0, 1, 0.3, 0.6);
  push(0.5, 0.97, 0.62, 0, 1, 0.3, 0.64);
  // little cluster beside driver seat for the showroom view
  push(-0.66, 0.93, -0.35, -0.8, 0.6, 0.2, 0.58);
  return list;
}

/* Actual merger implementation (kept separate & simple for clarity) */
function makeVioletGarden(placements, detail = true) {
  const M = getMats();
  const group = new THREE.Group();
  const list = detail ? placements : placements.filter((_, i) => i % 2 === 0 || i < 14);

  const petalUnit = prepGeo(new THREE.SphereGeometry(1, 8, 6));
  const centerUnit = prepGeo(new THREE.SphereGeometry(1, 8, 6));
  const leafUnit = prepGeo(new THREE.SphereGeometry(1, 8, 5));
  const petalBuckets = [[], [], []], centerGeos = [], leafGeos = [];
  const zAxis = new THREE.Vector3(0, 0, 1), n = new THREE.Vector3(), q = new THREE.Quaternion();
  const qPetal = new THREE.Quaternion(), qLeaf = new THREE.Quaternion();
  const mat = new THREE.Matrix4(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  const zeroQ = new THREE.Quaternion();

  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  list.forEach((p, pi) => {
    n.set(p.nx, p.ny, p.nz).normalize();
    q.setFromUnitVectors(zAxis, n);
    const spin = rnd() * Math.PI * 2;
    const size = p.s;
    const frame = new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y, p.z), q, one);
    const shade = (pi + Math.floor(rnd() * 3)) % 3;

    for (let k = 0; k < 5; k++) {
      const a = spin + (k / 5) * Math.PI * 2;
      const g = petalUnit.clone();
      mat.compose(pos.set(Math.cos(a) * 0.058 * size, Math.sin(a) * 0.058 * size, 0), qPetal.setFromAxisAngle(zAxis, a - Math.PI / 2), scl.set(0.049 * size, 0.072 * size, 0.018 * size));
      g.applyMatrix4(mat);
      // give each petal a slightly different shade for depth
      petalBuckets[(shade + (k % 2)) % 3].push(g.applyMatrix4(frame));
    }
    {
      const g = centerUnit.clone();
      mat.compose(pos.set(0, 0, 0.014 * size), zeroQ, scl.set(0.038 * size, 0.038 * size, 0.028 * size));
      centerGeos.push(g.applyMatrix4(mat).applyMatrix4(frame));
    }
    for (let l = 0; l < 2; l++) {
      const a = spin + l * Math.PI + 0.6 + (rnd() - 0.5) * 0.6;
      const g = leafUnit.clone();
      const ls = size * (0.85 + rnd() * 0.35);
      mat.compose(pos.set(Math.cos(a) * 0.155 * ls, Math.sin(a) * 0.155 * ls, -0.014), qLeaf.setFromAxisAngle(zAxis, a + 0.2), scl.set(0.07 * ls, 0.145 * ls, 0.015 * ls));
      g.applyMatrix4(mat);
      leafGeos.push(g.applyMatrix4(frame));
    }
  });

  const violetMats = VIOLET_PALETTE.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.52, metalness: 0.04 }));
  petalBuckets.forEach((bucket, i) => {
    if (!bucket.length) return;
    const geo = mergeGeometries(bucket, false);
    const m = mesh(geo, violetMats[i], 0, 0, 0, { cast: true, receive: false });
    group.add(m);
  });
  if (centerGeos.length) {
    const centerMat = new THREE.MeshStandardMaterial({ color: 0xffd64a, emissive: 0x7a5200, emissiveIntensity: 0.45, roughness: 0.5 });
    group.add(mesh(mergeGeometries(centerGeos, false), centerMat, 0, 0, 0, { cast: false, receive: false }));
  }
  if (leafGeos.length) {
    const leafMat = new THREE.MeshStandardMaterial({ color: FLOWER_LEAF, roughness: 0.62 });
    group.add(mesh(mergeGeometries(leafGeos, false), leafMat, 0, 0, 0, { cast: false, receive: false }));
  }
  return group;
}

/* ================================================================== */
/*  Car: Ред — gray & red mini with two skeletons                      */
/* ================================================================== */
export function buildRedCar({ paint = {}, plate = 'RED 73', extra = null, detail = true } = {}) {
  const M = getMats();
  const group = new THREE.Group();
  group.name = 'RedCar';
  const body = add(group, new THREE.Group(), 0, 0, 0);

  const bodyMat = paint.body != null ? makePaint(paint.body, 0.62, 0.27) : M.paintGray;
  const accentMat = paint.accent != null ? makePaint(paint.accent, 0.5, 0.24) : M.paintRed;
  const rimMat = paint.rim != null ? new THREE.MeshStandardMaterial({ color: paint.rim, metalness: 0.9, roughness: 0.25, envMapIntensity: 1.2 }) : M.chrome;
  const carbonHood = extra === 'frame';

  /* body silhouette (side profile, z/y) */
  const profile = [
    [1.56, 0.44], [1.64, 0.6], [1.57, 0.8], [1.3, 0.9], [0.74, 0.99],
    [0.47, 1.39], [0.18, 1.47], [-0.28, 1.46], [-0.7, 1.38], [-1.35, 1.12],
    [-1.58, 0.9], [-1.62, 0.62], [-1.52, 0.42], [-1.2, 0.33], [1.2, 0.33]
  ];
  body.add(extrudeProfile(profile, 1.3, 0.11, bodyMat));
  // dark lower rocker / underbody
  rounded(body, M.rubberTrim, 1.38, 0.16, 2.82, 0.07, 0, 0.36, 0, { seg: 3 });

  /* hood panel in red (or carbon) */
  const hoodMat = carbonHood ? M.carbon : accentMat;
  const hood = rounded(body, hoodMat, 0.98, 0.045, 0.72, 0.04, 0, 0.985, 1.075, { rot: [0.135, 0, 0], seg: 4 });
  // central stripe on red hood
  if (!carbonHood) {
    rounded(body, M.plateDark, 0.26, 0.02, 0.72, 0.01, 0, 1.008, 1.085, { rot: [0.135, 0, 0], seg: 2 });
    rounded(body, M.creamLeather, 0.035, 0.022, 0.72, 0.01, -0.11, 1.011, 1.085, { rot: [0.135, 0, 0], seg: 2 });
    rounded(body, M.creamLeather, 0.035, 0.022, 0.72, 0.01, 0.11, 1.011, 1.085, { rot: [0.135, 0, 0], seg: 2 });
  }
  if (carbonHood) rounded(body, accentMat, 0.2, 0.02, 0.72, 0.01, 0, 1.008, 1.085, { rot: [0.135, 0, 0], seg: 2 });

  /* glass */
  // windshield
  const ws = roundedPanel(1.08, 0.5, 0.075, M.glassDark, { cast: false, receive: false });
  ws.position.set(0, 1.225, 0.575); ws.rotation.x = -0.68;
  body.add(ws);
  // rear glass
  const rg = roundedPanel(0.98, 0.42, 0.07, M.glassDark, { cast: false, receive: false });
  rg.position.set(0, 1.28, -0.73); rg.rotation.x = 0.62;
  body.add(rg);
  // side windows
  const sideFront = [[0.5, 1.09], [0.3, 1.385], [-0.12, 1.39], [-0.15, 1.09]];
  const sideRear = [[-0.26, 1.09], [-0.24, 1.375], [-0.54, 1.34], [-0.95, 1.1]];
  for (const side of [-1, 1]) {
    body.add(sidePanel(sideFront, side * 0.766, M.glassDark, { cast: false, receive: false }));
    body.add(sidePanel(sideRear, side * 0.766, M.glassDark, { cast: false, receive: false }));
    // window trim strips
    rounded(body, M.chrome, 0.022, 0.03, 1.36, 0.012, side * 0.776, 1.075, -0.2, { cast: false });
  }
  // B pillars
  for (const side of [-1, 1]) {
    rounded(body, bodyMat, 0.028, 0.34, 0.085, 0.02, side * 0.77, 1.24, -0.2, { rot: [0.0, 0, 0], cast: false });
  }

  /* red side stripes, skirts and fender arches */
  for (const side of [-1, 1]) {
    rounded(body, accentMat, 0.03, 0.13, 2.05, 0.02, side * 0.777, 0.76, -0.05);
    rounded(body, accentMat, 0.055, 0.12, 2.15, 0.03, side * 0.792, 0.45, 0.0);
    // door handle & seam
    rounded(body, M.chrome, 0.035, 0.04, 0.15, 0.016, side * 0.79, 0.89, 0.08);
    rounded(body, M.plateDark, 0.012, 0.48, 0.018, 0.006, side * 0.79, 0.84, -0.2, { cast: false });
    for (const zz of [1.02, -1.02]) {
      const arch = mesh(new THREE.TorusGeometry(0.445, 0.075, 8, 22, Math.PI), accentMat, side * 0.782, 0.36, zz, { rot: [0, Math.PI / 2, 0] });
      body.add(arch);
      const archInner = mesh(new THREE.TorusGeometry(0.405, 0.04, 6, 22, Math.PI), M.blackPlastic, side * 0.795, 0.36, zz, { rot: [0, Math.PI / 2, 0], cast: false });
      body.add(archInner);
    }
    // mirrors
    rounded(body, accentMat, 0.17, 0.11, 0.12, 0.045, side * 0.845, 1.09, 0.57);
    rounded(body, M.glassDark, 0.13, 0.075, 0.025, 0.03, side * 0.85, 1.09, 0.51, { cast: false });
    capsule(body, M.blackPlastic, 0.025, 0.1, side * 0.79, 1.07, 0.6, { rot: [0, 0, Math.PI / 2], radial: 8 });
  }

  /* front fascia */
  rounded(body, accentMat, 1.44, 0.2, 0.26, 0.09, 0, 0.5, 1.56);
  // bull bar
  rounded(body, M.chromeDark, 1.16, 0.065, 0.065, 0.028, 0, 0.69, 1.7);
  for (const side of [-1, 1]) {
    rounded(body, M.chromeDark, 0.07, 0.26, 0.07, 0.028, side * 0.46, 0.58, 1.7);
    rounded(body, accentMat, 0.16, 0.11, 0.22, 0.04, side * 0.52, 0.44, 1.6);
  }
  // grille
  rounded(body, M.blackPlastic, 0.62, 0.26, 0.08, 0.04, 0, 0.78, 1.59);
  for (let i = -2; i <= 2; i++) {
    rounded(body, M.chrome, 0.035, 0.21, 0.03, 0.014, i * 0.1, 0.78, 1.635, { cast: false });
  }
  // round headlights
  for (const side of [-1, 1]) {
    const hl = sphere(body, M.lens, 0.13, side * 0.5, 0.85, 1.535, 1, 1, 0.36, { seg: 20, rings: 12 });
    hl.rotation.x = -0.22;
    torus(body, M.chrome, 0.132, 0.028, side * 0.5, 0.85, 1.545, { rot: [0.2, 0, 0], radial: 8, tubular: 24 });
    sphere(body, M.lensAmber, 0.052, side * 0.64, 0.69, 1.63, 1, 0.72, 0.4, { seg: 12, rings: 8, cast: false });
    // side indicator on fender
    sphere(body, M.lensAmber, 0.04, side * 0.77, 0.9, 1.12, 0.5, 0.6, 1.2, { seg: 10, rings: 8, cast: false });
  }
  // front plate
  const plateMat = new THREE.MeshStandardMaterial({ map: makePlateTexture(plate, '#f1eee2', '#17201c', '#c92a2a'), roughness: 0.55, metalness: 0.15 });
  rounded(body, plateMat, 0.46, 0.115, 0.025, 0.018, 0, 0.585, 1.69, { cast: false });
  rounded(body, M.blackPlastic, 0.51, 0.155, 0.03, 0.02, 0, 0.585, 1.695, { cast: false });
  // front plate overlay (in front of the black frame)
  const fp = rounded(body, plateMat, 0.45, 0.11, 0.012, 0.016, 0, 0.585, 1.711, { cast: false });
  // tiny hood scoop
  rounded(body, M.blackPlastic, 0.34, 0.06, 0.22, 0.03, 0, 1.035, 0.88, { rot: [0.15, 0, 0], seg: 3 });

  /* rear fascia */
  rounded(body, accentMat, 1.44, 0.2, 0.24, 0.09, 0, 0.52, -1.56);
  for (const side of [-1, 1]) {
    rounded(body, M.lensRed, 0.22, 0.25, 0.06, 0.045, side * 0.56, 0.92, -1.56, { rot: [-0.25, 0, 0] });
    torus(body, M.chrome, 0.1, 0.02, side * 0.56, 0.92, -1.585, { rot: [0.2, 0, 0], radial: 6, tubular: 18, cast: false });
    // mud flaps
    rounded(body, M.rubberTrim, 0.26, 0.25, 0.035, 0.02, side * 0.74, 0.28, -1.39);
    // exhaust
    if (side > 0) {
      const ex = mesh(new THREE.CylinderGeometry(0.065, 0.07, 0.24, 16), M.chrome, side * 0.42, 0.35, -1.62, { rot: [Math.PI / 2, 0, 0] });
      body.add(ex);
      const exIn = mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.25, 14), M.blackPlastic, side * 0.42, 0.35, -1.625, { rot: [Math.PI / 2, 0, 0], cast: false });
      body.add(exIn);
    }
  }
  // rear plate
  rounded(body, M.blackPlastic, 0.47, 0.15, 0.035, 0.02, 0, 0.62, -1.695, { cast: false });
  rounded(body, plateMat, 0.42, 0.105, 0.02, 0.018, 0, 0.62, -1.716, { cast: false, rot: [0, Math.PI, 0] });
  // roof spoiler — red wing
  rounded(body, accentMat, 1.28, 0.065, 0.3, 0.03, 0, 1.46, -1.23, { rot: [-0.14, 0, 0] });
  for (const side of [-1, 1]) {
    rounded(body, M.blackPlastic, 0.07, 0.25, 0.13, 0.025, side * 0.46, 1.33, -1.2);
    rounded(body, accentMat, 0.045, 0.17, 0.28, 0.02, side * 0.63, 1.5, -1.23);
  }
  // roof rails & rack
  for (const side of [-1, 1]) {
    rounded(body, M.darkMetal, 0.055, 0.05, 1.18, 0.02, side * 0.52, 1.505, -0.35, { cast: false });
    for (const zz of [-0.85, -0.35, 0.12]) {
      rounded(body, M.darkMetal, 0.06, 0.11, 0.055, 0.02, side * 0.52, 1.455, zz, { cast: false });
    }
  }
  // antenna
  capsule(body, M.blackPlastic, 0.014, 0.35, 0.58, 1.58, -0.92, { rot: [-0.3, 0, -0.1], radial: 6, cast: false });

  /* extra: nitro bottles on roof */
  if (extra === 'nitro') {
    for (const side of [-1, 1]) {
      const bottleMat = new THREE.MeshPhysicalMaterial({ color: 0x1f8fff, metalness: 0.75, roughness: 0.2, clearcoat: 1, emissive: 0x0a2c55, emissiveIntensity: 0.4 });
      const b = mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.52, 18), bottleMat, side * 0.25, 1.63, -0.42, { rot: [Math.PI / 2, 0, 0] });
      body.add(b);
      sphere(body, bottleMat, 0.095, side * 0.25, 1.63, -0.68, 1, 1, 0.7, { seg: 16, rings: 10 });
      cylinder(body, M.chrome, 0.045, 0.055, 0.11, side * 0.25, 1.63, -0.74, { rot: [Math.PI / 2, 0, 0], radial: 12 });
      // straps
      for (const zz of [-0.28, -0.56]) torus(body, M.blackPlastic, 0.102, 0.018, side * 0.25, 1.63, zz, { rot: [0, 0, Math.PI / 2], radial: 6, tubular: 18 });
    }
    for (const zz of [-0.3, -0.58]) rounded(body, M.darkMetal, 0.95, 0.035, 0.06, 0.02, 0, 1.535, zz, { cast: false });
    // little warning stripe
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x8fd8ff });
    rounded(body, glowMat, 0.04, 0.17, 0.04, 0.018, 0.42, 1.62, -0.18, { cast: false });
  }

  /* skeletons */
  const hoodSkel = add(body, new THREE.Group(), 0.04, 1.005, 1.08);
  hoodSkel.rotation.x = 0.135;
  hoodSkel.scale.setScalar(0.68);
  hoodSkel.add(skeletonFigure('crawl', detail));
  // make sure the hood skeleton sits ON the hood panel
  hoodSkel.position.y = 1.025;

  const bumperSkel = add(body, new THREE.Group(), 0.38, 0.63, 1.655);
  bumperSkel.scale.setScalar(0.78);
  bumperSkel.add(skeletonFigure('sit', detail));
  // tilt back slightly like it's leaning against the grille
  bumperSkel.rotation.x = -0.1;

  /* wheels */
  const wheels = [];
  const wheelRadius = extra === 'tires' ? 0.365 : 0.35;
  for (const [x, z, front] of [[-0.75, 1.03, true], [0.75, 1.03, true], [-0.75, -1.03, false], [0.75, -1.03, false]]) {
    const pivot = add(group, new THREE.Group(), x, wheelRadius, z);
    const spin = new THREE.Group();
    pivot.add(spin);
    spin.add(buildWheel({ radius: wheelRadius, width: extra === 'tires' ? 0.3 : 0.26, rimMat, spokes: detail ? 5 : 4, tread: extra === 'tires' }));
    wheels.push({ pivot, spin, front, radius: wheelRadius, side: x < 0 ? -1 : 1 });
  }

  return {
    group, body, wheels, driver: null, type: 'red',
    exhausts: [new THREE.Vector3(0.42, 0.35, -1.76), new THREE.Vector3(-0.42, 0.35, -1.76)],
    length: 3.3, width: 1.75, height: 1.75
  };
}

/* ================================================================== */
/*  Car: Лі-Лі — purple convertible covered in violets                 */
/* ================================================================== */
export function buildLiliCar({ paint = {}, plate = 'LILI', extra = null, detail = true, driver = null, heroId = null, hairColor = null } = {}) {
  const M = getMats();
  const group = new THREE.Group();
  group.name = 'LiliCar';
  const body = add(group, new THREE.Group(), 0, 0, 0);

  const bodyMat = paint.body != null ? makePaint(paint.body, 0.68, 0.21) : M.paintPurple;
  const accentMat = paint.accent != null ? makePaint(paint.accent, 0.55, 0.22) : makePaint(0xd9b3ff, 0.45, 0.22);
  const seatMat = paint.seat != null ? new THREE.MeshStandardMaterial({ color: paint.seat, roughness: 0.52, bumpMap: M.creamLeather.bumpMap, bumpScale: 0.008 }) : M.creamLeather;
  const rimMat = paint.rim != null ? new THREE.MeshStandardMaterial({ color: paint.rim, metalness: 0.95, roughness: 0.16, envMapIntensity: 1.4 }) : M.chrome;

  /* lower body */
  const profile = [
    [1.9, 0.46], [1.97, 0.6], [1.85, 0.77], [1.52, 0.86], [1.05, 0.89],
    [0.72, 0.86], [0.35, 0.82], [-0.1, 0.82], [-0.52, 0.85], [-0.8, 0.95],
    [-1.25, 1.02], [-1.72, 1.0], [-1.95, 0.84], [-1.98, 0.58], [-1.85, 0.38],
    [-1.35, 0.3], [1.35, 0.3]
  ];
  body.add(extrudeProfile(profile, 1.34, 0.13, bodyMat));
  // underbody shadow block
  rounded(body, M.rubberTrim, 1.38, 0.14, 3.3, 0.06, 0, 0.31, 0, { seg: 3 });

  /* classic fender arches */
  for (const side of [-1, 1]) {
    for (const zz of [1.18, -1.18]) {
      const arch = mesh(new THREE.TorusGeometry(0.455, 0.08, 8, 24, Math.PI), bodyMat, side * 0.825, 0.375, zz, { rot: [0, Math.PI / 2, 0] });
      body.add(arch);
      const inner = mesh(new THREE.TorusGeometry(0.41, 0.04, 6, 24, Math.PI), M.blackPlastic, side * 0.835, 0.375, zz, { rot: [0, Math.PI / 2, 0], cast: false });
      body.add(inner);
    }
    // chrome beltline strip
    rounded(body, M.chrome, 0.025, 0.036, 2.35, 0.012, side * 0.808, 0.69, 0.0, { cast: false });
    // chrome side sill
    rounded(body, M.chrome, 0.075, 0.065, 1.36, 0.028, side * 0.818, 0.42, 0.0);
    // door line + handle
    rounded(body, M.plateDark, 0.012, 0.34, 0.014, 0.004, side * 0.805, 0.66, -0.54, { cast: false });
    rounded(body, M.chrome, 0.035, 0.035, 0.16, 0.014, side * 0.81, 0.86, -0.62, { cast: false });
    // side mirror
    rounded(body, M.chrome, 0.16, 0.095, 0.11, 0.04, side * 0.855, 1.02, 0.63);
    rounded(body, M.chrome, 0.135, 0.072, 0.03, 0.03, side * 0.855, 1.02, 0.575, { cast: false, rot: [0.2, 0, 0] });
    capsule(body, M.chrome, 0.022, 0.11, side * 0.815, 1.0, 0.64, { rot: [0, 0, Math.PI / 2], radial: 8 });
  }

  /* chrome bumpers and grille */
  // front bumper
  rounded(body, M.chrome, 1.58, 0.11, 0.2, 0.055, 0, 0.52, 1.93);
  for (const side of [-1, 1]) {
    rounded(body, M.chrome, 0.085, 0.24, 0.1, 0.04, side * 0.42, 0.57, 1.975);
    // rear overriders
    rounded(body, M.chrome, 0.08, 0.2, 0.1, 0.04, side * 0.45, 0.58, -1.97);
  }
  rounded(body, M.chrome, 1.6, 0.11, 0.2, 0.055, 0, 0.56, -1.95);
  // grille
  rounded(body, M.blackPlastic, 0.72, 0.2, 0.1, 0.055, 0, 0.64, 1.935);
  for (let i = -2; i <= 2; i++) rounded(body, M.chrome, 0.62, 0.022, 0.03, 0.01, 0, 0.64 + i * 0.036, 1.985, { cast: false });
  // chrome grille surround
  torus(body, M.chrome, 0.13, 0.022, 0, 0.68, 1.985, { rot: [0, 0, 0], scale: [2.9, 0.7, 0.5], radial: 8, tubular: 28, cast: false });
  // headlights
  for (const side of [-1, 1]) {
    const hl = sphere(body, M.lens, 0.145, side * 0.57, 0.765, 1.77, 1, 1, 0.55, { seg: 22, rings: 14 });
    hl.rotation.y = side * 0.22;
    torus(body, M.chrome, 0.15, 0.028, side * 0.57, 0.765, 1.82, { rot: [0, side * 0.12, 0], radial: 10, tubular: 26 });
    // small lower fog lamps
    sphere(body, M.lens, 0.058, side * 0.58, 0.56, 1.94, 1, 0.85, 0.35, { seg: 14, rings: 8 });
    torus(body, M.chrome, 0.06, 0.015, side * 0.58, 0.56, 1.955, { radial: 6, tubular: 16, cast: false });
    // side indicator
    sphere(body, M.lensAmber, 0.045, side * 0.82, 0.8, 1.34, 0.45, 0.55, 1.25, { seg: 10, rings: 8, cast: false });
  }
  // front plate
  const plateMat = new THREE.MeshStandardMaterial({ map: makePlateTexture(plate, '#f4f0e4', '#211a2c', '#7b2fd0'), roughness: 0.5, metalness: 0.2 });
  rounded(body, M.chrome, 0.48, 0.13, 0.03, 0.02, 0, 0.64, 2.0, { cast: false });
  rounded(body, plateMat, 0.44, 0.11, 0.022, 0.016, 0, 0.64, 2.018, { cast: false });
  // rear plate
  rounded(body, M.chrome, 0.48, 0.13, 0.03, 0.02, 0, 0.69, -1.99, { cast: false });
  rounded(body, plateMat, 0.44, 0.105, 0.022, 0.016, 0, 0.69, -2.005, { cast: false, rot: [0, Math.PI, 0] });

  /* rear deck: twin speedster humps, fins, tail lights */
  for (const side of [-1, 1]) {
    rounded(body, bodyMat, 0.37, 0.24, 0.62, 0.115, side * 0.37, 1.03, -1.03, { seg: 4 });
    rounded(body, bodyMat, 0.19, 0.26, 0.7, 0.085, side * 0.66, 1.02, -1.46, { seg: 4 });
    rounded(body, M.lensRed, 0.1, 0.14, 0.06, 0.035, side * 0.76, 0.9, -1.78, { rot: [-0.15, 0, 0] });
    rounded(body, M.chrome, 0.14, 0.04, 0.08, 0.02, side * 0.76, 0.83, -1.78, { cast: false });
    // exhaust tips
    const ex = mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.24, 16), M.chrome, side * 0.36, 0.34, -1.98, { rot: [Math.PI / 2, 0, 0] });
    body.add(ex);
    body.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.25, 14), M.blackPlastic, side * 0.36, 0.34, -1.985, { rot: [Math.PI / 2, 0, 0], cast: false }));
  }
  // trunk trim & handle
  rounded(body, M.chrome, 0.52, 0.035, 0.03, 0.014, 0, 0.93, -1.93, { cast: false });
  rounded(body, M.chrome, 0.16, 0.04, 0.04, 0.018, 0, 0.82, -1.985, { cast: false });
  // fuel cap
  body.add(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.025, 18), M.chrome, -0.79, 0.83, -1.25, { rot: [0, 0, Math.PI / 2], cast: false }));

  /* cockpit interior */
  // floor + center tunnel
  rounded(body, M.rubberTrim, 1.25, 0.08, 1.45, 0.05, 0, 0.925, -0.15, { seg: 3 });
  rounded(body, bodyMat, 0.22, 0.17, 1.2, 0.065, 0, 0.97, -0.15, { seg: 3 });
  rounded(body, M.creamLeather, 0.13, 0.07, 0.34, 0.035, 0, 1.06, -0.3);
  // gear lever
  capsule(body, M.chrome, 0.018, 0.11, 0, 1.11, -0.12, { radial: 8 });
  sphere(body, M.wood, 0.055, 0, 1.2, -0.12, 1, 1, 1, { seg: 16, rings: 10 });

  // seats
  const seats = [];
  for (const side of [-1, 1]) {
    const sx = side * 0.36;
    // cushion
    rounded(body, seatMat, 0.47, 0.16, 0.52, 0.075, sx, 1.0, -0.2, { seg: 4 });
    // bolsters
    rounded(body, seatMat, 0.085, 0.2, 0.5, 0.04, sx + side * 0.205, 1.05, -0.2, { seg: 3 });
    rounded(body, seatMat, 0.085, 0.2, 0.5, 0.04, sx - side * 0.205, 1.05, -0.2, { seg: 3 });
    // backrest
    const back = rounded(body, seatMat, 0.47, 0.6, 0.17, 0.08, sx, 1.27, -0.52, { rot: [-0.2, 0, 0], seg: 4 });
    // vertical tuck lines
    for (const off of [-0.11, 0, 0.11]) {
      rounded(body, M.tanLeather, 0.018, 0.42, 0.025, 0.008, sx + off, 1.28, -0.438, { rot: [-0.2, 0, 0], cast: false });
    }
    // headrest
    rounded(body, seatMat, 0.3, 0.2, 0.15, 0.07, sx, 1.61, -0.6, { rot: [-0.2, 0, 0], seg: 4 });
    for (const hs of [-0.08, 0.08]) capsule(body, M.chrome, 0.014, 0.15, sx + hs, 1.5, -0.58, { radial: 8, cast: false });
    // piping
    rounded(body, M.tanLeather, 0.45, 0.025, 0.04, 0.01, sx, 1.08, 0.06, { cast: false });
    seats.push(back);
  }

  // dashboard
  rounded(body, M.creamLeather, 1.3, 0.11, 0.3, 0.05, 0, 1.03, 0.38, { seg: 4 });
  rounded(body, bodyMat, 1.32, 0.17, 0.22, 0.065, 0, 0.95, 0.35, { seg: 4 });
  // gauges in front of the driver (x = +.36)
  for (const [gx, r] of [[0.26, 0.072], [0.44, 0.072]]) {
    const ring = torus(body, M.chrome, r, 0.018, gx, 1.065, 0.45, { rot: [0.15, 0, 0], radial: 8, tubular: 22 });
    const face = mesh(new THREE.CylinderGeometry(r - 0.004, r - 0.004, 0.02, 22), M.plateDark, gx, 1.065, 0.437, { rot: [Math.PI / 2 + 0.15, 0, 0], cast: false });
    body.add(face);
    capsule(body, M.creamLeather, 0.008, 0.075, gx + 0.018, 1.078, 0.46, { rot: [0, 0, -0.7], radial: 6, cast: false });
    sphere(body, M.gold, 0.014, gx, 1.065, 0.465, 1, 1, 0.6, { seg: 8, rings: 6, cast: false });
  }
  // passenger-side glovebox trim
  rounded(body, M.chrome, 0.34, 0.035, 0.03, 0.014, -0.34, 1.0, 0.462, { cast: false });

  // steering wheel
  const sw = add(body, new THREE.Group(), 0.36, 1.13, 0.2);
  sw.rotation.x = -0.5;
  torus(sw, M.wood, 0.125, 0.024, 0, 0, 0, { radial: 10, tubular: 28 });
  torus(sw, M.chrome, 0.128, 0.012, 0, 0, 0.012, { radial: 6, tubular: 28, cast: false });
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3 + Math.PI / 2;
    beam(sw, M.chrome, [0, 0, 0], [Math.cos(a) * 0.115, Math.sin(a) * 0.115, 0], 0.015, { radial: 8 });
  }
  sphere(sw, M.chrome, 0.042, 0, 0, 0.005, 1, 1, 0.55, { seg: 14, rings: 10 });
  sphere(sw, M.gemEmerald, 0.02, 0, 0, 0.03, 1, 1, 0.6, { seg: 10, rings: 6, cast: false });
  // steering column
  beam(body, M.blackPlastic, [0.36, 1.06, 0.45], [0.36, 1.12, 0.22], 0.035, { radial: 10, cyl: true });

  /* windshield */
  const wsCenter = new THREE.Vector3(0, 1.16, 0.47);
  const ws = roundedPanel(1.2, 0.5, 0.09, M.glass, { cast: false, receive: false });
  ws.position.copy(wsCenter); ws.rotation.x = -0.45;
  ws.renderOrder = 3;
  body.add(ws);
  // frame
  rounded(body, M.chrome, 1.31, 0.055, 0.065, 0.028, 0, 1.37, 0.355);
  rounded(body, M.chrome, 1.3, 0.05, 0.075, 0.026, 0, 0.95, 0.59);
  for (const side of [-1, 1]) {
    beam(body, M.chrome, [side * 0.64, 0.95, 0.585], [side * 0.625, 1.37, 0.36], 0.026, { radial: 10, cyl: true });
    // tiny wind wings
    beam(body, M.chrome, [side * 0.64, 0.95, 0.585], [side * 0.7, 1.2, 0.45], 0.014, { radial: 6 });
  }
  // rear-view mirror
  rounded(body, M.chrome, 0.22, 0.065, 0.04, 0.025, 0, 1.36, 0.39);
  rounded(body, M.glassDark, 0.19, 0.048, 0.02, 0.02, 0, 1.36, 0.37, { cast: false, rot: [0.4, 0, 0] });
  // wipers
  for (const side of [-1, 1]) {
    beam(body, M.blackPlastic, [side * 0.06, 0.975, 0.62], [side * 0.4, 1.09, 0.53], 0.012, { radial: 6, cast: false });
  }

  /* extra equipment visuals */
  if (extra === 'nitro') {
    for (const side of [-1, 1]) {
      const bottleMat = new THREE.MeshPhysicalMaterial({ color: 0x2097ff, metalness: 0.8, roughness: 0.18, clearcoat: 1, emissive: 0x0a2c55, emissiveIntensity: 0.45 });
      const b = mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.42, 18), bottleMat, side * 0.085, 1.16, -0.56, { rot: [-0.18, 0, 0] });
      body.add(b);
      sphere(body, bottleMat, 0.078, side * 0.085, 1.37, -0.598, 1, 0.7, 1, { seg: 16, rings: 10 });
      cylinder(body, M.chrome, 0.034, 0.045, 0.09, side * 0.085, 1.45, -0.615, { rot: [-0.18, 0, 0], radial: 12 });
      capsule(body, M.gemRuby, 0.022, 0.03, side * 0.085, 1.5, -0.63, { radial: 10, cast: false });
    }
    rounded(body, M.darkMetal, 0.36, 0.05, 0.09, 0.025, 0, 1.06, -0.52, { cast: false });
  }
  if (extra === 'frame') {
    // carbon front splitter & rear lip
    rounded(body, M.carbon, 1.52, 0.045, 0.3, 0.03, 0, 0.33, 1.86, { rot: [0.06, 0, 0] });
    rounded(body, M.carbon, 1.4, 0.04, 0.25, 0.03, 0, 0.36, -1.86, { rot: [-0.08, 0, 0] });
    rounded(body, M.carbon, 0.5, 0.02, 0.6, 0.02, 0, 0.905, 1.12, { rot: [0, 0, 0] });
  }

  /* violets everywhere */
  const flowers = makeVioletGarden(flowerPlacements(), detail);
  body.add(flowers);

  /* driver */
  let driverGroup = null, driverInfo = null;
  if (driver && heroId) {
    const isRon = heroId === 'ron';
    const dScale = isRon ? 0.72 : 0.82;
    driverGroup = buildHero(heroId, { pose: 'drive', scale: dScale, hairColor: hairColor ?? null });
    driverGroup.position.set(0.36, (isRon ? 1.03 - 0.45 * dScale : 1.015 - 0.94 * dScale), -0.2);
    driverGroup.rotation.y = 0;
    body.add(driverGroup);
    driverInfo = driverGroup;
  }

  /* wheels */
  const wheels = [];
  const wr = 0.37;
  for (const [x, z, front] of [[-0.8, 1.18, true], [0.8, 1.18, true], [-0.8, -1.18, false], [0.8, -1.18, false]]) {
    const pivot = add(group, new THREE.Group(), x, wr, z);
    const spin = new THREE.Group();
    pivot.add(spin);
    spin.add(buildWheel({ radius: wr, width: extra === 'tires' ? 0.31 : 0.27, rimMat, whitewall: detail, spokes: detail ? 8 : 5, tread: extra === 'tires' }));
    wheels.push({ pivot, spin, front, radius: wr, side: x < 0 ? -1 : 1 });
  }

  return {
    group, body, wheels, driver: driverInfo, type: 'lili',
    exhausts: [new THREE.Vector3(0.36, 0.34, -2.1), new THREE.Vector3(-0.36, 0.34, -2.1)],
    length: 4.0, width: 1.9, height: 1.5
  };
}

/* ================================================================== */
/*  Unified builders                                                   */
/* ================================================================== */
export function buildCarModel(carId, opts = {}) {
  return carId === 'lili' ? buildLiliCar(opts) : buildRedCar(opts);
}

/** Rival car with custom paint and (for convertibles) a driver. */
export function buildRivalCar(rival) {
  const paint = { ...(rival.paint || {}) };
  const opts = {
    paint, plate: rival.plate || rival.name, detail: false,
    driver: rival.carModel === 'lili', heroId: rival.hero, hairColor: rival.hair ?? null
  };
  const model = rival.carModel === 'lili' ? buildLiliCar(opts) : buildRedCar(opts);
  model.group.name = 'Rival_' + rival.id;
  return model;
}
