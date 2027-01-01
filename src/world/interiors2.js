import * as THREE from 'three';
import { FLOOR_Y } from './constants.js';
import { PALETTES } from './furniture.js';

export function buildRest(def, ctx, F) {
  if (def.id === 'J') pizza(def, ctx, F);
  else if (def.id === 'M') clinic(def, ctx, F);
  else if (def.id === 'N') bakery(def, ctx, F);
}

function zBoard(ctx, x, y, z, w, h, mat, facing = -1) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.055), mat);
  m.position.set(x, FLOOR_Y + y, z); ctx.scene.add(m); return m;
}

/* ============================== J · PIZZA ROMA ============================== */
function pizza(def, ctx, F) {
  const { M, IM, scene, rng, buckets } = ctx;
  F.addCounter(49.35, 17.65, 1.25, 7.6, { top: 'light', body: M.woodDark, topMat: M.counterTopLight });
  // wood-fired oven on the counter
  F.fBox(49.35, 20.55, 1.04, 1.5, 0.82, IM.threshold, 1.06, false);
  F.fBox(49.35, 20.55, 1.08, 1.56, 0.1, M.steelDark, 1.88, false);
  F.fBox(48.82, 20.55, 0.035, 0.64, 0.34, IM.ovenGlow, 1.3, false);
  F.fBox(48.8, 20.55, 0.045, 0.78, 0.08, M.steelDark, 1.66, false);
  F.fBox(48.8, 19.72, 0.045, 0.09, 0.7, M.steelDark, 1.12, false);
  F.fBox(48.8, 21.38, 0.045, 0.09, 0.7, M.steelDark, 1.12, false);
  // glass pizza display with whole pies
  F.fBox(49.33, 15.2, 0.88, 1.75, 0.07, M.steel, 1.06, false);
  F.fBox(49.33, 15.2, 0.84, 1.68, 0.5, IM.glassClear, 1.13, false);
  F.fBox(49.33, 15.2, 0.9, 1.76, 0.04, M.steel, 1.63, false);
  for (let i = 0; i < 3; i++) {
    F.fCyl(49.33, 14.55 + i * 0.52, 0.2, 0.2, 0.045, M.counterTopLight, 1.1, 18);
    F.fCyl(49.33, 14.55 + i * 0.52, 0.16, 0.16, 0.025, new THREE.MeshStandardMaterial({ color: ['#d9983f', '#c95535', '#e0b55f'][i], roughness: 0.8 }), 1.15, 16);
  }
  // cash register + bottles
  F.fBox(49.25, 22.7, 0.42, 0.38, 0.3, M.blackMetal, 1.06, false);
  F.fBox(49.25, 22.52, 0.34, 0.035, 0.22, IM.screen, 1.37, false).rotation.x = -0.25;
  // tables
  F.addTable(41.0, 14.6, M.woodWarm, 2);
  F.addTable(41.0, 19.6, M.woodWarm, 2);
  F.addTable(46.4, 23.2, M.woodWarm, 2);
  // plates on tables
  for (const [tx, tz] of [[41.0, 14.6], [41.0, 19.6], [46.4, 23.2]]) {
    F.fCyl(tx - 0.2, tz + 0.12, 0.16, 0.13, 0.025, M.white, 0.78, 16);
    F.fCyl(tx + 0.2, tz - 0.1, 0.16, 0.13, 0.025, M.white, 0.78, 16);
  }
  // sideboard along the south wall with bottles & glasses
  F.fBox(42.5, 25.38, 4.5, 0.5, 0.92, M.woodDark, 0, true);
  F.fBox(42.5, 25.38, 4.56, 0.54, 0.06, M.counterTop, 0.92, false);
  for (let i = 0; i < 16; i++) {
    const col = ['#3c5c36', '#6c2a2a', '#c69a4b', '#2e2a25', '#7a5a3c'][Math.floor(rng() * 5)];
    buckets.product.push({ x: 40.5 + (i % 8) * 0.55 + rng() * 0.08, y: FLOOR_Y + 1.15, z: 25.34 + (i % 2) * 0.12, sx: 0.075, sy: 0.3 + rng() * 0.1, sz: 0.075, color: col });
  }
  zBoard(ctx, 42.5, 2.1, 25.62, 2.7, 1.05, IM.menuBoard, -1);
  const lineMat = IM.menuLine;
  for (let i = 0; i < 4; i++) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(1.2 + rng() * 0.7, 0.035, 0.02), lineMat);
    l.position.set(42.5 + (rng() - 0.5) * 0.3, FLOOR_Y + 2.42 - i * 0.2, 25.585); scene.add(l);
  }
  // Italian tricolor strip + pendant lights
  for (let i = 0; i < 3; i++) {
    const col = ['#4c8a55', '#f1ede2', '#b33b32'][i];
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.06), new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 }));
    s.position.set(43.34 + i * 0.75 - 0.75, FLOOR_Y + 2.74, 25.6); scene.add(s);
  }
  for (let i = 0; i < 3; i++) {
    const x = 40.2 + i * 2.7, z = 16.8;
    F.fCyl(x, z, 0.012, 0.012, 0.9, M.blackMetal, 2.3, 6);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.28, 14, 1, true), M.steelDark);
    shade.position.set(x, FLOOR_Y + 2.3, z); scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), ctx.M.interiorPanelWarm);
    bulb.position.set(x, FLOOR_Y + 2.21, z); scene.add(bulb);
  }
  F.addPlantPot(49.85, 12.0, 0.29, 1.2);
}

/* ============================== M · CITY CLINIC ============================== */
function clinic(def, ctx, F) {
  const { M, IM, scene, buckets, rng } = ctx;
  // reception
  F.addCounter(-21.8, 12.7, 4.6, 1.15, { top: 'light', body: M.white, topMat: M.counterTopLight });
  for (const mx of [-22.8, -20.9]) {
    F.fBox(mx, 12.7, 0.42, 0.34, 0.28, M.blackMetal, 1.06, false);
    F.fBox(mx, 12.48, 0.35, 0.03, 0.24, IM.screen, 1.35, false).rotation.x = -0.2;
  }
  F.fBox(-21.0, 12.76, 0.34, 0.24, 0.12, M.white, 1.06, false);
  const crossMat = new THREE.MeshStandardMaterial({ color: 0xd63b3b, roughness: 0.55 });
  F.fBox(-18.6, 12.25, 0.46, 0.05, 0.14, crossMat, 1.55, false);
  F.fBox(-18.6, 12.25, 0.14, 0.05, 0.46, crossMat, 1.39, false);
  // waiting area
  F.addBench(-21.0, 16.3, 4.2, 0.72, M.fabricBlue);
  F.addBench(-17.2, 18.6, 2.2, 0.68, M.fabricBlue);
  // small side table with magazines
  F.fBox(-16.6, 17.4, 0.9, 0.55, 0.42, M.woodWarm, 0, true);
  // beds + privacy partitions
  F.addBed(-32.7, 18.0);
  F.addBed(-32.7, 25.8);
  F.addBed(-17.8, 29.4);
  F.fBox(-30.95, 18.0, 0.09, 3.25, 2.05, M.white, 0.02, true);
  F.fBox(-30.95, 25.8, 0.09, 3.25, 2.05, M.white, 0.02, true);
  F.fBox(-19.55, 29.4, 0.09, 3.25, 2.05, M.white, 0.02, true);
  // teal privacy stripes
  const teal = new THREE.MeshStandardMaterial({ color: 0x5c9c9c, roughness: 0.85 });
  F.fBox(-30.9, 18.0, 0.02, 3.2, 0.22, teal, 1.35, false);
  F.fBox(-30.9, 25.8, 0.02, 3.2, 0.22, teal, 1.35, false);
  F.fBox(-19.5, 29.4, 0.02, 3.2, 0.22, teal, 1.35, false);
  // IV stands
  for (const [x, z] of [[-33.55, 19.6], [-33.55, 27.3], [-16.6, 30.7]]) {
    F.fCyl(x, z, 0.025, 0.025, 1.8, M.steel, 0, 8);
    F.fCyl(x, z, 0.2, 0.2, 0.04, M.steelDark, 0, 10);
    F.fBox(x + 0.12, z, 0.16, 0.07, 0.22, IM.glassClear, 1.42, false);
  }
  // medicine cabinets along the back wall
  F.fBox(-31.4, 32.3, 5.2, 0.52, 2.1, M.white, 0, true);
  for (let i = 0; i < 3; i++) {
    F.fBox(-32.95 + i * 1.55, 32.02, 1.34, 0.04, 1.6, IM.glassClear, 0.32, false);
    F.fBox(-32.28 + i * 1.55, 31.98, 0.04, 0.06, 0.55, M.steel, 0.85, false);
  }
  for (let i = 0; i < 24; i++) {
    buckets.product.push({
      x: -33.6 + (i % 12) * 0.4, y: FLOOR_Y + 0.95 + Math.floor(i / 12) * 0.5,
      z: 32.0, sx: 0.22, sy: 0.3, sz: 0.16, color: ['#e8e4dc', '#6ea5bd', '#d7a4a0', '#7fb59f', '#e3cf9d'][i % 5]
    });
  }
  // water cooler by the waiting area
  F.fBox(-25.2, 15.6, 0.46, 0.46, 1.15, M.white, 0, true);
  F.fCyl(-25.2, 15.6, 0.18, 0.2, 0.42, IM.water, 1.14, 14);
  // waiting-room plant & signage
  F.addPlantPot(-13.15, 12.05, 0.31, 1.35);
  F.addPlantPot(-25.25, 31.9, 0.28, 1.15);
  zBoard(ctx, -27.0, 2.35, 10.92, 2.8, 0.8, IM.menuBoard, 1);
  const cross = (cx, cy) => {
    F.fBox(cx, 11.0, 0.46, 0.05, 0.15, crossMat, cy, false);
    F.fBox(cx, 11.0, 0.15, 0.05, 0.46, crossMat, cy - 0.155, false);
  };
  cross(-27.9, 2.36); cross(-26.1, 2.36);
  // ceiling strip lights (extra glow panels for a clinical look)
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 2.2), ctx.M.interiorPanel);
    p.position.set(-29.5 + i * 5.8, FLOOR_Y + 3.13, 23.0); ctx.scene.add(p);
  }
}

/* ============================== N · ХЛІБ & ВИНО ============================== */
function bakery(def, ctx, F) {
  const { M, IM, scene, rng, buckets } = ctx;
  // counter along the west side with a glass pastry case
  F.addCounter(-49.3, 18.4, 1.25, 8.2, { top: 'dark', body: M.cream, topMat: M.counterTop });
  F.fBox(-49.3, 15.5, 0.05, 1.9, 0.09, M.woodDark, 0.88, false);
  F.fBox(-49.25, 17.6, 0.9, 3.3, 0.06, M.steel, 1.06, false);
  F.fBox(-49.25, 17.6, 0.84, 3.2, 0.48, IM.glassClear, 1.12, false);
  F.fBox(-49.25, 17.6, 0.9, 3.26, 0.035, M.steel, 1.6, false);
  // loaves and pastries
  const breadCols = ['#c58c4c', '#a96b35', '#e0b16d', '#8b552a', '#d49a52'];
  for (let i = 0; i < 8; i++) {
    buckets.product.push({
      x: -49.55 + (i % 2) * 0.28, y: FLOOR_Y + 1.18 + Math.floor(i / 4) * 0.15,
      z: 16.25 + (i % 4) * 0.8 + (i % 2) * 0.15, sx: 0.27, sy: 0.14, sz: 0.38,
      color: breadCols[Math.floor(rng() * breadCols.length)]
    });
  }
  // old-fashioned till
  F.fBox(-49.25, 22.05, 0.42, 0.4, 0.3, M.blackMetal, 1.06, false);
  // back wall shelves behind the counter?
  F.addShelf(-44.0, 23.9, 5.0, 0.85, PALETTES.bakery);
  // tables by the front window
  F.addTable(-42.7, 17.7, M.woodWarm, 2);
  F.addTable(-42.8, 21.4, M.woodWarm, 2);
  for (const [tx, tz] of [[-42.7, 17.7], [-42.8, 21.4]]) {
    F.fCyl(tx - 0.15, tz + 0.08, 0.15, 0.12, 0.025, M.white, 0.78, 16);
    F.fCyl(tx + 0.16, tz - 0.07, 0.09, 0.07, 0.1, M.cream, 0.78, 12);
  }
  // pendant lamps with warm shades
  for (const [x, z] of [[-42.7, 17.7], [-42.8, 21.4], [-46.7, 14.8]]) {
    F.fCyl(x, z, 0.01, 0.01, 0.95, M.blackMetal, 2.25, 6);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.3, 16, 1, true), M.woodDark);
    shade.position.set(x, FLOOR_Y + 2.25, z); scene.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), ctx.M.interiorPanelWarm);
    bulb.position.set(x, FLOOR_Y + 2.16, z); scene.add(bulb);
  }
  // chalkboard on south wall
  zBoard(ctx, -45.2, 2.05, 24.56, 2.9, 1.1, IM.menuBoard, -1);
  for (let i = 0; i < 4; i++) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(1.2 + rng() * 0.9, 0.04, 0.02), IM.menuLine);
    l.position.set(-45.2 + (rng() - 0.5) * 0.3, FLOOR_Y + 2.36 - i * 0.2, 24.52); scene.add(l);
  }
  // baskets with baguettes on the counter
  for (let i = 0; i < 3; i++) {
    F.fCyl(-48.85, 13.9 + i * 0.4, 0.18, 0.15, 0.2, M.woodDark, 1.06, 14);
    F.fCyl(-48.85, 13.9 + i * 0.4, 0.03, 0.06, 0.55, new THREE.MeshStandardMaterial({ color: '#cf9650', roughness: 0.8 }), 1.15, 8).rotation.z = 0.35;
  }
  F.addPlantPot(-39.75, 11.7, 0.28, 1.15);
  // cozy rug
  const rug = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.015, 3.6), new THREE.MeshStandardMaterial({ color: 0x6e3a2b, roughness: 0.95 }));
  rug.position.set(-45.8, FLOOR_Y + 0.018, 18.2); rug.rotation.y = Math.PI / 4; scene.add(rug);
}
