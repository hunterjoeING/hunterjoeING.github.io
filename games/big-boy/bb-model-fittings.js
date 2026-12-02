import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, lathe, mesh, pipe, sides, weld } from './bb-geometry.js';
import { quality } from './bb-quality.js';
const B = BIG_BOY_SPECS.layout.boiler;
function jacketRadius(x) {
  const t = T.MathUtils.clamp((x - B.barrelRearX) / (B.barrelFrontX - B.barrelRearX), 0, 1);
  return T.MathUtils.lerp(B.barrelRearRadius, B.barrelFrontRadius, t);
}
export function buildFittings(root, m, remove, xray) {
  const top = new T.Group();
  top.userData.partId = 'boiler_superheater';
  for (const s of sides) {
    const fittings = new T.Group();
    fittings.userData.partId = 'boiler_superheater';
    for (const x of [B.frontSandDomeX, B.steamDomeX, B.rearSandDomeX]) {
      const sand = x !== B.steamDomeX;
      const d = lathe(fittings, m.boilerBlack, x, B.centerY + jacketRadius(x) - .19, 0,
        [[.83, 0], [.82, .12], [.75, .165], [.68, .22], [.646, .31], [.625, .425], [.60, .485], [.53, .521], [.39, .54], [0, .546]],
        quality.radial / 2, s > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI);
      d.scale.x = sand ? 1.54 : 1.04;
    }
    const z = s * 1.40;
    box(fittings, m.boilerBlack, -.58, 2.284, z, 20.44, .083, .46);
    box(fittings, m.castSteel, -.58, 2.229, s * 1.61, 20.44, .073, .035);
    for (let x = -10.3; x < 9.6; x += 1.46) {
      bar(fittings, m.castSteel, [x, 2.25, s * .73], [x, 2.25, s * 1.59], .046);
      bar(fittings, m.castSteel, [x, 2.05, s * .75], [x, 2.245, s * 1.47], .030);
      const shellZ = Math.sqrt(jacketRadius(x) ** 2 - .48 ** 2);
      bar(fittings, m.castSteel, [x, 3.68, s * (shellZ - .024)], [x, 3.68, s * (shellZ + .17)], .025);
    }
    const rail = x => s * (Math.sqrt(jacketRadius(x) ** 2 - .48 ** 2) + .16);
    pipe(fittings, m.castSteel, [[B.cabFrontX, 3.68, rail(-10)], [B.barrelRearX, 3.68, rail(-5.4)], [6, 3.68, rail(6)], [9.36, 3.68, rail(9)], [9.62, 3.54, s * 1.16]], .027);
    for (const x of [-3.65, .08]) {
      const tank = lathe(fittings, m.castSteelDark, x, 1.976, s * 1.26,
        [[0, -1.62], [.135, -1.60], [.21, -1.52], [.235, -1.41], [.235, 1.41], [.21, 1.52], [.135, 1.60], [0, 1.62]], 36);
      tank.rotation.z = Math.PI / 2;
      for (const dx of [-.99, .99]) {
        const strap = bar(fittings, m.castSteel, [x + dx - .034, 1.976, s * 1.26], [x + dx + .034, 1.976, s * 1.26], .243, 32);
        box(fittings, m.castSteel, strap.position.x, 2.205, s * 1.26, .075, .10, .26);
      }
    }
    pipe(fittings, m.castSteel, [[B.cabFrontX, 2.55, s * 1.29], [-6.3, 2.55, s * 1.36], [-5.65, 2.67, s * 1.43], [3.25, 2.67, s * 1.405], [3.77, 2.91, s * 1.31], [8.46, 2.91, s * 1.28], [8.68, 3.10, s * .95]], .061, .19);
    pipe(fittings, m.boilerBlack, [[-5.11, 1.97, s * 1.26], [-5.49, 1.97, s * 1.26], [-5.65, 2.14, s * 1.42], [3.79, 2.14, s * 1.42], [4.29, 2.51, s * 1.39], [9.34, 2.51, s * 1.39], [9.56, 2.37, s * .93]], .050);
    for (const x of [B.frontSandDomeX, B.rearSandDomeX]) {
      for (const dx of [-.33, .33]) {
        pipe(fittings, m.castSteel, [[x + dx, 4.52, s * .50], [x + dx, 4.35, s * .74], [x + dx + .10, 4.06, s * 1.07], [x + dx + .21, 3.32, s * (jacketRadius(x) + .035)], [x + dx + .51, 2.52, s * 1.21], [x + dx + .56, 2.19, s * .92], [x + dx + .71, 1.76, s * .76]], .025);
      }
    }
    // Boiler check-valve manifold and lagged delivery line. Clamps have a
    // short foot welded to the shell rather than terminating in mid-air.
    const checkX = s > 0 ? 1.95 : 3.18;
    pipe(fittings, m.boilerBlack, [[B.cabFrontX, 2.86, s * 1.22], [-7.5, 2.86, s * 1.40], [-6.3, 3.01, s * 1.45], [checkX - .48, 3.01, s * 1.37], [checkX, 3.28, s * 1.35], [checkX, 3.28, s * 1.12]], .082);
    for (const x of [-7.72, -5.8, -3.12, -.67, checkX - .50]) {
      const zz = (x < -6.3 ? 1.43 : 1.37) * s, yy = x < -6.3 ? 2.86 : 3.01;
      bar(fittings, m.castSteel, [x - .034, yy, zz], [x + .034, yy, zz], .095, 18);
      bar(fittings, m.castSteel, [x, yy, zz], [x, yy, s * 1.14], .032);
    }
    bar(fittings, m.castSteel, [checkX, 3.20, s * 1.37], [checkX, 3.50, s * 1.37], .124, 24);
    bar(fittings, m.rodFluteDark, [checkX, 3.50, s * 1.37], [checkX, 3.55, s * 1.37], .09, 6);
    // Warm-up and lubricator lines to the forward steam saddle.
    for (const dz of [0, .064]) {
      pipe(fittings, m.castSteel, [[5.9, 4.52, s * (.18 + dz)], [5.83, 4.42, s * .52], [5.63, 4.12, s * (.85 + dz)], [5.24, 3.69, s * (1.15 + dz)], [5.08, 3.48, s * (1.19 + dz)], [4.7, 3.42, s * (1.22 + dz)], [3.77, 3.42, s * (1.23 + dz)], [3.61, 3.22, s * 1.23]], .021);
    }
    for (const x of [-9.74, -8.25, -6.50]) {
      bar(fittings, m.castSteel, [x, 3.35, s * 1.23], [x, 3.35, s * 1.36], .067, 6);
    }
    // Riveted wrapper seams and rows of radial stays on the firebox skirt.
    const studs = [];
    for (let x = -10.48; x < -5.5; x += .29) for (let y = 2.44; y < 3.19; y += .23) studs.push([x, y, s * (B.fireboxWidth / 2)]);
    const rivets = new T.InstancedMesh(new T.SphereGeometry(.024, 8, 5), m.castSteel, studs.length);
    studs.forEach(([x, y, z], i) => rivets.setMatrixAt(i, new T.Matrix4().makeScale(1, 1, .6).setPosition(x, y, z)));
    weld(fittings);
    fittings.add(rivets);
    if (s > 0) remove.push(fittings);
    xray.push(...fittings.children.filter(o => o.material === m.boilerBlack));
    root.add(fittings);
  }
  for (const x of [B.stackFrontX, B.stackRearX]) {
    lathe(top, m.smokeboxGraphite, x, B.stackTopY, 0, [[.43, -.68], [.43, -.52], [.354, -.43], [.34, -.24], [.354, -.10], [.384, -.073], [.384, -.012], [.368, 0], [.276, 0], [.269, -.064], [.264, -.54]], quality.radial);
  }
  for (const [x, z, r, h] of [[-3.74, -.35, .082, .39], [-4.31, -.23, .063, .24], [-4.54, .02, .062, .28], [-4.79, .16, .063, .24]]) {
    lathe(top, m.brass, x, 4.47, z, [[r * 1.22, -.064], [r * 1.22, .052], [r * .67, .073], [r * .68, .13], [r, .15], [r, h], [r * .65, h + .014], [0, h + .016]], 24);
  }
  // Turbo-generator with fluted housing and exhaust elbow behind the stacks.
  bar(top, m.castSteel, [6.10, 4.57, -.31], [6.10, 4.57, .31], .162, 24);
  for (const z of [-.23, -.14, -.05, .04, .13, .22]) bar(top, m.boilerBlack, [6.10, 4.57, z], [6.10, 4.57, z + .028], .178, 24);
  box(top, m.castSteel, 6.1, 4.40, 0, .38, .16, .51);
  pipe(top, m.castSteel, [[6.10, 4.58, -.32], [6.10, 4.58, -.42], [6.1, 4.87, -.42]], .039);
  // Transverse feedwater heater with domed ends and a saddle on each side.
  const heater = lathe(top, m.castSteel, 8.94, 4.36, 0, [[0, -.68], [.14, -.66], [.187, -.57], [.187, .57], [.14, .66], [0, .68]], 32);
  heater.rotation.x = Math.PI / 2;
  for (const s of sides) pipe(top, m.castSteel, [[8.94, 4.36, s * .63], [8.94, 4.26, s * .77], [8.86, 3.86, s * 1.11], [8.65, 3.12, s * 1.24], [8.46, 2.91, s * 1.28]], .061);
  // The rear saddle is rigid with the boiler. Its exhaust collector reaches
  // the smokebox intake; the front exhaust has its own articulated ball joint.
  pipe(top, m.castSteelDark, [[-1.24, 1.98, 0], [-1.24, 1.91, -.32], [-.92, 1.83, -.42], [6.88, 1.84, -.42], [7.35, 2.01, -.36], [7.35, 2.44, -.05]], .124, .19);
  pipe(top, m.castSteel, [[.25, 2.09, .20], [.09, 1.91, .19], [-.69, 1.85, .19], [-.92, 1.85, 0]], .112);
  root.add(weld(top));
}
