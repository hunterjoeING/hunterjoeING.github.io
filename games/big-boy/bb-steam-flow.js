// Centreline samples for the teaching overlay come from the installed pipe
// meshes. This keeps steam inside the corresponding branch after an edit.
import { Vector3 } from 'three';
import { BIG_BOY_SPECS, STEAM_PIPE_ANCHORS } from './specs.js';

const { boiler, hingeX } = BIG_BOY_SPECS.layout;
const v = new Vector3();
function point(p, moving = false) {
  return { x: p.x, y: p.y, z: p.z, moving };
}
function route(points) {
  let total = 0;
  const distances = points.map((p, i) => {
    const prev = points[i - 1];
    if (prev) total += Math.hypot(p.x - prev.x, p.y - prev.y, p.z - prev.z);
    return total;
  });
  return { points, distances, total };
}
function pose(dst, p, cos, sin) {
  dst.set(p.x, p.y, p.z);
  if (p.moving) {
    const dx = p.x - hingeX;
    dst.x = hingeX + cos * dx + sin * p.z;
    dst.z = cos * p.z - sin * dx;
  }
}
function sample(path, t, cos, sin, out) {
  const d = t * path.total;
  let a = 0,
    b = path.points.length - 1;
  while (b - a > 1) {
    const i = (a + b) >> 1;
    if (path.distances[i] < d) a = i;
    else b = i;
  }
  const p = path.points[a],
    q = path.points[b];
  const f = (d - path.distances[a]) / (path.distances[b] - path.distances[a] || 1);
  pose(out, p, cos, sin);
  pose(v, q, cos, sin);
  out.lerp(v, f);
}

export function buildSteamFlow(root) {
  const parts = new Map(),
    gasTubes = [];
  const other = new Vector3();
  root.updateWorldMatrix(true, true);
  root.traverse((o) => {
    const rings = o.geometry?.userData.pipeRings;
    if (!rings) return;
    const ends = new Map();
    const pos = o.geometry.attributes.position;
    for (const r of rings) {
      if (r.kind !== 'end') continue;
      if (r.id.startsWith('fire-tube-') && r.port.endsWith('-seat-0')) {
        v.set(0, 0, 0);
        for (const i of r.indices) v.add(other.fromBufferAttribute(pos, i));
        gasTubes.push(point(v.divideScalar(r.indices.length).applyMatrix4(o.matrixWorld)));
      }
      if (
        !/^(dry-|superheater-element-|hot-downcomer|rear-(live|exhaust)-trunk|rear-blast-elbow|(?:front|rear)-(?:left|right)-(?:live|exhaust)$)/.test(
          r.id
        )
      )
        continue;
      if (!ends.has(r.id)) ends.set(r.id, []);
      ends.get(r.id).push(r);
    }
    for (const [id, [first, last]] of ends) {
      // A pipeRun has one seam vertex after the unique vertices of each ring.
      const radial = first.indices.length,
        stride = radial + 1,
        points = [];
      for (let i = first.indices[0]; i <= last.indices[0]; i += stride) {
        v.fromBufferAttribute(pos, i)
          .lerp(other.fromBufferAttribute(pos, i + radial / 2), 0.5)
          .applyMatrix4(o.matrixWorld);
        points.push(point(v, id.startsWith('front-')));
      }
      parts.set(id, points);
    }
  });
  const live = [],
    spent = [],
    A = STEAM_PIPE_ANCHORS;
  const reverse = (id) => parts.get(id).slice().reverse();
  for (let n = 0; n < 20; n++) {
    const front = (n & 1) === 1,
      side = n & 2 ? 'left' : 'right';
    const branch = (front ? 'front-' : 'rear-') + side,
      coil = n >> 2;
    const draw = parts.get('dry-smokebox'),
      loop = parts.get('superheater-element-' + coil);
    // Flow crosses the wet and hot galleries independently to the selected pair of seats.
    const inlet = draw.at(-1),
      outlet = parts.get('hot-downcomer')[0];
    const raw = [
      ...parts.get('dry-barrel'),
      ...draw,
      { ...inlet, z: loop[0].z },
      ...loop,
      { ...outlet, z: loop.at(-1).z },
      ...parts.get('hot-downcomer'),
      ...parts.get('rear-live-trunk')
    ];
    if (front) raw.push(point(A.liveRearBall), point(A.liveFrontBall, true));
    const hot = route([...raw, ...parts.get(branch + '-live')]);
    hot.wetEnd = hot.distances[raw.indexOf(loop[0])] / hot.total;
    hot.hotStart = hot.distances[raw.indexOf(loop.at(-1))] / hot.total;
    live.push(hot);
    const stack = front ? boiler.stackFrontX : boiler.stackRearX;
    const discharge = front
      ? [point(A.exhaustFrontBall, true), point(A.exhaustSmokeboxBall)]
      : [...reverse('rear-exhaust-trunk'), ...parts.get('rear-blast-elbow')];
    spent.push(route([...reverse(branch + '-exhaust'), ...discharge, { x: stack, y: boiler.stackTopY, z: 0 }]));
  }
  let cos = 1,
    sin = 0;
  return {
    gasTubes,
    setYaw(yaw) {
      cos = Math.cos(yaw);
      sin = Math.sin(yaw);
    },
    sample(type, n, t, out, section) {
      const path = (type === 2 ? live : spent)[n % live.length];
      if (section==='boiler') t*=path.hotStart;
      if (section==='delivery') t=path.hotStart+(1-path.hotStart)*t;
      sample(path, t, cos, sin, out);
      return type === 2 ? Math.max(0, Math.min(1, (t - path.wetEnd) / (path.hotStart - path.wetEnd))) : 0;
    }
  };
}
