import { Quaternion, Vector3 } from 'three';
import { explodedParts } from './bb-explosion-data.js';
import { blastPose, bodyPose } from './bb-blast-motion.js';

// All translations are applied to existing pivots after their ordinary pose
// update. In particular, the wheels and rods keep their original instance data.
export function createExplodedModel(model) {
  const { exploded, wreckage } = model;
  const nodes = [...Object.values(exploded).flat(), ...Object.values(wreckage).flat(), ...model.visibleWater];
  const recordFor = (object) => ({ object, position: new Vector3(), rotation: new Quaternion(), visible: true });
  const records = new Map([...new Set(nodes)].map(object => [object, recordFor(object)]));
  const touched = new Set();

  function save(object) {
    const record = records.get(object);
    if (!touched.has(record)) {
      record.position.copy(object.position);
      record.rotation.copy(object.quaternion);
      record.visible = object.visible;
      touched.add(record);
    }
  }

  function show(objects, visible) {
    for (const object of objects) {
      save(object);
      object.visible = visible;
    }
  }

  function move(objects, shift, amount) {
    for (const object of objects) {
      save(object);
      object.position.x += shift[0] * amount;
      object.position.y += shift[1] * amount;
      object.position.z += shift[2] * amount;
    }
  }

  function restore(sync = true) {
    if (!touched.size) return;
    for (const { object, position, rotation, visible } of touched) {
      object.position.copy(position);
      object.quaternion.copy(rotation);
      object.visible = visible;
    }
    touched.clear();
    if (sync) model.syncMoving();
  }

  function separate(amount) {
    for (const { id, delta } of explodedParts) move(exploded[id], delta, amount);
    show(exploded.tubes, amount > .025);
    show(model.visibleWater, false);
    model.syncMoving();
  }

  const pose = bodyPose();
  const moving = { vessel: wreckage.vessel, pipes: exploded.pipes, tender: exploded.tender };
  const panels = new Set();
  let detachedCab;
  function prepareWreck(parent) {
    if (detachedCab) return detachedCab;
    detachedCab = model.buildWreckCab(parent);
    Object.assign(moving, detachedCab);
    for (const panel of Object.values(detachedCab).flat()) {
      panels.add(panel);
      records.set(panel, recordFor(panel));
    }
    return detachedCab;
  }
  function damage(time, station) {
    show(exploded.firebox, false);
    show(wreckage.cab, false);
    for (const [id, objects] of Object.entries(moving)) {
      const { pivot, position, rotation } = blastPose(id, time, station, pose);
      for (const object of objects) {
        save(object);
        if (panels.has(object)) object.visible = true;
        object.position.sub(pivot).applyQuaternion(rotation).add(position);
        object.quaternion.premultiply(rotation);
      }
    }
  }

  return { separate, restore, damage, prepareWreck };
}
