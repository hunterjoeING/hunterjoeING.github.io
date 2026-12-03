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
  const w = 1.37 - 0.35 * progress;
  const nose = 5.46 - 2.72 * progress ** 4.0, tail = 1.27 + 0.42 * (1 - progress);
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
  const plinthTop = WATER_Y + (center ? .82 : .48);
  const plinth = ringAt(plinthTop);
  masonry(group, wet, x, scale(foundation, 1.25), scale(plinth, 1.06), foot, WATER_Y - 0.32 - foot);
  masonry(group, wet, x, scale(plinth, 1.027), scale(plinth, 1.027), WATER_Y - 0.32, 0.38);
  masonry(group, stone, x, scale(plinth, 1.027), scale(plinth, 1.012), WATER_Y + 0.06, plinthTop - WATER_Y - .06);
  const y0 = plinthTop, rows = Math.ceil((neck - y0) / 0.224);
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
  // Separate boulders key into the riverbed around the submerged footing.
  const rockGeo = new T.DodecahedronGeometry(1, 0);
  for (let i = 0; i < (low ? 25 : 54); i++) {
    const a = 2.39996 * i, d = 1.02 + 0.31 * (0.5 + 0.5 * Math.sin(i * 9.18));
    const dx = Math.cos(a) * 2.1 * d, z = Math.sin(a) * (Math.sin(a) < 0 ? 5.3 : 3.3) * d;
    const floor = groundLevel(RIVER + x + dx, z, low ? 8 : 4);
    const y = floor + .04;
    const rock = mesh(group, stoneColor[i % 5], rockGeo, x + dx, y, z);
    rock.rotation.y = a;
    rock.scale.set(0.36 + 0.12 * Math.sin(i), 0.22 + 0.07 * Math.cos(i), 0.46);
  }
  if (center) {
    // Uneven piles of riprap touch the stream bed. Only their crowns break
    // the surface, leaving the pointed nose and masonry courses exposed.
    for(const [dx,z] of [[-.77,-4.55],[.76,-4.14],[1.42,-2.62],[-1.4,-1.4],[.72,2.88]]) {
      const bed=groundLevel(RIVER+x+dx,z,low?8:4);
      const layers=Math.max(1,Math.ceil((WATER_Y-bed)/.43));
      for(let k=0;k<layers;k++) {
        const a=k*2.399+z, u=(k+.5)/layers, r=.57-.21*u;
        for(const shift of [-1,1]) {
          const rock=mesh(group,stoneColor[(2*k+(shift+1))%5],rockGeo,
            x+dx+shift*r*.54*Math.cos(a),bed+(WATER_Y-bed+.16)*u,z+shift*r*.54*Math.sin(a));
          rock.rotation.y=a+shift;
          rock.scale.set(r,.39,r*.93);
        }
      }
    }
  }
}
