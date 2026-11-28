import { LENGTH, JUMP, clamp, wrap, racingLine, forkShape, constrainLane } from './pod-course.js?v=0.2.0';
export const baseSpeed = lap => 74 + Math.min(36, (lap - 1) * 5);
const PACE = [0.966, 1.008, 1.045];
export function createRivals(distance = 0) {
  return PACE.map((pace, i) => ({
    distance: distance + 10 + i * 8, u: (i - 1) * 3.6, speed: 74, y: 0, pace,
    side: i === 1 ? 1 : -1, phase: i * 2.13, contact: 0, push: 0, drag: 0, passCooldown: 0, ahead: true
  }));
}

export function pilotLine(s, side, phase, layout) {
  const safe = racingLine(s, side);
  let spread = 3.2;
  for (let i = 0; i < layout.rocks.length; i++) {
    const d = Math.abs(layout.rocks[i].s - s);
    if (d < 55)
      spread = Math.min(spread, 0.42 + 2.78 * clamp((d - 9) / 46, 0, 1));
  }
  return constrainLane(s, safe + Math.sin(s * 0.013 + phase) * spread, side);
}

export function stepRival(r, dt, playerDistance, layout) {
  const lap = Math.max(1, 1 + Math.floor(r.distance / LENGTH));
  const rubber = clamp((playerDistance - r.distance) * 0.035, -7, 7);
  r.passCooldown = Math.max(0, r.passCooldown - dt);
  r.contact = Math.max(0, r.contact - dt);
  r.drag = Math.max(0, r.drag - dt * 4);
  const speed = baseSpeed(lap) * r.pace + rubber - r.drag;
  r.speed += (speed - r.speed) * Math.min(1, dt * 2.5);
  r.distance += dt * r.speed * (1 + (r.side > 0 ? 0.065 * forkShape(wrap(r.distance)) : 0));
  const s = wrap(r.distance);
  const line = pilotLine(s, r.side, r.phase, layout);
  r.push *= Math.exp(-dt * 4);
  r.u = constrainLane(s, line + r.push, r.side);
  const airTime = (s - JUMP.lip) / Math.max(JUMP.minSpeed, r.speed);
  r.y = airTime > 0 ? Math.max(0, airTime * (JUMP.lift - JUMP.gravity * airTime / 2)) : 0;
}

export function positionOf(distance, rivals) {
  let p = 1;
  for (let i = 0; i < rivals.length; i++)
    if (rivals[i].distance > distance)
      p++;
  return p;
}
