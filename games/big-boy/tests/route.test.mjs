import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRailway, createJourney, simulationDelta, ROUTE_PERIOD } from '../bb-route.js';
import { BigBoyPhysics } from '../bb-physics.js';
import { BIG_BOY_SPECS } from '../specs.js';
const { track, wheels } = BIG_BOY_SPECS;

test('Survey repeats deterministically, joining the straights, easements and arcs in both directions', () => {
  const rail = createRailway(),
    copy = createRailway(),
    other = createRailway(43),
    h = 0.0001;
  assert.notEqual(rail.radius, other.radius);
  assert.ok(Math.abs(ROUTE_PERIOD - 2000) <= 200);
  for (let s = -ROUTE_PERIOD; s <= ROUTE_PERIOD; s += 0.5) {
    const p = rail.sample(s),
      left = rail.sample(s - h),
      right = rail.sample(s + h);
    assert.deepEqual(p, copy.sample(s));
    assert.equal(p.curvature, rail.sample(s + ROUTE_PERIOD).curvature);
    assert.ok(Math.abs(p.curvature) <= 1 / track.demoCurveRadius);
    assert.ok(Math.abs(p.curvature) <= 1 / rail.radius);
    assert.ok(Math.abs(left.curvature - right.curvature) < 1e-6);
    assert.ok(Math.abs((right.yaw - left.yaw) / (2 * h) - p.curvature) < 1e-7);
    assert.ok(Math.abs((right.x - left.x) / (2 * h) - Math.cos(p.yaw)) < 1e-6);
    assert.ok(Math.abs((right.z - left.z) / (2 * h) + Math.sin(p.yaw)) < 1e-6);
  }
  for (const boundary of [-ROUTE_PERIOD, 0, ROUTE_PERIOD]) {
    const centre = rail.sample(boundary);
    for (const epsilon of [-9e-14, -2e-15, 2e-15, 9e-14]) {
      const p = rail.sample(boundary + epsilon);
      assert.ok(Math.hypot(p.x-centre.x,p.z-centre.z) < 1e-10);
    }
  }
  const trip = createJourney(rail);
  trip.visitCurve();
  const art = trip.advance(0, 0, false);
  assert.ok(Math.abs(art.frontYaw) > 0.01);
  assert.equal(art.frame.origin.curvature, 1 / rail.radius);
});

test('Ten seconds of signed route distance agree with the powered rear drivers to one millimetre', () => {
  const controls = {paused: false, timeScale: .65};
  assert.equal(simulationDelta(.30,controls),.30*.65);
  assert.equal(simulationDelta(.30,{...controls,paused:true}),0);
  assert.equal(simulationDelta(.30,{...controls,paused:true},true),.035);
  for (const [speed, cut] of [
    [15, 0.55],
    [-7, -0.6],
    [0, 0]
  ]) {
    const physics = new BigBoyPhysics(),
      trip = createJourney();
    physics.speedMs = speed;
    physics.cutoff = cut;
    const angle = physics.rearCrankAngle;
    const scaledFrame = simulationDelta(1/60,controls);
    for (let t = 0; t < 10; t += scaledFrame) {
      const dt = Math.min(scaledFrame, 10 - t);
      const telem = physics.step(dt, { rollerStand: false });
      trip.advance(telem.speedMs, dt, false);
    }
    const distance = (physics.rearCrankAngle - angle) * wheels.driverRadius;
    assert.ok(Math.abs(trip.distance - distance) < 0.001);
    assert.equal(Math.sign(trip.distance), Math.sign(speed));
    const s = trip.distance;
    trip.advance(speed, 0, false);
    trip.advance(0, 1, false);
    trip.advance(speed, 1, true);
    assert.equal(trip.distance, s);
    trip.advance(speed, 0.035, false);
    assert.ok(Math.abs(trip.distance - s - 0.035 * speed) < 1e-10);
  }
});
