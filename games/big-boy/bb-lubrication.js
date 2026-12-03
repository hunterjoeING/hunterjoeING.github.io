import { bar, box, lathe } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { BIG_BOY_SPECS } from './specs.js';

export function chassisFittings(frame, m, engine, offset) {
  const { hingeX } = BIG_BOY_SPECS.layout,
    hx = hingeX - offset,
    front = engine.id === 'front';
  // A fork on the rear frame captures the tongue at the back of the front engine.
  for (const s of [-1, 1]) {
    const z = s * 0.46;
    bar(frame, m.castSteel, [hx + (front ? 1.12 : -0.61), 1.2, z], [hx, 1.34, z * 0.48], 0.119);
    if (front) {
      box(frame, m.castSteel, hx + 0.16, 1.34, z * 0.45, 0.5, 0.13, 0.29);
      box(frame, m.brass, 4.2 - offset, 1.985, s * 0.52, 0.66, 0.055, 0.37);
    }
  }
  if (!front) for (const s of [-1, 1]) {
    const x = 4.2 - offset, z = s * .52;
    box(frame, m.castSteel, x, 2.112, z, .88, .16, .42);
    box(frame, m.polishedSteel, x, 2.022, z, .76, .02, .38);
    for (const dx of [-.32, .32]) bar(frame, m.castSteelDark, [x + dx, 2.17, z], [x + dx, 2.211, z], .047, 6);
  }
  if (front) {
    lathe(frame, m.castSteel, hx, 1.268, 0, [[.208, 0], [.29, 0], [.325, .033],
      [.325, .111], [.29, .141], [.208, .141]], 28);
    for (const y of [1.268, 1.395]) {
      lathe(frame, m.brass, hx, y, 0, [[.184, 0], [.214, 0], [.214, .014], [.184, .014]], 24);
    }
  }
  else {
    for (const h of [1.209, 1.43]) bar(frame, m.castSteelDark, [hx, h, 0], [hx, h + 0.064, 0], 0.35, 32);
    bar(frame, m.castSteel, [hx, 1.165, 0], [hx, 1.515, 0], 0.182, 28);
    lathe(frame, m.polishedSteel, hx, 1.101, 0, [[0, 0], [.155, 0], [.182, .026],
      [.182, .11], [.195, .116], [.195, .136]], 24);
    bar(frame, m.castSteel, [hx, 1.126, -.23], [hx, 1.126, .23], .022, 10);
    box(frame, m.castSteelDark, hx - .18, 1.177, 0, .56, .055, .38);
  }

  const start = frame.children.length;
  const cx = engine.cylinderX - offset,
    x = cx - 0.61,
    z = 1.4;
  box(frame, m.castSteelDark, x, 2.284, z, 0.41, 0.066, 0.3);
  bar(frame, m.castSteel, [cx - 0.2, 1.63, 0.69], [x, 2.265, z], 0.05);
  box(frame, m.castSteel, x, 2.413, z, 0.325, 0.215, 0.222);
  box(frame, m.castSteelDark, x, 2.537, z, 0.356, 0.048, 0.253);
  bar(frame, m.brass, [x + 0.06, 2.551, z], [x + 0.06, 2.586, z], 0.046);
  for (const s of [-1, 1])
    for (const valve of [false, true]) {
      const side = s * 1.065,
        px = cx + (valve ? 0.14 : -0.15);
      const oy = valve ? 1.62 : 1.142,
        nozzle = [px, oy, side];
      bar(frame, m.brass, [px, oy - 0.065, side], nozzle, 0.039);
      const dx = 0.042 * (s + (valve ? 2 : -2));
      const a = pipePort(
        frame,
        m.brass,
        engine.id + '-oil-out-' + s + valve,
        [x + dx, 2.416, 1.519],
        [0, 0, 1],
        0.012
      );
      const b = pipePort(frame, m.brass, engine.id + '-oil-seat-' + s + valve, nozzle, [0, 1, 0], 0.012);
      pipeRun(
        frame,
        m.brass,
        engine.id + '-oil-' + s + valve,
        a,
        b,
        [
          [x + dx, 2.416, 1.56],
          [x + dx, 2.16, 1.56],
          [x + dx, 2.1, side],
          [px, 2.1, side]
        ],
        0.012,
        0.042
      );
    }
  // Eccentric crank and pump lever operate from the rear edge of the valve spindle.
  bar(frame, m.castSteel, [x - 0.15, 2.386, 1.524], [x - 0.282, 2.24, 1.524], 0.018);
  bar(frame, m.castSteel, [x - 0.282, 2.24, 1.524], [cx - 0.56, 1.51, 1.237], 0.014);
  for (const mesh of frame.children.slice(start)) mesh.userData.pickPartId = 'lubricator';
}
