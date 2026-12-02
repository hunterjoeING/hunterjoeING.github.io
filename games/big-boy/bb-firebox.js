import * as T from 'three';
import { bar, box, mesh, weld } from './bb-geometry.js';
import { BIG_BOY_SPECS } from './specs.js';
import { makeScrew, makeTrough } from './bb-fuel.js';
import { feedY, feedZ } from './bb-drawgear.js';

const B = BIG_BOY_SPECS.layout.boiler;
const half = B.fireboxWidth / 2 - 0.045;
const archHeight = (x, z) => 2.43 + (B.fireboxFrontX - x) * 0.19 + 0.27 * (1 - (z / half) ** 2);

// Individual firebricks follow both the rake of the tube bank and the camber
// of the arch. The hotter underside has its own face and material.
function brick(g, mat, hot, x1, x2, z1, z2, lift, depth = 0.093) {
  const block = new T.BoxGeometry(1, 1, 1);
  const p = block.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) < 0 ? x1 : x2,
      z = p.getZ(i) < 0 ? z1 : z2;
    p.setXYZ(i, x, archHeight(x, z) + lift + (p.getY(i) > 0 ? depth : 0), z);
  }
  block.computeVertexNormals();
  // Split the bottom quad out before batching by material.
  const indices = Array.from(block.index.array);
  const bottom = block.clone();
  bottom.clearGroups();
  bottom.setIndex(indices.slice(18, 24));
  block.clearGroups();
  block.setIndex([...indices.slice(0, 18), ...indices.slice(24)]);
  mesh(g, mat, block);
  mesh(g, hot, bottom);
}

export function buildFirebox(m) {
  const root = new T.Group(),
    far = new T.Group(),
    near = new T.Group();
  root.userData.partId = 'firebox_stoker';
  root.add(far, near);
  const ochre = m.brickArch.clone();
  ochre.color.setHex(0x986c47);
  const hot = m.brickArch.clone();
  hot.emissive.setHex(0xcd4518);
  hot.emissiveIntensity = 0.54;
  const front = B.fireboxFrontX,
    rear = B.fireboxRearX;
  for (const [side, group] of [
    [-1, far],
    [1, near]
  ]) {
    // Continuous bedding mortar supports the staggered upper course.
    for (let j = 0; j < 8; j++) {
      const a = (side * j * half) / 8,
        b = (side * (j + 1) * half) / 8;
      brick(group, ochre, ochre, front - 7 * 0.452, front, Math.min(a, b), Math.max(a, b), 0.087, 0.016);
    }
    for (let layer = 0; layer < 2; layer++) {
      for (let row = -layer; row < 7; row++) {
        const shift = (row + layer * 0.5) * 0.452;
        const high = front - Math.max(0, shift);
        const low = front - Math.min(7 * 0.452, shift + 0.443);
        for (let j = -1; j < 4; j++) {
          const stagger = ((row + layer + 2) % 2) / 2;
          const a = Math.max(0, ((j + stagger) * half) / 4);
          const b = Math.min(half, ((j + 1 + stagger) * half) / 4);
          if (b <= a) continue;
          const z1 = side === 1 ? a : -b,
            z2 = side === 1 ? b : -a;
          const tint = (row + j + layer + 4) % 3 === 0 ? ochre : m.brickArch;
          brick(group, tint, layer ? tint : hot, low, high, z1 + 0.003, z2 - 0.003, layer * 0.099);
        }
      }
    }
    for (const frac of [0.08, 0.5, 0.94]) {
      const z = side * half * frac;
      const end = (x) => [x, archHeight(x, z) - 0.053, z];
      bar(group, m.fireTubeSteel, end(front + 0.022), end(rear), 0.06, 16);
    }
    const mid = (front + rear) / 2;
    for (let x = rear + 0.09; x < front; x += 0.116)
      box(group, m.castSteel, x, B.fireboxGrateY, (side * half) / 2, 0.083, 0.105, half);
    box(group, m.coalBed, mid, B.fireboxGrateY + 0.11, (side * half) / 2, front - rear - 0.1, 0.12, half);
    weld(group);
  }
  const end = rear + 0.49;
  makeTrough(root, m, B.cabRearX, end);
  const screw = makeScrew(m, end - B.cabRearX, 9);
  screw.position.set(B.cabRearX, feedY, feedZ);
  root.add(screw);
  return { root, screw, near };
}
