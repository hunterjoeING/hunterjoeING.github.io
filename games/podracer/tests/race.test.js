import test from 'node:test';
import assert from 'node:assert/strict';
import { JUMP, LENGTH, wrap } from '../pod-course.js?v=0.2.0';
import { GATES, RaceClock, startFlight, stepFlight, loadBest, BEST_KEY, newScoreRun, recordScore } from '../pod-race.js?v=0.2.0';
import { Drive } from '../pod-drive.js?v=0.2.0';
import { positionOf } from '../pod-rivals.js?v=0.2.0';
import { GhostRecorder, replay, loadGhost, GHOST_KEY } from '../pod-ghost.js?v=0.2.0';
test('jump clears the lip at precisely the minimum speed and produces a gravity-driven arc', () => {
  for (const speed of [JUMP.minSpeed, JUMP.minSpeed + 25]) {
    const f = startFlight(speed), out = { shield: 60 };
    assert.equal(stepFlight(f, .5, out), 'air');
    assert.equal(out.y, 2.75);
    assert.equal(stepFlight(f, .5, out), 'land');
    assert.ok(out.s >= JUMP.end);
    assert.equal(out.shield, 60);
  }
});
test('underspeed jump costs shield and returns the pilot to the far bank even on one shield point', () => {
  for (const shield of [1, 20, 99]) {
    const f = startFlight(JUMP.minSpeed - .001), out = { shield };
    assert.equal(stepFlight(f, 1, out), 'respawn');
    assert.equal(out.s, JUMP.end + 3);
    assert.equal(out.shield, Math.max(1, shield - 25));
  }
});
test('clock interpolates crossings, carries fractional time across laps and compares matching splits', () => {
  const clock = new RaceClock(null), events = [];
  clock.advance(0, LENGTH + 84, (LENGTH + 84) / 80, e => events.push(e));
  assert.deepEqual(events.map(e => e.time), GATES.map(g => g / 80));
  assert.equal(events.at(-1).record, true);
  assert.ok(Math.abs(clock.elapsed - 84 / 80) < 1e-9);
  clock.advance(LENGTH + 84, 2 * LENGTH, (LENGTH - 84) / 100, e => events.push(e));
  const second = events.slice(4);
  assert.ok(second.every(e => e.delta < 0));
  assert.equal(second[1].sector, (GATES[1] - GATES[0]) / 100);
  assert.ok(second.at(-1).record);
  assert.ok(second.at(-1).time < events[3].time);
  assert.equal(clock.elapsed, 0);
});
test('seeking across a checkpoint cannot set a lap record', () => {
  const c = new RaceClock(null);
  c.seek(3220);
  c.advance(3220, LENGTH, 4, e => assert.equal(e.record, false));
  assert.equal(c.best, null);
  assert.equal(c.valid, true);
});
test('timing data ignores corrupt storage and requires monotonic checkpoint splits', () => {
  assert.equal(loadBest(null), null);
  const load = v => loadBest({ getItem: k => k === BEST_KEY ? JSON.stringify(v) : null });
  assert.equal(load({ time: 9, splits: [1, 2, 8, 7] }), null);
  const best = { time: 12, splits: [2, 5, 8, 12] };
  assert.deepEqual(load(best), best);
});
test('race position measures total progress across the line, including a lapped opponent', () => {
  const rivals = [{ distance: LENGTH + 20 }, { distance: LENGTH - .2 }, { distance: 120 }];
  for (const [d, p] of [[119, 4], [LENGTH - 1, 3], [LENGTH, 2], [LENGTH + 21, 1]])
    assert.equal(positionOf(d, rivals), p);
});
test('ghost records fixed-rate interpolated triples and replays the fractional finish exactly', () => {
  const r = new GhostRecorder(), end = 43.073, pose = {};
  for (let t = .073; t < end; t += .073)
    r.sample(t, LENGTH * t / end, 4 * t / end, t / end);
  const saved = r.finish(end, 4, 1);
  assert.ok(JSON.stringify(saved).length < 32768);
  assert.equal(saved.points.length, (Math.ceil(end * 10) + 1) * 3);
  const storage = { getItem: k => k === GHOST_KEY ? JSON.stringify(saved) : null };
  const ghost = loadGhost(storage, { time: end });
  assert.deepEqual(ghost, saved);
  assert.ok(replay(ghost, end / 2, pose));
  assert.ok(Math.abs(pose.s - LENGTH / 2) < .2);
  assert.ok(replay(ghost, end, pose));
  assert.equal(pose.s, LENGTH);
  assert.equal(pose.u, 4);
  assert.equal(pose.y, 1);
  assert.ok(!replay(ghost, end + 1, pose));
  assert.equal(loadGhost(storage, { time: 80 }), null);
});
test('ghost rejects overflow, mismatched or damaged data, including unavailable storage', () => {
  const rec = new GhostRecorder();
  rec.sample(200, LENGTH, 0, 0);
  assert.equal(rec.finish(200, 0, 0), null);
  for (const text of ['{', 'x'.repeat(33000), '{"time":12,"points":[0,0,0]}'])
    assert.equal(loadGhost({ getItem: () => text }, { time: 12 }), null);
  assert.equal(loadGhost(null, null), null);
});
test('normal game loop completes three autopilot laps without wall or rock damage and records a usable ghost', () => {
  const events = [], d = new Drive(777, null, null, (type, a) => events.push([type, a]));
  const input = { auto: true, target: null, steer: 0, boost: false, ghost: true };
  let maxY = 0;
  while (d.lap < 4) {
    d.step(1 / 60, input);
    maxY = Math.max(maxY, d.y);
  }
  assert.ok(maxY > 2.7);
  assert.ok(!events.some(e => ['crash', 'scrape', 'respawn'].includes(e[0])));
  assert.equal(events.filter(e => e[0] === 'gate').length, 12);
  assert.ok(d.clock.best && d.ghost && replay(d.ghost, 15, {}));
  assert.ok(d.score > 6000 && d.score < 100000);
  assert.ok(Math.abs(d.s - wrap(d.distance)) < 1e-8);
});
test('slow approach in the live drive model lands on the bank and keeps the race alive', () => {
  let rescued = false;
  const d = new Drive(8, null, null, e => { if (e === 'respawn')
    rescued = true; });
  d.seek(JUMP.lip - .1, 0);
  d.speed = 35;
  d.shield = 3;
  for (let i = 0; i < 65; i++)
    d.step(1 / 60, { auto: true, steer: 0, boost: false, target: null, ghost: false });
  assert.ok(rescued);
  assert.equal(d.shield, 1);
  assert.ok(d.s >= JUMP.end);
});
test('only the injected ArcadeScores mock receives the established run and record signatures', () => {
  const calls = [], scores = { newRunId: (...args) => { calls.push(args); return 'mock-id'; }, record: (...args) => calls.push(args) };
  const id = newScoreRun(scores);
  recordScore(scores, id, 12345.2, 3, 1, 401.8);
  recordScore(scores, id, 0, 1, 4, 74);
  assert.deepEqual(calls, [['podracer'], ['podracer', 12345, '12.345 Pkt · R3 · P1', false, { runId: 'mock-id', meta: { laps: 3, topSpeed: 402 } }]]);
});

test('swept rows award one near-miss, repeated hits and pads cannot be farmed', () => {
  const events = [], d = new Drive(19, null, null, type => events.push(type));
  const b = { s: 150, u: 4, radius: 1.5, clearance: Infinity, used: false };
  d.layout = { rocks: [b], pads: [{ s: 140, u: 0, used: false }], pickups: [] };
  d.u = 0;
  d.objects(128, 159, 0);
  d.objects(128, 159, 0);
  assert.deepEqual(events, ['pad', 'near']);
  b.used = false;
  d.u = 4;
  d.objects(141, 159, 4);
  d.objects(141, 159, 4);
  assert.equal(d.shield, 71);
  assert.deepEqual(events, ['pad', 'near', 'crash']);
});

test('drafting raises target speed and side contact slows both drivers without shield damage', () => {
  const d = new Drive(5, null, null, () => {});
  const r = d.rivals[0];
  d.rivals = [r];
  d.u = 0;
  d.updateRivals(0);
  assert.equal(d.draft, true);
  const input = { target: null, steer: 0, auto: false, boost: false, ghost: false };
  d.step(1/60, input);
  assert.ok(d.speed > 74);
  r.distance = d.distance + .8;
  const playerSpeed = d.speed, rivalSpeed = r.speed;
  d.updateRivals(0);
  assert.ok(d.speed < playerSpeed && r.speed < rivalSpeed);
  assert.ok(r.contact > 0 && r.push * d.lateralVel < 0);
  assert.equal(d.shield, 100);
});

test('manual steering before the split can race either side and the tighter route saves time', async () => {
  const { racingLine } = await import('../pod-course.js?v=0.2.0');
  const passage = side => {
    const events = [], d = new Drive(73, null, null, e => events.push(e));
    d.seek(2970, racingLine(2970, side));
    d.rivals.length = 0;
    const input = { target: 0, steer: 0, auto: false, boost: false, ghost: false };
    let steps = 0;
    while (d.s < 3660) {
      input.target = racingLine(d.s + 8, side);
      d.step(1/60, input);
      if (d.s > 3150 && d.s < 3500) assert.equal(d.branch, side);
      steps++;
    }
    assert.equal(d.branch, 0);
    assert.ok(!events.includes('scrape') && !events.includes('crash'));
    return steps/60;
  };
  assert.ok(passage(1) < passage(-1));
});

test('only the closest aligned rival supplies a wake, and seeking or leaving the slipstream clears it', () => {
  const d = new Drive(19, null, null, () => {});
  const [farther, closer, behind] = d.rivals;
  for (const [r, gap] of [[farther, 21], [closer, 9], [behind, -8]]) {
    r.distance = gap;
    r.phase = -wrap(gap) * .013;
  }
  d.updateRivals(0);
  assert.equal(d.draftRival, closer);
  closer.push = 6;
  d.updateRivals(0);
  assert.equal(d.draftRival, farther);
  d.u = -7;
  d.updateRivals(0);
  assert.equal(d.draft, false);
  assert.equal(d.draftRival, null);
  d.u = 0;
  d.updateRivals(0);
  assert.equal(d.draft, true);
  d.seek(2350, 0);
  assert.equal(d.draftRival, null);
  assert.equal(d.draft, false);
});
