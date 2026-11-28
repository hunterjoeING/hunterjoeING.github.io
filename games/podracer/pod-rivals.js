import { LENGTH, JUMP, clamp, wrap, racingLine, forkShape, constrainLane, halfWidth } from './pod-course.js?v=0.2.0';
export const baseSpeed = lap => 74 + 9 * clamp(lap - 1, 0, 2);
const PACE = [0.978, 1.008, 1.027];
export function createRivals(distance) {
  return PACE.map((pace, i) => ({
    distance: distance === undefined ? 0 : distance + 7 + i * 8,
    u: distance === undefined ? [-5.2, 5.2, 10.4][i] : (i - 1)*4.1,
    speed: 74, y: 0, pace,
    side: i === 1 ? 1 : -1, phase: i * 2.13, lateralVel: 0, shield: 100, hull: 0, hullLeft: 0, hullRight: 0,
    finishTime: null, previousDistance: 0, coastDistance: 0, retired: false, passCooldown: 0, ahead: true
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

export function trafficSpeed(driver, other, line, targetSpeed) {
  const gap = other.distance - driver.distance;
  if (other.retired || other.finishTime != null || gap <= 0 || gap > 37 || Math.abs(other.y - driver.y) > 1.65)
    return targetSpeed;
  const nextOtherU = other.u + other.lateralVel * .20;
  const nextOwnU = driver.u + driver.lateralVel * .20;
  const separation = Math.min(Math.abs(other.u-driver.u), Math.abs(nextOtherU-nextOwnU), Math.abs(nextOtherU-line));
  if (separation > 4.1) return targetSpeed;
  return Math.min(targetSpeed, Math.max(24, other.speed + (gap - 13)*.87));
}

export function stepRival(r, dt, playerDistance, layout, pilot, rivals) {
  const lap = Math.max(1, 1 + Math.floor(r.distance / LENGTH));
  const s = wrap(r.distance);
  if (r.retired || r.finishTime != null) {
    r.speed *= Math.exp(-dt * (r.retired ? 1.65 : 1.2));
    r.coastDistance += r.speed * dt;
    r.y = Math.max(0, r.y - dt * 6);
    if (r.retired && !(s > JUMP.lip - 30 && s < JUMP.end + 15)) {
      const shoulder = (Math.sign(r.u) || r.side) * (halfWidth(wrap(r.distance + r.coastDistance)) + .85);
      r.u += clamp(shoulder-r.u, -6*dt, 6*dt);
    }
    return;
  }
  const rubber = clamp((playerDistance - r.distance) * .025, -5, 5);
  r.passCooldown = Math.max(0, r.passCooldown - dt);
  let targetSpeed = baseSpeed(lap) * r.pace + rubber, aim = pilotLine(s, r.side, r.phase, layout);
  if (dt && pilot) {
    targetSpeed = trafficSpeed(r, pilot, aim, targetSpeed);
    for (const other of rivals)
      if (other !== r) targetSpeed = trafficSpeed(r, other, aim, targetSpeed);
    if (targetSpeed < r.speed - 5) {
      const ahead = wrap(r.distance + 18);
      const safe = racingLine(ahead, r.side);
      const alternative = constrainLane(ahead, safe + r.side * 3.9, r.side);
      if (layout.rocks.every(b => Math.abs(ahead-b.s) > 25 || Math.abs(alternative-b.u) > b.radius + 2.3))
        aim = alternative;
    }
  }
  // Keep the staggered grid separated until distinct longitudinal gaps open.
  if (r.distance < 50 && pilot) {
    const grid = r.pace < 1 ? -5.2 : r.pace < 1.02 ? 5.2 : 10.4;
    aim += (grid - aim) * clamp((50-r.distance)/24,0,1);
  }
  if (s > JUMP.lip - 90 && s < JUMP.end) targetSpeed = Math.max(targetSpeed, JUMP.minSpeed + 2);
  r.speed += (targetSpeed - r.speed) * Math.min(1, dt * (targetSpeed < r.speed ? 4.7 : 2.5));
  r.distance += dt * r.speed * (1 + (r.side > 0 ? .065 * forkShape(s) : 0));
  const next = wrap(r.distance);
  if (pilot && dt) {
    const steer = clamp((aim - r.u) * 7, -17, 17);
    r.lateralVel += (steer - r.lateralVel) * Math.min(1, dt * 7);
    r.u = constrainLane(next, r.u + r.lateralVel * dt, r.side);
  } else {
    r.u = pilotLine(next, r.side, r.phase, layout);
  }
  const airTime = (next - JUMP.lip) / Math.max(JUMP.minSpeed, r.speed);
  r.y = airTime > 0 ? Math.max(0, airTime * (JUMP.lift - JUMP.gravity * airTime / 2)) : 0;
}

export function positionOf(distance, rivals) {
  let p = 1;
  for (let i = 0; i < rivals.length; i++)
    if (!rivals[i].retired && rivals[i].distance > distance)
      p++;
  return p;
}
