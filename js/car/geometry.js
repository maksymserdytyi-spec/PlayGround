import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const PI = Math.PI;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Weld vertices of a non-indexed geometry and recompute smooth normals. */
export function weldSmooth(geo, precision = 1e4) {
  const pos = geo.attributes.position;
  const map = new Map();
  const verts = [];
  const indices = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const key = `${Math.round(x * precision)},${Math.round(y * precision)},${Math.round(z * precision)}`;
    let idx = map.get(key);
    if (idx === undefined) {
      idx = verts.length / 3;
      map.set(key, idx);
      verts.push(x, y, z);
    }
    indices.push(idx);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  out.setIndex(indices);
  out.computeVertexNormals();
  out.computeBoundingSphere();
  return out;
}

/**
 * Extrude a side-view profile and orient it as a car shell.
 * Shape coordinates: x = p (positive towards the FRONT of the car), y = height.
 * After building: car forwards is -Z, lateral is X.
 */
export function profileExtrude(shape, width, bevel, opts = {}) {
  const bt = opts.bevelThickness ?? bevel;
  // Keep the side silhouette exact: a non-zero bevelSize expands the outline in
  // p/y, which would push bodywork over the lights and grille.
  const bs = opts.bevelSize ?? 0.0;
  const depth = Math.max(0.01, width - 2 * bt);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, steps: 1, curveSegments: opts.curveSegments ?? 18,
    bevelEnabled: bevel > 0, bevelThickness: bt, bevelSize: bs, bevelSegments: opts.bevelSegments ?? 4,
  });
  geo.translate(0, 0, -depth / 2 - (opts.shiftX || 0));
  geo.rotateY(PI / 2);
  return geo;
}

/** Extrude a front/rear-facing shape in XY plane, facing -Z, centred around z = 0. */
export function faceExtrude(shape, depth, bevel = 0.008, curveSegments = 14) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, steps: 1, curveSegments,
    bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  geo.rotateY(PI);
  return geo;
}

export function frontMesh(shape, mat, x, y, zFront, depth = 0.04, bevel = 0.008) {
  const mesh = new THREE.Mesh(faceExtrude(shape, depth, bevel), mat);
  mesh.position.set(x, y, zFront + depth / 2 + bevel);
  return mesh;
}

export function rearMesh(shape, mat, x, y, zRear, depth = 0.04, bevel = 0.008) {
  const geo = faceExtrude(shape, depth, bevel);
  geo.rotateY(PI); // face +Z
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, zRear - depth / 2 - bevel);
  return mesh;
}

export function roundedRectShape(x, y, w, h, r) {
  const s = new THREE.Shape();
  const x0 = x - w / 2, y0 = y - h / 2, x1 = x + w / 2, y1 = y + h / 2;
  r = Math.min(r, w / 2, h / 2);
  s.moveTo(x0 + r, y0);
  s.lineTo(x1 - r, y0); s.absarc(x1 - r, y0 + r, r, -PI / 2, 0, false);
  s.lineTo(x1, y1 - r); s.absarc(x1 - r, y1 - r, r, 0, PI / 2, false);
  s.lineTo(x0 + r, y1); s.absarc(x0 + r, y1 - r, r, PI / 2, PI, false);
  s.lineTo(x0, y0 + r); s.absarc(x0 + r, y0 + r, r, PI, PI * 1.5, false);
  return s;
}

export function polygonShape(points, radius = 0) {
  // points: [[x,y], ...] — optionally rounds corners using quadratic curves.
  const s = new THREE.Shape();
  const n = points.length;
  if (!radius) {
    s.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < n; i++) s.lineTo(points[i][0], points[i][1]);
    s.closePath();
    return s;
  }
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n], p1 = points[i], p2 = points[(i + 1) % n];
    const v0 = [p0[0] - p1[0], p0[1] - p1[1]], v1 = [p2[0] - p1[0], p2[1] - p1[1]];
    const l0 = Math.hypot(...v0), l1 = Math.hypot(...v1);
    const r = Math.min(radius, l0 * 0.45, l1 * 0.45);
    const a = [p1[0] + v0[0] / l0 * r, p1[1] + v0[1] / l0 * r];
    const b = [p1[0] + v1[0] / l1 * r, p1[1] + v1[1] / l1 * r];
    if (i === 0) s.moveTo(a[0], a[1]); else s.lineTo(a[0], a[1]);
    s.quadraticCurveTo(p1[0], p1[1], b[0], b[1]);
  }
  s.closePath();
  return s;
}

export function roundedBox(w, h, d, r = 0.02, seg = 2, mat = null) {
  const geo = new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2));
  const mesh = mat ? new THREE.Mesh(geo, mat) : geo;
  return mesh;
}

export function mesh(geo, mat, x = 0, y = 0, z = 0, shadow = false) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (shadow) { m.castShadow = true; m.receiveShadow = true; }
  return m;
}

/** Smooth a traced side silhouette through points (quadratic midpoint spline). */
export function smoothOutline(shape, pts) {
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], n = pts[i + 1];
    shape.quadraticCurveTo(p[0], p[1], (p[0] + n[0]) / 2, (p[1] + n[1]) / 2);
  }
  const last = pts[pts.length - 1];
  shape.lineTo(last[0], last[1]);
  return shape;
}

/**
 * Build a body silhouette with two wheel-arch notches cut into the rocker line.
 * Coordinates: p = -z (front is positive), y = height.
 */
export function makeBodyShape({ topPts, pFront, pRear, rockerY, frontBottomY, rearBottomY, wheelPts, archR, wheelR }) {
  const s = new THREE.Shape();
  smoothOutline(s, topPts);
  const last = topPts[topPts.length - 1];
  // last is rear-bottom corner
  s.lineTo(last[0] + 0.035, rockerY + 0.01);
  // move to the rear wheel arch (front-facing side of the rear arch)
  const dy = wheelR - rockerY;
  const dx = Math.sqrt(Math.max(0.001, archR * archR - dy * dy));
  const a0 = -Math.asin(dy / archR);
  const a1 = PI - a0;
  // rear wheel — outline travels rear → front, so enter at the rear edge (a1)
  // and sweep clockwise over the top of the wheel to the front edge (a0).
  let pr = wheelPts.rear;
  s.lineTo(pr - dx, rockerY);
  s.absarc(pr, wheelR, archR, a1, a0, true);
  // front wheel
  let pf = wheelPts.front;
  s.lineTo(pf - dx, rockerY);
  s.absarc(pf, wheelR, archR, a1, a0, true);
  s.lineTo(pFront - 0.045, rockerY + 0.002);
  s.lineTo(pFront - 0.012, frontBottomY);
  s.lineTo(pFront, frontBottomY + 0.01);
  s.closePath();
  return s;
}

/** A thin trim strip laid on the tapered side surface. Side: +1 right, -1 left. */
export function sideStrip({ z0, y0, z1, y1, width, thickness = 0.025, side, xAt, offset = 0.02, mat }) {
  const dz = z1 - z0, dy = y1 - y0;
  const len = Math.hypot(dz, dy) || 1e-5;
  const nz = -dy / len, ny = dz / len; // perpendicular in ZY plane
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
    const z = (z0 + z1) / 2 + (dz / len) * (a * len / 2) + nz * (b * width / 2);
    const y = (y0 + y1) / 2 + (dy / len) * (a * len / 2) + ny * (b * width / 2);
    return [z, y];
  });
  const verts = [], idx = [];
  for (let sideFace = 0; sideFace < 2; sideFace++) {
    for (const [z, y] of corners) {
      const x = xAt(z, y) + side * (sideFace === 0 ? offset : offset - thickness);
      verts.push(x, y, z);
    }
  }
  // outer face (0,1,2,3), inner face (4,5,6,7), connect edges
  idx.push(0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    idx.push(i, j, j + 4, i, j + 4, i + 4);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  return m;
}

export function textPlane(texture, w, h, matOpts = {}) {
  const mat = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, ...matOpts });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  return m;
}
