import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PI } from './geometry.js';

/** Four-ring emblem (front grille / wheel caps). Faces +Z by default. */
export function audiRings(mats, scale = 1, cap = false) {
  const g = new THREE.Group();
  const r = (cap ? 0.019 : 0.058) * scale, tube = (cap ? 0.0038 : 0.011) * scale;
  const step = r * 0.88;
  for (let i = 0; i < 4; i++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 36), mats.chrome);
    t.position.x = (i - 1.5) * step;
    g.add(t);
  }
  return g;
}

/** Three-pointed star in a ring. Faces +Z by default. */
export function mercStar(mats, scale = 1, cap = false) {
  const g = new THREE.Group();
  const r = (cap ? 0.036 : 0.088) * scale;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, (cap ? 0.0045 : 0.011) * scale, 10, 40), mats.chrome);
  g.add(ring);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new RoundedBoxGeometry(r * 0.14, r * 0.94, r * 0.12, 1, r * 0.05), mats.chrome);
    spoke.position.y = r * 0.44;
    const holder = new THREE.Group();
    holder.rotation.z = i * (PI * 2 / 3);
    holder.add(spoke);
    g.add(holder);
  }
  return g;
}

function orientToX(obj, x) {
  obj.rotation.y = PI / 2;
  obj.position.x = x;
}

/**
 * Build a complete wheel facing +X (outer face towards +X).
 * Returns { pivot, spinner } — pivot handles steering & caliper, spinner rotates.
 */
export function makeWheel(def, mats, opts = {}) {
  const style = def.dims.style;
  const R = opts.radius ?? def.dims.wheelRadius;
  const w = opts.width ?? def.dims.wheelWidth;
  const rimR = opts.rimRadius ?? def.dims.rimRadius;
  const hw = w / 2;
  const pivot = new THREE.Group();
  const spinner = new THREE.Group();
  pivot.add(spinner);

  // --- Tyre (lathe profile wraps around the axle) ---
  const profile = [
    [rimR + 0.008, -hw * 0.82],
    [R * 0.9, -hw * 0.985],
    [R * 0.985, -hw * 0.9],
    [R, -hw * 0.58],
    [R, hw * 0.58],
    [R * 0.985, hw * 0.9],
    [R * 0.9, hw * 0.985],
    [rimR + 0.008, hw * 0.82],
  ].map(([r, a]) => new THREE.Vector2(r, a));
  const tireGeo = new THREE.LatheGeometry(profile, 56);
  tireGeo.rotateZ(-PI / 2);
  const tire = new THREE.Mesh(tireGeo, mats.rubber);
  tire.castShadow = true; tire.receiveShadow = true;
  spinner.add(tire);

  // Sidewall bead rings + tread grooves
  const ringGeo = new THREE.TorusGeometry(R * 0.845, 0.008, 8, 48);
  for (const sx of [-1, 1]) {
    const ring = new THREE.Mesh(ringGeo, mats.rubberTrim);
    ring.rotation.y = PI / 2; ring.position.x = sx * hw * 0.955;
    spinner.add(ring);
  }
  const grooveGeo = new THREE.TorusGeometry(R * 1.001, 0.005, 6, 56);
  for (const dx of [-0.62, -0.2, 0.2, 0.62]) {
    const groove = new THREE.Mesh(grooveGeo, mats.black);
    groove.rotation.y = PI / 2; groove.position.x = dx * hw;
    spinner.add(groove);
  }

  // --- Rim barrel ---
  const barrelMat = mats.rimDark.clone();
  barrelMat.side = THREE.DoubleSide;
  if (style === 'g63') barrelMat.color.setHex(0x1b1d21);
  const barrelGeo = new THREE.CylinderGeometry(rimR, rimR, w * 0.78, 44, 1, true);
  barrelGeo.rotateZ(PI / 2);
  spinner.add(new THREE.Mesh(barrelGeo, barrelMat));

  // Outer lip
  const lipMat = style === 'g63' ? mats.darkChrome : mats.rim;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(rimR - 0.008, style === 'g63' ? 0.02 : 0.017, 10, 48), lipMat);
  lip.rotation.y = PI / 2; lip.position.x = hw * 0.815;
  spinner.add(lip);

  // Brake disc
  const discGeo = new THREE.CylinderGeometry(rimR * 0.74, rimR * 0.74, 0.03, 40);
  discGeo.rotateZ(PI / 2);
  const disc = new THREE.Mesh(discGeo, mats.brakeDisc);
  disc.position.x = hw * 0.38;
  spinner.add(disc);

  // --- Spokes ---
  const faceX = hw * 0.72;
  const spokeMat = style === 'g63' ? mats.darkChrome
    : style === 'gle' ? mats.darkChrome : mats.rim;
  const count = style === 'g63' ? 5 : style === 'gle' ? 5 : 5;
  const len = rimR * 0.86;
  const spokeGeo = new RoundedBoxGeometry(0.042, len, style === 'g63' ? 0.085 : 0.06, 2, 0.015);
  const spokeGeo2 = new RoundedBoxGeometry(0.03, rimR * 0.52, 0.04, 2, 0.012);
  for (let k = 0; k < count; k++) {
    const base = k * (PI * 2 / count) + (style === 'gle' ? PI / 2 : 0);
    const offsets = style === 'g63' ? [-0.105, 0.105] : [-0.085, 0.085];
    offsets.forEach((off, j) => {
      const spoke = new THREE.Mesh(spokeGeo, spokeMat);
      spoke.position.set(faceX - j * 0.012, 0.038 + len / 2, 0);
      const holder = new THREE.Group();
      holder.rotation.x = base + off;
      holder.add(spoke);
      spinner.add(holder);
    });
    // small split spoke bridge for a modern Y-spoke feel
    const bridge = new THREE.Mesh(spokeGeo2, spokeMat);
    bridge.position.set(faceX + 0.012, -0.038 - rimR * 0.26 - 0.02, 0);
    const h2 = new THREE.Group();
    h2.rotation.x = base + (style === 'g63' ? 0 : PI);
    h2.add(bridge);
    if (style !== 'g63') spinner.add(h2);
  }

  // Hub + centre cap
  const hubGeo = new THREE.CylinderGeometry(rimR * 0.31, rimR * 0.36, 0.085, 32);
  hubGeo.rotateZ(PI / 2);
  const hub = new THREE.Mesh(hubGeo, spokeMat);
  hub.position.x = faceX + 0.008;
  spinner.add(hub);
  const capGeo = new THREE.CylinderGeometry(rimR * 0.2, rimR * 0.2, 0.025, 28);
  capGeo.rotateZ(PI / 2);
  const capMesh = new THREE.Mesh(capGeo, style === 'g63' ? mats.glossBlack : mats.glossBlack);
  capMesh.position.x = faceX + 0.05;
  spinner.add(capMesh);

  // Brand emblem on the cap
  const emblemX = faceX + 0.066;
  if (def.id === 'q7') {
    const rings = audiRings(mats, 1, true);
    rings.scale.setScalar(0.68);
    orientToX(rings, 0);
    rings.position.x = emblemX;
    spinner.add(rings);
  } else {
    const star = mercStar(mats, 1, true);
    orientToX(star, 0);
    star.position.x = emblemX;
    spinner.add(star);
  }

  // Brake caliper (does not spin)
  if (!opts.noCaliper) {
    const calGeo = new RoundedBoxGeometry(0.075, 0.16, 0.105, 2, 0.03);
    const caliper = new THREE.Mesh(calGeo, mats.caliper);
    const ca = 0.85;
    caliper.rotation.x = ca;
    const cr = rimR * 0.66;
    caliper.position.set(hw * 0.45, Math.cos(ca) * cr, Math.sin(ca) * cr);
    pivot.add(caliper);
  }

  return { pivot, spinner };
}
