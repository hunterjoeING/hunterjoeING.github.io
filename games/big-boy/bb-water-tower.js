import * as T from 'three';
import { box, bar, lathe } from './bb-geometry.js';
import { FORMATION } from './bb-terrain.js';
import { bakePaint } from './bb-scenery-batch.js';
export function buildWaterTower(girder) {
  const g = new T.Group();
  const [concrete, wood, tank, iron, roof] = [0xba9e80, 0x6a4834, 0xa17a4c, 0x53504a, 0x596562].map(
    (color) => new T.MeshLambertMaterial({ color })
  );
  // Timber tank, tied bents, conical roof, a hinged delivery spout and its stay.
  const tx = 0,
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
  bar(g, iron, [tx, 5.08, tz - 3.45], [tx, 4.91, 4.4 + 0.23], 0.185);
  bar(g, iron, [tx, 4.91, 4.4 + 0.23], [tx, 4.54, 4.4 + 0.23], 0.19);
  bar(g, iron, [tx, 7.21, tz - 2.6], [tx, 4.96, 4.4 + 0.65], 0.033);
  return bakePaint(g);
}
