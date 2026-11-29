import { ROTOR, RADIUS } from './wt-rotor.js?v=0.2.0';

export const INLET = 3.5 * RADIUS, OUTLET = -3 * RADIUS, INLET_RADIUS = 1.30 * RADIUS;
const SLICES = 128, STRIDE = SLICES + 1, BANDS = 12;
const ds = (INLET - OUTLET) / SLICES;
// Concentric filaments, with few slots in the two bypass rings. Each launch
// returns to its own filament. Adjacent bands have staggered launch phases.
const lanes = [];
for (let b = 0; b < BANDS; b++) {
  const n = b < 10 ? 5 + 3 * b : 9;
  for (let j = 0; j < n; j++) {
    const az = (j + .43 * (b % 2) + .045 * Math.sin(j * 2.4 + b)) / n;
    lanes.push({
      b, az, c: Math.cos(az * 2 * Math.PI), s: Math.sin(az * 2 * Math.PI),
      phase: (.47 * b + .08 * Math.cos(j * 2.4)) % 1 + .09
    });
  }
}

export function createVolumeSeeder(sample) {
  const times = new Float64Array(BANDS * STRIDE), rx = times.slice(), ry = times.slice();
  const unit = { a: NaN, lambda: NaN, u: 1 }, v = {};
  function prepare(op) {
    if (unit.a === op.a && unit.lambda === op.lambda) return;
    unit.a = op.a; unit.lambda = op.lambda;
    sample(v, 0, 0, -INLET, unit);
    const core = v.tube;
    for (let b = 0; b < BANDS; b++) {
      const start = b * STRIDE;
      rx[start] = b < 10 ? core * (b + .55) / 10 : b === 10 ? core * 1.08 : INLET_RADIUS * .92;
      for (let i = 0; i < SLICES; i++) {
        const k = start + i, s = -INLET + i * ds;
        sample(v, rx[k], ry[k], s, unit);
        const half = ds / (-2 * v.z);
        sample(v, rx[k] + half * v.x, ry[k] + half * v.y, s + ds / 2, unit);
        const dt = ds / -v.z;
        times[k + 1] = times[k] + dt;
        rx[k + 1] = rx[k] + dt * v.x; ry[k + 1] = ry[k] + dt * v.y;
      }
    }
  }
  function place(p, index, z, ground, initial, total = lanes.length) {
    const slot = index % lanes.length, lane = lanes[(slot * 37) % lanes.length];
    const start = lane.b * STRIDE;
    let x = rx[start], y = 0, distance = INLET;
    if (initial) {
      const count = Math.ceil((total - slot) / lanes.length);
      const moment = (Math.floor(index / lanes.length) + lane.phase % 1) / count;
      const age = moment * times[start + SLICES];
      let lo = 0, hi = SLICES;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (times[start + mid] <= age) lo = mid; else hi = mid;
      }
      const k = start + lo, f = (age - times[k]) / (times[k + 1] - times[k]);
      x = rx[k] + f * (rx[k + 1] - rx[k]);
      y = ry[k] + f * (ry[k + 1] - ry[k]);
      distance -= (lo + f) * ds;
    }
    p.x = x * lane.c - y * lane.s;
    p.y = ROTOR.y + x * lane.s + y * lane.c;
    if (p.y < ground) p.y = 2 * ground - p.y;
    p.z = z + distance;
  }
  return { prepare, place };
}
