import * as T from 'three';
import { bar, box, mesh, sides, weld } from './bb-geometry.js';
import { BIG_BOY_SPECS } from './specs.js';
const { cabRearX } = BIG_BOY_SPECS.layout.boiler;
export const feedY = 2.27,
  feedZ = -0.32;

// Pins are children of their own vehicle. Each moving span is modelled on
// the +X axis from zero to one and placed between those two physical seats.
export function buildDrawgear(root, body, fixed, m) {
  const loco = new T.Group();
  root.add(loco);
  const pin = (parent, x) => bar(parent, m.polishedSteel, [x, 1.16, 0], [x, 1.52, 0], 0.08, 20);
  const a = cabRearX + 0.27,
    b = -0.48;
  for (const [g, x, dir] of [
    [loco, a, 1],
    [fixed, b, -1]
  ]) {
    box(g, m.castSteelDark, x + dir * 0.34, 1.48, 0, 1.04, 0.23, 1.18);
    box(g, m.castSteel, x, 1.21, 0, 0.49, 0.085, 0.48);
    box(g, m.castSteel, x, 1.44, 0, 0.49, 0.075, 0.48);
    box(g, m.castSteelDark, x - dir * 0.17, 1.64, 0, 0.17, 0.27, 1.69);
    for (const z of [-0.62, 0.62]) {
      box(g, m.castSteel, x - dir * 0.28, 1.67, z, 0.21, 0.23, 0.31);
      bar(g, m.castSteel, [x, 1.48, z], [x, 1.81, z], 0.05);
    }
    box(g, m.castSteel, x, 1.98, 0, 0.64, 0.12, 2.38);
    bar(g, m.rodFluteDark, [x, 2.04, -1.15], [x, 2.04, 1.15], 0.043);
  }
  const locoPin = pin(loco, a),
    tenderPin = pin(fixed, b);
  const spans = [],
    start = new T.Vector3(),
    end = new T.Vector3(),
    delta = new T.Vector3();
  function span(group, fx, fy, fz, tx, ty, tz) {
    spans.push({ group, fx, fy, fz, tx, ty, tz });
    root.add(group);
    return group;
  }
  const link = new T.Group();
  box(link, m.castSteel, 0.5, 0, 0, 1, 0.124, 0.255);
  for (const x of [0, 1]) bar(link, m.castSteel, [x, -0.062, 0], [x, 0.062, 0], 0.147, 20);
  const drawbar = span(weld(link), a, 1.34, 0, b, 1.34, 0);
  const apron = new T.Group();
  box(apron, m.castSteelDark, 0.5, 0, 0, 1, 0.064, 2.15);
  for (let i = 1; i < 8; i++) box(apron, m.castSteel, i / 8, 0.035, 0, 0.025, 0.014, 2.06);
  span(weld(apron), a + 0.12, 2.075, 0, b - 0.14, 2.035, 0);
  const feed = new T.Group();
  bar(feed, m.castSteelDark, [0, 0, 0], [1, 0, 0], 0.195, 24);
  for (const x of [0.06, 0.78]) bar(feed, m.castSteel, [x, 0, 0], [x + 0.13, 0, 0], 0.222, 24);
  const ball = new T.SphereGeometry(0.218, 16, 10);
  for (const [housing, x, direction] of [
    [loco, cabRearX, 1],
    [fixed, -0.04, -1]
  ]) {
    mesh(housing, m.castSteel, ball, x, feedY, feedZ);
    bar(
      housing,
      m.castSteelDark,
      [x + direction * 0.1, feedY, feedZ],
      [x + direction * 0.18, feedY, feedZ],
      0.23,
      20
    );
  }
  span(weld(feed), cabRearX, feedY, feedZ, -0.04, feedY, feedZ);
  for (const s of sides) {
    const z = s * 0.83;
    const hose = new T.Group();
    const pts = [
      [0, 0, 0],
      [0.1, -0.04, 0],
      [0.25, -0.28, s * 0.07],
      [0.46, -0.37, s * 0.12],
      [0.62, -0.36, s * 0.12],
      [0.82, -0.21, s * 0.06],
      [1, 0, 0]
    ];
    const path = new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v)));
    mesh(hose, m.castSteelDark, new T.TubeGeometry(path, 24, 0.05, 8));
    bar(hose, m.brass, pts[3], pts[4], 0.073, 12);
    for (const [g, x] of [
      [loco, a],
      [fixed, b]
    ])
      bar(g, m.castSteel, [x, 1.6, s * 0.56], [x, 1.6, z], 0.078);
    span(weld(hose), a, 1.6, z, b, 1.6, z);
  }
  // The witness pins remain accessible for inspection after the fixed plates
  // have been batched. Reparent pins before welding their surrounding castings.
  root.attach(locoPin);
  body.add(tenderPin);
  weld(loco);
  function update() {
    for (const v of spans) {
      start.set(v.fx, v.fy, v.fz);
      end.set(v.tx, v.ty, v.tz).applyMatrix4(body.matrix);
      delta.subVectors(end, start);
      v.group.position.copy(start);
      v.group.scale.x = delta.length();
      // Yaw first, then pitch the deck about its transverse hinge. This keeps
      // the running surface upright on either side of the straight-ahead pose.
      v.group.rotation.set(
        0,
        Math.atan2(-delta.z, delta.x),
        Math.atan2(delta.y, Math.hypot(delta.x, delta.z)),
        'YZX'
      );
    }
  }
  return { update, drawbar, locoPin, tenderPin };
}
