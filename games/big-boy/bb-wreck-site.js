import { Matrix4, Vector3 } from 'three';
import { wreckGround } from './bb-wreck-ground.js';
import { rupture } from './bb-explosion-data.js';

// Capture only the affected rows in the survey. The route itself and other
// stretches of track remain available to the simulation without rebuilding.
export function wreckSite({ track, desert, siding }, sand) {
  const undos = [],
    point = new Vector3(),
    tilt = new Matrix4();
  const plants = new Map(),
    glass = [];
  const ground = wreckGround();
  let captured=false;
  let lastWave = -1;
  function displace(owner, node, kind) {
    const saved = new Map();
    node.updateWorldMatrix(true, false);
    owner.edit?.(node, (m, i) => {
      point.setFromMatrixPosition(m).applyMatrix4(node.matrixWorld);
      const dx = point.x - rupture[0];
      if (kind === 'cactus' ? Math.hypot(dx, point.z) > 58 : Math.abs(dx) > 5) return;
      saved.set(i, m.clone());
      if (kind === 'cactus')
        plants.set(i, { base: m.clone(), angle: Math.sign(dx || 1) * 1.44, arrival: Math.hypot(dx, point.z) / 32 });
      else m.elements[13] -= 5;
    });
    undos.push(() =>
      owner.edit?.(node, (m, i) => {
        if (saved.has(i)) m.copy(saved.get(i));
      })
    );
  }
  function apply() {
    if (undos.length) return;
    track.group.updateWorldMatrix(true, true);
    for (const mesh of [track.ballast, ...(sand?.children ?? [])]) {
      const pos = mesh.geometry.attributes.position,
        old = [];
      mesh.updateWorldMatrix(true, false);
      for (let i = 0; i < pos.count; i++) {
        point.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
        const r = Math.hypot((point.x - rupture[0]) / 5.6, (point.z + 1.5) / 4);
        if (r >= 1) continue;
        old.push([i, pos.getY(i)]);
        pos.setY(i, pos.getY(i) - 1.5 * (1 - r * r));
      }
      if (old.length) {
        pos.needsUpdate = true;
        undos.push(() => {
          for (const [i, y] of old) pos.setY(i, y);
          pos.needsUpdate = true;
        });
      }
    }
    for (const rail of track.rails)
      for (const part of [rail.web, rail.head, rail.foot]) {
        const { pos, mesh } = part,
          before = [];
        for (let i = 0; i < pos.count; i++) {
          point.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
          const dx = point.x - rupture[0],
            k = Math.max(0, 1 - Math.abs(dx) / 8);
          if (!k) continue;
          before.push([i, pos.getY(i), pos.getZ(i)]);
          pos.setY(i, pos.getY(i) + 1.4 * k * k);
          pos.setZ(i, pos.getZ(i) + rail.side * 1.6 * k);
        }
        pos.needsUpdate = true;
        undos.push(() => {
          for (const [i, y, z] of before) {
            pos.setY(i, y);
            pos.setZ(i, z);
          }
          pos.needsUpdate = true;
        });
      }
    for (const node of track.sleepers) displace(track, node, 'track');
    displace(desert, desert.cacti, 'cactus');
    if (!captured && sand) {
      const meshes=[...sand.children,track.ballast,...track.sleepers.slice(0,1),...track.rails.map(r=>r.head.mesh)];
      // At Red Butte both the main and the parallel siding can support fragments.
      siding.traverseVisible(o=>{ if(o.isMesh && (o.material===track.rails[0].head.mesh.material || o.material===track.ballast.material || o.material===track.sleepers[0].material))meshes.push(o); });
      ground.capture(meshes);
      captured=true;
    }
    siding.traverse((o) => {
      if (o.material?.userData.shadowSurface === 'glass') {
        const vis = o.visible;
        glass.push(o);
        undos.push(() => {
          o.visible = vis;
        });
      }
    });
  }
  return {
    apply, height:ground.height,
    advance(time) {
      if (lastWave >= 2.7) return;
      if (time >= 0.48 && lastWave < 0.48) for (const o of glass) o.visible = false;
      if (plants.size)
        desert.edit(desert.cacti, (m, i) => {
          const plant = plants.get(i);
          if (!plant) return;
          const u = Math.min(1, Math.max(0, (time - plant.arrival) / 0.78));
          m.copy(plant.base).multiply(tilt.makeRotationZ(plant.angle * u * u * (3 - 2 * u)));
        });
      lastWave = time;
    },
    reset() {
      plants.clear();
      glass.length = 0;
      lastWave = -1;
      while (undos.length) undos.pop()();
    }
  };
}
