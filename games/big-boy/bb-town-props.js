import * as T from 'three';
import { bar, box, lathe, mesh, plate } from './bb-geometry.js';
export function bench(g, m, x, y, z) {
  for (const s of [-0.61, 0.61]) {
    box(g, m.iron, x + s, y + 0.24, z, 0.095, 0.48, 0.42);
    bar(g, m.iron, [x + s, y + 0.26, z + 0.16], [x + s, y + 0.94, z + 0.25], 0.035);
  }
  for (const dz of [-0.14, 0.015, 0.17]) box(g, m.wood, x, y + 0.51, z + dz, 1.58, 0.075, 0.135);
  for (const h of [0.73, 0.91]) box(g, m.wood, x, y + h, z + 0.22, 1.58, 0.125, 0.055);
}
export function crate(g, m, x, y, z, r = 0.68) {
  box(g, m.wood, x, y + r * 0.48, z, r, r * 0.94, r * 0.82);
  for (const d of [-1, 1]) {
    for (const s of [-1, 1])
      box(g, m.trim, x + s * r * 0.41, y + r * 0.48, z + d * r * 0.417, r * 0.085, r * 0.94, 0.033);
    bar(
      g,
      m.trim,
      [x - r * 0.36, y + 0.085, z + d * r * 0.421],
      [x + r * 0.36, y + r * 0.86, z + d * r * 0.421],
      0.032,
      4
    );
  }
}
export function barrel(g, m, x, y, z) {
  lathe(
    g,
    m.wood,
    x,
    y,
    z,
    [
      [0, 0],
      [0.255, 0],
      [0.317, 0.24],
      [0.33, 0.44],
      [0.312, 0.67],
      [0.256, 0.88],
      [0, 0.88]
    ],
    12
  );
  for (const [h, r] of [
    [0.13, 0.291],
    [0.37, 0.327],
    [0.69, 0.307]
  ])
    lathe(
      g,
      m.iron,
      x,
      y + h,
      z,
      [
        [r - 0.009, 0],
        [r + 0.008, 0],
        [r + 0.012, 0.039],
        [r - 0.009, 0.039]
      ],
      12
    );
}
function wheel(g, m, x, y, z, r) {
  mesh(g, m.iron, new T.TorusGeometry(r, 0.039, 6, 24), x, y, z);
  for (let n = 0; n < 6; n++) {
    const a = (n * Math.PI) / 6,
      dx = r * Math.cos(a),
      dy = r * Math.sin(a);
    bar(g, m.wood, [x - dx, y - dy, z], [x + dx, y + dy, z], 0.024, 6);
  }
  bar(g, m.iron, [x, y, z - 0.1], [x, y, z + 0.1], 0.094, 10);
}
export function wagon(g, m, x, y, z, covered) {
  const scale = covered ? 1 : 0.7,
    r = 0.5 * scale;
  const frame = new T.Group();
  frame.position.set(x, y, z);
  g.add(frame);
  for (const dx of [-0.97, 0.91]) {
    bar(frame, m.iron, [dx, r, -0.81 * scale], [dx, r, 0.81 * scale], 0.068);
    for (const sign of [-1, 1]) wheel(frame, m, dx, r, sign * 0.77 * scale, r);
  }
  const sill = r + 0.16;
  box(frame, m.wood, 0, sill, 0, 2.77, 0.16, 1.4 * scale);
  if (!covered) {
    crate(frame, m, 0.51, sill + 0.08, 0, 0.6);
    crate(frame, m, -0.39, sill + 0.08, -0.06, 0.43);
    bar(frame, m.iron, [-1.28, sill, 0], [-2.08, sill + 0.49, 0], 0.039);
    return;
  }
  for (const s of [-1, 1]) box(frame, m.wood, 0, sill + 0.24, s * 0.68, 2.78, 0.41, 0.075);
  // Barrel roof runs along X; fabric is open at both ends.
  const positions = [],
    indices = [];
  for (const xx of [-1.4, -0.92, -0.46, 0, 0.46, 0.92, 1.4]) {
    for (let n = 0; n <= 16; n++) {
      const a = (n * Math.PI) / 16,
        rad = 0.77 + 0.032 * Math.cos(xx * 13.4);
      positions.push(xx, sill + 0.51 + rad * Math.sin(a), rad * Math.cos(a));
    }
  }
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 16; j++) {
      const a = i * 17 + j;
      indices.push(a, a + 17, a + 1, a + 1, a + 17, a + 18);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  mesh(frame, m.canvas, geo);
  for (const xx of [-1.4, -0.92, 0, 0.92, 1.4])
    for (let n = 0; n < 12; n++) {
      const a = (n * Math.PI) / 12,
        b = ((n + 1) * Math.PI) / 12,
        r = 0.79;
      bar(
        frame,
        m.wood,
        [xx, sill + 0.51 + r * Math.sin(a), r * Math.cos(a)],
        [xx, sill + 0.51 + r * Math.sin(b), r * Math.cos(b)],
        0.016,
        6
      );
    }
  box(frame, m.wood, -1.11, sill + 0.51, 0, 0.39, 0.17, 1.3);
  for (const s of [-1, 1]) bar(frame, m.wood, [-1.21, sill, s * 0.51], [-3.4, 0.28, s * 0.64], 0.055);
}
export function windpump(g, m, x, z) {
  const height = 7.6;
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      bar(g, m.wood, [x + a, 0, z + b], [x + a * 0.22, height, z + b * 0.22], 0.092, 6);
      for (let j = 0; j < 3; j++) {
        const h = j * 2.35,
          w = 1 - (0.78 * h) / height,
          ww = w - (0.78 * 2.35) / height;
        bar(g, m.iron, [x + a * w, h, z + b * w], [x - a * ww, h + 2.35, z + b * ww], 0.036, 5);
      }
    }
  bar(g, m.iron, [x, height, z - 0.66], [x, height, z + 0.65], 0.11);
  for (let j = 0; j < 16; j++) {
    const blade = plate(
      g,
      m.zinc,
      [
        [0.35, -0.045],
        [1.6, -0.2],
        [1.68, 0.22],
        [0.47, 0.1]
      ],
      0.045,
      x,
      height,
      z - 0.69,
      0
    );
    blade.rotation.z = (j * Math.PI) / 8;
  }
  for (const r of [0.49, 1.26]) mesh(g, m.iron, new T.TorusGeometry(r, 0.026, 5, 32), x, height, z - 0.64);
  bar(g, m.iron, [x, height, z + 0.09], [x + 1.85, height + 0.33, z + 1.8], 0.05);
  plate(
    g,
    m.trim,
    [
      [0, 0],
      [1, 0.48],
      [1, -0.28]
    ],
    0.1,
    x + 1.22,
    height + 0.22,
    z + 1.4
  );
  box(g, m.wood, x - 1.6, 0.38, z - 1.5, 2.65, 0.76, 0.9);
  box(g, m.zinc, x - 1.6, 0.775, z - 1.5, 2.48, 0.018, 0.74);
}
