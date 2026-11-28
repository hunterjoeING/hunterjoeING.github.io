import test from 'node:test';
import assert from 'node:assert/strict';
import { LENGTH, SECTIONS, POD_RADIUS, JUMP, sectionAt, halfWidth, elevation, overhang, wrap, islandRadius, islandCenter, racingLine, constrainLane } from '../pod-course.js?v=0.2.0';
import { makeLayout, fallHeight } from '../pod-layout.js?v=0.2.0';
import { createRivals, stepRival, baseSpeed } from '../pod-rivals.js?v=0.2.0';
test('seven contiguous sectors wrap through the timing line, including negative chase-camera distances', () => {
  assert.deepEqual(SECTIONS.map(s => s.type), ['open', 'slot', 'arches', 'cave', 'jump', 'fork', 'finish']);
  let end = 0;
  for (const sec of SECTIONS) {
    assert.equal(sec.s0, end);
    assert.equal(sectionAt(sec.s0), sec);
    assert.equal(sectionAt(sec.s1 - .01), sec);
    end = sec.s1;
  }
  assert.equal(end, LENGTH);
  assert.equal(sectionAt(end), SECTIONS[0]);
  assert.equal(sectionAt(-.1), SECTIONS.at(-1));
  assert.equal(elevation(0), elevation(LENGTH));
  assert.equal(halfWidth(0), halfWidth(LENGTH));
  assert.ok(overhang(820) > 4);
});
test('width interpolates continuously and both divided lanes can carry the entire craft', () => {
  for (let s = 0; s < LENGTH; s += .5) {
    assert.ok(halfWidth(s) >= 8 && halfWidth(s) <= 24);
    assert.ok(Math.abs(halfWidth(s + .5) - halfWidth(s)) < .16);
    for (const branch of [-1, 1]) {
      const u = racingLine(s, branch);
      assert.ok(Math.abs(u) + POD_RADIUS <= halfWidth(s));
      if (islandRadius(s))
        assert.ok(branch * (u - islandCenter(s)) >= islandRadius(s) + POD_RADIUS, 's=' + s);
      assert.equal(constrainLane(s, u, branch), u);
    }
  }
  assert.equal(racingLine(2910, 1), racingLine(2910, -1));
  assert.equal(racingLine(3720, 1), racingLine(3720, -1));
  assert.ok(constrainLane(3300, -20, 1) > 0 && constrainLane(3300, 20, -1) < 0);
});
test('all rock rows leave two reserved racing lines, including rockfalls and dense late laps', () => {
  for (const seed of [0, 1, 33, 937, -501, 71191, 2 ** 31 - 1]) {
    for (let lap = 1; lap <= 8; lap++) {
      const layout = makeLayout(lap, seed);
      for (const b of layout.rocks) {
        assert.ok(b.s < JUMP.lip || b.s > JUMP.end);
        for (const side of [-1, 1]) {
          // Include longitudinal block extent and nose/tail sweep.
          for (let s = b.s - b.radius - 3; s <= b.s + b.radius + 3; s += .5) {
            assert.ok(Math.abs(b.u - racingLine(s, side)) > b.radius + POD_RADIUS, 'row ' + b.s);
          }
        }
      }
      for (const p of [...layout.pads, ...layout.pickups]) {
        assert.equal(p.u, constrainLane(p.s, p.u));
        for (const b of layout.rocks) {
          if (Math.abs(p.s - b.s) < 5)
            assert.ok(Math.abs(p.u - b.u) > b.radius + POD_RADIUS);
        }
      }
    }
  }
});
test('seed is repeatable, the late field is denser and rockfalls cast an advance warning', () => {
  assert.deepEqual(makeLayout(4, 25), makeLayout(4, 25));
  assert.notDeepEqual(makeLayout(4, 25).rocks, makeLayout(4, 26).rocks);
  assert.ok(makeLayout(8, 17).rocks.length > makeLayout(1, 17).rocks.length);
  assert.ok(fallHeight(125) > fallHeight(70));
  assert.ok(fallHeight(70) > fallHeight(30));
  assert.equal(fallHeight(0), 0);
  assert.deepEqual([1, 2, 3, 100].map(baseSpeed), [74, 83, 92, 92]);
});
test('three distinct rivals negotiate the rendered obstacles, jump and both fork lanes for three laps', () => {
  for (const seed of [2, 71, 911]) {
    const rivals = createRivals();
    let layout = makeLayout(1, seed), p = 0;
    const airborne = new Set(), branches = new Set();
    while (rivals.some(r => r.distance < LENGTH * 3)) {
      p += 84 / 30;
      const lap = Math.floor(p / LENGTH) + 1;
      if (lap !== layout.lap)
        layout = makeLayout(lap, seed);
      for (const r of rivals) {
        stepRival(r, 1 / 30, p, layout);
        const s = wrap(r.distance);
        if (r.y > 1 && s > JUMP.lip && s < JUMP.end)
          airborne.add(r);
        if (islandRadius(s) > 7.8)
          branches.add(Math.sign(r.u));
        assert.ok(Math.abs(constrainLane(s, r.u, r.side) - r.u) < 1e-9);
        for (const b of layout.rocks)
          if (Math.abs(b.s - s) < b.radius + 3)
            assert.ok(Math.abs(b.u - r.u) > b.radius + POD_RADIUS, 'rival at ' + s + ' rock ' + b.s);
      }
    }
    assert.equal(airborne.size, 3);
    assert.equal(branches.size, 2);
  }
});
