// Mechanical dimensions in the HSS frame. +Z faces the gearbox.
import * as T from 'three';
import { sleeve } from './wt-gears.js?v=0.2.0';

const FACE = .069, PAD_DEPTH = .038, GAP = .026;
function add(parent, name, geo, material, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geo, material);
  mesh.name = name; mesh.position.set(x, y, z); parent.add(mesh);
  return mesh;
}
function box(parent, name, mat, x, y, z, w, h, d) {
  return add(parent, name, new T.BoxGeometry(w, h, d), mat, x, y, z);
}
function cylinder(parent, name, mat, x, y, z, r, length, sides = 16) {
  const g = new T.CylinderGeometry(r, r, length, sides);
  g.rotateX(Math.PI / 2);
  return add(parent, name, g, mat, x, y, z);
}
function arrayAround(parent, name, geometry, mat, r, count, z = 0) {
  const batch = new T.InstancedMesh(geometry, mat, count), obj = new T.Object3D();
  batch.name = name;
  for (let i = 0; i < count; i++) {
    const a = i * 2 * Math.PI / count;
    obj.position.set(r * Math.cos(a), r * Math.sin(a), z);
    obj.rotation.z = a; obj.updateMatrix(); batch.setMatrixAt(i, obj.matrix);
  }
  parent.add(batch);
}
function hose(parent, name, points, mat, radius = .019) {
  const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)));
  return add(parent, name, new T.TubeGeometry(curve, 32, radius, 8, false), mat);
}

export function createCoupling(group, mats) {
  const coupling = add(group, 'Kupplung', sleeve(.166, .1105, .25), mats.steelDark, 0, 0, -.07);
  for (const z of [-.087, .087]) add(coupling, 'Kupplungsflansch', sleeve(.249, .166, .048), mats.gearGold, 0, 0, z);
  const rubber = new T.MeshStandardMaterial({ color: 0x293039, roughness: .87 });
  const bush = new T.CylinderGeometry(.043, .043, .126, 16).rotateX(Math.PI / 2);
  arrayAround(coupling, 'Elastomerbuchsen', bush, rubber, .208, 8);
  const bolt = new T.CylinderGeometry(.029, .029, .019, 6).rotateX(Math.PI / 2);
  for (const z of [-.1205, .1205]) arrayAround(coupling, 'Kupplungsbolzen', bolt, mats.steelBright, .208, 8, z);
  return coupling;
}

export function createBrake(group, mats) {
  const disc = add(group, 'Bremsscheibe', sleeve(.173, .1105, .17), mats.steelDark);
  add(disc, 'Spannsatz', sleeve(.237, .173, .070), mats.gearSteel);
  // The hat joins the hub to the front ring. The radial vanes carry the back ring.
  add(disc, 'Scheibentopf', sleeve(.231, .173, .034), mats.gearSteel, 0, 0, FACE - .017);
  const track = sleeve(.46, .231, .034);
  for (const sign of [-1, 1]) add(disc, 'Reibring', track, mats.steelBright, 0, 0, sign * (FACE - .017));
  // The vanes bridge only the gap between the inner faces; the outer mouths stay open.
  arrayAround(disc, 'Lüftungsstege', new T.BoxGeometry(.206, .020, 2 * (FACE - .034)), mats.gearSteel, .340, 32);
  arrayAround(disc, 'Spannschrauben', new T.CylinderGeometry(.017, .017, .011, 6).rotateX(Math.PI / 2), mats.steelBright, .201, 8, FACE + .0055);
  const lining = new T.MeshStandardMaterial({ color: 0x393333, roughness: .96 });
  const rubber = new T.MeshStandardMaterial({ color: 0x2a3239, roughness: .78 });
  const sliders = [];
  for (const side of [-1, 1]) {
    const saddle = new T.Group();
    saddle.name = 'Hydraulik-Bremssattel';
    saddle.rotation.z = side === 1 ? .50 : Math.PI - .50;
    group.add(saddle);
    // One piston acts on the inboard pad. The reaction slides the bridge
    // on its guide pins and carries the opposing pad toward the other face.
    const body = new T.Group();
    body.name = 'Schwimmsattel';
    saddle.add(body);
    box(body, 'Sattelbrücke', mats.brakeRed, .522, 0, 0, .098, .178, .304);
    for (const sign of [-1, 1]) {
      box(body, 'Sattelwange', mats.brakeRed, .437, 0, sign * .165, .224, .178, .048);
      cylinder(body, 'Führungshülse', mats.steelBright, .519, .063, sign * .198, .025, .018);
    }
    cylinder(saddle, 'Führungsbolzen', mats.gearSteel, .519, .063, -.012, .014, .465);
    const pistonPad = box(saddle, 'Bremsbelag', lining, .391, 0, 0, .104, .148, PAD_DEPTH);
    cylinder(pistonPad, 'Nachstellkolben', mats.steelBright, 0, 0, -(PAD_DEPTH / 2 + .036), .046, .072);
    const outerPad = FACE + PAD_DEPTH / 2 + GAP;
    box(body, 'Bremsbelag', lining, .391, 0, outerPad, .104, .148, PAD_DEPTH);
    box(body, 'Belagrücken', mats.gearSteel, .391, 0, .137, .104, .148, .008);
    cylinder(body, 'Federspeicherzylinder', mats.brakeRed, .399, 0, -.229, .086, .080);
    cylinder(body, 'Entlüftungsschraube', mats.gearGold, .435, .037, -.280, .018, .022, 6);
    const inlet = cylinder(saddle, 'Flexanschluss', rubber, .399, 0, 0, .016, 1);
    sliders.push({body, pistonPad, inlet});
    // Bolted to the stationary carrier beside its central aperture.
    const x = side * .58;
    box(group, 'Konsolenfuß', mats.steelDark, x, -.970, .020, .130, .060, .177);
    box(group, 'Bremsträger', mats.gearSteel, x, -.362, .020, .072, 1.156, .100);
    box(group, 'Sattelaufnahme', mats.gearSteel, side * .543, .204, .020, .147, .086, .104);
  }
  // Service side of the bedplate, in the free bay between gearbox and yaw drive.
  const unit = new T.Group(); unit.name = 'Hydraulikaggregat'; unit.position.set(.82, -1, .343); group.add(unit);
  box(unit, 'Hydrauliktank', mats.gearSteel, 0, .104, 0, .37, .208, .30);
  box(unit, 'Ventilblock', mats.steelBright, .080, .252, .012, .158, .088, .122);
  cylinder(unit, 'Pumpenmotor', mats.gearSteel, -.071, .267, .007, .059, .183);
  cylinder(unit, 'Hydraulikpumpe', mats.steelBright, -.071, .267, .131, .045, .064);
  add(unit, 'Druckspeicher', new T.CapsuleGeometry(.050, .12, 4, 12), mats.steelDark, .132, .318, .134);
  const dial = cylinder(unit, 'Druckmanometer', mats.steelBright, .091, .324, .025, .051, .027);
  dial.rotation.y = Math.PI * .45;
  cylinder(dial, 'Zifferblatt', lining, 0, 0, .015, .044, .004);
  const needle = new T.Group(); dial.add(needle); needle.position.z = .019;
  box(needle, 'Druckzeiger', mats.gearGold, 0, .017, 0, .007, .034, .003);
  for (const side of [-1, 1]) {
    const port = cylinder(group, 'Ventilanschluss', mats.gearGold, .90 + side * .038, -.692, .368, .024, .024, 6);
    port.rotation.x = Math.PI / 2;
    // Both lines leave the valve block on the generator side of the disc.
    const x = side * .399 * Math.cos(.50), y = .399 * Math.sin(.50);
    hose(group, 'Hydraulikleitung', [
      [.90 + side * .038, -.68, .368], [.90 + side * .038, -.60, .31],
      [.74 + side * .034, -.61, .20], [.666 + side * .025, -.69, .035],
      [.665 + side * .025, -.73, -.13],
      [.61 + side * .038, -.77, -.24], [side * .27, -.77, -.42], [side * .37, -.36, -.46],
      [side * .37, .09, -.44], [x, y, -.430], [x, y, -.382]
    ], rubber, .014);
    cylinder(group, 'Schlauchverschraubung', mats.gearGold, x, y, -.370, .026, .024, 6);
  }
  let current, saved = 1;
  function applyPressure(pressure) {
    if (current === pressure) return;
    current = pressure;
    const travel = (pressure - 1) * GAP;
    for (let i = 0; i < sliders.length; i++) {
      const {body, pistonPad, inlet} = sliders[i];
      body.position.z = travel;
      pistonPad.position.z = -(FACE + PAD_DEPTH / 2 + pressure * GAP);
      // From the fixed hose union to the inlet on the floating cylinder.
      inlet.scale.z = .089 + travel;
      inlet.position.z = -.358 + inlet.scale.z / 2;
    }
    needle.rotation.z = 1.13 - 2.26 * pressure;
  }
  applyPressure(1);
  return { disc, applyPressure, savePressure() { saved = current; }, restorePressure() { applyPressure(saved); } };
}
