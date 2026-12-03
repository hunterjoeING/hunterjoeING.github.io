import * as T from 'three';
import { bar, box, mesh, weld } from './bb-geometry.js';
import { BIG_BOY_SPECS } from './specs.js';
import { makeScrew, makeTrough } from './bb-fuel.js';
import { feedY, feedZ } from './bb-drawgear.js';

const B = BIG_BOY_SPECS.layout.boiler;
const half = B.fireboxWidth / 2 - 0.085; // Between the two inner sheets.
const rise = 0.67,
  rake = 0.16,
  tubeR = 0.07;
const radius = (half * half + rise * rise) / (2 * rise);
function soffit(x, z) {
  return 2.34 + (B.fireboxFrontX - x) * rake + rise - radius + Math.sqrt(radius * radius - z * z);
}

// Four subdivisions per voussoir keep the intrados curved even across the
// staggered courses. The sooted top and heated underside have separate faces.
function brick(g, mat, bottomMat, topMat, x1, x2, z1, z2, lift, depth) {
  const block = new T.BoxGeometry(1, 1, 1, 1, 1, 4);
  const p = block.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) < 0 ? x1 : x2;
    const z = z1 + (p.getZ(i) + 0.5) * (z2 - z1);
    p.setXYZ(i, x, soffit(x, z) + lift + (p.getY(i) > 0 ? depth : 0), z);
  }
  block.computeVertexNormals();
  const buckets = new Map();
  for (const [i, group] of block.groups.entries()) {
    const surface = i === 3 ? bottomMat : i === 2 ? topMat : mat;
    if (!buckets.has(surface)) buckets.set(surface, []);
    buckets.get(surface).push(...block.index.array.slice(group.start, group.start + group.count));
  }
  for (const [surface, indices] of buckets) {
    const geo = block.clone();
    geo.clearGroups();
    geo.setIndex(indices);
    mesh(g, surface, geo);
  }
}

// A small tile supplies fired-clay grain and the dark bevel around each
// exposed brick face, including the end grain revealed by the section.
function firedClay() {
  const size = 64, pixels = new Uint8Array(size * size * 4);
  let seed = 4014;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const edge = Math.min(x, size - 1 - x, y, size - 1 - y);
    const grain = 205 + (seed >>> 27) + 8 * Math.sin(.19*x + .25*y);
    const v = Math.round(grain * (edge === 0 ? .43 : edge === 1 ? .78 : 1));
    pixels.set([v, v, v, 255], 4 * (y * size + x));
  }
  const map = new T.DataTexture(pixels, size, size);
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  return map;
}

export function buildFirebox(m) {
  const root = new T.Group(),
    far = new T.Group(),
    near = new T.Group();
  root.userData.partId = 'firebox_stoker';
  const ring = new T.Group();
  root.add(far, near, ring);
  const tubeSteel = m.castSteelDark.clone();
  tubeSteel.color.setHex(0x453731);
  tubeSteel.roughness = 0.78;
  tubeSteel.name = 'arch-tube';
  m.brickArch.map ??= firedClay();
  const darkBrick = m.brickArch.clone();
  darkBrick.color.setHex(0x6e3a24);
  const soot = m.brickArch.clone();
  soot.color.setHex(0x3e291f);
  const hot = m.brickArch.clone();
  hot.emissive.setHex(0xff9a32);
  hot.emissiveIntensity = 0.45;
  hot.emissiveMap = m.brickArch.map;
  const front = B.fireboxFrontX,
    rear = B.fireboxRearX;
  for (const [side, group] of [
    [-1, far],
    [1, near]
  ]) {
    // A stepped section follows the joints from crown to springing. Looking
    // through the open side exposes both the curved intrados and its end grain.
    const archEnd = front - 7 * 0.452;
    const reveal = z => archEnd + 0.452 * (1 + Math.floor(4 * (1 - Math.min(1, Math.abs(z) / half))));
    function lay(mat, bottom, top, lo, hi, z1, z2, lift, depth) {
      const edge = reveal((z1 + z2) / 2);
      if (side > 0 && lo < edge) brick(ring, mat, bottom, top, lo, Math.min(hi, edge), z1, z2, lift, depth);
      if (side < 0 || hi > edge)
        brick(group, mat, bottom, top, side < 0 ? lo : Math.max(lo, edge), hi, z1, z2, lift, depth);
    }
    // Continuous bedding mortar supports the staggered upper course.
    for (let j = 0; j < 8; j++) {
      const a = (side * j * half) / 8,
        b = (side * (j + 1) * half) / 8;
      lay(soot, soot, soot, archEnd, front, Math.min(a, b), Math.max(a, b), 0.087, 0.016);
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
          const tint = (row + j + layer + 4) % 3 === 0 ? darkBrick : m.brickArch;
          lay(
            tint,
            layer ? tint : hot,
            layer ? soot : tint,
            low,
            high,
            z1 + (Math.abs(z1) < half ? 0.003 : 0),
            z2 - (Math.abs(z2) < half ? 0.003 : 0),
            layer * 0.102,
            0.093
          );
        }
      }
    }
    for (const frac of [0.25, 0.75]) {
      const z = side * half * frac;
      // Offset the axis along the intrados normal, accounting for both the
      // transverse vault and the longitudinal rake, to make a tangent seat.
      const slopeZ = -z / Math.sqrt(radius * radius - z * z);
      const n = Math.hypot(1, rake, slopeZ);
      const end = (x) => [x, soffit(x, z) - (tubeR * (1 + rake * rake)) / n, z + (tubeR * slopeZ) / n];
      const cut = side > 0 ? reveal(z) : rear - 0.1;
      bar(group, tubeSteel, end(front + 0.13), end(cut), tubeR, 24);
      if (side > 0) bar(ring, tubeSteel, end(cut), end(rear - 0.1), tubeR, 24);
      bar(side > 0 ? ring : group, tubeSteel, end(rear + 0.054), end(rear - 0.06), tubeR * 1.35, 24);
    }
    const mid = (front + rear) / 2;
    for (let x = rear + 0.09; x < front; x += 0.116)
      box(group, m.castSteel, x, B.fireboxGrateY, (side * half) / 2, 0.083, 0.105, half);
    box(group, m.coalBed, mid, B.fireboxGrateY + 0.11, (side * half) / 2, front - rear - 0.1, 0.12, half);
    weld(group);
  }
  weld(ring);
  const end = rear + 0.49;
  makeTrough(root, m, B.cabRearX, end);
  const screw = makeScrew(m, end - B.cabRearX, 9);
  screw.position.set(B.cabRearX, feedY, feedZ);
  root.add(screw);
  return { root, screw, near, ring };
}
