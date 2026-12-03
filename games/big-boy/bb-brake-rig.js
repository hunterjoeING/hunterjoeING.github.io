// Girder and cylinder coordinates are local to the articulated carrier.
import * as T from 'three';
import { bar, box, plate, sides } from './bb-geometry.js';
import { batchRig } from './bb-rig-batch.js';
import { bakePaint } from './bb-scenery-batch.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { quality } from './bb-quality.js';
import { BIG_BOY_SPECS } from './specs.js';
const { layout, wheels } = BIG_BOY_SPECS;
export const brakeContactBar = 1.05;
const clearance = 0.067;
const paint = quality.low
  ? new T.MeshPhongMaterial({ vertexColors: true, specular: 0x413b30, shininess: 34 })
  : new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.64, metalness: 0.39 });
const lining = new T.MeshStandardMaterial({ color: 0x72594c });

function axleGroup(carrier, m, id, axles, r, tap, withCylinder = true) {
  const arcs = quality.low ? 4 : 8,
    boltCount = quality.low ? 6 : 8,
    detail = quality.low ? 8 : 12;
  const fixed = new T.Group(),
    shoes = new T.Group(),
    hangers = [],
    height = r * 0.56;
  fixed.userData.partId = shoes.userData.partId = 'air_brake';
  const pivotX = (ax) => ax - r - 0.04;
  const last = pivotX(axles.at(-1)),
    first = pivotX(axles[0]);
  const arm = new T.Group();
  for (const z of [-0.75, 0.75]) {
    bar(arm, m.castSteel, [0, 0, z], [0, -height, z], 0.033, detail - 2);
    for (const y of [0, -height]) bar(arm, m.polishedSteel, [0, y, z - 0.067], [0, y, z + 0.067], 0.042, detail - 2);
  }
  bakePaint(arm, paint);
  for (const ax of axles) {
    const hanger = arm.clone();
    hanger.position.set(pivotX(ax), r + height, 0);
    hanger.userData.partId = 'air_brake';
    carrier.add(hanger);
    hangers.push(hanger);
    bar(fixed, m.castSteelDark, [pivotX(ax), r + height, -0.78], [pivotX(ax), r + height, 0.78], 0.044, detail);
    for (const s of sides) {
      const z = s * 0.75;
      bar(fixed, m.castSteel, [ax - 0.47 * r, r + 0.29, s * 0.52], [pivotX(ax), r + height, s * 0.55], 0.065);
      const outline = [];
      for (const extra of [0.002, 0.066]) {
        for (let i = 0; i <= arcs; i++) {
          const a = ((extra < 0.01 ? i : arcs - i) / arcs - 0.5) * 0.608;
          outline.push([ax - (r + extra) * Math.cos(a), r + (r + extra) * Math.sin(a)]);
        }
      }
      plate(shoes, lining, outline, 0.122, 0, 0, z, 0);
      bar(shoes, m.castSteel, [pivotX(ax), r, z], [pivotX(ax), r, s * 0.53], 0.031);
    }
  }
  for (const s of sides) bar(shoes, m.castSteel, [last, r, s * 0.53], [first, r, s * 0.53], 0.031, 10);
  const piston = new T.Group(),
    armRadius = 0.27;
  const x = first + 0.8,
    y = r + height + armRadius,
    z = 1.035;
  if (withCylinder) {
    box(fixed, m.castSteel, x, y + 0.1, 0.8, 0.27, 0.11, 0.47);
    bar(fixed, m.castSteel, [x, y + 0.1, 0.56], [x + 0.25, r + 0.24, 0.52], 0.065);
    bar(fixed, m.castSteel, [x - 0.31, y, z], [x + 0.28, y, z], 0.158, quality.low ? 12 : 24);
    for (const end of [-0.31, 0.28]) {
      bar(fixed, m.castSteelDark, [x + end - 0.03, y, z], [x + end + 0.03, y, z], 0.182, quality.low ? 12 : 20);
      for (let i = 0; i < boltCount; i++) {
        const a = (i * Math.PI * 2) / boltCount,
          b = y + 0.15 * Math.sin(a),
          c = z + 0.15 * Math.cos(a);
        bar(fixed, m.polishedSteel, [x + end - 0.04, b, c], [x + end + 0.045, b, c], 0.016, 6);
      }
    }
    const relay = [x - 0.63, tap[1] - 0.12, 0.64];
    box(fixed, m.castSteel, ...relay, 0.19, 0.18, 0.19);
    const line = (name, a, b, via, ra = 0.026, outward = [-1, 0, 0]) => {
      const p = pipePort(fixed, m.castSteel, id + '-' + name + '-in', a, [0, 0, 1], ra);
      const q = pipePort(fixed, m.castSteel, id + '-' + name + '-out', b, outward, ra, 'flange');
      pipeRun(fixed, m.castSteel, id + '-' + name, p, q, via, ra, 0.07);
    };
    const t = [x - 0.86, tap[1], tap[2]];
    bar(fixed, m.castSteel, [t[0] - 0.046, t[1], t[2]], [t[0] + 0.046, t[1], t[2]], 0.049);
    line(
      'distributor',
      t,
      [relay[0] - 0.096, relay[1], relay[2]],
      [
        [t[0], t[1], relay[2]],
        [t[0], relay[1], relay[2]]
      ]
    );
    line(
      'cylinder',
      [relay[0], relay[1], relay[2] + 0.095],
      [x + 0.318, y, z],
      [
        [relay[0], relay[1], 0.91],
        [relay[0], y + 0.2, 0.87],
        [x + 0.42, y + 0.2, 0.87],
        [x + 0.42, y, z]
      ],
      0.026,
      [1, 0, 0]
    );
    if (id !== 'tank-brake') {
      const rear = id === 'rear-brake',
        dx = rear ? 0 : layout.hingeX;
      const relayPort = pipePort(
        fixed,
        m.castSteel,
        id + '-independent-in',
        [relay[0], relay[1] - 0.091, relay[2]],
        [0, -1, 0],
        0.022
      );
      const fx = layout.boiler.cabFrontX - 0.8;
      const elbow = rear ? [fx, 1.893, 1.18] : [-0.23 - dx, 1.5, 0.31];
      const incoming = pipePort(
        fixed,
        m.castSteel,
        rear ? 'independent-deck-under' : 'independent-moving',
        elbow,
        rear ? [0, -1, 0] : [-1, 0, 0],
        0.022
      );
      let inlet = incoming;
      if (!rear) {
        bar(fixed, m.castSteel, elbow, [elbow[0] + 0.085, 1.5, 0.31], 0.038);
        inlet = pipePort(
          fixed,
          m.castSteel,
          'independent-front-union',
          [elbow[0] + 0.085, 1.5, 0.31],
          [1, 0, 0],
          0.022
        );
      }
      pipeRun(
        fixed,
        m.castSteel,
        id + '-independent-signal',
        inlet,
        relayPort,
        [
          [elbow[0] + (rear ? 0 : 0.25), 1.37, elbow[2]],
          [elbow[0] + 0.3, 1.37, 0.31],
          [relay[0], 1.37, 0.31],
          [relay[0], 1.37, relay[2]]
        ],
        0.022
      );
      if (rear) {
        const branch = pipePort(
          fixed,
          m.castSteel,
          'rear-independent-relay-tee',
          [relay[0] + 0.096, relay[1], relay[2]],
          [1, 0, 0],
          0.022
        );
        const j = pipePort(fixed, m.castSteel, 'independent-rear-union', [-0.95, 1.5, 0.31], [-1, 0, 0], 0.022);
        pipeRun(
          fixed,
          m.castSteel,
          'independent-forward-signal',
          branch,
          j,
          [
            [relay[0] + 0.2, 1.51, 0.31],
            [-1.2, 1.5, 0.31]
          ],
          0.022
        );
        bar(fixed, m.castSteel, [-0.95, 1.5, 0.31], [-0.85, 1.5, 0.31], 0.039);
        pipePort(fixed, m.castSteel, 'independent-fixed', [-0.85, 1.5, 0.31], [1, 0, 0], 0.022);
      }
    }
    const g = hangers[0],
      extension = new T.Group();
    bar(extension, m.castSteel, [0, 0, 0.75], [0, 0, z], 0.05);
    bar(extension, m.castSteel, [0, 0, z], [0, armRadius, z], 0.046);
    bar(extension, m.polishedSteel, [0, armRadius, z - 0.056], [0, armRadius, z + 0.056], 0.038);
    g.add(bakePaint(extension, paint));
    // The clevis pin has enough angular freedom for the small arc at the lever tip.
    bar(piston, m.polishedSteel, [first, y, z], [x - 0.15, y, z], 0.032);
    for (const mark of [0, .018, .036]) {
      bar(piston, mark === 0 ? m.brass : m.castSteelDark, [x - .407 - mark, y, z],
        [x - .399 - mark, y, z], .034, 12);
    }
    for (const s of sides)
      bar(piston, m.castSteel, [first, y, z + s * 0.038], [first + 0.106, y, z + s * 0.026], 0.019);
    bar(fixed, m.brass, [x - 0.35, y, z], [x - 0.31, y, z], 0.06);
    const tankY = tap[1] - 0.12;
    bar(fixed, m.castSteelDark, [x - 0.56, tankY, 0.22], [x + 0.44, tankY, 0.22], 0.119, quality.low ? 10 : 18);
    for (const xx of [x - 0.38, x + 0.26]) {
      bar(fixed, m.castSteel, [xx - 0.023, tankY, 0.22], [xx + 0.023, tankY, 0.22], 0.125, quality.low ? 10 : 16);
      box(fixed, m.castSteel, xx, tankY + 0.05, 0.37, 0.075, 0.09, 0.34);
    }
    const outlet = pipePort(fixed, m.castSteel, id + '-aux-out', [x - 0.56, tankY, 0.22], [-1, 0, 0], 0.021);
    const inlet = pipePort(
      fixed,
      m.castSteel,
      id + '-aux-valve',
      [relay[0], relay[1], relay[2] - 0.095],
      [0, 0, -1],
      0.021
    );
    pipeRun(
      fixed,
      m.castSteel,
      id + '-aux-reservoir',
      outlet,
      inlet,
      [
        [x - 0.64, tankY, 0.22],
        [relay[0], tankY, 0.43]
      ],
      0.021
    );
  }
  const assembly = new T.Group();
  assembly.userData.partId = 'air_brake';
  carrier.add(assembly);
  assembly.add(fixed, shoes, piston, ...hangers);
  const [, beam, pistonRod, ...joints] = batchRig(assembly, [fixed, shoes, piston, ...hangers], paint);
  const { color, skinIndex } = assembly.children.find(child => child.isSkinnedMesh).geometry.attributes;
  const liningVertices = [];
  for (let i = 0; i < color.count; i++) {
    if (skinIndex.getX(i) === 1 && Math.abs(color.getX(i) - lining.color.r) < 0.0001) liningVertices.push(i);
  }
  let marked = null;
  function mark(contact) {
    if (marked === contact) return;
    marked = contact;
    const { r, g, b } = lining.color;
    const tint = contact === null ? [r, g, b] : contact ? [.98, .34, .048] : [.19, .45, .55];
    for (const i of liningVertices) color.setXYZ(i, ...tint);
    color.needsUpdate = true;
  }
  let lastBar = NaN;
  function update(barValue) {
    if (lastBar === barValue) return;
    lastBar = barValue;
    const dx = -clearance * (1 - Math.min(1, barValue / brakeContactBar)),
      angle = Math.asin(dx / height);
    pistonRod.position.x = -armRadius * Math.sin(angle);
    for (const h of joints) h.rotation.z = angle;
    beam.position.set(dx, height * (1 - Math.cos(angle)), 0);
  }
  update(0);
  return { update, mark, beam, ends: [first, last], r };
}
export function buildBrakes(m, rear, front, tender, lead, trail) {
  const d = layout.tender;
  const engine = [
    axleGroup(rear, m, 'rear-brake', layout.rearEngine.driverXs, wheels.driverRadius, [0, 1.58, 0.44]),
    axleGroup(
      front,
      m,
      'front-brake',
      layout.frontEngine.driverXs.map((x) => x - layout.hingeX),
      wheels.driverRadius,
      [0, 1.58, 0.44]
    ),
    axleGroup(lead, m, 'pony-brake', layout.leadingTruck.axleOffsets, wheels.leadingRadius, [], false),
    axleGroup(trail, m, 'trailer-brake', layout.trailingTruck.axleOffsets, wheels.trailingRadius, [], false)
  ];
  const tank = [
    axleGroup(
      tender.body,
      m,
      'tank-brake',
      d.fixedAxles.map((x) => -x),
      d.wheelRadius,
      [0, 1.25, 0.49]
    ),
    axleGroup(tender.truck.group, m, 'bogie-brake', [d.truckHalfBase, -d.truckHalfBase], d.wheelRadius, [], false)
  ];
  // Clevis-to-clevis links cross the three swivelling truck interfaces.
  const bridges = [
    [engine[0], 1, engine[3], 0],
    [engine[1], 0, engine[2], 1],
    [tank[0], 0, tank[1], 1]
  ];
  const links = new T.InstancedMesh(new T.CylinderGeometry(0.026, 0.026, 1, 8), m.castSteel, bridges.length);
  links.userData.partId = 'air_brake';
  rear.add(links);
  links.frustumCulled = false;
  const a = new T.Vector3(),
    v = new T.Vector3(),
    axis = new T.Vector3(0, 1, 0),
    link = new T.Object3D();
  function end(r, i, out) {
    out.set(r.ends[i], r.r, 0.53);
    return rear.worldToLocal(r.beam.localToWorld(out));
  }
  return (b, inspect = false) => {
    paint.emissive.setHex(inspect ? 0x224d59 : 0);
    for (const r of engine) { r.update(b.engineBar); r.mark(inspect ? b.engineBar >= brakeContactBar : null); }
    for (const r of tank) { r.update(b.tenderBar); r.mark(inspect ? b.tenderBar >= brakeContactBar : null); }
    bridges.forEach(([left, i, right, j], n) => {
      end(left, i, a);
      end(right, j, v);
      link.position.copy(a).lerp(v, 0.5);
      v.sub(a);
      link.scale.y = v.length();
      link.quaternion.setFromUnitVectors(axis, v.normalize());
      link.updateMatrix();
      links.setMatrixAt(n, link.matrix);
    });
    links.instanceMatrix.needsUpdate = true;
  };
}
