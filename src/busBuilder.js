import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeSideDecal, makeDestinationTexture, makePlateTexture, makeStopSignTexture } from './busDecals.js';

/* Procedural bus factory: 16 distinct vehicles from one geometry toolkit. */

function fit(r, w, h, d) { return Math.max(0.015, Math.min(r, w / 2 - 0.004, h / 2 - 0.004, d / 2 - 0.004)); }
function rb(w, h, d, r = 0.1, seg = 3) { return new RoundedBoxGeometry(w, h, d, seg, fit(r, w, h, d)); }
function cyl(rt, rbm, h, seg = 16) { return new THREE.CylinderGeometry(rt, rbm, h, seg); }
function add(g, geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
function noShadow(g, geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = false; m.receiveShadow = false; g.add(m); return m;
}

export function buildBus(bus, opts = {}) {
  const anisotropy = opts.anisotropy || 8;
  const L = bus.length, W = bus.width, H = bus.height, R = bus.wheelR;
  const clearance = bus.clearance ?? 0.34;
  const body = bus.body;
  const group = new THREE.Group();
  group.name = `bus-${bus.id}`;
  const wheels = [];
  const neonParts = [];

  /* ---------- materials ---------- */
  const paint = new THREE.MeshPhysicalMaterial({ color: bus.primary, roughness: 0.34, metalness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.12, envMapIntensity: 1.15 });
  const paint2 = new THREE.MeshPhysicalMaterial({ color: bus.secondary, roughness: 0.42, metalness: 0.22, clearcoat: 0.65, clearcoatRoughness: 0.2, envMapIntensity: 1.0 });
  const accent = new THREE.MeshStandardMaterial({ color: bus.accent, roughness: 0.4, metalness: 0.3 });
  const glass = new THREE.MeshPhysicalMaterial({ color: bus.glass, roughness: 0.07, metalness: 0.55, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.55 });
  const glassLite = new THREE.MeshPhysicalMaterial({ color: '#12222e', roughness: 0.06, metalness: 0.5, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.6, transparent: true, opacity: 0.88 });
  const trim = new THREE.MeshStandardMaterial({ color: '#171A1F', roughness: 0.62, metalness: 0.3 });
  const trimSoft = new THREE.MeshStandardMaterial({ color: '#262B32', roughness: 0.82, metalness: 0.08 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#DCE0E5', roughness: 0.16, metalness: 0.95, envMapIntensity: 1.4 });
  const tireMat = new THREE.MeshStandardMaterial({ color: '#111317', roughness: 0.94, metalness: 0.02 });
  const rimMat = new THREE.MeshStandardMaterial({ color: '#C9CFD7', roughness: 0.26, metalness: 0.88, envMapIntensity: 1.35 });
  const hubMat = new THREE.MeshStandardMaterial({ color: bus.accent, roughness: 0.3, metalness: 0.55 });
  const headMat = new THREE.MeshStandardMaterial({ color: '#FFF9E9', emissive: '#FFE5AD', emissiveIntensity: 1.25, roughness: 0.18, metalness: 0.1 });
  const tailMat = new THREE.MeshStandardMaterial({ color: '#FF2B2B', emissive: '#FF1414', emissiveIntensity: 0.9, roughness: 0.25 });
  const amberMat = new THREE.MeshStandardMaterial({ color: '#FF9418', emissive: '#FF7A00', emissiveIntensity: 0.7, roughness: 0.3 });
  const neonMat = new THREE.MeshStandardMaterial({ color: bus.accent, emissive: bus.accent, emissiveIntensity: 1.9, roughness: 0.3 });

  const mainPaint = body === 'school' ? paint : paint;
  const mainFrontZ = L / 2 - (bus.hood ? bus.hood.len : 0);
  const mainRearZ = -L / 2;
  const bodyCenter = (mainFrontZ + mainRearZ) / 2;
  const bodyLen = mainFrontZ - mainRearZ;
  const bands = bus.bands || [{ y0: 1.2, y1: H - 0.34 }];
  const doorTop = body === 'double' ? 2.14 : Math.min(bands[0].y1 + 0.06, H - 0.5);
  const doorBottom = clearance + 0.16;

  /* ---------- generic section (body, glass band, pillars) ---------- */
  function buildSection(zStart, zEnd, yTop, sectionBands, skipZones = []) {
    const len = zEnd - zStart, zc = (zStart + zEnd) / 2;
    // main shell
    add(group, rb(W, yTop - clearance, len, 0.26, 4), mainPaint, 0, (yTop + clearance) / 2, zc);
    // roof cap adds a crisp edge on top
    add(group, rb(W * 0.985, 0.12, len - 0.08, 0.055, 2), body === 'coach' || body === 'panorama' ? paint2 : mainPaint, 0, yTop + 0.035, zc);
    // window bands
    for (const b of sectionBands) {
      add(group, rb(W + 0.026, b.y1 - b.y0, len - 0.3, 0.13, 3), glass, 0, (b.y0 + b.y1) / 2, zc);
    }
    // pillars
    const pStart = zStart + 0.92, pEnd = zEnd - 0.92;
    const span = pEnd - pStart;
    const count = Math.max(1, Math.round(span / 1.34));
    const first = sectionBands[0], last = sectionBands[sectionBands.length - 1];
    const py0 = first.y0, py1 = last.y1;
    for (let i = 1; i < count; i++) {
      const z = pStart + span * (i / count);
      if (skipZones.some(([a, b]) => z > a - 0.5 && z < b + 0.5)) continue;
      for (const side of [-1, 1]) {
        add(group, rb(0.075, py1 - py0, 0.13, 0.025, 2), mainPaint, side * (W / 2 + 0.026), (py0 + py1) / 2, z);
      }
    }
    // lower skirt / sill
    add(group, rb(0.055, 0.17, len - 0.55, 0.035, 2), trim, W / 2 + 0.018, clearance + 0.13, zc);
    add(group, rb(0.055, 0.17, len - 0.55, 0.035, 2), trim, -W / 2 - 0.018, clearance + 0.13, zc);
  }

  function addDoor(z) {
    const h = doorTop - doorBottom, cy = (doorTop + doorBottom) / 2;
    for (const side of [-1, 1]) {
      add(group, rb(0.085, h + 0.06, 1.14, 0.07, 2), trim, side * (W / 2 + 0.055), cy, z);
      add(group, rb(0.06, h - 0.12, 0.48, 0.045, 2), glassLite, side * (W / 2 + 0.082), cy, z - 0.26);
      add(group, rb(0.06, h - 0.12, 0.48, 0.045, 2), glassLite, side * (W / 2 + 0.082), cy, z + 0.26);
      add(group, rb(0.066, h + 0.02, 0.045, 0.02, 2), trim, side * (W / 2 + 0.088), cy, z);
      add(group, rb(0.065, 0.1, 0.5, 0.025, 2), accent, side * (W / 2 + 0.085), doorTop - 0.1, z - 0.26);
    }
  }

  // Doors depend on layout (articulated gets one at the hinge and one up front).
  let frontDoorZ, midDoorZ, skipZones = [];
  if (body === 'mini') { frontDoorZ = L * 0.22; midDoorZ = null; }
  else if (body === 'articulated') { frontDoorZ = L / 2 - 2.15; midDoorZ = -1.55; }
  else if (body === 'coach') { frontDoorZ = L / 2 - 2.05; midDoorZ = null; }
  else if (body === 'double') { frontDoorZ = L / 2 - 2.1; midDoorZ = -0.55; }
  else { frontDoorZ = L / 2 - 2.05; midDoorZ = -0.35; }
  skipZones = [frontDoorZ, ...(midDoorZ != null ? [midDoorZ] : [])].map(z => [z - 0.55, z + 0.55]);

  /* ---------- body layout ---------- */
  if (body === 'articulated') {
    const frontZ0 = 0.75, rearZ1 = -0.15, bellC = 0.3;
    buildSection(frontZ0, L / 2, H, bands, skipZones.filter(([a]) => a > 0));
    buildSection(-L / 2, rearZ1, H, bands, skipZones.filter(([a]) => a < 0));
    // accordion bellows
    add(group, rb(W * 0.93, H - 0.52, 0.94, 0.16, 3), trimSoft, 0, 0.48 + (H - 0.52) / 2, bellC);
    for (let i = -3; i <= 3; i++) {
      add(group, rb(W * 0.955, H - 0.63, 0.085, 0.035, 2), trim, 0, 0.52 + (H - 0.63) / 2, bellC + i * 0.13);
    }
    add(group, rb(W * 0.86, 0.1, 0.98, 0.04, 2), trim, 0, clearance + 0.05, bellC);
  } else {
    buildSection(-L / 2, mainFrontZ, H, bands, skipZones);
  }

  // Doors added on every layout (front & middle door frames span body sections cleanly).
  if (body === 'articulated') {
    addDoor(frontDoorZ); addDoor(midDoorZ);
  } else {
    addDoor(frontDoorZ); if (midDoorZ != null) addDoor(midDoorZ);
  }
  // One more door at the very front curb for the articulated's rear section? already at hinge.

  /* ---------- decals on both flanks ---------- */
  const decalPlaneW = (bus.hood ? L - bus.hood.len : L) - 0.45;
  const decalPlaneH = H - 0.82;
  const decalZ = bus.hood ? -bus.hood.len / 2 : 0;
  const decalTex = makeSideDecal({ ...bus, length: decalPlaneW + 0.45, height: decalPlaneH + 0.82 }, THREE, anisotropy);
  const decalMat = new THREE.MeshStandardMaterial({ map: decalTex, transparent: true, alphaTest: 0.02, roughness: 0.5, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -1, depthWrite: false, envMapIntensity: 0.5 });
  for (const side of [-1, 1]) {
    const p = noShadow(group, new THREE.PlaneGeometry(decalPlaneW, decalPlaneH), decalMat, side * (W / 2 + 0.032), 0.82 + decalPlaneH / 2 - 0.05, decalZ);
    p.rotation.y = side * Math.PI / 2;
    p.renderOrder = 2;
  }

  /* ---------- hood (retro & school) ---------- */
  if (bus.hood) {
    const hd = bus.hood, hw = W * hd.width, hz = L / 2 - hd.len / 2;
    const hb = clearance + 0.1;
    add(group, rb(hw, hd.top - hb, hd.len, hd.radius, 4), paint, 0, (hd.top + hb) / 2, hz);
    // fenders beside the hood blend into the main shell
    for (const side of [-1, 1]) {
      add(group, rb(W * 0.2, hd.top - hb - 0.1, hd.len - 0.25, 0.18, 3), paint, side * (W / 2 - W * 0.09), hb + (hd.top - hb - 0.1) / 2, hz - 0.05);
    }
    if (body === 'retro') {
      add(group, rb(0.2, 0.035, hd.len - 0.3, 0.02, 2), paint2, 0, hd.top + 0.018, hz);
      add(group, rb(0.9, 0.035, 0.03, 0.015, 2), paint2, 0, hd.top + 0.02, L / 2 - 0.05);
      // chrome grille
      add(group, rb(hw * 0.46, 0.46, 0.07, 0.06, 2), trim, 0, hd.top - 0.42, L / 2 + 0.025);
      for (let i = -2; i <= 2; i++) add(group, rb(hw * 0.4, 0.035, 0.05, 0.02, 2), chrome, 0, hd.top - 0.42 + i * 0.075, L / 2 + 0.06);
      // round headlights
      for (const side of [-1, 1]) {
        const x = side * hw * 0.34;
        const bez = add(group, cyl(0.2, 0.2, 0.09, 24), chrome, x, hd.top - 0.42, L / 2 + 0.015); bez.rotation.x = Math.PI / 2;
        const lens = add(group, cyl(0.155, 0.155, 0.075, 24), headMat, x, hd.top - 0.42, L / 2 + 0.06); lens.rotation.x = Math.PI / 2;
        add(group, rb(0.09, 0.07, 0.04, 0.025, 2), amberMat, side * W * 0.39, clearance + 0.46, L / 2 + 0.03);
      }
      // chrome bumper
      add(group, rb(W * 1.01, 0.17, 0.24, 0.085, 3), chrome, 0, 0.56, L / 2 + 0.02);
      add(group, rb(W * 0.44, 0.1, 0.22, 0.045, 2), trim, 0, 0.42, L / 2 + 0.03);
      // split windshield divider
      add(group, rb(0.07, bands[0].y1 - bands[0].y0, 0.065, 0.025, 2), trim, 0, (bands[0].y0 + bands[0].y1) / 2, mainFrontZ + 0.095);
      // wipers
      for (const side of [-1, 1]) {
        const wp = add(group, rb(0.035, 0.55, 0.03, 0.012, 2), trim, side * W * 0.2, bands[0].y0 + 0.32, mainFrontZ + 0.105);
        wp.rotation.z = side * 0.5;
      }
      // rear fins hints
      for (const side of [-1, 1]) add(group, rb(0.08, 0.16, L * 0.35, 0.035, 2), chrome, side * (W / 2 + 0.01), bands[0].y0 - 0.13, -L / 2 + L * 0.19);
    } else {
      // school bus hood details
      add(group, rb(hw * 0.56, 0.52, 0.075, 0.07, 2), trim, 0, hd.top - 0.5, L / 2 + 0.02);
      for (let i = -2; i <= 2; i++) add(group, rb(hw * 0.48, 0.03, 0.045, 0.015, 2), chrome, 0, hd.top - 0.5 + i * 0.085, L / 2 + 0.062);
      for (const side of [-1, 1]) {
        const x = side * hw * 0.36;
        add(group, cyl(0.18, 0.18, 0.075, 22), chrome, x, hd.top - 0.48, L / 2 + 0.02).rotation.x = Math.PI / 2;
        add(group, cyl(0.135, 0.135, 0.07, 22), headMat, x, hd.top - 0.48, L / 2 + 0.06).rotation.x = Math.PI / 2;
        add(group, rb(0.12, 0.11, 0.05, 0.035, 2), amberMat, side * W * 0.4, hd.top - 0.24, L / 2 - 0.02);
      }
      add(group, rb(W * 1.0, 0.21, 0.26, 0.085, 3), trim, 0, 0.58, L / 2 + 0.015);
      add(group, rb(W * 0.42, 0.075, 0.24, 0.03, 2), chrome, 0, 0.58, L / 2 + 0.04);
      // roof marker lights & STOP arm
      for (let i = -2; i <= 2; i++) add(group, rb(0.11, 0.085, 0.12, 0.04, 2), amberMat, i * 0.24, H + 0.075, mainFrontZ - 0.28);
      const stopTex = makeStopSignTexture();
      const stopMat = new THREE.MeshBasicMaterial({ map: stopTex, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide });
      const arm = noShadow(group, new THREE.PlaneGeometry(0.68, 0.68), stopMat, -(W / 2 + 0.34), 1.95, mainFrontZ - 1.25);
      arm.rotation.y = -Math.PI / 2;
      add(group, rb(0.26, 0.045, 0.045, 0.02, 2), trim, -(W / 2 + 0.16), 2.26, mainFrontZ - 1.25);
      // black fender arches on hood
      for (const side of [-1, 1]) add(group, rb(W * 0.21, 0.12, hd.len * 0.82, 0.05, 2), trim, side * (W / 2 - 0.07), hd.top - 0.05, hz - 0.08);
    }
  }

  /* ---------- front face ---------- */
  function addFrontFace(z, isHood) {
    bands.forEach((b, bi) => {
      const winH = b.y1 - b.y0, wy = (b.y0 + b.y1) / 2;
      const lowerStart = isHood && bi === 0 ? Math.max(b.y0, (bus.hood?.top || 0) + 0.1) : b.y0;
      const h = Math.max(0.5, b.y1 - lowerStart), cy = lowerStart + h / 2;
      // frame + glass (slightly proud of the shell)
      add(group, rb(W * 0.9, h + 0.12, 0.075, 0.08, 3), paint2, 0, cy, z + 0.018);
      add(group, rb(W * 0.82, h - 0.02, 0.075, 0.11, 3), glassLite, 0, cy, z + 0.055);
      // subtle reflection streaks in the glass
      for (const sx of [-0.26, 0.2]) {
        const streak = noShadow(group, rb(W * 0.055, h * 0.78, 0.012, 0.006, 1), new THREE.MeshBasicMaterial({ color: '#B7D7EE', transparent: true, opacity: 0.16, depthWrite: false }), sx * W, cy + 0.02, z + 0.096);
        streak.rotation.z = -0.42;
      }
    });
    // LED destination board above the glass
    const boardY = H - 0.29;
    add(group, rb(W * 0.63, 0.31, 0.085, 0.055, 2), trim, 0, boardY, z + 0.055);
    const destTex = makeDestinationTexture(bus.display, bus.livery === 'neon' ? '#4EF4FF' : '#FFB347');
    const destMat = new THREE.MeshBasicMaterial({ map: destTex, toneMapped: false });
    noShadow(group, new THREE.PlaneGeometry(W * 0.58, 0.215), destMat, 0, boardY, z + 0.102);
    // bumper
    const bumper = add(group, rb(W * 1.005, 0.3, 0.28, 0.11, 3), body === 'retro' || body === 'school' ? trim : trim, 0, clearance + 0.24, z + 0.02);
    // grille
    add(group, rb(W * 0.44, 0.15, 0.07, 0.05, 2), trimSoft, 0, clearance + 0.25, z + 0.165);
    for (let i = -2; i <= 2; i++) add(group, rb(W * 0.4, 0.018, 0.03, 0.008, 1), chrome, 0, clearance + 0.25 + i * 0.027, z + 0.2);
    // headlights
    const hy = clearance + 0.46;
    for (const side of [-1, 1]) {
      const x = side * (W / 2 - 0.4);
      add(group, rb(0.4, 0.19, 0.075, 0.075, 3), trim, x, hy, z + 0.13);
      add(group, rb(0.32, 0.125, 0.06, 0.055, 3), headMat, x, hy, z + 0.165);
      add(group, rb(0.12, 0.065, 0.065, 0.03, 2), amberMat, side * (W / 2 - 0.11), hy - 0.005, z + 0.145);
    }
    // plate
    if (!isHood) {
      const plate = noShadow(group, new THREE.PlaneGeometry(0.62, 0.155), new THREE.MeshBasicMaterial({ map: makePlateTexture(`16 ${bus.num}`) }), 0, clearance + 0.07, z + 0.205);
      plate.position.z = z + 0.165 + 0.03;
    }
  }
  addFrontFace(mainFrontZ, Boolean(bus.hood));

  /* ---------- rear face ---------- */
  function addRearFace(z) {
    bands.forEach((b) => {
      const h = b.y1 - b.y0, cy = (b.y0 + b.y1) / 2;
      add(group, rb(W * 0.84, h + 0.06, 0.07, 0.08, 3), paint2, 0, cy, z - 0.012);
      add(group, rb(W * 0.77, h - 0.06, 0.07, 0.1, 3), glassLite, 0, cy, z - 0.05);
      if (body === 'double' && b === bands[0]) {
        add(group, rb(W * 0.8, 0.12, 0.06, 0.04, 2), trim, 0, b.y0 - 0.02, z - 0.055);
      }
    });
    // engine grille / trim
    add(group, rb(W * 0.78, 0.16, 0.07, 0.05, 2), trimSoft, 0, clearance + 0.3, z - 0.045);
    // tail light clusters
    for (const side of [-1, 1]) {
      const x = side * (W / 2 - 0.28);
      add(group, rb(0.23, 0.52, 0.075, 0.075, 3), trim, x, clearance + 0.64, z - 0.045);
      add(group, rb(0.15, 0.4, 0.06, 0.055, 3), tailMat, x, clearance + 0.66, z - 0.08);
      add(group, rb(0.13, 0.09, 0.06, 0.04, 2), amberMat, x, clearance + 0.42, z - 0.075);
    }
    add(group, rb(W * 1.0, 0.29, 0.27, 0.11, 3), trim, 0, clearance + 0.17, z - 0.015);
    const plate = noShadow(group, new THREE.PlaneGeometry(0.62, 0.155), new THREE.MeshBasicMaterial({ map: makePlateTexture(`16 ${bus.num}`) }), 0, clearance + 0.16, z - 0.158);
    plate.rotation.y = Math.PI;
    // small roof brake light
    add(group, rb(0.42, 0.055, 0.05, 0.025, 2), tailMat, 0, H + 0.09, z + 0.05);
  }
  addRearFace(-L / 2);

  /* ---------- mirrors ---------- */
  const mirrorY = body === 'double' ? 2.36 : Math.min(bands[0].y1 - 0.1, 2.2);
  for (const side of [-1, 1]) {
    const mx = side * (W / 2 + 0.31), mz = mainFrontZ - 0.28;
    add(group, rb(0.4, 0.06, 0.085, 0.03, 2), trim, side * (W / 2 + 0.15), mirrorY, mz);
    add(group, rb(0.19, 0.42, 0.24, 0.075, 3), trim, mx, mirrorY - 0.16, mz - 0.02);
    add(group, rb(0.02, 0.31, 0.17, 0.04, 2), glassLite, mx + side * 0.095, mirrorY - 0.16, mz - 0.02);
  }

  /* ---------- wheels ---------- */
  const axleF = body === 'mini' ? L / 2 - 1.18 : (bus.hood ? mainFrontZ - (body === 'school' ? 0.95 : 1.0) : L / 2 - (body === 'coach' ? 2.55 : 2.2));
  const axleR = -L / 2 + (body === 'mini' ? 1.25 : bus.hood ? 2.35 : 2.65);
  let axles = [axleF, axleR];
  if (body === 'articulated') axles = [L / 2 - 2.35, -2.5, -L / 2 + 2.45];
  else if (!bus.hood && L >= 13.4) axles = [axleF, axleR, axleR + 1.45];
  if (bus.axles) axles = bus.axles;

  function addWheel(x, z, r, front) {
    const pivot = new THREE.Group(); pivot.position.set(x, r, z);
    const spin = new THREE.Group(); pivot.add(spin);
    const tire = add(spin, cyl(r, r, 0.34, 26), tireMat, 0, 0, 0); tire.rotation.z = Math.PI / 2;
    const shoulder = add(spin, cyl(r + 0.012, r + 0.012, 0.2, 26), tireMat, 0, 0, 0); shoulder.rotation.z = Math.PI / 2;
    const rim = add(spin, cyl(r * 0.62, r * 0.62, 0.355, 16), rimMat, 0, 0, 0); rim.rotation.z = Math.PI / 2;
    const hub = add(spin, cyl(r * 0.23, r * 0.23, 0.375, 14), hubMat, 0, 0, 0); hub.rotation.z = Math.PI / 2;
    // two crossing spoke bars make rotation readable
    add(spin, rb(0.362, r * 0.9, 0.075, 0.03, 2), body === 'sport' ? trim : rimMat, 0, 0, 0);
    const spoke2 = add(spin, rb(0.362, r * 0.9, 0.075, 0.03, 2), body === 'sport' ? trim : rimMat, 0, 0, 0); spoke2.rotation.x = Math.PI / 2;
    // tread blocks for the off-road bus
    if (r > 0.58) {
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const block = add(spin, rb(0.36, 0.075, 0.11, 0.025, 1), trimSoft, 0, Math.cos(a) * (r + 0.015), Math.sin(a) * (r + 0.015));
        block.rotation.x = -a;
      }
    }
    group.add(pivot);
    wheels.push({ pivot, spin, front, radius: r });
  }
  for (const z of axles) {
    const front = Math.abs(z - axleF) < 0.01;
    // dark wheel well disc behind every wheel
    for (const side of [-1, 1]) {
      const arch = noShadow(group, new THREE.CircleGeometry(R + 0.23, 26), trim, side * (W / 2 + 0.05), R + 0.02, z);
      arch.rotation.y = side * Math.PI / 2;
      addWheel(side * (W / 2 - 0.055), z, R, front);
    }
  }
  // axles visual
  for (const z of axles) {
    const axle = add(group, cyl(0.075, 0.075, W - 0.3, 8), trim, 0, R, z); axle.rotation.z = Math.PI / 2;
  }

  /* ---------- roof equipment & character extras ---------- */
  const roofY = H + 0.095;
  const zc = bus.hood ? mainFrontZ / 2 : 0;
  function acPod(w = 1.62, h = 0.24, d = 2.7, z = zc - 0.55, mat = trimSoft) {
    add(group, rb(w, h, d, 0.105, 3), mat, 0, roofY + h / 2 - 0.02, z);
    add(group, rb(w * 0.78, 0.04, d * 0.72, 0.025, 2), trim, 0, roofY + h - 0.01, z);
    for (let i = -1; i <= 1; i++) add(group, rb(w * 0.55, 0.03, 0.06, 0.015, 2), mat, 0, roofY + h + 0.018, z + i * d * 0.23);
  }
  function roofRails(y, inset, colorMat = trim) {
    for (const side of [-1, 1]) add(group, rb(0.055, 0.055, bodyLen - 1.0, 0.02, 2), colorMat, side * (W / 2 - inset), y, bodyCenter);
  }

  if (body === 'city') {
    acPod(1.6, 0.24, 2.75, zc - 0.85);
    add(group, rb(1.0, 0.13, 1.25, 0.06, 2), trimSoft, 0, roofY + 0.06, zc + 1.65);
  } else if (body === 'mini') {
    acPod(1.22, 0.2, 1.7, zc - 0.35);
    add(group, rb(1.1, 0.1, 0.45, 0.045, 2), paint2, 0, H + 0.14, -L / 2 + 0.35);
  } else if (body === 'electric') {
    const bw = W * 0.74, bd = bodyLen * 0.52;
    add(group, rb(bw, 0.23, bd, 0.105, 4), paint2, 0, roofY + 0.105, zc - 0.25);
    add(group, rb(bw * 0.7, 0.035, bd * 0.7, 0.02, 2), paint, 0, roofY + 0.235, zc - 0.25);
    for (const side of [-1, 1]) {
      const strip = add(group, rb(0.035, 0.045, bd * 0.82, 0.015, 2), neonMat, side * (bw / 2 + 0.012), roofY + 0.12, zc - 0.25);
      neonParts.push(strip);
    }
    // front light bar & charge port
    add(group, rb(W * 0.48, 0.055, 0.06, 0.025, 2), neonMat, 0, bands[0].y1 + 0.14, mainFrontZ + 0.045);
    add(group, rb(0.2, 0.2, 0.05, 0.055, 2), accent, W / 2 + 0.035, 1.02, -L / 2 + 3.25);
    add(group, rb(0.95, 0.14, 1.3, 0.065, 2), trimSoft, 0, roofY + 0.07, zc - 0.25 - bd / 2 + 0.2);
  } else if (body === 'coach') {
    acPod(1.7, 0.27, 3.1, zc - 1.0);
    add(group, rb(1.0, 0.13, 1.25, 0.06, 2), trimSoft, 0, roofY + 0.06, zc + 1.7);
    // rear roof spoiler
    add(group, rb(W * 0.93, 0.19, 0.62, 0.085, 3), paint, 0, H + 0.08, -L / 2 + 0.22);
    // aerodynamic lower skirts
    for (const side of [-1, 1]) {
      add(group, rb(0.06, 0.25, bodyLen - 2.4, 0.07, 2), paint2, side * (W / 2 + 0.022), clearance + 0.27, bodyCenter + 0.3);
      add(group, rb(0.064, 0.04, bodyLen - 2.6, 0.018, 2), accent, side * (W / 2 + 0.05), clearance + 0.435, bodyCenter + 0.3);
    }
    // luggage bay seams
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) add(group, rb(0.03, 0.03, 1.75, 0.01, 1), trim, side * (W / 2 + 0.024), clearance + 0.49, bodyCenter - 3.3 + i * 1.9);
    }
  } else if (body === 'panorama') {
    const gd = bodyLen * 0.55;
    add(group, rb(W * 0.74, 0.06, gd, 0.03, 3), glassLite, 0, H + 0.075, zc - 0.1);
    for (const side of [-1, 1]) {
      add(group, rb(0.3, 0.085, gd + 0.35, 0.04, 2), paint2, side * (W / 2 - 0.2), H + 0.065, zc - 0.1);
      add(group, rb(0.045, 0.055, gd + 0.4, 0.02, 2), accent, side * (W / 2 - 0.09), H + 0.095, zc - 0.1);
    }
    acPod(1.5, 0.23, 1.7, zc - gd / 2 - 0.95);
    add(group, rb(1.0, 0.11, 0.7, 0.055, 2), paint2, 0, H + 0.12, -L / 2 + 0.38);
  } else if (body === 'double') {
    acPod(1.45, 0.22, 2.5, zc - 1.3);
    add(group, rb(1.15, 0.12, 1.2, 0.055, 2), trimSoft, 0, H + 0.14, zc + 1.3);
    for (const side of [-1, 1]) {
      add(group, rb(0.05, 0.08, bodyLen - 2.2, 0.02, 2), accent, side * (W / 2 + 0.02), 2.19, bodyCenter);
      add(group, rb(0.06, 0.2, bodyLen - 2.0, 0.065, 2), trim, side * (W / 2 + 0.012), clearance + 0.17, bodyCenter);
    }
  } else if (body === 'sport') {
    // big rear wing
    for (const side of [-1, 1]) {
      add(group, rb(0.085, 0.35, 0.3, 0.035, 2), trim, side * W * 0.29, H + 0.24, -L / 2 + 0.36);
      add(group, rb(0.065, 0.23, 0.52, 0.03, 2), accent, side * W * 0.47, H + 0.4, -L / 2 + 0.3);
    }
    add(group, rb(W * 0.94, 0.075, 0.5, 0.04, 3), paint2, 0, H + 0.43, -L / 2 + 0.3);
    add(group, rb(W * 0.82, 0.03, 0.14, 0.015, 2), accent, 0, H + 0.475, -L / 2 + 0.17);
    // front splitter, canards, side skirts
    add(group, rb(W * 1.03, 0.06, 0.52, 0.035, 3), trim, 0, 0.255, L / 2 + 0.09);
    add(group, rb(W * 0.82, 0.045, 0.24, 0.025, 2), accent, 0, 0.3, L / 2 + 0.19);
    for (const side of [-1, 1]) {
      add(group, rb(0.075, 0.09, bodyLen - 2.25, 0.035, 2), accent, side * (W / 2 + 0.028), clearance + 0.1, bodyCenter);
      add(group, rb(0.07, 0.05, 0.34, 0.02, 2), accent, side * (W / 2 - 0.16), 0.45, L / 2 + 0.22);
      add(group, cyl(0.08, 0.08, 0.22, 14), chrome, side * 0.46, 0.32, -L / 2 - 0.08).rotation.x = Math.PI / 2;
    }
    // roof scoop + twin exhausts
    add(group, rb(0.72, 0.12, 1.15, 0.055, 2), paint2, 0, H + 0.16, zc + 1.3);
    add(group, rb(0.56, 0.055, 0.5, 0.025, 2), trim, 0, H + 0.2, zc + 1.85);
    add(group, rb(W * 0.62, 0.1, 0.18, 0.04, 2), trim, 0, 0.34, -L / 2 - 0.06);
    // rear diffuser fins
    for (let i = -2; i <= 2; i++) add(group, rb(0.045, 0.14, 0.25, 0.02, 1), trim, i * W * 0.12, 0.29, -L / 2 - 0.06);
  } else if (body === 'offroad') {
    const rackY = H + 0.43;
    for (const side of [-1, 1]) {
      add(group, rb(0.07, 0.07, bodyLen - 1.5, 0.03, 2), trim, side * (W / 2 - 0.3), rackY, bodyCenter);
    }
    for (let i = 0; i < 5; i++) {
      const z = bodyCenter - (bodyLen - 1.8) / 2 + i * (bodyLen - 1.8) / 4;
      add(group, rb(W * 0.82, 0.06, 0.075, 0.025, 2), trim, 0, rackY, z);
      for (const side of [-1, 1]) add(group, rb(0.07, 0.44, 0.075, 0.025, 2), trim, side * (W / 2 - 0.3), H + 0.22, z);
    }
    // expedition luggage
    add(group, rb(W * 0.52, 0.33, 1.35, 0.09, 3), paint2, -0.12, rackY + 0.2, bodyCenter + 1.05);
    add(group, rb(W * 0.36, 0.24, 0.95, 0.075, 3), accent, 0.25, rackY + 0.155, bodyCenter - 0.65);
    add(group, rb(W * 0.22, 0.22, 0.8, 0.07, 2), paint, -0.35, rackY + 0.15, bodyCenter - 0.65);
    const roll = add(group, cyl(0.17, 0.17, W * 0.55, 14), trimSoft, 0.1, rackY + 0.24, bodyCenter + 0.02); roll.rotation.z = Math.PI / 2;
    for (let i = -1; i <= 1; i++) add(group, cyl(0.175, 0.175, 0.035, 12), accent, 0.1 + i * 0.3, rackY + 0.24, bodyCenter + 0.02).rotation.z = Math.PI / 2;
    // bull bar
    for (const side of [-1, 1]) {
      add(group, rb(0.085, 0.72, 0.09, 0.035, 2), trim, side * 0.52, clearance + 0.3, L / 2 + 0.2);
      const hbar = add(group, cyl(0.055, 0.055, 1.25, 12), chrome, side * 0, clearance + 0.55, L / 2 + 0.24); hbar.rotation.z = Math.PI / 2; hbar.scale.y = 1; hbar.position.x = 0;
    }
    for (const y of [clearance + 0.38, clearance + 0.72]) {
      const bar = add(group, cyl(0.05, 0.05, 1.25, 12), trim, 0, y, L / 2 + 0.25); bar.rotation.z = Math.PI / 2;
    }
    for (const side of [-1, 1]) add(group, rb(0.09, 0.32, 0.2, 0.04, 2), trim, side * 0.52, clearance + 0.36, L / 2 + 0.13);
    // auxiliary rally lamps
    for (const x of [-0.48, -0.16, 0.16, 0.48]) {
      add(group, rb(0.24, 0.24, 0.16, 0.07, 3), trim, x, H + 0.3, mainFrontZ - 0.46);
      add(group, cyl(0.085, 0.085, 0.06, 16), headMat, x, H + 0.3, mainFrontZ - 0.36).rotation.x = Math.PI / 2;
    }
    add(group, rb(W * 0.82, 0.07, 0.1, 0.03, 2), trim, 0, H + 0.3, mainFrontZ - 0.48);
    // snorkel / side step
    add(group, rb(0.09, 1.25, 0.12, 0.035, 2), trim, -(W / 2 + 0.09), 2.15, mainFrontZ - 0.55);
    add(group, rb(0.15, 0.11, 0.35, 0.04, 2), trim, -(W / 2 + 0.09), 2.78, mainFrontZ - 0.5);
    for (const side of [-1, 1]) add(group, rb(0.14, 0.07, 1.9, 0.03, 2), trim, side * (W / 2 + 0.05), clearance - 0.02, -0.2);
  } else if (body === 'cargo') {
    const cy = (bands[0].y0 + bands[0].y1) / 2, ch = bands[0].y1 - bands[0].y0;
    // enclosed cargo area on the rear half
    const panelLen = bodyLen * 0.43;
    add(group, rb(W + 0.04, ch + 0.1, panelLen, 0.14, 3), paint, 0, cy, -L / 2 + panelLen / 2 + 0.16);
    for (const side of [-1, 1]) {
      add(group, rb(0.035, ch + 0.03, 0.05, 0.015, 2), trim, side * (W / 2 + 0.026), cy, -L / 2 + 0.4);
      add(group, rb(0.04, 0.055, panelLen - 0.2, 0.02, 2), trim, side * (W / 2 + 0.027), cy + ch * 0.25, -L / 2 + panelLen / 2 + 0.2);
      add(group, rb(0.045, 0.07, panelLen - 0.2, 0.02, 2), accent, side * (W / 2 + 0.027), cy - ch * 0.3, -L / 2 + panelLen / 2 + 0.2);
    }
    // roof rack + cargo
    const rackY = H + 0.36;
    for (const side of [-1, 1]) add(group, rb(0.06, 0.06, bodyLen - 2.1, 0.025, 2), trim, side * (W / 2 - 0.28), rackY, bodyCenter - 0.3);
    for (let i = 0; i < 5; i++) {
      const z = bodyCenter - (bodyLen - 2.4) / 2 - 0.1 + i * (bodyLen - 2.4) / 4;
      add(group, rb(W * 0.78, 0.055, 0.07, 0.022, 2), trim, 0, rackY, z);
      for (const side of [-1, 1]) add(group, rb(0.065, 0.31, 0.07, 0.022, 2), trim, side * (W / 2 - 0.28), H + 0.18, z);
    }
    add(group, rb(W * 0.5, 0.3, 1.2, 0.085, 3), paint2, -0.1, rackY + 0.18, bodyCenter + 0.75);
    add(group, rb(W * 0.32, 0.22, 0.9, 0.07, 3), accent, 0.22, rackY + 0.14, bodyCenter - 0.6);
    add(group, rb(W * 0.2, 0.23, 0.5, 0.06, 2), trimSoft, -0.35, rackY + 0.145, bodyCenter - 0.5);
    // rear ladder
    for (const side of [-1, 1]) {
      const rail = add(group, cyl(0.035, 0.035, 2.05, 8), chrome, side * 0.36, 1.95, -L / 2 - 0.06);
      add(group, rb(0.08, 0.06, 0.2, 0.02, 2), trim, side * 0.36, 2.9, -L / 2 - 0.02);
      add(group, rb(0.08, 0.06, 0.2, 0.02, 2), trim, side * 0.36, 1.0, -L / 2 - 0.02);
      rail.castShadow = true;
    }
    for (let i = 0; i < 6; i++) {
      const rung = add(group, cyl(0.028, 0.028, 0.78, 8), chrome, 0, 1.2 + i * 0.31, -L / 2 - 0.085); rung.rotation.z = Math.PI / 2;
    }
    // rubber fender flares & side steps
    for (const side of [-1, 1]) add(group, rb(0.18, 0.07, 2.0, 0.035, 2), trim, side * (W / 2 + 0.06), clearance - 0.04, 0.0);
  } else if (body === 'retro') {
    // chrome roof rack with vintage suitcases
    for (const side of [-1, 1]) {
      add(group, rb(0.055, 0.055, 3.4, 0.022, 2), chrome, side * (W / 2 - 0.36), H + 0.27, zc - 1.3);
      for (const dz of [-1.4, 1.4]) add(group, rb(0.055, 0.24, 0.055, 0.022, 2), chrome, side * (W / 2 - 0.36), H + 0.14, zc - 1.3 + dz);
    }
    for (let i = 0; i < 4; i++) add(group, rb(W * 0.8, 0.05, 0.055, 0.022, 2), chrome, 0, H + 0.27, zc - 2.6 + i * 0.86);
    add(group, rb(0.85, 0.34, 0.62, 0.11, 3), paint2, -0.35, H + 0.45, zc - 1.2);
    add(group, rb(0.62, 0.27, 0.55, 0.1, 3), accent, 0.36, H + 0.41, zc - 1.65);
    add(group, rb(0.55, 0.22, 0.45, 0.08, 2), trimSoft, 0.25, H + 0.385, zc - 0.72);
    for (const zz of [zc - 1.42, zc - 0.97]) add(group, rb(0.88, 0.05, 0.05, 0.02, 2), trim, -0.35, H + 0.52, zz);
    // retro sun visor above the windshield
    add(group, rb(W * 0.9, 0.055, 0.4, 0.025, 2), paint, 0, bands[0].y1 + 0.12, mainFrontZ + 0.23);
  } else if (body === 'school') {
    // roof hatches + vents
    for (const z of [zc - 1.2, zc + 0.95]) {
      add(group, rb(0.72, 0.1, 0.72, 0.04, 2), trimSoft, 0, H + 0.14, z);
      add(group, rb(0.58, 0.04, 0.58, 0.02, 2), paint, 0, H + 0.195, z);
    }
    add(group, rb(0.9, 0.13, 1.35, 0.06, 2), trimSoft, 0, H + 0.155, zc - 2.15);
    // protective rub rails
    for (const side of [-1, 1]) {
      add(group, rb(0.05, 0.06, bodyLen - 2.8, 0.02, 2), trim, side * (W / 2 + 0.03), clearance + 0.5, bodyCenter);
    }
  } else if (body === 'articulated') {
    acPod(1.55, 0.23, 2.55, 4.9);
    acPod(1.5, 0.22, 2.2, -5.2);
    add(group, rb(1.05, 0.12, 0.9, 0.055, 2), trimSoft, 0, roofY + 0.06, -2.3);
  }

  /* ---------- neon package ---------- */
  if (bus.neon) {
    for (const side of [-1, 1]) {
      add(group, rb(0.038, 0.038, bodyLen - 1.3, 0.014, 2), neonMat, side * (W / 2 + 0.038), clearance + 0.13, bodyCenter);
      add(group, rb(0.038, 0.034, bodyLen - 1.6, 0.014, 2), neonMat, side * (W / 2 + 0.038), H - 0.43, bodyCenter);
      add(group, rb(0.05, 0.04, bodyLen - 2.2, 0.016, 2), neonMat, side * (W / 2 - 0.2), H + 0.1, bodyCenter);
    }
    add(group, rb(W * 0.62, 0.042, 0.05, 0.016, 2), neonMat, 0, bands[0].y1 + 0.2, mainFrontZ + 0.04);
    add(group, rb(W * 0.62, 0.042, 0.05, 0.016, 2), neonMat, 0, bands[0].y1 + 0.2, -L / 2 - 0.04);
    // soft glow pool under the bus
    const c = document.createElement('canvas'); c.width = 256; c.height = 512;
    const g2 = c.getContext('2d');
    const grd = g2.createRadialGradient(128, 256, 8, 128, 256, 230);
    grd.addColorStop(0, 'rgba(57,244,255,0.85)'); grd.addColorStop(0.45, 'rgba(122,60,255,0.55)'); grd.addColorStop(1, 'rgba(122,60,255,0)');
    g2.fillStyle = grd; g2.fillRect(0, 0, 256, 512);
    const gtex = new THREE.CanvasTexture(c); gtex.colorSpace = THREE.SRGBColorSpace;
    const glowMat = new THREE.MeshBasicMaterial({ map: gtex, transparent: true, opacity: 0.58, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const glow = noShadow(group, new THREE.PlaneGeometry(W * 2.9, L * 1.16), glowMat, 0, 0.045, 0);
    glow.rotation.x = -Math.PI / 2; glow.renderOrder = 1;
  }
  if (body === 'retro' || body === 'school' || bus.hood) {
    // mud flaps behind the rear wheels
    for (const side of [-1, 1]) add(group, rb(0.09, 0.44, 0.42, 0.04, 2), trim, side * (W / 2 - 0.22), R * 0.72, axleR - R - 0.02);
  }
  // subtle exhaust / undercarriage
  add(group, rb(W * 0.82, 0.1, L * 0.84, 0.04, 2), trimSoft, 0, clearance - 0.02, 0);

  // ground contact shadow helper inside the group (cheap even in showroom)
  group.traverse((o) => { if (o.isMesh) { o.frustumCulled = true; } });

  return {
    group, wheels, config: bus,
    materials: { paint, paint2, accent, glass, headMat, tailMat, amberMat, neonMat },
    dimensions: { length: L, width: W, height: H, wheelR: R },
    axles,
  };
}

export function disposeBus(built) {
  if (!built) return;
  const seen = new Set();
  built.group.traverse((o) => {
    if (o.isMesh) {
      if (o.geometry && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); }
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m || seen.has(m)) continue; seen.add(m);
        if (m.map) m.map.dispose();
        m.dispose();
      }
    }
  });
}
