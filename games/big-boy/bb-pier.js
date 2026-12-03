import * as T from 'three';
import { mesh } from './bb-geometry.js';
import { WATER_Y, groundLevel } from './bb-terrain.js';
import { RIVER } from './bb-route.js';

// The pointed upstream nose rises back towards the bearings. The downstream
// end is semicircular. Streamlined courses continue below the water line.
function footprint(center, progress) {
  if (!center) {
    const x = 1.87 - 0.21 * progress, z = 2.45 - 0.28 * progress;
    return [[-x, -z], [x, -z], [x, z], [-x, z]];
  }
  const w = 1.65 - 0.63 * progress;
  const nose = 5.3 - 2.78 * progress ** 1.45, tail = 1.27 + 0.42 * (1 - progress);
  const pts = [[-w, -1.13], [0, -nose], [w, -1.13]];
  for (let i = 0; i <= 8; i++) {
    const theta = Math.PI * i / 8;
    pts.push([w * Math.cos(theta), tail + w * 1.04 * Math.sin(theta)]);
  }
  return pts;
}
function scale(ring, k) { return ring.map(([x, z]) => [x * k, z * k]); }
function masonry(group, mat, x, lower, upper, y, h, lid = true) {
  const pos = [], uv = [];
  function vertex(p, up) {
    pos.push(x + p[0], y + up * h, p[1]);
    uv.push(p[0], p[1]);
  }
  for (let i = 0; i < lower.length; i++) {
    const j = (i + 1) % lower.length;
    vertex(lower[i], 0); vertex(upper[j], 1); vertex(lower[j], 0);
    vertex(lower[i], 0); vertex(upper[i], 1); vertex(upper[j], 1);
    if (lid && i > 0 && i < lower.length - 1) {
      vertex(upper[0], 1); vertex(upper[j], 1); vertex(upper[i], 1);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  mesh(group, mat, geo);
}
export function bridgeSeat(group, x, capTop, center, stone, sill, low) {
  const foot = -8.65, neck = capTop - 0.39;
  const ringAt = y => footprint(center, T.MathUtils.clamp((y - (WATER_Y - 0.46)) / (neck - (WATER_Y - 0.46)), 0, 1));
  const stoneColor = [0xb39c86, 0xb7a18d, 0xaf9983, 0xba9f87, 0xb69c87].map(color => new T.MeshLambertMaterial({ color }));
  const wet = new T.MeshLambertMaterial({ color: 0x817766 });
  const foundation = ringAt(foot);
  masonry(group, stone, x, scale(foundation, 1.31), scale(foundation, 1.25), foot - 0.41, 0.42);
  const plinth = ringAt(WATER_Y + 0.18);
  masonry(group, wet, x, scale(foundation, 1.25), scale(plinth, 1.06), foot, WATER_Y - 0.32 - foot);
  masonry(group, wet, x, scale(plinth, 1.075), scale(plinth, 1.075), WATER_Y - 0.32, 0.38);
  masonry(group, stone, x, scale(plinth, 1.075), scale(plinth, 1.05), WATER_Y + 0.06, 0.12);
  const y0 = WATER_Y + 0.18, rows = Math.ceil((neck - y0) / 0.224);
  const height = (neck - y0) / rows;
  for (let n = 0; n < rows; n++) {
    const y = y0 + n * height, lower = ringAt(y), upper = ringAt(y + height);
    masonry(group, stone, x, scale(lower, 0.981), scale(upper, 0.981), y, height, false);
    for (let i = 0; i < lower.length; i++) {
      const j = (i + 1) % lower.length;
      const len = Math.hypot(lower[j][0] - lower[i][0], lower[j][1] - lower[i][1]);
      const count = Math.ceil(len / 0.77);
      function blockFace(ring, begin, end) {
        const [ax, az] = ring[i], [bx, bz] = ring[j];
        const at = t => [ax + (bx - ax) * t, az + (bz - az) * t];
        const a = at(begin + 0.006 / len), b = at(end - 0.006 / len);
        return [a, b, [b[0] * 0.97, b[1] * 0.97], [a[0] * 0.97, a[1] * 0.97]];
      }
      for (let k = 0; k < count; k++) {
        const offset = n % 2 ? 0.28 : -0.16;
        const begin = k ? (k + offset) / count : 0, end = k < count - 1 ? (k + 1 + offset) / count : 1;
        masonry(group, stoneColor[(2 * n + 3 * i + k) % 5], x, blockFace(lower, begin, end), blockFace(upper, begin, end), y + 0.006, height - 0.012);
      }
    }
  }
  for (const [offset, h, lower, upper] of [[-0.39, 0.12, 1.01, 1.115], [-0.27, 0.065, 1.115, 1.115], [-0.205, 0.205, 1.18, 1.18]]) {
    masonry(group, sill, x, scale(ringAt(neck), lower), scale(ringAt(neck), upper), capTop + offset, h);
  }
  // Bank protection around the submerged foot and a pitching apron sloping
  // up to the waterline. The nose and its footing stay readable above water.
  const apron = [];
  for (let i = 0; i < 32; i++) {
    const a = 2 * Math.PI * i / 32, sin = Math.sin(a);
    apron.push([Math.cos(a) * 2.1, sin * (sin < 0 ? 5.3 : 3.3)]);
  }
  masonry(group, wet, x, scale(apron, 1.40), scale(apron, .89), foot - 0.05, WATER_Y - 0.59 - foot + 0.05);
  const rockGeo = new T.DodecahedronGeometry(1, 0);
  for (let i = 0; i < (low ? 25 : 54); i++) {
    const a = 2.39996 * i, d = 1.02 + 0.31 * (0.5 + 0.5 * Math.sin(i * 9.18));
    const dx = Math.cos(a) * 2.1 * d, z = Math.sin(a) * (Math.sin(a) < 0 ? 5.3 : 3.3) * d;
    const floor = groundLevel(RIVER + x + dx, z, low ? 8 : 4);
    const y = i % 3 === 0 ? floor - 0.1 : WATER_Y - 0.59 - (Math.max(.89, d) - .89) * (WATER_Y - 0.59 - foot + 0.05) / 0.51;
    const rock = mesh(group, stoneColor[i % 5], rockGeo, x + dx, y, z);
    rock.rotation.y = a;
    rock.scale.set(0.36 + 0.12 * Math.sin(i), 0.22 + 0.07 * Math.cos(i), 0.46);
  }
}
