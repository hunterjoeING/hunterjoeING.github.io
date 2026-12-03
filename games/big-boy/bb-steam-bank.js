// Axial section of the boiler: the sheet bores, expanded tube ends and
// element legs share one drilling layout. X is longitudinal, +Z is the cut side.
import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, mesh, lathe } from './bb-geometry.js';
import { archTubeBores } from './bb-firebox.js';
import { pipePort, pipeRun } from './bb-pipes.js';

const B = BIG_BOY_SPECS.layout.boiler;
const cy = B.centerY;
export const headerX = B.smokeboxRearX + 0.7;
export const flues = [
  [0.33, -0.18],
  [0.65, -0.18],
  [0.33, -0.48],
  [0.65, -0.48],
  [0.33, -0.78]
];
const elementRadius = 0.024,
  legOffset = 0.062;
const side = [0, 0, 1],
  aft = [-1, 0, 0],
  down = [0, -1, 0];

function tubeShell(group, material, x1, x2, y, z, radius, reveal = false) {
  // Retain a continuous half of the flue wall in the teaching section.
  const geometry = new T.CylinderGeometry(
    radius,
    radius,
    x2 - x1,
    reveal ? 16 : 12,
    1,
    true,
    reveal ? Math.PI / 2 : 0,
    reveal ? Math.PI : Math.PI * 2
  );
  geometry.rotateZ(Math.PI / 2);
  return mesh(group, material, geometry, (x1 + x2) / 2, y, z);
}

function sheet(group, material, x, outer, bores) {
  const shape = new T.Shape();
  shape.moveTo(0, -outer);
  shape.absarc(0, 0, outer, -Math.PI / 2, Math.PI / 2, false);
  shape.closePath();
  for (const [y, z, r] of bores) {
    const hole = new T.Path();
    hole.absarc(-z, y - cy, r, 0, 2 * Math.PI, true);
    shape.holes.push(hole);
  }
  const geo = new T.ExtrudeGeometry(shape, { depth: 0.052, bevelEnabled: false, curveSegments: 12 });
  geo.translate(0, 0, -0.026).rotateY(Math.PI / 2);
  const piece = mesh(group, material, geo, x, cy, 0);
  piece.name = 'tube-sheet';
}

export function boilerBank(g, m) {
  const rear = B.barrelRearX,
    front = B.barrelFrontX;
  const small = [];
  for (let row = -5; row <= 1; row++)
    for (let col = 0; col < 5; col++) {
      const y = cy + row * 0.16 - 0.08,
        z = -0.11 - col * 0.185;
      if (archTubeBores.some(([ay, az, r]) => Math.hypot(ay - y, az - z) < r + 0.052)) continue;
      if (Math.hypot(y - cy, z) < B.barrelFrontRadius - 0.12) small.push([y, z, 0.044]);
    }
  const dryY = cy + 0.976,
    dryZ = -0.16;
  const bores = [...small, ...flues.map(([y, z]) => [cy + y, z, 0.121])];
  sheet(g, m.castSteel, front, B.barrelFrontRadius - 0.013, [...bores, [dryY, dryZ, 0.092]]);
  sheet(g, m.castSteel, rear, B.barrelRearRadius - 0.013, [...bores, ...archTubeBores]);

  for (const [i, [y, z, r]] of small.entries()) {
    const tube = tubeShell(g, m.fireTubeSteel, rear - 0.03, front + 0.03, y, z, r - 0.001);
    const id = 'fire-tube-' + i;
    tube.geometry.userData.pipeRings = [0, 1].map((row) => ({
      kind: 'end',
      id,
      port: id + '-seat-' + row,
      indices: Array.from({ length: 12 }, (_, k) => row * 13 + k)
    }));
    for (const x of [rear - 0.031, front + 0.031]) {
      const lip = new T.TorusGeometry(r - 0.002, 0.0045, 5, 12).rotateY(Math.PI / 2);
      lip.userData.pipeRings = [
        { kind: 'port', id: id + '-seat-' + (x < 0 ? 0 : 1), indices: Array.from({ length: 12 }, (_, k) => k) }
      ];
      mesh(g, m.fireTubeSteel, lip, x, y, z);
    }
  }

  const satY = cy + 0.8,
    hotY = cy + 0.51;
  for (const [y, mat] of [
    [satY, m.fireTubeSteel],
    [hotY, m.superheaterPipe]
  ]) {
    bar(g, mat, [headerX, y, -0.751], [headerX, y, 0.29], 0.119, 28);
    for (const z of [-0.751, 0.295]) bar(g, m.castSteel, [headerX, y, z - 0.012], [headerX, y, z + 0.012], 0.132, 20);
    for (const z of [-0.44, 0.05]) {
      const wallY = cy + Math.sqrt(B.smokeboxRadius ** 2 - z * z);
      // The rear lugs rest on vertical hangers outside the paired chambers.
      bar(g, m.castSteelDark, [headerX + 0.07, y, z], [headerX + 0.205, y, z], 0.033);
      if (y === satY) bar(g, m.castSteelDark, [headerX + 0.193, hotY - 0.016, z], [headerX + 0.193, wallY, z], 0.033);
    }
  }
  const wetIn = pipePort(g, m.brass, 'header-dry-in', [headerX, satY, 0.37], side, 0.091, 'flange');
  const hotOut = pipePort(g, m.castSteel, 'header-hot-out', [headerX, hotY, 0.37], side, 0.101, 'flange');

  for (const [i, [height, z]] of flues.entries()) {
    const y = cy + height,
      r = 0.12;
    const cutFlue = tubeShell(g, m.fireTubeSteel, rear + 0.047, front - 0.047, y, z, r, true);
    cutFlue.name = 'large-flue-' + i;
    const liner = tubeShell(g, m.rodFluteDark, rear + 0.047, front - 0.047, y, z, r - 0.009, true);
    // The smoke-facing bore has inward normals and reversed winding.
    const shell = liner.geometry,
      index = shell.index.array;
    for (let k = 0; k < index.length; k += 3) [index[k + 1], index[k + 2]] = [index[k + 2], index[k + 1]];
    const normals = shell.attributes.normal.array;
    for (let k = 0; k < normals.length; k++) normals[k] *= -1;
    for (const sign of [-1, 1])
      box(g, m.fireTubeSteel, (front + rear) / 2, y + sign * (r - 0.0045), z, front - rear - 0.092, 0.009, 0.006);
    for (const x of [rear, front]) {
      const sleeve = tubeShell(g, m.fireTubeSteel, x - 0.049, x + 0.049, y, z, r);
      sleeve.name = 'large-flue-seat-' + i;
      const lip = new T.TorusGeometry(r - 0.006, 0.008, 6, 24).rotateY(Math.PI / 2);
      mesh(g, m.rodFluteDark, lip, x + (x === rear ? -0.043 : 0.043), y, z);
    }
    const headerZ = [-0.1, -0.239, -0.382, -0.53, -0.693][i];
    const a = pipePort(g, m.castSteel, 'header-wet-' + i, [headerX - 0.157, satY, headerZ], aft, elementRadius, 'union');
    const b = pipePort(g, m.castSteel, 'header-hot-' + i, [headerX - 0.157, hotY, headerZ], aft, elementRadius, 'union');
    // Ferrules extend the threaded header seats to the wall of each gallery.
    for (const yy of [satY, hotY]) bar(g, m.castSteel, [headerX - 0.142, yy, headerZ], [headerX - 0.08, yy, headerZ], 0.034);
    const turn = rear + 0.61;
    // The full 180-degree bend stays inside the large flue bore; its nearest
    // wall is still over half a metre from the rear tube sheet.
    pipeRun(
      g,
      m.superheaterPipe,
      'superheater-element-' + i,
      a,
      b,
      [
        [front + 0.43, satY, headerZ],
        [front + 0.17, y + legOffset, z],
        [turn + 0.09, y + legOffset, z],
        [turn, y + legOffset, z],
        [turn, y - legOffset, z],
        [turn + 0.09, y - legOffset, z],
        [front + 0.14, y - legOffset, z],
        [front + 0.43, hotY, headerZ]
      ],
      elementRadius,
      0.07
    );
  }

  const vx = B.steamDomeX,
    vz = dryZ;
  // The neck is carried on the barrel underneath the removable dome cover.
  lathe(
    g,
    m.castSteel,
    vx,
    cy + 1.2,
    vz,
    [
      [0.146, 0],
      [0.155, 0.045],
      [0.117, 0.063],
      [0.117, 0.13]
    ],
    28
  );
  const bodyY = cy + 1.267;
  const profile = [
    [0.083, -0.15],
    [0.107, -0.09],
    [0.151, -0.025],
    [0.15, 0.063],
    [0.103, 0.1],
    [0.098, 0.124],
    [0.039, 0.124]
  ];
  const body = lathe(g, m.brass, vx, bodyY, vz, profile, 32);
  body.geometry.userData.pipeRings = [
    { kind: 'gland', id: 'dome-regulator', indices: Array.from({ length: 32 }, (_, i) => i * profile.length + 6) }
  ];
  body.name = 'regulator-body';
  const stem = lathe(
    g,
    m.polishedSteel,
    vx,
    bodyY + 0.124,
    vz,
    [
      [0.039, 0],
      [0.039, 0.114]
    ],
    18
  );
  stem.geometry.userData.pipeRings = [
    { kind: 'spindle', id: 'dome-regulator', indices: Array.from({ length: 18 }, (_, i) => i * 2) }
  ];
  stem.name = 'regulator-spindle';
  lathe(
    g,
    m.copper,
    vx,
    bodyY + 0.225,
    vz,
    [
      [0.056, 0],
      [0.093, 0.025],
      [0.091, 0.045],
      [0.047, 0.062],
      [0, 0.065]
    ],
    24
  );
  // Slotted pickup cage admits steam from the dome directly to the side of
  // the poppet housing. The slot mouths deliberately open into steam space.
  bar(g, m.brass, [vx - 0.151, bodyY, vz], [vx - 0.084, bodyY, vz], 0.076, 24);
  for (const dx of [-0.288, -0.247, -0.206, -0.166])
    bar(g, m.castSteel, [vx + dx, bodyY, vz], [vx + dx + 0.017, bodyY, vz], 0.081, 18);
  for (let j = 0; j < 6; j++) {
    const ang = (j * Math.PI) / 3,
      y = bodyY + 0.068 * Math.cos(ang),
      z = vz + 0.068 * Math.sin(ang);
    bar(g, m.brass, [vx - 0.289, y, z], [vx - 0.137, y, z], 0.011, 8);
  }
  const dryStart = pipePort(g, m.brass, 'regulator-out', [vx, bodyY - 0.174, vz], down, 0.09, 'flange');
  // A true bored bulkhead with ferrules either side carries the dry pipe.
  const dryA = pipePort(g, m.castSteel, 'dry-sheet-a', [front - 0.069, dryY, dryZ], aft, 0.09, 'socket');
  const dryB = pipePort(g, m.castSteel, 'dry-sheet-b', [front + 0.069, dryY, dryZ], [1, 0, 0], 0.09, 'socket');
  pipeRun(g, m.fireTubeSteel, 'dry-barrel', dryStart, dryA, [[vx, dryY, vz]], 0.09, 0.105);
  pipeRun(
    g,
    m.fireTubeSteel,
    'dry-smokebox',
    dryB,
    wetIn,
    [
      [front + 0.175, dryY, dryZ],
      [front + 0.3, dryY, 0.46],
      [headerX, dryY, 0.54],
      [headerX, satY, 0.54]
    ],
    0.09,
    0.14
  );
  return hotOut;
}
