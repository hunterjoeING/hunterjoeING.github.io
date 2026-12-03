import * as T from 'three';
import { ROUTE_PERIOD, RIVER, TURNOUT, SIDING_LENGTH, BRIDGE_HALF, stationOffset } from './bb-route.js';
import { BIG_BOY_SPECS } from './specs.js';

const mid = BIG_BOY_SPECS.layout.rearEngine.midX;
const phase = (2 * Math.PI) / ROUTE_PERIOD;
export const WATER_Y = -6.15,
  FORMATION = -0.58;
// Keep lateral spacing commensurate with the length of visible dunes. Broad
// triangles spanning hundreds of metres used to smear washes into long rays.
const positiveLanes = [2, 5, 8, 12, 18, 27, 38, 50, 64, 80, 98, 118, 140, 164, 188, 212, 236, 260];
for (let z = 292; z <= 740; z += 32) positiveLanes.push(z);
const lanes = [...positiveLanes.map(z => -z).reverse(), 0, ...positiveLanes];
const ease = (lo, hi, x) => T.MathUtils.smoothstep(x, lo, hi);
export const riverCenter = (z) => RIVER + 8 * Math.sin(z * 0.019) + 0.11 * z;
export function yardFactor(s, z) {
  const x = stationOffset(s, TURNOUT);
  return (1 - ease(0, 20, Math.max(-8 - x, x - SIDING_LENGTH - 6))) * (1 - ease(0, 12, Math.max(-6 - z, z - 57)));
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
  // Distant terraces have a larger spatial scale than the near-track banks.
  const upland = ease(45, 122, a);
  const broadDunes = 4.5*Math.sin(5*t + .018*z) + 2.7*Math.cos(3*t - .009*z)
    + 1.7*Math.sin(8*t + .027*z);
  const arroyo = wash(s, z) * (1 - upland);
  const hills = ease(7, 50, a) * (3.4 + T.MathUtils.lerp(dunes, broadDunes, upland) - 2 * arroyo) + ease(24, 105, a) * 5.5;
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

// A seamless albedo tile: grains, shallow cast shadows, sunlit gravel facets
// and occasional dark mineral seams, all prefiltered by hardware mipmaps.
function desertGrain(low) {
  const size = low ? 128 : 256,
    data = new Uint8Array(size * size * 4);
  let seed = 914;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const a = (2 * Math.PI * x) / size,
        b = (2 * Math.PI * y) / size;
      const value = 210 + 25 * rand() + 3 * Math.sin(a * 3 + 2 * Math.cos(b * 2)) + 2 * Math.sin(a * 7 + b * 5);
      data.set([value, value, value, 255], 4 * (x + y * size));
    }
  for (let n = 0; n < size * 5; n++) {
    const x = Math.floor(rand() * size),
      y = Math.floor(rand() * size);
    const r = (0.0015 + 0.0058 * rand() ** 3) * size,
      tilt = rand() - 0.5,
      tint = rand();
    for (let j = -Math.ceil(r); j <= Math.ceil(r) + 1; j++)
      for (let i = -Math.ceil(r * 1.6); i <= Math.ceil(r * 1.6) + 1; i++) {
        const u = (i + tilt * j) / r,
          v = j / r,
          d = u * u * 0.58 + v * v;
        if (d > 1) continue;
        const at = 4 * (((x + i + size) % size) + ((y + j + size) % size) * size);
        const value = 173 + 45 * tint + Math.max(0, 0.66 - v * 0.58 - u * 0.32) * 24;
        data.set([value, value * (0.98 + 0.04 * tint), value * (0.94 + 0.10 * tint), 255], at);
      }
  }
  const map = new T.DataTexture(data, size, size);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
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
  material.map = desertGrain(low);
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
        uv.setXY(n, (x - anchor.x) / 3.5 + ((anchor.x / 3.5) % 1), (w - anchor.z) / 3.5 + ((anchor.z / 3.5) % 1));
        tint.copy(sand).lerp(ochre, 0.24 + 0.12 * Math.sin(s * phase * 7 + z * 0.039));
        tint.lerp(red, ease(0.7, 4, bank) * ease(3, 10, Math.abs(z)) * (0.45 + 0.22 * Math.sin(y * 3.1)));
        const flank = (1 - ease(8, 15, Math.abs(z))) * ease(2, 5, Math.abs(z));
        tint.lerp(ochre, 0.64 * flank * ease(0.8, 2.4, Math.abs(bank)) * (1 - yardFactor(s, z)));
        tint.lerp(pale, 0.81 * arroyo * ease(3, 12, Math.abs(z)));
        tint.lerp(silt, (1 - ease(17, 29, cross)) * 0.85);
        tint.multiplyScalar(.98 + .02*(1-ease(32,100,Math.abs(z)))*Math.sin(s*.11+z*.37)*Math.cos(s*.26-z*.19));
        if(cross < 42) tint.lerp(silt, .50*(1-ease(.04,.65,Math.abs(y-WATER_Y))));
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
