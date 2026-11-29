// Verbrennungsmotor 3D – Detail-Mechanik für Turbolader:
// VTG (11 verstellbare Leitschaufeln + Verstellring + Aktuator) vs. Standard-Lader (Wastegate-Klappe + Druckdose)
import * as THREE from 'three';

const VTG_VANE_COUNT = 11;
const VTG_PITCH_RADIUS = 0.305;
const VTG_UNISON_RADIUS = 0.356;

/**
 * Aerodynamisches Profil einer VTG-Leitschaufel (Leicht gewölbte Tragflächenform),
 * extrudiert entlang der Turbinenachse (X). Drehpunkt liegt bei (0, 0).
 */
function createVaneGeometry(axialWidth = 0.138) {
  const shape = new THREE.Shape();
  // Profil in der lokalen YZ-Ebene (Y = radial nach außen, Z = tangential):
  // Vorne schlanke Eintrittskante, hinten spitz auslaufende Austrittskante.
  shape.moveTo(-0.011, -0.028);
  shape.quadraticCurveTo(0.015, 0.012, 0.008, 0.056);
  shape.quadraticCurveTo(0.002, 0.082, -0.004, 0.084);
  shape.quadraticCurveTo(-0.013, 0.058, -0.013, 0.014);
  shape.quadraticCurveTo(-0.014, -0.016, -0.011, -0.028);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth: axialWidth, bevelEnabled: false, curveSegments: 8 })
    .translate(0, 0, -axialWidth / 2)
    .rotateY(Math.PI / 2);
}

/**
 * Flacher Ring (für Trägerring & Verstellring) in der YZ-Ebene.
 */
function createFlatRingGeometry(innerR, outerR, thickness, segments = 32) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: segments })
    .translate(0, 0, -thickness / 2)
    .rotateY(Math.PI / 2);
}

/**
 * Erzeugt die komplette VTG-Leitschaufel-Mechanik an einer Abgasturbine:
 * - 11 schwenkbare Leitschaufeln im Turbineneinlass (durch Cutaway voll sichtbar)
 * - Stationärer Trägerring mit Lagerzapfen
 * - Rotierender Verstellring (Unison Ring) mit Mitnehmern
 * - Externer VTG-Aktuator (Stellmotor/Druckdose), Schubstange und Umlenkhebel
 */
export function buildVtgAssembly(center, partId, getMat) {
  const root = new THREE.Group();
  root.name = 'vtgAssembly';
  root.position.copy(center);

  const vaneMat = getMat(partId, 'chainGold');
  const steelMat = getMat(partId, 'machinedSteel');
  const darkMat = getMat(partId, 'darkMetal');
  const accentMat = getMat(partId, 'exhaustValve');

  // 1) Stationärer Trägerring hinter dem Schaufelkranz (Lagerseite)
  const carrier = new THREE.Mesh(createFlatRingGeometry(0.245, 0.340, 0.020, 32), darkMat);
  carrier.name = 'vtgCarrierRing';
  carrier.position.x = -0.125;
  root.add(carrier);

  // 2) 11 einzeln gelagerte VTG-Leitschaufeln + Lagerzapfen + Exzenter-Verstellhebel
  const vaneGeo = createVaneGeometry(0.136);
  const pinGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.185, 8);
  pinGeo.rotateZ(Math.PI / 2);
  const leverGeo = new THREE.BoxGeometry(0.016, 0.056, 0.018);
  const forkPinGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.044, 8);
  forkPinGeo.rotateZ(Math.PI / 2);

  const vaneRotors = [];
  for (let i = 0; i < VTG_VANE_COUNT; i++) {
    const a = (i / VTG_VANE_COUNT) * Math.PI * 2;
    const mount = new THREE.Group();
    mount.position.set(0, Math.cos(a) * VTG_PITCH_RADIUS, Math.sin(a) * VTG_PITCH_RADIUS);
    mount.rotation.x = a;

    const rotor = new THREE.Group();
    rotor.name = 'vtgVanePivot';

    const blade = new THREE.Mesh(vaneGeo, vaneMat);
    blade.name = 'vtgVane';
    rotor.add(blade);

    const pin = new THREE.Mesh(pinGeo, steelMat);
    pin.position.x = -0.088;
    rotor.add(pin);

    // Exzenterhebel greift in den Verstellring
    const lever = new THREE.Mesh(leverGeo, steelMat);
    lever.position.set(-0.172, 0.026, 0);
    rotor.add(lever);

    const engagementPin = new THREE.Mesh(forkPinGeo, accentMat);
    engagementPin.position.set(-0.188, 0.050, 0);
    rotor.add(engagementPin);

    mount.add(rotor);
    root.add(mount);
    vaneRotors.push(rotor);
  }

  // 3) Drehbarer Verstellring (Unison Ring) mit 11 Mitnehmern & unterem Antriebsnocken
  const unisonRing = new THREE.Group();
  unisonRing.name = 'vtgUnisonRing';
  unisonRing.position.x = -0.194;

  const ringMesh = new THREE.Mesh(createFlatRingGeometry(0.334, 0.378, 0.024, 36), steelMat);
  unisonRing.add(ringMesh);

  const notchGeo = new THREE.BoxGeometry(0.028, 0.026, 0.036);
  for (let i = 0; i < VTG_VANE_COUNT; i++) {
    const a = (i / VTG_VANE_COUNT) * Math.PI * 2;
    const notch = new THREE.Mesh(notchGeo, darkMat);
    notch.position.set(0, Math.cos(a) * VTG_UNISON_RADIUS, Math.sin(a) * VTG_UNISON_RADIUS);
    notch.rotation.x = a;
    unisonRing.add(notch);
  }

  // Prominenter Antriebsnocken am Verstellring (unten bei -Y)
  const driveLug = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.092, 0.056), accentMat);
  driveLug.name = 'vtgDriveLug';
  driveLug.position.set(-0.008, -(VTG_UNISON_RADIUS + 0.038), 0);
  unisonRing.add(driveLug);

  root.add(unisonRing);

  // 4) Externer VTG-Aktuator (E-Steller / Unterdruckdose) + Schubstange + Umlenkhebel
  const actuatorGroup = new THREE.Group();
  actuatorGroup.name = 'vtgActuator';
  actuatorGroup.position.set(-0.26, -0.54, -0.24);

  const canister = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, 0.22, 18), darkMat);
  canister.rotation.x = Math.PI / 2;
  actuatorGroup.add(canister);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.092, 0.055, 18), accentMat);
  cap.rotation.x = Math.PI / 2;
  cap.position.z = -0.125;
  actuatorGroup.add(cap);

  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.22, 0.05), darkMat);
  bracket.position.set(0.03, 0.14, 0.02);
  actuatorGroup.add(bracket);

  // Bewegliche Schubstange entlang +Z zum Antriebsnocken des Verstellrings
  const pushrod = new THREE.Group();
  pushrod.name = 'vtgPushrod';
  const rodShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.26, 10), steelMat);
  rodShaft.rotation.x = Math.PI / 2;
  rodShaft.position.z = 0.18;
  const clevis = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.044, 0.052), vaneMat);
  clevis.position.set(0.05, 0.08, 0.28);
  const linkArm = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.12, 0.022), vaneMat);
  linkArm.position.set(0.03, 0.04, 0.28);
  linkArm.rotation.z = -0.35;
  pushrod.add(rodShaft, clevis, linkArm);
  actuatorGroup.add(pushrod);

  root.add(actuatorGroup);

  // Kinematik: vaneOpen in [0..1] (0 = eng/tangential, 1 = weit/radial)
  // Winkelbereich: 0.26 rad (~15° eng) bis 1.14 rad (~65° weit)
  const CLOSED_ANGLE = 0.26;
  const OPEN_ANGLE = 1.14;
  let lastOpen = -1;

  function update(vaneOpenInput = 0.5) {
    const vaneOpen = Math.max(0, Math.min(1, Number(vaneOpenInput) || 0));
    if (Math.abs(vaneOpen - lastOpen) < 1e-5) return;
    lastOpen = vaneOpen;

    // Negativer X-Winkel schwenkt das Schaufelende nach innen Richtung Turbinenrad
    const pitch = CLOSED_ANGLE + (OPEN_ANGLE - CLOSED_ANGLE) * vaneOpen;
    for (const rotor of vaneRotors) {
      rotor.rotation.x = -pitch;
    }
    // Exzenterhebel (L = 0.050) dreht den Verstellring (R = 0.356) exakt gekoppelt
    const delta = pitch - CLOSED_ANGLE;
    const ringRot = (0.050 / VTG_UNISON_RADIUS) * delta * 1.45;
    unisonRing.rotation.x = ringRot;
    // Schubstange folgt der Tangentialbewegung des unteren Antriebsnockens entlang Z
    pushrod.position.z = -Math.sin(ringRot) * (VTG_UNISON_RADIUS + 0.038);
    pushrod.position.y = (1 - Math.cos(ringRot)) * (VTG_UNISON_RADIUS + 0.038) * 0.6;
  }

  update(0.45);
  return { group: root, kind: 'vtg', update, vaneRotors, unisonRing, pushrod };
}

/**
 * Erzeugt die klassische Wastegate-Bypass-Mechanik für den Standard-Turbolader
 * (feste Turbinengeometrie ohne Leitschaufeln + bewegliche Bypass-Klappe & Druckdose).
 */
export function buildWastegateAssembly(center, partId, getMat) {
  const root = new THREE.Group();
  root.name = 'wastegateAssembly';
  root.position.copy(center);

  const flapMat = getMat(partId, 'chainGold');
  const steelMat = getMat(partId, 'machinedSteel');
  const darkMat = getMat(partId, 'darkMetal');
  const accentMat = getMat(partId, 'exhaustValve');

  // 1) Bypass-Kanalstutzen seitlich am Turbinengehäuse
  const portBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.14, 16), darkMat);
  portBoss.rotation.x = Math.PI / 2;
  portBoss.position.set(0.02, 0.23, 0.37);
  root.add(portBoss);

  // 2) Bewegliche Wastegate-Klappe + Welle + äußerer Betätigungshebel
  const flapPivot = new THREE.Group();
  flapPivot.name = 'wastegatePivot';
  flapPivot.position.set(-0.08, 0.14, 0.41);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 10), steelMat);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.x = -0.02;
  flapPivot.add(shaft);

  const innerArm = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.11, 0.024), steelMat);
  innerArm.position.set(0.10, 0.055, 0);
  flapPivot.add(innerArm);

  const flapDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.026, 18), flapMat);
  flapDisc.name = 'wastegateFlap';
  flapDisc.rotation.x = Math.PI / 2;
  flapDisc.position.set(0.10, 0.095, 0.032);
  flapPivot.add(flapDisc);

  // Äußerer Hebel auf der Lagerseite (klar von außen sichtbar)
  const outerArm = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.15, 0.028), accentMat);
  outerArm.name = 'wastegateArm';
  outerArm.position.set(-0.14, -0.065, 0);
  flapPivot.add(outerArm);

  root.add(flapPivot);

  // 3) Pneumatische Wastegate-Druckdose (Diaphragm Canister) + Gestänge
  const actuator = new THREE.Group();
  actuator.name = 'wastegateActuator';
  actuator.position.set(-0.24, -0.42, 0.34);

  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.105, 0.15, 18), steelMat);
  actuator.add(drum);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.032, 18), darkMat);
  lid.position.y = 0.02;
  actuator.add(lid);

  const pushrod = new THREE.Group();
  pushrod.name = 'wastegateRod';
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.56, 10), steelMat);
  rod.position.set(0.02, 0.19, 0.04);
  rod.rotation.x = 0.14;
  const clevis = new THREE.Mesh(new THREE.BoxGeometry(0.040, 0.040, 0.044), flapMat);
  clevis.position.set(0.02, 0.46, 0.08);
  pushrod.add(rod, clevis);
  actuator.add(pushrod);

  root.add(actuator);

  let lastOpen = -1;
  function update(openInput = 0) {
    const open = Math.max(0, Math.min(1, Number(openInput) || 0));
    if (Math.abs(open - lastOpen) < 1e-5) return;
    lastOpen = open;
    // Klappe schwenkt bis ~52° auf, Gestänge schiebt sichtbar nach oben
    flapPivot.rotation.x = -open * 0.90;
    pushrod.position.y = open * 0.095;
  }

  update(0);
  return { group: root, kind: 'wastegate', update, flapPivot, pushrod };
}
