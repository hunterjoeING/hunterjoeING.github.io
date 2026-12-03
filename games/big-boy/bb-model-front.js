import * as T from 'three';
import { pilotServiceSockets } from './bb-service-flex.js';
import { brakeCock } from './bb-trainline.js';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, lathe, mesh, pipe, plate, sides, weld } from './bb-geometry.js';
const B = BIG_BOY_SPECS.layout.boiler;

export function coupler(g, m, x, y, direction) {
  const knuckle = new T.Group();
  knuckle.position.set(x, y, 0);
  knuckle.rotation.y = direction > 0 ? 0 : Math.PI;
  box(knuckle, m.castSteelDark, -.20, 0, 0, .60, .19, .19);
  const casting = plate(knuckle, m.castSteel, [[-.12, -.14], [.13, -.17], [.24, -.09], [.25, .04], [.18, .08], [.10, .01], [.01, .035], [.015, .13], [-.12, .14]], .23);
  casting.rotation.x = Math.PI / 2;
  bar(knuckle, m.rodFluteDark, [.12, .10, -.08], [.12, .15, -.08], .047, 12);
  g.add(knuckle);
}
function lens(g, m, x, y, z, r, glass) {
  bar(g, m.boilerBlack, [x - .22, y, z], [x, y, z], r * 1.14, 32);
  bar(g, m.rodFluteDark, [x - .012, y, z], [x + .026, y, z], r * 1.055, 32);
  const l = mesh(g, glass, new T.SphereGeometry(r, 32, 14), x + .024, y, z);
  l.scale.x = .21;
}
export function buildFace(smokebox, m) {
  const face = new T.Group();
  face.userData.partId = 'smokebox_blastpipe';
  const x = B.smokeboxFrontX, y = B.centerY;
  const door = lathe(face, m.smokeboxGraphite, x, y, 0, [[1.21, -.055], [1.22, .025], [1.19, .084], [1.12, .101], [1.09, .138], [.85, .177], [.49, .198], [0, .205]], 64);
  door.rotation.z = -Math.PI / 2;
  // Radial dogs and hinge straps land on the two cast door seats.
  for (let i = 0; i < 18; i++) {
    const a = 2 * Math.PI * i / 18;
    const dog = box(face, m.castSteel, x + .108, y + 1.116 * Math.sin(a), 1.116 * Math.cos(a), .105, .056, .132);
    dog.rotation.x = -a;
    const yy = y + 1.143 * Math.sin(a), z = 1.143 * Math.cos(a);
    bar(face, m.rodFluteDark, [x + .156, yy, z], [x + .182, yy, z], .035, 6);
  }
  for (const yy of [y - .43, y + .22]) {
    bar(face, m.castSteel, [x + .137, yy, -1.03], [x + .21, yy, -.38], .041);
    bar(face, m.castSteel, [x + .13, yy - .105, -.94], [x + .13, yy + .105, -.94], .06);
  }
  const lock = mesh(face, m.castSteel, new T.TorusGeometry(.124, .016, 8, 24), x + .22, y + .07, 0);
  lock.rotation.y = Math.PI / 2;
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3;
    bar(face, m.castSteel, [x + .22, y + .07, 0], [x + .22, y + .07 + .12 * Math.sin(a), .12 * Math.cos(a)], .011);
  }
  // Backplate and reflector behind the ribbed headlight lens.
  const lampStart=face.children.length;
  const lampY = B.headlightY - .18;
  box(face, m.castSteel, x + .24, lampY, 0, .36, .19, .28);
  lens(face, m, x + .57, lampY, 0, .214, m.headlightGlass);
  for (const r of [.19, .14]) {
    const bezel = mesh(face, m.brass, new T.TorusGeometry(r, .0025, 6, 40), x + .597 + .045 * Math.sqrt(1 - (r / .214) ** 2), lampY, 0);
    bezel.rotation.y = Math.PI / 2;
  }
  box(face, m.castSteel, x + .44, lampY - .245, 0, .18, .27, .12);
  const badge = mesh(face, m.shield, new T.PlaneGeometry(.40, .465), x + .56, lampY - .395, 0);
  badge.rotation.y = Math.PI / 2;
  for(const o of face.children.slice(lampStart))o.userData.breakId='lamp';
  for (const s of sides) {
    lens(face, m, x + .15, y + .62, s * .99, .087, m.markerGlass);
    const board = new T.Group();
    board.position.set(x - .12, y + 1.125, s * .60);
    board.rotation.y = -s * .46;
    box(board, m.castSteel, 0, 0, 0, .27, .237, .62);
    const letters = mesh(board, m.numberboard, new T.PlaneGeometry(.584, .199), .137, 0, 0);
    letters.rotation.y = Math.PI / 2;
    bar(face, m.castSteel, [x - .15, y + .93, s * .58], [x - .15, y + 1.14, s * .58], .059);
    face.add(board);
    pipe(face, m.castSteel, [[x + .08, y - .55, s * 1.02], [x + .22, y - .52, s * 1.05], [x + .22, y + .34, s * 1.05], [x + .065, y + .53, s * .99]], .021);
  }
  const chalk = mesh(face, m.chalkDecal, new T.PlaneGeometry(.39, .17), x + .182, y + .58, -.38);
  chalk.rotation.y = Math.PI / 2;
  const bellY = y + 1.09;
  pipe(face, m.castSteel, [[x - .22, bellY - .02, -.235], [x - .19, bellY + .31, -.235], [x - .13, bellY + .35, 0], [x - .19, bellY + .31, .235], [x - .22, bellY - .02, .235]], .031);

  smokebox.add(weld(face));
}

// A single curved casting with round-ended apertures. The cross-section
// bows forward at its centre and rakes back toward the coupler beam.
function apron(g, m) {
  const shape = new T.Shape();
  shape.moveTo(-1.16, .22); shape.quadraticCurveTo(0, .098, 1.16, .22);
  shape.lineTo(1.05, 1.05); shape.lineTo(.40, 1.05); shape.lineTo(.31, .77);
  shape.lineTo(-.31, .77); shape.lineTo(-.40, 1.05); shape.lineTo(-1.05, 1.05); shape.closePath();
  function slot(z, low, high, r) {
    const hole = new T.Path();
    hole.absarc(z, low + r, r, Math.PI, 2 * Math.PI, false);
    hole.lineTo(z + r, high - r); hole.absarc(z, high - r, r, 0, Math.PI, false);
    hole.closePath(); shape.holes.push(hole);
  }
  for (let i = -6; i <= 6; i++) slot(i * .162, .205 + Math.abs(i) * .005, .56 + Math.abs(i) * .005, .047);
  for (const s of sides) for (const z of [.62, .81, .97]) slot(s * z, .66, .97, .036);
  const geo = new T.ExtrudeGeometry(shape, { depth: .075, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelSegments: 2, curveSegments: 6 });
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i), v = pos.getY(i), thick = pos.getZ(i);
    pos.setXYZ(i, 12.075 - .235 * u * u - .26 * (v - .18) + thick, v, -u);
  }
  geo.computeVertexNormals();
  mesh(g, m.castSteel, geo);
}
export function buildFrontPilotAssembly(m, hinge) {
  const g = new T.Group();
  g.userData.partId = 'articulated_chassis';
  // Build in straight-track coordinates; the parent rotates about the engine pin.
  g.position.x = -hinge;
  for (const s of sides) {
    plate(g, m.castSteel, [[7.26, 1.16], [7.38, 1.62], [9.85, 1.58], [11.68, 1.34], [11.68, 1.09], [9.9, 1.22]], .135, 0, 0, s * .60);
  }
  box(g, m.castSteelDark, 10.48, 1.38, 0, 2.50, .14, 2.95);
  box(g, m.castSteel, 11.67, 1.24, 0, .22, .33, 3.10);
  // Footboard pilot: slotted steel apron, swept in plan and inclined in elevation.
  apron(g, m);
  for (const s of sides) {
    bar(g, m.castSteel, [11.59, 1.20, s * .88], [11.74, .86, s * .88], .073);
    for (const y of [.42, .78]) {
      box(g, m.castSteel, 11.58, y, s * 1.28, .35, .052, .39);
      bar(g, m.castSteelDark, [11.42, y, s * 1.39], [11.44, 1.15, s * 1.39], .025);
    }
    const railingStart=g.children.length;
    pipe(g, m.boilerBlack, [[11.68, 1.38, s * 1.43], [11.68, 1.94, s * 1.43], [10.78, 2.58, s * 1.42], [9.75, 2.58, s * 1.42], [9.58, 2.29, s * 1.40], [9.58, 1.42, s * 1.40]], .030);
    bar(g, m.castSteel, [10.76, 1.42, s * 1.42], [10.76, 2.58, s * 1.42], .022);
    for(const o of g.children.slice(railingStart))o.userData.breakId=s<0?'leftRail':'rightRail';
    pilotServiceSockets(g, m, s);
    const pumps = 10.76;
    for (const y of [1.71, 2.07]) bar(g, m.castSteelDark, [pumps - .20, y - .126, s * .77], [pumps - .20, y + .126, s * .77], .20, 24);
    box(g, m.castSteel, pumps, 1.90, s * .58, .40, .91, 1.12);
    const wing = plate(g, m.castSteel, [[-.28, -.43], [.28, -.43], [.28, .26], [.18, .49], [-.16, .49], [-.28, .29]], .13, pumps + .12, 1.92, s * 1.07);
    wing.rotation.y = Math.PI / 2;
    for (const xx of [pumps - .13, pumps + .13]) bar(g, m.castSteelDark, [xx, 1.41, s * .74], [xx, 1.53, s * .74], .085);
    for (const yy of [1.71, 2.1]) box(g, m.castSteelDark, pumps + .213, yy, s * .83, .066, .044, .14);
    bar(g, m.castSteelDark, [11.42, .97, s * .97], [11.64, 1.21, s * .97], .061);
    box(g, m.castSteelDark, pumps + .213, 1.90, s * .46, .028, .65, .69);
    for (let i = 0; i < 10; i++) {
      const fin = box(g, m.castSteel, pumps + .244, 1.618 + i * .064, s * .46, .069, .030, .635);
      fin.rotation.z = -.20;
    }
    for (const y of [1.52, 2.28]) for (const z of [.11, .92]) bar(g, m.rodFluteDark, [pumps + .19, y, s * z], [pumps + .226, y, s * z], .024, 6);
    bar(g, m.castSteel, [10.7, 1.42, s * .91], [10.74, 2.29, s * .91], .062);
  }
  box(g, m.castSteelDark, 11.73, .92, 0, .53, .42, .53);
  coupler(g, m, 11.94, .97, 1);
  brakeCock(g, m, 'pilot', [11.73, 1.17, .54], 1);
  pipe(g, m.castSteel, [[11.79, 1.35, -1.36], [11.79, 1.48, -1.30], [11.79, 1.48, .63], [11.78, 1.35, .72]], .018);
  return weld(g);
}
