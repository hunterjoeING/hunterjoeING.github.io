import { LENGTH, clamp } from './pod-course.js?v=0.2.0';

export const LAPS = 3;
export const FINISH = LAPS * LENGTH;
export const ROLLOUT = 3.6;
export const FINISH_BONUS = [3000, 2000, 1200, 600];
export const RECORD_BONUS = 500;

export const DRIVERS = [
  { name: 'Pilot', color: 0x78e1ff },
  { name: 'Vega', color: 0xffaa29 },
  { name: 'Iona', color: 0x23c1b7 },
  { name: 'Rook', color: 0xcc536d }
];

export function crossingTime(from, to, time, dt) {
  return to >= FINISH ? time + dt * clamp((FINISH - from) / (to - from || 1), 0, 1) : null;
}

function compare(a, b) {
  if (a.dnf !== b.dnf) return a.dnf ? 1 : -1;
  if (a.dnf) return b.distance - a.distance;
  return a.time - b.time;
}

export function standings(drive, time) {
  const rows = [drive, ...drive.rivals].map((r, id) => {
    const dnf = r.retired || (id === 0 && drive.finishTime === null);
    const estimated = !dnf && r.finishTime === null;
    return {
      id, dnf: Boolean(dnf), estimated, distance: r.retirementDistance ?? r.distance,
      time: dnf ? null : r.finishTime ?? time + Math.max(0, FINISH - r.distance) / Math.max(45, r.speed)
    };
  });
  rows.sort(compare);
  rows.forEach((row, i) => { row.place = i + 1; });
  return rows;
}

export class ScoreRun {
  constructor(scores, debug) {
    this.scores = scores;
    this.enabled = !debug;
    this.runId = this.enabled ? scores?.newRunId('podracer') ?? null : null;
  }

  submit(state) {
    if (!this.enabled || !state.result) return;
    this.enabled = false;
    const points = Math.round(state.score);
    const { dnf, place, time } = state.result.player;
    const label = points.toLocaleString('de-DE') + ' Pkt · ' + (dnf ? 'DNF R' + state.lap : 'P' + place + ' · ' + LAPS + '/' + LAPS);
    this.scores?.record('podracer', points, label, false, {
      runId: this.runId,
      meta: { laps: state.lap, topSpeed: Math.round(state.topKmh), position: place, totalTime: time, dnf }
    });
  }
}
