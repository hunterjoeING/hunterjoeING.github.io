import { markConveyor } from './bb-stoker-view.js';
import { castsSolidShadow } from './bb-shadows.js';
import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, instanceMoving, lathe, mesh, pipe, plate, sides, weld } from './bb-geometry.js';
import { buildBogieTruck, suspension, truckWheelset } from './bb-model-wheels.js';
import { bunkerLoad, makeScrew, screwCharge, makeTrough } from './bb-fuel.js';
import { pipePort } from './bb-pipes.js';
import { buildDrawgear } from './bb-drawgear.js';
import { feedY, feedZ } from './bb-stoker.js';
import { buildTankFrames, buildTankWater } from './bb-tender-water.js';
import { coupler } from './bb-model-front.js';

const { boiler: B, tender: D } = BIG_BOY_SPECS.layout;
const fixedCenter = D.fixedAxles[2], rear = -D.length;
export function buildTender(m) {
  const root = new T.Group(),
    body = new T.Group(),
    shell = new T.Group(),
    coal = new T.Group(),
    fixed = new T.Group();
  root.userData.partId = body.userData.partId = 'tender_supplies';
  root.add(body);
  const h = D.sideTop,
    w = D.width / 2;
  // Tank bottom narrows between the side sills. Ahead of the rear water
  // deck the riveted side sheets rise around the open coal bunker.
  const tank = plate(
    shell,
    m.boilerBlack,
    [
      [-w, 2.01],
      [-w, 3.69],
      [-w + 0.12, D.waterDeckY],
      [w - 0.12, D.waterDeckY],
      [w, 3.69],
      [w, 2.01],
      [w - 0.16, 1.78],
      [w - 0.4, 1.68],
      [-w + 0.4, 1.68],
      [-w + 0.16, 1.78]
    ],
    6.38,
    -11.055
  );
  tank.rotation.y = Math.PI / 2;
  for(const [a,b] of [[-1.385,feedZ-.24],[feedZ+.24,1.385]])
    box(shell,m.boilerBlack,-4.24,1.77,(a+b)/2,7.25,.17,b-a);
  for (const side of sides) box(shell, m.boilerBlack, -4.24, 2.72, side * (w - 0.045), 7.25, 1.97, 0.09);
  for (const x of [-0.65, -7.84]) box(shell, m.boilerBlack, x, 2.75, 0, 0.09, 1.96, 3.1);
  // Sloping front and rear bunker sheets close the hopper around the load.
  for (const [x, tilt] of [
    [-0.99, 0.37],
    [-7.76, -0.6]
  ]) {
    const sheet = box(shell, m.boilerBlack, x, 3.98, 0, 0.1, 0.65, 2.99);
    sheet.rotation.z = tilt;
  }
  const sideShape = [
    [-0.73, 3.67],
    [-0.73, 3.9],
    [-1.28, h],
    [-7.62, h],
    [-8.26, 3.77],
    [-8.28, 3.67]
  ];
  const labelGeo = new T.PlaneGeometry(5.54, 0.68);
  for (const s of sides) {
    plate(shell, m.boilerBlack, sideShape, 0.088, 0, 0, s * (w - 0.045));
    pipe(
      shell,
      m.castSteel,
      sideShape.slice(1, 5).map(([x, y]) => [x, y, s * (w - 0.043)]),
      0.034
    );
    const label = mesh(shell, m.lettering, labelGeo, -7.65, 2.82, s * (w + 0.034));
    if (s < 0) label.rotation.y = Math.PI;
    for(const [steel,y,z,h,w,len] of [[m.castSteelDark,1.42,.99,.40,.21,14.06],[m.castSteel,1.60,1.12,.08,.28,14.02]]){
      const spans=s>0?[[-7.3-len/2,-1.92],[-1.74,-7.3+len/2]]:[[-7.3-len/2,-7.3+len/2]];
      for(const [a,b] of spans)box(fixed,steel,(a+b)/2,y,s*z,b-a,h,w);
    }
    if(s>0){
      // A bearing bridge carries the frame past the drive shaft at x = −1.83.
      box(fixed,m.castSteelDark,-1.83,1.37,1.05,.24,.25,.28);
      for(const z of [.94,1.12]){
        const bearing=lathe(fixed,m.castSteel,-1.83,feedY,z,[[.051,-.047],[.106,-.047],[.106,.047],[.051,.047],[.051,-.047]],18);
        bearing.rotation.x=Math.PI/2;
      }
    }
    for (let x = -1.6; x > -14.1; x -= 1.62) {
      box(shell, m.castSteel, x, 2.77, s * (w + 0.003), 0.028, 1.52, 0.018);
      for (let y = 2.06; y < 3.61; y += 0.155)
        bar(shell, m.castSteel, [x + 0.041, y, s * w], [x + 0.041, y, s * (w + 0.017)], 0.013, 8);
    }
    for (const x of [-1.4, -13.76]) {
      const z = s * (w + 0.11);
      for (const dx of [-0.18, 0.18])
        pipe(
          fixed,
          m.castSteel,
          [
            [x + dx, 1.33, s * 1.05],
            [x + dx, 0.61, z],
            [x + dx, 3.87, z],
            [x + dx, 3.87, s * (w - 0.08)],
            [x + dx, 3.73, s * (w - 0.08)]
          ],
          0.023
        );
      for (let i = 0; i < 10; i++)
        bar(fixed, m.castSteel, [x - 0.18, 0.7 + i * 0.303, z], [x + 0.18, 0.7 + i * 0.303, z], 0.024);
    }
    for (const x of D.fixedAxles) {
      suspension(fixed, m, -x, D.wheelRadius, s * 0.945);
      box(fixed, m.castSteel, -x, 0.8, s * 0.945, 0.145, 0.49, 0.136);
      bar(fixed, m.castSteel, [-x, 0.46, s * 0.99], [-x, 0.46, s * 1.094], 0.117, 20);
    }
    plate(
      fixed,
      m.castSteel,
      [
        [-13.55, 0.91],
        [-13.13, 0.83],
        [-12.4, 0.89],
        [-7.03, 0.89],
        [-6.42, 0.8],
        [-6.27, 1.29],
        [-13.44, 1.29]
      ],
      0.13,
      0,
      0,
      s * 0.939
    );
    box(fixed, m.castSteel, rear + 0.54, 1.32, s * 1.26, 0.4, 0.32, 0.49);
    bar(fixed, m.castSteelDark, [rear + 0.6, 2.99, s * 1.31], [rear + 0.42, 2.99, s * 1.31], 0.108, 24);
    bar(fixed, m.ruby, [rear + 0.42, 2.99, s * 1.31], [rear + 0.399, 2.99, s * 1.31], 0.078, 24);
  }
  box(fixed, m.castSteelDark, -7.36, 1.25, 0, 14.35, 0.3, 0.71);
  for (const x of [-1.59, -3.15, -7, -9.6, -12.5, -14.22])
    if(x>=-7.9){
      for(const [a,b] of [[-1.455,feedZ-.21],[feedZ+.21,1.455]])
        box(fixed,m.castSteelDark,x,1.55,(a+b)/2,.23,.27,b-a);
    }else box(fixed,m.castSteelDark,x,1.55,0,.23,.27,2.91);
  box(fixed, m.castSteel, -0.38, 1.88, 0, 0.73, 0.11, 2.75);
  box(fixed, m.castSteel, rear + 0.29, 1.07, 0, 0.24, 0.31, 2.95);
  coupler(fixed, m, rear + 0.263, 0.92, -1);

  // Rear ladder, lamp housing and uncoupling lever are mounted on the end sheet.
  const ladderStart=fixed.children.length;
  const end = -14.25;
  for (const z of [0.34, 0.71])
    pipe(
      fixed,
      m.castSteel,
      [
        [end, 1.36, z],
        [end - 0.16, 1.36, z],
        [end - 0.16, 3.93, z],
        [end + 0.12, 3.93, z],
        [end + 0.12, 3.78, z]
      ],
      0.022
    );
  for (let i = 0; i < 8; i++)
    bar(
      fixed,
      m.castSteel,
      [end - 0.16, 1.53 + i * 0.293, 0.34],
      [end - 0.16, 1.53 + i * 0.293, 0.71],
      0.022
    );
  for(const o of fixed.children.slice(ladderStart))o.userData.breakId='ladder';
  box(shell, m.castSteel, end, 3.26, 0, 0.18, 0.27, 0.25);
  bar(shell, m.boilerBlack, [end + 0.025, 3.37, 0], [end - 0.19, 3.37, 0], 0.148, 32);
  bar(shell, m.headlightGlass, [end - 0.19, 3.37, 0], [end - 0.204, 3.37, 0], 0.106, 24);
  pipe(
    fixed,
    m.castSteel,
    [
      [rear + 0.19, 1.17, -1.23],
      [rear + 0.16, 1.28, -1.19],
      [rear + 0.16, 1.28, 0.72],
      [rear + 0.25, 1.17, 0.77]
    ],
    0.019
  );
  const hatch = new T.Group();
  D.waterHatches.forEach((x, i) => {
    const lid = i === 0 ? hatch : shell;
    const hinge = i === 0 ? x + .52 : 0;
    lathe(shell, m.castSteel, x, D.waterDeckY, 0,
      [[.44, 0], [.51, 0], [.51, .055], [.44, .055], [.44, 0]], 32);
    lathe(
      lid,
      m.castSteel,
      x - hinge,
      D.waterDeckY,
      0,
      [
        [0.49, -0.035],
        [0.5, 0.048],
        [0.54, 0.064],
        [0.54, 0.11],
        [0.49, 0.129],
        [0, 0.13]
      ],
      40
    );
    pipe(
      lid,
      m.castSteel,
      [
        [x - hinge - .14, D.waterDeckY + .12, 0],
        [x - hinge - .14, D.waterDeckY + .21, 0],
        [x - hinge + .14, D.waterDeckY + .21, 0],
        [x - hinge + .14, D.waterDeckY + .12, 0]
      ],
      0.018
    );
  });
  const lid = new T.Group();
  const lidHinge = D.waterHatches[0] + .52;
  hatch.position.y = -D.waterDeckY;
  lid.position.set(lidHinge, D.waterDeckY, 0);
  lid.add(weld(hatch));
  body.add(lid);
  for (const x of [-8.45, -13.27]) {
    for (const s of sides) bar(shell, m.castSteel, [x, 3.75, s * 1.29], [x, 4.03, s * 1.29], 0.023);
  }
  for (const s of sides) bar(shell, m.castSteel, [-13.29, 4.03, s * 1.29], [-8.43, 4.03, s * 1.29], 0.024);
  const {face,setFill} = bunkerLoad(coal, m),
    gear = buildDrawgear(root, body, fixed, m);
  const auger = makeScrew(m, 7.68, 19);
  markConveyor(auger);
  auger.position.set(-7.72, feedY, feedZ);
  const trough = fixed;
  const channel=makeTrough(trough,m,-7.72,-.04);
  markConveyor(channel);
  const rows=channel.geometry.parameters.radialSegments+1;
  channel.geometry.userData.pipeRings=[-.04,-7.72].map((x,i)=>{
    const port=pipePort(trough,m.castSteel,'stoker-tender-trough-'+i,[x,feedY,feedZ],[i?-1:1,0,0],.16,'socket');
    return {kind:'end',id:'stoker-tender-trough',port:port.id,indices:[i*rows,i*rows+rows-1]};
  });
  const nearSlope = new T.Group();
  for (const s of sides) {
    const inner = 0.175,
      outer = s < 0 ? 1.09 : 1.75,
      width = outer - inner;
    const z = (inner + outer) / 2;
    const floor = box(
      s > 0 ? nearSlope : trough,
      m.castSteelDark,
      -4.36,
      feedY + 0.015 + 0.74 * z,
      feedZ + s * z,
      6.85,
      0.055,
      width * Math.hypot(1, 0.74)
    );
    floor.rotation.x = -s * Math.atan(0.74);
  }
  body.add(nearSlope);
  body.add(weld(shell), weld(fixed), coal, auger, face);
  const conveyCoal=screwCharge(body,m.coal,-7.72,7.68,19);
  const truck = buildBogieTruck(D.wheelRadius, [D.truckHalfBase, -D.truckHalfBase], m, 'tender_supplies');
  body.add(truck.group);
  const fixedSets = D.fixedAxles.map((x) => {
    const axle = truckWheelset(D.wheelRadius, m);
    axle.position.set(-x, D.wheelRadius, 0);
    body.add(axle);
    return axle;
  });
  const wheelsets = [...truck.wheelsets, ...fixedSets];
  const sync = instanceMoving(body, wheelsets);
  // Keep the far half of the tender and its bunker, including the end walls,
  // when the cut reveals the auger. The clipping plane follows the body yaw.
  const cutPlane = new T.Plane(),
    localPlane = new T.Plane(new T.Vector3(0, 0, -1), 0);
  const clipped = new Map(),
    modeMaterials = [];
  for (const assembly of [shell, coal])
    assembly.traverse((obj) => {
      if (!obj.isMesh) return;
      const original = obj.material;
      if (!clipped.has(original)) {
        const mat = original.clone();
        mat.clippingPlanes = [cutPlane];
        mat.side = original === m.lettering ? T.FrontSide : T.DoubleSide;
        mat.clipShadows = true;
        clipped.set(original, mat);
      }
      modeMaterials.push({ obj, original, section: clipped.get(original) });
    });
  const tankWater = buildTankWater();
  const tankFrames = buildTankFrames();
  body.add(tankWater.water, tankFrames);
  let sectionActive = false, xrayActive = false;
  function setMode(cut, xray) {
    sectionActive = cut;
    xrayActive = xray;
    lid.visible = !cut && !xray;
    tankWater.water.visible = tankFrames.visible = cut;
    face.visible = cut;
    nearSlope.visible = !cut && xray;
    for (const { obj, original, section } of modeMaterials) {
      obj.material = cut ? section : xray ? m.xrayShell : original;
      obj.castShadow = castsSolidShadow(obj);
    }
    coal.visible = !xray || cut;
    auger.visible = cut || xray;
  }
  const v = new T.Vector3(),
    inverse = new T.Matrix4();
  function update(dt, speed, art, stokerSpeed, stand = false, supplies, inspectFeed=false) {
    const speedOverGround = stand ? 0 : speed;
    const curvature = art.tenderCurvature ?? art.frame?.origin.curvature ?? 0;
    const coalFraction = supplies ? supplies.coalTonnes / D.coalTonnes : 1;
    setFill(coalFraction);
    coal.visible = coalFraction > 0 && (!xrayActive || sectionActive);
    face.visible = coalFraction > 0 && sectionActive;
    const fill = supplies ? supplies.waterM3 / D.waterM3 : 1;
    tankWater.water.scale.y = Math.max(0.001, fill);
    tankWater.water.position.y = 1.68 * (1 - tankWater.water.scale.y);
    tankWater.water.visible = sectionActive && fill > 0;
    tankWater.update(dt, speedOverGround, curvature);
    const station = (distance) => art.trackPoint(B.tenderFrontX - distance);
    const p = art.tenderCenter ?? station(fixedCenter),
      yaw = p.yaw;
    body.rotation.y = yaw;
    body.position.set(p.x + fixedCenter * Math.cos(yaw), 0, p.z - fixedCenter * Math.sin(yaw));
    body.updateMatrix();
    if (sectionActive) cutPlane.copy(localPlane).applyMatrix4(body.matrix);
    inverse.copy(body.matrix).invert();
    function local(point) {
      return v.set(point.x, 0, point.z).applyMatrix4(inverse);
    }
    const truckPoint = station(D.truckCenter);
    truck.group.position.copy(local(truckPoint));
    truck.group.rotation.y = truckPoint.yaw - yaw;
    fixedSets.forEach((ws, i) => {
      ws.position.z = local(station(D.fixedAxles[i])).z;
    });
    for (const ws of wheelsets) ws.rotation.z -= (dt * speed) / D.wheelRadius;
    if (speed !== 0) auger.rotation.x += dt * stokerSpeed * 2.6;
    conveyCoal(auger.rotation.x, sectionActive && inspectFeed && coalFraction>0);
    sync();
    gear.update();
  }
  setMode(false, false);
  return { root, body, shell, coal, truck, wheelsets, auger, face, gear, update, setMode,
    setHatch(amount) { lid.rotation.z = -1.88 * amount; } };
}
