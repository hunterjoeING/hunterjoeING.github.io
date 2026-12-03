// Pipe coordinates are local to the assembly. A port's origin is the mating
// face on the machine, and its normal points out of the machine into the line.
import * as T from 'three';
import { bar, mesh } from './bb-geometry.js';
import { quality } from './bb-quality.js';

const up = new T.Vector3(0, 1, 0);
const vector = (values) => new T.Vector3(...values);

export function pipePort(parent, material, id, at, axis, radius, style = 'union') {
  const normal = vector(axis).normalize();
  const placement = new T.Quaternion().setFromUnitVectors(up, normal);
  const flange = style === 'flange';
  const outer = radius * (flange ? 1.86 : style === 'union' ? 1.49 : 1.3);
  const depth = radius * (flange ? 0.67 : 1.08);
  const segments = style === 'union' ? 6 : quality.low ? 12 : 20;
  // The sleeve is open at the bore, including on cut or disassembled views.
  const profile = [
    [radius * 0.94, -depth],
    [outer * 0.91, -depth],
    [outer, -depth * 0.8],
    [outer, -depth * 0.18],
    [outer * 0.94, 0],
    [radius * 0.94, 0],
    [radius * 0.94, -depth]
  ];
  const geo = new T.LatheGeometry(
    profile.map(([r, y]) => new T.Vector2(r, y)),
    segments
  );
  geo.userData.pipeRings = [
    { kind: 'port', id, indices: Array.from({ length: segments }, (_, i) => i * profile.length + 5) }
  ];
  const sleeve = mesh(parent, material, geo, ...at);
  sleeve.quaternion.copy(placement);
  if (flange) {
    const center = vector(at);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3,
        pitch = radius * 1.48;
      const foot = new T.Vector3(Math.cos(angle) * pitch, -0.02 * depth, Math.sin(angle) * pitch)
        .applyQuaternion(placement)
        .add(center);
      bar(
        parent,
        material,
        foot.toArray(),
        foot
          .clone()
          .addScaledVector(normal, 0.2 * radius)
          .toArray(),
        0.145 * radius,
        6
      );
    }
  }
  return { id, at, axis: normal.toArray() };
}

// Each elbow has its own regularly spaced rings, independent of the length
// of the adjacent straights. Their tangents are analytic at both ends.
function centreline(points, bend) {
  const centres = [],
    tangents = [];
  function add(p, tangent) {
    if (centres.length && centres.at(-1).distanceToSquared(p) < 1e-14) return;
    centres.push(p);
    tangents.push(tangent.clone().normalize());
  }
  add(points[0], points[1].clone().sub(points[0]));
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const incoming = p.clone().sub(points[i - 1]),
      outgoing = points[i + 1].clone().sub(p);
    const setback = Math.min(bend, incoming.length() * 0.45, outgoing.length() * 0.45);
    incoming.normalize();
    outgoing.normalize();
    const cosine = T.MathUtils.clamp(incoming.dot(outgoing), -1, 1);
    if (cosine > 0.99999) {
      add(p, incoming);
      continue;
    }
    const a = p.clone().addScaledVector(incoming, -setback),
      b = p.clone().addScaledVector(outgoing, setback);
    const elbow = new T.QuadraticBezierCurve3(a, p, b);
    // A shallow jog needs fewer rings than a return bend with the same radius.
    const steps = Math.max(2, Math.ceil(Math.acos(cosine) / (quality.low ? 0.43 : 0.29)));
    for (let k = 0; k <= steps; k++) add(elbow.getPoint(k / steps), elbow.getTangent(k / steps));
  }
  add(points.at(-1), points.at(-1).clone().sub(points.at(-2)));
  const curve = new T.Curve();
  const slot = (t) => Math.round(t * (centres.length - 1));
  curve.getPointAt = (t, out = new T.Vector3()) => out.copy(centres[slot(t)]);
  curve.getTangentAt = (t, out = new T.Vector3()) => out.copy(tangents[slot(t)]);
  return { curve, spans: centres.length - 1 };
}

export function pipeRun(parent, material, id, from, to, via = [], radius = 0.05, bend = 0.14) {
  const points = [from.at, ...via, to.at].map(vector).filter((p, i, a) => !i || p.distanceToSquared(a[i - 1]) > 1e-12);
  for (const [port, atStart] of [
    [from, true],
    [to, false]
  ]) {
    const end = atStart ? points[0] : points.at(-1);
    const toward = (atStart ? points[1] : points.at(-2)).clone().sub(end);
    const normal = vector(port.axis);
    const neck = Math.min(radius * 1.4, toward.length() * 0.24);
    if (toward.normalize().dot(normal) < 0.999 && neck > 0.001) {
      points.splice(atStart ? 1 : points.length - 1, 0, end.clone().addScaledVector(normal, neck));
    }
  }
  const { curve, spans } = centreline(points, bend);
  // Small service tubes retain their smooth normals and machined end rings.
  const radial = quality.low ? (radius <= .04 ? 6 : 8) : radius > 0.075 ? 16 : 10;
  const geo = new T.TubeGeometry(curve, spans, radius, radial);
  geo.userData.pipeRings = [from, to].map((port, i) => ({
    kind: 'end',
    id,
    port: port.id,
    indices: Array.from({ length: radial }, (_, j) => i * spans * (radial + 1) + j)
  }));
  return mesh(parent, material, geo);
}

// Read the actual mating rings after batching and articulation. Invoked by the
// inspection hook and geometry tests only, never by the animation loop.
export function pipeSurvey(root) {
  const result = [];
  root.updateWorldMatrix(true, true);
  const point = new T.Vector3(),
    sum = new T.Vector3();
  root.traverse((object) => {
    const rings = object.geometry?.userData.pipeRings;
    if (!rings) return;
    let visible = true;
    for (let node = object; node; node = node.parent) visible &&= node.visible;
    for (const { kind, id, port, indices } of rings) {
      sum.set(0, 0, 0);
      for (const i of indices) sum.add(point.fromBufferAttribute(object.geometry.attributes.position, i));
      const at = sum.divideScalar(indices.length).applyMatrix4(object.matrixWorld).toArray();
      result.push({ kind, id, port, at, visible });
    }
  });
  return result;
}
