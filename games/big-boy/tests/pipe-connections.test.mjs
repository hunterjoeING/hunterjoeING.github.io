import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const T = await import('three');
const { pipePort, pipeRun, pipeSurvey } = await import('../bb-pipes.js');
const { weld } = await import('../bb-geometry.js');
const { buildBigBoy } = await import('../bb-model.js');
const { createJourney } = await import('../bb-route.js');
const { solveArticulation } = await import('../bb-kinematics.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { materials } = await import('./model-fixture.mjs');

function checkMates(rings) {
  const ports = new Map(),
    runs = new Map();
  for (const ring of rings) {
    if (ring.kind === 'port') {
      assert.ok(!ports.has(ring.id), 'Duplicate machine port ' + ring.id);
      ports.set(ring.id, ring);
    } else if (ring.kind === 'end') {
      if (!runs.has(ring.id)) runs.set(ring.id, []);
      runs.get(ring.id).push(ring);
    }
  }
  const used = new Set();
  for (const [id, ends] of runs) {
    assert.equal(ends.length, 2, 'End rings of ' + id);
    for (const end of ends) {
      const mate = ports.get(end.port);
      assert.ok(!used.has(end.port), 'Two lines share the same socket ' + end.port);
      used.add(end.port);
      assert.ok(mate, id + ' has no socket ' + end.port);
      const separation = Math.hypot(...end.at.map((x, k) => x - mate.at[k]));
      assert.ok(separation < 0.005, id + ' → ' + end.port + ' gap ' + separation + ' m');
    }
  }
  for (const id of ports.keys()) assert.ok(used.has(id), 'Unused machine socket ' + id);
  return runs;
}

test('Bent line stays coaxial with both machined sockets after two welds and a rigid transform', () => {
  const carrier = new T.Group(),
    bracket = new T.Group(),
    material = new T.MeshStandardMaterial();
  carrier.position.set(1, 2, -3);
  carrier.rotation.y = 0.72;
  bracket.rotation.z = -0.42;
  carrier.add(bracket);
  const a = pipePort(bracket, material, 'valve', [0, 0, 0], [1, 0, 0], 0.065, 'flange');
  const b = pipePort(bracket, material, 'reservoir', [2, 1, -1], [0, 0, 1], 0.065, 'union');
  const run = pipeRun(
    bracket,
    material,
    'feed',
    a,
    b,
    [
      [1, 0, 0],
      [1, 1, 0],
      [2, 1, 0]
    ],
    0.065
  );
  const vertices = run.geometry.attributes.position;
  for (const [i, p] of [a, b].entries())
    for (const k of run.geometry.userData.pipeRings[i].indices) {
      const radial = new T.Vector3().fromBufferAttribute(vertices, k).sub(new T.Vector3(...p.at));
      assert.ok(Math.abs(radial.dot(new T.Vector3(...p.axis))) < 1e-6);
      assert.ok(Math.abs(radial.length() - 0.065) < 1e-6);
    }
  weld(bracket);
  weld(carrier);
  assert.equal(checkMates(pipeSurvey(carrier)).size, 1);
});

test('All installed pipe ends meet their physical sockets throughout both bends and full articulation', () => {
  const scene = new T.Scene(),
    model = buildBigBoy(scene, materials()),
    journey = createJourney(),
    physics = new BigBoyPhysics();
  const state = { boilerCutaway: true, cylinderCutaway: true };
  model.applyModes(state);
  const poses = [0, 78, 300, 688, 911].map((s) => {
    journey.setStation(s);
    return journey.advance(0, 0, false);
  });
  poses.push(solveArticulation(1));
  for (const pose of poses) {
    model.update(0.035, 1, physics.step(0.035), pose, state);
    const runs = checkMates(pipeSurvey(model.root));
    for (const end of runs.get('stoker-slip')) {
      assert.ok(end.at[1]+.23<1.92,'Both slip joints must clear the underside of the deck');
    }
    for (const prefix of [
      'stoker-slip','stoker-drive-shaft','stoker-engine-feed','stoker-supply','stoker-steam-jumper',
      'stoker-cab-trough','stoker-elevator','stoker-jet-steam','stoker-nozzle',
      'dry-barrel',
      'superheater-element-',
      'rear-live-trunk',
      'rear-exhaust-trunk',
      'arch-water-',
      'pump-discharge-',
      'generator-supply', 'generator-vent', 'wire-headlamp', 'wire-board--1', 'wire-board-1',
      'wire-cab-lamp', 'wire-jumper', 'wire-tail', 'feed-pump-delivery-1', 'rear-oil-', 'front-oil-',
      'sand-downpipe-',
      'blower-feed',
      'injector-suction-',
      'reservoir-interconnect',
      'tender-water-pipe-',
      'tender-brake-trainline',
      'cab-eave-'
    ]) {
      assert.ok(
        Array.from(runs.keys()).some((id) => id.startsWith(prefix)),
        'Missing ' + prefix
      );
    }
  }
});

test('Steam markers follow the surveyed branch into all four valve chests in either direction of curvature', async () => {
  const { buildSteamFlow } = await import('../bb-steam-flow.js');
  const model = buildBigBoy(new T.Scene(), materials()),
    flow = buildSteamFlow(model.root);
  const journey = createJourney(),
    physics = new BigBoyPhysics(),
    marker = new T.Vector3();
  assert.equal(flow.gasTubes.length, 29);
  for (const station of [78, 300]) {
    journey.setStation(station);
    const pose = journey.advance(0, 0, false);
    model.update(0.035, 1, physics.step(0.035), pose, { thermoOverlay: true });
    const sockets = new Map(
      pipeSurvey(model.root)
        .filter((r) => r.kind === 'port')
        .map((r) => [r.id, r])
    );
    flow.setYaw(pose.frontYaw);
    for (let i = 0; i < 20; i++) {
      const prefix = (i & 1 ? 'front' : 'rear') + (i & 2 ? '-left' : '-right');
      for (const [type, phase, port] of [
        [2, 0, 'regulator-out'],
        [2, 1, prefix + '-live-chest'],
        [3, 0, prefix + '-exhaust-chest']
      ]) {
        flow.sample(type, i, phase, marker);
        assert.ok(marker.distanceTo(new T.Vector3(...sockets.get(port).at)) < 0.005, port);
      }
    }
  }
});

test('Steam siphons seat in backhead bosses and both air gauge lines meet the distributor', async () => {
  const { buildBackhead } = await import('../bb-backhead.js');
  const root = new T.Group(), m = materials();
  buildBackhead(root, m);
  const rings = pipeSurvey(root);
  const runs = checkMates(rings);
  for (const id of ['gauge-0-siphon', 'gauge-1-siphon', 'dual-air-0', 'dual-air-1']) assert.ok(runs.has(id));
  root.updateMatrixWorld(true);
  for (const id of ['gauge-0-tap', 'gauge-1-tap', 'dual-air-0-distributor', 'dual-air-1-distributor']) {
    const at = new T.Vector3(...rings.find(port => port.id === id).at);
    const direction = id.includes('distributor') ? new T.Vector3(0,-1,0) : new T.Vector3(1,0,0);
    const from = at.clone().addScaledVector(direction, -.011);
    const carrier = new T.Raycaster(from, direction, 0, .13).intersectObjects(root.children);
    assert.ok(carrier.some(hit => hit.object.material === m.castSteel), id + ' is unsupported');
  }
});
