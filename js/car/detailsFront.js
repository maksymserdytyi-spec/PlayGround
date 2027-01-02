import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PI, smooth, roundedRectShape, polygonShape, mesh, frontMesh, roundedBox } from './geometry.js';
import { audiRings, mercStar } from './wheels.js';
import { makeTextTexture } from '../textures.js';

function plate(text, x, y, z, front = true) {
  const g = new THREE.Group();
  const tex = makeTextTexture(text, {
    width: 512, height: 128, bg: '#eceff2', border: '#1a1c20', radius: 10, color: '#15171b',
    size: 62, weight: 800, font: 'Unbounded, Arial, sans-serif',
  });
  const back = roundedBox(0.49, 0.125, 0.018, 0.01, 2, new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.5 }));
  g.add(back);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.465, 0.108), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  face.position.z = 0.011;
  g.add(face);
  g.position.set(x, y, z);
  if (front) g.rotation.y = PI;
  return g;
}

function headlightGroup(side, x, y, z, rotY, housingShape, lensOffsets, drlShape) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  grp.rotation.y = rotY;
  return { grp, housingShape, lensOffsets, drlShape, side };
}

function finishHeadlight(cfg, mats) {
  const { grp, housingShape, lensOffsets, drlShape } = cfg;
  const housing = frontMesh(housingShape, mats.glossBlack, 0, 0, 0, 0.055, 0.01);
  grp.add(housing);
  // LED daytime running strip(s)
  for (const r of (drlShape || [])) {
    const m = frontMesh(polygonShape(r.pts, r.rad ?? 0.008), mats[r.mat || 'drl'], r.x || 0, r.y || 0, -0.012, 0.022, 0.005);
    grp.add(m);
  }
  // projector lenses
  for (const l of lensOffsets) {
    const lens = new THREE.Mesh(new THREE.SphereGeometry(l.r || 0.032, 16, 12), mats.headLens);
    lens.scale.z = 0.45;
    lens.position.set(l.x, l.y, -0.04);
    grp.add(lens);
    const rim = new THREE.Mesh(new THREE.TorusGeometry((l.r || 0.032) * 1.22, 0.007, 8, 24), mats.chrome);
    rim.position.set(l.x, l.y, -0.026);
    grp.add(rim);
  }
  return grp;
}

function grilleOctagon(hw, hh, cut) {
  return polygonShape([
    [-hw + cut, hh], [hw - cut, hh], [hw, hh - cut], [hw, -hh + cut],
    [hw - cut, -hh], [-hw + cut, -hh], [-hw, -hh + cut], [-hw, hh - cut],
  ], 0.035);
}

function put(parent, obj, x, y, z) { obj.position.set(x, y, z); parent.add(obj); return obj; }

function trapezoid(halfTop, halfBottom, halfH) {
  return polygonShape([
    [-halfTop, halfH], [halfTop, halfH], [halfBottom, -halfH], [-halfBottom, -halfH],
  ], 0.045);
}

/* ================================================================== */
/*  AUDI Q7                                                            */
/* ================================================================== */
function buildQ7Front(front, mats, style, def) {
  const zN = -2.548;
  const gy = 0.70;

  // Singleframe grille
  front.add(frontMesh(grilleOctagon(0.50, 0.315, 0.105), mats.chrome, 0, gy, zN - 0.006, 0.045, 0.012));
  front.add(frontMesh(grilleOctagon(0.462, 0.277, 0.088), mats.glossBlack, 0, gy, zN - 0.026, 0.04, 0.008));
  for (let i = 0; i < 6; i++) {
    const slat = roundedBox(0.86 - Math.abs(i - 2.5) * 0.035, 0.026, 0.035, 0.011, 2, mats.chrome);
    slat.position.set(0, gy - 0.215 + i * 0.086, zN - 0.062);
    front.add(slat);
  }
  const rings = audiRings(mats, 1.0);
  rings.position.set(0, gy, zN - 0.1);
  front.add(rings);

  // Side air intakes
  for (const side of [-1, 1]) {
    const intake = polygonShape([[-0.17, 0.10], [0.17, 0.07], [0.145, -0.10], [-0.12, -0.12]], 0.035);
    front.add(frontMesh(intake, mats.glossBlack, side * 0.65, 0.47, zN + 0.008, 0.04, 0.008));
    const blade = roundedBox(0.29, 0.028, 0.038, 0.012, 2, mats.chrome);
    blade.position.set(side * 0.655, 0.50, zN - 0.014);
    front.add(blade);
    const blade2 = roundedBox(0.24, 0.018, 0.03, 0.008, 2, mats.darkChrome);
    blade2.position.set(side * 0.66, 0.43, zN - 0.012);
    front.add(blade2);
  }

  // Lower skid plate + splitter lip
  put(front, roundedBox(1.36, 0.05, 0.10, 0.02, 2, mats.plastic), 0, 0.335, zN + 0.06);
  put(front, roundedBox(0.70, 0.042, 0.085, 0.018, 2, mats.chrome), 0, 0.335, zN + 0.005);

  // Matrix LED headlights
  for (const side of [-1, 1]) {
    const shape = polygonShape([
      [-0.165, -0.048], [0.125, -0.062], [0.17, 0.008], [0.095, 0.066], [-0.125, 0.052], [-0.172, 0.002],
    ], 0.02);
    const drl = [
      { pts: [[-0.14, 0.032], [0.125, 0.046], [0.132, 0.022], [-0.135, 0.010]], x: 0, y: 0, rad: 0.006 },
      { pts: [[-0.15, -0.018], [-0.12, -0.036], [-0.105, -0.018], [-0.135, -0.002]], x: 0, y: 0, rad: 0.004 },
    ];
    const cfg = headlightGroup(side, side * 0.655, 0.91, zN + 0.05, -side * 0.16, shape,
      [{ x: -0.06, y: -0.004, r: 0.035 }, { x: 0.035, y: 0.002, r: 0.033 }], drl);
    front.add(finishHeadlight(cfg, mats));
  }

  // Front camera + sensors
  const cam = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.03, 20), mats.glossBlack);
  cam.rotation.x = PI / 2; cam.position.set(0, 0.77, zN - 0.085);
  front.add(cam);

  front.add(plate('AURA Q7', 0, 0.52, zN - 0.11, true));
}

/* ================================================================== */
/*  MERCEDES-BENZ GLE 450                                              */
/* ================================================================== */
function buildGleFront(front, mats, style, def) {
  const zN = -2.492;
  const gy = 0.71;

  // Panamericana grille
  front.add(frontMesh(trapezoid(0.50, 0.40, 0.30), mats.chrome, 0, gy, zN - 0.004, 0.045, 0.012));
  front.add(frontMesh(trapezoid(0.465, 0.365, 0.268), mats.glossBlack, 0, gy, zN - 0.024, 0.04, 0.008));
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.092;
    const h = 0.43 - Math.abs(i) * 0.022;
    const slat = roundedBox(0.025, h, 0.036, 0.01, 2, mats.chrome);
    slat.position.set(x, gy, zN - 0.058);
    front.add(slat);
  }
  // centre star on gloss disc
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.05, 36), mats.glossBlack);
  disc.rotation.x = PI / 2; disc.position.set(0, gy, zN - 0.07);
  front.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.014, 10, 44), mats.chrome);
  ring.position.set(0, gy, zN - 0.097);
  front.add(ring);
  const star = mercStar(mats, 1.25);
  star.position.set(0, gy, zN - 0.1);
  front.add(star);

  // AMG front apron
  const apron = polygonShape([[-0.64, 0.11], [0.64, 0.11], [0.70, 0.04], [0.60, -0.12], [-0.60, -0.12], [-0.70, 0.04]], 0.05);
  front.add(frontMesh(apron, mats.glossBlack, 0, 0.455, zN + 0.0, 0.045, 0.012));
  put(front, roundedBox(1.15, 0.028, 0.025, 0.012, 2, mats.chrome), 0, 0.49, zN - 0.028);
  put(front, roundedBox(0.86, 0.022, 0.025, 0.01, 2, mats.darkChrome), 0, 0.43, zN - 0.024);
  for (const side of [-1, 1]) {
    const fin = polygonShape([[-0.14, 0.075], [0.16, 0.065], [0.13, -0.07], [-0.1, -0.075]], 0.03);
    front.add(frontMesh(fin, mats.black, side * 0.70, 0.535, zN + 0.068, 0.035, 0.008));
    const fang = roundedBox(0.026, 0.17, 0.04, 0.01, 2, mats.chrome);
    fang.position.set(side * 0.695, 0.54, zN + 0.045);
    front.add(fang);
  }
  // chrome splitter
  put(front, roundedBox(1.42, 0.034, 0.11, 0.014, 2, mats.chrome), 0, 0.345, zN + 0.02);

  // Slim LED headlights
  for (const side of [-1, 1]) {
    const shape = polygonShape([
      [-0.16, -0.032], [0.12, -0.052], [0.165, 0.008], [0.095, 0.052], [-0.12, 0.048], [-0.165, 0.01],
    ], 0.018);
    const drl = [
      { pts: [[-0.145, 0.032], [0.115, 0.040], [0.13, 0.02], [-0.135, 0.012]], x: 0, y: 0, rad: 0.004 },
      { pts: [[0.02, -0.022], [0.07, -0.03], [0.085, 0.004], [0.03, 0.012]], x: 0, y: 0, rad: 0.004 },
    ];
    const cfg = headlightGroup(side, side * 0.665, 0.945, zN + 0.06, -side * 0.16, shape,
      [{ x: -0.065, y: 0.004, r: 0.026 }, { x: 0.0, y: 0.004, r: 0.026 }], drl);
    front.add(finishHeadlight(cfg, mats));
  }

  front.add(plate('AURA GLE', 0, 0.57, zN - 0.045, true));
}

/* ================================================================== */
/*  MERCEDES-AMG G 63                                                  */
/* ================================================================== */
function buildG63Front(front, mats, style, def) {
  const zN = -2.275;
  const gy = 1.02;

  // Upright AMG grille with vertical chrome slats
  front.add(frontMesh(roundedRectShape(0, gy, 0.86, 0.46, 0.075), mats.chrome, 0, 0, zN - 0.005, 0.05, 0.012));
  front.add(frontMesh(roundedRectShape(0, gy, 0.79, 0.39, 0.055), mats.glossBlack, 0, 0, zN - 0.028, 0.045, 0.008));
  for (let i = -2; i <= 2; i++) {
    const slat = roundedBox(0.032, 0.35, 0.042, 0.012, 2, mats.chrome);
    slat.position.set(i * 0.135, gy, zN - 0.064);
    front.add(slat);
  }
  // dark disc + star
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.112, 0.112, 0.05, 32), mats.glossBlack);
  disc.rotation.x = PI / 2; disc.position.set(0, gy, zN - 0.08);
  front.add(disc);
  const star = mercStar(mats, 1.02);
  star.position.set(0, gy, zN - 0.108);
  front.add(star);

  // Round LED headlights with halo DRL
  for (const side of [-1, 1]) {
    const hx = side * 0.685, hy = 0.995;
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.15, 0.09, 36), mats.glossBlack);
    housing.rotation.x = PI / 2; housing.position.set(hx, hy, zN + 0.035);
    front.add(housing);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 12, 44), mats.chrome);
    ring.position.set(hx, hy, zN - 0.02);
    front.add(ring);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.108, 0.025, 36), mats.headLens);
    lens.rotation.x = PI / 2; lens.position.set(hx, hy, zN - 0.028);
    front.add(lens);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.012, 10, 44), mats.drlWarm);
    halo.position.set(hx, hy, zN - 0.046);
    front.add(halo);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 18, 12), mats.headLens);
    eye.scale.z = 0.5; eye.position.set(hx, hy, zN - 0.05);
    front.add(eye);
    const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.012, 16), mats.black);
    dot.rotation.x = PI / 2; dot.position.set(hx, hy, zN - 0.068);
    front.add(dot);
    // indicator on the fender top
    const ind = roundedBox(0.15, 0.034, 0.085, 0.014, 2, mats.indicator);
    ind.position.set(side * 0.66, 1.235, -2.08);
    front.add(ind);
  }

  // Heavy-duty steel bumper
  put(front, roundedBox(1.84, 0.25, 0.15, 0.05, 3, mats.darkChrome), 0, 0.60, zN + 0.005);
  put(front, roundedBox(1.62, 0.13, 0.15, 0.04, 3, mats.plastic), 0, 0.445, zN + 0.015);
  put(front, roundedBox(0.72, 0.04, 0.13, 0.02, 2, mats.chrome), 0, 0.415, zN - 0.02);
  for (const side of [-1, 1]) {
    const sensor = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 20), mats.glossBlack);
    sensor.rotation.x = PI / 2; sensor.position.set(side * 0.56, 0.61, zN - 0.075);
    front.add(sensor);
  }

  front.add(plate('AURA G63', 0, 0.66, zN - 0.09, true));
}

export function buildFrontDetails(def, style, mats) {
  const grp = new THREE.Group();
  const front = new THREE.Group();
  front.name = 'frontDetails';
  grp.add(front);
  if (def.id === 'q7') buildQ7Front(front, mats, style, def);
  else if (def.id === 'gle') buildGleFront(front, mats, style, def);
  else buildG63Front(front, mats, style, def);
  return grp;
}
