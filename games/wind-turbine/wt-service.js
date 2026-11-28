import { TOWER_TOP, TOWER_FLANGES, towerRadius } from './wt-tower.js?v=0.2.0';
import * as T from 'three';

function mesh(parent, name, geometry, mat, x, y, z) {
  const m = new T.Mesh(geometry, mat);
  m.name = name; m.position.set(x, y, z); parent.add(m);
  return m;
}
function box(parent, name, w, h, d, mat, x, y, z) {
  return mesh(parent, name, new T.BoxGeometry(w, h, d), mat, x, y, z);
}


export const LIFT_STOP = TOWER_FLANGES.at(-1) + .045;
const CAB_FLOOR = .085, LOWER_STOP = -4.48;
export function createAccess(group, mats, shell, covers) {
  const deck = (y, name, entrance = false, hatch = false) => {
    const r = hatch ? .666 : towerRadius(y) - .075;
    const shape = new T.Shape();
    shape.absarc(0, 0, r, 0, 2 * Math.PI, false);
    function opening(x, z, w, d) {
      const h = new T.Path();
      h.moveTo(x - w / 2, -z - d / 2); h.lineTo(x - w / 2, -z + d / 2);
      h.lineTo(x + w / 2, -z + d / 2); h.lineTo(x + w / 2, -z - d / 2); h.closePath();
      shape.holes.push(h);
    }
    if (hatch) {
      const conduit=new T.Path();
      conduit.absarc(0,0,.216,0,2*Math.PI,true);
      shape.holes.push(conduit);
    } else opening(0, .22, .63, .16);
    if (hatch) opening(-.263, .410, .365, .15);
    else if (!entrance) {
      opening(-0.265, 0.47, 0.42, 0.27);
      opening(0.23, -0.26, 0.53, 0.55);
    }
    const geometry = new T.ExtrudeGeometry(shape, { depth: 0.045, bevelEnabled: false });
    geometry.rotateX(-Math.PI / 2);
    mesh(group, name, geometry, mats.gearSteel, 0, y, 0);
  };
  deck(-4.54, 'Eingangspodest', true);
  for (const y of TOWER_FLANGES) deck(y, y === TOWER_FLANGES.at(-1) ? 'Ausstiegspodest' : 'Ruhepodest');
  const hatchY = TOWER_TOP + .72;
  deck(hatchY - .045, 'Lukenboden', false, true);
  function ladder(start, end, upper) {
    const length = end - start, middle = (end + start) / 2;
    for (const x of [-.42,-.11]) box(group, upper ? 'Ausstiegsleiter' : 'Leiterholm', .035, length, .045, mats.steelBright, x, middle, .45);
    box(group, 'Steigschutzschiene', .032, length, .035, mats.gearGold, -.265, middle, .405);
    const count = Math.floor(length / .221);
    const rungs = new T.InstancedMesh(new T.BoxGeometry(.32,.027,.046), mats.steelBright, count);
    const matrix = new T.Matrix4();
    for (let i = 0; i < count; i++) rungs.setMatrixAt(i, matrix.makeTranslation(-.265,start+(i+.5)*length/count,.45));
    rungs.name = 'Leitersprossen'; group.add(rungs);
  }
  ladder(-4.50, LIFT_STOP, false);
  ladder(LIFT_STOP, hatchY + .16, true);
  // Fixed access within the concentric service bore. The bedplate can turn around it.
  for (const x of [-.445,-.08]) box(group,'Lukenrahmen',.018,.035,.15,mats.gearGold,x,hatchY,.41);
  for (const z of [.335,.485]) box(group,'Lukenrahmen',.38,.035,.018,mats.gearGold,-.265,hatchY,z);
  const flap = box(group,'Geöffnete Bodenluke',.39,.22,.022,mats.gearSteel,-.265,hatchY+.12,.333);
  flap.rotation.x = -.06;
  const support = LIFT_STOP + .86;
  box(group,'Seilaufhängung',.52,.055,.12,mats.steelDark,.23,support,-.26);
  for (const x of [.008,.452]) {
    mesh(group,'Liftführungsseil',new T.CylinderGeometry(.016,.016,support-LOWER_STOP,8),mats.steelBright,x,(LOWER_STOP+support)/2,-.26);
  }
  const lift = new T.Group(); lift.name = 'Service-Lift';
  lift.position.set(0.23, -4.48, -0.26); group.add(lift);
  const safetyYellow = new T.MeshStandardMaterial({
    color: 0xffcf19, roughness: .54, metalness: .15,
    emissive: 0xffb900, emissiveIntensity: .14
  });
  for (const height of [0.05, 0.83]) box(lift, 'Kabinenrahmen', 0.42, 0.07, 0.43, safetyYellow, 0, height, 0);
  for (const x of [-0.184, 0.184]) for (const z of [-0.18, 0.18])
    box(lift, 'Kabinenstrebe', 0.052, 0.75, 0.052, safetyYellow, x, 0.44, z);
  for (const x of [-0.11, 0, 0.11]) box(lift, 'Türgitter', .017, .54, .022, mats.steelDark, x, .50, .19);
  for (const y of [.38, .55, .70]) box(lift, 'Querstrebe', .40, .025, .024, safetyYellow, 0, y, .19);
  box(lift, 'Kabinenrückwand', 0.39, 0.44, 0.027, mats.gearSteel, 0, 0.29, -0.18);
  box(lift, 'Kabinentür', 0.39, 0.19, 0.027, safetyYellow, 0, 0.19, 0.18);
  const leaf = box(group, 'Turmtür', 0.50, 0.95, 0.055, mats.steelDark.clone(), 0, -4.00, 1.534);
  shell(leaf); covers.push(leaf);
  const handle = box(group, 'Türgriff', 0.085, 0.025, 0.035, mats.gearGold, 0.16, -4.02, 1.577);
  // Hide the handle with its leaf while preserving its own material.
  for (const x of [-0.285, 0.285]) box(group, 'Türzarge', 0.065, 1.07, 0.12, mats.steelBright, x, -4.0, 1.503);
  box(group, 'Türsturz', 0.635, 0.065, 0.12, mats.steelBright, 0, -3.49, 1.503);
  let travel = Math.PI / 2, inTour = false;
  return {
    setTour(active) {
      if (active) travel = Math.PI;
      inTour = active;
    },
    update(dt, open, cut) {
      handle.visible = cut < 0.92;
      if (open && !inTour) travel += dt * .17;
      lift.position.y = LOWER_STOP + (1 - Math.cos(travel)) * (LIFT_STOP - CAB_FLOOR - LOWER_STOP) / 2;
    }
  };
}

export function createWindInstruments(group, mats) {
  const cyl = (parent, name, r, h, mat, x, y, z) => mesh(parent, name, new T.CylinderGeometry(r, r, h, 16), mat, x, y, z);
  cyl(group, 'Mastfuß', 0.11, 0.07, mats.steelDark, 0, 0.035, 0);
  cyl(group, 'Messmast', 0.036, 0.66, mats.steelBright, 0, 0.37, 0);
  box(group, 'Querträger', 0.90, 0.040, 0.055, mats.steelBright, 0, 0.70, 0);
  for (const x of [-0.43, 0.43]) cyl(group, 'Sensorlager', 0.026, 0.13, mats.steelBright, x, 0.78, 0);
  const star = new T.Group(); star.name = 'Schalenstern'; star.position.set(0.43, 0.855, 0); group.add(star);
  cyl(star, 'Sensornabe', 0.045, 0.09, mats.steelDark, 0, 0, 0);
  const cupGeometry = new T.SphereGeometry(0.079, 16, 8, 0, 2 * Math.PI, 0, Math.PI / 2);
  cupGeometry.rotateX(Math.PI / 2);
  const cupMat = mats.steelBright.clone(); cupMat.side = T.DoubleSide; cupMat.color.setHex(0x516373);
  for (let i = 0; i < 3; i++) {
    const arm = new T.Group(); arm.rotation.y = i * 2 * Math.PI / 3; star.add(arm);
    box(arm, 'Schalenarm', 0.234, 0.018, 0.018, mats.steelBright, 0.12, 0, 0);
    mesh(arm, 'Halbkugelschale', cupGeometry, cupMat, 0.236, 0, 0);
  }
  const vane = new T.Group(); vane.name = 'Windfahne'; vane.position.set(-0.43, 0.86, 0); group.add(vane);
  box(vane, 'Fahnenachse', 0.025, 0.025, 0.56, mats.steelBright, 0, 0, 0);
  const point = mesh(vane, 'Pfeilspitze', new T.ConeGeometry(0.058, 0.135, 8), mats.gearGold, 0, 0, 0.263);
  point.rotation.x = Math.PI / 2;
  const fin = new T.Shape();
  fin.moveTo(-0.08, 0); fin.lineTo(-0.31, 0.12); fin.lineTo(-0.31, -0.06); fin.closePath();
  const finGeo = new T.ExtrudeGeometry(fin, { depth: 0.018, bevelEnabled: false });
  finGeo.rotateY(-Math.PI / 2);
  mesh(vane, 'Leitblech', finGeo, mats.gearGold, 0, 0, 0);
  return (dt, wind, time, skew = 0) => {
    star.rotation.y -= dt * wind * 0.65;
    vane.rotation.y = skew + Math.sin(time * 0.72) * 0.065 * Math.min(1, wind / 4);
  };
}

// Reveal the passage through the yaw bearing in the maintenance lesson.
// Changing only these four materials keeps the gears intact for the yaw lesson.
export function accessInspection(root, access) {
  const fixtures = ['Maschinenträger','Azimutkranz','Azimutlager','Turmkopfflansch'].map(name => {
    const mesh = root.getObjectByName(name);
    const original = mesh.material, ghost = original.clone();
    ghost.transparent = true; ghost.opacity = .14; ghost.depthWrite = false;
    return { mesh, original, ghost, shadow: mesh.castShadow };
  });
  return active => {
    access.setTour(active);
    for (const part of fixtures) {
      part.mesh.material = active ? part.ghost : part.original;
      part.mesh.castShadow = !active && part.shadow;
    }
  };
}
