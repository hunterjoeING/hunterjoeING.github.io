import { CAM_Z, SEAT_Y, intakeSign } from './ce-mechanics.js?v=0.7.0';
import { INTAKE_RADIUS, setThrottleOpening } from './ce-throttle.js?v=0.7.0';

export const DIESEL_NOZZLE_Y = SEAT_Y - 0.018;

export function bankPoint(angle, crankY, x, y, z) {
  const a = angle * Math.PI / 180;
  return [x, crankY + y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
}

export function buildPlumbing(profile) {
  const { layout, concept } = profile;
  const diesel = concept.directInjection;
  const hasTurbo = Boolean(profile.hasTurbo ?? concept.hasTurbo);
  const isVtg = Boolean(profile.isVtg ?? concept.isVtg);
  const isQuadTurbo = hasTurbo && (profile.turboCount || concept.turboCount || 1) === 4;
  const isW16 = layout.id === 'w16';
  const isBoxer = layout.id === 'boxer4' || layout.id === 'boxer6';
  const y0 = isBoxer ? -0.35 : -1.45;
  const fx = layout.flywheelX;
  const nodes = {}, edges = [], devices = [], cylinders = [];
  let throttle = null;
  function node(id, xyz) {
    nodes[id] = xyz;
    return id;
  }
  function edge(from, to, part, radius, speed, via = [], kind = 'pipe') {
    const e = { from, to, part, radius, speed, kind, points: [nodes[from], ...via, nodes[to]] };
    edges.push(e);
    return e;
  }
  function device(type, part, from, to, size, extra = {}) {
    devices.push({ type, part, from, to, size, ...extra });
  }
  const inlet = 'intakeManifold', exhaust = 'exhaustManifold';
  const fuel = diesel ? 'commonRail' : 'portInjectors';
  const turbo = 'turbocharger', cooler = 'intercooler';
  const cx = fx + (isQuadTurbo ? 1.95 : 1.40);
  const hx = cx + (isQuadTurbo ? 0.90 : 0.80);
  const ty = 1.35, tz = 2.0;
  const headerY = isBoxer ? 2.15 : 3.10;

  let bankSupplyNodes = null;
  let bankReturnNodes = null;
  let bankFuelNodes = null;

  if (isQuadTurbo) {
    // Bugatti 8,0 l W16 Quad-Turbo: 4 separate Turbolader + 4 Ladeluftkühler (je 1 pro Zylinderbank)
    const turboCoords = [
      { y: 0.05, z: -3.20 },
      { y: 2.05, z: -1.95 },
      { y: 2.05, z: 1.95 },
      { y: 0.05, z: 3.20 }
    ];
    const ax = cx - 0.68;
    node('filterMouth', [ax, 4.45, -2.55]);
    node('filterBack', [ax, 4.45, -2.05]);
    node('throttle', [ax, 4.45, -1.05]);
    node('airSplit', [ax, 3.35, 0.0]);
    node('airSplitL', [ax, 3.35, -1.95]);
    node('airSplitR', [ax, 3.35, 1.95]);
    throttle = { center: nodes.throttle };
    setThrottleOpening(throttle, 0);
    edge('filterMouth', 'filterBack', inlet, 0.23, 1);
    edge('filterBack', 'throttle', inlet, INTAKE_RADIUS, 1).throttle = throttle;
    edge('throttle', 'airSplit', inlet, INTAKE_RADIUS, 0.95, [[ax, 4.45, 0.0]]).throttle = throttle;
    device('filter', inlet, 'filterMouth', 'filterBack', 0.32);
    device('throttle', inlet, 'filterBack', 'throttle', INTAKE_RADIUS);

    edge('airSplit', 'airSplitL', inlet, 0.19, 1.0);
    edge('airSplit', 'airSplitR', inlet, 0.19, 1.0);

    node('exhMergeL', [hx + 0.80, -1.55, -1.95]);
    node('exhMergeR', [hx + 0.80, -1.55, 1.95]);
    node('tail', [hx + 0.80, -2.35, 0.0]);
    edge('exhMergeL', 'tail', exhaust, 0.22, 1.55, [[hx + 0.80, -2.35, -1.95]]);
    edge('exhMergeR', 'tail', exhaust, 0.22, 1.55, [[hx + 0.80, -2.35, 1.95]]);

    // Kraftstoffpumpe & 3-Wege-Verteiler auf die 4 Bänke
    node('pump', [fx - 0.65, 4.35, 0.0]);
    node('fuelL', [fx - 0.65, 3.65, -1.80]);
    node('fuelR', [fx - 0.65, 3.65, 1.80]);
    edge('pump', 'fuelL', fuel, 0.077, 0.44, [[fx - 0.65, 4.35, -1.80]]);
    edge('pump', 'fuelR', fuel, 0.077, 0.44, [[fx - 0.65, 4.35, 1.80]]);
    bankFuelNodes = ['fuelL', 'fuelL', 'fuelR', 'fuelR'];

    const coolerTargets = [
      { y: 0.52, z: -3.76 },
      { y: 2.53, z: -0.35 },
      { y: 2.53, z: 0.35 },
      { y: 0.52, z: 2.64 }
    ];
    bankSupplyNodes = [];
    bankReturnNodes = [];

    turboCoords.forEach((tc, idx) => {
      const sfx = idx === 0 ? '' : String(idx);
      const compIn = node('compressorIn' + sfx, [cx - 0.25, tc.y, tc.z]);
      const compOut = node('compressorOut' + sfx, [cx, tc.y + 0.34, tc.z - 0.56]);
      const coolIn = node('coolerIn' + sfx, [fx + 0.90, coolerTargets[idx].y, coolerTargets[idx].z]);
      const coolOut = node('coolerOut' + sfx, [fx + 0.25, coolerTargets[idx].y, coolerTargets[idx].z]);
      const turbIn = node('turbineIn' + sfx, [hx, tc.y + 0.34, tc.z + 0.56]);
      const turbOut = node('turbineOut' + sfx, [hx + 0.25, tc.y, tc.z]);

      const splitNode = idx < 2 ? 'airSplitL' : 'airSplitR';
      const airVia = idx === 1 || idx === 2
        ? [[ax, tc.y, tc.z]]
        : [[ax, 3.35, tc.z], [ax, tc.y, tc.z]];
      edge(splitNode, compIn, inlet, 0.17, 1.1, airVia);
      edge(compIn, compOut, turbo, 0.12, 1.2,
        [[cx, tc.y, tc.z], [cx, tc.y + 0.18, tc.z + 0.13], [cx, tc.y + 0.34, tc.z]], 'housing');

      const chargeVia = [[cx, coolerTargets[idx].y, tc.z - 0.56], [cx, coolerTargets[idx].y, coolerTargets[idx].z]];
      edge(compOut, coolIn, cooler, 0.155, 0.78, chargeVia);
      edge(coolIn, coolOut, cooler, 0.18, 0.58);

      edge(turbIn, turbOut, turbo, 0.12, 1.5,
        [[hx, tc.y + 0.34, tc.z], [hx, tc.y + 0.15, tc.z - 0.16], [hx, tc.y, tc.z]], 'housing');

      const exhMerge = idx < 2 ? 'exhMergeL' : 'exhMergeR';
      const outVia = idx === 1 || idx === 2
        ? [[hx + 0.80, tc.y, tc.z]]
        : [[hx + 0.80, tc.y, tc.z], [hx + 0.80, -1.55, tc.z]];
      edge(turbOut, exhMerge, exhaust, 0.18, 1.75, outVia);

      device('compressor', turbo, compIn, compOut, 0.43, { turboIndex: idx });
      device('turbine', turbo, turbIn, turbOut, 0.43, { turboIndex: idx, isVtg });
      device('fins', cooler, coolIn, coolOut, 0.28);

      bankSupplyNodes.push(coolOut);
      bankReturnNodes.push(turbIn);
    });
  } else if (diesel) {
    node('distribution', [fx + 0.28, headerY, -0.55]);
    node('collector', [fx + 0.55, 0.63, 2.88]);
    node('tail', [hx + 0.75, -2.30, -1.55]);
    node('pump', [fx - 0.62, headerY + 1.05, -0.55]);

    node('filterMouth', [cx - 0.55, ty, tz + 2.05]);
    node('filterBack', [cx - 0.55, ty, tz + 1.55]);
    node('lpMix', [cx - 0.55, ty, tz + 0.88]);
    node('compressorIn', [cx - 0.25, ty, tz]);
    node('compressorOut', [cx, ty + 0.34, tz - 0.56]);
    node('coolerIn', [cx, ty + 0.34, 0.65]);
    node('coolerOut', [cx, ty + 0.34, -0.55]);
    node('hpMix', [cx, headerY, -1.22]);
    node('hpTap', [hx, 0.84, tz + 1.23]);
    node('turbineIn', [hx, ty + 0.34, tz + 0.56]);
    node('turbineOut', [hx + 0.25, ty, tz]);
    node('dpfIn', [hx + 0.75, 0.45, tz]);
    node('dpfOut', [hx + 0.75, -0.56, tz]);
    node('lpTap', [hx + 0.75, -1.12, tz]);
    edge('filterMouth', 'filterBack', inlet, 0.23, 1);
    edge('filterBack', 'lpMix', inlet, 0.22, 1);
    edge('lpMix', 'compressorIn', inlet, 0.19, 1.1, [[cx - 0.55, ty, tz]]);
    edge('compressorIn', 'compressorOut', turbo, 0.12, 1.2,
      [[cx, ty, tz], [cx, ty + 0.18, tz + 0.13], [cx, ty + 0.34, tz]], 'housing');
    edge('compressorOut', 'coolerIn', cooler, 0.17, 0.76);
    edge('coolerIn', 'coolerOut', cooler, 0.21, 0.56);
    edge('coolerOut', 'hpMix', cooler, 0.18, 0.67, [[cx, ty + 0.34, -1.22]]);
    edge('hpMix', 'distribution', inlet, 0.21, 0.69, [[cx, headerY, -0.55]]);
    edge('collector', 'hpTap', exhaust, 0.21, 1.05, [[hx - 0.34, 0.63, tz + 1.23]]);
    edge('hpTap', 'turbineIn', exhaust, 0.17, 1.25, [[hx, ty + 0.34, tz + 0.95]]);
    edge('turbineIn', 'turbineOut', turbo, 0.12, 1.5,
      [[hx, ty + 0.34, tz], [hx, ty + 0.15, tz - 0.16], [hx, ty, tz]], 'housing');
    edge('turbineOut', 'dpfIn', exhaust, 0.20, 1.85, [[hx + 0.75, ty, tz]]);
    edge('dpfIn', 'dpfOut', 'dpf', 0.24, 1.3);
    edge('dpfOut', 'lpTap', exhaust, 0.21, 1.6);
    edge('lpTap', 'tail', exhaust, 0.21, 1.6, [[hx + 0.75, -2.30, tz]]);
    device('filter', inlet, 'filterMouth', 'filterBack', 0.32);
    device('compressor', turbo, 'compressorIn', 'compressorOut', 0.43, { turboIndex: 0 });
    device('turbine', turbo, 'turbineIn', 'turbineOut', 0.43, { turboIndex: 0, isVtg });
    device('fins', cooler, 'coolerIn', 'coolerOut', 0.36);
    device('filterDPF', 'dpf', 'dpfIn', 'dpfOut', 0.32);

    // Short high-pressure bypass above the turbo, long clean-gas return below it.
    node('hpCoolIn', [hx, headerY + 0.48, 2.62]);
    node('hpCoolOut', [hx, headerY + 0.48, 1.65]);
    node('hpValve', [hx, headerY + 0.48, 1.26]);
    edge('hpTap', 'hpCoolIn', 'hpEgr', 0.105, 0.79, [[hx, 0.84, tz + 1.75], [hx, headerY + 0.48, tz + 1.75]]);
    edge('hpCoolIn', 'hpCoolOut', 'hpEgr', 0.11, 0.65);
    edge('hpCoolOut', 'hpValve', 'hpEgr', 0.105, 0.81);
    edge('hpValve', 'hpMix', 'hpEgr', 0.105, 0.81, [[hx, headerY + 0.48, -1.22]]);
    node('lpCoolIn', [cx + 0.48, -1.12, tz + 2.24]);
    node('lpCoolOut', [cx - 0.5, -1.12, tz + 2.24]);
    node('lpValve', [cx - 0.90, -1.12, tz + 2.24]);
    edge('lpTap', 'lpCoolIn', 'lpEgr', 0.115, 1.05, [[hx + 0.75, -1.12, tz + 2.24]]);
    edge('lpCoolIn', 'lpCoolOut', 'lpEgr', 0.12, 0.78);
    edge('lpCoolOut', 'lpValve', 'lpEgr', 0.115, 0.94);
    edge('lpValve', 'lpMix', 'lpEgr', 0.115, 0.94,
      [[cx - 0.90, ty + 0.72, tz + 2.24], [cx - 0.55, ty + 0.72, tz + 0.88]]);
    for (const p of ['hp', 'lp']) {
      device('fins', p + 'Egr', p + 'CoolIn', p + 'CoolOut', 0.19);
      device('valve', p + 'Egr', p + 'CoolOut', p + 'Valve', 0.13);
    }
  } else if (hasTurbo) {
    // Aufgeladener Ottomotor (Single-Turbo mit Wastegate oder VTG + Ladeluftkühler + Drosselklappe, ohne DPF/AGR)
    node('distribution', [fx + 0.28, headerY, -0.55]);
    node('collector', [fx + 0.55, 0.63, 2.88]);
    node('tail', [hx + 0.75, -2.30, -1.55]);
    node('pump', [fx - 0.62, headerY + 1.05, -0.55]);

    node('filterMouth', [cx - 0.55, ty, tz + 2.05]);
    node('filterBack', [cx - 0.55, ty, tz + 1.55]);
    node('compressorIn', [cx - 0.25, ty, tz]);
    node('compressorOut', [cx, ty + 0.34, tz - 0.56]);
    node('coolerIn', [cx, ty + 0.34, 0.65]);
    node('coolerOut', [cx, ty + 0.34, -0.55]);
    node('preThrottle', [fx + 0.95, headerY, -2.55]);
    node('throttle', [fx + 0.95, headerY, -1.62]);
    node('turbineIn', [hx, ty + 0.34, tz + 0.56]);
    node('turbineOut', [hx + 0.25, ty, tz]);

    throttle = { center: nodes.throttle };
    setThrottleOpening(throttle, 0);

    edge('filterMouth', 'filterBack', inlet, 0.23, 1);
    edge('filterBack', 'compressorIn', inlet, 0.19, 1.1, [[cx - 0.55, ty, tz]]);
    edge('compressorIn', 'compressorOut', turbo, 0.12, 1.2,
      [[cx, ty, tz], [cx, ty + 0.18, tz + 0.13], [cx, ty + 0.34, tz]], 'housing');
    edge('compressorOut', 'coolerIn', cooler, 0.17, 0.76);
    edge('coolerIn', 'coolerOut', cooler, 0.21, 0.56);
    edge('coolerOut', 'preThrottle', cooler, 0.18, 0.72, [[cx, ty + 0.34, -2.55], [fx + 0.95, ty + 0.34, -2.55]]);
    edge('preThrottle', 'throttle', inlet, INTAKE_RADIUS, 0.95).throttle = throttle;
    edge('throttle', 'distribution', inlet, INTAKE_RADIUS, 0.9, [[fx + 0.95, headerY, -0.55]]).throttle = throttle;

    edge('collector', 'turbineIn', exhaust, 0.19, 1.15, [[hx, 0.63, 2.88], [hx, ty + 0.34, 2.88]]);
    edge('turbineIn', 'turbineOut', turbo, 0.12, 1.5,
      [[hx, ty + 0.34, tz], [hx, ty + 0.15, tz - 0.16], [hx, ty, tz]], 'housing');
    edge('turbineOut', 'tail', exhaust, 0.21, 1.65, [[hx + 0.75, ty, tz], [hx + 0.75, -2.30, tz]]);

    device('filter', inlet, 'filterMouth', 'filterBack', 0.32);
    device('compressor', turbo, 'compressorIn', 'compressorOut', 0.43, { turboIndex: 0 });
    device('turbine', turbo, 'turbineIn', 'turbineOut', 0.43, { turboIndex: 0, isVtg });
    device('fins', cooler, 'coolerIn', 'coolerOut', 0.36);
    device('throttle', inlet, 'preThrottle', 'throttle', INTAKE_RADIUS);
  } else {
    node('distribution', [fx + 0.28, headerY, -0.55]);
    node('collector', [fx + 0.55, 0.63, 2.88]);
    node('tail', [hx + 0.75, -2.30, -1.55]);
    node('pump', [fx - 0.62, headerY + 1.05, -0.55]);

    node('filterMouth', [fx + 0.95, headerY, -3.06]);
    node('filterBack', [fx + 0.95, headerY, -2.55]);
    node('throttle', [fx + 0.95, headerY, -1.62]);
    edge('filterMouth', 'filterBack', inlet, 0.23, 1);
    throttle = { center: nodes.throttle };
    setThrottleOpening(throttle, 0);
    edge('filterBack', 'throttle', inlet, INTAKE_RADIUS, 1).throttle = throttle;
    edge('throttle', 'distribution', inlet, INTAKE_RADIUS, 0.9, [[fx + 0.95, headerY, -0.55]]).throttle = throttle;
    device('filter', inlet, 'filterMouth', 'filterBack', 0.32);
    device('throttle', inlet, 'filterBack', 'throttle', INTAKE_RADIUS);
    edge('collector', 'tail', exhaust, 0.21, 1.45,
      [[hx, 0.63, 2.88], [hx + 0.75, -0.6, 2.88], [hx + 0.75, -2.30, tz]]);
  }

  // W16 nutzt kompaktere Krümmer-Offsets, damit alle 4 eng gestaffelten Bänke kollisionsfrei bleiben.
  const inZ = isW16 ? 1.44 : 1.58;
  const outZ = isW16 ? -1.26 : -1.65;
  const railZ = isW16 ? 1.04 : 1.21;
  const nozzleZ = isW16 ? 1.04 : 1.11;
  const nozzleY = isW16 ? 3.70 : 3.68;

  layout.bankAnglesDeg.forEach((angle, b) => {
    const sign = intakeSign(angle);
    const local = (x, y, z) => bankPoint(angle, y0, x, y, z * sign);
    const specs = layout.cylinderSpecs.filter(c => c.bankIndex === b).sort((a, b) => b.x - a.x);
    let supply = bankSupplyNodes ? bankSupplyNodes[b] : 'distribution';
    let returnNode = bankReturnNodes ? bankReturnNodes[b] : 'collector';
    let rail = bankFuelNodes ? bankFuelNodes[b] : 'pump';
    for (const [i, spec] of specs.entries()) {
      const { x, index: c } = spec;
      const intake = node('in' + c, local(x, 3.80, inZ));
      const out = node('out' + c, local(x, 3.58, outZ));
      const feed = node('rail' + c, diesel ? local(x, 5.34, 0.66) : local(x, 4.32, railZ));

      let intakeVia = i ? [] : [local(fx - 0.18, 3.80, inZ)];
      let exhaustVia = i ? [] : [local(fx + 0.27, 3.58, outZ)];
      let feedVia;
      if (isQuadTurbo && !i) {
        const outStart = local(fx + 0.27, 3.58, outZ);
        const turbTarget = nodes[returnNode];
        if (b === 0) {
          exhaustVia = [outStart, [hx, outStart[1], outStart[2]], [hx, outStart[1], turbTarget[2]]];
        } else if (b === 1) {
          exhaustVia = [outStart, [hx, outStart[1], outStart[2]], [hx, outStart[1], turbTarget[2]]];
        } else if (b === 2) {
          exhaustVia = [outStart, [fx + 0.65, outStart[1], turbTarget[2]], [hx, outStart[1], turbTarget[2]]];
        } else {
          exhaustVia = [outStart, [fx + 0.65, outStart[1], turbTarget[2]], [hx, outStart[1], turbTarget[2]]];
        }
        const feedBend = local(fx - 0.65, 4.32, railZ);
        feedVia = [[fx - 0.65, 3.65, feedBend[2]], feedBend];
      } else {
        const feedBend = local(fx - 0.65, diesel ? 5.34 : 4.32, diesel ? 0.66 : railZ);
        feedVia = i ? [] : [[fx - 0.65, headerY + 1.04, feedBend[2]], feedBend];
      }

      const rIn = isW16 ? 0.12 : 0.19;
      const rOut = isW16 ? 0.12 : 0.18;
      const rRunner = isW16 ? 0.095 : 0.14;
      edge(supply, intake, inlet, rIn, 0.78, intakeVia);
      edge(out, returnNode, exhaust, rOut, 1.12, exhaustVia);
      edge(rail, feed, fuel, 0.077, 0.44, feedVia);
      supply = intake;
      returnNode = out;
      rail = feed;
      const nozzle = node('nozzle' + c, diesel ? local(x, DIESEL_NOZZLE_Y, 0) : local(x, nozzleY, nozzleZ));
      const fork = node('fork' + c, local(x, 3.60, 0.65));
      const merge = node('merge' + c, local(x, 3.60, -0.65));
      if (diesel) {
        edge(intake, fork, inlet, rRunner, 1.14, [local(x, 3.72, 1.05)]);
        const union = node('union' + c, local(x, 5.04, 0));
        edge(feed, union, fuel, 0.039, 1.24, [local(x, 5.52, 0.30)]);
        edge(union, nozzle, fuel, 0.028, 1.45, [], 'injector');
      } else {
        edge(intake, nozzle, inlet, rRunner, 1.12);
        edge(nozzle, fork, inlet, rRunner, 1.12);
        edge(feed, nozzle, fuel, 0.056, 1.25, [], 'nozzle');
      }
      edge(merge, out, exhaust, rRunner, 1.32, [local(x, 3.69, isW16 ? -0.84 : -1.02)]);
      const seats = [];
      for (const side of [-1, 1]) {
        const dx = 0.20 * side;
        // Follow the inboard edge of the valve curtain, outside the moving disc.
        const enter = node('enter' + c + '/' + side, local(x + dx, SEAT_Y - 0.012, CAM_Z - 0.155));
        const leave = node('leave' + c + '/' + side, local(x + dx, SEAT_Y - 0.012, -CAM_Z + 0.155));
        edge(fork, enter, inlet, 0.088, 1.38, [local(x + dx, 3.53, 0.36)]);
        edge(leave, merge, exhaust, 0.088, 1.55, [local(x + dx, 3.53, -0.36)]);
        seats.push({ enter, leave });
      }
      cylinders[c] = { spec, nozzle, seats, sign };
    }
  });
  return { nodes, edges, devices, cylinders, diesel, hasTurbo, isVtg, isQuadTurbo, throttle, y0 };
}

// Directed passages are selected once per build. Reaching a valve terminates
// this search. Chamber residence and combustion have their own crank-angle clock.
export function passage(graph, from, to, allowEgr = '') {
  if (from === to) return [];
  const queue = [[from, []]], visited = new Set([from]);
  for (let i = 0; i < queue.length; i++) {
    const [current, path] = queue[i];
    for (const e of graph.edges) {
      if (e.from !== current || visited.has(e.to)) continue;
      if (e.part.endsWith('Egr') && e.part !== allowEgr) continue;
      const next = [...path, e];
      if (e.to === to) return next;
      visited.add(e.to);
      queue.push([e.to, next]);
    }
  }
  throw new Error('Disconnected engine passage: ' + from + ' → ' + to);
}
