import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const T = await import('three');
import { materials } from './model-fixture.mjs';
const { buildBrakes } = await import('../bb-brake-rig.js');
const { buildCabInstruments } = await import('../bb-cab-instruments.js');
import { BigBoyPhysics } from '../bb-physics.js';
import { BIG_BOY_SPECS } from '../specs.js';

test('Shoe crowns clear the tread on release and seat under the pressure of their own vehicle', () => {
  const rig = new T.Group();
  const [rear, front, body, bogie, lead, trail] = Array.from({ length: 6 }, () => new T.Group());
  rig.add(rear, front, body, lead, trail);
  body.add(bogie);
  const pose = buildBrakes(materials(), rear, front, { body, truck: { group: bogie } }, lead, trail);
  const { wheels, layout } = BIG_BOY_SPECS;
  for (const [engineBar, tenderBar] of [
    [0, 0],
    [3.6, 0],
    [2.5, 2.2],
    [0, 0]
  ]) {
    pose({ engineBar, tenderBar });
    rig.updateMatrixWorld(true);
    for (const [group, axles, r, bar] of [
      [rear, layout.rearEngine.driverXs, wheels.driverRadius, engineBar],
      [front, layout.frontEngine.driverXs.map((x) => x - layout.hingeX), wheels.driverRadius, engineBar],
      [lead, layout.leadingTruck.axleOffsets, wheels.leadingRadius, engineBar],
      [trail, layout.trailingTruck.axleOffsets, wheels.trailingRadius, engineBar],
      [body, layout.tender.fixedAxles.map((x) => -x), layout.tender.wheelRadius, tenderBar],
      [bogie, [layout.tender.truckHalfBase, -layout.tender.truckHalfBase], layout.tender.wheelRadius, tenderBar]
    ]) {
      const shoe = group.children
        .find((c) => c.userData.partId === 'air_brake' && c.isGroup)
        .children.find((o) => o.isSkinnedMesh);
      const attr = shoe.geometry.attributes,
        v = new T.Vector3(),
        paint = new T.Color(0x72594c);
      for (const axle of axles)
        for (const side of [-1, 1]) {
          let min = Infinity;
          for (let i = 0; i < attr.position.count; i++) {
            if (attr.skinIndex.getX(i) !== 1 || Math.abs(attr.color.getX(i) - paint.r) > 0.001) continue;
            if (Math.sign(attr.position.getZ(i)) !== side || Math.abs(attr.position.getX(i) - axle + r) > 0.12)
              continue;
            shoe.getVertexPosition(i, v);
            min = Math.min(min, Math.hypot(v.x - axle, v.y - r) - r);
          }
          assert.ok(bar ? min >= 0 && min < 0.005 : min > 0.058 && min < 0.073, 'shoe clearance ' + min);
        }
    }
  }
  const colours = group => group.children.find(child => child.userData.partId === 'air_brake' && child.isGroup)
    .children.find(child => child.isSkinnedMesh).geometry.attributes.color.array;
  const enginePaint = colours(rear), tenderPaint = colours(bogie);
  const released = enginePaint.slice(), tenderReleased = tenderPaint.slice();
  pose({ engineBar: 1.04, tenderBar: 0 }, true);
  const free = enginePaint.slice(), tenderFree = tenderPaint.slice();
  assert.notDeepEqual(free, released);
  pose({ engineBar: 1.05, tenderBar: 0 }, true);
  assert.ok(enginePaint.some((v, i) => v > released[i] + 0.3));
  assert.deepEqual(tenderPaint, tenderFree);
  assert.notDeepEqual(tenderPaint, tenderReleased);
  pose({ engineBar: 1.05, tenderBar: 0 }, false);
  assert.deepEqual(enginePaint, released);
});

test('Control anchors move with the grips; the fire door and labelled gauges follow simulation state while paused', () => {
  const crew = buildCabInstruments(materials()),
    p = new BigBoyPhysics();
  const handle = (id) => crew.anchor(id, new T.Vector3(), new T.Vector3());
  p.throttle = 0;
  p.cutoff = -0.8;
  crew.update(p.step(0));
  const first = ['throttle', 'reverser', 'automatic', 'independent'].map(handle);
  p.throttle = 1;
  p.cutoff = 0.8;
  p.brake.notch = 3;
  p.brake.independent = 1;
  p.cab.door = true;
  crew.update(p.step(0));
  ['throttle', 'reverser', 'automatic', 'independent'].forEach((id, i) =>
    assert.ok(first[i].distanceTo(handle(id)) > 0.1, id)
  );
  const doors = crew.root.children.filter((o) => o.userData.cabControl === 'door');
  assert.equal(doors.length, 2);
  assert.ok(doors.every((o) => Math.abs(o.rotation.y) > 1));
  const color = crew.root.children.find(o => o.isSkinnedMesh).geometry.attributes.color;
  const before = color.array.slice();
  crew.highlight('automatic');
  assert.ok(color.array.some((value, i) => value > before[i] + 0.1));
  crew.highlight(null);
  assert.deepEqual(color.array, before);
});
