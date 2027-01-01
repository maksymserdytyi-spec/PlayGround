import * as THREE from 'three';
import {
  BOUND, ROAD_HALF, SIDEWALK_Y, PARKED_CARS, TREES, STREET_LAMPS, PLANTERS, BENCHES
} from './constants.js';
import { gridBoxGeometry, groundGeometry, addInstances } from './geom.js';

const _dummy = new THREE.Object3D();

/**
 * Builds the streets, pavements, road markings, street furniture and far skyline.
 * Ground level is y = 0, pavements are raised to SIDEWALK_Y.
 */
export function buildCity(ctx) {
  const { scene, T, M, obstacles, rng, buckets } = ctx;
  const SW = SIDEWALK_Y;
  const TH = 0.32;
  const EXT = 70;

  /* ------------------------------------------------------------------ */
  /*  Ground                                                             */
  /* ------------------------------------------------------------------ */
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(190, 190), new THREE.MeshStandardMaterial({
    map: T.asphalt.map, bumpMap: T.asphalt.bump, bumpScale: 0.45, roughness: 0.94, color: 0x8f8f8f
  }));
  ground.geometry.rotateX(-Math.PI / 2);
  {
    const uv = ground.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (190 / 3.2), uv.getY(i) * (190 / 3.2));
  }
  ground.position.y = 0.0;
  ground.receiveShadow = true;
  scene.add(ground);

  // Darker asphalt overlay for the two carriageways so the eye reads "road".
  const roadMat = new THREE.MeshStandardMaterial({
    map: T.asphalt.map, bumpMap: T.asphalt.bump, bumpScale: 0.6, roughness: 0.9, color: 0xcfcfcf
  });
  const ewRoad = new THREE.Mesh(groundGeometry(EXT * 2, ROAD_HALF * 2, 3.1), roadMat);
  ewRoad.position.set(0, 0.004, 0); ewRoad.receiveShadow = true; scene.add(ewRoad);
  const nsRoad = new THREE.Mesh(groundGeometry(ROAD_HALF * 2, EXT * 2, 3.1), roadMat);
  nsRoad.position.set(0, 0.006, 0); nsRoad.receiveShadow = true; scene.add(nsRoad);

  /* ------------------------------------------------------------------ */
  /*  Pavements (raised) + curbs                                         */
  /* ------------------------------------------------------------------ */
  const paveMat = M.paving;
  const addSidewalk = (x0, x1, z0, z1) => {
    const w = x1 - x0, d = z1 - z0;
    const m = new THREE.Mesh(gridBoxGeometry(w, TH, d, 2.2), paveMat);
    m.position.set((x0 + x1) / 2, SW - TH / 2, (z0 + z1) / 2);
    m.receiveShadow = true; m.castShadow = false; scene.add(m);
  };
  const GAP = ROAD_HALF + 0.0;
  // East-west bands (north & south of the main road), split around the cross street.
  for (const sx of [-1, 1]) {
    addSidewalk(sx * GAP, sx * EXT, -11.2, -GAP);
    addSidewalk(sx * GAP, sx * EXT, GAP, 11.2);
  }
  // North-south bands (west & east of the cross street), split around the main road.
  for (const sz of [-1, 1]) {
    addSidewalk(-12.2, -GAP, sz * 11.2, sz * EXT);
    addSidewalk(GAP, 12.2, sz * 11.2, sz * EXT);
  }
  // Outer aprons behind buildings join the pavement look.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addSidewalk(sx * 12.2, sx * EXT, sz * 11.2, sz * EXT);
  }

  // Curbs: slim pale stone lips along every road edge.
  const curbMat = M.curb;
  const addCurb = (x0, x1, z0, z1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, TH + 0.02, z1 - z0), curbMat);
    m.position.set((x0 + x1) / 2, SW - TH / 2 + 0.01, (z0 + z1) / 2);
    m.receiveShadow = true; scene.add(m);
  };
  const CW = 0.16;
  for (const sz of [-1, 1]) {
    addCurb(-EXT, -GAP - 0.02, sz > 0 ? GAP : -GAP - CW, sz > 0 ? GAP + CW : -GAP);
    addCurb(GAP + 0.02, EXT, sz > 0 ? GAP : -GAP - CW, sz > 0 ? GAP + CW : -GAP);
  }
  for (const sx of [-1, 1]) {
    addCurb(sx > 0 ? GAP : -GAP - CW, sx > 0 ? GAP + CW : -GAP, -EXT, -11.2);
    addCurb(sx > 0 ? GAP : -GAP - CW, sx > 0 ? GAP + CW : -GAP, 11.2, EXT);
  }

  /* ------------------------------------------------------------------ */
  /*  Road markings (instanced)                                          */
  /* ------------------------------------------------------------------ */
  const marks = [];      // white paint
  const marksY = [];     // amber centre line
  const mk = (arr, x, z, sx, sz) => arr.push({ x, y: 0.014, z, sx, sy: 0.012, sz });
  // Dashed lane dividers
  for (let x = -66; x <= 66; x += 7.5) {
    if (Math.abs(x) < 13) continue;
    mk(marks, x, -2.75, 3.2, 0.13);
    mk(marks, x, 2.75, 3.2, 0.13);
  }
  for (let z = -66; z <= 66; z += 7.5) {
    if (Math.abs(z) < 13) continue;
    mk(marks, -2.75, z, 0.13, 3.2);
    mk(marks, 2.75, z, 0.13, 3.2);
  }
  // Double amber centre lines (broken at the junction)
  for (const off of [-0.13, 0.13]) {
    for (let x = -66; x < 66; x += 6) {
      const len = 6;
      if (x + len > -11.5 && x < 11.5) continue;
      mk(marksY, x + len / 2, off, len, 0.1);
    }
    for (let z = -66; z < 66; z += 6) {
      const len = 6;
      if (z + len > -11.5 && z < 11.5) continue;
      mk(marksY, off, z + len / 2, 0.1, len);
    }
  }
  // Zebra crossings on all four approaches to the junction
  for (let i = 0; i < 10; i++) {
    const p = -4.6 + i * 1.02;
    mk(marks, -7.0, p, 1.85, 0.48);   // across the EW road, west side
    mk(marks, 7.0, p, 1.85, 0.48);    // east side
    mk(marks, p, -7.0, 0.48, 1.85);   // across the NS road, north side
    mk(marks, p, 7.0, 0.48, 1.85);    // south side
  }
  // Stop lines
  mk(marks, -9.6, 2.75, 0.42, 5.0);
  mk(marks, 9.6, -2.75, 0.42, 5.0);
  mk(marks, 2.75, 9.6, 5.0, 0.42);
  mk(marks, -2.75, -9.6, 5.0, 0.42);
  // Parking bay ticks along the kerb
  for (let x = -62; x <= 62; x += 6.4) {
    if (Math.abs(x) < 14) continue;
    mk(marks, x, -5.15, 0.12, 0.5);
    mk(marks, x, 5.15, 0.12, 0.5);
  }
  for (let z = -62; z <= 62; z += 6.4) {
    if (Math.abs(z) < 14) continue;
    mk(marks, -5.15, z, 0.5, 0.12);
    mk(marks, 5.15, z, 0.5, 0.12);
  }

  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const paintWhite = new THREE.MeshStandardMaterial({ color: 0xcfcabd, roughness: 0.82 });
  const paintAmber = new THREE.MeshStandardMaterial({ color: 0xc08a2c, roughness: 0.82 });
  addInstances(scene, unitBox, marks, paintWhite, { cast: false, receive: true });
  addInstances(scene, unitBox, marksY, paintAmber, { cast: false, receive: true });

  // Manhole covers
  const manholeMat = new THREE.MeshStandardMaterial({ color: 0x2f3033, roughness: 0.55, metalness: 0.7 });
  const manholeGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.016, 20);
  for (const [x, z] of [[2.1, -3.2], [-2.6, 4.0], [12.5, 2.9], [-17.5, -2.7], [-3.6, -24], [3.4, 29], [31, -3.5], [-38, 3.1], [3.2, -44], [-3.0, 47]]) {
    const m = new THREE.Mesh(manholeGeo, manholeMat);
    m.position.set(x, 0.014, z); m.receiveShadow = true; scene.add(m);
  }

  /* ------------------------------------------------------------------ */
  /*  Street lamps                                                       */
  /* ------------------------------------------------------------------ */
  const poleMat = M.trimDark;
  const glowMat = new THREE.SpriteMaterial({
    map: T.glow, color: 0xffc98a, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  for (const [x, z, dx, dz] of STREET_LAMPS) {
    const g = new THREE.Group();
    g.position.set(x, SW, z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 0.5, 10), poleMat);
    base.position.y = 0.25; base.castShadow = true; g.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.13, 7.4, 10), poleMat);
    pole.position.y = 3.7; pole.castShadow = true; g.add(pole);
    // curved arm: a few short segments
    const armLen = 2.25;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, armLen, 8), poleMat);
    arm.position.set(dx * armLen / 2, 7.5 + 0.14, dz * armLen / 2);
    arm.rotation.z = dx !== 0 ? Math.PI / 2 : 0;
    arm.rotation.x = dz !== 0 ? Math.PI / 2 : 0;
    arm.position.y = 7.58; arm.castShadow = true; g.add(arm);
    const head = new THREE.Mesh(new THREE.BoxGeometry(dx !== 0 ? 0.72 : 0.34, 0.14, dz !== 0 ? 0.72 : 0.34), poleMat);
    head.position.set(dx * (armLen + 0.1), 7.55, dz * (armLen + 0.1)); g.add(head);
    const lens = new THREE.Mesh(new THREE.BoxGeometry(dx !== 0 ? 0.56 : 0.24, 0.045, dz !== 0 ? 0.56 : 0.24), M.lampGlow);
    lens.position.set(dx * (armLen + 0.1), 7.47, dz * (armLen + 0.1)); g.add(lens);
    const glow = new THREE.Sprite(glowMat);
    glow.position.set(dx * (armLen + 0.1), 7.4, dz * (armLen + 0.1));
    glow.scale.set(3.6, 3.6, 1); g.add(glow);
    scene.add(g);
    obstacles.push({ minX: x - 0.26, maxX: x + 0.26, minZ: z - 0.26, maxZ: z + 0.26, tag: 'prop' });
  }

  /* ------------------------------------------------------------------ */
  /*  Trees                                                              */
  /* ------------------------------------------------------------------ */
  const leafA = M.plant, leafB = M.plantDark;
  const leafC = new THREE.MeshStandardMaterial({ color: 0x5c7b3d, roughness: 0.92 });
  const leafD = new THREE.MeshStandardMaterial({ color: 0x7c8340, roughness: 0.92 });
  const leafMats = [leafA, leafB, leafC, leafD];
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: 0.98 });
  const foliageGeo = new THREE.IcosahedronGeometry(1, 1);
  const trunkGeo = new THREE.CylinderGeometry(0.15, 0.24, 1, 8);
  for (const [x, z, s] of TREES) {
    const g = new THREE.Group();
    g.position.set(x, SW, z);
    // tree pit
    const pit = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.035, 1.15), soilMat);
    pit.position.y = 0.018; pit.receiveShadow = true; g.add(pit);
    const trunk = new THREE.Mesh(trunkGeo, M.trunk);
    trunk.scale.set(s, 2.9 * s, s); trunk.position.y = 1.45 * s; trunk.castShadow = true; g.add(trunk);
    const blobs = [
      [0.0, 3.9, 0.0, 1.6, 0],
      [0.8, 3.25, 0.35, 1.12, 1],
      [-0.75, 3.4, -0.35, 1.18, 2],
      [0.1, 4.75, -0.1, 1.02, 3],
      [-0.25, 3.1, 0.72, 0.95, 0]
    ];
    for (const [ox, oy, oz, r, mi] of blobs) {
      const leaf = new THREE.Mesh(foliageGeo, leafMats[mi % leafMats.length]);
      leaf.position.set(ox * s, oy * s, oz * s);
      leaf.scale.set(r * s, r * s * (0.82 + rng() * 0.22), r * s);
      leaf.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      leaf.castShadow = true; leaf.receiveShadow = true; g.add(leaf);
    }
    scene.add(g);
    obstacles.push({ minX: x - 0.32, maxX: x + 0.32, minZ: z - 0.32, maxZ: z + 0.32, tag: 'prop' });
  }

  /* ------------------------------------------------------------------ */
  /*  Parked cars                                                        */
  /* ------------------------------------------------------------------ */
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x111b22, roughness: 0.08, metalness: 0.85, envMapIntensity: 1.5 });
  const tyreMat = new THREE.MeshStandardMaterial({ color: 0x121315, roughness: 0.92 });
  const rimMat = M.steel;
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff3a26 });
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xe6e2d6, roughness: 0.6 });
  const tyreGeo = new THREE.CylinderGeometry(0.335, 0.335, 0.24, 14);
  tyreGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.25, 10);
  rimGeo.rotateZ(Math.PI / 2);
  const wheelPositions = [[-0.86, 0.335, -1.38], [0.86, 0.335, -1.38], [-0.86, 0.335, 1.38], [0.86, 0.335, 1.38]];

  for (const [x, z, alongZ, paint, type] of PARKED_CARS) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    if (!alongZ) g.rotation.y = Math.PI / 2;
    const paintMat = new THREE.MeshStandardMaterial({ color: paint, roughness: 0.34, metalness: 0.55, envMapIntensity: 1.15 });
    const suv = type === 'suv';
    const bodyH = suv ? 0.78 : 0.62, bodyY = suv ? 0.68 : 0.6;
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.86, bodyH, 4.32), paintMat);
    body.position.y = bodyY; body.castShadow = true; body.receiveShadow = true; g.add(body);
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 4.4), M.blackMetal);
    lower.position.y = 0.38; lower.castShadow = true; g.add(lower);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.68, suv ? 0.72 : 0.58, suv ? 2.7 : 2.15), paintMat);
    cabin.position.set(0, bodyY + bodyH / 2 + (suv ? 0.33 : 0.27), 0.18); cabin.castShadow = true; g.add(cabin);
    // glazing band
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.7, suv ? 0.44 : 0.38, suv ? 2.58 : 2.02), glassMat);
    glass.position.set(0, cabin.position.y + 0.03, 0.18); g.add(glass);
    // roof cap
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, suv ? 2.35 : 1.8), paintMat);
    roof.position.set(0, cabin.position.y + (suv ? 0.38 : 0.31), 0.2); g.add(roof);
    for (const [wx, wy, wz] of wheelPositions) {
      const t = new THREE.Mesh(tyreGeo, tyreMat); t.position.set(wx, wy, wz); g.add(t);
      const r = new THREE.Mesh(rimGeo, rimMat); r.position.set(wx, wy, wz); g.add(r);
    }
    for (const s of [-1, 1]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.05), tailMat);
      tail.position.set(s * 0.6, bodyY + 0.08, 2.17); g.add(tail);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.13, 0.05), new THREE.MeshStandardMaterial({ color: 0xe8e4d2, roughness: 0.2, metalness: 0.3 }));
      head.position.set(s * 0.6, bodyY + 0.08, -2.17); g.add(head);
    }
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.13, 0.03), plateMat);
    plate.position.set(0, 0.52, 2.2); g.add(plate);
    if (type === 'taxi') {
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.22), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
      sign.position.set(0, cabin.position.y + 0.48, 0.2); g.add(sign);
    }
    scene.add(g);
    const hx = alongZ ? 1.0 : 2.28, hz = alongZ ? 2.28 : 1.0;
    obstacles.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, tag: 'prop' });
  }

  /* ------------------------------------------------------------------ */
  /*  Planters                                                           */
  /* ------------------------------------------------------------------ */
  const stoneMat = M.trim;
  for (const [x, z, w, d] of PLANTERS) {
    const g = new THREE.Group(); g.position.set(x, SW, z);
    const box = new THREE.Mesh(gridBoxGeometry(w, 0.56, d, 1.6), stoneMat);
    box.position.y = 0.28; box.castShadow = true; box.receiveShadow = true; g.add(box);
    const soil = new THREE.Mesh(new THREE.BoxGeometry(w - 0.14, 0.06, d - 0.14), soilMat);
    soil.position.y = 0.56; g.add(soil);
    const n = Math.max(2, Math.round(w / 0.62));
    for (let i = 0; i < n; i++) {
      const bx = -w / 2 + 0.35 + (i / (n - 1)) * (w - 0.7);
      const bush = new THREE.Mesh(foliageGeo, leafMats[Math.floor(rng() * leafMats.length)]);
      bush.position.set(bx, 0.78 + rng() * 0.1, (rng() - 0.5) * (d * 0.25));
      const r = 0.34 + rng() * 0.16;
      bush.scale.set(r, r * 0.95, r);
      bush.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      bush.castShadow = true; g.add(bush);
      if (rng() < 0.5) {
        const flower = new THREE.Mesh(new THREE.SphereGeometry(0.07 + rng() * 0.04, 8, 6),
          new THREE.MeshStandardMaterial({ color: rng() < 0.5 ? 0xd8654a : 0xe0b24a, roughness: 0.8 }));
        flower.position.set(bx + (rng() - 0.5) * 0.3, 1.05 + rng() * 0.1, (rng() - 0.5) * 0.3);
        g.add(flower);
      }
    }
    scene.add(g);
    obstacles.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, tag: 'prop' });
  }

  /* ------------------------------------------------------------------ */
  /*  Benches                                                            */
  /* ------------------------------------------------------------------ */
  const woodMat = M.woodWarm;
  const legMat = M.steelDark;
  for (const [x, z, ry] of BENCHES) {
    const g = new THREE.Group(); g.position.set(x, SW, z); g.rotation.y = ry;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.09, 0.56), woodMat);
    seat.position.y = 0.46; seat.castShadow = true; seat.receiveShadow = true; g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.44, 0.08), woodMat);
    back.position.set(0, 0.76, 0.26); back.rotation.x = -0.14; back.castShadow = true; g.add(back);
    for (const s of [-0.82, 0.82]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.5), legMat);
      leg.position.set(s, 0.23, 0); leg.castShadow = true; g.add(leg);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.07), legMat);
      post.position.set(s, 0.68, 0.25); post.rotation.x = -0.14; g.add(post);
    }
    scene.add(g);
    const swapped = Math.abs(Math.sin(ry)) > 0.5;
    const hx = swapped ? 0.42 : 1.05, hz = swapped ? 1.05 : 0.42;
    obstacles.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, tag: 'prop' });
  }

  /* ------------------------------------------------------------------ */
  /*  Bollards protecting the four pavement corners                      */
  /* ------------------------------------------------------------------ */
  const bollardMat = M.steelDark;
  const bollardGeo = new THREE.CylinderGeometry(0.075, 0.09, 0.82, 10);
  for (const [bx, bz] of [[-9.4, -6.0], [-6.0, -9.4], [9.4, -6.0], [6.0, -9.4], [-9.4, 6.0], [-6.0, 9.4], [9.4, 6.0], [6.0, 9.4]]) {
    const b = new THREE.Mesh(bollardGeo, bollardMat);
    b.position.set(bx, SW + 0.41, bz); b.castShadow = true; scene.add(b);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), M.paintYellow);
    cap.position.set(bx, SW + 0.83, bz); scene.add(cap);
    obstacles.push({ minX: bx - 0.12, maxX: bx + 0.12, minZ: bz - 0.12, maxZ: bz + 0.12, tag: 'prop' });
  }

  /* ------------------------------------------------------------------ */
  /*  Distant skyline silhouette (no collision, fogged)                  */
  /* ------------------------------------------------------------------ */
  const farMat = new THREE.MeshStandardMaterial({ color: 0x4a4f58, roughness: 0.95 });
  const farMat2 = new THREE.MeshStandardMaterial({ color: 0x5a5a5f, roughness: 0.95 });
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + rng() * 0.06;
    const rad = 82 + rng() * 34;
    const w = 9 + rng() * 14, h = 10 + rng() * 34, d = 9 + rng() * 12;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rng() < 0.5 ? farMat : farMat2);
    m.position.set(Math.cos(a) * rad, h / 2, Math.sin(a) * rad);
    m.rotation.y = rng() * 0.5;
    scene.add(m);
  }
}
