import { BIG_BOY_SPECS } from './specs.js';
import { articulateTrack } from './bb-kinematics.js';

const { layout } = BIG_BOY_SPECS;
const mid = layout.rearEngine.midX;
const cell = 160,
  period = 4 * cell,
  step = 2;
const wrap = (v, n) => ((v % n) + n) % n;

// Four mirrored bends end parallel to the next period. Integral of the
// smoothstep curvature gives the tangent; integrate that unit tangent by
// Simpson quadrature, cached every two metres (including negative stations).
export function createRailway(seed = 4014) {
  const radius = 150 + (((Math.imul(seed, 1664525) + 1013904223) >>> 0) % 161);
  const ramp = 24,
    plateau = 52,
    end = 2 * ramp + plateau,
    sweep = (ramp + plateau) / radius;
  const ease = (t) => t * t * (3 - 2 * t);
  const integral = (t) => t ** 3 - 0.5 * t ** 4;
  function bearing(s) {
    const t = wrap(s, period),
      i = Math.floor(t / cell);
    const u = t - i * cell - 30,
      sign = [1, -1, -1, 1][i];
    let turn = 0,
      k = 0;
    if (u >= end) turn = sweep;
    else if (u >= end - ramp) {
      const v = (end - u) / ramp;
      turn = sweep - (ramp * integral(v)) / radius;
      k = ease(v);
    } else if (u >= ramp) {
      turn = (u - ramp / 2) / radius;
      k = 1;
    } else if (u > 0) {
      turn = (ramp * integral(u / ramp)) / radius;
      k = ease(u / ramp);
    }
    return { yaw: (i === 1 ? sweep : i === 3 ? -sweep : 0) + sign * turn, curvature: (sign * k) / radius };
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
    // rounded remainder to select its period or the position jumps 632 m.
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
      return { x: dx * co - dz * si, z: dx * si + dz * co, yaw: p.yaw - origin.yaw };
    }
    return { origin, local, at: (offset) => local(sample(s + offset)) };
  }
  return { sample, frame, radius };
}
// Driving, scrolling and the single-step button share physical seconds.
export function simulationDelta(wallSeconds, state, singleStep = false) {
  if (singleStep) return .035;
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
      distance, frame, railway, tenderCenter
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
    visitCurve() {
      distance = Math.floor(distance / period) * period + 78;
      cached = null;
    },
    get distance() {
      return distance;
    }
  };
}
