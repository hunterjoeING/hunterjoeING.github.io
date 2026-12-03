import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { Group } = await import('three');
const { buildFittings } = await import('../bb-model-fittings.js');
const { buildBackhead } = await import('../bb-backhead.js');
const { pipeSurvey } = await import('../bb-pipes.js');
const { weld } = await import('../bb-geometry.js');
const { materials } = await import('./model-fixture.mjs');

test('Feed check and injector spindles and cab shutoff seat on their own packing glands', () => {
  const shell = new Group(),
    cab = new Group(),
    m = materials();
  buildFittings(shell, m, [], []);
  buildBackhead(cab, m);
  shell.add(weld(cab));
  const section = pipeSurvey(shell);
  const spindles = section.filter((r) => r.kind === 'spindle');
  assert.deepEqual(spindles.map((r) => r.id).sort(), [
    'cab-air-shutoff',
    'feed-check--1',
    'feed-check-1',
    'injector-shutoff--1',
    'injector-shutoff-1',
    'turbo-isolation'
  ]);
  for (const spindle of spindles) {
    const gland = section.find((g) => g.kind === 'gland' && g.id === spindle.id);
    assert.ok(gland, spindle.id);
    const gap = Math.hypot(...gland.at.map((x, k) => x - spindle.at[k]));
    assert.ok(gap < 0.005, spindle.id + ' packing clearance ' + gap);
  }
});

test('Rear sand drops and reservoir lines clear both solid firebox side sheets', async () => {
  const { Box3, Vector3, Triangle } = await import('three');
  const { serviceSide } = await import('../bb-service-pipes.js');
  const { BIG_BOY_SPECS } = await import('../specs.js');
  const b = BIG_BOY_SPECS.layout.boiler;
  const triangle = new Triangle();
  for (const side of [-1, 1]) {
    const assembly = new Group();
    serviceSide(assembly, materials(), side);
    const outer = (side * b.fireboxWidth) / 2,
      inner = outer - side * 0.085;
    const sheet = new Box3(
      new Vector3(b.fireboxRearX, b.centerY - 1.48, Math.min(inner, outer)),
      new Vector3(b.fireboxFrontX, b.centerY, Math.max(inner, outer))
    );
    const inspect = ['sand-downpipe-0-0-' + side, 'main-reservoir-supply-' + side];
    for (const id of inspect) {
      const line = assembly.children.find((o) => o.geometry?.userData.pipeRings?.[0]?.id === id);
      assert.ok(line, id);
      const geo = line.geometry,
        vertices = geo.attributes.position;
      for (let i = 0; i < geo.index.count; i += 3) {
        triangle.setFromAttributeAndIndices(vertices, geo.index.getX(i), geo.index.getX(i + 1), geo.index.getX(i + 2));
        assert.ok(!sheet.intersectsTriangle(triangle), id + ' crosses the wrapper at triangle ' + i / 3);
      }
    }
  }
});

test('All eight sander unions have their threaded heel inside the dome skin', async () => {
  const { Box3, Vector3, Raycaster } = await import('three');
  const { serviceSide } = await import('../bb-service-pipes.js');
  const m = materials(), complete = new Group(), shells = [];
  buildFittings(complete, m, [], []);
  complete.updateMatrixWorld(true);
  complete.traverse(o => { if (o.material === m.boilerBlack) shells.push(o); });
  for (const sign of [-1, 1]) {
    const branch = new Group();
    serviceSide(branch, m, sign);
    const unions = branch.children.filter(o => o.geometry.userData.pipeRings?.[0]?.id.startsWith('sand-dome-'));
    assert.equal(unions.length,4);
    for (const union of unions) {
      const bounds = new Box3().setFromObject(union,true);
      const ray = new Raycaster(union.position.clone(),new Vector3(0,0,-sign),0,.12);
      const hit = ray.intersectObjects(shells,false)[0];
      assert.ok(hit && bounds.containsPoint(hit.point),'Union terminates above the dome');
      assert.ok(hit.distance > .01, 'Hex head left inside the casing');
    }
  }
});

test('Injectors and feed lines clear the cab deck, and the three air glands meet open bores', async () => {
  const { Vector3, Triangle, Raycaster, Box3 } = await import('three');
  const { cabDeck } = await import('../bb-model-cab.js');
  const { serviceSide } = await import('../bb-service-pipes.js');
  const { engineLines } = await import('../bb-trainline.js');
  const { BIG_BOY_SPECS } = await import('../specs.js');
  const b = BIG_BOY_SPECS.layout.boiler, m = materials(), hardware = new Group();
  const deck = cabDeck(hardware, m, (b.cabFrontX + b.cabRearX) / 2);
  hardware.updateMatrixWorld(true);
  const x = b.cabFrontX - .56;
  for (const z of [-1.22, 1.22, 1.11]) {
    const ray = new Raycaster(new Vector3(x, 2.2, z), new Vector3(0, -1, 0), 0, .4);
    assert.equal(ray.intersectObject(deck, false).length, 0);
    ray.ray.origin.x += .07;
    assert.ok(ray.intersectObject(deck, false).length);
  }
  const floor = new Box3().setFromObject(deck, true);
  const lines = new Group();
  for (const side of [-1, 1]) serviceSide(lines, m, side);
  const ports = {
    heat: { id: 'terminal', at: [b.cabRearX, 1.22, -.8], axis: [1,0,0] },
    brake: { id: 'brake', at: [b.cabRearX, 1.35, .50], axis: [1,0,0] }
  };
  engineLines(lines, m, ports);
  lines.updateMatrixWorld(true);
  const triangle = new Triangle();
  const injectorBodies = lines.children.filter(obj => Math.abs(obj.position.x - (b.cabFrontX - .4)) < .001 &&
    Math.abs(Math.abs(obj.position.z) - 1.38) < .001 && obj.geometry.type === 'LatheGeometry');
  assert.equal(injectorBodies.length, 2);
  for (const body of injectorBodies) assert.ok(!floor.intersectsBox(new Box3().setFromObject(body,true)));
  let checked = 0;
  for (const obj of lines.children) {
    const ring = obj.geometry?.userData.pipeRings?.[0];
    if (!ring || !/^(injector-(suction|shutoff|motive)|cold-feed|cab-heating-main|main-reservoir-supply|brake-valve-delivery)/.test(ring.id)) continue;
    const geo = obj.geometry;
    for (let j = 0; j < geo.index.count; j += 3) {
      triangle.setFromAttributeAndIndices(geo.attributes.position, geo.index.getX(j), geo.index.getX(j+1), geo.index.getX(j+2));
      for (const v of [triangle.a, triangle.b, triangle.c]) v.applyMatrix4(obj.matrixWorld);
      assert.ok(!floor.intersectsTriangle(triangle), ring.id + ' trapped in the floor plate');
    }
    checked++;
  }
  assert.ok(checked >= 12);
});
