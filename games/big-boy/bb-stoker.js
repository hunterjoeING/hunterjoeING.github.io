import { markConveyor } from './bb-stoker-view.js';
import * as T from 'three';
import { bar, box, weld } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { steamJetMaterial } from './bb-volume-fire.js';
import { BIG_BOY_SPECS } from './specs.js';

const b = BIG_BOY_SPECS.layout.boiler;
export const feedY = 1.59,
  feedZ = -0.32;
export const elbowX = b.fireboxRearX - 0.85;
const along = [1, 0, 0],
  back = [-1, 0, 0],
  up = [0, 1, 0],
  down = [0, -1, 0];

export function stokerEngine(loco, tender, hoses, m, survey) {
  const firstTender = tender.children.length;
  function port(g, id, at, axis, r) {
    return pipePort(g, m.castSteel, 'stoker-' + id, at, axis, r);
  }
  const x = -1.49,
    z = 1.33;
  box(tender, m.castSteelDark, x, 1.35, z, 0.88, 0.12, 0.43);
  for (const dx of [-0.3, 0.3]) box(tender, m.castSteel, x + dx, 1.44, 1.14, 0.095, 0.23, 0.55);
  for (const dz of [-0.095, 0.095]) {
    bar(tender, m.smokeboxGraphite, [x + 0.04, 1.58, z + dz], [x + 0.4, 1.58, z + dz], 0.113, 20);
    for (const dx of [0.04, 0.4])
      bar(tender, m.castSteel, [x + dx - 0.018, 1.58, z + dz], [x + dx + 0.018, 1.58, z + dz], 0.125, 16);
    bar(tender, m.polishedSteel, [x - 0.15, 1.58, z + dz], [x + 0.04, 1.58, z + dz], 0.029);
    bar(tender, m.castSteel, [x - 0.15, 1.58, z + dz], [x - 0.34, 1.64, z + dz], 0.036);
  }
  bar(tender, m.castSteel, [x - 0.34, 1.59, z - 0.22], [x - 0.34, 1.59, z + 0.21], 0.12, 18);
  // Exposed crank wheel and lubricators distinguish the stoker motor from the air reservoirs.
  const wheel = new T.Mesh(new T.TorusGeometry(0.165, 0.021, 8, 28), m.castSteel);
  wheel.position.set(x - 0.34, 1.59, z + 0.223);
  tender.add(wheel);
  for (let i = 0; i < 5; i++) {
    const a = (2 * Math.PI * i) / 5;
    bar(
      tender,
      m.castSteel,
      [x - 0.34, 1.59, z + 0.221],
      [x - 0.34 + 0.16 * Math.cos(a), 1.59 + 0.16 * Math.sin(a), z + 0.221],
      0.015,
      8
    );
  }
  for (const dz of [-0.095, 0.095]) {
    bar(tender, m.brass, [x + 0.3, 1.68, z + dz], [x + 0.3, 1.76, z + dz], 0.027, 10);
    for (const dx of [0.075, 0.34])
      bar(tender, m.castSteel, [x + dx, 1.58, z + dz], [x + dx + 0.022, 1.58, z + dz], 0.119, 16);
  }
  box(tender, m.castSteelDark, x - 0.34, feedY, feedZ, 0.31, 0.32, 0.38);
  const a = port(tender, 'crank-bearing', [x - 0.34, feedY, z - 0.22], [0, 0, -1], 0.048);
  const g = port(tender, 'worm-bearing', [x - 0.34, feedY, feedZ + 0.17], [0, 0, 1], 0.048);
  pipeRun(tender, m.polishedSteel, 'stoker-drive-shaft', a, g, [], 0.048);
  tender.children.slice(firstTender).forEach(markConveyor);
  // Flexible steam supply crosses the coupling independently of the coal tube.
  const supplyStart = loco.children.length;
  const v = port(loco, 'cab-valve', [-11.15, 2.88, -0.6], down, 0.029);
  const fixed = port(loco, 'hose-head', [b.cabRearX, 1.79, -0.67], back, 0.029);
  const hard = port(loco, 'cab-union', [b.cabRearX + 0.04, 1.79, -0.67], along, 0.029);
  pipeRun(
    loco,
    m.castSteel,
    'stoker-supply',
    v,
    hard,
    [
      [-11.15, 2.85, -0.6],
      [-11.15, 2.82, -0.51],
      [-11.15, 2.43, -0.51],
      [-11.15, 2.28, -0.6],
      [-11.15, 1.83, -0.6],
      [-11.45, 1.79, -0.67]
    ],
    0.029
  );
  survey?.('stoker', loco.children.slice(supplyStart));
  const tie = port(tender, 'tender-head', [-0.27, 1.73, -0.68], along, 0.029);
  const to = { ...tie, at: [b.tenderFrontX + tie.at[0], ...tie.at.slice(1)] };
  pipeRun(hoses, m.castSteelDark, 'stoker-steam-jumper', fixed, to, [[b.cabRearX - 0.32, 1.59, -0.72]], 0.029);
  const inlet = port(tender, 'steam-chest', [x + 0.24, 1.72, z], up, 0.029);
  box(tender, m.castSteel, x + 0.23, 1.68, z, 0.27, 0.11, 0.21);
  pipeRun(
    tender,
    m.castSteel,
    'stoker-engine-feed',
    port(tender, 'supply-union', [-0.31, 1.73, -0.68], back, 0.029),
    inlet,
    [
      [-0.42, 1.68, -0.68],
      [-0.5, 1.68, 1.46],
      [x + 0.24, 1.8, 1.46]
    ],
    0.029
  );
}

// The elevator discharges vertically into the pan below the sill. Only the
// jets and their cargo cross the swinging leaves and the thick firing sheet.
export function firingTable(parent, m, survey) {
  const g = new T.Group();
  parent.add(g);
  const port = (id, at, axis, r) => pipePort(g, m.castSteel, 'stoker-' + id, at, axis, r, 'socket');
  const foot = port('elbow', [elbowX, feedY, feedZ], back, 0.16);
  const entrance = port('cab-trough', [b.cabRearX + 0.15, feedY, feedZ], along, 0.16);
  // Survey the two actual trough rims; its open side reveals the screw.
  return {
    foot,
    entrance,
    g,
    finish(trough) {
      const len = trough.geometry.parameters.radialSegments + 1;
      trough.geometry.userData.pipeRings = [foot, entrance].map((p, i) => ({
        kind: 'end',
        id: 'stoker-cab-trough',
        port: p.id,
        indices: [i * len, i * len + len - 1]
      }));
      const riser = b.cabFrontX - .66, start = riser - .19;
      const upper = port('distributor', [riser, 2.095, -.205], down, .145);
      const outlet = port('elbow-rise', [elbowX + .05, feedY, feedZ], along, .145);
      pipeRun(g, m.castSteelDark, 'stoker-elevator', outlet, upper,
        [[riser, feedY, feedZ], [riser, 1.78, feedZ], [riser, 2.00, -.205]], .145, .14);
      // The short pan shelves into the sill. Lips turn up outside the opening.
      const pan = new T.Shape();
      pan.moveTo(-.225, -.36); pan.lineTo(.255,-.36); pan.lineTo(.255,.42); pan.lineTo(-.225,.42); pan.closePath();
      const bore = new T.Path();
      bore.absarc(0,.205,.135,0,Math.PI*2,true);
      pan.holes.push(bore);
      const shelf = new T.Mesh(new T.ExtrudeGeometry(pan,{depth:.045,bevelEnabled:false,curveSegments:12}),m.castSteel);
      shelf.rotation.x=-Math.PI/2;
      shelf.position.set(riser,2.2125,0);
      g.add(shelf);
      for (const z of [-.42,.36]) box(g, m.castSteel, riser+.015, 2.253, z, .48, .073, .027);
      bar(g, m.brass, [start, 2.255, -.39], [start, 2.255, .33], .028);
      const jetSupply = port('jet-valve', [-11.15, 2.75, -.91], [0,0,-1], .019);
      pipeRun(g, m.castSteel, 'stoker-jet-steam', jetSupply,
        port('manifold', [start, 2.255, -.39], [0,0,-1], .019),
        [[-11.15,2.75,-.97],[-11.15,2.32,-.97],[start,2.255,-.97]], .019);
      for (const j of [-1,0,1]) {
        const z = j * .23;
        const a = port('jet-base'+j, [start+.02,2.268,z], along, .019);
        const tip = port('jet-tip'+j, [start+.14,2.303,z+j*.012], back, .019);
        pipeRun(g,m.brass,'stoker-nozzle'+j,a,tip,[],.019);
      }
      survey?.('jets',g.children);
      markConveyor(g);
      weld(g);
      const steam = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), steamJetMaterial(0.21), 24);
      const coal = new T.InstancedMesh(new T.IcosahedronGeometry(0.035, 0), m.coal, 12);
      steam.frustumCulled = coal.frustumCulled = false;
      steam.renderOrder = 6;
      parent.add(markConveyor(steam), markConveyor(coal));
      const stamp = new T.Object3D();
      return (time, active, feeding) => {
        for (const [pool, isSteam] of [
          [steam, true],
          [coal, false]
        ]) {
          pool.visible = Boolean(active && (isSteam || feeding));
          if (!pool.visible) continue;
          for (let i = 0; i < pool.count; i++) {
            const side = (i % 3) - 1,
              u = (time * (isSteam ? 1.8 : 1.04) + i * 0.38197) % 1;
            stamp.position.set(
              start + 0.14 + u * (isSteam ? 0.86 : 2.55),
              2.303 + u * (isSteam ? .32 : 1.16) - u * u * (isSteam ? .09 : 1.47),
              side * (.242 + .035*u + Math.max(0, u-.36) * (isSteam ? .04 : .85))
            );
            if (isSteam) {
              const r = 0.015 + 0.035 * u;
              stamp.scale.set(0.07 + 0.075 * u, r, r);
            } else stamp.scale.setScalar(0.68 + 0.25 * Math.sin(i));
            stamp.updateMatrix();
            pool.setMatrixAt(i, stamp.matrix);
          }
          pool.instanceMatrix.needsUpdate = true;
        }
      };
    }
  };
}
