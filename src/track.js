import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/*  The "Jungle Sprint" circuit — a closed spline loop                  */
/* ------------------------------------------------------------------ */
export const TRACK_HALF = 6.6;
export const TRACK_SOFT = TRACK_HALF + 0.5;
export const TRACK_HARD = TRACK_HALF + 5.2;
export const PAD_POS = new THREE.Vector3(11.5, 0, 10.5);
export const LAGOON = { x: -16, z: 17, rx: 20.5, rz: 15.2, level: 0.12 };

const RAW_POINTS = [
  [0, 0.00, 0],
  [-34, 0.30, -32],
  [-78, 0.90, -46],
  [-113, 1.55, -25],
  [-126, 1.25, 18],
  [-96, 0.70, 50],
  [-50, 0.22, 64],
  [-8, 0.00, 46],
  [28, 0.22, 66],
  [76, 0.80, 76],
  [116, 1.40, 52],
  [126, 0.95, 10],
  [106, 0.40, -34],
  [66, 0.12, -50],
  [36, 0.00, -28]
];

const curve = new THREE.CatmullRomCurve3(
  RAW_POINTS.map(p => new THREE.Vector3(p[0], p[1], p[2])),
  true, 'centripetal', 0.5
);
curve.arcLengthDivisions = 1600;

export const TRACK_LENGTH = curve.getLength();
export const SAMPLE_COUNT = 820;
export const SAMPLE_STEP = TRACK_LENGTH / SAMPLE_COUNT;

const samples = [];
for (let i = 0; i < SAMPLE_COUNT; i++) {
  const u = i / SAMPLE_COUNT;
  const p = curve.getPointAt(u);
  const t = curve.getTangentAt(u);
  const tHoriz = new THREE.Vector3(t.x, 0, t.z).normalize();
  // "right" of the direction of travel (when looking along +tangent, +x local is to the left)
  const side = new THREE.Vector3(-tHoriz.z, 0, tHoriz.x);
  samples.push({
    x: p.x, y: p.y, z: p.z,
    tx: tHoriz.x, ty: t.y, tz: tHoriz.z,
    sx: side.x, sz: side.z,
    heading: Math.atan2(t.x, t.z),
    dist: i * SAMPLE_STEP
  });
}
// curvature (rad per metre) using headings 9 samples ahead/behind
for (let i = 0; i < SAMPLE_COUNT; i++) {
  const a = samples[(i - 9 + SAMPLE_COUNT) % SAMPLE_COUNT];
  const b = samples[(i + 9) % SAMPLE_COUNT];
  let dh = b.heading - a.heading;
  while (dh > Math.PI) dh -= Math.PI * 2;
  while (dh < -Math.PI) dh += Math.PI * 2;
  samples[i].curvature = dh / (18 * SAMPLE_STEP);
}

const wrapped = i => ((i % SAMPLE_COUNT) + SAMPLE_COUNT) % SAMPLE_COUNT;

export function wrapS(s) {
  return ((s % TRACK_LENGTH) + TRACK_LENGTH) % TRACK_LENGTH;
}

export function sampleAtIndex(i) {
  return samples[wrapped(i)];
}

export function sampleAtDistance(s) {
  const f = (wrapS(s) / TRACK_LENGTH) * SAMPLE_COUNT;
  const i0 = Math.floor(f) % SAMPLE_COUNT, i1 = (i0 + 1) % SAMPLE_COUNT, a = f - Math.floor(f);
  const A = samples[i0], B = samples[i1];
  return {
    x: A.x + (B.x - A.x) * a, y: A.y + (B.y - A.y) * a, z: A.z + (B.z - A.z) * a,
    tx: A.tx + (B.tx - A.tx) * a, tz: A.tz + (B.tz - A.tz) * a,
    sx: A.sx + (B.sx - A.sx) * a, sz: A.sz + (B.sz - A.sz) * a,
    heading: A.heading, curvature: A.curvature
  };
}

/** World point at track distance s, shifted laterally (+ = right of travel). */
export function trackPoint(s, lateral = 0, lift = 0) {
  const p = sampleAtDistance(s);
  const l = Math.hypot(p.sx, p.sz) || 1;
  return new THREE.Vector3(
    p.x + (p.sx / l) * lateral,
    p.y + lift,
    p.z + (p.sz / l) * lateral
  );
}

export function headingAt(s) {
  return sampleAtDistance(s).heading;
}

/** Find nearest centerline sample around a hint index. */
export function nearestSample(x, z, hintIdx = 0, window = 34) {
  let best = -1, bestD = Infinity;
  const start = hintIdx - window;
  const end = hintIdx + window;
  for (let k = start; k <= end; k++) {
    const i = wrapped(k), s = samples[i];
    const dx = x - s.x, dz = z - s.z;
    // distance to the tangent line for smoother lateral measurement
    const along = dx * s.tx + dz * s.tz;
    const cx = s.x + s.tx * along, cz = s.z + s.tz * along;
    const d = (x - cx) * (x - cx) + (z - cz) * (z - cz);
    if (d < bestD) { bestD = d; best = k; }
  }
  const i = wrapped(best), s = samples[i];
  const dx = x - s.x, dz = z - s.z;
  const lateral = dx * s.sx + dz * s.sz;
  return { idx: i, raw: best, lateral, distSq: bestD };
}

/** Global nearest sample, returns raw index closest (could be negative for s<0 queries) */
export function closestSampleGlobal(x, z, sHint = 0) {
  let ref = Math.round(wrapS(sHint) / SAMPLE_STEP) % SAMPLE_COUNT;
  let res = nearestSample(x, z, ref, SAMPLE_COUNT >> 1);
  // refine around best raw
  res = nearestSample(x, z, res.raw, 4);
  return res;
}

/** Grid slot -> world state. slot 0 is pole; slot 5 is player. */
export function gridSlot(slot, spacing = 6.2, firstOffset = 11, laneHalf = 2.35) {
  const s = -(firstOffset + slot * spacing);
  const lateral = (slot % 2 === 0 ? -1 : 1) * laneHalf;
  const p = trackPoint(s, lateral, 0);
  return { pos: new THREE.Vector2(p.x, p.z), heading: headingAt(s), s, lateral, y: p.y };
}

export const TRACK = {
  curve, samples, length: TRACK_LENGTH, count: SAMPLE_COUNT, step: SAMPLE_STEP,
  halfWidth: TRACK_HALF, soft: TRACK_SOFT, hard: TRACK_HARD,
  getPoint: s => sampleAtDistance(s),
  pointWorld: trackPoint,
  headingAt
};

/** Distance from a point to the track centerline (cheap, sampled). */
export function distanceToTrack(x, z, stride = 4) {
  let best = Infinity;
  for (let i = 0; i < SAMPLE_COUNT; i += stride) {
    const s = samples[i], dx = x - s.x, dz = z - s.z, d = dx * dx + dz * dz;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

/** Returns control polyline for minimap drawing, normalized later. */
export function getMinimapPoints(step = 10) {
  const pts = [];
  for (let i = 0; i < SAMPLE_COUNT; i += step) pts.push({ x: samples[i].x, z: samples[i].z });
  return pts;
}
