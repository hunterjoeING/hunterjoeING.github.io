import { bar, box, pipe, plate, sides } from './bb-geometry.js';
import { BIG_BOY_SPECS } from './specs.js';

export function buildBackhead(g, m) {
  const { cabFrontX: x, cabRearX: rear } = BIG_BOY_SPECS.layout.boiler;
  const head = plate(
    g,
    m.smokeboxGraphite,
    [
      [-0.97, 2.06],
      [-0.97, 3.52],
      [-0.88, 3.81],
      [-0.64, 4.01],
      [-0.3, 4.12],
      [0.3, 4.12],
      [0.64, 4.01],
      [0.88, 3.81],
      [0.97, 3.52],
      [0.97, 2.06]
    ],
    0.23,
    x - 0.16
  );
  head.rotation.y = Math.PI / 2;
  for (let z = -1.42; z < 1.46; z += 0.2)
    box(g, m.sleeperWood, (x + rear) / 2, 2.086, z, x - rear - 0.065, 0.04, 0.192);
  const face = x - 0.29;
  const dial = (y, z, r) => {
    bar(g, m.brass, [face + 0.027, y, z], [face - 0.074, y, z], r, 32);
    bar(g, m.wheelWhitewall, [face - 0.074, y, z], [face - 0.085, y, z], r * 0.85, 32);
    for (let i = 0; i < 11; i++) {
      const a = -2.3 + i * 0.46;
      bar(
        g,
        m.rodFluteDark,
        [face - 0.088, y + Math.cos(a) * r * 0.68, z + Math.sin(a) * r * 0.68],
        [face - 0.088, y + Math.cos(a) * r * 0.81, z + Math.sin(a) * r * 0.81],
        0.0035,
        6
      );
    }
    bar(g, m.castSteelDark, [face - 0.092, y, z], [face - 0.092, y + r * 0.49, z - r * 0.38], 0.008, 8);
  };
  dial(3.77, -0.32, 0.16);
  dial(3.74, 0.06, 0.122);
  dial(3.72, 0.38, 0.108);
  const fireDoor = plate(
    g,
    m.castSteelDark,
    [
      [-0.43, 2.4],
      [-0.43, 2.7],
      [-0.31, 2.86],
      [0, 2.92],
      [0.31, 2.86],
      [0.43, 2.7],
      [0.43, 2.4]
    ],
    0.095,
    face - 0.042
  );
  fireDoor.rotation.y = Math.PI / 2;
  for (const s of sides) {
    const leaf = plate(
      g,
      m.castSteel,
      [
        [s * 0.012, 2.45],
        [s * 0.36, 2.45],
        [s * 0.36, 2.67],
        [s * 0.26, 2.78],
        [s * 0.012, 2.83]
      ],
      0.03,
      face - 0.112
    );
    leaf.rotation.y = Math.PI / 2;
    for (const y of [2.5, 2.69])
      bar(g, m.castSteelDark, [face - 0.15, y, s * 0.35], [face - 0.15, y + 0.065, s * 0.35], 0.031);
    const z = s * 0.7;
    pipe(
      g,
      m.brass,
      [
        [face + 0.01, 3.51, z],
        [face - 0.11, 3.51, z],
        [face - 0.11, 3.43, z]
      ],
      0.022
    );
    bar(g, m.polishedSteel, [face - 0.11, 3.03, z], [face - 0.11, 3.43, z], 0.014, 16);
    bar(g, m.boilerWater, [face - 0.11, 3.035, z], [face - 0.11, 3.31, z], 0.036, 16);
    bar(g, m.cabWindowGlass, [face - 0.115, 3.025, z], [face - 0.115, 3.44, z], 0.043, 16);
    pipe(
      g,
      m.brass,
      [
        [face - 0.11, 3.03, z],
        [face - 0.11, 2.94, z],
        [face + 0.01, 2.94, z]
      ],
      0.026
    );
    for (const y of [2.98, 3.47]) bar(g, m.brass, [face - 0.072, y, z], [face - 0.17, y, z], 0.051, 12);
  }
  // Regulator on the boiler face, reverser quadrant and automatic brake valve
  // at the engineer's right hand, with their own supports down to the deck.
  bar(g, m.brass, [face, 3.36, 0.1], [face - 0.15, 3.36, 0.1], 0.085, 20);
  bar(g, m.rodFluteDark, [face - 0.15, 3.36, 0.1], [face - 0.2, 3.57, 0.58], 0.031);
  bar(g, m.polishedSteel, [face - 0.2, 3.57, 0.58], [face - 0.25, 3.61, 0.71], 0.038);
  box(g, m.castSteelDark, x - 0.61, 2.35, 0.9, 0.49, 0.5, 0.14);
  bar(g, m.castSteel, [x - 0.6, 2.47, 0.9], [x - 0.91, 3.16, 0.9], 0.037);
  bar(g, m.rodFluteDark, [x - 0.91, 3.16, 0.9], [x - 0.96, 3.27, 0.9], 0.049);
  bar(g, m.castSteel, [x - 0.56, 2.08, 1.22], [x - 0.56, 2.91, 1.22], 0.061);
  bar(g, m.brass, [x - 0.56, 2.85, 1.22], [x - 0.56, 3.0, 1.22], 0.097);
  bar(g, m.castSteelDark, [x - 0.56, 3.0, 1.22], [x - 0.83, 3.02, 1.16], 0.03);
}
