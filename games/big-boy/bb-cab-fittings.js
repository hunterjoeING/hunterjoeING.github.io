import { MeshStandardMaterial } from 'three';
import { bar, box } from './bb-geometry.js';
import { BIG_BOY_SPECS } from './specs.js';

const face = BIG_BOY_SPECS.layout.boiler.cabFrontX - .29;
const amber = new MeshStandardMaterial({ color: 0xae6024, roughness: .19 });
export const oilGlass = [face - .124, 3.49, .88];
export const lightSwitch = [face - .201, 3.66, 1.19];

export function buildCabFittings(fixed, mats, pivot, mark) {
  const [x, y, z] = oilGlass;
  box(fixed, mats.castSteelDark, x + .08, y, z, .13, .27, .16);
  pivot(oilGlass, g => {
    bar(g, mats.brass, [0, -.125, 0], [0, -.072, 0], .046);
    bar(g, mats.brass, [0, .072, 0], [0, .125, 0], .046);
    bar(g, mats.brass, [.014, -.075, 0], [.014, .075, 0], .034);
    bar(g, amber, [-.018, -.064, 0], [-.018, .059, 0], .018);
    bar(g, mats.polishedSteel, [-.026, -.055, .008], [-.026, .055, .008], .003);
  }, () => {}, 'oil');
  mark('oil');
  const [lx, ly, lz] = lightSwitch;
  box(fixed, mats.castSteelDark, lx + .069, ly, lz, .12, .23, .17);
  for (const dz of [-.055, .055]) {
    bar(fixed, mats.brass, [lx + .013, ly - .066, lz + dz], [lx + .013, ly + .066, lz + dz], .013);
  }
  pivot(lightSwitch, g => {
    bar(g, mats.polishedSteel, [0, 0, -.056], [0, 0, .056], .016, 10);
    bar(g, mats.brass, [0, 0, 0], [-.021, .066, 0], .012);
    bar(g, mats.castSteel, [-.025, .060, 0], [-.037, .087, 0], .025);
  }, (g, t, lights) => { g.rotation.z = lights ? -.52 : .62; }, 'lights', [-.025, .077, 0]);
  mark('lights');
}
