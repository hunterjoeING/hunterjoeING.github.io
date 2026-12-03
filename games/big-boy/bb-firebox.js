import * as T from 'three';
import { bar, box, mesh, weld } from './bb-geometry.js';
import { BIG_BOY_SPECS } from './specs.js';
import { makeScrew, makeTrough } from './bb-fuel.js';
import { feedY, feedZ } from './bb-drawgear.js';
import { pipePort } from './bb-pipes.js';

const B = BIG_BOY_SPECS.layout.boiler;
const half = B.fireboxWidth / 2 - 0.085; // Between the two inner sheets.
const rise = 0.67,
  rake = 0.16,
  tubeR = 0.07;
const radius = (half * half + rise * rise) / (2 * rise);
function soffit(x, z) {
  return 2.34 + (B.fireboxFrontX - x) * rake + rise - radius + Math.sqrt(radius * radius - z * z);
}

// A water tube is tangent to the arch on a line parallel to its longitudinal rake.
function tubeCentre(x, z) {
  const slopeZ = -z / Math.sqrt(radius * radius - z * z);
  const n = Math.hypot(1, rake, slopeZ);
  return [x, soffit(x, z) - tubeR * (1 + rake * rake) / n, z + tubeR * slopeZ / n];
}

export const archTubeBores = [.25, .75].map(frac => {
  const [,y,z] = tubeCentre(B.fireboxFrontX, -half * frac);
  return [y, z, tubeR / Math.cos(Math.atan(rake)) + .002];
});

// The right-hand section removes the same length of tube and masonry.
// Expose the steel wall around a dark, open bore in that section.
function archPipe(group, retained, material, z, section) {
  const front = tubeCentre(B.fireboxFrontX - .066, z);
  const rear = tubeCentre(B.fireboxRearX + .071, z);
  const axis = new T.Vector3(-1,rake,0).normalize();
  const id = 'arch-water-' + (z < 0 ? 'left-' : 'right-') + (Math.abs(z) < half / 2 ? 'inner' : 'outer');
  const a = pipePort(group, material, id+'-throat', front, axis.toArray(), tubeR, 'socket');
  const b = pipePort(retained, material, id+'-back', rear, axis.clone().negate().toArray(), tubeR, 'socket');
  const segments = 24;
  function length(parent, start, end, ports) {
    const v = new T.Vector3(...end).sub(new T.Vector3(...start));
    const geometry = new T.CylinderGeometry(tubeR, tubeR, v.length(), segments, 1, true);
    geometry.userData.pipeRings = ports.map(([port,row]) => ({
      kind:'end', id, port:port.id, indices:Array.from({length:segments}, (_,i)=>row*(segments+1)+i)
    }));
    const cylinder = mesh(parent, material, geometry);
    cylinder.position.fromArray(start).addScaledVector(v,.5);
    cylinder.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis);
  }
  if (group === retained) {
    length(group,front,rear,[[a,1],[b,0]]);
    return;
  }
  const split = tubeCentre(section,z);
  length(group,front,split,[[a,1]]);
  length(retained,split,rear,[[b,0]]);
  const lip = new T.RingGeometry(tubeR * .77, tubeR, segments);
  const cut = mesh(retained,material,lip,...split);
  cut.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),axis.clone().negate());
}

// A voussoir is bounded by two curved beds. Clip its footprint before
// building its faces so both the free arch end and the section face are planar.
function brick(g, mat, bottom, top, lo, hi, a, b, clip, keep) {
  const polygon = [
    [lo, a],
    [hi, a],
    [hi, b],
    [lo, b]
  ];
  function trim(poly, signed) {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i],
        q = poly[(i + 1) % poly.length],
        u = signed(p),
        v = signed(q);
      if (u >= 0) out.push(p);
      if (u < 0 !== v < 0) {
        const t = u / (u - v);
        out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
    }
    return out;
  }
  const footprint = clip ? trim(polygon, ([x, z]) => keep * (clip(z) - x)) : polygon;
  if (footprint.length < 3) return;
  const buckets = new Map();
  function point([x, z], upper) {
    const y = soffit(x, z);
    // Fan the joints towards the extrados; the two springers bed against the sheets.
    const endFade = clip ? Math.min(1, Math.abs(clip(z) - x) / 0.22) : 1;
    const zz = upper ? z + endFade * 0.089 * (z / half) * (1 - (z / half) ** 2) : z;
    return [x, y + (upper ? 0.225 : 0), zz];
  }
  function face(material, vertices, coords) {
    if (!buckets.has(material)) buckets.set(material, { p: [], uv: [] });
    const { p, uv } = buckets.get(material);
    for (let i = 1; i < vertices.length - 1; i++)
      for (const j of [0, i, i + 1]) {
        p.push(...vertices[j]);
        uv.push(...coords[j]);
      }
  }
  const uv = ([x, z]) => [(x - lo) / (hi - lo), (z - a) / (b - a)];
  // Subdivide both beds and the perimeter at the same transverse stations.
  for (let n = 0; n < 6; n++) {
    const z0 = a + ((b - a) * n) / 6,
      z1 = a + ((b - a) * (n + 1)) / 6;
    const sub = trim(
      trim(footprint, (p) => p[1] - z0),
      (p) => z1 - p[1]
    );
    if (sub.length < 3) continue;
    face(
      bottom,
      sub.map((p) => point(p, false)),
      sub.map(uv)
    );
    const reverse = sub.slice().reverse();
    face(
      top,
      reverse.map((p) => point(p, true)),
      reverse.map(uv)
    );
    for (let i = 0; i < sub.length; i++) {
      const p = sub[i],
        q = sub[(i + 1) % sub.length];
      if (p[1] === q[1] && Math.abs(p[1] - a) > 1e-8 && Math.abs(p[1] - b) > 1e-8) continue;
      const t = (r) => (Math.abs(p[1] - q[1]) < 1e-8 ? uv(r)[0] : uv(r)[1]);
      face(
        mat,
        [point(q, false), point(p, false), point(p, true), point(q, true)],
        [
          [t(q), 0],
          [t(p), 0],
          [t(p), 1],
          [t(q), 1]
        ]
      );
    }
  }
  for (const [material, data] of buckets) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(data.p, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(data.uv, 2));
    geo.computeVertexNormals();
    mesh(g, material, geo);
  }
}

// A small tile supplies fired-clay grain and the dark bevel around each
// exposed brick face, including the end grain revealed by the section.
function firedClay() {
  const size = 64,
    pixels = new Uint8Array(size * size * 4);
  let seed = 4014;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const edge = Math.min(x, size - 1 - x, y, size - 1 - y);
      const grain = 205 + (seed >>> 27) + 8 * Math.sin(0.19 * x + 0.25 * y);
      const v = Math.round(grain * (edge === 0 ? 0.43 : edge === 1 ? 0.78 : 1));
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
    const archEnd = front - 7 * 0.452;
    const reveal = (z) => archEnd + 0.31 + 1.94 * (1 - z / half);
    for (let row = 0; row < 7; row++) {
      const hi = front - row * 0.452,
        lo = hi - 0.452 + (row === 6 ? 0 : 0.009);
      for (let j = -1; j < 5; j++) {
        const start = ((j + (row % 2) * 0.5) * half) / 5;
        const a = Math.max(0, start),
          b = Math.min(half, start + half / 5);
        if (b - a < 0.001) continue;
        const z0 = side < 0 ? -b : a,
          z1 = side < 0 ? -a : b;
        const zMin = z0 + (Math.abs(z0) < half - 0.001 ? 0.003 : 0);
        const zMax = z1 - (Math.abs(z1) < half - 0.001 ? 0.003 : 0);
        const tint = (row + j + 4) % 3 === 0 ? darkBrick : m.brickArch;
        brick(group, tint, hot, soot, lo, hi, zMin, zMax, side > 0 ? reveal : null, -1);
        if (side > 0) brick(ring, tint, hot, soot, lo, hi, zMin, zMax, reveal, 1);
      }
    }
    for (const frac of [0.25, 0.75]) {
      const z = side * half * frac;
      archPipe(group, side > 0 ? ring : group, tubeSteel, z, reveal(z));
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
