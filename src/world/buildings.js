import * as THREE from 'three';
import {
  WALL_BASE, FLOOR_Y, DOOR_W, DOOR_H, INTERIOR_H, WALL_T
} from './constants.js';
import { WALL_TILE } from './materials.js';
import { gridBoxGeometry, groundGeometry } from './geom.js';
import { makeSignTexture } from '../textures.js';
import { buildInteriors } from './interiors.js';

const SIDES = ['N', 'S', 'E', 'W'];

function sideInfo(def, side) {
  if (side === 'N') return { len: def.x1 - def.x0, a0: def.x0, a1: def.x1, mid: (def.x0 + def.x1) / 2, out: -1, horiz: true, planeRy: Math.PI };
  if (side === 'S') return { len: def.x1 - def.x0, a0: def.x0, a1: def.x1, mid: (def.x0 + def.x1) / 2, out: 1, horiz: true, planeRy: 0 };
  if (side === 'W') return { len: def.z1 - def.z0, a0: def.z0, a1: def.z1, mid: (def.z0 + def.z1) / 2, out: -1, horiz: false, planeRy: -Math.PI / 2 };
  return { len: def.z1 - def.z0, a0: def.z0, a1: def.z1, mid: (def.z0 + def.z1) / 2, out: 1, horiz: false, planeRy: Math.PI / 2 };
}

/** Position on the outer face of a building side, pushed `off` metres outward. */
function placeOnSide(def, side, along, y, off = 0) {
  if (side === 'N') return { x: along, y, z: def.z0 - off };
  if (side === 'S') return { x: along, y, z: def.z1 + off };
  if (side === 'W') return { x: def.x0 - off, y, z: along };
  return { x: def.x1 + off, y, z: along };
}

const boxRy = (side) => (side === 'E' || side === 'W') ? Math.PI / 2 : 0;

export function buildBuildings(ctx) {
  for (const def of ctx.buildings) {
    const wallMat = ctx.M.wall[def.wall];
    const tile = WALL_TILE[def.wall] || 2.4;
    if (def.enterable) buildShell(def, ctx, wallMat, tile);
    else buildSolidBody(def, ctx, wallMat, tile);
    buildFacade(def, ctx);
    buildRoof(def, ctx, wallMat);
    if (def.enterable) buildInteriors(def, ctx);
  }
}

/* ------------------------------------------------------------------ */
/*  Shell for enterable buildings (real door openings + interior box)  */
/* ------------------------------------------------------------------ */
function buildShell(def, ctx, wallMat, tile) {
  const { scene, IM, obstacles, losBlockers } = ctx;
  const top = WALL_BASE + def.h;
  const linTile = 2.2;

  function addBox(xa, xb, za, zb, ya, yb, mat, t, { cast = true, receive = true, collide = false, los = false, lining = false } = {}) {
    const w = xb - xa, h = yb - ya, d = zb - za;
    if (w <= 0.001 || h <= 0.001 || d <= 0.001) return;
    const mesh = new THREE.Mesh(gridBoxGeometry(w, h, d, t), mat);
    mesh.position.set((xa + xb) / 2, (ya + yb) / 2, (za + zb) / 2);
    mesh.castShadow = cast; mesh.receiveShadow = receive;
    scene.add(mesh);
    if (collide) obstacles.push({ minX: xa, maxX: xb, minZ: za, maxZ: zb, tag: 'wall' });
    if (los) losBlockers.push({ minX: xa, maxX: xb, minZ: za, maxZ: zb });
    if (lining) { /* bookkeeping not needed */ }
  }

  const iTop = WALL_BASE + INTERIOR_H;
  for (const side of SIDES) {
    const info = sideInfo(def, side);
    const door = def.doors.find(d => d.side === side);
    const segs = door
      ? [[info.a0, door.pos - DOOR_W / 2], [door.pos + DOOR_W / 2, info.a1]]
      : [[info.a0, info.a1]];

    const wallFixed = () => {
      if (side === 'N') return [def.z0, def.z0 + WALL_T];
      if (side === 'S') return [def.z1 - WALL_T, def.z1];
      if (side === 'W') return [def.x0, def.x0 + WALL_T];
      return [def.x1 - WALL_T, def.x1];
    };

    // Full-height wall segments left/right of the door (or the entire wall).
    for (const [a, b] of segs) {
      if (b - a < 0.03) continue;
      if (info.horiz) {
        const [za, zb] = wallFixed();
        addBox(a, b, za, zb, WALL_BASE, top, wallMat, tile, { collide: true, los: true });
      } else {
        const [xa, xb] = wallFixed();
        addBox(xa, xb, a, b, WALL_BASE, top, wallMat, tile, { collide: true, los: true });
      }
    }
    // Lintel above the door (visual only, not an obstacle).
    if (door) {
      const a = door.pos - DOOR_W / 2, b = door.pos + DOOR_W / 2;
      const ya = WALL_BASE + DOOR_H;
      if (info.horiz) {
        const [za, zb] = wallFixed();
        addBox(a, b, za, zb, ya, top, wallMat, tile);
      } else {
        const [xa, xb] = wallFixed();
        addBox(xa, xb, a, b, ya, top, wallMat, tile);
      }
    }

    // Interior plaster lining, just inside the wall.
    const liningFace = () => {
      if (side === 'N') return { horiz: true, fixed: def.z0 + WALL_T + 0.012 };
      if (side === 'S') return { horiz: true, fixed: def.z1 - WALL_T - 0.012 };
      if (side === 'W') return { horiz: false, fixed: def.x0 + WALL_T + 0.012 };
      return { horiz: false, fixed: def.x1 - WALL_T - 0.012 };
    };
    const lf = liningFace();
    const addLining = (a, b, ya, yb) => {
      if (b - a < 0.02 || yb - ya < 0.02) return;
      if (lf.horiz) addBox(a, b, lf.fixed - 0.012, lf.fixed + 0.012, ya, yb, IM.plaster, linTile, { cast: false, lining: true });
      else addBox(lf.fixed - 0.012, lf.fixed + 0.012, a, b, ya, yb, IM.plaster, linTile, { cast: false, lining: true });
    };
    for (const [a, b] of segs) addLining(a, b, FLOOR_Y, iTop);
    if (door) addLining(door.pos - DOOR_W / 2, door.pos + DOOR_W / 2, WALL_BASE + DOOR_H, iTop);

    // Floor thresholds at every door (dark stone strip under the opening).
    if (door) {
      const a = door.pos - DOOR_W / 2 - 0.05, b = door.pos + DOOR_W / 2 + 0.05;
      if (info.horiz) {
        const zc = side === 'N' ? def.z0 + WALL_T / 2 : def.z1 - WALL_T / 2;
        const th = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.06, WALL_T + 0.12), IM.threshold);
        th.position.set((a + b) / 2, FLOOR_Y - 0.02, zc); th.receiveShadow = true; scene.add(th);
      } else {
        const xc = side === 'W' ? def.x0 + WALL_T / 2 : def.x1 - WALL_T / 2;
        const th = new THREE.Mesh(new THREE.BoxGeometry(WALL_T + 0.12, 0.06, b - a), IM.threshold);
        th.position.set(xc, FLOOR_Y - 0.02, (a + b) / 2); th.receiveShadow = true; scene.add(th);
      }
    }
  }

  const ins = def.inside;
  const iw = ins.x1 - ins.x0, id = ins.z1 - ins.z0;
  const cx = (ins.x0 + ins.x1) / 2, cz = (ins.z0 + ins.z1) / 2;

  // Floor: dark structural slab + textured surface.
  const slab = new THREE.Mesh(new THREE.BoxGeometry(iw + 0.1, 0.07, id + 0.1), ctx.M.concreteDark);
  slab.position.set(cx, FLOOR_Y - 0.035, cz); slab.receiveShadow = true; scene.add(slab);
  const floorMats = ctx.M.floors;
  const floorTile = def.floor === 'wood' ? 2.0 : def.floor === 'marble' ? 1.8 : 1.55;
  const floor = new THREE.Mesh(groundGeometry(iw, id, floorTile), floorMats[def.floor] || floorMats.tileMarket);
  floor.position.set(cx, FLOOR_Y + 0.006, cz); floor.receiveShadow = true; scene.add(floor);

  // Ceiling slab (blocks sun) and light panels.
  const ceil = new THREE.Mesh(gridBoxGeometry(iw, 0.06, id, 2.4), IM.ceiling);
  ceil.position.set(cx, iTop + 0.03, cz); ceil.castShadow = true; ceil.receiveShadow = true; scene.add(ceil);
  const panelMat = (def.interior === 'cafe' || def.interior === 'pizza' || def.interior === 'bakery') ? ctx.M.interiorPanelWarm : ctx.M.interiorPanel;
  const longX = iw >= id;
  const px = Math.min(2.3, iw * 0.3), pz = Math.min(2.3, id * 0.3);
  const ox = Math.min(4.6, iw * 0.24), oz = Math.min(5.0, id * 0.25);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pw = longX ? px : 0.62, pd = longX ? 0.62 : pz;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.03, pd), panelMat);
    panel.position.set(cx + sx * ox, iTop - 0.018, cz + sz * oz);
    scene.add(panel);
  }

  // One warm interior point light, enabled only when the camera is nearby.
  const light = new THREE.PointLight(0xffd8ae, 34, 17, 1.85);
  light.position.set(cx, WALL_BASE + 2.65, cz);
  light.visible = false;
  scene.add(light);
  ctx.interiorLights.push({ light, def, x: cx, z: cz });
}

/* ------------------------------------------------------------------ */
/*  Solid decorative blocks                                            */
/* ------------------------------------------------------------------ */
function buildSolidBody(def, ctx, wallMat, tile) {
  const { scene, obstacles, losBlockers } = ctx;
  const top = WALL_BASE + def.h;
  const w = def.x1 - def.x0, d = def.z1 - def.z0;
  const cx = (def.x0 + def.x1) / 2, cz = (def.z0 + def.z1) / 2;
  const mesh = new THREE.Mesh(gridBoxGeometry(w, def.h, d, tile), wallMat);
  mesh.position.set(cx, WALL_BASE + def.h / 2, cz);
  mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
  const box = { minX: def.x0, maxX: def.x1, minZ: def.z0, maxZ: def.z1 };
  obstacles.push({ ...box, tag: 'wall' });
  losBlockers.push({ ...box });

  if (def.columns) {
    // Classical pilasters and an entablature for the opera house (north facade).
    const zFace = def.z0;
    const pil = [def.x0 + 0.7, cx - 6.1, cx + 6.1, def.x1 - 0.7];
    for (const px of pil) {
      const p = new THREE.Mesh(gridBoxGeometry(0.62, def.h - 0.6, 0.5, tile), ctx.M.wall.stone);
      p.position.set(px, WALL_BASE + (def.h - 0.6) / 2, zFace - 0.25);
      p.castShadow = true; p.receiveShadow = true; scene.add(p);
      obstacles.push({ minX: px - 0.31, maxX: px + 0.31, minZ: zFace - 0.52, maxZ: zFace + 0.0, tag: 'prop' });
    }
    const ent = new THREE.Mesh(gridBoxGeometry(w + 0.6, 0.72, 1.0, 2.4), ctx.M.wall.stone);
    ent.position.set(cx, WALL_BASE + 5.65, zFace - 0.28);
    ent.castShadow = true; ent.receiveShadow = true; scene.add(ent);
    const ent2 = new THREE.Mesh(gridBoxGeometry(w + 1.1, 0.26, 1.35, 2.4), ctx.M.trim);
    ent2.position.set(cx, WALL_BASE + 6.15, zFace - 0.4); ent2.castShadow = true; scene.add(ent2);
  }
}

/* ------------------------------------------------------------------ */
/*  Facade: storefront glass, door frames, signs, upper windows        */
/* ------------------------------------------------------------------ */
function buildFacade(def, ctx) {
  const { buckets, rng, scene, M } = ctx;
  const frameMat = M.frame;
  const Y = (v) => WALL_BASE + v;

  // Generate one sign material per building (shared across its sign sides).
  const signTex = makeSignTexture({ ...def.sign, width: 1024, height: 160 });
  const lightBg = /^#(e|f)/i.test(def.sign.bg);
  const signMat = new THREE.MeshStandardMaterial({
    map: signTex, roughness: 0.42, metalness: 0.1,
    emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: lightBg ? 0.22 : 0.5
  });
  ctx.signMaterials.push(signMat);

  const accentMat = new THREE.MeshStandardMaterial({ color: def.sign.accent, roughness: 0.55, metalness: 0.15 });
  ctx.accentMats.push(accentMat);

  for (const side of SIDES) {
    const info = sideInfo(def, side);
    const door = def.doors.find(d => d.side === side);
    const ryBox = boxRy(side);

    /* ---------- storefront glazing ---------- */
    let runs;
    if (door) {
      runs = [[info.a0 + 0.52, door.pos - DOOR_W / 2 - 0.42], [door.pos + DOOR_W / 2 + 0.42, info.a1 - 0.52]];
    } else runs = [[info.a0 + 0.52, info.a1 - 0.52]];
    const glassH = 2.02, glassY = Y(1.66), frameH = glassH + 0.16;
    for (const [ra, rb] of runs) {
      const len = rb - ra;
      if (len < 1.35) continue;
      const bays = Math.max(1, Math.round(len / 2.7));
      const bayW = len / bays;
      for (let b = 0; b < bays; b++) {
        const a = ra + b * bayW, c = a + bayW / 2;
        const gw = bayW - 0.14;
        // glass
        const gp = placeOnSide(def, side, c, glassY, 0.035);
        if (def.enterable) {
          buckets.entGlass.push({ x: gp.x, y: gp.y, z: gp.z, sx: gw, sy: glassH, sz: 0.035, ry: ryBox, color: b % 2 ? '#bfe0ea' : '#d7edf3' });
        } else {
          const lit = rng() < 0.2;
          const col = lit ? (rng() < 0.5 ? '#e8b36e' : '#f3cf96') : (rng() < 0.5 ? '#162631' : '#223b4a');
          buckets.solidGlass.push({ x: gp.x, y: gp.y, z: gp.z, sx: gw, sy: glassH, sz: 0.04, ry: ryBox, color: col });
        }
        // aluminium frame: top, bottom, left, right
        const fOff = 0.075;
        for (const [ya, sy] of [[Y(2.72), 0.075], [Y(0.61), 0.075]]) {
          const p = placeOnSide(def, side, c, ya, fOff);
          buckets.frame.push({ x: p.x, y: p.y, z: p.z, sx: bayW - 0.03, sy, sz: 0.1, ry: ryBox });
        }
        for (const ea of [a + 0.045, a + bayW - 0.045]) {
          const p = placeOnSide(def, side, ea, glassY, fOff);
          buckets.frame.push({ x: p.x, y: p.y, z: p.z, sx: 0.09, sy: frameH, sz: 0.1, ry: ryBox });
        }
      }
    }

    /* ---------- door frame + canopy ---------- */
    if (door) {
      const postOff = DOOR_W / 2 + 0.07;
      for (const s of [-1, 1]) {
        const p = placeOnSide(def, side, door.pos + s * postOff, Y(DOOR_H / 2), 0.06);
        buckets.frame.push({ x: p.x, y: p.y, z: p.z, sx: 0.18, sy: DOOR_H + 0.04, sz: 0.24, ry: ryBox });
      }
      const hp = placeOnSide(def, side, door.pos, Y(DOOR_H + 0.09), 0.06);
      buckets.frame.push({ x: hp.x, y: hp.y, z: hp.z, sx: DOOR_W + 0.5, sy: 0.2, sz: 0.26, ry: ryBox });

      // slim canopy slab
      const cp = placeOnSide(def, side, door.pos, Y(2.86), 0.62);
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.1, 1.22), M.trimDark);
      canopy.position.set(cp.x, cp.y, cp.z); canopy.rotation.y = side === 'E' || side === 'W' ? Math.PI / 2 : 0;
      canopy.castShadow = true; canopy.receiveShadow = true; scene.add(canopy);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.16, 0.06), accentMat);
      const lp = placeOnSide(def, side, door.pos, Y(2.83), 1.235);
      lip.position.set(lp.x, lp.y, lp.z); lip.rotation.y = side === 'E' || side === 'W' ? Math.PI / 2 : 0;
      scene.add(lip);
      // door mat outside
      const mp = placeOnSide(def, side, door.pos, Y(0.018), 0.85);
      const mat = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.03, 1.3), ctx.IM.doorMat);
      mat.position.set(mp.x, mp.y, mp.z); mat.rotation.y = side === 'E' || side === 'W' ? Math.PI / 2 : 0;
      mat.receiveShadow = true; scene.add(mat);
    }

    /* ---------- upper-floor windows ---------- */
    const cols = Math.max(1, Math.round((info.len - 1.4) / 2.7));
    const spacing = (info.len - 1.4) / cols;
    const winW = 1.26, winH = 1.62;
    for (let fl = 0; fl < def.floors; fl++) {
      const cy = Y(4.2 + (fl + 0.5) * 3.1);
      for (let c = 0; c < cols; c++) {
        const along = info.mid + (c - (cols - 1) / 2) * spacing;
        const lit = rng() < 0.17;
        // reveal / outer frame
        let p = placeOnSide(def, side, along, cy, 0.05);
        buckets.frame.push({ x: p.x, y: p.y, z: p.z, sx: winW + 0.2, sy: winH + 0.2, sz: 0.09, ry: ryBox });
        // glass
        p = placeOnSide(def, side, along, cy, 0.098);
        const gb = lit ? buckets.litWin : buckets.darkWin;
        const col = lit
          ? (rng() < 0.45 ? '#ffd899' : rng() < 0.8 ? '#f6c37a' : '#fff0d0')
          : ['#172633', '#203747', '#12202c', '#294354'][Math.floor(rng() * 4)];
        gb.push({ x: p.x, y: p.y, z: p.z, sx: winW, sy: winH, sz: 0.04, ry: ryBox, color: col });
        // mullions
        p = placeOnSide(def, side, along, cy, 0.123);
        buckets.frame.push({ x: p.x, y: p.y, z: p.z, sx: 0.055, sy: winH, sz: 0.04, ry: ryBox });
        buckets.frame.push({ x: p.x, y: p.y + winH * 0.14, z: p.z, sx: winW, sy: 0.05, sz: 0.04, ry: ryBox });
        // stone sill
        p = placeOnSide(def, side, along, cy - winH / 2 - 0.075, 0.085);
        buckets.sill.push({ x: p.x, y: p.y, z: p.z, sx: winW + 0.3, sy: 0.09, sz: 0.2, ry: ryBox });
      }
    }

    /* ---------- illuminated sign ---------- */
    if (def.signSides.includes(side)) {
      const sw = Math.min(info.len - 2.2, 6.6), sh = 0.8;
      const backP = placeOnSide(def, side, info.mid, Y(3.28), 0.075);
      buckets.frame.push({ x: backP.x, y: backP.y, z: backP.z, sx: sw + 0.16, sy: sh + 0.12, sz: 0.15, ry: ryBox });
      const sp = placeOnSide(def, side, info.mid, Y(3.28), 0.158);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), signMat);
      sign.position.set(sp.x, sp.y, sp.z);
      sign.rotation.y = info.planeRy;
      scene.add(sign);
    }
  }

  /* ---------- modern tower accent fins ---------- */
  if (def.accentStrips) {
    const finMat = M.trimDark;
    const top = WALL_BASE + def.h;
    const finSides = def.id === 'C' ? ['S', 'W'] : def.id === 'G' ? ['S', 'E'] : ['S'];
    for (const side of finSides) {
      const info = sideInfo(def, side);
      const n = 4;
      for (let i = 0; i < n; i++) {
        const along = info.a0 + 0.55 + (i / (n - 1)) * (info.len - 1.1);
        const p = placeOnSide(def, side, along, WALL_BASE + def.h / 2, 0.22);
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.34, def.h - 0.2, 0.42), finMat);
        fin.position.set(p.x, p.y, p.z); fin.rotation.y = side === 'E' || side === 'W' ? Math.PI / 2 : 0;
        fin.castShadow = true; scene.add(fin);
      }
    }
  }

  /* ---------- residential balconies (street-facing north side) ---------- */
  if (def.balconies) {
    const info = sideInfo(def, 'N');
    const cols = Math.max(1, Math.round((info.len - 1.4) / 2.7));
    const spacing = (info.len - 1.4) / cols;
    const pick = [];
    const mid = (cols - 1) / 2;
    for (let c = 0; c < cols; c++) if (Math.abs(c - mid) <= 1.01) pick.push(c);
    if (pick.length < 2) pick.push(0, 1);
    for (let fl = 0; fl < def.floors; fl++) {
      const baseY = Y(4.2 + fl * 3.1 + 0.06);
      for (const c of pick) {
        if (c >= cols) continue;
        const along = info.mid + (c - (cols - 1) / 2) * spacing;
        const zFace = def.z0;
        // slab
        buckets.balconySlab.push({ x: along, y: baseY, z: zFace - 0.56, sx: 2.1, sy: 0.14, sz: 1.12 });
        // glass balustrade
        buckets.balconyGlass.push({ x: along, y: baseY + 0.58, z: zFace - 1.1, sx: 2.06, sy: 0.98, sz: 0.045 });
        buckets.balconyGlass.push({ x: along - 1.04, y: baseY + 0.58, z: zFace - 0.56, sx: 0.045, sy: 0.98, sz: 1.08 });
        buckets.balconyGlass.push({ x: along + 1.04, y: baseY + 0.58, z: zFace - 0.56, sx: 0.045, sy: 0.98, sz: 1.08 });
        // dark rails
        buckets.balconyRail.push({ x: along, y: baseY + 1.09, z: zFace - 1.1, sx: 2.14, sy: 0.055, sz: 0.07 });
        buckets.balconyRail.push({ x: along - 1.06, y: baseY + 1.09, z: zFace - 0.56, sx: 0.055, sy: 0.055, sz: 1.1 });
        buckets.balconyRail.push({ x: along + 1.06, y: baseY + 1.09, z: zFace - 0.56, sx: 0.055, sy: 0.055, sz: 1.1 });
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Roof, parapet, rooftop equipment                                   */
/* ------------------------------------------------------------------ */
function buildRoof(def, ctx, wallMat) {
  const { scene, M, rng, buckets } = ctx;
  const top = WALL_BASE + def.h;
  const w = def.x1 - def.x0, d = def.z1 - def.z0;
  const cx = (def.x0 + def.x1) / 2, cz = (def.z0 + def.z1) / 2;

  const roof = new THREE.Mesh(groundGeometry(w - 0.5, d - 0.5, 3), M.roof);
  roof.position.set(cx, top + 0.025, cz); roof.receiveShadow = true; scene.add(roof);

  // parapet strips (concrete coping)
  const parMat = def.wall === 'darkPanel' ? M.trimDark : M.trim;
  const strips = [
    [cx, top + 0.25, def.z0 + 0.16, w + 0.12, 0.5, 0.34],
    [cx, top + 0.25, def.z1 - 0.16, w + 0.12, 0.5, 0.34],
    [def.x0 + 0.16, top + 0.25, cz, 0.34, 0.5, d - 0.6],
    [def.x1 - 0.16, top + 0.25, cz, 0.34, 0.5, d - 0.6]
  ];
  for (const [x, y, z, sx, sy, sz] of strips) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), parMat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; scene.add(m);
  }

  // coping highlight strip
  const coping = new THREE.Mesh(new THREE.BoxGeometry(w + 0.26, 0.08, d + 0.26), parMat);
  coping.position.set(cx, top + 0.5, cz);
  // A hollow-looking parapet: put a thin roof-colored plate just over it to avoid a slab look.
  coping.visible = false; scene.add(coping);

  // Rooftop HVAC units
  const nUnits = w * d > 260 ? 3 : 2;
  for (let i = 0; i < nUnits; i++) {
    const ux = cx + (rng() - 0.5) * Math.max(1, w - 5.5);
    const uz = cz + (rng() - 0.5) * Math.max(1, d - 5.5);
    const uw = 1.9 + rng() * 0.7, uh = 1.0 + rng() * 0.35, ud = 1.35 + rng() * 0.5;
    const body = new THREE.Mesh(new THREE.BoxGeometry(uw, uh, ud), rng() < 0.35 ? M.roofDark : M.roofMetal);
    body.position.set(ux, top + uh / 2 + 0.02, uz); body.castShadow = true; body.receiveShadow = true; scene.add(body);
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 12), M.roofDark);
    fan.position.set(ux, top + uh + 0.07, uz); scene.add(fan);
  }

  // Antenna / beacon on taller towers
  if (def.floors >= 6) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 3.8, 6), M.trimDark);
    mast.position.set(cx + w * 0.22, top + 1.9, cz - d * 0.18); mast.castShadow = true; scene.add(mast);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), ctx.IM.redBeacon);
    beacon.position.set(cx + w * 0.22, top + 3.86, cz - d * 0.18); scene.add(beacon);
  }
}
