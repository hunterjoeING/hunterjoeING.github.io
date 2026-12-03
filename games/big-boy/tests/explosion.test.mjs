import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { materials } from './model-fixture.mjs';

const { Scene, Vector3, Quaternion, Euler, Matrix4, PerspectiveCamera } = await import('three');
const { buildBigBoy } = await import('../bb-model.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { createJourney } = await import('../bb-route.js');
const { createWreck } = await import('../bb-wreck.js');
const { wreckSite } = await import('../bb-wreck-site.js');
const { temporalResolve, halton } = await import('../bb-temporal.js');
const { blastBudget, createBlastEffects } = await import('../bb-blast-effects.js');
const { blastPose, bodyPose, boilerImpact, blastFloor, rollout } = await import('../bb-blast-motion.js');
const { duration, ignition, stepAt, failureSteps, failureView } = await import('../bb-explosion-data.js');

function transforms(root) {
  const snapshot = [];
  root.traverse((object) =>
    snapshot.push({
      position: object.position.toArray(),
      rotation: object.quaternion.toArray(),
      scale: object.scale.toArray(),
      geometry: object.geometry?.id,
      visible: object.visible,
      castShadow: object.castShadow,
      material: [].concat(object.material ?? []).map((m) => m.id)
    })
  );
  return snapshot;
}

test('The boiler lesson covers the protective layers and every stage has a camera on both screen sizes', () => {
  assert.deepEqual(
    failureSteps.map((step) => step.id),
    [
      'feed',
      'glass',
      'injector',
      'crown',
      'plug',
      'pressure',
      'valves',
      'rupture',
      'impact',
      'tender',
      'running',
      'wheel',
      'embers',
      'after'
    ]
  );
  for (const step of failureSteps) {
    assert.ok(step.body.trim() && step.title.trim() && step.kicker.trim());
    assert.equal(stepAt(step.at), step);
    if (step.at) assert.notEqual(stepAt(step.at - 0.001), step);
    assert.ok(ignition < duration && duration >= 40 && duration <= 60);
    for (const mobile of [false, true]) {
      const { eye, aim } = failureView(step, mobile);
      assert.ok([...eye, ...aim].every(Number.isFinite));
      assert.ok(Math.hypot(...eye.map((value, i) => value - aim[i])) > 0.5);
    }
  }
});

test('Moving existing batches out and back restores every transformation, material and wheel instance', () => {
  const train = buildBigBoy(new Scene(), materials()),
    journey = createJourney();
  journey.setStation(78);
  const pose = journey.advance(0, 0),
    physics = new BigBoyPhysics(),
    state = { lights: true };
  train.applyModes(state);
  train.update(0, 0, physics.step(0), pose, state);
  const exploded = createWreck(train);
  const detached = exploded.prepare(train.root);
  for (const id of ['lamp', 'whistle', 'steamDome', 'frontDome', 'rearDome', 'ladder', 'leftRail', 'rightRail']) {
    assert.ok(detached[id]?.[0].children.length > 0, id + ' is detached from the real model');
  }
  const site = wreckSite(train.wreckSite);
  const rail = train.wreckSite.track.rails[0].head.pos.array;
  const intactRail = rail.slice();
  const panes = [];
  train.wreckSite.siding.traverse((o) => {
    if (o.material?.userData.shadowSurface === 'glass') panes.push(o);
  });
  assert.ok(panes.length);
  const intactWindows = panes.map((o) => o.visible);
  const baseline = transforms(train.root);
  const [barrel] = train.wreckage.vessel;
  const [roof] = detached.roof;
  const [front] = train.wreckage.frame;
  const frame = front.position.clone();
  const barrelOrigin = barrel.position.clone(),
    roofOrigin = roof.position.clone();
  const wheelMatrices = [];
  train.root.traverse((object) => {
    if (object.isInstancedMesh) wheelMatrices.push([object, object.instanceMatrix.array.slice()]);
  });
  for (let cycle = 0; cycle < 3; cycle++) {
    assert.equal(exploded.prepare(train.root), detached);
    site.apply();
    assert.notDeepEqual(rail, intactRail);
    site.advance(0.1);
    assert.deepEqual(panes.map((o) => o.visible), intactWindows);
    site.advance(3);
    assert.ok(panes.every((o) => !o.visible));
    site.reset();
    assert.deepEqual(rail, intactRail);
    assert.deepEqual(panes.map((o) => o.visible), intactWindows);
    assert.deepEqual(transforms(train.root), baseline);
    exploded.damage(1.2, 78);
    assert.ok(train.wreckage.hidden.every((o) => !o.visible));
    assert.ok(barrel.position.distanceTo(barrelOrigin) > 10);
    assert.ok(roof.position.distanceTo(roofOrigin) > 5);
    assert.ok(front.position.x > frame.x);
    exploded.restore();
    exploded.damage(8, 78);
    assert.ok(barrel.position.distanceTo(barrelOrigin) > 24);
    assert.ok(train.wreckage.tender[0].position.x < -5);
    const vertex = new Vector3(),
      instance = new Matrix4();
    for (const [id, objects] of Object.entries({
      ...detached,
      bell: train.wreckage.bell,
      vessel: train.wreckage.vessel,
      tender: train.wreckage.tender
    })) {
      let gap = Infinity;
      for (const root of objects) {
        root.updateWorldMatrix(true, true);
        root.traverseVisible((o) => {
          if (!o.isMesh) return;
          const a = o.geometry.attributes.position;
          for (let n = 0; n < (o.isInstancedMesh ? o.count : 1); n++) {
            if (o.isInstancedMesh) o.getMatrixAt(n, instance);
            for (let i = 0; i < a.count; i++) {
              vertex.fromBufferAttribute(a, i);
              if (o.isInstancedMesh) vertex.applyMatrix4(instance);
              vertex.applyMatrix4(o.matrixWorld);
              gap = Math.min(gap, vertex.y - blastFloor(78, vertex.x, vertex.z));
            }
          }
        });
      }
      assert.ok(Math.abs(gap) < 0.005, id + ' grounded to within 5 mm: ' + gap);
    }
    const loose = exploded.looseMetal;
    assert.ok(loose.chunks.length > 100 && loose.root.visible);
    function contacts(at) {
      for (const chunk of loose.chunks) {
        let gap = Infinity;
        for (let i=chunk.first;i<chunk.first+chunk.count;i++) {
          vertex.fromBufferAttribute(chunk.buffer.live,i);
          gap=Math.min(gap,vertex.y-blastFloor(at,vertex.x,vertex.z));
        }
        assert.ok(Math.abs(gap)<.005, 'individual pipe or fitting contacts terrain: '+gap);
      }
    }
    contacts(78);
    const settled=loose.root.children.map(o=>o.geometry.attributes.position.array.slice());
    exploded.restore(false);
    exploded.damage(26,78);
    contacts(78);
    loose.root.children.forEach((o,i)=>assert.deepEqual(o.geometry.attributes.position.array,settled[i]));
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
  const scene = new Scene(),
    m = materials();
  for (const low of [true, false]) {
    const before = scene.children.length;
    const fx = createBlastEffects(
      scene,
      { wheel: m, spark: m.sparkSpriteTex, metal: m.smokeboxGraphite, steel: m.castSteel, brass: m.brass },
      low
    );
    const baseline = transforms(fx.root);
    const budget = blastBudget(low);
    const pools = [],
      matrices = [];
    fx.root.traverse((o) => {
      if (o.geometry?.attributes.appearance) pools.push(o.geometry.attributes.appearance.count);
      if (o.isInstancedMesh) matrices.push([o, o.instanceMatrix.array.slice()]);
    });
    assert.deepEqual(pools, [budget.clouds, budget.dust, budget.sparks]);
    for (let cycle = 0; cycle < 3; cycle++) {
      fx.ignite(235);
      for (let frame = 0; frame < 160; frame++) fx.advance(0.1);
      assert.ok(fx.clock >= 15);
      const q = new Quaternion(),
        v = new Vector3(),
        e = new Euler();
      for (const b of fx.debris) {
        assert.ok(b.resting && b.velocity.length() < 0.001, b.kind + ' has settled');
        q.setFromEuler(e.set(b.angles.x, b.angles.y, b.angles.z));
        let min = Infinity;
        for (let i = 0; i < b.vertices.count; i++) {
          v.fromBufferAttribute(b.vertices, i).multiplyScalar(b.size).applyQuaternion(q).add(b.position);
          min = Math.min(min, v.y - blastFloor(235, v.x, v.z));
        }
        assert.ok(Math.abs(min) < 0.005, b.kind + ' contacts ground');
      }
      assert.notDeepEqual(transforms(fx.root), baseline);
      assert.equal(scene.children.length, before + 1);
      assert.equal(transforms(fx.root).length, baseline.length);
      fx.reset();
      assert.deepEqual(transforms(fx.root), baseline);
      for (const [object, before] of matrices) assert.deepEqual(object.instanceMatrix.array, before);
    }
  }
});

test('Temporal jitter is subpixel, reversible and invalidated by motion or a camera cut', () => {
  const cam = new PerspectiveCamera(),
    baseline = cam.projectionMatrix.clone();
  const taa = temporalResolve(cam);
  assert.equal(taa.begin(false, 800, 600), false);
  assert.equal(taa.begin(false, 800, 600), true);
  assert.notDeepEqual(cam.projectionMatrix.elements, baseline.elements);
  taa.end();
  assert.deepEqual(cam.projectionMatrix.elements, baseline.elements);
  assert.equal(taa.begin(true, 800, 600), false);
  cam.position.x = 2;
  cam.updateMatrixWorld();
  assert.equal(taa.begin(false, 800, 600), false);
  assert.equal(new Set(Array.from({ length: 16 }, (_, i) => halton(i + 1, 3))).size, 16);
  assert.equal(rollout(20, 3.8, 8.4), rollout(8.4, 3.8, 8.4));
});
