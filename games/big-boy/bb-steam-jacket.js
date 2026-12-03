// Cylindrical chart for the boiler cladding. Each circular opening is sampled
// on the sheet itself; the face beneath a boss or stack is actually pierced.
import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { quality } from './bb-quality.js';
import { steamBulkheads } from './bb-steam-circuit.js';

const B = BIG_BOY_SPECS.layout.boiler;
export function jacketHoles(smoke, side, ports = []) {
  const holes = [];
  const place = (x, angle, width, arc = width) => holes.push({ x, angle, width, arc });
  if (smoke) {
    for (const x of [B.stackRearX, B.stackFrontX]) place(x, 0, 0.286);
    // Flared underside of the smokebox saddle admits the swinging exhaust
    // elbow throughout the travel of its spherical joint.
    place(7.91, Math.PI, 0.65, 0.9);
    for (const spec of steamBulkheads)
      if (spec.side === side) place(spec.x, Math.acos((2.6 - B.centerY) / B.smokeboxRadius), spec.r * 1.04);
  } else place(B.steamDomeX, 0, 0.4);
  for (const p of ports) {
    const [x, y, z] = p.at;
    if (smoke !== x >= B.smokeboxRearX || Math.sign(z) !== side) continue;
    const r = p.id.startsWith('check-seat') ? 0.094 : p.id.startsWith('blower-bulkhead') ? 0.027 : 0.034;
    place(x, Math.atan2(Math.abs(z), y - B.centerY), r);
  }
  return holes;
}

export function boilerJacket(smoke, side, material, ports) {
  const rear = smoke ? B.smokeboxRearX : B.barrelRearX,
    front = smoke ? B.smokeboxFrontX : B.barrelFrontX;
  const rRear = smoke ? B.smokeboxRadius : B.barrelRearRadius,
    rFront = B.barrelFrontRadius;
  const slope = (rFront - rRear) / (front - rear),
    radius = (x) => rRear + slope * (x - rear);
  const mid = (rear + front) / 2,
    holes = jacketHoles(smoke, side, ports);
  const slices = new Set();
  const segments = quality.low ? 24 : 40;
  for (let i = 0; i <= segments; i++) slices.add((Math.PI * i) / segments);
  for (const h of holes) {
    h.span = h.arc / radius(h.x);
    for (let i = 0; i <= 16; i++) {
      const t = h.angle + h.span * Math.cos((i * Math.PI) / 16);
      if (t > 0 && t < Math.PI) slices.add(t);
    }
  }
  const theta = [...slices].sort((a, b) => a - b);
  const positions = [],
    normals = [],
    uv = [],
    indices = [];
  function vertex(x, t) {
    positions.push(x - mid, radius(x) * Math.cos(t), side * radius(x) * Math.sin(t));
    const n = Math.hypot(slope, 1);
    normals.push(-slope / n, Math.cos(t) / n, (side * Math.sin(t)) / n);
    uv.push(x - rear, t / Math.PI);
  }
  for (let i = 1; i < theta.length; i++) {
    const a = theta[i - 1],
      b = theta[i],
      between = (a + b) / 2;
    if (b - a < 1e-8) continue;
    const local = holes.filter((h) => Math.abs(between - h.angle) < h.span).sort((l, r) => l.x - r.x);
    const dx = (h, t) => h.width * Math.sqrt(Math.max(0, 1 - ((t - h.angle) / h.span) ** 2));
    let leftA = rear,
      leftB = rear;
    for (let j = 0; j <= local.length; j++) {
      const h = local[j],
        rightA = h ? h.x - dx(h, a) : front,
        rightB = h ? h.x - dx(h, b) : front;
      const n = positions.length / 3;
      vertex(leftA, a);
      vertex(leftB, b);
      vertex(rightB, b);
      vertex(rightA, a);
      if (side > 0) indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
      else indices.push(n, n + 2, n + 1, n, n + 3, n + 2);
      if (h) {
        leftA = h.x + dx(h, a);
        leftB = h.x + dx(h, b);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  const shell = new T.Mesh(geometry, material);
  shell.castShadow = shell.receiveShadow = true;
  return shell;
}
