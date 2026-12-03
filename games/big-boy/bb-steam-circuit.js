// Cylinder saddles use the same drawing coordinates as the fixed smokebox.
// Each moving saddle converts those coordinates to its own cylinder origin.
import * as T from 'three';
import { BIG_BOY_SPECS, STEAM_PIPE_ANCHORS } from './specs.js';
import { bar, box, lathe, mesh } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { headerX } from './bb-steam-bank.js';

const { layout, cylinder, zPlanes } = BIG_BOY_SPECS;
const B = layout.boiler,
  A = STEAM_PIPE_ANCHORS;
const front = [1, 0, 0],
  aft = [-1, 0, 0],
  up = [0, 1, 0];
const rearSupply = { id: 'rear-saddle-in', at: [-1.54, 1.85, 0], axis: aft };
const rearReturn = { id: 'rear-saddle-out', at: [-1.98, 1.68, 0], axis: aft };

export function saddleBranches(g, m, engineId, sign) {
  const moving = engineId === 'front',
    cx = layout[engineId + 'Engine'].cylinderX;
  const stem = engineId + (sign > 0 ? '-right' : '-left'),
    z = zPlanes.steamChestCenter * sign;
  const live = moving ? A.liveFrontBall : A.liveRearBall;
  const liveX = live.x + (moving ? 0.19 : -0.25);
  const exhaustX = moving ? A.exhaustFrontBall.x - 0.09 : -1.73,
    exhaustY = moving ? 1.83 : 1.68;
  if (sign === 1) {
    box(g, m.castSteel, liveX - cx, live.y, 0, moving ? 0.4 : 0.53, 0.216, 0.39);
    box(g, m.castSteelDark, exhaustX - cx, exhaustY, 0, moving ? 0.27 : 0.45, 0.205, 0.41);
    pipePort(
      g,
      m.castSteel,
      moving ? 'live-front-ball' : 'live-rear-ball',
      [live.x - cx, live.y, 0],
      moving ? aft : front,
      0.115,
      'flange'
    );
    if (moving) {
      const ball = A.exhaustFrontBall;
      bar(g, m.castSteelDark, [exhaustX - cx, exhaustY, 0], [ball.x - cx, ball.y, 0], 0.15, 20);
      pipePort(g, m.castSteel, 'exhaust-front-ball', [ball.x - cx, ball.y, 0], [0.85, 0.53, 0], 0.145, 'socket');
    } else {
      bar(g, m.castSteel, [rearSupply.at[0] - cx + 0.035, live.y, 0], [liveX - cx, live.y, 0], 0.118, 20);
      for (const [p, r] of [
        [rearSupply, 0.101],
        [rearReturn, 0.114]
      ]) {
        const [x, y, z] = p.at;
        pipePort(g, m.castSteel, p.id, [x - cx, y, z], aft, r, 'flange');
      }
    }
  }
  for (const [which, fromX, fromY, dx, r, mat] of [
    ['live', liveX, live.y, -0.13, 0.089, m.castSteel],
    ['exhaust', exhaustX, exhaustY, 0.33, 0.103, m.castSteelDark]
  ]) {
    const start = pipePort(
      g,
      mat,
      stem + '-' + which + '-tee',
      [fromX - cx, fromY, sign * 0.234],
      [0, 0, sign],
      r,
      'flange'
    );
    const yy = cylinder.steamChestY + cylinder.valveRadius + 0.068;
    bar(g, mat, [dx, yy - 0.043, z], [dx, yy + 0.105, z], r * 1.17, 20);
    const end = pipePort(g, mat, stem + '-' + which + '-chest', [dx, yy + 0.136, z], up, r, 'flange');
    const lift = which === 'live' ? 1.91 : 2.0;
    pipeRun(
      g,
      mat,
      stem + '-' + which,
      start,
      end,
      [
        [fromX - cx, fromY, sign * 0.35],
        [dx, lift, sign * 0.7],
        [dx, lift + 0.07, z]
      ],
      r,
      0.13
    );
  }
  // Twin saddle cheeks carry the boiler and leave both central ball sockets clear.
  const shoeX = moving ? -0.39 : 0.08;
  box(g, m.castSteel, shoeX, 1.68, sign * 0.42, 0.3, 0.53, 0.23);
  box(g, m.castSteelDark, shoeX, 1.99, sign * 0.4, 0.38, 0.23, 0.27);
}

export const steamBulkheads = [
  { id: 'pressure', x: headerX, side: 1, r: 0.101 },
  { id: 'exhaust', x: B.stackRearX, side: -1, r: 0.114 }
];

const dropX = -1.785; // The service gap between the two longitudinal air tanks.
export function steamWalkway(g, m, side) {
  const panel = new T.Shape(),
    a = -10.8,
    b = 9.64;
  const near = -side * 1.17,
    far = -side * 1.63;
  panel.moveTo(a, near);
  panel.lineTo(b, near);
  panel.lineTo(b, far);
  panel.lineTo(a, far);
  panel.closePath();
  const r = side === 1 ? 0.101 : 0.114,
    z = side * 1.32,
    bore = new T.Path();
  bore.absarc(dropX, -z, r + 0.009, 0, Math.PI * 2, true);
  panel.holes.push(bore);
  const geo = new T.ExtrudeGeometry(panel, { depth: 0.083, bevelEnabled: false, curveSegments: 12 });
  mesh(g, m.boilerBlack, geo.rotateX(-Math.PI / 2), 0, 2.284 - 0.083 / 2, 0);
  lathe(
    g,
    m.castSteel,
    dropX,
    2.325,
    z,
    [
      [r + 0.003, -0.012],
      [r + 0.033, -0.012],
      [r + 0.033, 0.012],
      [r + 0.019, 0.016],
      [r + 0.015, 0.039],
      [r + 0.003, 0.039],
      [r + 0.003, -0.012]
    ],
    24
  );
}

function feedthrough(outer, inner, m, { id, x, side, r }) {
  const y = 2.6,
    ny = (y - B.centerY) / B.smokeboxRadius;
  const nz = side * Math.sqrt(1 - ny * ny),
    z = B.smokeboxRadius * nz;
  const along = (t) => [x, y + ny * t, z + nz * t];
  const pass = lathe(
    outer,
    m.castSteelDark,
    x,
    y,
    z,
    [
      [r * 0.96, -0.062],
      [r * 1.25, -0.062],
      [r * 1.25, 0.077],
      [r * 0.96, 0.077],
      [r * 0.96, -0.062]
    ],
    24
  );
  pass.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(0, ny, nz));
  const a = pipePort(inner, m.castSteel, id + '-sheet-inner', along(-0.1), [0, -ny, -nz], r, 'flange');
  const b = pipePort(outer, m.castSteel, id + '-sheet-outer', along(0.114), [0, ny, nz], r, 'flange');
  return [a, b];
}

export function boilerDistribution(outer, inner, m, headerOutlet) {
  const [steam, exhaust] = steamBulkheads.map((spec) => feedthrough(outer, inner, m, spec));
  pipeRun(
    inner,
    m.superheaterPipe,
    'hot-downcomer',
    headerOutlet,
    steam[0],
    [
      [headerX, headerOutlet.at[1], 0.62],
      [headerX, 3.54, 0.79],
      [headerX, 2.77, 0.82]
    ],
    0.101,
    0.15
  );
  for (const [index, [cross, mate, r, mat]] of [
    [steam[1], rearSupply, 0.101, m.castSteel],
    [exhaust[1], rearReturn, 0.114, m.castSteelDark]
  ].entries()) {
    const s = index ? -1 : 1,
      x = index ? -2.34 : -2.06,
      yy = mate.at[1],
      z = s * 1.32;
    pipeRun(
      outer,
      mat,
      index ? 'rear-exhaust-trunk' : 'rear-live-trunk',
      cross,
      mate,
      [
        [cross.at[0], 2.51, z],
        [dropX, 2.51, z],
        [dropX, 2.08, z],
        [dropX, 1.96, s * 0.99],
        [x, yy, s * 0.62],
        [x, yy, 0]
      ],
      r,
      0.16
    );
    for (const supportX of [0.65, 3.65, 5.75]) {
      bar(outer, mat, [supportX - 0.022, 2.51, z], [supportX + 0.022, 2.51, z], r + 0.014, 20);
      bar(outer, m.castSteelDark, [supportX, 2.295, z], [supportX, 2.51 - r, z], 0.032, 8);
    }
  }
  for (const x of [B.stackRearX, B.stackFrontX]) {
    const rear = x === B.stackRearX;
    const foot = pipePort(
      inner,
      m.castSteel,
      rear ? 'rear-nozzle-in' : 'exhaust-stack-ball',
      [x, A.exhaustSmokeboxBall.y, 0],
      rear ? [0, 0, -1] : [-0.85, -0.53, 0],
      rear ? 0.114 : 0.145,
      'flange'
    );
    if (rear)
      pipeRun(
        inner,
        m.castSteelDark,
        'rear-blast-elbow',
        exhaust[0],
        foot,
        [
          [x, 2.69, -0.88],
          [x, 2.69, -0.59],
          [x, 2.38, -0.29]
        ],
        0.114,
        0.14
      );
    // Closed outer profile with an open, turned nozzle lip, discharging into
    // the bellmouth above. The outlet is the intentional exhaust to atmosphere.
    const bottom = A.exhaustSmokeboxBall.y;
    lathe(
      inner,
      m.castSteel,
      x,
      bottom,
      0,
      [
        [0.068, 0.0],
        [0.174, -0.042],
        [0.202, 0.0],
        [0.198, 0.115],
        [0.167, 0.155],
        [0.122, 0.909],
        [0.123, 0.94],
        [0.117, 0.97],
        [0.092, 0.97],
        [0.098, 0.922]
      ],
      32
    );
    lathe(
      inner,
      m.smokeboxGraphite,
      x,
      3.66,
      0,
      [
        [0.292, 0.014],
        [0.307, 0],
        [0.323, 0.023],
        [0.308, 0.094],
        [0.228, 0.41],
        [0.228, 0.712],
        [0.274, 0.756],
        [0.276, 0.823],
        [0.208, 0.827],
        [0.204, 0.4],
        [0.289, 0.019]
      ],
      32
    );
  }
}
