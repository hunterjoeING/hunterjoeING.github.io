import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { materials } from './model-fixture.mjs';

const { Scene } = await import('three');
const { buildBigBoy } = await import('../bb-model.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { createJourney } = await import('../bb-route.js');
const { createExplodedModel } = await import('../bb-exploded-model.js');
const { blastBudget, createBlastEffects } = await import('../bb-blast-effects.js');
const { blastPose, bodyPose, boilerImpact } = await import('../bb-blast-motion.js');
const { explodedParts, failureSteps, failureView } = await import('../bb-explosion-data.js');

function transforms(root) {
  const snapshot = [];
  root.traverse(object => snapshot.push({
    position: object.position.toArray(), rotation: object.quaternion.toArray(),
    scale: object.scale.toArray(), visible: object.visible, castShadow: object.castShadow,
    material: [].concat(object.material ?? []).map(m => m.id)
  }));
  return snapshot;
}

test('The boiler lesson covers the protective layers and every stage has a camera on both screen sizes', () => {
  assert.deepEqual(failureSteps.map(step => step.id), ['feed', 'glass', 'crown', 'plug', 'pressure', 'rupture', 'after']);
  for (const step of failureSteps) {
    assert.ok(step.body.trim() && step.title.trim() && step.caption.trim());
    assert.equal(Boolean(step.seconds), step.id !== 'after');
    for (const mobile of [false, true]) {
      const { eye, aim } = failureView(step, mobile);
      assert.ok([...eye, ...aim].every(Number.isFinite));
      assert.ok(Math.hypot(...eye.map((value, i) => value - aim[i])) > .5);
    }
  }
});

test('Moving existing batches out and back restores every transformation, material and wheel instance', () => {
  const train = buildBigBoy(new Scene(), materials()), journey = createJourney();
  journey.setStation(78);
  const pose = journey.advance(0, 0), physics = new BigBoyPhysics(), state = { lights: true };
  train.applyModes(state);
  train.update(0, 0, physics.step(0), pose, state);
  const exploded = createExplodedModel(train);
  const detached = exploded.prepareWreck(train.root);
  for (const { id } of explodedParts) assert.ok(train.exploded[id].length, id);
  const baseline = transforms(train.root);
  const [barrel] = train.wreckage.vessel;
  const [roof] = detached.roof;
  const [front] = train.exploded.front;
  const frame = front.position.clone();
  const barrelOrigin = barrel.position.clone(), roofOrigin = roof.position.clone();
  const wheelMatrices = [];
  train.root.traverse(object => {
    if (object.isInstancedMesh) wheelMatrices.push([object, object.instanceMatrix.array.slice()]);
  });
  for (let cycle = 0; cycle < 3; cycle++) {
    assert.equal(exploded.prepareWreck(train.root), detached);
    exploded.separate(1);
    assert.notDeepEqual(transforms(train.root), baseline);
    exploded.restore();
    assert.deepEqual(transforms(train.root), baseline);
    exploded.damage(1.2, 78);
    assert.ok(train.exploded.firebox.every(o => !o.visible));
    assert.ok(barrel.position.distanceTo(barrelOrigin) > 10);
    assert.ok(roof.position.distanceTo(roofOrigin) > 5);
    assert.ok(front.position.equals(frame));
    exploded.restore();
    exploded.damage(8, 78);
    assert.ok(barrel.position.distanceTo(barrelOrigin) > 24);
    assert.ok(train.exploded.tender[0].position.x < -5);
    exploded.restore();
    assert.deepEqual(transforms(train.root), baseline);
    for (const [object, matrices] of wheelMatrices) assert.deepEqual(object.instanceMatrix.array, matrices);
  }
});

test('The boiler ascends, hits the terrain and travels farther while rolling out', () => {
  const flight = blastPose('vessel', 1.3, 318, bodyPose());
  const impact = blastPose('vessel', boilerImpact, 318, bodyPose());
  const resting = blastPose('vessel', 8, 318, bodyPose());
  assert.ok(flight.position.y > impact.position.y + 5);
  assert.ok(resting.position.x > impact.position.x + 5);
  assert.ok(resting.rotation.angleTo(impact.rotation) > 1);
});

test('Three full bursts reuse the debris and particle pools and restore the effect transforms', () => {
  const scene = new Scene(), m = materials();
  for (const low of [true, false]) {
    const before = scene.children.length;
    const fx = createBlastEffects(scene, { spark: m.sparkSpriteTex, metal: m.smokeboxGraphite,
      steel: m.castSteel, brass: m.brass }, low);
    const baseline = transforms(fx.root);
    const budget = blastBudget(low);
    const pools = [], matrices = [];
    fx.root.traverse(o => {
      if (o.geometry?.attributes.appearance) pools.push(o.geometry.attributes.appearance.count);
      if (o.isInstancedMesh) matrices.push([o, o.instanceMatrix.array.slice()]);
    });
    assert.deepEqual(pools, [budget.clouds, budget.dust, budget.sparks]);
    for (let cycle = 0; cycle < 3; cycle++) {
      fx.showStudy('crown', 3.4, .25);
      fx.showStudy('plug', 3.3, .50);
      fx.ignite(235);
      for (let frame = 0; frame < 160; frame++) fx.advance(.10);
      assert.ok(fx.clock >= 15);
      assert.notDeepEqual(transforms(fx.root), baseline);
      assert.equal(scene.children.length, before + 1);
      assert.equal(transforms(fx.root).length, baseline.length);
      fx.reset();
      assert.deepEqual(transforms(fx.root), baseline);
      for (const [object, before] of matrices) assert.deepEqual(object.instanceMatrix.array, before);
    }
  }
});
