import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, lathe, pipe, sides, weld } from './bb-geometry.js';
import { quality } from './bb-quality.js';
import { steamWalkway } from './bb-steam-circuit.js';
import { jacketRadius, serviceSide, topServices } from './bb-service-pipes.js';
import { boilerWiring } from './bb-generator.js';
const B = BIG_BOY_SPECS.layout.boiler;
export function buildFittings(root, m, remove, xray) {
  const top = new T.Group();
  top.userData.partId = 'boiler_superheater';
  top.userData.assembly = 'smokebox';
  for (const s of sides) {
    const fittings = new T.Group();
    fittings.userData.partId = 'boiler_superheater';
    const domes = new T.Group();
    domes.userData.assembly = 'domes';
    for (const x of [B.frontSandDomeX, B.steamDomeX, B.rearSandDomeX]) {
      const sand = x !== B.steamDomeX;
      const d = lathe(domes, m.boilerBlack, x, B.centerY + jacketRadius(x) - .19, 0,
        [[.83, 0], [.82, .12], [.75, .165], [.68, .22], [.646, .31], [.625, .425], [.60, .485], [.53, .521], [.39, .54], [0, .546]],
        quality.radial / 2, s > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI);
      d.userData.breakId = x===B.steamDomeX ? 'steamDome' : x===B.frontSandDomeX ? 'frontDome' : 'rearDome';
      d.scale.x = sand ? 1.54 : 1.04;
    }
    steamWalkway(fittings, m, s);
    box(fittings, m.castSteel, -.58, 2.229, s * 1.61, 20.44, .073, .035);
    for (let x = -10.3; x < 9.6; x += 1.46) {
      const footZ = x < B.barrelRearX ? B.fireboxWidth/2-.014 : .73;
      bar(fittings, m.castSteel, [x, 2.25, s * footZ], [x, 2.25, s * 1.59], .046);
      bar(fittings, m.castSteel, [x, 2.05, s * footZ], [x, 2.245, s * 1.47], .030);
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
    serviceSide(fittings, m, s);
    topServices(fittings, m, s);
    fittings.traverse(o => { if (o.isMesh && !o.userData.breakId) o.userData.breakId = 'loose'; });
    weld(fittings);
    if (s > 0) remove.push(fittings);
    if (s > 0) remove.push(domes);
    xray.push(domes, ...fittings.children.filter(o => o.material === m.boilerBlack));
    root.add(fittings, domes);
  }
  for (const x of [B.stackFrontX, B.stackRearX]) {
    lathe(top, m.smokeboxGraphite, x, B.stackTopY, 0, [[.43, -.68], [.43, -.52], [.354, -.43], [.34, -.24], [.354, -.10], [.384, -.073], [.384, -.012], [.368, 0], [.276, 0], [.269, -.064], [.264, -.54]], quality.radial);
  }
  // Transverse feedwater heater with domed ends and a saddle on each side.
  const heater = lathe(top, m.castSteel, 8.94, 4.36, 0, [[0, -.68], [.14, -.66], [.187, -.57], [.187, .57], [.14, .66], [0, .68]], 32);
  heater.rotation.x = Math.PI / 2;
  for (const s of sides) {
    box(top, m.castSteelDark, 8.94, 4.24, s * .47, .24, .19, .13);
  }
  const conduit = new T.Group();
  boilerWiring(conduit,m);
  conduit.traverse(o => { if (o.isMesh) o.userData.breakId = 'loose'; });
  top.add(conduit);
  root.add(weld(top));
}
