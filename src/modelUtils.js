import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  makeScaleTextures, makeFabricTexture, makeMetalFlakeTexture, makeWoodTexture
} from './textures.js';

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */
export function add(parent, child, x = 0, y = 0, z = 0) {
  child.position.set(x, y, z);
  parent.add(child);
  return child;
}

export function mesh(geo, mat, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.scale) {
    if (typeof opts.scale === 'number') m.scale.setScalar(opts.scale);
    else m.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
  }
  m.castShadow = opts.cast !== false;
  m.receiveShadow = opts.receive !== false;
  if (opts.name) m.name = opts.name;
  return m;
}

const sphereCache = new Map();
export function sphereGeo(seg = 18, rings = 12) {
  const k = seg + 'x' + rings;
  if (!sphereCache.has(k)) sphereCache.set(k, new THREE.SphereGeometry(1, seg, rings));
  return sphereCache.get(k);
}

export function sphere(parent, mat, r, x, y, z, sx = 1, sy = 1, sz = 1, opts = {}) {
  const m = mesh(sphereGeo(opts.seg || 18, opts.rings || 12), mat, x, y, z, { ...opts, scale: [r * sx, r * sy, r * sz] });
  parent.add(m);
  return m;
}

export function rounded(parent, mat, w, h, d, r, x, y, z, opts = {}) {
  const radius = Math.min(r, Math.min(w, h, d) / 2 - 0.001);
  const geo = new RoundedBoxGeometry(w, h, d, opts.seg || 4, Math.max(0.001, radius));
  const m = mesh(geo, mat, x, y, z, opts);
  parent.add(m);
  return m;
}

export function capsuleGeo(r, len, radial = 12, capSeg = 5) {
  return new THREE.CapsuleGeometry(r, len, capSeg, radial);
}

export function capsule(parent, mat, r, len, x, y, z, opts = {}) {
  const m = mesh(capsuleGeo(r, len, opts.radial || 12, opts.capSeg || 5), mat, x, y, z, opts);
  parent.add(m);
  return m;
}

export function cylinder(parent, mat, rTop, rBot, h, x, y, z, opts = {}) {
  const m = mesh(new THREE.CylinderGeometry(rTop, rBot, h, opts.radial || 16, opts.heightSeg || 1, !!opts.open), mat, x, y, z, opts);
  parent.add(m);
  return m;
}

export function torus(parent, mat, radius, tube, x, y, z, opts = {}) {
  const m = mesh(new THREE.TorusGeometry(radius, tube, opts.radial || 8, opts.tubular || 24, opts.arc || Math.PI * 2), mat, x, y, z, opts);
  parent.add(m);
  return m;
}

/** Smooth capsule-like bone/bar between two local points. */
export function beam(parent, mat, a, b, r, opts = {}) {
  const va = new THREE.Vector3(...(Array.isArray(a) ? a : a.toArray()));
  const vb = new THREE.Vector3(...(Array.isArray(b) ? b : b.toArray()));
  const dir = vb.clone().sub(va);
  const len = dir.length();
  const geo = opts.cyl
    ? new THREE.CylinderGeometry(r * (opts.taper ?? 1), r, len, opts.radial || 10, 1)
    : capsuleGeo(r, Math.max(0.001, len - r * 1.2), opts.radial || 10, opts.capSeg || 4);
  const m = mesh(geo, mat, 0, 0, 0, opts);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(m);
  return m;
}

/** Lathe geometry from [radius, y] profile points, with smooth normals. */
export function lathe(parent, mat, profile, x = 0, y = 0, z = 0, opts = {}) {
  const pts = profile.map(p => new THREE.Vector2(Math.max(0.0001, p[0]), p[1]));
  const geo = new THREE.LatheGeometry(pts, opts.segments || 24, opts.phiStart || 0, opts.phiLength || Math.PI * 2);
  geo.computeVertexNormals();
  const m = mesh(geo, mat, x, y, z, opts);
  parent.add(m);
  return m;
}

/** Extrude a smooth closed 2D silhouette given in [z, y] into a car body along X. */
export function extrudeProfile(profileZY, width, bevel, mat, opts = {}) {
  const curve = new THREE.CatmullRomCurve3(
    profileZY.map(([z, y]) => new THREE.Vector3(-z, y, 0)), true, 'centripetal', 0.5
  );
  const pts = curve.getPoints(opts.samples || 96);
  const shape = new THREE.Shape();
  pts.forEach((p, i) => i ? shape.lineTo(p.x, p.y) : shape.moveTo(p.x, p.y));
  shape.closePath();
  let geo = new THREE.ExtrudeGeometry(shape, {
    depth: width, steps: 1, curveSegments: 6,
    bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: opts.bevelSegments || 4
  });
  geo.rotateY(Math.PI / 2);
  geo.translate(-width / 2, 0, 0);
  geo = mergeVertices(geo, 0.0005);
  geo.computeVertexNormals();
  if (opts.uvScale) {
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * opts.uvScale[0], uv.getY(i) * opts.uvScale[1]);
  }
  const m = mesh(geo, mat, 0, 0, 0, opts);
  return m;
}

/** Flat shape panel placed on a car side (points as [z, y]). */
export function sidePanel(pointsZY, x, mat, opts = {}) {
  const shape = new THREE.Shape();
  pointsZY.forEach(([z, y], i) => i ? shape.lineTo(-z, y) : shape.moveTo(-z, y));
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape, 8);
  geo.rotateY(Math.PI / 2);
  const m = mesh(geo, mat, x, 0, 0, { cast: false, ...opts });
  return m;
}

export function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export function roundedPanel(w, h, r, mat, opts = {}) {
  const geo = new THREE.ShapeGeometry(roundedRectShape(w, h, r), 8);
  return mesh(geo, mat, 0, 0, 0, opts);
}

/** Fan-shaped fin (fish fins, plant leaves) lying in XY plane, pointing +Y, thickness via Extrude. */
export function finGeometry(width, height, depth = 0.035, rays = 4) {
  const s = new THREE.Shape();
  s.moveTo(-width * 0.26, 0);
  s.quadraticCurveTo(-width * 0.72, height * 0.34, -width * 0.5, height);
  for (let i = 1; i <= rays; i++) {
    const t = i / rays;
    const x = -width * 0.5 + width * t;
    const yPeak = height * (0.86 + 0.14 * Math.sin(t * Math.PI));
    const yDip = height * (0.62 - 0.12 * Math.sin(t * Math.PI));
    if (i < rays) s.quadraticCurveTo(x - width / rays * 0.25, yPeak, x - width / rays * 0.5, yDip);
    else s.quadraticCurveTo(x + width * 0.02, yPeak, x, yPeak);
  }
  s.quadraticCurveTo(width * 0.72, height * 0.34, width * 0.26, 0);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth, steps: 1, bevelEnabled: true, bevelThickness: depth * 0.35, bevelSize: depth * 0.45, bevelSegments: 2, curveSegments: 8 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/** Curved fin in YZ plane (used as dorsal fin): shape in Z'd (back = -Z) and Y. */
export function dorsalFinGeometry(length, height, depth = 0.05, rays = 3) {
  const s = new THREE.Shape();
  // base starts at front-top, sweeps backward
  s.moveTo(0, 0);
  s.quadraticCurveTo(-length * 0.1, height * 0.85, -length * 0.42, height);
  for (let i = 1; i < rays; i++) {
    const t = i / rays;
    s.quadraticCurveTo(-length * (0.42 + 0.34 * t), height * (0.78 - 0.1 * t), -length * (0.5 + 0.38 * t), height * (0.72 - 0.2 * t));
    s.quadraticCurveTo(-length * (0.6 + 0.4 * t), height * (0.92 - 0.24 * t), -length * (0.78 + 0.22 * t), height * (0.82 - 0.26 * t));
  }
  s.quadraticCurveTo(-length * 1.18, height * 0.38, -length, 0);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth, steps: 1, bevelEnabled: true, bevelThickness: depth * 0.3, bevelSize: depth * 0.4, bevelSegments: 2, curveSegments: 8 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/* ------------------------------------------------------------------ */
/*  Materials                                                          */
/* ------------------------------------------------------------------ */
let MATS = null;

export function getMats() {
  if (MATS) return MATS;
  const scale = makeScaleTextures();
  const fabric = makeFabricTexture();
  const flake = makeMetalFlakeTexture();
  const wood = makeWoodTexture();
  flake.repeat.set(6, 6);
  fabric.repeat.set(4, 4);
  wood.repeat.set(1, 2);

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const phys = (o) => new THREE.MeshPhysicalMaterial(o);
  const M = {};

  M.scaleBlue = phys({
    color: 0x3f9af0, map: scale.map, bumpMap: scale.bump, bumpScale: 0.035,
    roughness: 0.4, metalness: 0.05, clearcoat: 0.45, clearcoatRoughness: 0.35, envMapIntensity: 0.9
  });
  M.fishBelly = std({ color: 0xbfeaf5, roughness: 0.46, metalness: 0.02 });
  M.fishFin = std({ color: 0x2f86d8, roughness: 0.42, metalness: 0.05, side: THREE.DoubleSide });
  M.fishFinLight = std({ color: 0x63c7ee, roughness: 0.38, metalness: 0.04, side: THREE.DoubleSide });
  M.fishLip = std({ color: 0xff8e7e, roughness: 0.42 });
  M.fishMouth = std({ color: 0x3d1524, roughness: 0.7 });
  M.fishDark = std({ color: 0x173f74, roughness: 0.55 });
  M.scaleBlueBump = M.scaleBlue;

  M.skin = std({ color: 0xf0b48e, roughness: 0.52 });
  M.skinShade = std({ color: 0xd99a76, roughness: 0.55 });
  M.blush = std({ color: 0xef8f8f, roughness: 0.65, transparent: true, opacity: 0.4 });
  M.lip = std({ color: 0xd9526b, roughness: 0.4 });
  M.eyeWhite = std({ color: 0xfbfbf6, roughness: 0.22, metalness: 0.0 });
  M.irisIra = phys({ color: 0x37a6d8, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  M.irisRon = phys({ color: 0xf2a42c, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  M.pupil = std({ color: 0x0a0c0d, roughness: 0.15 });
  M.highlight = std({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.6, roughness: 0.1 });
  M.browIra = std({ color: 0x9a6b33, roughness: 0.6 });
  M.browRon = std({ color: 0x143563, roughness: 0.6 });
  M.blonde = std({ color: 0xf6d06b, roughness: 0.36, metalness: 0.12 });
  M.blondeDark = phys({ color: 0xd9a83e, roughness: 0.42, metalness: 0.12, clearcoat: 0.35 });
  M.hairDark = phys({ color: 0x2a1f3d, roughness: 0.4, clearcoat: 0.4 });
  M.hairSilver = phys({ color: 0xdedde6, roughness: 0.4, clearcoat: 0.4 });
  M.greenShirt = std({ color: 0x258a4f, roughness: 0.72, bumpMap: fabric, bumpScale: 0.012 });
  M.greenShirtLight = std({ color: 0x3aa666, roughness: 0.68, bumpMap: fabric, bumpScale: 0.01 });
  M.denim = std({ color: 0x2f5f96, roughness: 0.86, bumpMap: fabric, bumpScale: 0.018 });
  M.denimDark = std({ color: 0x224571, roughness: 0.88, bumpMap: fabric, bumpScale: 0.018 });
  M.boot = std({ color: 0x4a2c1a, roughness: 0.5, metalness: 0.05 });
  M.bootSole = std({ color: 0x1d1512, roughness: 0.8 });
  M.beltBrown = std({ color: 0x5a341d, roughness: 0.5 });
  M.gold = phys({ color: 0xffc635, metalness: 0.95, roughness: 0.2, clearcoat: 0.5, envMapIntensity: 1.4 });
  M.goldDark = std({ color: 0xb98515, metalness: 0.9, roughness: 0.32, envMapIntensity: 1.2 });
  M.gemRuby = phys({ color: 0xe41f45, metalness: 0.2, roughness: 0.08, clearcoat: 1, emissive: 0x7a0a1e, emissiveIntensity: 0.55, envMapIntensity: 1.5 });
  M.gemEmerald = phys({ color: 0x1fd688, metalness: 0.25, roughness: 0.08, clearcoat: 1, emissive: 0x065c36, emissiveIntensity: 0.55, envMapIntensity: 1.5 });
  M.gemSapphire = phys({ color: 0x2f8cff, metalness: 0.25, roughness: 0.08, clearcoat: 1, emissive: 0x0b2d75, emissiveIntensity: 0.55, envMapIntensity: 1.5 });
  M.beltBlack = std({ color: 0x16181a, roughness: 0.62, bumpMap: fabric, bumpScale: 0.012 });
  M.giPants = std({ color: 0x1c2a4c, roughness: 0.82, bumpMap: fabric, bumpScale: 0.015 });
  M.headband = std({ color: 0xe12c30, roughness: 0.66, bumpMap: fabric, bumpScale: 0.014 });
  M.headbandDark = std({ color: 0xa81a20, roughness: 0.7 });

  M.bone = std({ color: 0xeee5cf, roughness: 0.66, metalness: 0.02 });
  M.boneShade = std({ color: 0xc8bda2, roughness: 0.74 });
  M.socket = std({ color: 0x120f0c, roughness: 0.9 });
  M.eyeGlow = std({ color: 0xff3b2f, emissive: 0xff2a1a, emissiveIntensity: 2.2, roughness: 0.3 });

  M.chrome = std({ color: 0xf2f4f6, metalness: 1.0, roughness: 0.1, envMapIntensity: 1.5 });
  M.chromeDark = std({ color: 0x9aa3a8, metalness: 0.95, roughness: 0.22, envMapIntensity: 1.2 });
  M.steel = std({ color: 0x596168, metalness: 0.85, roughness: 0.38, envMapIntensity: 1.0 });
  M.darkMetal = std({ color: 0x23272b, metalness: 0.7, roughness: 0.42 });
  M.rubber = std({ color: 0x121314, roughness: 0.93, metalness: 0.0 });
  M.rubberTrim = std({ color: 0x1c1e20, roughness: 0.78 });
  M.blackPlastic = std({ color: 0x151719, roughness: 0.5, metalness: 0.1 });
  M.creamLeather = std({ color: 0xf2e2c4, roughness: 0.5, bumpMap: fabric, bumpScale: 0.008 });
  M.tanLeather = std({ color: 0xb9844e, roughness: 0.55, bumpMap: fabric, bumpScale: 0.008 });
  M.wood = std({ color: 0x5c371c, map: wood, roughness: 0.35, clearcoat: 0.5 });
  M.glass = phys({ color: 0x162a31, metalness: 0.1, roughness: 0.04, transparent: true, opacity: 0.42, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false });
  M.glassDark = phys({ color: 0x0c1a20, metalness: 0.35, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.7 });
  M.lens = std({ color: 0xfff8e0, emissive: 0xffefb5, emissiveIntensity: 1.35, roughness: 0.12, metalness: 0.3 });
  M.lensAmber = std({ color: 0xffa726, emissive: 0xff8a10, emissiveIntensity: 1.0, roughness: 0.2 });
  M.lensRed = std({ color: 0xff2d2d, emissive: 0xff1414, emissiveIntensity: 1.4, roughness: 0.2 });
  M.plateDark = std({ color: 0x1d2522, roughness: 0.55 });
  M.carbon = phys({ color: 0x1b1f22, metalness: 0.55, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, bumpMap: fabric, bumpScale: 0.01, envMapIntensity: 1.1 });

  M.paintGray = makePaint(0x878f96, 0.62, 0.26);
  M.paintRed = makePaint(0xd1262b, 0.45, 0.22);
  M.paintPurple = makePaint(0x7b2fd0, 0.62, 0.22);
  M.flameOrange = new THREE.MeshBasicMaterial({ color: 0xffa53a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });

  MATS = M;
  return M;
}

export function makePaint(color, metalness = 0.6, roughness = 0.24, flake = null) {
  return new THREE.MeshPhysicalMaterial({
    color, metalness, roughness, clearcoat: 1.0, clearcoatRoughness: 0.06,
    envMapIntensity: 1.35, bumpMap: flake, bumpScale: 0.004
  });
}

/** Make a cached geometry usable for merged/instanced use, with vertex normals. */
export function prepGeo(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (!g.attributes.normal) g.computeVertexNormals();
  return g;
}

export { mergeGeometries, mergeVertices, RoundedBoxGeometry };
