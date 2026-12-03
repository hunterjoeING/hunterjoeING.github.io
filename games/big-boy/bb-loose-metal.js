// A draw batch can contain several hundred unrelated fittings. Separate physical
// islands at ignition, then submit their animated vertices together per finish.
import { Box3, BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, Mesh, Quaternion, Vector3 } from 'three';
import { blastFloor } from './bb-blast-motion.js';

const up = new Vector3(0, 1, 0);
function islands(geometry) {
  const pos = geometry.attributes.position,
    parent = Array.from({ length: pos.count }, (_, i) => i);
  function root(i) {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  }
  const exact = new Map(),
    index = geometry.index.array;
  for (const i of index) {
    const key = [pos.getX(i), pos.getY(i), pos.getZ(i)].map((x) => Math.round(x * 10000)).join('/');
    if (exact.has(key)) parent[root(i)] = root(exact.get(key));
    else exact.set(key, i);
  }
  for (let n = 0; n < index.length; n += 3) {
    const a = root(index[n]);
    parent[root(index[n + 1])] = a;
    parent[root(index[n + 2])] = a;
  }
  const lists = new Map();
  for (const i of index) {
    const r = root(i);
    if (!lists.has(r)) lists.set(r, []);
    lists.get(r).push(i);
  }
  return lists.values();
}

// Pick the broad face, including when a long pipe was authored at a slope.
function restingNormal(points, center) {
  const a = new Vector3(),
    b = new Vector3(),
    axis = new Vector3(),
    across = new Vector3();
  for (const p of points) if (a.copy(p).sub(center).lengthSq() > axis.lengthSq()) axis.copy(a);
  axis.normalize();
  for (const p of points) {
    b.copy(p).sub(center);
    b.addScaledVector(axis, -b.dot(axis));
    if (b.lengthSq() > across.lengthSq()) across.copy(b);
  }
  const n = axis.cross(across).normalize();
  if (!n.lengthSq()) return up.clone();
  return n.y < 0 ? n.negate() : n;
}

export function fallingMetal(sources, parent, floor = blastFloor) {
  const root = new Group(),
    chunks = [],
    buckets = new Map(),
    bounds = new Box3();
  const p = new Vector3(),
    normal = new Vector3(),
    rot = new Quaternion(),
    twist = new Quaternion();
  for (const src of sources) {
    const g = src.geometry;
    if (!buckets.has(src.material)) buckets.set(src.material, { p: [], n: [], uv: [], indices: [] });
    const buffer = buckets.get(src.material);
    for (const indices of islands(g)) {
      const first = buffer.p.length / 3,
        remap = new Map(),
        points = [];
      for (const i of indices) {
        if (!remap.has(i)) {
          remap.set(i, first + points.length);
          p.fromBufferAttribute(g.attributes.position, i);
          points.push(p.clone());
          buffer.p.push(p.x, p.y, p.z);
          normal.fromBufferAttribute(g.attributes.normal, i);
          buffer.n.push(normal.x, normal.y, normal.z);
          buffer.uv.push(g.attributes.uv.getX(i), g.attributes.uv.getY(i));
        }
        buffer.indices.push(remap.get(i));
      }
      bounds.setFromPoints(points);
      const center = bounds.getCenter(new Vector3()),
        seq = chunks.length,
        angle = seq * 2.399963;
      const spin = new Quaternion().setFromUnitVectors(restingNormal(points, center), up);
      spin.premultiply(new Quaternion().setFromAxisAngle(up, 0.23 * Math.sin(angle)));
      const to = center.clone();
      to.x += 1.3 + 4.4 * Math.cos(angle);
      to.z = Math.sign(center.z || 1) * (4.2 + Math.abs(center.z) + 6 * (0.5 + 0.5 * Math.sin(angle)));
      chunks.push({
        buffer,
        first,
        count: points.length,
        center,
        to,
        spin,
        flat: spin.clone(),
        flight: 1.04 + 0.72 * (0.5 + 0.5 * Math.sin(angle + 0.5)),
        angle
      });
    }
    g.dispose();
  }
  for (const [material, b] of buckets) {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(b.p), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(b.n), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(b.uv), 2));
    g.setIndex(b.indices);
    b.live = g.attributes.position.setUsage(DynamicDrawUsage);
    b.norm = g.attributes.normal.setUsage(DynamicDrawUsage);
    b.p = b.live.array.slice();
    b.n = b.norm.array.slice();
    delete b.uv;
    delete b.indices;
    const mesh = new Mesh(g, material);
    mesh.frustumCulled = false;
    mesh.castShadow = true;
    root.add(mesh);
  }
  root.visible = false;
  parent.add(root);
  let station,
    last = -1;
  function ground(at) {
    for (const { buffer: b, first, count, center, to, spin, flat } of chunks) {
      const span = 0.65;
      normal
        .set(
          floor(at, to.x - span, to.z) - floor(at, to.x + span, to.z),
          2 * span,
          floor(at, to.x, to.z - span) - floor(at, to.x, to.z + span)
        )
        .normalize();
      spin.setFromUnitVectors(up, normal).multiply(flat);
      let support = -Infinity;
      for (let i = first; i < first + count; i++) {
        p.fromArray(b.p, i * 3)
          .sub(center)
          .applyQuaternion(spin);
        support = Math.max(support, floor(at, to.x + p.x, to.z + p.z) - p.y);
      }
      to.y = support;
    }
  }
  function update(t, at) {
    root.visible = true;
    if (at !== station) {
      ground(at);
      station = at;
      last = -1;
    }
    const time = Math.min(t, 3);
    if (time === last) return;
    last = time;
    for (const { buffer: b, first, count, center, to, spin, flight, angle } of chunks) {
      const f = Math.min(1, time / flight),
        bounce = Math.min(1, Math.max(0, (time - flight) / 0.55));
      const rebound = Math.sin(Math.PI * bounce);
      const y = center.y + (to.y - center.y) * f + 4.905 * flight * flight * f * (1 - f) + 0.2 * rebound;
      rot.identity().slerp(spin, f);
      rot.premultiply(
        twist.setFromAxisAngle(up, (2 * Math.PI * f + 0.14 * rebound) * Math.sign(Math.cos(angle)))
      );
      const x = center.x + (to.x - center.x) * f,
        z = center.z + (to.z - center.z) * f;
      for (let i = first; i < first + count; i++) {
        p.fromArray(b.p, 3 * i)
          .sub(center)
          .applyQuaternion(rot);
        b.live.setXYZ(i, p.x + x, p.y + y, p.z + z);
        normal.fromArray(b.n, 3 * i).applyQuaternion(rot);
        b.norm.setXYZ(i, normal.x, normal.y, normal.z);
      }
    }
    for (const b of buckets.values()) b.live.needsUpdate = b.norm.needsUpdate = true;
  }
  return {
    chunks,
    root,
    update,
    hide() {
      root.visible = false;
    }
  };
}
