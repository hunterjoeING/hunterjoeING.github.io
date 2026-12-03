import * as T from 'three';
import { box, bar, lathe } from './bb-geometry.js';
import { groundLevel } from './bb-terrain.js';
import { WATER_TOWER } from './bb-route.js';
import { quality } from './bb-quality.js';
import { BIG_BOY_SPECS } from './specs.js';
import { bakePaint } from './bb-scenery-batch.js';
export const waterFillRate = .28; // Cubic metres per simulation second.
const capacity = BIG_BOY_SPECS.layout.tender.waterM3;

export function buildWaterTower(girder) {
  const g = new T.Group();
  const [concrete, wood, tank, iron, roof] = [0xba9e80, 0x6a4834, 0xa17a4c, 0x53504a, 0x596562].map(
    (color) => new T.MeshLambertMaterial({ color })
  );
  // Timber tank, tied bents, conical roof, a hinged delivery spout and its stay.
  const tx = 0,
    tz = -7.65;
  for (const x of [-1.6, 1.6])
    for (const z of [-1.6, 1.6]) {
      const ground = groundLevel(WATER_TOWER + tx + x, tz + z, quality.low ? 8 : 4);
      box(g, concrete, tx + x, ground + .08, tz + z, .64, .48, .64);
      box(g, wood, tx + x, (4.58 + ground) / 2, tz + z, .35, 4.58 - ground, .35);
      if (z < 0) box(g, wood, tx + x, 4.49, tz, 0.4, 0.4, 4.58);
      girder(g, wood, [tx + x, 0.1, tz + z], [tx - x, 4.38, tz + z], 0.16);
      girder(g, wood, [tx + x, 0.1, tz + z], [tx + x, 4.38, tz - z], 0.16);
    }
  lathe(
    g,
    tank,
    tx,
    4.62,
    tz,
    [
      [0, 0],
      [2.65, 0],
      [2.67, 0.17],
      [2.67, 3.68],
      [0, 3.68]
    ],
    36
  );
  for (let i = 0; i < 48; i++) {
    const a = (i * Math.PI) / 24,
      x = tx + 2.67 * Math.cos(a),
      z = tz + 2.67 * Math.sin(a);
    bar(g, wood, [x, 4.78, z], [x, 8.29, z], 0.014, 5);
  }
  for (const h of [0.2, 0.6, 1.18, 2.04, 3.16, 3.58])
    lathe(
      g,
      iron,
      tx,
      4.62 + h,
      tz,
      [
        [2.668, 0],
        [2.7, 0],
        [2.7, 0.052],
        [2.668, 0.055]
      ],
      36
    );
  lathe(
    g,
    roof,
    tx,
    8.28,
    tz,
    [
      [0, 0],
      [2.94, 0],
      [2.95, 0.09],
      [0.3, 1.13],
      [0, 1.17]
    ],
    36
  );
  // The main-line side of the tank feeds a counterweighted hinged spout.
  const hinge = new T.Vector3(tx, 5.33, tz + 3.43);
  const reach = -hinge.z, nozzleY = -.60;
  const anchor = new T.Vector3(tx, 7.24, tz + 2.60);
  bar(g, iron, [tx, hinge.y, tz + 2.40], hinge.toArray(), .23);
  bar(g, iron, [tx - .30, hinge.y, hinge.z], [tx + .30, hinge.y, hinge.z], .17);
  bakePaint(g);

  const spout = new T.Group();
  spout.position.copy(hinge);
  spout.rotation.order = 'YXZ';
  bar(spout, iron, [0, 0, 0], [0, -.13, reach], .15, 16);
  bar(spout, iron, [0, -.13, reach], [0, nozzleY, reach], .18, 16);
  bar(spout, iron, [0, nozzleY, reach], [0, nozzleY + .062, reach], .21, 16);
  g.add(bakePaint(spout));
  const stay = bar(g, iron, anchor.toArray(), hinge.toArray(), .025);
  const streamMat = new T.MeshPhongMaterial({
    color: 0x9fe5ee, emissive: 0x348b9b, transparent: true, opacity: .83, depthWrite: false
  });
  const stream = new T.Mesh(new T.CylinderGeometry(.134, .096, 1, 12, 3, true), streamMat);
  stream.visible = false;
  g.add(stream);

  const nozzle = new T.Vector3(0, nozzleY, reach), mouth = new T.Vector3();
  const cableTip = new T.Vector3();
  const vertical = new T.Vector3(0, 1, 0);
  const swingTime = 1.35;
  let progress = 0, filling = false, delivered = 0;
  let lastProgress, aim = 0, lastAim = NaN;
  let moving = false;
  function update(dt, parked, hatchWorld, supplies) {
    moving = false;
    if (!parked && progress === 0 && lastProgress === 0) return 0;
    if (parked) {
      mouth.copy(hatchWorld);
      g.worldToLocal(mouth);
    }
    const aligned = parked && Math.abs(mouth.x - tx) < 1.2 && Math.abs(mouth.z) < .25;
    if (aligned) aim = Math.atan2(mouth.x - tx, reach);
    filling = Boolean(aligned && capacity - supplies.waterM3 > (filling ? 1e-6 : .12));
    const flowingDt = Math.max(0, dt - (1 - progress) * swingTime);
    const next = T.MathUtils.clamp(progress + (filling ? 1 : -1) * dt / swingTime, 0, 1);
    moving = next !== progress;
    progress = next;
    if (lastProgress !== progress || lastAim !== aim) {
      lastProgress = progress;
      lastAim = aim;
      spout.rotation.y = aim * progress;
      spout.rotation.x = -.99 * (1 - T.MathUtils.smoothstep(progress, 0, 1));
      cableTip.set(0, -.08, reach * .74).applyEuler(spout.rotation).add(hinge);
      stay.position.copy(anchor).lerp(cableTip, .5);
      cableTip.sub(anchor);
      stay.scale.y = cableTip.length();
      stay.quaternion.setFromUnitVectors(vertical, cableTip.normalize());
    }
    stream.visible = filling && progress === 1;
    if (stream.visible) {
      const length = hinge.y + nozzle.y - mouth.y;
      stream.position.copy(nozzle).applyEuler(spout.rotation).add(hinge);
      stream.position.y = mouth.y + length / 2;
      stream.scale.y = length;
      delivered += dt;
      stream.rotation.y = delivered * 4;
      streamMat.opacity = .83 + Math.sin(delivered * 24) * .07;
      supplies.waterM3 = Math.min(capacity, supplies.waterM3 + flowingDt * waterFillRate);
    }
    return aligned ? progress : 0;
  }
  update(0, false);
  return { root: g, update, get moving() { return moving; } };
}
