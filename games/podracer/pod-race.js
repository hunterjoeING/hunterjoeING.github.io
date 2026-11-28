import { LENGTH, JUMP, wrap } from './pod-course.js?v=0.2.0';
export const GATES = [720, 1920, 3000, LENGTH];
export const BEST_KEY = 'podracer_best_lap_v2';
export function loadBest(storage) {
  try {
    const v = JSON.parse(storage.getItem(BEST_KEY));
    if (Number.isFinite(v?.time) && v.time > 0 && Array.isArray(v.splits) &&
      v.splits.length === GATES.length && v.splits.every((n, i) => Number.isFinite(n) && n > (v.splits[i - 1] || 0)) && v.splits.at(-1) === v.time)
      return v;
  }
  catch { /* Missing or private storage. */ }
  return null;
}

export class RaceClock {
  constructor(best) {
    this.best = best;
    this.elapsed = this.lastSplit = this.next = 0;
    this.splits = [];
    this.valid = true;
  }

  seek(s) {
    this.valid = false;
    this.next = GATES.findIndex(g => g > wrap(s));
  }
  // Interpolate the exact crossing time inside a simulation tick.
  advance(from, to, dt, onGate) {
    let start = from, rest = dt;
    while (start < to) {
      const gate = Math.floor(start / LENGTH) * LENGTH + GATES[this.next];
      if (to < gate)
        break;
      const part = dt * (gate - start) / (to - from);
      this.elapsed += part;
      rest -= part;
      const index = this.next, finish = index === GATES.length - 1;
      const sector = this.elapsed - this.lastSplit;
      const delta = this.best && this.valid ? this.elapsed - this.best.splits[index] : null;
      this.lastSplit = this.elapsed;
      this.splits.push(this.elapsed);
      const record = finish && this.valid && (!this.best || this.elapsed < this.best.time);
      if (record)
        this.best = { time: this.elapsed, splits: this.splits.slice() };
      onGate({ index, finish, record, time: this.elapsed, sector, delta, fraction: (gate - from) / (to - from) });
      this.next++;
      if (finish) {
        this.elapsed = this.lastSplit = this.next = 0;
        this.splits.length = 0;
        this.valid = true;
      }
      start = gate;
    }
    this.elapsed += rest;
  }
}

export function startFlight(speed) {
  return { speed, time: 0 };
}

export function stepFlight(flight, dt, out) {
  flight.time += dt;
  const t = flight.time;
  out.s = JUMP.lip + flight.speed * t;
  out.y = t * (JUMP.lift - JUMP.gravity * t / 2);
  if (out.y > 0)
    return 'air';
  out.y = 0;
  if (flight.speed >= JUMP.minSpeed)
    return 'land';
  out.s = JUMP.end + 3;
  out.shield = Math.max(1, out.shield - 25);
  return 'respawn';
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds))
    return '–';
  const ms = Math.floor(Math.max(0, seconds) * 1000);
  return Math.floor(ms / 60000) + ':' + String(Math.floor(ms / 1000) % 60).padStart(2, '0') +
    ',' + String(ms % 1000).padStart(3, '0');
}

export const newScoreRun = scores => scores?.newRunId('podracer') ?? null;
export function recordScore(scores, runId, points, lap, position, speed) {
  const finalScore = Math.round(points);
  if (finalScore <= 0)
    return;
  scores?.record('podracer', finalScore, finalScore.toLocaleString('de-DE') + ' Pkt · R' + lap + ' · P' + position, false, { runId, meta: { laps: lap, topSpeed: Math.round(speed) } });
}
