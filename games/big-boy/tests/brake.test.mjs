import test from 'node:test';
import assert from 'node:assert/strict';
import { BigBoyPhysics } from '../bb-physics.js';
import { createJourney } from '../bb-route.js';
import { BIG_BOY_SPECS } from '../specs.js';
import { BIG_BOY_PARTS, BIG_BOY_TOUR_STEPS } from '../bb-data.js';
function coast(speed, notch, independent = 0) {
  const p = new BigBoyPhysics();
  p.speedMs = speed;
  p.throttle = 0;
  p.cutoff = 0;
  p.brake.notch = notch;
  p.brake.independent = independent;
  return p;
}
test('Full-service stop from 60 mph is monotone, finite, and measured along the wheel path', () => {
  const p = coast(60 * 0.44704, 3),
    trip = createJourney(),
    angle = p.rearCrankAngle;
  let speed = p.speedMs,
    elapsed = 0;
  while (speed > 0 && elapsed < 100) {
    const t = p.step(0.04);
    assert.ok(t.speedMs >= 0 && t.speedMs <= speed);
    speed = t.speedMs;
    trip.advance(speed, 0.04, false);
    elapsed += 0.04;
  }
  assert.equal(speed, 0);
  assert.ok(p.brake.distance > 255 && p.brake.distance < 565);
  assert.ok(Math.abs(trip.distance - p.brake.distance) < 0.001);
  assert.ok(Math.abs((p.rearCrankAngle - angle) * BIG_BOY_SPECS.wheels.driverRadius - trip.distance) < 0.001);
  assert.equal(p.step(2).speedMs, 0);
});
test('Train pipe propagates to the tender; independent application leaves it charged and the tender released', () => {
  const a = coast(22, 3),
    b = coast(22, 1, 1);
  a.step(0.25);
  assert.ok(a.brake.pipe < a.brake.tailPipe && a.brake.engineBar > a.brake.tenderBar);
  for (let i = 0; i < 60; i++) {
    a.step(0.1);
    b.step(0.1);
  }
  assert.ok(a.speedMs < b.speedMs);
  assert.ok(a.brake.tenderBar > 3.4);
  assert.equal(b.brake.pipe, 5);
  assert.equal(b.brake.tenderBar, 0);
  assert.ok(b.brake.engineBar > 3.5);
  a.brake.notch = 0;
  b.brake.independent = 0;
  let pumping = false;
  for (let i = 0; i < 160; i++) {
    a.step(0.1);
    b.step(0.1);
    pumping ||= a.brake.pumping;
  }
  assert.ok(pumping);
  assert.ok(a.brake.pipe > 4.99 && a.brake.tenderBar < 0.004 && b.brake.engineBar < 0.004);
});
test('Pause freezes brake air; rollers do not accumulate stopping distance; braking opposes reverse travel and traction', () => {
  const p = coast(-12, 3);
  assert.equal(p.step(0).brake.pipe, 5);
  p.step(0.1, { rollerStand: true });
  assert.equal(p.brake.distance, 0);
  for (let i = 0; i < 800; i++) assert.ok(p.step(0.035).speedMs <= 0);
  assert.equal(p.speedMs, 0);
  p.throttle = 0.2;
  p.cutoff = 0.35;
  assert.equal(p.step(0.1).speedMs, 0);
  const a = coast(10, 3),
    b = coast(10, 3);
  b.throttle = 0.9;
  b.cutoff = 0.75;
  for (let i = 0; i < 40; i++) {
    a.step(0.1);
    b.step(0.1);
  }
  assert.ok(b.speedMs > a.speedMs);
});
test('Tour adds brake demonstration and footplate after the original eighth station', () => {
  assert.equal(BIG_BOY_TOUR_STEPS[7].id, 'quartering_beat');
  assert.deepEqual(
    BIG_BOY_TOUR_STEPS.slice(8).map((s) => s.id),
    ['crew', 'automatic_brake', 'generator', 'tender']
  );
  for (const step of BIG_BOY_TOUR_STEPS) assert.ok(BIG_BOY_PARTS.some((p) => p.id === step.partId));
});
