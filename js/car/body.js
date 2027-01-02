import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { PI, smooth, profileExtrude, weldSmooth, sideStrip, roundedBox } from './geometry.js';

export function xBody(style, z, y) {
  const p = -z;
  return (style.bodyWidth / 2) * style.plan(p) * style.bulge(p) *
    (1 - style.bodyTumble * smooth(style.bodyTumbleY[0], style.bodyTumbleY[1], y));
}

export function xCabin(style, z, y) {
  const c = style.cabin;
  return c.half * style.plan(-z) * (1 - c.tumble * smooth(c.y0, c.y1, y));
}

function warpX(geo, fn) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    pos.setX(i, x * fn(-z, y, z));
  }
  pos.needsUpdate = true;
}

function addArchLiner(group, style, mats, def, zWheel) {
  const R = style.archR - 0.012;
  const geo = new THREE.CylinderGeometry(R, R, style.bodyWidth * 0.74, 32, 1, true);
  geo.rotateZ(PI / 2);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    color: 0x050506, roughness: 0.95, metalness: 0.0, side: THREE.DoubleSide,
  }));
  m.position.set(0, def.dims.wheelRadius, zWheel);
  group.add(m);
}

/** Build painted body shell, glazing, roof, pillars and side jewellery. */
export function buildBody(def, style, mats) {
  const g = new THREE.Group();
  const W = style.bodyWidth;

  // --- Painted lower shell -------------------------------------------------
  const bodyGeo = profileExtrude(style.shape(), W, style.bevel, { bevelSegments: 5, curveSegments: 20 });
  warpX(bodyGeo, (p, y) => style.plan(p) * style.bulge(p) *
    (1 - style.bodyTumble * smooth(style.bodyTumbleY[0], style.bodyTumbleY[1], y)));
  const bodyShell = new THREE.Mesh(weldSmooth(bodyGeo, 8000), mats.paint);
  bodyShell.castShadow = true; bodyShell.receiveShadow = true;
  g.add(bodyShell);

  // --- Dark wheel housings (so gaps behind the wheels read as shadow) -----
  addArchLiner(g, style, mats, def, def.dims.frontAxleZ);
  addArchLiner(g, style, mats, def, def.dims.rearAxleZ);

  // --- Greenhouse: tinted glass volume ------------------------------------
  const c = style.cabin;
  const cabinGeo = profileExtrude(c.shape(), c.width, c.bevel, { bevelSegments: 4, curveSegments: 20 });
  warpX(cabinGeo, (p, y) => style.plan(p) * (1 - c.tumble * smooth(c.y0, c.y1, y)));
  const cabin = new THREE.Mesh(weldSmooth(cabinGeo, 8000), mats.glass);
  cabin.castShadow = true;
  g.add(cabin);

  // --- Roof skin ------------------------------------------------------------
  const r = style.roof;
  const roofGeo = profileExtrude(r.shape(), r.width, r.bevel, { bevelSegments: 3, curveSegments: 16 });
  warpX(roofGeo, (p, y) => style.plan(p) * (1 - r.tumble * smooth(r.y0, r.y1, y)));
  const roof = new THREE.Mesh(weldSmooth(roofGeo, 8000), mats.paint);
  roof.castShadow = true; roof.receiveShadow = true;
  g.add(roof);

  // --- Pillars (body-colour or gloss black) --------------------------------
  for (const pl of style.pillars) {
    for (const side of [-1, 1]) {
      const strip = sideStrip({
        z0: pl.z0, y0: pl.y0, z1: pl.z1, y1: pl.y1, width: pl.w,
        thickness: 0.03, side, xAt: (z, y) => xCabin(style, z, y), offset: 0.016,
        mat: pl.mat === 'paint' ? mats.paint : mats.glossBlack,
      });
      strip.castShadow = true;
      g.add(strip);
    }
  }

  // --- Beltline trim (chrome / black) --------------------------------------
  const bt = style.beltTrim;
  for (const side of [-1, 1]) {
    g.add(sideStrip({
      z0: bt.z0, y0: bt.y, z1: bt.z1, y1: bt.y, width: bt.w,
      thickness: 0.024, side, xAt: (z, y) => xCabin(style, z, y) * 0.985, offset: 0.028,
      mat: mats[bt.mat],
    }));
    // lower window rubber
    g.add(sideStrip({
      z0: bt.z0 + 0.02, y0: bt.y - 0.035, z1: bt.z1 - 0.02, y1: bt.y - 0.035, width: 0.022,
      thickness: 0.02, side, xAt: (z, y) => xCabin(style, z, y) * 0.975, offset: 0.03,
      mat: mats.black,
    }));
  }

  // --- Fender flares around the cut arches ----------------------------------
  const fl = style.flare;
  for (const zw of [def.dims.frontAxleZ, def.dims.rearAxleZ]) {
    const xFl = xBody(style, zw, def.dims.wheelRadius) - fl.xInset;
    for (const side of [-1, 1]) {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(fl.radius, fl.tube, 10, 44, PI), mats[fl.mat]);
      torus.rotation.y = PI / 2;
      torus.position.set(side * xFl, def.dims.wheelRadius, zw);
      torus.castShadow = true;
      g.add(torus);
      // vertical end caps of the flare down to the rocker
      for (const dz of [-1, 1]) {
        const cap = roundedBox(0.06, 0.09, fl.tube * 1.6, 0.02, 2, mats[fl.mat]);
        cap.position.set(side * xFl, def.dims.wheelRadius - 0.035, zw + dz * (fl.radius - 0.005));
        g.add(cap);
      }
    }
  }

  // --- Side skirts / running boards -----------------------------------------
  const sk = style.skirt;
  if (sk) {
    for (const side of [-1, 1]) {
      const len = sk.z1 - sk.z0;
      const xb = Math.abs(xBody(style, (sk.z0 + sk.z1) / 2, sk.y));
      const board = roundedBox(sk.d, sk.h, len, 0.02, 3, mats[sk.mat]);
      board.position.set(side * (xb - sk.d * 0.5 + 0.012), sk.y, (sk.z0 + sk.z1) / 2);
      board.castShadow = true;
      g.add(board);
      // bright sill insert for regular SUVs
      if (style.id !== 'g63') {
        const insert = roundedBox(0.022, 0.026, len * 0.86, 0.008, 2, mats.chrome);
        insert.position.set(side * (xb + 0.02), sk.y + sk.h * 0.28, (sk.z0 + sk.z1) / 2);
        g.add(insert);
      } else {
        // AMG running board ribs
        for (let i = 0; i < 7; i++) {
          const rib = roundedBox(sk.d * 0.88, 0.012, 0.045, 0.005, 1, mats.rubberTrim);
          rib.position.set(side * (xb - sk.d * 0.5 + 0.02), sk.y + sk.h * 0.5 + 0.004, sk.z0 + 0.25 + i * 0.24);
          g.add(rib);
        }
      }
    }
  }

  // --- Side character line / chrome strip -----------------------------------
  for (const side of [-1, 1]) {
    if (style.sideStrip) {
      const ss = style.sideStrip;
      g.add(sideStrip({
        z0: ss.z0, y0: ss.y, z1: ss.z1, y1: ss.y, width: ss.h,
        thickness: 0.018, side, xAt: (z, y) => xBody(style, z, y), offset: 0.012,
        mat: mats[ss.mat],
      }));
    }
  }

  // --- Door handles ----------------------------------------------------------
  for (const h of style.handles) {
    for (const side of [-1, 1]) {
      const hx = xBody(style, h.z, h.y) + 0.012;
      const handle = roundedBox(0.036, 0.036, 0.185, 0.016, 3, style.id === 'g63' ? mats.darkChrome : mats.chrome);
      handle.position.set(side * hx, h.y, h.z);
      handle.castShadow = true;
      g.add(handle);
      // dark recess under the handle
      const recess = roundedBox(0.015, 0.05, 0.21, 0.012, 2, mats.black);
      recess.position.set(side * (hx - 0.014), h.y - 0.004, h.z);
      g.add(recess);
    }
  }

  // --- Roof rails ------------------------------------------------------------
  const rr = style.roofRails;
  if (rr) {
    for (const side of [-1, 1]) {
      const rail = roundedBox(rr.w, rr.h, rr.len, 0.022, 3, mats[rr.mat]);
      rail.position.set(side * rr.x, rr.y, (rr.z0 + rr.z1) / 2);
      rail.castShadow = true;
      g.add(rail);
      for (const fz of [rr.z0 + 0.26, rr.z1 - 0.26]) {
        const foot = roundedBox(rr.w * 0.9, rr.h * 1.3, 0.16, 0.018, 2, mats[rr.mat === 'chrome' ? 'darkChrome' : 'black']);
        foot.position.set(side * rr.x, rr.y - rr.h * 0.85, fz);
        g.add(foot);
      }
    }
  }

  // --- Rear roof spoiler -----------------------------------------------------
  if (style.spoiler) {
    const sp = style.spoiler;
    const lip = roundedBox(sp.w, 0.036, sp.d, 0.016, 3, mats[sp.mat]);
    lip.position.set(0, sp.y, sp.z);
    lip.rotation.x = sp.tilt ?? -0.07;
    lip.castShadow = true;
    g.add(lip);
    // upturned side fins
    for (const side of [-1, 1]) {
      const fin = roundedBox(0.032, 0.075, sp.d * 0.92, 0.014, 2, mats[sp.mat]);
      fin.position.set(side * (sp.w / 2 - 0.012), sp.y + 0.01, sp.z - 0.01);
      fin.rotation.x = sp.tilt ?? -0.07;
      g.add(fin);
    }
  }

  // --- Shark fin antenna -----------------------------------------------------
  if (style.id !== 'g63') {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.085, 3), mats.glossBlack);
    fin.scale.set(0.55, 1, 1.4);
    fin.rotation.y = PI / 6;
    fin.position.set(0, (style.roof.y1 ?? 1.8) + 0.02, 0.92);
    g.add(fin);
  }

  return g;
}

/** Wing mirrors are built separately so door-mounted arms position nicely. */
export function buildMirrors(def, style, mats) {
  const g = new THREE.Group();
  const m = style.mirrors;
  for (const side of [-1, 1]) {
    const armX = m.x - 0.085;
    const arm = roundedBox(0.15, 0.035, 0.055, 0.015, 2, mats.glossBlack);
    arm.position.set(side * armX, m.y - 0.025, m.z + 0.01);
    g.add(arm);
    let housing;
    if (m.style === 'box') {
      housing = roundedBox(0.17, 0.115, 0.10, 0.035, 3, mats.paint);
      housing.position.set(side * m.x, m.y, m.z);
    } else {
      housing = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 14), mats.paint);
      housing.scale.set(0.125, 0.078, 0.09);
      housing.position.set(side * m.x, m.y, m.z);
    }
    housing.castShadow = true;
    g.add(housing);
    // mirror glass faces rear (+Z)
    const glass = roundedBox(m.style === 'box' ? 0.135 : 0.17, m.style === 'box' ? 0.078 : 0.095, 0.02, 0.008, 2, mats.darkChrome);
    glass.position.set(side * m.x, m.y - 0.004, m.z + (m.style === 'box' ? 0.05 : 0.083));
    if (m.style !== 'box') glass.scale.set(1, 1, 1);
    g.add(glass);
    // indicator strip
    if (style.id !== 'g63') {
      const strip = roundedBox(m.style === 'box' ? 0.10 : 0.14, 0.012, 0.055, 0.005, 1, mats.indicator);
      strip.position.set(side * (m.x - 0.01), m.y - 0.002, m.z - (m.style === 'box' ? 0.045 : 0.07));
      g.add(strip);
    }
  }
  return g;
}
