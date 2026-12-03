import * as T from 'three';
import { bar, box, mesh } from './bb-geometry.js';
import { bakePaint } from './bb-scenery-batch.js';
import { TURNOUT, SIDING_LENGTH } from './bb-route.js';
import { BIG_BOY_SPECS } from './specs.js';

const { track } = BIG_BOY_SPECS,
  separation = 4.4,
  lead = 48;
const rail = track.railCenterHalf;
const tieTop = -track.railHeight - 0.018;
export function sidingOffset(x) {
  return separation * T.MathUtils.smoothstep(Math.min(x, SIDING_LENGTH - x), 0, lead);
}
function atOffset(z) {
  let lo = 0,
    hi = lead;
  for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if (sidingOffset(m) < z) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
// The stock head is interrupted by the diagonal flange groove in the cast frog.
export const frogOffset = atOffset(2 * rail);
export const frogHalf = 2.8;
export function buildSiding() {
  const group = new T.Group(),
    lamps = new T.Group();
  const [iron, head, wood, pale, stone, gravel] = [0x594a40, 0xc0bcb2, 0x695142, 0x786052, 0xb09d85, 0x8c7967].map(
    (color) => new T.MeshLambertMaterial({ color })
  );
  const signal = new T.MeshLambertMaterial({ color: 0xe37b41, emissive: 0xff6a20, emissiveIntensity: 0 });
  const frog = frogOffset;
  const yardPaint = new T.MeshLambertMaterial({ vertexColors: true });
  function hardware(g, reverse) {
    const dir = reverse ? -1 : 1,
      x = (u) => (reverse ? SIDING_LENGTH - u : u);
    function strip(a, za, b, zb, y, w, h, mat) {
      const o = box(g, mat, x((a + b) / 2), y, (za + zb) / 2, Math.hypot(b - a, zb - za), h, w);
      o.rotation.y = -Math.atan2(zb - za, dir * (b - a));
    }
    for (const sign of [-1, 1]) {
      const z = sign * (track.railCenterHalf - 0.155);
      strip(frog - 2.95, z - sign * 0.1, frog - 2.23, z, -0.052, 0.065, 0.09, head);
      strip(frog - 2.23, z, frog + 2.23, z, -0.052, 0.065, 0.09, head);
      strip(frog + 2.23, z, frog + 2.95, z - sign * 0.1, -0.052, 0.065, 0.09, head);
    }
    // Wing rail and pointed frog share the surveyed crossing angle.
    for (const side of [-1, 1]) {
      const a = frog + side * 0.68,
        b = frog + side * 2.7;
      strip(
        Math.min(a, b),
        sidingOffset(Math.min(a, b)) - rail + 0.135,
        Math.max(a, b),
        sidingOffset(Math.max(a, b)) - rail + 0.135,
        -0.047,
        0.063,
        0.081,
        head
      );
    }
    box(g, stone, x(6), -0.38, 3.35, 0.96, 0.4, 0.72);
    box(g, iron, x(6), -0.165, 1.22, 0.13, 0.065, 4.23);
    bar(g, iron, [x(6), -0.18, 3.35], [x(6), 1.1, 3.35], 0.073);
    bar(g, iron, [x(6), 0.33, 3.35], [x(5.3), 0.81, 3.35], 0.047);
    box(g, iron, x(6), 1.03, 3.35, 0.32, 0.4, 0.32);
    for (const d of [-1, 1])
      bar(lamps, signal, [x(6) + d * 0.154, 1.05, 3.35], [x(6) + d * 0.18, 1.05, 3.35], 0.114, 16);
  }
  // Short batches cull independently, including while approaching the loop end.
  for (let start = 0; start < SIDING_LENGTH; start += 56) {
    const end = Math.min(start + 56, SIDING_LENGTH),
      g = new T.Group();
    const stations = [start, end];
    for (let u = 0; u <= lead; u += 0.8) stations.push(u, SIDING_LENGTH - u);
    // Exact boundaries where the tapered tongue clears a stock rail or
    // passes the crossing nose. Split the metal section at each boundary.
    for (const w of [0.132, 0.044, 0.072])
      for (const d of [w, 2 * rail - w - 0.044, 2 * rail, 2 * rail + w + 0.044]) {
        const x = atOffset(d);
        stations.push(x, SIDING_LENGTH - x);
      }
    for (const u of [frog - frogHalf, frog + frogHalf]) stations.push(u, SIDING_LENGTH - u);
    const slices = [...new Set(stations.filter((x) => x >= start && x <= end))].sort((a, b) => a - b);
    const pos = [],
      idx = [],
      tints = [];
    function ribbon(a, b, profileA, profileB, mat) {
      const n = pos.length / 3;
      for (const [x, profile] of [
        [a, profileA],
        [b, profileB]
      ])
        for (const [z, y] of profile) {
          pos.push(x, y, z);
          tints.push(mat.color.r, mat.color.g, mat.color.b);
        }
      const k = profileA.length;
      for (let j = 0; j < k; j++) {
        const h = (j + 1) % k;
        idx.push(n + j, n + h, n + k + j, n + h, n + k + h, n + k + j);
      }
    }
    function railSection(x, side, w, base, top, interval) {
      const z = sidingOffset(x) + side * rail,
        lo = z - w / 2,
        hi = z + w / 2;
      // Subtract the stock rail section. At the frog allow flange passage.
      const bounds =
        interval === 0 ? [-rail + w / 2, rail - w / 2 - 0.044] : [rail + w / 2 + (side < 0 ? 0.044 : 0), Infinity];
      const l = T.MathUtils.clamp(bounds[0], lo, hi),
        r = Math.max(l, Math.min(hi, bounds[1]));
      return [
        [l, base],
        [l, top],
        [r, top],
        [r, base]
      ];
    }
    for (let j = 1; j < slices.length; j++) {
      const a = slices[j - 1],
        b = slices[j];
      function bed(x) {
        const d = sidingOffset(x),
          l = Math.max(1.655, d - 1.6),
          r = Math.max(l, d + 1.6);
        return [
          [Math.max(1.656, d - 2.1), -0.584],
          [l, -0.255],
          [r, -0.255],
          [Math.max(2.3, d + 2.1), -0.584]
        ];
      }
      ribbon(a, b, bed(a), bed(b), gravel);
      // Replace the main head locally with the nose and the wing. Their
      // oblique 44-mm flangeway follows the inside face of the diverging rail.
      const u = Math.min((a + b) / 2, SIDING_LENGTH - (a + b) / 2);
      if (Math.abs(u - frog) < frogHalf) {
        const halfHead = track.railHeadWidth / 2;
        for (const wing of [false, true]) {
          function stock(x) {
            const edge = sidingOffset(x) - rail + halfHead;
            const lo = rail - halfHead,
              hi = rail + halfHead;
            const l = wing ? T.MathUtils.clamp(edge + 0.044, lo, hi) : lo;
            const r = wing ? hi : T.MathUtils.clamp(edge, lo, hi);
            return [
              [l, -track.railHeight * 0.28],
              [l, 0],
              [r, 0],
              [r, -track.railHeight * 0.28]
            ];
          }
          const A = stock(a),
            B = stock(b);
          if (A[2][0] - A[0][0] + B[2][0] - B[0][0] > 1e-8) ribbon(a, b, A, B, head);
        }
      }
      for (const side of [-1, 1])
        for (const [w, base, top, mat] of [
          [0.132, tieTop, tieTop + 0.029, iron],
          [0.044, tieTop + 0.029, -0.045, iron],
          [0.072, -0.045, -0.001, head]
        ])
          for (const band of [0, 1]) {
            const A = railSection(a, side, w, base, top, band),
              B = railSection(b, side, w, base, top, band);
            if (A[2][0] - A[0][0] + B[2][0] - B[0][0] > 1e-8) ribbon(a, b, A, B, mat);
          }
    }
    for (let n = Math.ceil((TURNOUT + start) / track.sleeperSpacing); ; n++) {
      const x = n * track.sleeperSpacing - TURNOUT;
      if (x >= end) break;
      const d = sidingOffset(x),
        w = Math.min(d, track.sleeperWidth);
      if (w > 0.006)
        box(
          g,
          n % 4 ? wood : pale,
          x,
          tieTop - 0.003 - track.sleeperHeight / 2,
          d + track.sleeperWidth / 2 - w / 2,
          track.sleeperDepth,
          track.sleeperHeight,
          w
        );
    }
    if (start === 0 || end === SIDING_LENGTH) hardware(g, start !== 0);
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(tints, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    mesh(g, yardPaint, geo);
    bakePaint(g, yardPaint);
    group.add(g);
  }
  group.add(lamps);
  return {
    group,
    setLights(on) {
      signal.emissiveIntensity = on ? 3.7 : 0;
    }
  };
}
