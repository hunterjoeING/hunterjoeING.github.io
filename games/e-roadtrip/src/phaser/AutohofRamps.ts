import { cityTravelLaneSpans } from '../sim/MappedCity';
import type { Point } from './CityCollision';
import type { AutohofLook, Rect } from './PlaceStyles';

const HALF_LANE = 25;
const RING_RADIUS = 70;
export const MOTORWAY_TRUCK_OFFSET = 48;

// The painter and tyre checks share the same four-pixel scan lines, including the grass noses.
function bands(polygon: Point[]): Rect[] {
  const surface: Rect[] = [];
  const ys = polygon.map(p => p.y);
  const bottom = Math.max(...ys);
  for (let y = 4 * Math.floor(Math.min(...ys) / 4); y < bottom; y += 4) {
    const mid = y + 2;
    const xs: number[] = [];
    polygon.forEach((p, i) => {
      const q = polygon[(i + 1) % polygon.length];
      if ((p.y > mid) !== (q.y > mid)) xs.push(p.x + (q.x - p.x) * (mid - p.y) / (q.y - p.y));
    });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const x = Math.round(xs[i]), w = Math.round(xs[i + 1]) - x;
      if (w > 0) surface.push({ x, y, w, h: 4 });
    }
  }
  return surface;
}

function margin(points: Point[], offset: number): Point[] {
  return points.map((p, i) => {
    const a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    return { x: p.x - offset * (b.y - a.y) / length, y: p.y + offset * (b.x - a.x) / length };
  });
}

// Append a cubic with the current end point as its origin.
function bend(path: Point[], a: Point, b: Point, end: Point) {
  const start = path[path.length - 1];
  for (let i = 1; i < 12; i++) {
    const t = i / 12, u = 1 - t;
    path.push({
      x: u ** 3 * start.x + 3 * u * u * t * a.x + 3 * u * t * t * b.x + t ** 3 * end.x,
      y: u ** 3 * start.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t ** 3 * end.y
    });
  }
  path.push(end);
}

export function layoutAccessRoad(look: AutohofLook, w: number, h: number, gates: Point[]) {
  const side = look.motorwaySide;
  const vertical = side === 'east' || side === 'west';
  const length = vertical ? h : w;
  const drivesOnLeft = look.country === 'UK';
  // s increases downstream on the forecourt side of the motorway, d points inland.
  const at = (s: number, d: number): Point => {
    const t = drivesOnLeft ? length - s : s;
    switch (side) {
      case 'north': return { x: t, y: 120 + d };
      case 'south': return { x: w - t, y: h - 120 - d };
      case 'west': return { x: 120 + d, y: h - t };
      case 'east': return { x: w - 120 - d, y: t };
    }
  };
  const origin = at(0, 0);
  const motorway = vertical ? { x: origin.x - 66, y: 0, w: 132, h }
    : { x: 0, y: origin.y - 66, w, h: 132 };
  const along = (p: Point) => vertical ? Math.abs(p.y - origin.y) : Math.abs(p.x - origin.x);
  const [inS, outS] = gates.map(along).sort((a, b) => a - b);
  const depth = vertical ? Math.abs(gates[0].x - origin.x) : Math.abs(gates[0].y - origin.y);
  const mid = (inS + outS) / 2;
  const polar = (s: number, d: number, radius: number, angle: number) =>
    at(s + radius * Math.cos(angle), d + radius * Math.sin(angle));
  const ringPoint = (i: number, radius = RING_RADIUS) => polar(mid, 227, radius, Math.PI - i * Math.PI / 16);
  const ring = look.roundabout ? Array.from({ length: 33 }, (_, i) => ringPoint(i)) : [];
  const circle = look.roundabout ? at(mid, 227) : undefined;
  // A trailer sweeps wider than a car where the link meets the circle.
  const circleHalfLane = look.truckCapacity ? 35 : HALF_LANE;
  const kind = circle ? 'roundabout' : look.building === 'bridge' ? 'bridge' : look.loopRamp ? 'loop' : 'classic';

  // Construct each ramp from its motorway end. Reverse the merge ramp for travel.
  const ramp = (inbound: boolean) => {
    const gateS = inbound ? inS : outS;
    const sign = inbound ? 1 : -1;
    const start = inbound ? 34 : length - 34;
    const local = (u: number, d: number) => at(start + sign * u, d);
    const path = [local(0, MOTORWAY_TRUCK_OFFSET)];
    bend(path, local(66, MOTORWAY_TRUCK_OFFSET), local(132, 86), local(198, 86));
    const parallel = [path[path.length - 1], local(322, 86)];
    const departureIndex = path.length;
    path.push(parallel[1]);
    const nose = start + sign * 322;
    const gate = at(gateS, depth);
    if (circle) {
      const join = mid - sign * RING_RADIUS;
      bend(path, at(nose + sign * 125, 86), at(join, 140), at(join, 227));
    } else if (inbound && kind === 'loop') {
      const loopS = gateS + 92;
      bend(path, at(nose + 75, 86), at(loopS - 82, 136), at(loopS, 136));
      for (let i = 1; i <= 16; i++) path.push(polar(loopS, 217, 81, (i / 16 - 0.5) * Math.PI));
      bend(path, at(loopS - 71, 298), at(gateS, depth - 63), gate);
    } else {
      bend(path, at(nose + sign * (Math.abs(gateS - nose) * 0.66), 86),
        at(gateS, depth - 110), gate);
    }
    // Follow the actual motorway-facing shoulder so the planted wedge never narrows a lane.
    const depthOf = (p: Point) => vertical ? Math.abs(p.x - origin.x) : Math.abs(p.y - origin.y);
    const plus = margin(path, HALF_LANE + 4), minus = margin(path, -HALF_LANE - 4);
    const shoulder = depthOf(plus[departureIndex]) < depthOf(minus[departureIndex]) ? plus : minus;
    const edge: Point[] = [];
    const hatches: Point[][] = [];
    for (let i = departureIndex + 1; i < shoulder.length; i++) {
      const p = shoulder[i], d = depthOf(p);
      if (d <= 68) continue;
      const s = along(p);
      if (!edge.length) {
        const prev = shoulder[i - 1], prevD = depthOf(prev);
        const tip = along(prev) + (s - along(prev)) * (68 - prevD) / (d - prevD);
        edge.push(at(tip, 68));
      }
      const limit = circle ? 122 : 152;
      if (d >= limit) {
        const prev = shoulder[i - 1], prevD = depthOf(prev);
        const end = along(prev) + (s - along(prev)) * (limit - prevD) / (d - prevD);
        edge.push(at(end, limit), at(end, 68));
        break;
      }
      edge.push(p);
      if (d < 132) hatches.push([at(s, 68), at(s + sign * 8, d - 2)]);
      if (i === shoulder.length - 1) {
        edge.push(at(s, 68));
        break;
      }
    }
    return { path: inbound ? path : path.reverse(), gore: bands(edge), hatches, parallel, departureIndex, nose, gate };
  };
  const off = ramp(true), on = ramp(false);
  const entryLink = circle ? [ringPoint(2)] : [];
  const exitLink = circle ? [on.gate] : [];
  if (circle) {
    bend(entryLink, at(mid - 43, 310), at(inS, depth - 54), off.gate);
    bend(exitLink, at(outS, depth - 54), at(mid + 43, 310), ringPoint(14));
  }
  const inbound = [...off.path, ...ring.slice(1, 3), ...entryLink.slice(1)];
  const outbound = [...exitLink, ...ring.slice(15, 16), ...on.path];
  const strips = [off.path, on.path, entryLink, exitLink].filter(path => path.length).map(path => {
    // Overlap the adjoining surface across the scan-line boundary at each junction.
    const extend = (p: Point, q: Point) => {
      const apronEnd = p === off.gate || p === on.gate;
      const scale = (apronEnd ? 30 : 5) / Math.hypot(p.x - q.x, p.y - q.y);
      return { x: p.x + (p.x - q.x) * scale, y: p.y + (p.y - q.y) * scale };
    };
    const joined = [extend(path[0], path[1]), ...path, extend(path[path.length - 1], path[path.length - 2])];
    const halfWidth = path === entryLink || path === exitLink ? circleHalfLane : HALF_LANE;
    const left = margin(joined, halfWidth), right = margin(joined, -halfWidth);
    return { left, right, paving: bands([...left, ...right.slice().reverse()]) };
  });
  const paving = strips.flatMap(strip => strip.paving);
  const island = circle ? bands(ring.map((_, i) => ringPoint(i, RING_RADIUS - circleHalfLane))) : [];
  if (circle) {
    paving.push(...bands([...ring.map((_, i) => ringPoint(i, RING_RADIUS + circleHalfLane)),
      ...ring.map((_, i) => ringPoint(i, RING_RADIUS - circleHalfLane)).reverse()]));
  }
  const lanes = cityTravelLaneSpans([
    ...[off.path, on.path, entryLink, exitLink, ring].map(points => ({ points, laneOffset: 0, oneWay: true })),
    { points: [at(0, 0), at(length, 0)], laneOffset: 26 }
  ], drivesOnLeft);
  const [straight, end] = off.parallel;
  const rot = Math.atan2(end.x - straight.x, straight.y - end.y);
  const pose = (u: number) => ({ x: straight.x + u * Math.sin(rot), y: straight.y - u * Math.cos(rot), rot });
  return { motorway, vertical, length, at, kind, strips, paving, ring, island, circle, off, on,
    inbound, outbound, lanes, spawn: pose(62), previewPoint: pose(85) };
}
