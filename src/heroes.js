import * as THREE from 'three';
import {
  getMats, add, mesh, sphere, rounded, capsule, cylinder, torus, beam,
  capsuleGeo, finGeometry, dorsalFinGeometry, sphereGeo
} from './modelUtils.js';

/* ================================================================== */
/*  ІРА — блондинка в короні, зелена рубашка, джинси                   */
/* ================================================================== */
export function buildIra({ pose = 'stand', hairColor = null, crown = true, scale = 1, shirtColor = null } = {}) {
  const M = getMats();
  const root = new THREE.Group();
  root.name = 'Ira';
  root.scale.setScalar(scale);

  const hairMat = hairColor != null ? M.blonde.clone() : M.blonde;
  if (hairColor != null) { hairMat.color.setHex(hairColor); hairMat.metalness = 0.1; }
  const hairDarkMat = hairColor != null ? hairMat.clone() : M.blondeDark;
  if (hairColor != null) hairDarkMat.color.multiplyScalar(0.82);
  const shirtMat = shirtColor != null ? M.greenShirt.clone() : M.greenShirt;
  if (shirtColor != null) shirtMat.color.setHex(shirtColor);
  const shirtLight = shirtColor != null ? M.greenShirtLight.clone() : M.greenShirtLight;
  if (shirtColor != null) shirtLight.color.setHex(shirtColor).offsetHSL(0, 0, 0.07);

  /* ---------------- boots and jeans ---------------- */
  for (const side of [-1, 1]) {
    const x = side * 0.105;
    // sole + boot
    rounded(root, M.bootSole, 0.21, 0.055, 0.39, 0.028, x, 0.032, 0.06);
    rounded(root, M.boot, 0.195, 0.14, 0.36, 0.06, x, 0.095, 0.07);
    rounded(root, M.boot, 0.17, 0.17, 0.2, 0.045, x, 0.19, -0.04);
    capsule(root, M.boot, 0.092, 0.17, x, 0.28, -0.015);
    // gold boot buckle
    rounded(root, M.gold, 0.11, 0.035, 0.035, 0.012, x, 0.16, 0.16);
    // jeans leg
    capsule(root, M.denim, 0.102, 0.5, x, 0.67, 0, { seg: 20 });
    // rolled cuff
    torus(root, M.denimDark, 0.1, 0.023, x, 0.36, 0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 20 });
    // outer seam
    rounded(root, M.denimDark, 0.012, 0.57, 0.022, 0.006, x + side * 0.098, 0.68, 0.005);
    // back pocket
    rounded(root, M.denimDark, 0.11, 0.12, 0.022, 0.014, x, 0.86, -0.108, { rot: [0.1, 0, 0] });
  }
  // hips / jeans waist
  rounded(root, M.denim, 0.375, 0.24, 0.235, 0.09, 0, 0.965, 0);
  // belt
  rounded(root, M.beltBrown, 0.39, 0.068, 0.262, 0.03, 0, 1.075, 0);
  rounded(root, M.gold, 0.085, 0.07, 0.03, 0.016, 0, 1.075, 0.137);
  rounded(root, M.goldDark, 0.045, 0.038, 0.036, 0.01, 0, 1.075, 0.143);

  /* ---------------- green shirt torso ---------------- */
  const torso = add(root, new THREE.Group(), 0, 1.06, 0);
  const bodyProfile = [
    [0.185, 0.0], [0.21, 0.05], [0.235, 0.14], [0.25, 0.25], [0.258, 0.34],
    [0.245, 0.42], [0.21, 0.48], [0.16, 0.515], [0.105, 0.53]
  ];
  const tg = new THREE.LatheGeometry(bodyProfile.map(p => new THREE.Vector2(p[0], p[1])), 28);
  tg.computeVertexNormals();
  const torsoMesh = mesh(tg, shirtMat, 0, 0, 0, { scale: [1, 1, 0.76] });
  torso.add(torsoMesh);
  // placket & buttons
  rounded(torso, shirtLight, 0.055, 0.43, 0.025, 0.012, 0, 0.29, 0.188, { rot: [-0.05, 0, 0] });
  for (let i = 0; i < 4; i++) {
    sphere(torso, M.creamLeather, 0.017, 0, 0.13 + i * 0.1, 0.202 + i * 0.002, 1, 1, 0.45, { seg: 10, rings: 8, cast: false });
  }
  // collar lapels
  const collarL = rounded(torso, shirtLight, 0.12, 0.2, 0.035, 0.025, -0.095, 0.47, 0.115, { rot: [-0.25, -0.55, 0.42] });
  const collarR = rounded(torso, shirtLight, 0.12, 0.2, 0.035, 0.025, 0.095, 0.47, 0.115, { rot: [-0.25, 0.55, -0.42] });
  // breast pockets
  rounded(torso, shirtLight, 0.11, 0.105, 0.025, 0.02, -0.13, 0.33, 0.168, { rot: [0, -0.28, 0] });
  rounded(torso, shirtLight, 0.11, 0.105, 0.025, 0.02, 0.13, 0.33, 0.168, { rot: [0, 0.28, 0] });
  // shirt hem
  torus(torso, shirtLight, 0.2, 0.028, 0, 0.025, 0, { rot: [Math.PI / 2, 0, 0], scale: [1.08, 0.82, 1], radial: 8, tubular: 28 });

  /* ---------------- arms ---------------- */
  const arms = {};
  for (const side of [-1, 1]) {
    const arm = add(root, new THREE.Group(), side * 0.265, 1.48, 0);
    // shoulder cap
    sphere(arm, shirtMat, 0.095, 0, -0.005, 0, 1.08, 0.95, 1.02);
    // short sleeve
    capsule(arm, shirtMat, 0.088, 0.09, 0, -0.085, 0, { radial: 14 });
    torus(arm, shirtLight, 0.082, 0.018, 0, -0.145, 0, { rot: [Math.PI / 2, 0, 0], radial: 6, tubular: 18 });
    // upper arm
    capsule(arm, M.skin, 0.062, 0.19, 0, -0.17, 0, { radial: 14 });
    const elbow = add(arm, new THREE.Group(), 0, -0.285, 0);
    capsule(elbow, M.skin, 0.052, 0.19, 0, -0.105, 0, { radial: 14 });
    // hand
    const hand = add(elbow, new THREE.Group(), 0, -0.25, 0);
    sphere(hand, M.skin, 0.057, 0, -0.025, 0.005, 0.86, 1.08, 0.62);
    for (let f = -1; f <= 1; f++) {
      capsule(hand, M.skin, 0.016, 0.045, f * 0.028, -0.09, 0.008, { radial: 8 });
    }
    capsule(hand, M.skin, 0.018, 0.04, side * -0.055, -0.03, 0.025, { rot: [0, 0, side * 0.8], radial: 8 });
    // watch / bracelet
    torus(elbow, M.gold, 0.052, 0.014, 0, -0.015, 0, { rot: [Math.PI / 2, 0, 0], radial: 6, tubular: 16 });

    if (pose === 'drive') {
      arm.rotation.set(-1.02, side * 0.08, side * -0.08);
      elbow.rotation.set(-0.62, 0, side * 0.12);
    } else {
      arm.rotation.set(0.06, 0, side * 0.16);
      elbow.rotation.set(-0.22, 0, side * -0.05);
    }
    arms[side < 0 ? 'left' : 'right'] = { arm, elbow, hand };
  }

  /* ---------------- neck & head ---------------- */
  capsule(root, M.skin, 0.064, 0.08, 0, 1.58, 0, { radial: 14 });
  const head = add(root, new THREE.Group(), 0, 1.79, 0.015);

  // hair back mass first (behind head)
  sphere(head, hairMat, 0.255, 0, 0.04, -0.06, 1.03, 1.04, 1.0);
  sphere(head, hairDarkMat, 0.21, 0, -0.12, -0.13, 1.12, 1.02, 0.72);
  // side hair locks
  for (const side of [-1, 1]) {
    capsule(head, hairMat, 0.062, 0.25, side * 0.225, -0.1, 0.015, { rot: [0.1, 0, side * 0.06], radial: 12 });
    capsule(head, hairDarkMat, 0.04, 0.2, side * 0.25, -0.18, -0.04, { rot: [0.16, 0, side * 0.08], radial: 10 });
  }
  // head/face
  sphere(head, M.skin, 0.24, 0, 0, 0.02, 0.92, 1.05, 0.95);
  // ears
  for (const side of [-1, 1]) {
    sphere(head, M.skin, 0.044, side * 0.215, 0.002, 0.015, 0.55, 1, 0.8);
    sphere(head, M.gold, 0.026, side * 0.224, -0.062, 0.015, 0.7, 1.15, 0.9, { cast: false });
  }
  // face front details
  for (const side of [-1, 1]) {
    // eye whites
    sphere(head, M.eyeWhite, 0.052, side * 0.085, 0.022, 0.196, 1.0, 1.14, 0.5, { cast: false });
    // iris + pupil + glint
    sphere(head, M.irisIra, 0.03, side * 0.085, 0.024, 0.2195, 1, 1.08, 0.42, { cast: false, seg: 14, rings: 10 });
    sphere(head, M.pupil, 0.017, side * 0.085, 0.024, 0.2295, 1, 1.1, 0.4, { cast: false, seg: 12, rings: 8 });
    sphere(head, M.highlight, 0.007, side * 0.079, 0.036, 0.237, 1, 1, 0.6, { cast: false, seg: 8, rings: 6 });
    // upper lash line
    capsule(head, M.pupil, 0.009, 0.064, side * 0.087, 0.064, 0.207, { rot: [0, 0, Math.PI / 2 + side * 0.12], scale: [1, 1, 0.7], cast: false, radial: 8 });
    // lashes at outer corner
    capsule(head, M.pupil, 0.006, 0.03, side * 0.135, 0.073, 0.2, { rot: [0, 0, side * 0.95], cast: false, radial: 6 });
    // brows
    capsule(head, M.browIra, 0.012, 0.082, side * 0.088, 0.112, 0.202, { rot: [0, 0, Math.PI / 2 - side * 0.16], scale: [1, 1, 0.7], cast: false, radial: 8 });
    // blush
    sphere(head, M.blush, 0.045, side * 0.142, -0.045, 0.185, 1.1, 0.7, 0.35, { cast: false, seg: 12, rings: 8 });
  }
  // nose
  sphere(head, M.skin, 0.027, 0, -0.028, 0.232, 0.85, 1.1, 0.95);
  // lips
  capsule(head, M.lip, 0.015, 0.055, 0, -0.098, 0.213, { rot: [0, 0, Math.PI / 2], scale: [1, 1, 0.72], cast: false, radial: 10 });
  capsule(head, M.lip, 0.017, 0.05, 0, -0.116, 0.213, { rot: [0, 0, Math.PI / 2], scale: [1, 1, 0.8], cast: false, radial: 10 });
  sphere(head, M.lip, 0.012, 0, -0.106, 0.225, 1.2, 0.7, 0.6, { cast: false, seg: 8, rings: 6 });

  // bangs / fringe
  sphere(head, hairMat, 0.115, -0.085, 0.155, 0.172, 1.0, 0.55, 0.58, { rot: [0.0, 0.0, 0.42], seg: 16, rings: 10 });
  sphere(head, hairMat, 0.105, 0.09, 0.165, 0.172, 1.0, 0.52, 0.56, { rot: [0.0, 0.0, -0.38], seg: 16, rings: 10 });
  sphere(head, hairDarkMat, 0.07, 0.025, 0.185, 0.185, 1.0, 0.48, 0.5, { rot: [0, 0, -0.15], seg: 14, rings: 8 });
  sphere(head, hairMat, 0.09, -0.19, 0.1, 0.13, 0.72, 0.85, 0.8);

  // high ponytail
  const ponytail = add(head, new THREE.Group(), 0.02, 0.16, -0.25);
  sphere(ponytail, hairMat, 0.105, 0, 0.01, -0.035, 1, 0.92, 0.95);
  torus(ponytail, M.gold, 0.085, 0.022, 0, 0.0, -0.09, { rot: [1.1, 0, 0], radial: 8, tubular: 20 });
  capsule(ponytail, hairMat, 0.088, 0.2, 0, -0.05, -0.175, { rot: [0.55, 0, 0], radial: 14 });
  capsule(ponytail, hairMat, 0.078, 0.25, 0, -0.225, -0.3, { rot: [0.18, 0, 0], radial: 14 });
  capsule(ponytail, hairDarkMat, 0.06, 0.24, 0.025, -0.4, -0.33, { rot: [-0.08, 0, 0.09], radial: 12 });
  capsule(ponytail, hairMat, 0.045, 0.2, -0.035, -0.52, -0.3, { rot: [-0.25, 0, -0.16], radial: 10 });
  sphere(ponytail, hairMat, 0.036, -0.05, -0.64, -0.27, 1, 1.25, 0.85);

  // golden crown with gems
  let crownGroup = null;
  if (crown) {
    crownGroup = add(head, new THREE.Group(), 0, 0.225, 0.0);
    crownGroup.rotation.x = -0.06;
    // padded base band
    torus(crownGroup, M.gold, 0.178, 0.038, 0, 0, 0, { rot: [Math.PI / 2, 0, 0], radial: 12, tubular: 36 });
    torus(crownGroup, M.goldDark, 0.181, 0.022, 0, -0.028, 0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 32 });
    torus(crownGroup, M.goldDark, 0.176, 0.015, 0, 0.036, 0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 32 });
    const spikes = 7;
    for (let i = 0; i < spikes; i++) {
      const a = (i / spikes) * Math.PI * 2 + Math.PI / 2; // front spike at +Z? adjust below
      const front = Math.cos(a - Math.PI / 2);
      // angle 0 => front (+Z); spread evenly around
      const ang = (i / spikes) * Math.PI * 2;
      const px = Math.sin(ang) * 0.172, pz = Math.cos(ang) * 0.172;
      const isFront = i === 0;
      const h = isFront ? 0.185 : 0.135 + 0.02 * Math.cos(ang * 2);
      const spike = mesh(new THREE.ConeGeometry(0.052, h, 5), isFront ? M.gold : M.gold, px, 0.035 + h / 2, pz, { cast: false });
      spike.rotation.y = -ang;
      crownGroup.add(spike);
      sphere(crownGroup, M.gold, 0.026, px, 0.035 + h + 0.012, pz, 1, 1, 1, { seg: 12, rings: 8, cast: false });
    }
    // gems along the band
    const gemMats = [M.gemRuby, M.gemEmerald, M.gemSapphire, M.gemEmerald, M.gemRuby, M.gemSapphire, M.gemEmerald];
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2;
      const px = Math.sin(ang) * 0.207, pz = Math.cos(ang) * 0.207;
      const gem = mesh(new THREE.OctahedronGeometry(i === 0 ? 0.05 : 0.034, 0), gemMats[i], px, 0.012, pz, { cast: false, scale: [1, 1.25, 0.7] });
      gem.rotation.y = ang;
      crownGroup.add(gem);
      // little gold prongs
      sphere(crownGroup, M.goldDark, 0.012, px * 0.92, 0.012, pz * 0.92, 1, 1, 1, { seg: 6, rings: 4, cast: false });
    }
  }

  root.userData = { arms, head, ponytail, crown: crownGroup, height: 2.08 };
  return root;
}

/* ================================================================== */
/*  РОН — товстий синій майстер-риба                                   */
/* ================================================================== */
function makeTailFinGeometry() {
  const s = new THREE.Shape();
  // Shape x = -Z (backward), y = Y ; shape is in the YZ plane after rotateY(PI/2)
  s.moveTo(0, -0.06);
  s.quadraticCurveTo(-0.2, -0.34, -0.56, -0.5);
  s.quadraticCurveTo(-0.5, -0.2, -0.3, 0.0);
  s.quadraticCurveTo(-0.4, 0.26, -0.62, 0.48);
  s.quadraticCurveTo(-0.28, 0.44, 0, 0.08);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, steps: 1, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2, curveSegments: 10 });
  geo.translate(0, 0, -0.03);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

export function buildRon({ pose = 'stand', scale = 1, belt = true, headband = true } = {}) {
  const M = getMats();
  const root = new THREE.Group();
  root.name = 'Ron';
  root.scale.setScalar(scale);

  /* ---------------- legs & webbed feet ---------------- */
  for (const side of [-1, 1]) {
    const x = side * 0.23;
    sphere(root, M.fishFin, 0.17, x, 0.085, 0.09, 1.0, 0.5, 1.5);
    for (let t = -1; t <= 1; t++) sphere(root, M.fishFin, 0.065, x + t * 0.1, 0.07, 0.34 - Math.abs(t) * 0.025, 1, 0.62, 1.0);
    capsule(root, M.giPants, 0.17, 0.2, x, 0.34, 0, { radial: 18 });
    torus(root, M.fishDark, 0.145, 0.028, x, 0.245, 0.0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 22 });
    // gi cuff flare
    torus(root, M.giPants, 0.16, 0.04, x, 0.2, 0.0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 22 });
  }

  const body = add(root, new THREE.Group(), 0, 0, 0);

  /* ---------------- big round torso ---------------- */
  sphere(body, M.scaleBlue, 0.57, 0, 0.95, 0.0, 0.99, 1.0, 0.84, { seg: 36, rings: 26 });
  // pale belly patch (slightly forward so it reads as a separate surface)
  sphere(body, M.fishBelly, 0.4, 0, 0.9, 0.315, 0.95, 1.02, 0.52, { seg: 28, rings: 20 });
  // subtle belly crease
  torus(body, M.fishFinLight, 0.33, 0.012, 0, 0.69, 0.435, { rot: [Math.PI / 2 - 0.15, 0, 0], arc: Math.PI, radial: 6, tubular: 20, scale: [1, 1, 0.35], cast: false });

  /* ---------------- black master belt ---------------- */
  if (belt) {
    const beltRing = torus(body, M.beltBlack, 0.5, 0.058, 0, 0.8, 0.0, { rot: [Math.PI / 2, 0, 0], radial: 12, tubular: 46 });
    beltRing.scale.set(1.1, 0.95, 1.0);
    const buckle = rounded(body, M.gold, 0.2, 0.155, 0.065, 0.025, 0, 0.8, 0.494);
    body.add(mesh(new THREE.OctahedronGeometry(0.052, 0), M.gemEmerald, 0, 0.8, 0.535, { cast: false, scale: [1, 1.15, 0.6] }));
    // hanging belt ends
    rounded(body, M.beltBlack, 0.085, 0.36, 0.03, 0.014, -0.085, 0.63, 0.463, { rot: [0.14, 0, 0.14] });
    rounded(body, M.beltBlack, 0.08, 0.29, 0.03, 0.014, 0.015, 0.66, 0.474, { rot: [0.14, 0, -0.07] });
    rounded(body, M.gold, 0.087, 0.035, 0.035, 0.01, -0.11, 0.455, 0.49, { rot: [0.14, 0, 0.14] });
    rounded(body, M.gold, 0.082, 0.035, 0.035, 0.01, 0.0, 0.52, 0.505, { rot: [0.14, 0, -0.07] });
    // master's rope trim
    torus(body, M.goldDark, 0.12, 0.016, 0.32, 1.31, 0.33, { rot: [1.1, 0.5, 0.3], radial: 6, tubular: 16, scale: [1, 1, 0.6] });
  }

  /* ---------------- dorsal back fins ---------------- */
  const backFin1 = mesh(dorsalFinGeometry(0.42, 0.34, 0.05, 2), M.fishFin, 0, 1.32, -0.3, { rot: [0, -Math.PI / 2, 0] });
  body.add(backFin1);
  const backFin2 = mesh(dorsalFinGeometry(0.34, 0.28, 0.045, 2), M.fishFinLight, 0, 1.02, -0.4, { rot: [0, -Math.PI / 2, 0] });
  body.add(backFin2);

  /* ---------------- tail ---------------- */
  const tail = add(body, new THREE.Group(), 0, 0.8, -0.4);
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0.05), new THREE.Vector3(0, -0.14, -0.18),
    new THREE.Vector3(0, -0.11, -0.4), new THREE.Vector3(0, 0.02, -0.58)
  ]);
  const tailGeo = new THREE.TubeGeometry(tailCurve, 18, 0.11, 12, false);
  tailGeo.computeVertexNormals();
  tail.add(mesh(tailGeo, M.scaleBlue, 0, 0, 0));
  // taper the tail with rings
  torus(tail, M.fishFin, 0.105, 0.035, 0, -0.11, -0.36, { rot: [1.35, 0, 0], radial: 8, tubular: 18 });
  const finGeo = makeTailFinGeometry();
  const tailFin = mesh(finGeo, M.fishFinLight, 0, 0.02, -0.62);
  tail.add(tailFin);
  // fin rays
  for (let i = 0; i < 4; i++) {
    const a = -0.32 + i * 0.2;
    const rib = capsule(tail, M.fishFin, 0.018, 0.36, 0, 0.02 + Math.sin(a) * 0.26, -0.62 - Math.cos(a) * 0.26, { rot: [Math.PI / 2 - a, 0, 0], radial: 6, cast: false });
  }

  /* ---------------- arms ---------------- */
  const arms = {};
  for (const side of [-1, 1]) {
    const arm = add(body, new THREE.Group(), side * 0.5, 1.3, 0.0);
    // shoulder
    sphere(arm, M.scaleBlue, 0.19, side * 0.02, 0, 0, 1, 1, 1, { seg: 20, rings: 14 });
    capsule(arm, M.scaleBlue, 0.135, 0.17, side * 0.03, -0.2, 0, { radial: 18 });
    const elbow = add(arm, new THREE.Group(), side * 0.03, -0.39, 0);
    capsule(elbow, M.scaleBlue, 0.115, 0.17, 0, -0.17, 0, { radial: 18 });
    // elbow fin
    const efin = mesh(finGeometry(0.16, 0.26, 0.035, 2), M.fishFin, side * 0.09, 0.0, -0.06, { rot: [0, 0, side * -1.0] });
    efin.scale.set(1, 1, 1);
    elbow.add(efin);
    // forearm ridge fins
    mesh(finGeometry(0.11, 0.2, 0.03, 2), M.fishFinLight, side * 0.095, -0.22, -0.03, { rot: [0, 0, side * -1.15] });
    // webbed hand
    const hand = add(elbow, new THREE.Group(), 0, -0.39, 0.01);
    sphere(hand, M.fishFinLight, 0.13, 0, -0.04, 0.01, 1.1, 0.72, 1.12, { seg: 18, rings: 12 });
    for (let f = -1; f <= 1; f++) {
      sphere(hand, M.fishFinLight, 0.06, f * 0.085, -0.075, 0.11 - Math.abs(f) * 0.02, 0.9, 0.55, 1.45, { seg: 12, rings: 8 });
    }
    // gold master's wrist band
    torus(elbow, M.gold, 0.105, 0.026, 0, -0.2, 0, { rot: [Math.PI / 2, 0, 0], radial: 8, tubular: 24 });

    if (pose === 'drive') {
      arm.rotation.set(-0.95, side * 0.1, side * -0.3);
      elbow.rotation.set(-0.55, 0, side * 0.16);
    } else {
      // confident sensei stance, fists near hips
      arm.rotation.set(0.18, 0, side * 0.62);
      elbow.rotation.set(-0.28, 0, side * -1.02);
    }
    arms[side < 0 ? 'left' : 'right'] = { arm, elbow, hand };
  }

  /* ---------------- fish head ---------------- */
  const head = add(body, new THREE.Group(), 0, 1.62, 0.02);
  // cranium
  sphere(head, M.scaleBlue, 0.35, 0, 0.02, 0.03, 1.08, 0.96, 1.0, { seg: 32, rings: 24 });
  // cheeks
  for (const side of [-1, 1]) sphere(head, M.scaleBlue, 0.2, side * 0.17, -0.09, 0.1, 0.95, 0.9, 0.85, { seg: 20, rings: 14 });

  // mouth cavity and big fish lips
  sphere(head, M.fishMouth, 0.155, 0, -0.125, 0.315, 1.22, 0.62, 0.44, { seg: 20, rings: 12, cast: false });
  const upperLip = mesh(new THREE.TorusGeometry(0.128, 0.047, 10, 22, Math.PI), M.fishLip, 0, -0.075, 0.405, { cast: false });
  upperLip.scale.set(1.16, 0.92, 1.0);
  head.add(upperLip);
  const lowerLip = mesh(new THREE.TorusGeometry(0.128, 0.045, 10, 22, Math.PI), M.fishLip, 0, -0.158, 0.405, { rot: [0, 0, Math.PI], cast: false });
  lowerLip.scale.set(1.14, 0.86, 1.0);
  head.add(lowerLip);
  for (const side of [-1, 1]) sphere(head, M.fishLip, 0.046, side * 0.144, -0.115, 0.405, 1, 1, 1, { seg: 12, rings: 8, cast: false });
  // philtrum/muzzle bulge
  sphere(head, M.scaleBlue, 0.19, 0, -0.07, 0.255, 1.12, 0.74, 0.72, { seg: 22, rings: 14 });

  // eyes — big, round, amber
  for (const side of [-1, 1]) {
    sphere(head, M.eyeWhite, 0.082, side * 0.155, 0.1, 0.288, 0.98, 1.08, 0.62, { seg: 22, rings: 16 });
    sphere(head, M.irisRon, 0.047, side * 0.158, 0.098, 0.33, 1, 1.08, 0.45, { cast: false, seg: 16, rings: 12 });
    sphere(head, M.pupil, 0.026, side * 0.158, 0.098, 0.346, 1, 1.12, 0.42, { cast: false, seg: 16, rings: 10 });
    sphere(head, M.highlight, 0.011, side * 0.148, 0.116, 0.356, 1, 1, 0.7, { cast: false, seg: 8, rings: 6 });
    sphere(head, M.highlight, 0.006, side * 0.172, 0.082, 0.352, 1, 1, 0.7, { cast: false, seg: 8, rings: 6 });
    // heavy master brows sloping down to the nose
    capsule(head, M.browRon, 0.027, 0.17, side * 0.152, 0.198, 0.27, { rot: [0.25, 0, side * 0.42], radial: 10 });
    // lower eyelid crease
    torus(head, M.fishDark, 0.078, 0.011, side * 0.155, 0.075, 0.296, { rot: [0.2, 0, side * Math.PI], arc: Math.PI, radial: 6, tubular: 14, cast: false, scale: [1, 0.7, 0.6] });
    // gill slits
    for (let g = 0; g < 3; g++) {
      capsule(head, M.fishDark, 0.014, 0.12, side * 0.36, -0.005 - g * 0.065, 0.105 - g * 0.012, { rot: [0.32, 0, side * 0.16], radial: 6, scale: [1, 1, 0.6], cast: false });
    }
    // cheek freckles
    for (let f = 0; f < 3; f++) sphere(head, M.fishDark, 0.013, side * (0.275 - f * 0.022), 0.015 - f * 0.035, 0.245, 1, 1, 0.4, { seg: 8, rings: 6, cast: false });
  }

  // ear fins
  for (const side of [-1, 1]) {
    const fin = mesh(finGeometry(0.42, 0.46, 0.045, 4), side > 0 ? M.fishFinLight : M.fishFin, 0, 0, 0);
    const pivot = add(head, new THREE.Group(), side * 0.355, 0.0, -0.03);
    pivot.rotation.set(0.12, side * 0.55, side * -1.22);
    fin.position.set(0, -0.02, 0);
    pivot.add(fin);
    // fin rays
    for (let r = 0; r < 3; r++) {
      const ray = capsule(pivot, M.fishDark, 0.012, 0.26, (-0.1 + r * 0.1), 0.16, 0.032, { rot: [0, 0, 0.1 - r * 0.14], radial: 5, cast: false });
    }
  }

  // dorsal crest
  const crest = mesh(dorsalFinGeometry(0.5, 0.44, 0.06, 3), M.fishFinLight, 0, 0.29, 0.07, { rot: [0, -Math.PI / 2, 0] });
  head.add(crest);
  // second small crest layer
  const crest2 = mesh(dorsalFinGeometry(0.34, 0.3, 0.045, 2), M.fishFin, 0, 0.31, 0.03, { rot: [0, -Math.PI / 2, 0] });
  head.add(crest2);

  // red master headband + trailing tails
  if (headband) {
    const band = torus(head, M.headband, 0.315, 0.038, 0, 0.195, 0.02, { rot: [Math.PI / 2, 0, 0], radial: 12, tubular: 40 });
    band.scale.set(1.03, 1, 0.94);
    // knot at the back
    sphere(head, M.headbandDark, 0.07, 0.03, 0.17, -0.325, 1.15, 0.9, 0.8);
    capsule(head, M.headband, 0.036, 0.25, 0.11, 0.07, -0.39, { rot: [0.55, 0, -0.45], radial: 10 });
    capsule(head, M.headband, 0.034, 0.21, -0.055, 0.09, -0.4, { rot: [0.65, 0, 0.4], radial: 10 });
    sphere(head, M.headbandDark, 0.045, 0.03, 0.175, -0.34, 1, 1, 1, { seg: 12, rings: 8 });
  }

  root.userData = { arms, head, tail, body, height: 2.08 };
  return root;
}

export function buildHero(id, opts = {}) {
  return id === 'ira' ? buildIra(opts) : buildRon(opts);
}
