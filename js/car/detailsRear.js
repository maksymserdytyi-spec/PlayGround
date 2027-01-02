import * as THREE from 'three';
import { PI, polygonShape, roundedRectShape, rearMesh, roundedBox } from './geometry.js';
import { audiRings, mercStar, makeWheel } from './wheels.js';
import { makeTextTexture } from '../textures.js';

function put(parent, obj, x, y, z) { obj.position.set(x, y, z); parent.add(obj); return obj; }

function badgeTexture(text, opts = {}) {
  return makeTextTexture(text, {
    width: 512, height: 128, size: opts.size || 74, weight: 700, color: opts.color || '#d9dde3',
    font: 'Unbounded, Arial, sans-serif', wrap: false,
  });
}

function addBadge(parent, text, x, y, z, w = 0.28, opts = {}) {
  const tex = badgeTexture(text, opts);
  const mat = new THREE.MeshStandardMaterial({
    map: tex, transparent: true, metalness: 0.9, roughness: 0.25, color: opts.tint || 0xffffff,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.25), mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

function makePlateRear(text, x, y, z, scale = 1) {
  const g = new THREE.Group();
  const back = roundedBox(0.49 * scale, 0.125 * scale, 0.018, 0.01, 2, new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.5 }));
  g.add(back);
  const tex = makeTextTexture(text, {
    width: 512, height: 128, bg: '#eceff2', border: '#1a1c20', radius: 10, color: '#15171b',
    size: 62, weight: 800, font: 'Unbounded, Arial, sans-serif',
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.465 * scale, 0.108 * scale), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  face.position.z = 0.011;
  g.add(face);
  // small plate lamps
  for (const sx of [-1, 1]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.035 * scale, 0.012, 0.02), new THREE.MeshBasicMaterial({ color: 0xfff1cf }));
    lamp.position.set(sx * 0.14 * scale, 0.075 * scale, 0.005);
    g.add(lamp);
  }
  g.position.set(x, y, z);
  return g;
}

function exhaustTip(mats, r = 0.055, len = 0.14, oval = 1) {
  const g = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24, 1, true), mats.chrome);
  outer.rotation.x = PI / 2; outer.scale.x = oval;
  outer.material = mats.chrome.clone(); outer.material.side = THREE.DoubleSide;
  g.add(outer);
  const inner = new THREE.Mesh(new THREE.CircleGeometry(r * 0.86, 24), new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }));
  inner.scale.x = oval; inner.position.z = -len * 0.32;
  inner.rotation.y = PI; // face rear (+Z)
  g.add(inner);
  return g;
}

/* ================================================================== */
function buildQ7Rear(rear, mats, style, def, lights) {
  const zR = 2.552;
  // wraparound tail lamp clusters
  for (const side of [-1, 1]) {
    const shape = polygonShape([[-0.20, -0.025], [0.17, -0.06], [0.215, 0.005], [0.12, 0.065], [-0.17, 0.055], [-0.22, 0.01]], 0.025);
    rear.add(rearMesh(shape, mats.glossBlack, side * 0.63, 0.99, zR - 0.01, 0.045, 0.01));
    const inner = polygonShape([[-0.175, -0.018], [0.15, -0.046], [0.185, 0.01], [0.10, 0.05], [-0.15, 0.042], [-0.19, 0.01]], 0.02);
    const lamp = rearMesh(inner, mats.tail, side * 0.63, 0.99, zR + 0.012, 0.035, 0.008);
    rear.add(lamp);
    // side wrap segment vision
    const seg = roundedBox(0.026, 0.085, 0.2, 0.012, 2, mats.tail);
    seg.position.set(side * 0.825, 0.985, zR - 0.11);
    seg.rotation.y = -side * 0.25;
    rear.add(seg);
  }
  // seamless light bar
  const bar = roundedBox(1.03, 0.032, 0.028, 0.012, 2, mats.tail);
  bar.position.set(0, 0.995, zR + 0.008);
  rear.add(bar); lights.tailExtras.push(bar);
  // chrome strip + rings
  const strip = roundedBox(1.22, 0.026, 0.025, 0.01, 2, mats.chrome);
  strip.position.set(0, 0.925, zR + 0.0); rear.add(strip);
  const rings = audiRings(mats, 0.62);
  rings.position.set(0, 0.862, zR + 0.005);
  rear.add(rings);

  // tailgate crease under glass
  const seam = roundedBox(1.36, 0.018, 0.02, 0.008, 1, mats.plastic);
  seam.position.set(0, 1.10, zR - 0.015); rear.add(seam);

  // bumper
  put(rear, roundedBox(1.68, 0.22, 0.10, 0.04, 3, mats.plastic), 0, 0.48, zR - 0.025);
  put(rear, roundedBox(1.50, 0.03, 0.075, 0.012, 2, mats.chrome), 0, 0.575, zR + 0.012);
  put(rear, roundedBox(1.22, 0.10, 0.07, 0.025, 2, mats.glossBlack), 0, 0.405, zR - 0.01);
  for (const side of [-1, 1]) {
    // exhaust finishers
    const tip = roundedBox(0.20, 0.068, 0.07, 0.022, 3, mats.chrome);
    tip.position.set(side * 0.55, 0.40, zR + 0.03); rear.add(tip);
    const tipIn = roundedBox(0.165, 0.040, 0.03, 0.012, 2, mats.black);
    tipIn.position.set(side * 0.55, 0.40, zR + 0.065); rear.add(tipIn);
    // reflectors
    put(rear, roundedBox(0.035, 0.13, 0.025, 0.01, 2, mats.tailDim), side * 0.81, 0.52, zR - 0.005);
  }

  // high-mount stop lamp on the spoiler
  const hm = roundedBox(0.46, 0.022, 0.022, 0.008, 2, mats.tail);
  hm.position.set(0, 1.73, 1.325); rear.add(hm); lights.brakeExtras.push(hm);

  rear.add(makePlateRear(def.style ? def.style.plateText : 'AURA Q7', 0, 0.775, zR + 0.04));
  addBadge(rear, 'Q7', -0.48, 0.65, zR + 0.02, 0.21, { size: 84 });
  addBadge(rear, 'quattro', 0.52, 0.66, zR + 0.02, 0.25, { size: 64, color: '#aeb4bd' });
}

/* ================================================================== */
function buildGleRear(rear, mats, style, def, lights) {
  const zR = 2.512;
  for (const side of [-1, 1]) {
    const shape = polygonShape([[-0.26, -0.03], [0.18, -0.05], [0.23, 0.005], [0.14, 0.05], [-0.20, 0.04], [-0.27, 0.005]], 0.02);
    rear.add(rearMesh(shape, mats.glossBlack, side * 0.61, 1.01, zR - 0.015, 0.045, 0.01));
    const inner = polygonShape([[-0.225, -0.018], [0.155, -0.034], [0.19, 0.006], [0.11, 0.035], [-0.175, 0.03], [-0.24, 0.006]], 0.015);
    rear.add(rearMesh(inner, mats.tail, side * 0.61, 1.01, zR + 0.005, 0.035, 0.008));
    // side wrap
    const seg = roundedBox(0.025, 0.07, 0.22, 0.012, 2, mats.tail);
    seg.position.set(side * 0.845, 1.005, zR - 0.13); seg.rotation.y = -side * 0.28; rear.add(seg);
  }
  // chrome strip between lamps and star
  put(rear, roundedBox(1.24, 0.024, 0.026, 0.01, 2, mats.chrome), 0, 0.985, zR + 0.0);
  const star = mercStar(mats, 0.72);
  star.position.set(0, 1.085, zR + 0.005); rear.add(star);
  // small gloss panel behind star
  put(rear, roundedBox(0.5, 0.16, 0.014, 0.03, 2, mats.paint), 0, 0.99, zR - 0.02);

  // rear apron
  put(rear, roundedBox(1.70, 0.22, 0.10, 0.04, 3, mats.glossBlack), 0, 0.48, zR - 0.025);
  put(rear, roundedBox(1.50, 0.028, 0.075, 0.012, 2, mats.chrome), 0, 0.59, zR + 0.014);
  put(rear, roundedBox(1.12, 0.10, 0.075, 0.025, 2, mats.plastic), 0, 0.40, zR - 0.012);
  for (const side of [-1, 1]) {
    for (const dx of [-0.062, 0.062]) {
      const tip = exhaustTip(mats, 0.048, 0.15);
      tip.position.set(side * 0.585 + dx, 0.395, zR + 0.035); rear.add(tip);
    }
    put(rear, roundedBox(0.036, 0.135, 0.025, 0.01, 2, mats.tailDim), side * 0.815, 0.53, zR - 0.01);
  }

  // high-mount stop lamp at the coupe spoiler
  const hm = roundedBox(0.42, 0.022, 0.022, 0.008, 2, mats.tail);
  hm.position.set(0, 1.505, 1.505); rear.add(hm); lights.brakeExtras.push(hm);

  rear.add(makePlateRear('AURA GLE', 0, 0.79, zR + 0.038));
  addBadge(rear, 'GLE 450', -0.49, 0.70, zR + 0.015, 0.32, { size: 66 });
  addBadge(rear, '4MATIC', 0.52, 0.945, zR + 0.01, 0.24, { size: 56, color: '#aeb4bd' });
}

/* ================================================================== */
function buildG63Rear(rear, mats, style, def, lights) {
  const zR = 2.148;
  // spare wheel on the tailgate (facing rear +Z)
  const spare = makeWheel(def, mats, { radius: 0.385, width: 0.31, rimRadius: 0.25, noCaliper: true });
  spare.pivot.rotation.y = -PI / 2;
  spare.pivot.position.set(0.06, 0.99, zR + 0.21);
  rear.add(spare.pivot);
  // mount arm
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.26, 20), mats.darkChrome);
  arm.rotation.x = PI / 2; arm.position.set(0.06, 0.99, zR + 0.04); rear.add(arm);

  for (const side of [-1, 1]) {
    // vertical tail lamp
    put(rear, roundedBox(0.085, 0.25, 0.045, 0.025, 3, mats.glossBlack), side * 0.745, 0.86, zR + 0.02);
    const lamp = roundedBox(0.062, 0.20, 0.035, 0.02, 3, mats.tail);
    lamp.position.set(side * 0.745, 0.855, zR + 0.042); rear.add(lamp); lights.tailExtras.push(lamp);
    put(rear, roundedBox(0.062, 0.045, 0.03, 0.014, 2, mats.indicator), side * 0.745, 0.79, zR + 0.05);
  }

  // heavy rear bumper
  put(rear, roundedBox(1.84, 0.22, 0.16, 0.05, 3, mats.darkChrome), 0, 0.56, zR + 0.02);
  put(rear, roundedBox(1.64, 0.12, 0.14, 0.035, 3, mats.plastic), 0, 0.43, zR + 0.035);
  put(rear, roundedBox(0.72, 0.04, 0.12, 0.02, 2, mats.chrome), 0, 0.42, zR + 0.105);
  for (const side of [-1, 1]) {
    put(rear, roundedBox(0.07, 0.055, 0.03, 0.015, 2, mats.tailDim), side * 0.72, 0.59, zR + 0.105);
  }

  // side-exit AMG exhaust pipes (two per side)
  for (const side of [-1, 1]) {
    for (const dz of [0.0, 0.15]) {
      const z = 0.72 + dz;
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.3, 22, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xd7dbe0, metalness: 1, roughness: 0.1, side: THREE.DoubleSide }));
      pipe.rotation.x = PI / 2;
      pipe.position.set(side * 0.965, 0.305, z);
      rear.add(pipe);
      const inner = new THREE.Mesh(new THREE.CircleGeometry(0.044, 20), new THREE.MeshBasicMaterial({ color: 0x030303 }));
      inner.position.set(side * 0.965, 0.305, z + 0.151); rear.add(inner);
      const inner2 = inner.clone(); inner2.position.z = z - 0.151; rear.add(inner2);
      // heat shield collar
      put(rear, roundedBox(0.035, 0.08, 0.055, 0.012, 2, mats.plastic), side * 0.945, 0.335, z);
    }
  }

  // plate offset left of spare, badges
  rear.add(makePlateRear('AURA G63', -0.555, 0.86, zR + 0.045, 0.74));
  addBadge(rear, 'AMG G 63', -0.5, 1.09, zR + 0.02, 0.34, { size: 64, color: '#d7dbe0' });
  addBadge(rear, 'V8 BITURBO', 0.55, 0.74, zR + 0.02, 0.25, { size: 56, color: '#aeb4bd' });
}

export function buildRearDetails(def, style, mats, lights) {
  const grp = new THREE.Group();
  grp.name = 'rearDetails';
  if (def.id === 'q7') buildQ7Rear(grp, mats, style, def, lights);
  else if (def.id === 'gle') buildGleRear(grp, mats, style, def, lights);
  else buildG63Rear(grp, mats, style, def, lights);
  return grp;
}
