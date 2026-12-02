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
  const geo = new T.ExtrudeGeometry(shape, { depth, curveSegments: 9, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 2 });
  return mesh(g, m, geo.translate(0, 0, -depth / 2));
}
function createBoxpokWheel(r, main, side, m) {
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
export function suspension(g, m, x, y, z) {
  box(g, m.castSteel, x, y, z, .31, .29, .19);
  for (let i = 0; i < 4; i++) {
    const half = .44 - i * .065;
    plate(g, m.castSteel, [[-half, .055], [-.12, 0], [.12, 0], [half, .055], [half, .08], [.12, .032], [-.12, .032], [-half, .08]], .115, x, y + .20 + i * .032, z, .003);
  }
  box(g, m.boilerBlack, x, y + .28, z, .12, .17, .145);
  for (const s of sides) bar(g, m.castSteelDark, [x + s * .42, y + .26, z], [x + s * .44, y + .06, z], .032);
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
