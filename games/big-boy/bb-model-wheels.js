import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, lathe, mesh, plate, sides, weld } from './bb-geometry.js';
import { quality } from './bb-quality.js';
const { wheels, cylinder, zPlanes: Z } = BIG_BOY_SPECS;
const templates = new WeakMap();
function template(mats, key, build) {
  if (!templates.has(mats)) templates.set(mats, new Map());
  const cache = templates.get(mats);
  if (!cache.has(key)) cache.set(key, weld(build()));
  return cache.get(key).clone();
}

// Tread touches y=0 along the rail head. The flange is entirely inboard
// of the head, so its root can extend below rail level without penetration.
function wheelRim(g, m, r, side, driver) {
  const half = driver ? wheels.driverTireWidth / 2 : 0.065;
  const flange = r + (driver ? wheels.driverFlangeHeight : 0.026);
  const lip = [[r - .074, -half - .012], [flange - .008, -half - .012], [flange, -half],
  [flange, -half + .008], [r + .006, -half + .024], [r, -half + .029], [r, half - .006],
  [r - .006, half], [r - .075, half], [r - .074, -half - .012]];
  const ring = lathe(g, m.wheelTireSteel, 0, 0, 0, lip, quality.radial);
  ring.rotation.x = side * Math.PI / 2;
  if (driver) {
    const white = mesh(g, m.wheelWhitewall, new T.RingGeometry(r - .051, r - .008, quality.radial), 0, 0, side * (half + .0008));
    if (side < 0) white.rotation.y = Math.PI;
  }
}
function casting(g, shape, m, depth) {
  const geo = new T.ExtrudeGeometry(shape, { depth, curveSegments: quality.low ? 6 : 8, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 1 });
  return mesh(g, m, geo.translate(0, 0, -depth / 2));
}
export function createBoxpokWheel(r, main, side, m) {
  return template(m, 'driver' + main + side, () => {
    const g = new T.Group();
    wheelRim(g, m, r, side, true);
    const disc = new T.Shape();
    disc.absarc(0, 0, r - .066, 0, 2 * Math.PI, false);
    for (const angle of [-1.94, -1.47, -1.00, -.53, .53, 1.00, 1.47, 1.94]) {
      const p = new T.Path();
      p.absellipse(.544 * Math.cos(angle), .544 * Math.sin(angle), .161, .089, 0, 2 * Math.PI, true, angle);
      disc.holes.push(p);
    }
    casting(g, disc, m.castSteel, .095);
    const weight = new T.Shape(), angle = main ? 1.12 : .9;
    weight.absarc(0, 0, r - .082, Math.PI - angle, Math.PI + angle, false);
    weight.quadraticCurveTo(-.20, 0, -(r - .082) * Math.cos(angle), (r - .082) * Math.sin(angle));
    weight.closePath();
    casting(g, weight, m.boilerBlack, .125);
    for (const [x, rad] of [[0, .178], [cylinder.crankRadius, .134]]) {
      bar(g, m.castSteel, [x, 0, -.076], [x, 0, .076], rad, 32);
    }
    bar(g, m.polishedSteel, [0, 0, side * .074], [0, 0, side * .090], .095, 24);
    const pinZ = (main ? Z.eccentricCrankInner + .029 : Z.couplingRod + .036) - Z.wheelCenter;
    bar(g, m.polishedSteel, [cylinder.crankRadius, 0, side * .057], [cylinder.crankRadius, 0, side * pinZ], .057, 20);
    return g;
  });
}
export function truckWheelset(radius, m) {
  return template(m, 'truck' + radius, () => {
    const g = new T.Group();
    bar(g, m.castSteelDark, [0, 0, -1.01], [0, 0, 1.01], .084, 16);
    for (const side of sides) {
      const wheel = new T.Group();
      wheel.position.z = side * Z.wheelCenter;
      g.add(wheel);
      wheelRim(wheel, m, radius, side, false);
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5, c = Math.cos(a), s = Math.sin(a);
        bar(wheel, m.castSteel, [.08 * c, .08 * s, 0], [(radius - .065) * c, (radius - .065) * s, 0], .031, 8);
      }
      bar(wheel, m.castSteel, [0, 0, -.076], [0, 0, .076], .13, 24);
    }
    return g;
  });
}
export function suspension(g, m, x, y, z, lift = 0) {
  const face = z + Math.sign(z) * 0.083;
  // On the drivers the horn guides carry the spring above the tyre crown.
  const bearing = box(g, m.castSteel, x, y + lift / 2, face, 0.34, 0.32 + lift, 0.22);
  const buckle = box(g, m.boilerBlack, x, y + lift + 0.235, face, 0.145, 0.15, 0.175);
  const hangers = [];
  for (let layer = 0; layer < 5; layer++) {
    const half = 0.23 + layer * 0.052,
      base = lift + 0.185 + layer * 0.022;
    const edge = [];
    for (let j = -5; j <= 5; j++) {
      const dx = (half * j) / 5;
      edge.push([dx, base + 0.52 * dx * dx]);
    }
    const outline = [
      ...edge,
      ...edge
        .slice()
        .reverse()
        .map(([dx, h]) => [dx, h + 0.021])
    ];
    plate(g, layer % 2 ? m.castSteelDark : m.castSteel, outline, 0.131, x, y, face, 0);
  }
  for (const sign of sides) {
    const ex = x + sign * 0.438,
      ey = y + lift + 0.185 + 4 * 0.022 + 0.52 * 0.438 ** 2 + 0.0105;
    const bx = x + sign * 0.49,
      by = y + lift + 0.495;
    // The triangular horn bracket reaches back into the original frame web.
    const bracket = plate(
      g,
      m.castSteel,
      [
        [sign * 0.1, 0.11],
        [sign * 0.2, 0.1],
        [sign * 0.52, lift + 0.455],
        [sign * 0.51, lift + 0.51],
        [sign * 0.45, lift + 0.525]
      ],
      0.126,
      x,
      y,
      z,
      0
    );
    const eye = bar(g, m.castSteel, [ex, ey, face - 0.092], [ex, ey, face + 0.092], 0.047, 16);
    const pivot = bar(
      g,
      m.rodFluteDark,
      [bx, by, Math.min(z - 0.08, face - 0.112)],
      [bx, by, Math.max(z + 0.08, face + 0.112)],
      0.042,
      16
    );
    for (const side of sides) {
      const hz = face + side * 0.079;
      const strap = bar(g, m.rodFluteDark, [ex, ey, hz], [bx, by, hz], 0.03, 10);
      hangers.push({ eye, pivot, strap, bracket });
    }
  }
  return { bearing, buckle, hangers };
}
export function buildBogieTruck(radius, offsets, m, partId) {
  const group = new T.Group(), frame = new T.Group();
  group.userData.partId = partId;
  const wheelsets = offsets.map(x => {
    const ws = truckWheelset(radius, m);
    ws.position.set(x, radius, 0);
    group.add(ws);
    return ws;
  });
  const a = Math.max(...offsets);
  for (const side of sides) {
    const z = side * .933;
    plate(frame, m.castSteel, [[-a - .16, .03], [-a + .22, -.015], [-.38, -.14], [.38, -.14], [a - .22, -.015], [a + .16, .03], [a + .14, .22], [.42, .15], [.28, .06], [-.28, .06], [-.42, .15], [-a - .14, .22]], .105, 0, radius, z);
    for (const x of offsets) suspension(frame, m, x, radius, z);
  }
  box(frame, m.castSteelDark, 0, radius + .16, 0, .55, .24, 1.93);
  bar(frame, m.castSteel, [0, radius + .22, 0], [0, 1.13, 0], .22, 24);
  group.add(weld(frame));
  return { group, wheelsets, radius };
}

export function driverAxle(main, m) {
  return template(m, 'axle' + main, () => {
    const axle = new T.Group();
    bar(axle, m.castSteelDark, [0, 0, -.78], [0, 0, .78], .145, 16);
    for (const side of sides) {
      const wheel = createBoxpokWheel(wheels.driverRadius, main, side, m);
      wheel.position.z = side * Z.wheelCenter;
      wheel.rotation.z = side < 0 ? -Math.PI / 2 : 0;
      axle.add(wheel);
    }
    return axle;
  });
}
