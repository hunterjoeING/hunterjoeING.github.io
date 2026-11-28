import { LENGTH, clamp } from './pod-course.js?v=0.2.0';
export const GHOST_KEY = 'podracer_ghost_v2';
const HZ = 10, MAX_SAMPLES = 1800, MAX_BYTES = 32768;
// Fixed-rate, decimetre-quantized triples. The first and final points sit on the timing line.
export class GhostRecorder {
  constructor() { this.data = new Int16Array(MAX_SAMPLES * 3); this.reset(); }
  reset(u = 0, y = 0) {
    this.count = 0;
    this.overflow = false;
    this.prevTime = this.prevS = 0;
    this.prevU = u;
    this.prevY = y;
    this.add(0, u, y);
  }

  add(s, u, y) {
    if (this.count >= MAX_SAMPLES) {
      this.overflow = true;
      return;
    }
    const i = this.count++ * 3;
    this.data[i] = Math.round(clamp(s, 0, LENGTH) * 5);
    this.data[i + 1] = Math.round(u * 10);
    this.data[i + 2] = Math.round(y * 10);
  }

  sample(time, s, u, y) {
    while (!this.overflow && this.count / HZ <= time) {
      const f = clamp((this.count / HZ - this.prevTime) / (time - this.prevTime || 1), 0, 1);
      this.add(this.prevS + (s - this.prevS) * f, this.prevU + (u - this.prevU) * f, this.prevY + (y - this.prevY) * f);
    }
    this.prevS = s;
    this.prevU = u;
    this.prevY = y;
    this.prevTime = time;
  }

  finish(time, u, y) {
    this.sample(time, LENGTH, u, y);
    if (this.overflow)
      return null;
    if (time - (this.count - 1) / HZ > 1e-10)
      this.add(LENGTH, u, y);
    else
      this.data[(this.count - 1) * 3] = LENGTH * 5;
    if (this.overflow)
      return null;
    const ghost = { time, points: Array.from(this.data.subarray(0, this.count * 3)) };
    return JSON.stringify(ghost).length <= MAX_BYTES ? ghost : null;
  }
}

export function loadGhost(storage, best) {
  try {
    const raw = storage.getItem(GHOST_KEY);
    if (!best || !raw || raw.length > MAX_BYTES)
      return null;
    const ghost = JSON.parse(raw), p = ghost.points;
    if (ghost.time !== best.time || !Array.isArray(p) || p.length < 6 || p.length > MAX_SAMPLES * 3 ||
      p.length !== (Math.ceil(ghost.time * HZ - 1e-9) + 1) * 3 || p[0] !== 0 || p.at(-3) !== LENGTH * 5)
      return null;
    for (let i = 0; i < p.length; i += 3) {
      if (!Number.isInteger(p[i]) || p[i] < (p[i - 3] || 0) || p[i] > LENGTH * 5 ||
        !Number.isInteger(p[i + 1]) || Math.abs(p[i + 1]) > 250 ||
        !Number.isInteger(p[i + 2]) || Math.abs(p[i + 2]) > 200)
        return null;
    }
    return ghost;
  }
  catch {
    return null;
  }
}

export function replay(ghost, time, out) {
  if (!ghost || time < 0 || time > ghost.time)
    return false;
  const p = ghost.points, i = Math.min(Math.floor(time * HZ) * 3, p.length - 6);
  const t = clamp((time - i / (3 * HZ)) / (Math.min((i / 3 + 1) / HZ, ghost.time) - i / (3 * HZ) || 1), 0, 1);
  out.s = (p[i] + (p[i + 3] - p[i]) * t) / 5;
  out.u = (p[i + 1] + (p[i + 4] - p[i + 1]) * t) / 10;
  out.y = (p[i + 2] + (p[i + 5] - p[i + 2]) * t) / 10;
  return true;
}
