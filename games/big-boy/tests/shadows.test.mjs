import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { materials } from './model-fixture.mjs';

const T = await import('three');
const { buildBigBoy } = await import('../bb-model.js');
const { buildTerrain } = await import('../bb-terrain.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { createJourney, RIVER, TURNOUT, SIDING_LENGTH, TOWN } = await import('../bb-route.js');
const { followShadows } = await import('../bb-shadows.js');

test('Visible model and scenery geometry casts shadows in the desert, at the bridge, and through both turnouts', () => {
  const scene = new T.Scene();
  const terrain = buildTerrain(false);
  scene.add(terrain.ground);
  const train = buildBigBoy(scene, materials());
  const physics = new BigBoyPhysics();
  const journey = createJourney();
  // Sky/water don't occlude sunlight. Glass, particles and effects have no
  // opaque silhouette. Decals share their carrier; sand and ballast receive.
  const surfaces = new Set(['glass', 'decal', 'overlay', 'ground']);
  for (const [station, modes] of [
    [0, { rollerStand: true }],
    [RIVER, { lights: true }],
    [TURNOUT, { cylinderCutaway: true }],
    [TOWN, { boilerCutaway: true, cabVisible: true }],
    [TOWN, { xray: true }],
    [TURNOUT + SIDING_LENGTH, {}]
  ]) {
    journey.setStation(station);
    const pose = journey.advance(0, 0);
    const state = { boilerCutaway: false, cylinderCutaway: false, ...modes };
    train.applyModes(state);
    train.update(0, 0, physics.step(0), pose, state, true);
    terrain.update(pose);
    let solids = 0, instanced = 0;
    scene.traverseVisible(obj => {
      if (!obj.isMesh) return;
      const type = obj.userData.shadowSurface ?? obj.material.userData.shadowSurface;
      const exempt = terrain.ground === obj.parent || obj.name === 'river' || obj.name === 'sky' ||
        surfaces.has(type) || (obj.material.transparent && !obj.material.depthWrite);
      const label = obj.name || type || obj.material.type;
      assert.equal(obj.castShadow, !exempt, `${station}: ${label}`);
      if (exempt) return;
      solids++;
      if (obj.isInstancedMesh) instanced++;
    });
    assert.ok(solids > 180 && instanced > 5);
  }
});

test('The shadow camera follows the orbit target and reuses a texel-aligned projection when settled', () => {
  const scene = new T.Scene(), light = new T.DirectionalLight();
  light.position.set(11, 19, 17);
  scene.add(light, light.target);
  const map = { enabled: true, needsUpdate: true };
  const follow = followShadows(light, scene, { shadowSize: 1024, low: true });
  const journey = createJourney();
  const target = new T.Vector3(194, 4, 33);
  const pose = journey.advance(0, 0);
  follow(target, 74, pose, false, .016, map);
  assert.ok(light.target.position.distanceTo(target) < .6);
  assert.ok(light.shadow.getFrustum().containsPoint(target.clone().add(new T.Vector3(26, 0, -22))));
  assert.ok(scene.userData.shadowViewProjection);
  map.needsUpdate = false;
  const before = light.shadow.matrix.clone();
  target.x += .00001;
  follow(target, 74, pose, false, .016, map);
  assert.ok(!map.needsUpdate && before.equals(light.shadow.matrix));
  map.enabled = false;
  target.x += 40;
  follow(target, 90, pose, true, .12, map);
  assert.ok(!map.needsUpdate && before.equals(light.shadow.matrix));
});

test('An off-screen instance stays in the working shadow frustum only while its map is updated', async () => {
  const { cullSurveyedInstances } = await import('../bb-scenery-batch.js');
  const scene = new T.Scene(), batch = new T.Group();
  scene.add(batch);
  const cubes = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), 2);
  cubes.castShadow = true;
  batch.add(cubes);
  const refresh = cullSurveyedInstances(scene, batch);
  const matrix = new T.Matrix4();
  cubes.setMatrixAt(0, matrix);
  cubes.setMatrixAt(1, matrix.makeTranslation(8, 0, 0));
  refresh();
  scene.updateMatrixWorld(true);
  const camera = new T.OrthographicCamera(-2, 2, 2, -2, 1, 25);
  camera.position.z = 10;
  camera.updateMatrixWorld();
  const lightView = camera.clone();
  lightView.position.x = 8;
  lightView.updateMatrixWorld();
  scene.userData.shadowViewProjection = new T.Matrix4().multiplyMatrices(
    lightView.projectionMatrix, lightView.matrixWorldInverse
  );
  const renderer = { shadowMap: { needsUpdate: true } };
  scene.onBeforeRender(renderer, scene, camera);
  assert.equal(cubes.count, 2);
  renderer.shadowMap.needsUpdate = false;
  scene.onBeforeRender(renderer, scene, camera);
  assert.equal(cubes.count, 1);
});
