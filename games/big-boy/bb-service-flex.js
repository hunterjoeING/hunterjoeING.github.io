import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, sides, weld } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
const { hingeX, frontEngine, rearEngine } = BIG_BOY_SPECS.layout;
const up = [0, 1, 0],
  down = [0, -1, 0];

export function serviceJoints(s) {
  const z = (n) => s * n;
  const joints = [
    {
      id: 'compressor-air',
      a: [9.44, 2.77, z(1.38)],
      b: [10.35, 1.73, z(0.77)],
      radius: 0.046,
      via: [
        [9.7, 2.77, z(1.38)],
        [9.9, 2.44, z(1.28)],
        [9.94, 1.75, z(1.16)],
        [10.14, 1.73, z(0.77)]
      ]
    },
    {
      id: 'compressor-steam',
      a: [9.44, 2.95, z(1.35)],
      b: [10.35, 2.09, z(0.77)],
      radius: 0.034,
      via: [
        [9.78, 2.95, z(1.35)],
        [10.02, 2.64, z(1.22)],
        [10.05, 2.18, z(0.91)],
        [10.17, 2.09, z(0.77)]
      ]
    }
  ];
  for (const [i, x] of sandGaps(frontEngine).entries())
    joints.push({
      id: 'sand-flex-' + i,
      a: [x, 2.12, z(0.97)],
      b: [x, 1.84, z(0.72)],
      radius: 0.029,
      start: down,
      end: up,
      via: [
        [x, 2.03, z(0.97)],
        [x, 1.95, z(0.73)]
      ]
    });
  if (s < 0)
    joints.push({
      id: 'heater-exhaust',
      a: [9.44, 3.12, -1.34],
      b: [10.55, 2.14, -0.983],
      radius: 0.041,
      end: [0, 0, -1],
      via: [
        [9.7, 3.12, -1.34],
        [10.22, 2.77, -1.29],
        [10.44, 2.25, -1.19],
        [10.55, 2.14, -1.15]
      ]
    });
  if (s > 0)
    joints.push({
      id: 'train-brake',
      a: [-0.85, 1.51, 0.44],
      b: [-0.23, 1.51, 0.44],
      radius: 0.033,
      via: [
        [-0.74, 1.49, 0.42],
        [-0.6, 1.37, 0.39],
        [-0.44, 1.37, 0.39],
        [-0.32, 1.49, 0.42]
      ]
    });
  return joints.map((j) => ({ ...j, id: j.id + '-' + s, start: j.start ?? [1, 0, 0], end: j.end ?? [-1, 0, 0] }));
}
export function sandGaps(engine) {
  return [1, 0].map((i) => (engine.driverXs[i] + engine.driverXs[i + 1]) / 2);
}
export function sandShoe(g, m, s, x, id) {
  const z = 0.72 * s;
  // Carrier on the frame rail, rubber-isolated clamp and replaceable discharge shoe.
  bar(g, m.castSteel, [x, 1.3, s * 0.515], [x, 1.3, z], 0.05);
  box(g, m.castSteel, x, 1.11, z + s * 0.038, 0.061, 0.42, 0.045);
  bar(g, m.castSteel, [x, 0.94, z], [x, 1.33, z], 0.042, 10);
  bar(g, m.castSteel, [x, 0.146, z], [x, 0.247, z], 0.05, 10);
  return pipePort(g, m.castSteel, id, [x, 0.267, z], up, 0.029);
}
export function pilotServiceSockets(g, m, s) {
  for (const [i, j] of serviceJoints(s).entries()) {
    pipePort(g, m.castSteel, j.id + '-moving', j.b, j.end, j.radius);
    if (i < 2 || j.id.startsWith('heater-exhaust')) continue;
    if (j.id.startsWith('train-brake')) {
      bar(g, m.castSteel, [-0.23, 1.51, 0.44], [-0.13, 1.51, 0.44], 0.052);
      bar(g, m.castSteel, [-0.16, 1.51, 0.44], [-0.16, 1.51, 0.59], 0.042);
      const start = pipePort(g, m.castSteel, 'pilot-trainline', [-0.12, 1.51, 0.44], [1, 0, 0], 0.033);
      const end = { id: 'pilot-cock-in', at: [11.64, 1.17, 0.54], axis: [-1, 0, 0] };
      pipeRun(
        g,
        m.castSteel,
        'pilot-brake-pipe',
        start,
        end,
        [
          [0.5, 1.51, 0.44],
          [0.8, 1.58, 0.44],
          [9.63, 1.58, 0.44],
          [9.97, 1.24, 0.42],
          [11.27, 1.24, 0.42],
          [11.48, 1.17, 0.54]
        ],
        0.033
      );
      continue;
    }
    const [x, y, z] = j.b;
    box(g, m.castSteel, x, 1.63, s * 0.619, 0.11, 0.14, 0.245);
    bar(g, m.castSteel, [x, 1.6, z], [x, y, z], 0.047);
    const top = pipePort(g, m.castSteel, j.id + '-pipe', [x, 1.59, z], down, j.radius);
    const shoe = sandShoe(g, m, s, x, j.id + '-shoe');
    pipeRun(g, m.castSteel, j.id + '-delivery', top, shoe, [], j.radius);
  }
}
export function fixedSandShoe(g, m, s, i) {
  return sandShoe(g, m, s, sandGaps(rearEngine)[i], 'sand-rear-nozzle-' + i + '-' + s);
}

// Each hose shares the rear frame only at its supply socket. The last ring is
// carried rigidly by the leading engine. Smoothly distribute that displacement
// over the flexible length. All the hoses on a side share one welded mesh.
export function buildServiceFlex(root, m) {
  const bundles = sides.map((s) => {
    const group = new T.Group();
    group.userData.partId = 'articulated_chassis';
    const routes=serviceJoints(s);
    if(s>0)routes.push({id:'independent',a:[-.85,1.50,.31],b:[-.23,1.50,.31],start:[1,0,0],end:[-1,0,0],
      via:[[-.72,1.47,.31],[-.62,1.32,.29],[-.45,1.32,.29],[-.33,1.47,.31]],radius:.022});
    for (const j of routes) {
      const start = { id: j.id + '-fixed', at: j.a, axis: j.start };
      const end = { id: j.id + '-moving', at: j.b, axis: j.end };
      pipeRun(group, m.castSteelDark, j.id, start, end, j.via, j.radius, 0.12);
    }
    root.add(group);
    return { group, s, apply: bindHoses(group, hingeX) };
  });
  return {
    groups: bundles.map(h => h.group),
    setCutaway(cut) {
      for (const h of bundles) h.group.visible = !cut || h.s < 0;
    },
    update(yaw) {
      for (const h of bundles) h.apply(yaw, 0, 0);
    }
  };
}

// A closed ring keeps its seat's angle. A cubic blend distributes yaw and
// lateral displacement across the rest of each rubber hose.
export function bindHoses(group, pivotX) {
  const weights = [];
  for (const hose of group.children) {
    const geo = hose.geometry;
    const count = geo.attributes.position.count;
    const endRingLength = geo.userData.pipeRings[0].indices.length + 1;
    const lastRing = count / endRingLength - 1;
    for (let i = 0; i < count; i++) {
      const t = Math.floor(i / endRingLength) / lastRing;
      weights.push(t * t * (3 - 2 * t));
    }
  }
  const mesh = weld(group).children[0];
  const geo = mesh.geometry,
    pos = geo.attributes.position,
    norm = geo.attributes.normal;
  pos.setUsage(T.DynamicDrawUsage);
  norm.setUsage(T.DynamicDrawUsage);
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 1.3;
  const rest = pos.array.slice(),
    restN = norm.array.slice();
  let oldYaw = 0,
    oldX = 0,
    oldZ = 0;
  return (yaw, x, zShift) => {
    if (yaw === oldYaw && x === oldX && zShift === oldZ) return;
    oldYaw = yaw;
    oldX = x;
    oldZ = zShift;
    const c = Math.cos(yaw) - 1,
      sn = Math.sin(yaw);
    for (let i = 0, k = 0; i < weights.length; i++, k += 3) {
      const w = weights[i],
        dx = rest[k] - pivotX,
        z = rest[k + 2];
      pos.array[k] = rest[k] + w * (c * dx + sn * z + x);
      pos.array[k + 2] = z + w * (c * z - sn * dx + zShift);
      const nx = restN[k],
        nz = restN[k + 2];
      norm.array[k] = nx + w * (c * nx + sn * nz);
      norm.array[k + 2] = nz + w * (c * nz - sn * nx);
    }
    pos.needsUpdate = norm.needsUpdate = true;
  };
}
