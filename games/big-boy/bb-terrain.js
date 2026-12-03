import * as T from 'three';
import { ROUTE_PERIOD, RIVER, TURNOUT, SIDING_LENGTH, BRIDGE_HALF, stationOffset } from './bb-route.js';
import { BIG_BOY_SPECS } from './specs.js';

const mid = BIG_BOY_SPECS.layout.rearEngine.midX;
const phase = (2 * Math.PI) / ROUTE_PERIOD;
export const WATER_Y = -6.15,
  FORMATION = -0.58;
const lanes = [
  -740, -430, -252, -160, -100, -64, -40, -27, -18, -12, -8, -5, -2, 0, 2, 5, 8, 12, 18, 27, 40, 64, 100, 160, 252,
  430, 740
];
const ease = (lo, hi, x) => T.MathUtils.smoothstep(x, lo, hi);
export const riverCenter = (z) => RIVER + 8 * Math.sin(z * 0.019) + 0.11 * z;
export function yardFactor(s, z) {
  const x = stationOffset(s, TURNOUT);
  return (1 - ease(0, 20, Math.max(-8 - x, x - SIDING_LENGTH - 6))) * (1 - ease(0, 12, Math.max(-6 - z, z - 22)));
}
function wash(s, z) {
  return Math.exp(-((Math.sin(phase * s * 5 + 0.023 * z) + 0.24 * Math.sin(z * 0.041)) ** 2) * 42);
}
function surface(s, z) {
  const a = Math.abs(z),
    t = phase * s;
  const bank = 3.9 * Math.sin(7 * t - 0.85) + 1.65 * Math.cos(3 * t + 0.47);
  const dunes =
    3.1 * Math.sin(z * 0.103 + 12 * t) +
    2.4 * Math.cos(z * 0.051 - 9 * t) +
    3.7 * Math.sin(5 * t + z * 0.035) +
    1.1 * Math.sin(19 * t + 0.14 * z);
  const arroyo = wash(s, z);
  const hills = ease(7, 50, a) * (3.4 + dunes - 2 * arroyo) + ease(24, 105, a) * 5.5;
  let y = FORMATION + ease(2, 9, a) * bank + hills;
  y = T.MathUtils.lerp(y, FORMATION, yardFactor(s, z));
  const cross = Math.abs(stationOffset(s, riverCenter(z)));
  // A cut through the entire valley, including the formation underneath the bridge.
  const profile = ease(10, 38, cross);
  y = T.MathUtils.lerp(-8.1 + 0.21 * Math.sin(z * 0.17), y, profile);
  // Engineered earth approaches run right up to each masonry abutment.
  const end = Math.abs(stationOffset(s, RIVER));
  if (end > BRIDGE_HALF - 4 && end < BRIDGE_HALF + 20 && a < 8)
    y = T.MathUtils.lerp(y, FORMATION, ease(BRIDGE_HALF - 4, BRIDGE_HALF, end) * (1 - ease(2, 8, a)));
  return { y, arroyo, bank, cross };
}
export function terrainHeight(s, z) {
  return surface(s, z).y;
}

// Barycentric height on the actual terrain triangles for plant placement.
export function groundLevel(s, z, stride) {
  const i = lanes.findIndex((v) => v >= z);
  if (i <= 0) return terrainHeight(s, z);
  const a = lanes[i - 1],
    b = lanes[i],
    s0 = Math.floor(s / stride) * stride;
  const u = (s - s0) / stride,
    v = (z - a) / (b - a);
  const h0 = terrainHeight(s0, a),
    h1 = terrainHeight(s0 + stride, b);
  return u > v
    ? (1 - u) * h0 + (u - v) * terrainHeight(s0 + stride, a) + v * h1
    : (1 - v) * h0 + (v - u) * terrainHeight(s0, b) + u * h1;
}

// Keep distant cross-sections ordered even inside the tightest possible
// bend. Beyond the near hills, extend the survey grid parallel to world Z.
export function terrainPoint(p, z) {
  const offset = T.MathUtils.clamp(z, -105, 105);
  return { x: p.x + Math.sin(p.yaw) * offset, z: p.z + Math.cos(p.yaw) * offset + (z - offset) };
}

// Invert the near-field survey for the orbit camera. Camera and rails use
// exactly the same rear-engine origin; never lift the camera above a valley.
export function orbitFloor(art, camera, stride) {
  const x = camera.x - mid;
  let u = x,
    z = camera.z;
  for (let i = 0; i < 3; i++) {
    const p = art.frame.at(u),
      c = Math.cos(p.yaw),
      sn = Math.sin(p.yaw);
    const dx = x - p.x,
      dz = camera.z - p.z;
    z = dx * sn + dz * c;
    u += dx * c - dz * sn;
  }
  return groundLevel(art.distance + u, z, stride) + 0.35;
}

// A camera can clear the hill at its own position while its line of sight
// still passes through a cut bank. Trace the visible length of the train at
// running-gear height. The returned height only affects the rendered pose.
export function viewClearance(art, eye, target, stride) {
  let floor = orbitFloor(art, eye, stride);
  if (Math.abs(target.z) > 4 || Math.abs(eye.z - target.z) < 3) return floor;
  const { boiler, tender } = BIG_BOY_SPECS.layout;
  const near = boiler.tenderFrontX - tender.length,
    far = boiler.pilotTipX;
  const range = Math.hypot(eye.x - target.x, eye.z - target.z);
  const reach = Math.min(30, range);
  // Protect the lower edge of the near ballast shoulder. A sightline to the
  // axle centre would still allow the bank to obscure the lower half of a tyre.
  const side = Math.sign(eye.z - target.z);
  const shoulder = side * 1.82,
    base = Math.min(target.y, -0.46);
  const stations = [0.22, 0.44, 0.67, 0.88];
  for (const lateral of [5, 8, 9, 12, 18, 27, 40, 64, 100]) {
    const t = (side * lateral - shoulder) / (eye.z - shoulder);
    if (t > 0.02 && t < 1) stations.push(t);
  }
  for (const delta of [-reach, 0, reach]) {
    const x = T.MathUtils.clamp(target.x + delta, near, far);
    for (const t of stations) {
      const along = { x: x + (eye.x - x) * t, z: shoulder + (eye.z - shoulder) * t };
      const h = orbitFloor(art, along, stride);
      floor = Math.max(floor, base + (h - base) / t);
    }
  }
  return floor;
}

function stripGeometry(rows) {
  const geo = new T.BufferGeometry(),
    indices = [],
    cols = lanes.length;
  for (const [name, size] of [
    ['position', 3],
    ['color', 3],
    ['uv', 2]
  ])
    geo.setAttribute(name, new T.Float32BufferAttribute(new Float32Array(rows * cols * size), size));
  for (let i = 0; i < rows - 1; i++)
    for (let j = 0; j < cols - 1; j++) {
      const a = i * cols + j,
        b = a + cols;
      indices.push(a, b + 1, b, a, a + 1, b + 1);
    }
  geo.setIndex(indices);
  return geo;
}

export function buildTerrain(low) {
  const span = 192,
    count = 9;
  const material = new T.MeshLambertMaterial({ vertexColors: true });
  const ground = new T.Group();
  const strips = Array.from({ length: count }, () => {
    const near = stripGeometry(span / (low ? 8 : 4) + 1),
      far = stripGeometry(span / 32 + 1);
    const mesh = new T.Mesh(near, material);
    mesh.receiveShadow = true;
    ground.add(mesh);
    return { mesh, near, far };
  });
  const sand = new T.Color(0xc89368),
    ochre = new T.Color(0xa56643),
    pale = new T.Color(0xe4c49a);
  const silt = new T.Color(0x788158),
    red = new T.Color(0xa2543e),
    tint = new T.Color();
  // Small repeatable grain. Colours, gullies and strata come from the surveyed vertices.
  const pixels = new Uint8Array(64 * 64 * 4);
  let seed = 414;
  for (let i = 0; i < pixels.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const value = 219 + (seed >>> 27);
    pixels.set([value, value, value, 255], i);
  }
  const map = new T.DataTexture(pixels, 64, 64);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  material.map = map;
  function fill(strip, art, index, stride) {
    const station = index * span;
    strip.index = index;
    strip.stride = stride;
    const geo = (strip.mesh.geometry = stride === 32 ? strip.far : strip.near);
    const { position: pos, color: colors, uv } = geo.attributes;
    const anchor = (strip.anchor = art.railway.sample(station));
    for (let i = 0; i <= span / stride; i++) {
      const s = station + i * stride,
        p = art.railway.sample(s);
      for (let j = 0; j < lanes.length; j++) {
        const z = lanes[j],
          n = i * lanes.length + j,
          { y, arroyo, bank, cross } = surface(s, z);
        const { x, z: w } = terrainPoint(p, z);
        pos.setXYZ(n, x - anchor.x, y, w - anchor.z);
        uv.setXY(n, (x - anchor.x) / 7 + ((anchor.x / 7) % 1), (w - anchor.z) / 7 + ((anchor.z / 7) % 1));
        tint.copy(sand).lerp(ochre, 0.24 + 0.19 * Math.sin(s * phase * 13 + z * 0.14));
        tint.lerp(red, ease(0.7, 4, bank) * ease(3, 10, Math.abs(z)) * (0.45 + 0.22 * Math.sin(y * 3.1)));
        const flank = (1 - ease(8, 15, Math.abs(z))) * ease(2, 5, Math.abs(z));
        tint.lerp(ochre, 0.64 * flank * ease(0.8, 2.4, Math.abs(bank)) * (1 - yardFactor(s, z)));
        tint.lerp(pale, 0.81 * arroyo * ease(3, 12, Math.abs(z)));
        tint.lerp(silt, (1 - ease(17, 29, cross)) * 0.85);
        colors.setXYZ(n, tint.r, tint.g, tint.b);
      }
    }
    pos.needsUpdate = colors.needsUpdate = uv.needsUpdate = true;
    geo.computeVertexNormals();
    // Independent LOD strips must agree on the lighting normal at their seam.
    for (const i of [0, span / stride]) {
      const s = station + i * stride,
        left = art.railway.sample(s - 1),
        right = art.railway.sample(s + 1);
      const center = art.railway.sample(s);
      for (const [j, z] of lanes.entries()) {
        const a = terrainPoint(left, z),
          b = terrainPoint(right, z),
          c = terrainPoint(center, z - 1),
          d = terrainPoint(center, z + 1);
        const along = new T.Vector3(b.x - a.x, terrainHeight(s + 1, z) - terrainHeight(s - 1, z), b.z - a.z);
        const normal = new T.Vector3(d.x - c.x, terrainHeight(s, z + 1) - terrainHeight(s, z - 1), d.z - c.z)
          .cross(along)
          .normalize();
        geo.attributes.normal.setXYZ(i * lanes.length + j, normal.x, normal.y, normal.z);
      }
    }
    geo.computeBoundingSphere();
  }
  let previous;
  function update(art) {
    if (previous === art) return;
    previous = art;
    const center = Math.floor(art.distance / span);
    for (let offset = -4; offset <= 4; offset++) {
      const index = center + offset,
        strip = strips[((index % count) + count) % count];
      const stride = Math.abs(offset) <= 2 ? (low ? 8 : 4) : 32;
      if (strip.index !== index || strip.stride !== stride) fill(strip, art, index, stride);
      const p = art.frame.local(strip.anchor);
      strip.mesh.position.set(mid + p.x, 0, p.z);
      strip.mesh.rotation.y = -art.frame.origin.yaw;
    }
  }
  return { ground, material, update };
}
