import test from 'node:test';
import assert from 'node:assert/strict';
import { Contacts, CONTACT, sweptContact } from '../pod-collide.js?v=0.2.0';
import { DAMAGE, damageStage, damageHull } from '../pod-damage.js?v=0.2.0';
import { Drive } from '../pod-drive.js?v=0.2.0&r=6';
import { createRivals, trafficSpeed, stepRival } from '../pod-rivals.js?v=0.2.0';

function driver(distance, u, speed) {
  return { distance, u, speed, y: 0, lateralVel: 0, shield: 100, hull: 0, hullLeft: 0, hullRight: 0 };
}

test('at 120 m/s and 10 FPS the swept hulls collide even when both sampled endpoints clear', () => {
  const a = driver(0, 0, 120), b = driver(6, 1, 0), events = [];
  const contacts = new Contacts((...args) => events.push(args));
  contacts.capture(a, [b]);
  a.distance += a.speed * .1;
  contacts.resolve(.1, a, [b]);
  assert.ok(a.lateralVel < 0);
  assert.equal(a.lateralVel, -b.lateralVel);
  assert.ok(a.speed < 90 && a.shield < b.shield);
  assert.ok(a.hullRight > 0 && a.hullLeft === 0 && b.hullLeft > 0);
  assert.equal(events.length, 1);
  assert.ok(events[0][0] < 6);
  assert.equal(sweptContact(6, 1, 4, -6, 1, 4), -1);
});

test('transverse hits slow both pods, pair cooldown and ongoing contact prevent repeated damage', () => {
  const a = driver(800, 0, 87), b = driver(801, 4, 87), hits = [];
  const pair = new Contacts((...args) => hits.push(args));
  a.lateralVel = 12;
  b.lateralVel = -12;
  pair.capture(a, [b]);
  a.u = .9;
  pair.resolve(.1, a, [b]);
  assert.ok(a.speed < 87 && b.speed === a.speed);
  assert.ok(a.shield < 100 && b.shield === a.shield);
  pair.capture(a, [b]);
  a.u = 1; b.u = 2;
  pair.resolve(CONTACT.cooldown + .1, a, [b]);
  assert.equal(hits.length, 1);
  pair.capture(a, [b]);
  b.u = 12;
  pair.resolve(.1, a, [b]);
  pair.capture(a, [b]);
  pair.resolve(.1, a, [b]);
  pair.capture(a, [b]);
  b.u = 2;
  pair.resolve(.1, a, [b]);
  assert.equal(hits.length, 2);
});

test('rival pairs can cause a DNF, and retired craft slow and coast away from traffic', () => {
  const a = driver(700, 0, 75), [b, c] = createRivals();
  Object.assign(b, driver(800, 0, 120), { shield: 5 });
  Object.assign(c, driver(806, 1, 54));
  const hits = [];
  const contacts = new Contacts((...args) => hits.push(args));
  contacts.capture(a, [b, c]);
  b.distance += 12;
  contacts.resolve(.1, a, [b, c]);
  assert.equal(hits.length, 1);
  assert.equal(hits[0][3], false);
  assert.equal(b.retired, true);
  assert.equal(b.shield, 0);
  const old = b.speed;
  stepRival(b, 1, a.distance, { rocks: [] });
  assert.ok(b.speed < old && b.coastDistance > 0 && Math.abs(b.u) >= 6);
  assert.ok(b.retirementDistance > 800 && b.retirementDistance < 806);
});

test('traffic braking overrides rubber-banding when a slower aligned pod is ahead', () => {
  const rear = driver(100, 0, 100), front = driver(111, 0, 71);
  assert.ok(trafficSpeed(rear, front, 0, 105) < front.speed);
  front.u = 8;
  assert.equal(trafficSpeed(rear, front, 0, 105), 105);
});

test('shield repair leaves hull wear intact and a new drive resets all damage', () => {
  const d = new Drive(11, null, null, () => { });
  assert.deepEqual([0, DAMAGE.scars, DAMAGE.bent, DAMAGE.critical, 1].map(damageStage), [0, 1, 2, 3, 3]);
  d.damage(8, true, -1);
  assert.equal(damageStage(d.hull), 1);
  assert.equal(d.hullRight, 0);
  damageHull(d, 30, 1);
  assert.equal(damageStage(d.hull), 2);
  d.gate({ finish: true, record: false, time: 50 });
  assert.equal(d.shield, 100);
  assert.equal(damageStage(d.hull), 2);
  damageHull(d, 55, 0);
  assert.equal(damageStage(d.hull), 3);
  const fresh = new Drive(11, null, null, () => { });
  assert.deepEqual([fresh.hull, fresh.hullLeft, fresh.hullRight], [0, 0, 0]);
});
