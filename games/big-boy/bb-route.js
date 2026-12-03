import { BIG_BOY_SPECS } from './specs.js';
import { articulateTrack } from './bb-kinematics.js';

const { layout } = BIG_BOY_SPECS;
const mid = layout.rearEngine.midX;
export const ROUTE_PERIOD = 2016;
export const RIVER = 504,
  BRIDGE_HALF = 28,
  TURNOUT = 1008,
  TOWN = 1224,
  WATER_TOWER = 1193,
  SIDING_LENGTH = 728;
const period = ROUTE_PERIOD,
  step = 2;
const wrap = (v, n) => ((v % n) + n) % n;
export const stationOffset = (s, station) => wrap(s - station + period / 2, period) - period / 2;

// Paired easements have equal and opposite total turn. Each pair can have a
// different radius, tangent length and transition without a kink at the seam.
export function createRailway(seed = 4014) {
  const radius = 150 + (((Math.imul(seed, 1664525) + 1013904223) >>> 0) % 161);
  const bends = [];
  for (const [first, second, sign, ramp, arc, r] of [
    [30, 230, 1, 24, 52, radius],
    [626, 843, -1, 36, 76, radius + 68]
  ]) {
    const sweep = (ramp + arc) / r;
    for (const [start, direction, yaw] of [
      [first, sign, 0],
      [second, -sign, sign * sweep]
    ])
      bends.push({ start, direction, yaw, ramp, arc, r, sweep });
  }
  const integral = (t) => t ** 3 - 0.5 * t ** 4;
  function bearing(s) {
    const t = wrap(s, period);
    let yaw = 0;
    for (const bend of bends) {
      const { start, direction, ramp, arc, r, sweep } = bend;
      const u = t - start,
        end = 2 * ramp + arc;
      if (u <= 0) break;
      if (u >= end) {
        yaw = bend.yaw + direction * sweep;
        continue;
      }
      const f = Math.min(1, u / ramp, (end - u) / ramp);
      const turn =
        u < ramp
          ? (ramp * integral(f)) / r
          : u > ramp + arc
            ? sweep - (ramp * integral(f)) / r
            : (u - ramp / 2) / r;
      return { yaw: bend.yaw + direction * turn, curvature: (direction * f * f * (3 - 2 * f)) / r };
    }
    return { yaw, curvature: 0 };
  }
  function advance(p, s, h) {
    const a = bearing(s).yaw,
      b = bearing(s + h / 2).yaw,
      c = bearing(s + h).yaw;
    return {
      x: p.x + (h / 6) * (Math.cos(a) + 4 * Math.cos(b) + Math.cos(c)),
      z: p.z - (h / 6) * (Math.sin(a) + 4 * Math.sin(b) + Math.sin(c))
    };
  }
  const nodes = [{ x: 0, z: 0 }];
  for (let s = 0; s < period; s += step) nodes.push(advance(nodes.at(-1), s, step));
  function sample(s) {
    const t = wrap(s, period);
    // A sub-ulp negative station can wrap to exactly zero. Use the same
    // rounded remainder to select its period or the position jumps a whole period.
    const n = Math.round((s - t) / period);
    const j = Math.floor(t / step);
    const p = advance(nodes[j], j * step, t - j * step);
    return { x: p.x + n * nodes.at(-1).x, z: p.z + n * nodes.at(-1).z, ...bearing(s) };
  }
  function frame(s) {
    const origin = sample(s),
      co = Math.cos(origin.yaw),
      si = Math.sin(origin.yaw);
    function local(p) {
      const dx = p.x - origin.x,
        dz = p.z - origin.z;
      return { x: dx * co - dz * si, z: dx * si + dz * co, yaw: p.yaw - origin.yaw, curvature: p.curvature };
    }
    return { origin, local, at: (offset) => local(sample(s + offset)) };
  }
  return { sample, frame, radius };
}
// Driving, scrolling and the single-step button share physical seconds.
export function simulationDelta(wallSeconds, state, singleStep = false) {
  if (singleStep) return 0.035;
  return state.paused ? 0 : wallSeconds * state.timeScale;
}

export function createJourney(railway = createRailway()) {
  let distance = 0,
    cached;
  function position() {
    if (cached) return cached;
    const frame = railway.frame(distance);
    const trackPoint = (x) => {
      const p = frame.at(x - mid);
      p.x += mid;
      return p;
    };
    const f = layout.frontEngine.midX,
      hinge = layout.hingeX,
      length = f - hinge;
    let station = f;
    for (let i = 0; i < 3; i++) {
      const p = trackPoint(station);
      station += length - Math.hypot(p.x - hinge, p.z);
    }
    const p = trackPoint(station);
    const k = frame.origin.curvature;
    const tenderCenter = trackPoint(layout.boiler.tenderFrontX - layout.tender.fixedAxles[2]);
    cached = {
      ...articulateTrack(trackPoint, Math.atan2(-p.z, p.x - hinge), k),
      distance,
      frame,
      railway,
      tenderCurvature: tenderCenter.curvature,
      tenderCenter
    };
    return cached;
  }
  return {
    advance(speed, dt, stand) {
      if (!stand && speed * dt !== 0) {
        distance += speed * dt;
        cached = null;
      }
      return position();
    },
    setStation(metres) {
      if (!Number.isFinite(metres)) return;
      distance = metres;
      cached = null;
    },
    visitCurve() {
      distance = Math.floor(distance / period) * period + 78;
      cached = null;
    },
    get distance() {
      return distance;
    }
  };
}
