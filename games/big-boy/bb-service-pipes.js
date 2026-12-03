import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, lathe, mesh } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { fixedSandShoe, serviceJoints } from './bb-service-flex.js';
const { boiler: B } = BIG_BOY_SPECS.layout;
const up = [0, 1, 0],
  down = [0, -1, 0],
  fore = [1, 0, 0],
  aft = [-1, 0, 0];
export const jacketRadius = (x) =>
  T.MathUtils.lerp(
    B.barrelRearRadius,
    B.barrelFrontRadius,
    T.MathUtils.clamp((x - B.barrelRearX) / (B.barrelFrontX - B.barrelRearX), 0, 1)
  );
const crown = (x, z) => B.centerY + Math.sqrt(jacketRadius(x) ** 2 - z * z);

export function valveBonnet(g, m, id, [x, y, z], r) {
  // The packing gland and spindle share a machined shoulder. Record the
  // independently constructed rings so the assembled distance can be tested.
  const profile = [
    [r, 0],
    [r, 0.22 * r],
    [r * 0.68, 0.4 * r],
    [r * 0.61, 0.72 * r],
    [r * 0.83, 0.79 * r],
    [r * 0.83, r],
    [r * 0.37, r]
  ];
  const gland = lathe(g, m.castSteel, x, y, z, profile, 12);
  gland.geometry.userData.pipeRings = [
    { kind: 'gland', id, indices: Array.from({ length: 12 }, (_, i) => i * profile.length + 6) }
  ];
  const stem = lathe(
    g,
    m.brass,
    x,
    y + r,
    z,
    [
      [r * 0.3, 0],
      [r * 0.3, 1.08 * r],
      [r * 0.4, 1.09 * r],
      [0, 1.09 * r]
    ],
    12
  );
  stem.geometry.userData.pipeRings = [{ kind: 'spindle', id, indices: Array.from({ length: 12 }, (_, i) => i * 4) }];
  const wheelY = y + 1.98 * r;
  const wheel = mesh(g, m.castSteel, new T.TorusGeometry(r * 0.99, r * 0.125, 6, 18), x, wheelY, z);
  wheel.rotation.x = Math.PI / 2;
  for (let i = 0; i < 3; i++) {
    const a = (2 * Math.PI * i) / 3;
    bar(g, m.castSteel, [x, wheelY, z], [x + r * 0.98 * Math.cos(a), wheelY, z + r * 0.98 * Math.sin(a)], r * 0.1, 6);
  }
}
function saddle(g, m, x, y, z, shellZ, r) {
  const s = Math.sign(z);
  bar(g, m.castSteel, [x, y, shellZ], [x, y, z - s * r * 0.72], r * 0.48, 8);
  bar(g, m.castSteel, [x - 0.028, y, z], [x + 0.028, y, z], r * 1.14, 12);
}
function serviceSide(g, m, s) {
  const z = (v) => s * v,
    sideways = [0, 0, s],
    inward = [0, 0, -s];
  const port = (name, at, axis, r, style) => pipePort(g, m.castSteel, name + '-' + s, at, axis, r, style);
  const run = (name, a, b, via, r, bend = 0.14, mat = m.castSteel) => pipeRun(g, mat, name + '-' + s, a, b, via, r, bend);
  const injectorX = B.cabFrontX - 0.4,
    injZ = z(1.38),
    injectorY = 1.606;
  const body = lathe(
    g,
    m.castSteel,
    injectorX,
    injectorY,
    injZ,
    [
      [0, -0.31],
      [0.089, -0.31],
      [0.13, -0.25],
      [0.151, -0.15],
      [0.107, 0.11],
      [0.068, 0.17],
      [0.09, 0.21],
      [0.09, 0.29],
      [0, 0.29]
    ],
    20
  );
  body.rotation.z = -Math.PI / 2;
  box(g, m.castSteelDark, injectorX + 0.055, 1.80, injZ, 0.12, 0.23, 0.12);
  box(g, m.castSteel, injectorX + 0.055, 1.889, z(1.29), 0.20, 0.038, 0.31);
  valveBonnet(g, m, 'injector-shutoff-' + s, [injectorX - 0.11, injectorY + 0.111, injZ], 0.068);
  const waterIn = port('injector-water', [injectorX - 0.343, injectorY, injZ], aft, 0.064, 'flange');
  const tenderWater = { id: 'water-engine-hard-' + s, at: [B.cabRearX + 0.47, 1.7, z(1.07)], axis: fore };
  run(
    'injector-suction',
    tenderWater,
    waterIn,
    [
      [injectorX - 0.78, 1.7, z(1.07)],
      [injectorX - 0.62, injectorY, injZ]
    ],
    0.064
  );
  const steamIn = port('injector-steam', [injectorX - 0.09, injectorY, z(1.537)], sideways, 0.034);
  const injectionSteam = port('injector-steam-cock', [B.cabFrontX + 0.37, 3.39, z(1.342)], sideways, 0.034, 'flange');
  run(
    'injector-motive',
    injectionSteam,
    steamIn,
    [
      [B.cabFrontX + 0.37, 3.39, z(1.68)],
      [injectorX, 3.24, z(1.68)],
      [injectorX, 2.13, z(1.68)],
      [injectorX - 0.09, injectorY + 0.075, z(1.68)]
    ],
    0.034
  );
  const delivery = port('injector-delivery', [injectorX + 0.329, injectorY, injZ], fore, 0.061);
  const checkX = s > 0 ? 1.95 : 3.18,
    checkZ = z(1.432);
  // One injector supplies the boiler directly. The other passes through the
  // two water compartments of the transverse feed heater before its check.
  const flangeZ = z(Math.sqrt(jacketRadius(checkX) ** 2 - 0.05 ** 2) + 0.033);
  const seat = port('check-seat', [checkX, 3.25, flangeZ], sideways, 0.066, 'flange');
  const heel = port('check-outlet', [checkX, 3.25, z(1.316)], inward, 0.066, 'socket');
  run('check-to-jacket', seat, heel, [], 0.066);
  bar(g, m.castSteel, [checkX - 0.12, 3.25, checkZ], [checkX + 0.12, 3.25, checkZ], 0.1);
  valveBonnet(g, m, 'feed-check-' + s, [checkX, 3.325, checkZ], 0.1);
  const check = port('check-valve', [checkX + s * 0.149, 3.25, checkZ], s > 0 ? fore : aft, 0.061);
  const common = [
    [injectorX + 0.47, injectorY, z(1.38)],
    [injectorX + 0.6, injectorY + 0.06, z(1.73)],
    [injectorX + 0.6, 2.63, z(1.73)],
    [injectorX + 0.86, 2.84, z(1.49)],
    [-6.3, 2.84, z(1.49)],
    [-5.65, 3.015, z(1.48)]
  ];
  if (s < 0)
    run(
      'cold-feed',
      delivery,
      check,
      [...common, [checkX - 0.55, 3.015, z(1.48)], [checkX - 0.34, 3.25, checkZ]],
      0.061,
      0.18,
      m.boilerBlack
    );
  else {
    const input = port('heater-cold', [8.94, 4.27, z(0.679)], sideways, 0.057);
    const output = port('heater-hot', [8.94, 4.445, z(0.679)], sideways, 0.057);
    run(
      'cold-feed',
      delivery,
      input,
      [...common, [8.52, 3.015, z(1.48)], [8.9, 3.3, z(1.36)], [8.94, 4.13, z(0.95)], [8.94, 4.27, z(0.8)]],
      0.057,
      0.18,
      m.boilerBlack
    );
    run(
      'heated-feed',
      output,
      check,
      [
        [8.94, 4.445, z(0.95)],
        [8.72, 4.26, z(1.09)],
        [8.5, 3.5, z(1.36)],
        [8.14, 3.25, checkZ],
        [checkX + 0.42, 3.25, checkZ]
      ],
      0.057,
      0.15
    );
  }
  for (const x of [-9.55, -7.41, -4.71, -2.43, 0.3]) {
    const y = x < -6.3 ? 2.84 : 3.015,
      zz = z(x < -6.3 ? 1.49 : 1.48);
    saddle(
      g,
      m,
      x,
      y,
      zz,
      z(x < B.barrelRearX ? 1.32 : Math.sqrt(jacketRadius(x) ** 2 - (y - B.centerY) ** 2) - 0.012),
      0.061
    );
  }
  const joints = serviceJoints(s);
  function fixed(j) {
    return pipePort(g, m.castSteel, j.id + '-fixed', j.a, j.start, j.radius);
  }
  // Twin cross-compound pumps feed the main reservoirs in series.
  const [air, steam] = joints;
  if (s < 0) {
    // Exhaust from the fireman's-side compressor heats the shell side of
    // the transverse heater. The water circuit runs in the separate tubes.
    const heating = joints.find((j) => j.id.startsWith('heater-exhaust'));
    fixed(heating);
    const [hx, hy, hz] = heating.a;
    bar(g, m.castSteel, [hx - 0.12, hy, hz], [hx, hy, hz], 0.065);
    saddle(g, m, hx - 0.07, hy, hz, z(Math.sqrt(B.smokeboxRadius ** 2 - (hy - B.centerY) ** 2) - 0.018), 0.041);
    const bulkhead = port('heater-exhaust-hard', [hx - 0.135, hy, hz], aft, 0.041);
    const heater = port('heater-steam-space', [8.94, 4.445, -0.679], sideways, 0.041, 'flange');
    run(
      'heater-steam-return',
      bulkhead,
      heater,
      [
        [8.97, hy, hz],
        [8.82, 3.55, -1.32],
        [8.82, 4.12, -1.05],
        [8.94, 4.445, -0.8]
      ],
      0.041
    );
    const condensate = port('heater-drain', [8.94, 4.275, -0.679], sideways, 0.027);
    const trap = port('heater-trap-inlet', [9.2, 3.978, -1.01], up, 0.027);
    run(
      'heater-condensate',
      condensate,
      trap,
      [
        [8.94, 4.275, -0.82],
        [9.2, 4.18, -0.98],
        [9.2, 4.06, -1.01]
      ],
      0.027
    );
    bar(g, m.castSteel, [9.2, 3.84, -1.01], [9.2, 3.967, -1.01], 0.067);
    bar(g, m.castSteel, [9.2, 3.91, -0.96], [9.2, 3.91, -1.015], 0.047);
    const drain = port('trap-discharge', [9.2, 3.82, -1.01], down, 0.026);
    const mouth = port('heater-drain-nozzle', [9.25, 2.02, -1.55], up, 0.026);
    run(
      'heater-drain-pipe',
      drain,
      mouth,
      [
        [9.2, 3.62, -1.22],
        [9.25, 3.37, -1.47],
        [9.27, 2.66, -1.7],
        [9.27, 2.17, -1.7],
        [9.25, 2.13, -1.55]
      ],
      0.026,
      0.08
    );
    bar(g, m.castSteel, [9.25, 1.964, -1.55], [9.25, 2.015, -1.55], 0.039);
    bar(g, m.castSteel, [9.25, 1.99, -1.55], [9.25, 2.236, -1.58], 0.021);
  }
  for (const j of [air, steam]) {
    const [x, y, zz] = j.a;
    bar(g, m.castSteel, [x - 0.12, y, zz], [x, y, zz], j.radius * 1.5);
    saddle(g, m, x - 0.07, y, zz, z(Math.sqrt(B.smokeboxRadius ** 2 - (y - B.centerY) ** 2) - 0.022), j.radius);
  }
  const out = port('front-reservoir', [1.728, 1.976, z(1.26)], fore, 0.046);
  fixed(air);
  const airStart = pipePort(g, m.castSteel, air.id + '-line', [air.a[0] - 0.13, ...air.a.slice(1)], aft, air.radius);
  run(
    'pump-discharge',
    out,
    airStart,
    [
      [2.03, 1.976, z(1.26)],
      [2.25, 1.976, z(1.75)],
      [2.43, 2.77, z(1.75)],
      [2.69, 2.77, z(1.38)],
      [9.1, 2.77, z(1.38)]
    ],
    0.046
  );
  const live = port(
    'pump-supply-cock',
    [-0.44, 3.48, z(Math.sqrt(jacketRadius(-0.44) ** 2 - 0.28 ** 2) + 0.022)],
    sideways,
    0.034
  );
  const steamJ = fixed(steam);
  const steamStart = pipePort(g, m.castSteel, steamJ.id + '-line', [steam.a[0] - 0.13, ...steam.a.slice(1)], aft, 0.034);
  run(
    'pump-live-steam',
    live,
    steamStart,
    [
      [-0.44, 3.48, z(1.6)],
      [-0.19, 2.95, z(1.57)],
      [8.88, 2.95, z(1.57)],
      [9.14, 2.95, z(1.35)]
    ],
    0.034
  );
  for (const x of [3.25, 5.75, 8.35]) {
    saddle(g, m, x, 2.77, z(1.38), z(Math.sqrt(jacketRadius(x) ** 2 - 0.43 ** 2) - 0.012), 0.046);
    saddle(g, m, x, 2.95, z(1.57), z(Math.sqrt(jacketRadius(x) ** 2 - 0.25 ** 2) - 0.012), 0.034);
  }
  run(
    'reservoir-interconnect',
    port('tank-a', [-2.0, 1.976, z(1.26)], fore, 0.047),
    port('tank-b', [-1.569, 1.976, z(1.26)], aft, 0.047),
    [],
    0.047
  );
  const rearAir = port('rear-reservoir', [-5.304, 1.976, z(1.26)], aft, 0.043);
  const floor = port('air-footplate', [B.cabFrontX - 0.56, 1.893, z(1.22)], down, 0.043);
  run(
    'main-reservoir-supply',
    rearAir,
    floor,
    [
      [-5.345, 1.976, z(1.26)],
      [-5.345, 1.976, z(1.435)],
      [-5.58, 1.976, z(1.435)],
      [-5.88, 1.83, z(1.4)],
      [B.cabFrontX - 0.24, 1.83, z(1.4)],
      [B.cabFrontX - 0.56, 1.83, z(1.22)]
    ],
    0.043
  );
  for (const [which, domex] of [
    [0, B.rearSandDomeX],
    [1, B.frontSandDomeX]
  ]) {
    for (let i = 0; i < 2; i++) {
      const domeY = B.centerY + jacketRadius(domex) - 0.19 + 0.3,
        dx = i ? 0.34 : -0.34,
        x = domex + dx;
      // The threaded heel beds in the curved dome at the offset tapping.
      const start = port('sand-dome-' + which + '-' + i, [x, domeY, z(0.633)], sideways, 0.029);
      const shoe = which ? fixed(joints[2 + i]) : fixedSandShoe(g, m, s, i);
      const targetX = shoe.at[0];
      // Pass inboard of the walk through its open inner edge. The sander
      // pipe crossing the main steam line stays inboard of its lagging.
      const via = [
        [x, domeY, z(0.75)],
        [x, 4.19, z(1.04)],
        [x, 3.75, z(1.27)],
        [x, 3.29, z(1.43)],
        [x, 2.87, z(1.36)],
        [x, 2.69, z(which ? 1.2 : 1.28)],
        [x, 2.52, z(which ? 1.14 : 1.22)],
        [targetX, 2.4, z(which ? 1.075 : 1.14)],
        [targetX, 2.17, z(0.97)]
      ];
      if (targetX < B.fireboxFrontX) {
        // The rear shoe sits beside the square firebox wrapper. Take this
        // branch over the outside edge of the walk, then under the mud ring.
        via.splice(
          5,
          via.length - 5,
          [-4.3, 2.76, z(1.45)],
          [targetX, 2.6, z(1.69)],
          [targetX, 2.14, z(1.69)],
          [targetX, 1.64, z(1.44)],
          [targetX, 1.6, z(0.72)]
        );
      }
      if (which) {
        const a = shoe.at;
        bar(g, m.castSteel, [a[0], 2.08, a[2]], [a[0], 2.21, a[2]], 0.047);
        bar(g, m.castSteel, [a[0], 2.18, a[2]], [a[0], 2.23, z(1.19)], 0.035);
        const inlet = port('sand-carrier-' + i, [a[0], 2.215, a[2]], up, 0.029);
        run('sand-downpipe-' + which + '-' + i, start, inlet, via.slice(0, -1), 0.029);
      } else {
        if (targetX >= B.fireboxFrontX) via.push([targetX, 1.82, z(0.72)]);
        run('sand-downpipe-' + which + '-' + i, start, shoe, via, 0.029);
      }
    }
  }
  if (s < 0) blower(g, m, port, run);
}
export { serviceSide };

function blower(g, m, port, run) {
  const x = B.stackRearX,
    y = 3.32,
    ze = -Math.sqrt(B.smokeboxRadius ** 2 - (y - B.centerY) ** 2);
  const steam = port(
    'blower-valve',
    [-4.01, 3.99, -Math.sqrt(jacketRadius(-4.01) ** 2 - 0.79 ** 2) - 0.02],
    [0, 0, -1],
    0.026
  );
  const seat = port('blower-bulkhead', [x, y, ze - 0.021], [0, 0, -1], 0.026, 'flange');
  run(
    'blower-feed',
    steam,
    seat,
    [
      [-4.01, 3.99, -1.23],
      [-3.73, 3.81, -1.36],
      [6.91, 3.81, -1.36],
      [x, 3.55, -1.38],
      [x, y, -1.34]
    ],
    0.026
  );
  const inside = port('blower-bulkhead-inside', [x, y, ze + 0.022], [0, 0, 1], 0.026);
  const jet = mesh(g, m.castSteel, new T.TorusGeometry(0.148, 0.025, 8, 32), x, y, 0);
  jet.rotation.x = Math.PI / 2;
  const seatJet = port('blower-ring', [x, y, -0.178], [0, 0, -1], 0.026);
  run('blower-lance', inside, seatJet, [], 0.026);
}
export function topServices(g, m, s) {
  // Spring-case relief valves and whistle seat on the actual curved jacket.
  for (const [x, z, r, h] of [
    [-3.74, -0.35, 0.082, 0.39],
    [-4.31, -0.23, 0.063, 0.24],
    [-4.54, 0.02, 0.062, 0.28],
    [-4.79, 0.16, 0.063, 0.24]
  ]) {
    if (Math.sign(z) !== s) continue;
    const base = crown(x, z);
    bar(g, m.castSteel, [x, base - 0.046, z], [x, base + 0.061, z], r * 1.34);
    lathe(
      g,
      m.brass,
      x,
      base + 0.047,
      z,
      [
        [r * 1.22, -0.015],
        [r * 1.22, 0.037],
        [r * 0.67, 0.073],
        [r * 0.68, 0.13],
        [r, 0.15],
        [r, h],
        [r * 0.61, h],
        [r * 0.61, h - 0.035]
      ],
      20
    );
  }
  if (s < 0) {
    const inlet = pipePort(g, m.castSteel, 'generator-throttle', [5.64, crown(5.64, -0.35) + 0.021, -0.35], up, 0.033);
    const turbine = pipePort(g, m.castSteel, 'generator-nozzle', [6.1, 4.57, -0.333], [0, 0, -1], 0.033);
    pipeRun(
      g,
      m.castSteel,
      'generator-supply',
      inlet,
      turbine,
      [
        [5.64, 4.64, -0.35],
        [5.77, 4.64, -0.48],
        [6.1, 4.57, -0.48]
      ],
      0.033
    );
  } else {
    const exhaust = pipePort(g, m.castSteel, 'generator-exhaust', [6.1, 4.57, 0.333], [0, 0, 1], 0.039);
    const outlet = pipePort(g, m.castSteel, 'generator-silencer', [6.1, 4.79, 0.43], down, 0.039);
    pipeRun(g, m.castSteel, 'generator-vent', exhaust, outlet, [[6.1, 4.57, 0.43]], 0.039);
    lathe(
      g,
      m.castSteel,
      6.1,
      4.8,
      0.43,
      [
        [0.048, -0.018],
        [0.06, 0.001],
        [0.068, 0.07],
        [0.052, 0.085],
        [0.039, 0.085],
        [0.039, 0]
      ],
      16
    );
  }
}
