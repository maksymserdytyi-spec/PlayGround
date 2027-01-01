import { BOUND, GRID_MIN, GRID_N, GRID_CELL } from './constants.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

class MinHeap {
  constructor() { this.idx = []; this.f = []; }
  get size() { return this.idx.length; }
  push(i, f) {
    const a = this.idx, b = this.f;
    let n = a.length; a.push(i); b.push(f);
    while (n > 0) {
      const p = (n - 1) >> 1;
      if (b[p] <= b[n]) break;
      [a[p], a[n]] = [a[n], a[p]]; [b[p], b[n]] = [b[n], b[p]]; n = p;
    }
  }
  pop() {
    const a = this.idx, b = this.f;
    const top = a[0];
    const li = a.pop(), lf = b.pop();
    if (a.length) {
      a[0] = li; b[0] = lf;
      let n = 0;
      for (;;) {
        const l = n * 2 + 1, r = l + 1; let m = n;
        if (l < a.length && b[l] < b[m]) m = l;
        if (r < a.length && b[r] < b[m]) m = r;
        if (m === n) break;
        [a[m], a[n]] = [a[n], a[m]]; [b[m], b[n]] = [b[n], b[m]]; n = m;
      }
    }
    return top;
  }
}

export class CollisionWorld {
  constructor(obstacles, losBlockers, enterables, walkSpots = []) {
    this.obstacles = obstacles;
    this.losBlockers = losBlockers;
    this.enterables = enterables;
    this.walkSpots = walkSpots;
    this.clr = 0.56;
    this.blocked = new Uint8Array(GRID_N * GRID_N);
    this._g = new Float32Array(GRID_N * GRID_N);
    this._came = new Int32Array(GRID_N * GRID_N);
    this._closed = new Uint8Array(GRID_N * GRID_N);
    this._buildGrid();
  }

  _buildGrid() {
    const n = GRID_N, obs = this.obstacles, clr = this.clr;
    for (let iz = 0; iz < n; iz++) {
      const cz = GRID_MIN + (iz + 0.5) * GRID_CELL;
      for (let ix = 0; ix < n; ix++) {
        const cx = GRID_MIN + (ix + 0.5) * GRID_CELL;
        let b = Math.abs(cx) > BOUND - 0.4 || Math.abs(cz) > BOUND - 0.4;
        if (!b) {
          for (let k = 0; k < obs.length; k++) {
            const o = obs[k];
            if (cx > o.minX - clr && cx < o.maxX + clr && cz > o.minZ - clr && cz < o.maxZ + clr) { b = true; break; }
          }
        }
        this.blocked[iz * n + ix] = b ? 1 : 0;
      }
    }
  }

  /* ---------------- collision ---------------- */
  resolveCircle(pos, r) {
    const obs = this.obstacles;
    for (let iter = 0; iter < 3; iter++) {
      let adjusted = false;
      for (let k = 0; k < obs.length; k++) {
        const o = obs[k];
        if (pos.x < o.minX - r || pos.x > o.maxX + r || pos.z < o.minZ - r || pos.z > o.maxZ + r) continue;
        const cx = clamp(pos.x, o.minX, o.maxX);
        const cz = clamp(pos.z, o.minZ, o.maxZ);
        let dx = pos.x - cx, dz = pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-9) {
          const d = Math.sqrt(d2), push = r - d;
          pos.x += (dx / d) * push; pos.z += (dz / d) * push;
        } else {
          // centre is inside the rectangle: escape via the nearest side
          const left = pos.x - o.minX, right = o.maxX - pos.x, top = pos.z - o.minZ, bot = o.maxZ - pos.z;
          const m = Math.min(left, right, top, bot);
          if (m === left) pos.x = o.minX - r;
          else if (m === right) pos.x = o.maxX + r;
          else if (m === top) pos.z = o.minZ - r;
          else pos.z = o.maxZ + r;
        }
        adjusted = true;
      }
      if (!adjusted) break;
    }
    pos.x = clamp(pos.x, -BOUND, BOUND);
    pos.z = clamp(pos.z, -BOUND, BOUND);
    return pos;
  }

  move(pos, dx, dz, radius) {
    const len = Math.hypot(dx, dz);
    if (len < 1e-7) return;
    const steps = Math.max(1, Math.ceil(len / 0.22));
    const sx = dx / steps, sz = dz / steps;
    for (let s = 0; s < steps; s++) {
      pos.x += sx; pos.z += sz;
      this.resolveCircle(pos, radius);
    }
  }

  pointBlocked(x, z, r = 0.35) {
    if (Math.abs(x) > BOUND - 0.05 || Math.abs(z) > BOUND - 0.05) return true;
    const obs = this.obstacles;
    for (let k = 0; k < obs.length; k++) {
      const o = obs[k];
      if (x > o.minX - r && x < o.maxX + r && z > o.minZ - r && z < o.maxZ + r) return true;
    }
    return false;
  }

  /* ---------------- line of sight ---------------- */
  hasLOS(ax, az, bx, bz) {
    const dx = bx - ax, dz = bz - az;
    const blocks = this.losBlockers, eps = 0.015;
    let bestT = 1.0;
    for (let k = 0; k < blocks.length; k++) {
      const o = blocks[k];
      let tmin = 0, tmax = 1;
      const minX = o.minX - eps, maxX = o.maxX + eps, minZ = o.minZ - eps, maxZ = o.maxZ + eps;
      if (Math.abs(dx) < 1e-9) {
        if (ax < minX || ax > maxX) continue;
      } else {
        let t1 = (minX - ax) / dx, t2 = (maxX - ax) / dx;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      if (Math.abs(dz) < 1e-9) {
        if (az < minZ || az > maxZ) continue;
      } else {
        let t1 = (minZ - az) / dz, t2 = (maxZ - az) / dz;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      if (tmin < bestT) bestT = tmin;
    }
    return bestT >= 1.0;
  }

  /** First hit fraction (0..1) of a camera arm against walls, with padding. */
  cameraHit(ax, az, bx, bz, pad = 0.18) {
    const dx = bx - ax, dz = bz - az;
    const blocks = this.losBlockers;
    let bestT = 1.0;
    for (let k = 0; k < blocks.length; k++) {
      const o = blocks[k];
      let tmin = 0, tmax = 1;
      const minX = o.minX - pad, maxX = o.maxX + pad, minZ = o.minZ - pad, maxZ = o.maxZ + pad;
      if (Math.abs(dx) < 1e-9) {
        if (ax < minX || ax > maxX) continue;
      } else {
        let t1 = (minX - ax) / dx, t2 = (maxX - ax) / dx;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      if (Math.abs(dz) < 1e-9) {
        if (az < minZ || az > maxZ) continue;
      } else {
        let t1 = (minZ - az) / dz, t2 = (maxZ - az) / dz;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }
      if (tmin < bestT) bestT = tmin;
    }
    return Math.max(0, bestT);
  }

  /* ---------------- grid + A* ---------------- */
  _cellIndex(x, z) {
    const ix = clamp(Math.floor((x - GRID_MIN) / GRID_CELL), 0, GRID_N - 1);
    const iz = clamp(Math.floor((z - GRID_MIN) / GRID_CELL), 0, GRID_N - 1);
    return iz * GRID_N + ix;
  }

  _center(i) {
    const ix = i % GRID_N, iz = (i / GRID_N) | 0;
    return { x: GRID_MIN + (ix + 0.5) * GRID_CELL, z: GRID_MIN + (iz + 0.5) * GRID_CELL };
  }

  _nearestFreeIndex(ix, iz, maxR = 14) {
    const n = GRID_N;
    const test = (x, z) => (x >= 0 && z >= 0 && x < n && z < n && !this.blocked[z * n + x]);
    if (test(ix, iz)) return iz * n + ix;
    for (let r = 1; r <= maxR; r++) {
      let best = -1, bestD = Infinity;
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        const x = ix + dx, z = iz + dz;
        if (test(x, z)) { const d = dx * dx + dz * dz; if (d < bestD) { bestD = d; best = z * n + x; } }
      }
      if (best >= 0) return best;
    }
    return -1;
  }

  nearestFreePoint(x, z) {
    const idx = this._nearestFreeIndex(Math.floor((x - GRID_MIN) / GRID_CELL), Math.floor((z - GRID_MIN) / GRID_CELL));
    return idx >= 0 ? this._center(idx) : { x: clamp(x, -BOUND + 1, BOUND - 1), z: clamp(z, -BOUND + 1, BOUND - 1) };
  }

  lineWalkable(ax, az, bx, bz, clearance = 0.34) {
    const dx = bx - ax, dz = bz - az;
    const len = Math.hypot(dx, dz);
    const steps = Math.max(1, Math.ceil(len / 0.3));
    const obs = this.obstacles;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = ax + dx * t, z = az + dz * t;
      if (Math.abs(x) > BOUND - 0.1 || Math.abs(z) > BOUND - 0.1) return false;
      for (let k = 0; k < obs.length; k++) {
        const o = obs[k];
        if (x > o.minX - clearance && x < o.maxX + clearance && z > o.minZ - clearance && z < o.maxZ + clearance) return false;
      }
    }
    return true;
  }

  findPath(sx, sz, tx, tz, maxExpansions = 9000) {
    const n = GRID_N, n2 = n * n;
    let sIdx = this._nearestFreeIndex(clamp(Math.floor((sx - GRID_MIN) / GRID_CELL), 0, n - 1), clamp(Math.floor((sz - GRID_MIN) / GRID_CELL), 0, n - 1));
    let gIdx = this._nearestFreeIndex(clamp(Math.floor((tx - GRID_MIN) / GRID_CELL), 0, n - 1), clamp(Math.floor((tz - GRID_MIN) / GRID_CELL), 0, n - 1));
    if (sIdx < 0 || gIdx < 0) return [];
    if (sIdx === gIdx) return [{ x: tx, z: tz }];

    const g = this._g, came = this._came, closed = this._closed;
    g.fill(Infinity); came.fill(-1); closed.fill(0);
    const gx = gIdx % n, gz = (gIdx / n) | 0;
    const heuristic = (i) => Math.abs((i % n) - gx) + Math.abs(((i / n) | 0) - gz);
    const heap = new MinHeap();
    g[sIdx] = 0; heap.push(sIdx, heuristic(sIdx));
    let found = false, exp = 0;
    while (heap.size && exp < maxExpansions) {
      const cur = heap.pop();
      if (closed[cur]) continue;
      closed[cur] = 1; exp++;
      if (cur === gIdx) { found = true; break; }
      const cx = cur % n, cz = (cur / n) | 0;
      const cg = g[cur];
      // four neighbours (no corner cutting)
      if (cx > 0) { const ni = cur - 1; if (!this.blocked[ni] && !closed[ni] && cg + 1 < g[ni]) { g[ni] = cg + 1; came[ni] = cur; heap.push(ni, cg + 1 + heuristic(ni)); } }
      if (cx < n - 1) { const ni = cur + 1; if (!this.blocked[ni] && !closed[ni] && cg + 1 < g[ni]) { g[ni] = cg + 1; came[ni] = cur; heap.push(ni, cg + 1 + heuristic(ni)); } }
      if (cz > 0) { const ni = cur - n; if (!this.blocked[ni] && !closed[ni] && cg + 1 < g[ni]) { g[ni] = cg + 1; came[ni] = cur; heap.push(ni, cg + 1 + heuristic(ni)); } }
      if (cz < n - 1) { const ni = cur + n; if (!this.blocked[ni] && !closed[ni] && cg + 1 < g[ni]) { g[ni] = cg + 1; came[ni] = cur; heap.push(ni, cg + 1 + heuristic(ni)); } }
    }
    if (!found) return [];
    const cells = [];
    let c = gIdx, guard = 0;
    while (c !== -1 && guard++ < n2) { cells.push(c); if (c === sIdx) break; c = came[c]; }
    cells.reverse();
    const pts = [{ x: sx, z: sz }];
    for (const ci of cells) pts.push(this._center(ci));
    // Append exact goal when it is comfortably walkable.
    const goalOk = !this.pointBlocked(tx, tz, 0.28) && this.lineWalkable(pts[pts.length - 1].x, pts[pts.length - 1].z, tx, tz, 0.3);
    if (goalOk) pts.push({ x: tx, z: tz });
    else pts[pts.length - 1] = { x: pts[pts.length - 1].x, z: pts[pts.length - 1].z };

    // String pulling with a conservative clearance so paths stay inside doors and around corners.
    const out = [];
    let i = 0;
    while (i < pts.length - 1) {
      let j = pts.length - 1;
      while (j > i + 1 && !this.lineWalkable(pts[i].x, pts[i].z, pts[j].x, pts[j].z, 0.33)) j--;
      // Make sure we make progress even if the immediate line is tight.
      if (j === i) j = i + 1;
      out.push(pts[j]);
      i = j;
    }
    // drop the first point if it equals the start location
    while (out.length && Math.hypot(out[0].x - sx, out[0].z - sz) < 0.35) out.shift();
    return out;
  }

  interiorAt(x, z) {
    for (const b of this.enterables) {
      const r = b.inside;
      if (x > r.x0 + 0.1 && x < r.x1 - 0.1 && z > r.z0 + 0.1 && z < r.z1 - 0.1) return b;
    }
    return null;
  }
}
