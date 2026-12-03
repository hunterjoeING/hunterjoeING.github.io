// Pyle-National set, across the boiler with the dynamo on the fireman's (-Z) side.
import * as T from 'three';
import { bar, box, lathe, mesh, weld } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { BIG_BOY_SPECS } from './specs.js';
import { jacketRadius, valveBonnet } from './bb-service-pipes.js';
const B = BIG_BOY_SPECS.layout.boiler;
export const generatorAxis = [-8.65, 4.68, -0.42];
const [x, y] = generatorAxis;
const up = [0, 1, 0],
  left = [0, 0, -1],
  right = [0, 0, 1],
  fore = [1, 0, 0],
  aft = [-1, 0, 0];
const jacket = (z) => B.centerY + Math.sqrt((B.fireboxWidth / 2) ** 2 - z * z);
function run(g, m, id, a, dir, b, normal, via, radius = 0.019, bend = 0.085) {
  const p = pipePort(g, m, id + '-in', a, dir, radius);
  const q = pipePort(g, m, id + '-out', b, normal, radius);
  return pipeRun(g, m, id, p, q, via, radius, bend);
}

export function boilerWiring(g, m) {
  const source = [B.steamDomeX, 4.68, -0.62],
    inlet = [x + 0.185, y, -0.23];
  bar(g, m.castSteel, source, [source[0], source[1], -0.78], 0.072);
  valveBonnet(g, m, 'turbo-isolation', [source[0], source[1] + 0.042, -0.74], 0.063);
  run(
    g,
    m.castSteel,
    'generator-supply',
    [source[0], source[1], -0.8],
    left,
    inlet,
    fore,
    [
      [1.4, 4.68, -0.93],
      [1.04, 4.36, -0.94],
      [-6.3, 4.36, -0.94],
      [x + 0.43, 4.36, -0.94],
      [x + 0.43, y, -0.23]
    ],
    0.033
  );
  for (const sx of [-7.3, -5, -3, 0.5]) {
    const z = -0.94,
      base = B.centerY + Math.sqrt((sx < B.fireboxFrontX ? B.fireboxWidth / 2 : jacketRadius(sx)) ** 2 - z * z);
    bar(g, m.castSteel, [sx, base - 0.045, z], [sx, 4.36, z], 0.024);
    bar(g, m.castSteel, [sx - 0.021, 4.36, z], [sx + 0.021, 4.36, z], 0.042);
  }
  run(g, m.castSteel, 'generator-vent', [x, y, -0.08], right, [x, 4.9, 0.12], [0, -1, 0], [[x, y, 0.12]], 0.037);
  lathe(
    g,
    m.castSteel,
    x,
    4.9,
    0.12,
    [
      [0.053, -0.018],
      [0.06, 0],
      [0.06, 0.047],
      [0.039, 0.047],
      [0.038, 0]
    ],
    16
  );
  const j = [x + 0.33, 4.39, -0.74];
  box(g, m.castSteel, x + 0.33, 4.34, -0.74, 0.19, 0.16, 0.17);
  run(g, m.castSteel, 'wire-dynamo', [x + 0.14, y, -0.68], fore, j, up, [
    [x + 0.33, y, -0.68],
    [x + 0.33, 4.52, -0.74]
  ]);
  run(g, m.castSteel, 'wire-front', [j[0] + 0.095, 4.35, -0.74], fore, [9.49, 3.98, -0.99], aft, [
    [-7.9, 4.35, -0.74],
    [-7.6, 4.12, -1.04],
    [5.75, 4.08, -1.03],
    [6.23, 3.98, -1.02],
    [9.25, 3.98, -1.02]
  ]);
  box(g, m.castSteel, 9.54, 3.98, -0.99, 0.16, 0.13, 0.14);
  run(g, m.castSteel, 'wire-headlamp', [9.62, 3.98, -0.99], fore, [10.0, 3.06, -0.13], left, [
    [9.97, 3.98, -0.99],
    [10.0, 3.13, -0.97],
    [10.0, 3.06, -0.88]
  ]);
  for (const side of [-1, 1]) {
    const outletX = 9.54 + side * 0.038,
      clampX = 9.3 + side * 0.055;
    const steps = side < 0 ? 3 : 9;
    const arc = [];
    for (let i = 0; i <= steps; i++) {
      const angle = -0.85 + ((side * 0.5 + 0.85) * i) / steps;
      arc.push([clampX, B.centerY + 1.29 * Math.cos(angle), 1.29 * Math.sin(angle)]);
    }
    run(g, m.castSteel, 'wire-board-' + side, [outletX, 4.045, -0.99], up, [9.51, 4.335, side * 0.6], aft, [
      [outletX, 4.09, -0.99],
      ...arc
    ]);
  }
  run(g, m.castSteel, 'wire-cab', [j[0] - 0.095, 4.35, -0.74], aft, [B.cabFrontX, 4.19, -0.82], fore, [
    [-9.85, 4.35, -0.74],
    [-10.46, 4.19, -0.82]
  ]);
  for (const px of [-6.6, -3.3, 0.3, 3.6, 6.8, 8.7]) {
    const h = px > 6 ? 3.98 : 4.1,
      z = px > 6 ? -1.02 : -1.04;
    bar(g, m.castSteel, [px, h - 0.11, z + 0.055], [px, h, z], 0.018);
    bar(g, m.castSteel, [px - 0.022, h, z], [px + 0.022, h, z], 0.032);
  }
}

export function cabWiring(g, m, hard) {
  const tap = [B.cabFrontX, 4.19, -0.82];
  const inlet = pipePort(g, m.castSteel, 'cab-wire-bushing', [tap[0] - 0.05, tap[1], tap[2]], aft, 0.02);
  const j = [-11.02, 4.14, -1.31];
  box(g, m.castSteel, ...j, 0.11, 0.1, 0.1);
  run(
    g,
    m.castSteel,
    'wire-cab-lamp',
    [j[0], j[1], j[2] + 0.05],
    right,
    [-11.18, 4.22, -0.13],
    left,
    [
      [j[0], j[1], -1.1],
      [-11.18, 4.22, -0.96]
    ],
    0.014,
    0.06
  );
  bar(g, m.castSteel, [-11.18, 4.19, -0.12], [-11.18, B.cabTopY - 0.045, -0.12], 0.032);
  bar(g, m.headlightGlass, [-11.18, 4.13, -0.12], [-11.18, 4.195, -0.12], 0.041, 12);
  pipeRun(
    g,
    m.castSteel,
    'wire-footplate',
    inlet,
    hard,
    [
      [-10.96, 4.19, -0.82],
      [-11.02, 4.14, -1.31],
      [-12.93, 4.14, -1.31],
      [-12.93, 2.1, -1.31],
      [-12.93, 1.81, -0.97]
    ],
    0.02,
    0.085
  );
}
export function tenderWiring(g, m, hard) {
  const lamp = [-14.35, 3.37, 0];
  const end = pipePort(g, m.castSteel, 'wire-tail-lamp', lamp, right, 0.02);
  pipeRun(
    g,
    m.castSteel,
    'wire-tail',
    hard,
    end,
    [
      [-0.82, 1.84, -1.41],
      [-13.91, 1.84, -1.41],
      [-14.34, 2.04, -1.41],
      [-14.35, 3.37, -1.41],
      [-14.35, 3.37, -0.15]
    ],
    0.02,
    0.09
  );
}
export function generatorSet(m) {
  const root = new T.Group(),
    base = new T.Group(),
    lid = new T.Group(),
    rotor = new T.Group();
  root.userData.partId = 'turbogenerator';
  root.name = 'Pyle-National';
  for (const z of [-0.72, -0.23]) {
    for (const sx of [x - 0.11, x + 0.11]) {
      const foot = jacket(z) - 0.015;
      box(base, m.castSteelDark, sx, (foot + y - 0.13) / 2, z, 0.085, y - 0.13 - foot, 0.12);
    }
    box(base, m.castSteel, x, y - 0.14, z, 0.36, 0.065, 0.17);
  }
  function shell(g, r, z, length, start, arc, mat) {
    const geom = new T.LatheGeometry(
      [
        [r - 0.016, 0],
        [r, 0],
        [r, length],
        [r - 0.016, length]
      ].map(([a, b]) => new T.Vector2(a, b)),
      32,
      start,
      arc
    );
    mesh(g, mat, geom, x, y, z).rotation.x = Math.PI / 2;
  }
  for (const [z, len, r] of [
    [-0.88, 0.42, 0.156],
    [-0.44, 0.115, 0.106],
    [-0.32, 0.24, 0.188]
  ]) {
    shell(base, r, z, len, Math.PI, Math.PI, m.castSteelDark);
    shell(lid, r, z, len, 0, Math.PI, m.castSteel);
    for (const edge of [z, z + len - 0.019]) shell(base, r + 0.012, edge, 0.019, 0, 2 * Math.PI, m.castSteel);
  }
  for (const z of [-0.87, -0.57, -0.49, -0.1]) {
    bar(base, m.castSteel, [x, y, z], [x, y, z + 0.016], z < -0.45 ? 0.158 : 0.19, 32);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        r = z < -0.45 ? 0.133 : 0.16,
        px = x + r * Math.cos(a),
        py = y + r * Math.sin(a);
      bar(base, m.polishedSteel, [px, py, z - 0.006], [px, py, z + 0.023], 0.013, 6);
    }
  }
  for (let i = 0; i < 9; i++) {
    const a = (2 * Math.PI * i) / 9;
    bar(
      Math.cos(a) > 0 ? lid : base,
      m.castSteel,
      [x + 0.157 * Math.cos(a), y + 0.157 * Math.sin(a), -0.84],
      [x + 0.157 * Math.cos(a), y + 0.157 * Math.sin(a), -0.58],
      0.012,
      8
    );
  }
  rotor.position.set(x, y, 0);
  bar(rotor, m.polishedSteel, [0, 0, -0.87], [0, 0, -0.085], 0.035);
  bar(rotor, m.brass, [0, 0, -0.82], [0, 0, -0.57], 0.101, 24);
  for (let n = 0; n < 16; n++) {
    const a = (n * Math.PI) / 8;
    bar(
      rotor,
      m.rodFluteDark,
      [0.107 * Math.cos(a), 0.107 * Math.sin(a), -0.82],
      [0.107 * Math.cos(a + 0.22), 0.107 * Math.sin(a + 0.22), -0.57],
      0.012,
      8
    );
    const blade = box(rotor, m.brass, 0.124 * Math.cos(a), 0.124 * Math.sin(a), -0.215, 0.098, 0.021, 0.087);
    blade.rotation.set(0.25, 0, a + 0.36, 'ZYX');
  }
  bar(rotor, m.polishedSteel, [0, 0, -0.252], [0, 0, -0.18], 0.082, 24);
  for (const mesh of base.children) { mesh.userData.pickPartId = 'turbogenerator'; mesh.userData.breakId = 'dynamo'; }
  lid.traverse(o => { if (o.isMesh) o.userData.breakId = 'dynamo'; });
  root.add(weld(lid), weld(rotor));
  rotor.visible = false;
  return {
    root,
    base,
    update(dt, cut, powered) {
      lid.visible = !cut;
      rotor.visible = cut;
      if (cut && powered) rotor.rotation.z += dt * 6.4;
    }
  };
}
