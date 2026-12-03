import { Matrix4, Quaternion, Vector3 } from 'three';
import { fallingMetal } from './bb-loose-metal.js';
import { breakFittings } from './bb-break-fittings.js';
import { blastPose, bodyPose, rollout, blastBodies, blastFloor } from './bb-blast-motion.js';

// Each rigid island is expressed in locomotive coordinates. Restore the authored
// transform before the ordinary articulation/instancing update on the next frame.
export function createWreck(model,floor=blastFloor) {
  const groups = model.wreckage,
    records = new Map(),
    touched = new Set();
  const pose = bodyPose(),
    vertex = new Vector3(),
    offsets = new Map();
  const occupants = { vessel: groups.vessel, tender: groups.tender, bell: groups.bell };
  const instance = new Matrix4(),
    world = new Matrix4();
  const panels = new Set(),
    dented = [];
  let fittings, loose,
    detached,
    station,
    crushed = false;
  function register(o) {
    records.set(o, { position: new Vector3(), scale: new Vector3(), rotation: new Quaternion(), visible: true });
  }
  Object.values(groups).flat().forEach(register);
  function save(o) {
    if (touched.has(o)) return;
    const r = records.get(o);
    r.position.copy(o.position);
    r.scale.copy(o.scale);
    r.rotation.copy(o.quaternion);
    r.visible = o.visible;
    touched.add(o);
  }
  function prepare(parent) {
    if (detached) return detached;
    fittings = breakFittings(model.root, parent, groups.pipes);
    loose = fallingMetal(fittings.loose,parent,floor);
    detached = { ...model.buildWreckCab(parent), ...fittings.groups };
    Object.assign(occupants, detached);
    for (const o of Object.values(detached).flat()) {
      register(o);
      panels.add(o);
    }
    model.tenderSkin.traverse((o) => {
      if (!o.isMesh) return;
      const original = o.geometry,
        bent = original.clone(),
        a = bent.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const x = a.getX(i),
          y = a.getY(i),
          z = a.getZ(i);
        const fold = Math.max(0, Math.min(1, (x + 6) / 4)) * Math.max(0, (y - 1.6) / 2.6);
        a.setXYZ(i, x - 1.05 * fold, y - fold * (0.86 + 0.44 * Math.cos(x * 3)), z * (1 - 0.38 * fold) + 0.36 * fold);
      }
      bent.computeVertexNormals();
      bent.computeBoundingSphere();
      dented.push({ o, original, bent });
    });
    return detached;
  }
  function restore(sync = true) {
    for (const o of touched) {
      const r = records.get(o);
      o.position.copy(r.position);
      o.scale.copy(r.scale);
      o.quaternion.copy(r.rotation);
      o.visible = r.visible;
    }
    loose?.hide();
    const changed = touched.size;
    touched.clear();
    if (crushed && sync) {
      for (const { o, original } of dented) o.geometry = original;
      fittings.set(false);
      crushed = false;
    }
    if (sync && changed) model.syncMoving();
  }
  function restOffset(id, objects, at, key=id) {
    if (offsets.has(key)) return offsets.get(key);
    const rest = blastPose(id, 20, at, bodyPose());
    let lowest = Infinity;
    for (const object of objects) {
      object.updateWorldMatrix(true, true);
      const visible = object.visible;
      if (panels.has(object)) object.visible = true;
      object.traverseVisible((o) => {
        if (!o.isMesh) return;
        const a = o.geometry.attributes.position;
        for (let n = 0; n < (o.isInstancedMesh ? o.count : 1); n++) {
          world.copy(o.matrixWorld);
          if (o.isInstancedMesh) {
            o.getMatrixAt(n, instance);
            world.multiply(instance);
          }
          for (let i = 0; i < a.count; i++) {
            vertex
              .fromBufferAttribute(a, i)
              .applyMatrix4(world)
              .sub(rest.pivot)
              .applyQuaternion(rest.rotation)
              .add(rest.position);
            lowest = Math.min(lowest, vertex.y - floor(at, vertex.x, vertex.z));
          }
        }
      });
      object.visible = visible;
    }
    const offset = Number.isFinite(lowest) ? -lowest : 0;
    offsets.set(key, offset);
    return offset;
  }
  function damage(t, at) {
    if (at !== station) {
      station = at;
      offsets.clear();
    }
    if (!crushed) {
      for (const { o, bent } of dented) o.geometry = bent;
      fittings.set(true);
      crushed = true;
    }
    const travel = rollout(t, 3.8, 8.4);
    for (const o of [...groups.hidden, ...groups.rods]) {
      save(o);
      o.visible = false;
    }
    for (const o of groups.looseAxle) {
      save(o);
      o.scale.setScalar(0);
    }
    for (const o of groups.frame) {
      save(o);
      o.position.x += travel;
    }
    for (const [id, objects] of Object.entries(occupants)) {
      blastPose(id, t, at, pose);
      const settle = Math.min(1,t/(blastBodies[id].flight ?? 2.8));
      const common = id === 'windows' ? 0 : restOffset(id,objects,at);
      for (const o of objects) {
        const height = id === 'windows' ? restOffset(id,[o],at,o) : common;
        save(o);
        if (panels.has(o)) o.visible = true;
        o.position.sub(pose.pivot).applyQuaternion(pose.rotation).add(pose.position);
        o.position.y += height * settle;
        o.quaternion.premultiply(pose.rotation);
      }
    }
    loose.update(t,at);
    model.syncMoving();
  }
  return { prepare, damage, restore, get vesselCorrection() { return offsets.get('vessel') ?? 0; }, get looseMetal() { return loose; } };
}
