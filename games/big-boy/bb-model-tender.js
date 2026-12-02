import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, instanceMoving, lathe, mesh, pipe, plate, sides, weld } from './bb-geometry.js';
import { buildBogieTruck, suspension, truckWheelset } from './bb-model-wheels.js';
import { coupler } from './bb-model-front.js';

const { boiler: B, tender: D } = BIG_BOY_SPECS.layout;
const fixedCenter = D.fixedAxles[2], rear = -D.length;
function fuel(g, m) {
  // Deterministic broken coal facets over two overlapping delivery heaps.
  let seed = 4014;
  function noise() { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; }
  const geo = new T.PlaneGeometry(6.78, 2.67, 55, 23).rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const crest = Math.max(.78 * Math.exp(-((x + .85) ** 2 / 3.5 + (z - .09) ** 2 / 1.26)), .63 * Math.exp(-((x - 1.6) ** 2 / 1.9 + (z + .16) ** 2 / 1.10)));
    const rim = Math.min(1, (3.39 - Math.abs(x)) * 4, (1.335 - Math.abs(z)) * 4);
    pos.setXYZ(i, x + .065 * (noise() - .5), 3.75 + Math.max(0, rim) * (crest + .130 * noise()), z + .055 * (noise() - .5));
  }
  geo.computeVertexNormals();
  mesh(g, m.coal, geo, -4.40, 0, 0);
  const stones = new T.InstancedMesh(new T.IcosahedronGeometry(1), m.coal, 700);
  const dummy = new T.Object3D();
  for (let i = 0; i < stones.count; i++) {
    const v = Math.floor(noise() * pos.count);
    dummy.position.set(pos.getX(v) - 4.4, pos.getY(v), pos.getZ(v));
    dummy.rotation.set(noise() * 5, noise() * 5, noise() * 5);
    dummy.scale.set(.04 + noise() * .07, .033 + noise() * .053, .03 + noise() * .066);
    dummy.updateMatrix(); stones.setMatrixAt(i, dummy.matrix);
    stones.setColorAt(i, new T.Color().setScalar(.46 + noise() * .85));
  }
  g.add(stones);
}
function screw(m) {
  const g = new T.Group(), length = 5.75, radius = .158;
  bar(g, m.rodFluteDark, [-length, 0, 0], [0, 0, 0], .052);
  const xyz = [], idx = [], uv = [];
  for (let i = 0; i <= 320; i++) {
    const t = i / 320, a = t * Math.PI * 2 * 14;
    for (const r of [.050, radius]) {
      xyz.push(-length * t, Math.sin(a) * r, Math.cos(a) * r);
      uv.push(t, r);
    }
    if (i) { const n = i * 2; idx.push(n - 2, n - 1, n, n - 1, n + 1, n); }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  mesh(g, m.smokeboxGraphite, geo);
  return weld(g);
}
export function buildTender(m) {
  const root = new T.Group(), body = new T.Group(), shell = new T.Group(), coal = new T.Group(), fixed = new T.Group();
  root.userData.partId = body.userData.partId = 'firebox_stoker';
  root.add(body);
  const h = D.sideTop, w = D.width / 2;
  // Tank bottom narrows between the side sills. Ahead of the rear water
  // deck the riveted side sheets rise around the open coal bunker.
  const tank = plate(shell, m.boilerBlack, [[-w, 2.01], [-w, 3.69], [-w + .12, 3.79], [w - .12, 3.79], [w, 3.69], [w, 2.01], [w - .16, 1.78], [w - .40, 1.68], [-w + .40, 1.68], [-w + .16, 1.78]], 13.63, -7.43);
  tank.rotation.y = Math.PI / 2;
  // Sloping front and rear bunker sheets close the hopper around the load.
  for (const [x, tilt] of [[-.99, .37], [-7.76, -.60]]) {
    const sheet = box(shell, m.boilerBlack, x, 3.98, 0, .10, .65, 2.99);
    sheet.rotation.z = tilt;
  }
  const sideShape = [[-.73, 3.67], [-.73, 3.90], [-1.28, h], [-7.62, h], [-8.26, 3.77], [-8.28, 3.67]];
  const labelGeo = new T.PlaneGeometry(5.54, .68);
  for (const s of sides) {
    plate(shell, m.boilerBlack, sideShape, .088, 0, 0, s * (w - .045));
    pipe(shell, m.castSteel, sideShape.slice(1, 5).map(([x, y]) => [x, y, s * (w - .043)]), .034);
    const label = mesh(shell, m.lettering, labelGeo, -7.65, 2.82, s * (w + .034));
    if (s < 0) label.rotation.y = Math.PI;
    box(fixed, m.castSteelDark, -7.30, 1.42, s * .99, 14.06, .40, .21);
    box(fixed, m.castSteel, -7.30, 1.60, s * 1.12, 14.02, .08, .28);
    for (let x = -1.60; x > -14.1; x -= 1.62) {
      box(shell, m.castSteel, x, 2.77, s * (w + .003), .028, 1.52, .018);
      for (let y = 2.06; y < 3.61; y += .155) bar(shell, m.castSteel, [x + .041, y, s * w], [x + .041, y, s * (w + .017)], .013, 8);
    }
    for (const x of [-1.40, -13.76]) {
      const z = s * (w + .11);
      for (const dx of [-.18, .18]) pipe(fixed, m.castSteel, [[x + dx, 1.33, s * 1.05], [x + dx, .61, z], [x + dx, 3.87, z], [x + dx, 3.87, s * (w - .08)], [x + dx, 3.73, s * (w - .08)]], .023);
      for (let i = 0; i < 10; i++) bar(fixed, m.castSteel, [x - .18, .70 + i * .303, z], [x + .18, .70 + i * .303, z], .024);
    }
    for (const x of D.fixedAxles) {
      suspension(fixed, m, -x, D.wheelRadius, s * .945);
      box(fixed, m.castSteel, -x, .80, s * .945, .145, .49, .136);
      bar(fixed, m.castSteel, [-x, .46, s * .99], [-x, .46, s * 1.094], .117, 20);
    }
    plate(fixed, m.castSteel, [[-13.55, .91], [-13.13, .83], [-12.4, .89], [-7.03, .89], [-6.42, .80], [-6.27, 1.29], [-13.44, 1.29]], .13, 0, 0, s * .939);
    box(fixed, m.castSteel, rear + .54, 1.32, s * 1.26, .40, .32, .49);
    bar(fixed, m.castSteelDark, [rear + .60, 2.99, s * 1.31], [rear + .42, 2.99, s * 1.31], .108, 24);
    bar(fixed, m.ruby, [rear + .42, 2.99, s * 1.31], [rear + .399, 2.99, s * 1.31], .078, 24);
  }
  box(fixed, m.castSteelDark, -7.36, 1.25, 0, 14.35, .30, .71);
  for (const x of [-1.7, -3.15, -7, -9.6, -12.5, -14.22]) box(fixed, m.castSteelDark, x, 1.55, 0, .23, .27, 2.91);
  box(fixed, m.castSteel, -.38, 1.88, 0, .73, .11, 2.75);
  box(fixed, m.castSteel, rear + .29, 1.07, 0, .24, .31, 2.95);
  coupler(fixed, m, rear + .263, .92, -1);
  box(shell, m.boilerBlack, -4.39, 3.70, 0, 6.76, .12, 2.95);
  // Rear ladder, lamp housing and uncoupling lever are mounted on the end sheet.
  const end = -14.25;
  for (const z of [.34, .71])
    pipe(fixed, m.castSteel, [[end, 1.36, z], [end - .16, 1.36, z], [end - .16, 3.93, z], [end + .12, 3.93, z], [end + .12, 3.78, z]], .022);
  for (let i = 0; i < 8; i++) bar(fixed, m.castSteel, [end - .16, 1.53 + i * .293, .34], [end - .16, 1.53 + i * .293, .71], .022);
  box(shell, m.castSteel, end, 3.26, 0, .18, .27, .25);
  bar(shell, m.boilerBlack, [end + .025, 3.37, 0], [end - .19, 3.37, 0], .148, 32);
  bar(shell, m.headlightGlass, [end - .19, 3.37, 0], [end - .204, 3.37, 0], .106, 24);
  pipe(fixed, m.castSteel, [[rear + .19, 1.17, -1.23], [rear + .16, 1.28, -1.19], [rear + .16, 1.28, .72], [rear + .25, 1.17, .77]], .019);
  for (const x of [-9.34, -11.7]) {
    lathe(shell, m.castSteel, x, 3.79, 0, [[.49, -.035], [.50, .048], [.54, .064], [.54, .11], [.49, .129], [0, .13]], 40);
    pipe(shell, m.castSteel, [[x - .14, 3.91, 0], [x - .14, 4.00, 0], [x + .14, 4.00, 0], [x + .14, 3.91, 0]], .018);
  }
  for (const x of [-8.45, -13.27]) {
    for (const s of sides) bar(shell, m.castSteel, [x, 3.75, s * 1.29], [x, 4.03, s * 1.29], .023);
  }
  for (const s of sides) bar(shell, m.castSteel, [-13.29, 4.03, s * 1.29], [-8.43, 4.03, s * 1.29], .024);
  fuel(coal, m);
  const auger = screw(m);
  auger.position.set(-.04, 2.10, -.32);
  body.add(weld(shell), weld(fixed), coal, auger);
  const truck = buildBogieTruck(D.wheelRadius, [D.truckHalfBase, -D.truckHalfBase], m, 'firebox_stoker');
  body.add(truck.group);
  const fixedSets = D.fixedAxles.map(x => {
    const axle = truckWheelset(D.wheelRadius, m);
    axle.position.set(-x, D.wheelRadius, 0); body.add(axle); return axle;
  });
  const wheelsets = [...truck.wheelsets, ...fixedSets];
  const sync = instanceMoving(body, wheelsets);
  const bridge = box(root, m.castSteel, B.cabRearX, 1.99, 0, 1, .073, 1.36);
  const drawbar = box(root, m.castSteelDark, B.cabRearX, 1.23, 0, 1, .13, .21);
  const feedShaft = mesh(root, m.castSteel, new T.CylinderGeometry(.106, .106, 1, 16).rotateZ(Math.PI / 2), 0, 2.10, 0);
  const hoses = sides.map(s => pipe(root, m.castSteelDark, [[0, 0, 0], [-.26, -.20, s * .028], [-.50, -.22, s * .035], [-.78, 0, 0]], .045));
  // Keep the far half of the tender and its bunker, including the end walls,
  // when the cut reveals the auger. The clipping plane follows the body yaw.
  const cutPlane = new T.Plane(), localPlane = new T.Plane(new T.Vector3(0, 0, -1), 0);
  const clipped = new Map(), modeMaterials = [];
  for (const assembly of [shell, coal]) assembly.traverse(obj => {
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
  const trough = new T.Group();
  for (const s of sides) {
    const slope = box(trough, m.castSteelDark, -3.15, 2.60, -.32 + s * .59, 5.87, .08, 1.52);
    slope.rotation.x = -s * .69;
  }
  body.add(weld(trough));
  let sectionActive = false;
  function setMode(cut, xray) {
    sectionActive = cut;
    for (const { obj, original, section } of modeMaterials)
      obj.material = cut ? section : xray ? m.xrayShell : original;
    coal.visible = !xray || cut;
    auger.visible = trough.visible = cut || xray;
  }
  const reach = new T.Vector3(), v = new T.Vector3(), inverse = new T.Matrix4(), aft = new T.Vector3();
  function connect(part, frontX, frontZ, backX, backZ, localLength, centred) {
    aft.set(backX, 0, backZ).applyMatrix4(body.matrix);
    reach.set(frontX - aft.x, 0, frontZ - aft.z);
    part.position.x = frontX - (centred ? reach.x / 2 : 0);
    part.position.z = frontZ - (centred ? reach.z / 2 : 0);
    part.rotation.y = Math.atan2(-reach.z, reach.x);
    part.scale.x = reach.length() / localLength;
  }
  function update(dt, speed, art, stokerSpeed) {
    const station = distance => art.trackPoint(B.tenderFrontX - distance);
    const p = station(fixedCenter), yaw = p.yaw;
    body.rotation.y = yaw;
    body.position.set(p.x + fixedCenter * Math.cos(yaw), 0, p.z - fixedCenter * Math.sin(yaw));
    body.updateMatrix();
    if (sectionActive) cutPlane.copy(localPlane).applyMatrix4(body.matrix);
    inverse.copy(body.matrix).invert();
    function local(point) { return v.set(point.x, 0, point.z).applyMatrix4(inverse); }
    const truckPoint = station(D.truckCenter);
    truck.group.position.copy(local(truckPoint));
    truck.group.rotation.y = truckPoint.yaw - yaw;
    fixedSets.forEach((ws, i) => { ws.position.z = local(station(D.fixedAxles[i])).z; });
    for (const ws of wheelsets) ws.rotation.z -= dt * speed / D.wheelRadius;
    auger.rotation.x += dt * stokerSpeed * 2.6;
    sync();
    for (const o of [bridge, drawbar]) connect(o, B.cabRearX + .20, 0, -.54, 0, 1, true);
    hoses.forEach((hose, i) => {
      const z = sides[i] * .54;
      hose.position.y = 1.55;
      connect(hose, B.cabRearX + .20, z, -.54, z, .78, false);
    });
    connect(feedShaft, B.cabRearX, -.32, -.04, -.32, 1, true);
  }
  setMode(false, false);
  return { root, body, truck, wheelsets, update, setMode };
}
