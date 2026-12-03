import { setSolidShadows } from './bb-shadows.js';
import { buildTown } from './bb-town.js';
import { buildSiding } from './bb-siding.js';
export { sidingOffset } from './bb-siding.js';
import { buildWaterTower } from './bb-water-tower.js';
import { buildRiver, reflectScenery } from './bb-river.js';
import { bridgeSeat } from './bb-pier.js';
import * as T from 'three';
import { bakePaint } from './bb-scenery-batch.js';
import { box, mesh, bar } from './bb-geometry.js';
import { RIVER, BRIDGE_HALF, TURNOUT, SIDING_LENGTH, TOWN, WATER_TOWER, stationOffset } from './bb-route.js';
import { WATER_Y, groundLevel, riverCenter } from './bb-terrain.js';
import { BIG_BOY_SPECS } from './specs.js';
import { quality } from './bb-quality.js';

const { track, layout } = BIG_BOY_SPECS;
const diffuse = (color) => new T.MeshLambertMaterial({ color });
const deck = -track.railHeight - 0.018 - track.sleeperHeight;

function girder(g, m, a, b, width, depth = width) {
  const start = new T.Vector3(...a),
    end = new T.Vector3(...b),
    d = end.clone().sub(start);
  const piece = box(g, m, 0, 0, 0, width, d.length(), depth);
  piece.position.copy(start).lerp(end, 0.5);
  piece.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
  return piece;
}
function buildCrossing() {
  const g = new T.Group(),
    steel = diffuse(0x474747),
    edge = diffuse(0x77533c);
  const stone = diffuse(0xa78870),
    sill = diffuse(0xc3a88a);
  const span = BRIDGE_HALF;
  for (const z of [-1.02, 1.02]) {
    // Continuous deck stringers bear on two pin-connected Pratt spans.
    box(g, steel, 0, deck - 0.23, z, span * 2, 0.46, 0.24);
    for (const x of [-span / 2, span / 2]) {
      box(g, steel, x, deck - 3.52, z, span, 0.22, 0.21);
      for (let j = 0; j <= 6; j++) {
        const a = x - span / 2 + (j * span) / 6;
        box(g, steel, a, deck - 1.85, z, 0.18, 3.38, 0.19);
        box(g, edge, a, deck - 3.47, z, 0.46, 0.35, 0.23);
        if (j === 6) continue;
        const b = a + span / 6;
        girder(g, edge, [a, deck - (j < 3 ? 0.32 : 3.47), z], [b, deck - (j < 3 ? 3.47 : 0.32), z], 0.15, 0.18);
      }
    }
  }
  for (let n = -6; n <= 6; n++) {
    const x = (n * span) / 6;
    box(g, steel, x, deck - 0.55, 0, 0.24, 0.34, 2.38);
    box(g, steel, x, deck - 3.5, 0, 0.14, 0.14, 2.24);
    if (n < 6) girder(g, edge, [x, deck - 3.5, -1], [x + span / 6, deck - 3.5, 1], 0.09);
  }
  for (const x of [-span, 0, span]) {
    const center = x === 0;
    // End gussets reach slightly below the chord. A steel shoe, transverse
    // rocker pin and sole plate transfer each node reaction to the stone cap.
    const bearingTop = deck - 3.47 - 0.35 / 2;
    const capTop = bearingTop - 0.36;
    const top = capTop - 0.18;
    bridgeSeat(g,x,capTop,center,stone,sill,quality.low);
    for (const z of [-1.02, 1.02]) {
      box(g, steel, x, capTop + 0.045, z, 0.84, 0.09, 0.56);
      bar(g, edge, [x, capTop + 0.18, z - 0.29], [x, capTop + 0.18, z + 0.29], 0.09, 16);
      box(g, steel, x, bearingTop - 0.045, z, 0.64, 0.09, 0.49);
    }
    if (!center) {
      // Retaining backwall meets the earth approach and the last tie.
      const out = x + Math.sign(x) * 1.24;
      box(g, stone, out, (deck + top) / 2, 0, 1.2, deck - top, 4.26);
      for (const z of [-1.96, 1.96]) box(g, stone, out + Math.sign(x) * 1.45, -1.98, z, 3.1, 2.92, 0.34);
    }
  }
  const bank = diffuse(0x687746),
    rush = diffuse(0x998549),
    bark = diffuse(0x635140);
  // Locate the actual waterline on the tessellated banks. Flood level, valley
  // slope and triangle size all change where a tuft should take root.
  function shore(z, side) {
    const center = riverCenter(z);
    let lo = 2,
      hi = 38;
    for (let n = 0; n < 11; n++) {
      const d = (lo + hi) / 2;
      if (groundLevel(center + side * d, z, quality.low ? 8 : 4) < WATER_Y) lo = d;
      else hi = d;
    }
    return center + side * hi;
  }
  const crown = new T.IcosahedronGeometry(1, 0);
  for (let i = 0; i < 176; i++) {
    const z = 150 * Math.sin(i * 17.27),
      side = i % 2 ? 1 : -1;
    if (Math.abs(z) < 5) continue;
    const s = shore(z, side) + side * (0.35 + 0.3 * Math.sin(i * 8.72));
    const y = groundLevel(s, z, quality.low ? 8 : 4),
      x = s - RIVER;
    for (let n = 0; n < 4; n++) {
      const px = x + n * 0.11,
        pz = z + Math.sin(n * 2 + i) * 0.15;
      girder(
        g,
        n === 0 ? rush : bank,
        [px, y - 0.12, pz],
        [px + 0.15 * Math.sin(i + n), y + 0.52 + n * 0.12, pz + 0.15 * n],
        0.064,
        0.047
      );
    }
    if (i % 4 === 0) {
      const zz = z + 1.5,
        sx = shore(zz, side) + side * 2.35,
        xx = sx - RIVER;
      const yy = groundLevel(sx, zz, quality.low ? 8 : 4),
        h = 1.25 + (i % 7 === 0 ? 2.55 : 0);
      bar(g, bark, [xx, yy - 0.24, zz], [xx + 0.14, yy + h, zz], 0.1, 7);
      for (const d of [-1, 0, 1]) {
        const spread = 0.39 * h * d;
        bar(g, bark, [xx, yy + h * 0.65, zz], [xx + spread, yy + h * (1.15 - 0.15 * Math.abs(d)), zz], 0.055, 6);
        mesh(g, bank, crown, xx + spread, yy + h * (1.36 - 0.18 * Math.abs(d)), zz).scale.set(
          h * 0.53,
          h * 0.49,
          h * 0.51
        );
      }
    }
  }
  // Gravel bars sit on the surveyed bed, just below the wet/dry boundary.
  // Bake them into the same stone draw as the abutments.
  const shingle = new T.DodecahedronGeometry(1, 0);
  for (let i = 0; i < (quality.low ? 80 : 210); i++) {
    const z = 62 * Math.sin(i * 12.98),
      side = i % 2 ? 1 : -1;
    const station = shore(z, side) - side * (0.35 + 4.7 * (0.5 + 0.5 * Math.sin(i * 3.84)));
    const bed = groundLevel(station, z, quality.low ? 8 : 4);
    if (bed > WATER_Y - 0.04 || bed < WATER_Y - 1.6) continue;
    const stonelet = mesh(g, i % 4 ? sill : stone, shingle, station - RIVER, bed + 0.018, z);
    const r = 0.095 + 0.18 * (0.5 + 0.5 * Math.sin(i * 5.18));
    stonelet.scale.set(r * 1.41, r * 0.64, r);
    stonelet.rotation.y = i * 2.39;
  }
  bakePaint(g);
  reflectScenery(g);
  return g;
}

export function buildWayside(scene) {
  const crossing = buildCrossing(),
    yard = buildSiding(),
    siding = yard.group;
  const town = buildTown(quality.low);
  town.root.position.x = TOWN - TURNOUT;
  const tower = buildWaterTower(girder);
  tower.root.position.x = WATER_TOWER - TURNOUT;
  siding.add(tower.root, town.root);
  reflectScenery(tower.root);
  const river = buildRiver(quality.low);
  crossing.add(river.water);
  for (const obj of [crossing, siding]) {
    obj.visible = false;
    setSolidShadows(obj);
    scene.add(obj);
  }
  function place(obj, station, length, art, reach = 255) {
    const delta = -stationOffset(art.distance, station + length / 2) - length / 2;
    obj.visible = delta < reach && delta + length > -reach;
    if (!obj.visible) return;
    const p = art.frame.at(delta);
    obj.position.set(layout.rearEngine.midX + p.x, 0, p.z);
    obj.rotation.y = p.yaw;
  }
  function update(art, lights = false, wide = false) {
    if (!art.railway) return;
    place(crossing, RIVER, BRIDGE_HALF, art, wide ? 710 : 255);
    place(siding, TURNOUT, SIDING_LENGTH, art, wide ? 710 : 210);
    yard.setLights(lights);
    town.setLights(lights);
  }
  // World positions of the depot, saloon and store roof ridges at ignition.
  function townRoofs(){
    return town.fireSeats.map(seat => town.root.localToWorld(seat.clone()));
  }
  return { update, crossing, siding, river, tower, townRoofs };
}
