import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, mesh, pipe, plate, sides, weld } from './bb-geometry.js';

export function buildCab(m, removable, xray) {
  const B = BIG_BOY_SPECS.layout.boiler, mid = (B.cabFrontX + B.cabRearX) / 2;
  const g = new T.Group(), shell = new T.Group();
  g.userData.partId = 'cab_controls';
  const roof = [];
  for (let i = 0; i <= 24; i++) {
    const z = (i / 12 - 1) * 1.66;
    roof.push([z, B.cabTopY - .235 * (z / 1.66) ** 2]);
  }
  const curved = plate(shell, m.boilerBlack, [...roof, ...roof.slice().reverse().map(([z, y]) => [z, y - .083])], 2.96, mid - .08);
  curved.rotation.y = Math.PI / 2;
  box(shell, m.boilerBlack, mid + .16, B.cabTopY + .035, 0, .85, .085, .88);
  box(shell, m.castSteel, mid + .16, B.cabTopY + .097, .015, .92, .043, .94).rotation.x = .045;
  box(shell, m.castSteelDark, mid, 1.99, 0, 2.62, .17, 3.12);
  box(shell, m.castSteelDark, mid, 1.64, 0, 2.83, .56, 1.13);
  // The boiler backhead occupies the centre. Leave a real opening above
  // each outboard sill, with daylight between the glass and the driver's seat.
  box(shell, m.boilerBlack, B.cabFrontX, 2.82, 0, .112, 1.60, 2.76);
  box(shell, m.boilerBlack, B.cabFrontX, 3.98, 0, .112, .72, 1.87);
  // The arched front lintel and rear header follow the underside of the roof.
  for (const x of [B.cabFrontX, B.cabRearX]) {
    const header = plate(shell, m.boilerBlack, [...roof.slice(1, -1).map(([z, y]) => [z, y - .055]), [1.52, 4.32], [-1.52, 4.32]], .10, x);
    header.rotation.y = Math.PI / 2;
  }
  for (const s of sides) {
    const side = new T.Group(), z = s * 1.514;
    box(shell, m.boilerBlack, B.cabFrontX, 3.2, s * 1.445, .13, 2.31, .14);
    const front = new T.Group();
    front.position.set(B.cabFrontX, 3.975, s * 1.17);
    shell.add(front);
    for (const y of [-.35, .35]) box(front, m.castSteel, .013, y, 0, .142, .060, .53);
    for (const zz of [-.233, .233]) box(front, m.castSteel, .012, 0, zz, .14, .68, .055);
    box(front, m.cabWindowGlass, -.019, 0, 0, .012, .65, .423);
    for (const y of [-.31, .31]) box(front, m.rodFluteDark, .004, y, 0, .043, .020, .425);
    plate(side, m.boilerBlack, [[-1.21, 2.03], [1.22, 2.03], [1.22, 3.39], [-1.21, 3.39]], .085, mid, 0, z);
    box(side, m.boilerBlack, mid, 4.413, z, 2.45, .30, .087);
    for (const [x, w] of [[-1.10, .22], [1.06, .31], [-.02, .089]]) box(side, m.boilerBlack, mid + x, 3.82, z, w, .92, .09);
    for (const [dx, w] of [[-.54, .90], [.45, .83]]) {
      const x = mid + dx;
      const sill = 3.38, top = 4.285;
      for (const yy of [sill, top]) box(side, m.castSteel, x, yy, z + s * .034, w + .062, .066, .122);
      for (const off of [-w / 2, w / 2]) {
        box(side, m.castSteel, x + off, 3.835, z + s * .034, .054, .90, .12);
        box(side, m.rodFluteDark, x + off * .925, 3.835, z + s * .008, .016, .84, .034);
      }
      if (dx > 0) {
        box(side, m.cabWindowGlass, x, 3.835, z, w - .027, .85, .017);
        box(side, m.castSteel, x, 3.835, z + s * .04, .028, .88, .039);
      } else {
        box(side, m.cabWindowGlass, x - .29, 3.835, z - s * .028, .29, .85, .017);
        box(side, m.castSteel, x - .145, 3.835, z, .035, .87, .045);
      }
    }
    box(side, m.castSteelDark, mid, 3.365, z + s * .054, 2.16, .093, .132);
    const shield = box(side, m.cabWindowGlass, mid + .88, 3.83, z + s * .143, .043, .75, .286);
    shield.rotation.y = -s * .24;
    for (const yy of [3.44, 4.21]) bar(side, m.castSteel, [mid + .92, yy, z], [mid + .85, yy, z + s * .285], .016);
    const number = mesh(side, m.cabDecal, new T.PlaneGeometry(1.77, .84), mid, 2.74, z + s * .060);
    if (s < 0) number.rotation.y = Math.PI;
    pipe(side, m.castSteel, [[B.cabRearX, 2.21, z], [B.cabRearX - .10, 2.21, z + s * .09], [B.cabRearX - .10, 3.37, z + s * .09], [B.cabRearX, 3.37, z]], .023);
    bar(shell, m.boilerBlack, [mid - 1.54, 4.524, s * 1.65], [mid + 1.37, 4.524, s * 1.65], .033);
    for (const dz of [1.17, 1.48]) bar(shell, m.castSteel, [mid - .86, .69, s * dz], [mid - 1.18, 2.02, s * dz], .036);
    for (let i = 0; i < 5; i++) box(shell, m.castSteel, mid - .87 - i * .072, .72 + i * .31, s * 1.33, .35, .046, .37);
    // Rear jambs frame the open passage. Seats, fire door, gauges and valves
    // are visible through both the rear opening and the sliding windows.
    box(shell, m.boilerBlack, B.cabRearX, 3.26, s * 1.28, .09, 2.51, .44);
    box(shell, m.castSteelDark, mid - .36, 2.39, s * 1.08, .34, .65, .30);
    box(shell, m.castSteel, mid - .35, 2.75, s * 1.08, .58, .13, .55);
    box(shell, m.castSteelDark, mid - .64, 2.94, s * 1.08, .09, .43, .55);
    g.add(weld(side));
    if (s > 0) removable.push(side);
    xray.push(...side.children.filter(o => o.material === m.boilerBlack));
  }
  box(shell, m.castSteelDark, B.cabFrontX - .11, 2.71, 0, .24, .68, .78);
  for (const z of [-.54, -.22, .20, .53]) {
    bar(shell, m.brass, [B.cabFrontX - .18, 3.70, z], [B.cabFrontX - .045, 3.70, z], .116, 32);
    bar(shell, m.wheelWhitewall, [B.cabFrontX - .194, 3.70, z], [B.cabFrontX - .18, 3.70, z], .095, 24);
    bar(shell, m.castSteelDark, [B.cabFrontX - .196, 3.70, z], [B.cabFrontX - .196, 3.76, z + .038], .006, 6);
    pipe(shell, m.brass, [[B.cabFrontX - .09, 3.60, z], [B.cabFrontX - .10, 3.32, z], [B.cabFrontX - .14, 3.24, z + .08], [B.cabFrontX - .14, 2.73, z + .08]], .015);
  }
  bar(shell, m.polishedSteel, [B.cabFrontX - .08, 3.19, .64], [B.cabFrontX - .51, 3.55, .69], .033);
  g.add(weld(shell));
  xray.push(...shell.children.filter(o => o.material === m.boilerBlack));
  return g;
}
