import { bar, box } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { BIG_BOY_SPECS } from './specs.js';
const { boiler: B, tender: D } = BIG_BOY_SPECS.layout;

// Terminal angle cock, cuff, gladhand and its retaining hook. Both ends of the
// uncoupled brake hose have hardware; the casting rests on the pilot/beam.
export function brakeCock(g, m, id, [x, y, z], dir) {
  const fore = [dir, 0, 0],
    aft = [-dir, 0, 0];
  const p = (u, v = 0, w = 0) => [x + dir * u, y + v, z + w];
  bar(g, m.castSteel, p(-0.09), p(0.13), 0.062);
  bar(g, m.brass, p(0.05, 0.037), p(0.05, 0.122), 0.029);
  bar(g, m.castSteel, p(0.05, 0.125), p(-0.091, 0.139), 0.019);
  const a = pipePort(g, m.castSteel, id + '-cock-out', p(0.15), fore, 0.036);
  const h = p(0.32, -0.57, 0.14),
    b = pipePort(g, m.castSteel, id + '-gladhand', h, [0, -1, 0], 0.036);
  pipeRun(
    g,
    m.castSteelDark,
    id + '-brake-hose',
    a,
    b,
    [p(0.26, -0.094), p(0.25, -0.6, 0.024), p(0.29, -0.65, 0.093)],
    0.036,
    0.1
  );
  bar(g, m.castSteel, h, p(0.32, -0.49, 0.14), 0.054, 12);
  bar(g, m.castSteel, p(0.32, -0.51, 0.14), p(0.32, -0.51, 0.245), 0.055, 12);
  box(g, m.castSteel, x + dir * 0.32, y - 0.49, z + 0.24, 0.08, 0.096, 0.043);
  // Retaining hook to the pilot apron or rear end beam.
  bar(g, m.castSteel, p(0.32, -0.49, 0.22), p(0.12, -0.36, 0.22), 0.013);
  bar(g, m.castSteel, p(0.12, -0.36, 0.22), p(-0.03, -0.08, 0.22), 0.013);
  return pipePort(g, m.castSteel, id + '-cock-in', p(-0.09), aft, 0.033);
}
export function tenderLines(g, m, hard) {
  const rear = -D.length;
  for (const s of [-1, 1]) {
    const z = s * 0.745;
    const pickup = pipePort(g, m.castSteel, 'tank-sump-' + s, [-8.26, 1.65, z], [0, -1, 0], 0.064, 'flange');
    const end = hard['water-' + s];
    pipeRun(
      g,
      m.castSteel,
      'tender-water-pipe-' + s,
      pickup,
      end,
      [
        [-8.26, 1.27, z],
        [-0.99, 1.27, z],
        [-0.83, 1.7, s * 1.07]
      ],
      0.064,
      0.16
    );
    for (const x of [-7, -3.15, -1.7]) {
      bar(g, m.castSteel, [x, 1.3, z], [x, 1.43, z], 0.024);
      bar(g, m.castSteel, [x - 0.029, 1.27, z], [x + 0.029, 1.27, z], 0.075, 12);
    }
  }
  const brake = brakeCock(g, m, 'tender', [rear + 0.392, 1.1, 0.54], -1);
  pipeRun(
    g,
    m.castSteel,
    'tender-brake-trainline',
    hard.brake,
    brake,
    [
      [-0.94, 1.25, 0.49],
      [rear + 1.05, 1.25, 0.49],
      [rear + 0.77, 1.1, 0.54]
    ],
    0.033
  );
  const heatCock = pipePort(g, m.castSteel, 'rear-heat-cock', [rear + 0.6, 1.14, -0.47], [1, 0, 0], 0.044, 'flange');
  pipeRun(
    g,
    m.castSteel,
    'tender-heating-main',
    hard.heat,
    heatCock,
    [
      [-0.94, 1.24, -0.49],
      [rear + 1.03, 1.24, -0.49],
      [rear + 0.8, 1.14, -0.47]
    ],
    0.044
  );
  bar(g, m.castSteel, [rear + 0.355, 1.14, -0.47], [rear + 0.59, 1.14, -0.47], 0.071);
  bar(g, m.brass, [rear + 0.485, 1.18, -0.47], [rear + 0.485, 1.265, -0.47], 0.029);
}
export function engineLines(g, m, hard) {
  const cock = pipePort(g, m.castSteel, 'cab-heat-cock', [B.cabFrontX + 0.19, 2.52, -1.347], [0, 0, -1], 0.044, 'flange');
  pipeRun(
    g,
    m.castSteel,
    'cab-heating-main',
    cock,
    hard.heat,
    [
      [B.cabFrontX + 0.19, 2.52, -1.74],
      [B.cabFrontX - 0.29, 2.52, -1.74],
      [B.cabFrontX - 0.43, 1.56, -1.74],
      [B.cabFrontX - 0.66, 1.6, -0.81]
    ],
    0.044
  );
  const tx = B.cabFrontX - 0.56,
    ty = 1.67,
    tz = 0.67;
  bar(g, m.castSteel, [tx - 0.085, ty, tz], [tx + 0.085, ty, tz], 0.052);
  bar(g, m.castSteel, [tx, ty - 0.03, tz], [tx, ty + 0.09, tz], 0.053);
  const from = pipePort(g, m.castSteel, 'brake-floor-in', [tx, 1.893, 1.11], [0, -1, 0], 0.033);
  const top = pipePort(g, m.castSteel, 'cab-tee-in', [tx, ty + 0.10, tz], [0, 1, 0], 0.033);
  pipeRun(
    g,
    m.castSteel,
    'brake-valve-delivery',
    from,
    top,
    [
      [tx, 1.825, 1.11],
      [tx, 1.825, tz]
    ],
    0.033
  );
  const back = pipePort(g, m.castSteel, 'cab-tee-back', [tx - 0.102, ty, tz], [-1, 0, 0], 0.033);
  pipeRun(
    g,
    m.castSteel,
    'brake-trainline-to-tender',
    back,
    hard.brake,
    [
      [tx - 0.4, ty, tz],
      [tx - 0.61, 1.6, 0.79]
    ],
    0.033
  );
  const front = pipePort(g, m.castSteel, 'cab-tee-front', [tx + 0.102, ty, tz], [1, 0, 0], 0.033);
  bar(g, m.castSteel, [-0.96, 1.51, 0.44], [-0.85, 1.51, 0.44], 0.051);
  bar(g, m.castSteel, [-0.9, 1.51, 0.44], [-0.9, 1.51, 0.6], 0.043);
  pipePort(g, m.castSteel, 'train-brake-1-fixed', [-0.85, 1.51, 0.44], [1, 0, 0], 0.033);
  const end = pipePort(g, m.castSteel, 'brake-crosshead', [-0.97, 1.51, 0.44], [-1, 0, 0], 0.033);
  pipeRun(
    g,
    m.castSteel,
    'brake-trainline-to-pilot',
    front,
    end,
    [
      [tx + 0.41, ty, tz],
      [tx + 0.64, 1.58, 0.44],
      [-1.28, 1.58, 0.44]
    ],
    0.033
  );
}
