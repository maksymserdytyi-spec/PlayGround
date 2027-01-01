import * as THREE from 'three';
import { FLOOR_Y, WALL_BASE } from './constants.js';
import { createFurniture, PALETTES } from './furniture.js';
import { buildRest } from './interiors2.js';

export function buildInteriors(def, ctx) {
  const F = createFurniture(ctx);
  switch (def.id) {
    case 'A': market(def, ctx, F); break;
    case 'B': cafe(def, ctx, F); break;
    case 'E': hotel(def, ctx, F); break;
    case 'I': mall(def, ctx, F); break;
    default: buildRest(def, ctx, F); break;
  }
}

function board(ctx, x, y, z, w, h, mat, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), mat);
  m.position.set(x, FLOOR_Y + y, z); m.rotation.y = ry; ctx.scene.add(m); return m;
}

/* ============================== A · AURORA ============================== */
function market(def, ctx, F) {
  const { M, IM, buckets, rng, scene } = ctx;
  const pal = PALETTES.market;
  // three gondola runs on the west side, two central, three at the back
  F.addShelf(14.9, -17.4, 3.2, 0.95, pal);
  F.addShelf(14.9, -20.3, 3.2, 0.95, pal);
  F.addShelf(14.9, -23.2, 3.2, 0.95, pal);
  F.addShelf(21.6, -16.4, 3.3, 0.95, pal);
  F.addShelf(21.6, -19.2, 3.3, 0.95, pal);
  F.addShelf(21.6, -28.2, 3.3, 0.95, pal);
  F.addShelf(14.9, -27.9, 3.2, 0.95, pal);
  F.addShelf(26.8, -28.2, 3.1, 0.95, pal);

  // checkout island by the front windows
  F.addCounter(24.8, -12.4, 4.5, 0.95, { top: 'dark', body: M.counterBody });
  F.fBox(23.5, -12.4, 0.46, 0.42, 0.32, M.blackMetal, 1.05, false);
  F.fBox(23.5, -12.18, 0.36, 0.04, 0.24, IM.screen, 1.36, false).rotation.x = -0.22;
  F.fBox(25.3, -12.4, 0.46, 0.42, 0.32, M.blackMetal, 1.05, false);
  F.fBox(25.3, -12.18, 0.36, 0.04, 0.24, IM.screen, 1.36, false).rotation.x = -0.22;
  F.fBox(24.4, -12.4, 0.7, 0.55, 0.014, M.counterBody, 1.06, false);

  // promotional island with fruit crates
  F.fCyl(14.3, -12.4, 0.62, 0.62, 0.78, M.woodWarm, 0);
  F.addObs(13.7, 14.9, -13.0, -11.8);
  for (let i = 0; i < 3; i++) {
    F.fBox(14.05 + i * 0.22, -12.35, 0.34, 0.36, 0.16, M.woodDark, 0.8, false);
    for (let j = 0; j < 3; j++) {
      buckets.product.push({
        x: 13.95 + i * 0.22 + rng() * 0.16, y: FLOOR_Y + 0.995, z: -12.42 + rng() * 0.2,
        sx: 0.12, sy: 0.12, sz: 0.12, color: ['#d9482f', '#e8a52d', '#7bab3c'][(i + j) % 3]
      });
    }
  }

  // reach-in fridge wall along the back
  F.fBox(26.5, -30.25, 7.6, 0.72, 2.25, M.white, 0, true);
  for (let i = 0; i < 5; i++) {
    F.fBox(23.45 + i * 1.48, -29.87, 1.26, 0.045, 1.8, IM.glassDark, 0.3, false);
    F.fBox(24.16 + i * 1.48, -29.83, 0.045, 0.06, 0.6, M.steel, 0.85, false);
    F.fBox(23.45 + i * 1.48, -29.84, 1.3, 0.05, 0.07, M.frame, 0.18, false);
    F.fBox(23.45 + i * 1.48, -29.84, 1.3, 0.05, 0.07, M.frame, 2.14, false);
  }
  // aisle hanging signs
  for (const [x, z, col] of [[18.4, -18.8, '#f2a93b'], [23.8, -24.2, '#4a9b5c']]) {
    F.fBox(x, z, 0.06, 0.06, 0.72, M.steelDark, 2.62, false);
    F.fBox(x, z, 1.25, 0.08, 0.36, new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 }), 2.2, false);
  }
  // floor-standing promo board near the east door
  board(ctx, 28.9, 1.15, -25.4, 0.9, 1.4, M.counterBody, Math.PI / 2);
  F.addObs(28.6, 29.2, -25.9, -24.9);
  ctx.scene.children[ctx.scene.children.length - 1].castShadow = true;
}

/* ============================== B · NOVA KAVA ============================== */
function cafe(def, ctx, F) {
  const { M, IM, scene, buckets, rng } = ctx;
  F.addCounter(38.0, -19.0, 1.35, 10.0, { top: 'light', body: M.woodDark, topMat: M.counterTopLight });
  // espresso machine + grinder + pastry case on the bar
  F.fBox(37.95, -16.2, 0.9, 1.25, 0.46, M.steel, 1.06, false);
  F.fBox(37.75, -16.2, 0.06, 1.0, 0.22, M.steelDark, 1.3, false);
  F.fBox(37.95, -17.3, 0.36, 0.36, 0.52, M.blackMetal, 1.06, false);
  F.fCyl(37.95, -17.3, 0.16, 0.13, 0.26, IM.glassDark, 1.56, 12);
  // pastry display case with treats
  F.fBox(38.0, -22.0, 0.86, 1.9, 0.07, M.steel, 1.06, false);
  F.fBox(38.0, -22.0, 0.84, 1.82, 0.5, IM.glassClear, 1.13, false);
  F.fBox(38.0, -22.0, 0.9, 1.9, 0.04, M.steel, 1.63, false);
  const treatCols = ['#d9a55a', '#8c5234', '#f2d9b0', '#e2876a', '#5e3b28', '#e9c987'];
  for (let i = 0; i < 12; i++) {
    buckets.product.push({
      x: 37.72 + (i % 2) * 0.3, y: FLOOR_Y + 1.17 + Math.floor(i / 4) * 0.16,
      z: -22.8 + (i % 4) * 0.42 + (i % 2) * 0.08, sx: 0.24, sy: 0.1, sz: 0.26,
      color: treatCols[Math.floor(rng() * treatCols.length)]
    });
  }
  // back bar along the west wall (runs north-south) + shelves & menu boards above
  F.fBox(36.62, -19.4, 0.42, 4.6, 1.04, M.woodDark, 0, true);
  F.fBox(36.62, -19.4, 0.48, 4.66, 0.06, M.counterTopLight, 1.04, false);
  for (let i = 0; i < 3; i++) F.fBox(36.44, -19.4, 0.24, 4.3, 0.045, M.woodDark, 1.42 + i * 0.38, false);
  for (let i = 0; i < 18; i++) {
    const col = PALETTES.cafe[Math.floor(rng() * PALETTES.cafe.length)];
    buckets.product.push({
      x: 36.5, y: FLOOR_Y + 1.5 + Math.floor(i / 6) * 0.38 + 0.1,
      z: -21.25 + (i % 6) * 0.62 + rng() * 0.1,
      sx: 0.16, sy: 0.22 + rng() * 0.08, sz: 0.16, color: col
    });
  }
  F.addWallBoard(36.56, 2.35, -18.4, 1.4, 0.92, 1);
  F.addWallBoard(36.56, 2.35, -16.8, 1.4, 0.92, 1);
  F.addWallBoard(36.56, 2.35, -14.9, 1.0, 0.92, 1);
  // pendant lamps over the bar
  for (let i = 0; i < 4; i++) {
    const z = -15.0 - i * 2.5;
    F.fCyl(38.0, z, 0.012, 0.012, 1.1, M.blackMetal, 2.1, 6);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.3, 14, 1, true), M.blackMetal);
    shade.position.set(38.0, FLOOR_Y + 2.12, z); scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), ctx.M.interiorPanelWarm);
    bulb.position.set(38.0, FLOOR_Y + 2.03, z); scene.add(bulb);
  }
  // tables
  F.addTable(46.9, -14.6, M.woodWarm, 4);
  F.addTable(47.0, -19.5, M.woodWarm, 4);
  F.addTable(46.5, -24.2, M.woodWarm, 4);
  F.addTable(41.7, -23.1, M.woodWarm, 2);
  // plants
  F.addPlantPot(36.95, -25.9, 0.3, 1.35);
  F.addPlantPot(50.1, -13.1, 0.27, 1.1);
  // cups / napkins on the counter top
  for (let i = 0; i < 5; i++) {
    F.fCyl(37.7 + (i % 2) * 0.3, -20.2 - i * 0.28, 0.055, 0.045, 0.12, M.white, 1.06, 10);
  }
  // chalkboard menu on south wall
  board(ctx, 42.6, 2.15, -26.58, 2.3, 1.15, IM.menuBoard, 0);
  const c = board(ctx, 43.9, 2.45, -26.54, 1.25, 0.38, new THREE.MeshStandardMaterial({ color: 0xf1e8d4, roughness: 0.6 }), 0);
  c.scale.set(1, 1, 0.8);
}

/* ============================== E · GRAND HOTEL ============================== */
function hotel(def, ctx, F) {
  const { M, IM, scene, rng, buckets } = ctx;
  F.addCounter(-32.25, -21.5, 2.3, 8.0, { top: 'dark', body: M.woodDark, topMat: M.counterTop });
  // gilded trim on reception desk
  F.fBox(-31.07, -21.5, 0.035, 7.7, 0.09, IM.gold, 0.9, false);
  F.fBox(-31.07, -21.5, 0.03, 7.7, 0.06, IM.gold, 0.16, false);
  // key rack / back panel on the west wall
  F.addWallBoard(-34.5, 2.2, -21.5, 6.6, 1.5, 1, M.woodDark);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) {
    F.fBox(-34.4, -24.4 + c * 0.64, 0.05, 0.09, 0.16, IM.gold, 1.65 + r * 0.3, false);
  }
  // receipt / terminal
  F.fBox(-32.1, -19.2, 0.4, 0.36, 0.3, M.blackMetal, 1.06, false);
  F.fBox(-32.1, -19.0, 0.34, 0.035, 0.24, IM.screen, 1.37, false).rotation.x = -0.2;
  // columns
  F.addColumn(-21.5, -17.3, 0.42);
  F.addColumn(-16.0, -17.3, 0.42);
  F.addColumn(-21.5, -26.7, 0.42);
  F.addColumn(-16.0, -26.7, 0.42);
  // lounge
  F.addSofa(-27.8, -28.7, 4.2, 1.0, M.leather, 3);
  F.addSofa(-32.2, -27.6, 1.05, 2.5, M.leather, 2); // small return seat (kept axis-aligned for its collider)
  F.fBox(-27.8, -25.7, 1.7, 0.82, 0.42, M.woodWarm, 0, true);
  F.fBox(-27.8, -25.7, 1.46, 0.6, 0.035, M.counterTopLight, 0.43, false);
  F.fCyl(-27.8, -25.7, 0.16, 0.12, 0.25, IM.gold, 0.47, 12);
  // coffee table books & glasses
  F.fBox(-28.1, -25.7, 0.34, 0.25, 0.045, M.fabricRed, 0.48, false);
  // elevator doors on the north wall
  for (const ex of [-19.2, -16.0]) {
    F.fBox(ex, -30.63, 1.75, 0.08, 2.35, M.steel, 0.02, false);
    F.fBox(ex, -30.58, 0.05, 0.06, 2.3, M.blackMetal, 0.04, false);
    F.fBox(ex, -30.57, 2.0, 0.1, 0.14, M.woodDark, 2.4, false);
    F.fBox(ex, -30.55, 0.14, 0.07, 0.3, IM.gold, 1.15, false);
  }
  // planters
  F.addPlantPot(-13.25, -29.6, 0.34, 1.55);
  F.addPlantPot(-13.2, -11.85, 0.3, 1.3);
  F.addPlantPot(-33.75, -12.0, 0.3, 1.35);
  // luggage cart
  F.fBox(-29.7, -20.1, 0.72, 1.25, 0.14, M.steelDark, 0.16, false);
  F.fBox(-29.7, -20.1, 0.06, 1.2, 1.25, IM.gold, 0.3, false);
  F.fBox(-29.7, -20.1, 0.72, 0.06, 1.25, IM.gold, 0.3, false);
  F.fBox(-29.7, -20.1, 0.46, 0.66, 0.36, M.leather, 0.3, false);
  F.fBox(-29.7, -20.05, 0.36, 0.5, 0.26, M.fabricSand, 0.66, false);
  // runner carpet from the south door
  const runner = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.022, 11.4), new THREE.MeshStandardMaterial({ color: 0x6a2c2a, roughness: 0.96 }));
  runner.position.set(-27.6, FLOOR_Y + 0.016, -17.4); runner.receiveShadow = true; scene.add(runner);
  const runnerTrim = new THREE.Mesh(new THREE.BoxGeometry(2.64, 0.018, 11.64), IM.gold);
  runnerTrim.position.set(-27.6, FLOOR_Y + 0.013, -17.4); runnerTrim.receiveShadow = true; scene.add(runnerTrim);
  // chandelier
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.48 - i * 0.11, 0.035, 8, 24), IM.gold);
    ring.rotation.x = Math.PI / 2; ring.position.set(-23.6, FLOOR_Y + 2.5 + i * 0.18, -21.5); scene.add(ring);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), ctx.M.interiorPanelWarm);
    b.position.set(-23.6 + Math.cos(a) * 0.4, FLOOR_Y + 2.46, -21.5 + Math.sin(a) * 0.4); scene.add(b);
  }
  F.fCyl(-23.6, -21.5, 0.02, 0.02, 0.75, IM.gold, 2.25, 6);
}

/* ============================== I · GALERIA MALL ============================== */
function mall(def, ctx, F) {
  const { M, IM, scene, rng, buckets } = ctx;
  // info kiosk near the north entrance
  F.addCounter(16.2, 14.4, 2.4, 2.0, { top: 'light', body: M.counterBody, topMat: M.counterTopLight });
  F.fBox(16.2, 13.6, 1.2, 0.07, 0.7, M.blackMetal, 1.34, false);
  F.fBox(16.2, 13.56, 1.08, 0.03, 0.58, IM.screen, 1.4, false);
  F.fBox(16.2, 14.4, 0.22, 0.22, 0.5, M.steelDark, 1.06, false);
  F.fBox(16.2, 14.4, 0.52, 0.05, 0.36, new THREE.MeshStandardMaterial({ color: 0xff8a3d, roughness: 0.55 }), 1.85, false);
  F.fBox(16.2, 14.4, 0.05, 0.46, 0.36, new THREE.MeshStandardMaterial({ color: 0xff8a3d, roughness: 0.55 }), 1.85, false);

  // central atrium display with a planted tree
  F.fBox(26.4, 15.4, 3.0, 4.6, 0.58, M.trim, 0, true);
  F.fBox(26.4, 15.4, 2.8, 4.4, 0.12, M.woodDark, 0.58, false);
  F.fBox(26.4, 15.4, 3.0, 0.08, 0.62, IM.glassClear, 0.7, false);
  F.fBox(24.92, 15.4, 0.08, 4.6, 0.62, IM.glassClear, 0.7, false);
  F.fBox(27.88, 15.4, 0.08, 4.6, 0.62, IM.glassClear, 0.7, false);
  F.fCyl(26.4, 15.4, 0.16, 0.22, 2.1, M.trunk, 0.7, 10);
  const leafMats = [M.plant, M.plantDark, new THREE.MeshStandardMaterial({ color: 0x5b8547, roughness: 0.9 })];
  for (const [dx, dy, dz, r] of [[0, 3.25, 0, 0.9], [-0.6, 2.95, 0.25, 0.65], [0.62, 3.0, -0.2, 0.68], [0.15, 3.75, 0.15, 0.62], [-0.2, 3.1, -0.55, 0.58]]) {
    const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), leafMats[Math.floor(rng() * leafMats.length)]);
    leaf.position.set(26.4 + dx, FLOOR_Y + dy, 15.4 + dz); leaf.castShadow = true; scene.add(leaf);
  }
  // hanging rings / pendant lights above the atrium
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25 - i * 0.28, 0.035, 8, 30), IM.gold);
    ring.rotation.x = Math.PI / 2; ring.position.set(26.4, FLOOR_Y + 2.55, 15.4); scene.add(ring);
  }
  F.fCyl(26.4, 15.4, 0.012, 0.012, 0.7, M.blackMetal, 2.5, 6);

  // clothing racks
  F.addRack(17.2, 24.3, 4.4, PALETTES.clothes);
  F.addRack(17.2, 27.0, 4.4, PALETTES.clothes);
  F.addRack(17.2, 29.7, 4.4, PALETTES.clothes);
  F.addRack(29.1, 24.2, 3.8, PALETTES.clothes);
  // shoe / accessory gondola
  F.addShelf(30.6, 28.3, 2.8, 1.2, PALETTES.mall);
  // bench near the kiosks
  F.addBench(16.6, 18.9, 2.9, 0.7, M.fabricSand);
  // potted plants
  F.addPlantPot(13.05, 12.1, 0.3, 1.35);
  F.addPlantPot(33.0, 30.9, 0.34, 1.45);
  F.addPlantPot(13.05, 31.1, 0.27, 1.1);
  // directory pylon
  F.fBox(22.9, 12.2, 0.95, 0.16, 1.9, M.blackMetal, 0, true);
  F.fBox(22.9, 12.1, 0.82, 0.04, 1.3, IM.screen, 0.35, false);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.16, 0.045), new THREE.MeshStandardMaterial({ color: 0xff8a3d, roughness: 0.5 }));
  stripe.position.set(22.9, FLOOR_Y + 1.78, 12.1); scene.add(stripe);
}
