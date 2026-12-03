import * as T from 'three';
import { box, mesh, lathe, bar, weld } from './bb-geometry.js';
import { RIVER, BRIDGE_HALF, TURNOUT, SIDING_LENGTH, stationOffset } from './bb-route.js';
import { WATER_Y, FORMATION, groundLevel, riverCenter } from './bb-terrain.js';
import { BIG_BOY_SPECS } from './specs.js';
import { quality } from './bb-quality.js';

const { track, layout } = BIG_BOY_SPECS;
const diffuse = (color) => new T.MeshLambertMaterial({ color });
const deck = -track.railHeight - 0.018 - track.sleeperHeight;

function girder(g, m, a, b, width, depth = width) {
  const start = new T.Vector3(...a),
    end = new T.Vector3(...b),
    d = end.clone().sub(start);
  const piece = box(g, m, 0, 0, 0, width, d.length(), depth);
  piece.position.copy(start).lerp(end, 0.5);
  piece.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
  return piece;
}
function buildCrossing() {
  const g = new T.Group(),
    steel = diffuse(0x474747),
    edge = diffuse(0x77533c);
  const stone = diffuse(0xa78870),
    sill = diffuse(0xc3a88a);
  const span = BRIDGE_HALF;
  for (const z of [-1.02, 1.02]) {
    // Continuous deck stringers bear on two pin-connected Pratt spans.
    box(g, steel, 0, deck - 0.23, z, span * 2, 0.46, 0.24);
    for (const x of [-span / 2, span / 2]) {
      box(g, steel, x, deck - 3.52, z, span, 0.22, 0.21);
      for (let j = 0; j <= 6; j++) {
        const a = x - span / 2 + (j * span) / 6;
        box(g, steel, a, deck - 1.85, z, 0.18, 3.38, 0.19);
        box(g, edge, a, deck - 3.47, z, 0.46, 0.35, 0.23);
        if (j === 6) continue;
        const b = a + span / 6;
        girder(g, edge, [a, deck - (j < 3 ? 0.32 : 3.47), z], [b, deck - (j < 3 ? 3.47 : 0.32), z], 0.15, 0.18);
      }
    }
  }
  for (let n = -6; n <= 6; n++) {
    const x = (n * span) / 6;
    box(g, steel, x, deck - 0.55, 0, 0.24, 0.34, 2.38);
    box(g, steel, x, deck - 3.5, 0, 0.14, 0.14, 2.24);
    if (n < 6) girder(g, edge, [x, deck - 3.5, -1], [x + span / 6, deck - 3.5, 1], 0.09);
  }
  for (const x of [-span, 0, span]) {
    const center = x === 0;
    // End gussets reach slightly below the chord. A steel shoe, transverse
    // rocker pin and sole plate transfer each node reaction to the stone cap.
    const bearingTop = deck - 3.47 - 0.35 / 2;
    const capTop = bearingTop - 0.36;
    const top = capTop - 0.18;
    box(g, stone, x, (top - 9.4) / 2, 0, center ? 2 : 3.4, top + 9.4, 4.0);
    box(g, sill, x, top + 0.09, 0, center ? 2.45 : 3.8, 0.18, 4.32);
    for (const z of [-1.02, 1.02]) {
      box(g, steel, x, capTop + 0.045, z, 0.84, 0.09, 0.56);
      bar(g, edge, [x, capTop + 0.18, z - 0.29], [x, capTop + 0.18, z + 0.29], 0.09, 16);
      box(g, steel, x, bearingTop - 0.045, z, 0.64, 0.09, 0.49);
    }
    if (!center) {
      // Retaining backwall meets the earth approach and the last tie.
      const out = x + Math.sign(x) * 1.24;
      box(g, stone, out, (deck + top) / 2, 0, 1.2, deck - top, 4.26);
      for (const z of [-1.96, 1.96]) box(g, stone, out + Math.sign(x) * 1.45, -1.98, z, 3.1, 2.92, 0.34);
    }
  }
  const bank = diffuse(0x687746),
    rush = diffuse(0x998549),
    bark = diffuse(0x635140);
  // Locate the actual waterline on the tessellated banks. Flood level, valley
  // slope and triangle size all change where a tuft should take root.
  function shore(z, side) {
    const center = riverCenter(z);
    let lo = 2,
      hi = 38;
    for (let n = 0; n < 11; n++) {
      const d = (lo + hi) / 2;
      if (groundLevel(center + side * d, z, quality.low ? 8 : 4) < WATER_Y) lo = d;
      else hi = d;
    }
    return center + side * hi;
  }
  const crown = new T.IcosahedronGeometry(1, 0);
  for (let i = 0; i < 176; i++) {
    const z = 150 * Math.sin(i * 17.27),
      side = i % 2 ? 1 : -1;
    if (Math.abs(z) < 5) continue;
    const s = shore(z, side) + side * (0.35 + 0.3 * Math.sin(i * 8.72));
    const y = groundLevel(s, z, quality.low ? 8 : 4),
      x = s - RIVER;
    for (let n = 0; n < 4; n++) {
      const px = x + n * 0.11,
        pz = z + Math.sin(n * 2 + i) * 0.15;
      girder(
        g,
        n === 0 ? rush : bank,
        [px, y - 0.12, pz],
        [px + 0.15 * Math.sin(i + n), y + 0.52 + n * 0.12, pz + 0.15 * n],
        0.064,
        0.047
      );
    }
    if (i % 4 === 0) {
      const zz = z + 1.5,
        sx = shore(zz, side) + side * 2.35,
        xx = sx - RIVER;
      const yy = groundLevel(sx, zz, quality.low ? 8 : 4),
        h = 1.25 + (i % 7 === 0 ? 2.55 : 0);
      bar(g, bark, [xx, yy - 0.24, zz], [xx + 0.14, yy + h, zz], 0.1, 7);
      for (const d of [-1, 0, 1]) {
        const spread = 0.39 * h * d;
        bar(g, bark, [xx, yy + h * 0.65, zz], [xx + spread, yy + h * (1.15 - 0.15 * Math.abs(d)), zz], 0.055, 6);
        mesh(g, bank, crown, xx + spread, yy + h * (1.36 - 0.18 * Math.abs(d)), zz).scale.set(
          h * 0.53,
          h * 0.49,
          h * 0.51
        );
      }
    }
  }
  weld(g);
  const positions = [],
    colors = [],
    idx = [];
  const deep = new T.Color(0x396567),
    shoal = new T.Color(0x8caaa0);
  for (let j = 0; j <= 96; j++) {
    const z = (j - 48) * 4,
      x = riverCenter(z) - RIVER;
    for (const f of [-1, -0.68, 0, 0.68, 1]) {
      positions.push(x + f * 28, WATER_Y, z);
      const tint = deep.clone().lerp(shoal, Math.abs(f) ** 3 * 0.72 + 0.035 * Math.sin(j));
      colors.push(tint.r, tint.g, tint.b);
    }
    if (j < 96)
      for (let k = 0; k < 4; k++) {
        const a = j * 5 + k;
        idx.push(a, a + 5, a + 1, a + 1, a + 5, a + 6);
      }
  }
  const river = new T.BufferGeometry();
  river.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  river.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  river.setIndex(idx);
  river.computeVertexNormals();
  const uv = positions.flatMap((v, i) => (i % 3 === 1 ? [] : [v / (i % 3 === 0 ? 14 : 7)]));
  river.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  const n = 64,
    ripples = new Uint8Array(n * n * 4);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n,
        b = (2 * Math.PI * j) / n;
      const value = 203 + 42 * Math.pow(0.5 + 0.5 * Math.sin(7 * a + 2 * Math.sin(b) + Math.sin(a + 3 * b)), 6);
      ripples.set([value, value, value, 255], 4 * (j * n + i));
    }
  const map = new T.DataTexture(ripples, n, n);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  const water = mesh(
    g,
    new T.MeshPhongMaterial({ vertexColors: true, map, shininess: 36, specular: 0x899f9d }),
    river
  );
  water.name = 'river';
  return g;
}

const throwLength = 48,
  separation = 5.8;
export function sidingOffset(x) {
  return separation * T.MathUtils.smoothstep(x, 0, throwLength);
}

function buildSiding() {
  const g = new T.Group(),
    wood = diffuse(0x6a4834),
    iron = diffuse(0x53504a);
  const tank = diffuse(0xa17a4c),
    roof = diffuse(0x596562),
    concrete = diffuse(0xba9e80);
  const gravel = diffuse(0x8c7c69),
    rail = diffuse(0xafaaa0),
    red = diffuse(0xcb603a);
  const top = -track.railHeight - 0.018;
  const firstTie = Math.ceil(TURNOUT / track.sleeperSpacing) * track.sleeperSpacing - TURNOUT;
  for (let x = firstTie; x < SIDING_LENGTH; x += track.sleeperSpacing) {
    const z = sidingOffset(x),
      width = Math.min(track.sleeperWidth, z);
    if (width < 0.1) continue;
    // At the turnout the long bearers extend the main ties on the field side.
    box(
      g,
      wood,
      x,
      top - track.sleeperHeight / 2 - 0.003,
      z + track.sleeperWidth / 2 - width / 2,
      track.sleeperDepth,
      track.sleeperHeight,
      width
    );
  }
  function offsetRail(offset, x0, x1, material, width, height, y, blade = false) {
    for (let x = x0; x < x1; ) {
      const b = Math.min(x < throwLength ? x + 1.5 : x1, x1);
      const z = offset + sidingOffset(x),
        zz = offset + sidingOffset(b);
      const w = blade ? width * Math.min(1, (x + 1) / 7) : width;
      const piece = box(g, material, (x + b) / 2, y, (z + zz) / 2, Math.hypot(b - x, zz - z) + 0.007, height, w);
      piece.rotation.y = -Math.atan2(zz - z, b - x);
      x = b;
    }
  }
  const ground = -0.265;
  // Trapezoidal ballast prism, smoothly widened over the turnout.
  const positions = [],
    idx = [];
  for (const x of [...Array.from({ length: 25 }, (_, i) => i * 2), SIDING_LENGTH + 1]) {
    const z = sidingOffset(x);
    for (const [h, w] of [
      [FORMATION - 0.05, -2.05],
      [ground, -1.38],
      [ground, 1.38],
      [FORMATION - 0.05, 2.05]
    ])
      positions.push(x, h, z + w);
    const a = positions.length / 3 - 4;
    if (a) for (let k = 0; k < 3; k++) idx.push(a + k - 4, a + k - 3, a + k, a + k, a + k - 3, a + k + 1);
  }
  const bed = new T.BufferGeometry();
  bed.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  bed.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((positions.length / 3) * 2), 2));
  bed.setIndex(idx);
  bed.computeVertexNormals();
  mesh(g, gravel, bed);
  for (const side of [-1, 1]) {
    offsetRail(side * track.railCenterHalf, 1.8, SIDING_LENGTH, iron, 0.132, 0.032, top + 0.013, true);
    offsetRail(side * track.railCenterHalf, 1.8, SIDING_LENGTH, iron, 0.043, 0.144, -0.091);
    offsetRail(side * track.railCenterHalf, 1.8, side < 0 ? 15.6 : SIDING_LENGTH, rail, 0.072, 0.044, -0.023, true);
    if (side < 0) offsetRail(-track.railCenterHalf, 16.3, SIDING_LENGTH, rail, 0.072, 0.044, -0.023);
  }
  const frog = throwLength / 3;
  function checkRail(a, b, width) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1];
    const head = -0.019;
    const piece = box(
      g,
      iron,
      (a[0] + b[0]) / 2,
      (top + head) / 2,
      (a[1] + b[1]) / 2,
      Math.hypot(dx, dz),
      head - top,
      width
    );
    piece.rotation.y = -Math.atan2(dz, dx);
  }
  for (const sign of [-1, 1]) {
    const z = sign * 0.6;
    checkRail([frog - 2.65, z - sign * 0.1], [frog - 2, z], 0.061);
    checkRail([frog - 2, z], [frog + 2, z], 0.061);
    checkRail([frog + 2, z], [frog + 2.65, z - sign * 0.1], 0.061);
  }
  checkRail([frog - 0.72, 0.79], [frog + 1.2, 1.1], 0.063);
  box(g, iron, 4, -0.17, 1.19, 0.12, 0.07, 4.12);
  box(g, concrete, 4, -0.39, 3.1, 0.88, 0.4, 0.65);
  bar(g, iron, [4, -0.2, 3.1], [4, 1.1, 3.1], 0.09);
  box(g, iron, 4, 1.06, 3.1, 0.28, 0.32, 0.28);
  box(g, red, 4.145, 1.06, 3.1, 0.016, 0.18, 0.18);
  girder(g, iron, [4, 0.34, 3.1], [3.32, 0.81, 3.1], 0.055);
  const stop = SIDING_LENGTH - 0.7;
  for (const z of [separation - 0.75, separation + 0.75]) {
    girder(g, iron, [stop - 1.12, -0.05, z], [stop, 0.92, z], 0.145);
    girder(g, iron, [stop + 0.45, -0.05, z], [stop, 0.92, z], 0.145);
  }
  box(g, wood, stop, 0.9, separation, 0.24, 0.34, 2.25);
  // Timber tank, tied bents, conical roof, a hinged delivery spout and its stay.
  const tx = 81,
    tz = 13.0;
  for (const x of [-1.6, 1.6])
    for (const z of [-1.6, 1.6]) {
      box(g, concrete, tx + x, FORMATION + 0.14, tz + z, 0.64, 0.34, 0.64);
      box(g, wood, tx + x, 2.13, tz + z, 0.35, 4.91, 0.35);
      if (z < 0) box(g, wood, tx + x, 4.49, tz, 0.4, 0.4, 4.58);
      girder(g, wood, [tx + x, 0.1, tz + z], [tx - x, 4.38, tz + z], 0.16);
      girder(g, wood, [tx + x, 0.1, tz + z], [tx + x, 4.38, tz - z], 0.16);
    }
  lathe(
    g,
    tank,
    tx,
    4.62,
    tz,
    [
      [0, 0],
      [2.65, 0],
      [2.67, 0.17],
      [2.67, 3.68],
      [0, 3.68]
    ],
    36
  );
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24,
      x = tx + 2.67 * Math.cos(a),
      z = tz + 2.67 * Math.sin(a);
    bar(g, wood, [x, 4.78, z], [x, 8.29, z], 0.014, 5);
  }
  for (const h of [0.2, 0.6, 1.18, 2.04, 3.16, 3.58])
    lathe(
      g,
      iron,
      tx,
      4.62 + h,
      tz,
      [
        [2.668, 0],
        [2.7, 0],
        [2.7, 0.052],
        [2.668, 0.055]
      ],
      36
    );
  lathe(
    g,
    roof,
    tx,
    8.28,
    tz,
    [
      [0, 0],
      [2.94, 0],
      [2.95, 0.09],
      [0.3, 1.13],
      [0, 1.17]
    ],
    36
  );
  bar(g, iron, [tx, 5.08, tz - 2.42], [tx, 5.08, tz - 3.45], 0.24);
  bar(g, iron, [tx, 5.08, tz - 3.45], [tx, 4.91, separation + 0.23], 0.185);
  bar(g, iron, [tx, 4.91, separation + 0.23], [tx, 4.54, separation + 0.23], 0.19);
  bar(g, iron, [tx, 7.21, tz - 2.6], [tx, 4.96, separation + 0.65], 0.033);
  return weld(g);
}
export function buildWayside(scene) {
  const crossing = buildCrossing(),
    siding = buildSiding();
  for (const obj of [crossing, siding]) {
    obj.visible = false;
    obj.traverse((o) => {
      o.castShadow = false;
    });
    scene.add(obj);
  }
  function place(obj, station, length, art) {
    const delta = -stationOffset(art.distance, station);
    obj.visible = delta < 255 && delta + length > -255;
    if (!obj.visible) return;
    const p = art.frame.at(delta);
    obj.position.set(layout.rearEngine.midX + p.x, 0, p.z);
    obj.rotation.y = p.yaw;
  }
  function update(art) {
    if (!art.railway) return;
    place(crossing, RIVER, BRIDGE_HALF, art);
    place(siding, TURNOUT, SIDING_LENGTH, art);
  }
  return { update, crossing, siding };
}
