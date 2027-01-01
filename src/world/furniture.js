import * as THREE from 'three';
import { FLOOR_Y, INTERIOR_H, WALL_BASE } from './constants.js';

export const PALETTES = {
  market: ['#e2553d', '#f2a93b', '#e8d24a', '#4a9b5c', '#3e82c4', '#f4efe3', '#8a5ab8', '#2aa198', '#d46a92', '#d97b2b', '#5e8f3a', '#c43b36'],
  bakery: ['#c9924f', '#e0b372', '#a86b36', '#f0d7a4', '#8d5a2b', '#d9a65c', '#b9472e', '#5d7f4a'],
  cafe: ['#d8b27e', '#9d6b3f', '#e8dcc6', '#5c7c5a', '#b44a34', '#e6c36a', '#4c6a86'],
  mall: ['#d64a3a', '#f0a83a', '#3e7cc4', '#3ea36d', '#f2e8d6', '#8e59b5', '#e66f9a', '#2c2f33', '#d9c07a'],
  clothes: ['#b63a35', '#365d80', '#d9c7a4', '#2e3a36', '#e8e1d5', '#a16346', '#7a4c72', '#d58b3a', '#355b4d', '#c2b6a5']
};

export function createInteriorMaterials(T, M) {
  return {
    plaster: new THREE.MeshStandardMaterial({ map: T.plaster.map, color: 0xf4efe5, roughness: 0.95 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0xe0dacd, roughness: 0.96 }),
    threshold: new THREE.MeshStandardMaterial({ color: 0x4d4842, roughness: 0.7, metalness: 0.1 }),
    doorMat: new THREE.MeshStandardMaterial({ color: 0x3b2b24, roughness: 0.96 }),
    redBeacon: new THREE.MeshBasicMaterial({ color: 0xff3b2f }),
    frameWood: new THREE.MeshStandardMaterial({ color: 0x2a1e17, roughness: 0.55 }),
    menuBoard: new THREE.MeshStandardMaterial({ color: 0x131110, roughness: 0.75 }),
    menuLine: new THREE.MeshStandardMaterial({ color: 0xe6c68c, roughness: 0.6 }),
    glassClear: new THREE.MeshPhysicalMaterial({ color: 0xcfe4ea, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.28, envMapIntensity: 1.5, depthWrite: false, side: THREE.DoubleSide }),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x1c2d36, roughness: 0.08, metalness: 0.72, envMapIntensity: 1.2 }),
    water: new THREE.MeshStandardMaterial({ color: 0x4f9bc4, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.7 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xc6a252, roughness: 0.26, metalness: 0.85, envMapIntensity: 1.25 }),
    ovenGlow: new THREE.MeshBasicMaterial({ color: 0xff8a2a }),
    screen: new THREE.MeshBasicMaterial({ color: 0xbfe7ff }),
    whiteGlow: new THREE.MeshBasicMaterial({ color: 0xfff6e6 })
  };
}

/** Furniture factory bound to the world context. */
export function createFurniture(ctx) {
  const { scene, M, IM, obstacles, buckets, rng } = ctx;

  const addObs = (xa, xb, za, zb) => {
    obstacles.push({ minX: xa, maxX: xb, minZ: za, maxZ: zb, tag: 'furniture' });
  };

  /** Box furniture. y and h are relative to the floor surface. */
  const fBox = (cx, cz, w, d, h, mat, y = 0, collide = false) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(cx, FLOOR_Y + y + h / 2, cz);
    mesh.castShadow = true; mesh.receiveShadow = true;
    scene.add(mesh);
    if (collide) addObs(cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2);
    return mesh;
  };

  /** Cylinder furniture (vertical axis). y is the bottom, relative to the floor. */
  const fCyl = (cx, cz, rTop, rBot, h, mat, y = 0, seg = 18) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
    mesh.position.set(cx, FLOOR_Y + y + h / 2, cz);
    mesh.castShadow = true; mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };

  const fSphere = (cx, cy, cz, r, mat, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), mat);
    mesh.position.set(cx, FLOOR_Y + cy, cz); mesh.scale.set(sx, sy, sz);
    mesh.castShadow = true; mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };

  /** Supermarket-style double-sided gondola shelf with packaged goods. */
  const addShelf = (cx, cz, w, d, palette = PALETTES.market) => {
    const half = d / 2;
    fBox(cx, cz, w, 0.16, 0.24, M.shelfBase, 0, false);
    addObs(cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2);
    fBox(cx, cz, w, d, 0.15, M.shelfBase, 0, false);
    fBox(cx, cz, w, 0.08, 1.78, M.shelfBack, 0.06, false);
    fBox(cx, cz, w + 0.04, d, 0.055, M.shelfBase, 1.80, false);
    const levels = [0.26, 0.74, 1.20];
    for (const side of [-1, 1]) {
      for (const ly of levels) {
        fBox(cx, cz + side * (half * 0.53), w - 0.04, half * 0.86, 0.05, M.shelfBase, ly - 0.05, false);
        let px = cx - w / 2 + 0.16;
        while (px < cx + w / 2 - 0.22) {
          const pw = 0.17 + rng() * 0.19;
          const ph = 0.18 + rng() * 0.19;
          const pd = 0.2 + rng() * 0.1;
          const col = palette[Math.floor(rng() * palette.length)];
          buckets.product.push({
            x: px + pw / 2, y: FLOOR_Y + ly + ph / 2 + 0.015, z: cz + side * (half * 0.57),
            sx: pw * 0.86, sy: ph, sz: pd, color: col
          });
          px += pw + 0.03;
        }
      }
    }
  };

  const addCounter = (cx, cz, w, d, { top = 'dark', body = null, topMat = null } = {}) => {
    const bodyMat = body || M.counterBody;
    const tMat = topMat || (top === 'light' ? M.counterTopLight : M.counterTop);
    fBox(cx, cz, w - 0.08, d - 0.08, 0.99, bodyMat, 0, true);
    fBox(cx, cz, w, d, 0.07, tMat, 0.99, false);
    // dark recessed kick plate
    fBox(cx, cz, w - 0.14, d - 0.14, 0.09, M.blackMetal, 0, false);
  };

  /** Round cafe table with chairs. chairMode: 2 (along x) or 4. */
  const addTable = (cx, cz, topMat = M.woodWarm, chairMode = 2, chairMat = M.blackMetal) => {
    fCyl(cx, cz, 0.57, 0.57, 0.055, topMat, 0.72);
    fCyl(cx, cz, 0.045, 0.06, 0.7, M.blackMetal, 0.02);
    fCyl(cx, cz, 0.27, 0.29, 0.035, M.blackMetal, 0);
    addObs(cx - 0.62, cx + 0.62, cz - 0.62, cz + 0.62);
    const seats = [[1, 0], [-1, 0]];
    if (chairMode >= 4) seats.push([0, 1], [0, -1]);
    for (const [dx, dz] of seats) {
      const px = cx + dx * 0.95, pz = cz + dz * 0.95;
      fBox(px, pz, 0.42, 0.42, 0.06, topMat, 0.45, false);
      fCyl(px, pz, 0.03, 0.035, 0.45, M.blackMetal, 0, 10);
      if (dx !== 0) fBox(px + dx * 0.2, pz, 0.05, 0.42, 0.42, topMat, 0.5, false);
      else fBox(px, pz + dz * 0.2, 0.42, 0.05, 0.42, topMat, 0.5, false);
    }
  };

  /** Sofa / bench. The back sits at +z (south side); seat faces -z. */
  const addSofa = (cx, cz, w, d, mat, seats = 3) => {
    fBox(cx, cz, w, d, 0.4, mat, 0, true);
    fBox(cx, cz + d / 2 - 0.11, w, 0.22, 0.62, mat, 0.36, false);
    fBox(cx - w / 2 + 0.11, cz, 0.22, d, 0.3, mat, 0.36, false);
    fBox(cx + w / 2 - 0.11, cz, 0.22, d, 0.3, mat, 0.36, false);
    const cw = (w - 0.46) / seats;
    for (let i = 0; i < seats; i++) {
      fBox(cx - w / 2 + 0.23 + cw * (i + 0.5), cz - 0.03, cw - 0.05, d - 0.3, 0.12, mat, 0.4, false);
      fBox(cx - w / 2 + 0.23 + cw * (i + 0.5), cz + d / 2 - 0.26, cw - 0.08, 0.14, 0.4, mat, 0.55, false);
    }
  };

  /** Bench with a back (for clinic / mall). Back at +z. */
  const addBench = (cx, cz, w, d, mat = M.fabricBlue) => {
    fBox(cx, cz, w, d, 0.09, mat, 0.4, false);
    fBox(cx, cz + d / 2 - 0.06, w, 0.08, 0.5, mat, 0.44, false);
    for (let i = 0; i < 3; i++) fBox(cx - w / 2 + 0.1 + (i / 2) * (w - 0.2), cz, 0.07, d - 0.08, 0.4, M.blackMetal, 0, false);
    addObs(cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2);
  };

  /** Clothing rack running along x, with hanging garments. */
  const addRack = (cx, cz, len, palette = PALETTES.clothes) => {
    for (const s of [-1, 1]) {
      fCyl(cx + s * (len / 2 - 0.05), cz, 0.035, 0.045, 1.6, M.steelDark, 0, 10);
      fBox(cx + s * (len / 2 - 0.05), cz, 0.42, 0.42, 0.04, M.steelDark, 0, false);
      fCyl(cx + s * (len / 2 - 0.05), cz, 0.03, 0.03, 0.04, M.steelDark, 0.01, 10);
    }
    fCyl(cx, cz, 0.025, 0.025, len, M.steel, 1.57, 10).rotation.z = Math.PI / 2;
    let px = cx - len / 2 + 0.18;
    while (px < cx + len / 2 - 0.2) {
      const cw = 0.36 + rng() * 0.1, ch = 0.75 + rng() * 0.28;
      buckets.product.push({ x: px + cw / 2, y: FLOOR_Y + 1.0 + ch / 2, z: cz, sx: cw, sy: ch, sz: 0.26, color: palette[Math.floor(rng() * palette.length)] });
      px += cw + 0.045;
    }
    addObs(cx - len / 2, cx + len / 2, cz - 0.26, cz + 0.26);
  };

  const addBed = (cx, cz) => {
    fBox(cx, cz, 1.18, 2.28, 0.52, M.white, 0, true);
    fBox(cx, cz, 1.06, 2.08, 0.18, IM.mattress, 0.54, false);
    fBox(cx, cz - 0.72, 0.7, 0.38, 0.11, IM.pillow, 0.74, false);
    fBox(cx, cz + 0.42, 1.0, 1.15, 0.07, IM.blanket, 0.745, false);
  };

  const addPlantPot = (cx, cz, r = 0.32, h = 1.15, collide = true) => {
    fCyl(cx, cz, r, r * 0.82, 0.58, IM.threshold, 0, 14);
    fCyl(cx, cz, r * 0.86, r * 0.86, 0.04, M.plantDark, 0.55, 12);
    const topY = 0.58 + h * 0.3;
    fSphere(cx, topY + 0.45, cz, r * 1.55, M.plant, 1.0, 1.35, 1.0);
    fSphere(cx - r * 0.75, topY + 0.18, cz + r * 0.2, r * 1.15, M.plantDark, 1.0, 1.2, 1.0);
    fSphere(cx + r * 0.7, topY + 0.28, cz - r * 0.25, r * 1.1, M.plant, 0.95, 1.15, 0.95);
    if (h > 1.3) fSphere(cx + 0.05, topY + h * 0.72, cz, r * 1.05, M.plantDark, 1.0, 1.2, 1.0);
    if (collide) addObs(cx - r, cx + r, cz - r, cz + r);
  };

  const addColumn = (cx, cz, r = 0.42) => {
    const top = WALL_BASE + INTERIOR_H;
    const shaftH = INTERIOR_H - 0.55;
    fCyl(cx, cz, r, r, shaftH, M.trim, 0.2, 22);
    fCyl(cx, cz, r + 0.13, r + 0.02, 0.16, M.trim, 0.05, 22);
    fCyl(cx, cz, r + 0.15, r, 0.18, M.trim, 0.14, 22);
    fBox(cx, cz, (r + 0.16) * 2, (r + 0.16) * 2, 0.16, M.trim, INTERIOR_H - 0.18, false);
    addObs(cx - r - 0.04, cx + r + 0.04, cz - r - 0.04, cz + r + 0.04);
  };

  /** Simple free-standing menu board on a wall, facing +x or -x. */
  const addWallBoard = (x, y, z, w, h, dirX = 1, mat = IM.menuBoard) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, w), mat);
    b.position.set(x, FLOOR_Y + y, z); scene.add(b);
    // light chalk lines
    for (let i = 0; i < 4; i++) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, w * (0.45 + rng() * 0.35)), IM.menuLine);
      l.position.set(x + dirX * 0.035, FLOOR_Y + y + h * 0.33 - i * h * 0.2, z + (rng() - 0.5) * w * 0.15);
      scene.add(l);
    }
  };

  return { addObs, fBox, fCyl, fSphere, addShelf, addCounter, addTable, addSofa, addBench, addRack, addBed, addPlantPot, addColumn, addWallBoard };
}
