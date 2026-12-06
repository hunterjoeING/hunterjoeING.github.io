import { addGridConduits } from './wt-grid-conduit.js?v=0.3.0';
import { createBrake, createCoupling } from './wt-brake.js?v=0.3.0';
import { createBrakeControl } from './wt-brake-control.js?v=0.3.0';
import { createPowerCables } from './wt-power-cables.js?v=0.3.0';
import { createNacelle } from './wt-nacelle.js?v=0.3.0';
import { createNacelleTextures, addNacelleDetails } from './wt-nacelle-details.js?v=0.3.0';
import * as THREE from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';
import { BASE_Y, terrainHeight } from './wt-terrain.js?v=0.3.0';
import { createTurbineAccident } from './wt-explosion.js?v=0.3.0';
import { TURBINE_PARTS } from './wt-data.js?v=0.3.0';
import { ROTOR, bladeRings, spinnerRadius } from './wt-rotor.js?v=0.3.0';

import { createGearbox, createBedplate, createYaw, sleeve } from './wt-gears.js?v=0.3.0';
import { TOWER_HEIGHT, TOWER_TOP, TOWER_Y, towerRadius, TOWER_FLANGES } from './wt-tower.js?v=0.3.0';
import { accessInspection, createAccess, createWindInstruments } from './wt-service.js?v=0.3.0';

/**
 * Erzeugt ein realistisch profiliertes, verwundenes Rotorblatt (NACA-ähnliches Profil)
 * entlang der +Y-Achse von y = 0 (Wurzel) bis y = length (Blattspitze).
 */
function createAirfoilBladeGeometry() {
  const { spans: spanSegs, profileSegments: profileSegs } = ROTOR;
  const positions = bladeRings(), uvs = [], indices = [];
  for (let i = 0; i <= spanSegs; i++) {
    for (let j = 0; j <= profileSegs; j++) uvs.push(j / profileSegs, i / spanSegs);
  }
  const ring = profileSegs + 1;
  for (let i = 0; i < spanSegs; i++) {
    for (let j = 0; j < profileSegs; j++) {
      const a = i * ring + j;
      const b = (i + 1) * ring + j;
      const c = (i + 1) * ring + (j + 1);
      const d = i * ring + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Erzeugt eine realistische RAL-7035-Lichtgrau-Textur für die Rotorblätter
 * mit roter Luftfahrt-Warnspitze sowie abgesetzter Vorder- und Hinterkante.
 */
function createBladeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  // Helles Lichtgrau (minimal heller als die Gondel, damit sich das Blatt klar abhebt, ohne auszubrennen)
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#dde3e9');
  grad.addColorStop(0.72, '#d9dfe6');
  grad.addColorStop(1, '#c8d0d9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  // Dezenter Aerodynamik-Schattierungsverlauf über das Profil (Saug-/Druckseite)
  const chordGrad = ctx.createLinearGradient(0, 0, 256, 0);
  chordGrad.addColorStop(0.0, 'rgba(30, 41, 59, 0.14)');
  chordGrad.addColorStop(0.12, 'rgba(255, 255, 255, 0.06)');
  chordGrad.addColorStop(0.46, 'rgba(30, 41, 59, 0.04)');
  chordGrad.addColorStop(0.50, 'rgba(20, 28, 38, 0.22)'); // Hinterkante (angle = π)
  chordGrad.addColorStop(0.54, 'rgba(30, 41, 59, 0.04)');
  chordGrad.addColorStop(0.88, 'rgba(255, 255, 255, 0.06)');
  chordGrad.addColorStop(1.0, 'rgba(30, 41, 59, 0.14)');
  ctx.fillStyle = chordGrad;
  ctx.fillRect(0, 0, 256, 512);

  // Rote Luftfahrt-Warnstreifen nahe der Spitze (v ~ 0.80 bis 1.0 -> y nahe 0 im Canvas wegen flipY)
  ctx.fillStyle = '#c81e1e';
  ctx.fillRect(0, 0, 256, 46);
  ctx.fillStyle = '#dce2e8';
  ctx.fillRect(0, 46, 256, 24);
  ctx.fillStyle = '#c81e1e';
  ctx.fillRect(0, 70, 256, 32);

  // Erosionsschutzkante an der Vorderkante (u ~ 0 & u ~ 1) und feine Hinterkanten-Linie (u ~ 0.5)
  ctx.fillStyle = 'rgba(55, 65, 81, 0.34)';
  ctx.fillRect(0, 0, 7, 512);
  ctx.fillRect(249, 0, 7, 512);
  ctx.fillStyle = 'rgba(30, 41, 59, 0.28)';
  ctx.fillRect(126, 0, 4, 512);

  // Dezente Wurzel- & Wartungsmarkierungen
  ctx.fillStyle = 'rgba(30, 41, 59, 0.22)';
  ctx.fillRect(0, 446, 256, 5);
  ctx.fillStyle = 'rgba(30, 41, 59, 0.14)';
  ctx.fillRect(0, 310, 256, 2);

  return canvasToSafeDataTexture(THREE, canvas, {
    colorSpace: THREE.SRGBColorSpace,
    anisotropy: 4
  });
}

/**
 * Erzeugt eine gebürstete Metall-Textur für Wellen & Gehäuse.
 */
function createBrushedMetalTexture(baseHex = '#94a3b8') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const alpha = (Math.random() - 0.5) * 0.08;
    ctx.fillStyle = alpha > 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${-alpha})`;
    ctx.fillRect(0, y, 256, 1);
  }
  return canvasToSafeDataTexture(THREE, canvas, {
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    colorSpace: THREE.SRGBColorSpace
  });
}

function tagPart(obj, partId) {
  obj.traverse(child => {
    if (child.isMesh) {
      child.userData.partId = partId;
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

export function createWindTurbineModel() {
  const root = new THREE.Group();
  const partGroups = new Map();
  const basePositions = new Map();
  const shellCutawayMeshes = [];
  const shellXrayRecords = [];
  const allPartMeshes = new Map();

  const bladeTex = createBladeTexture();
  const metalTex = createBrushedMetalTexture('#c6c9cb');
  const nacelleTex = createNacelleTextures();

  // Materialien (RAL 7035 Lichtgrau, PBR-Differenzierung GFK vs. lackierter Stahl)
  const mats = {
    compositeWhite: new THREE.MeshStandardMaterial({
      color: 0xd6dce2,
      roughness: 0.34,
      metalness: 0.04,
      envMapIntensity: 0.65
    }),
    compositeCutaway: new THREE.MeshStandardMaterial({
      color: 0xd6dce2,
      roughness: 0.34,
      metalness: 0.04,
      envMapIntensity: 0.65,
      transparent: true,
      opacity: 1
    }),
    nacelleShell: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: nacelleTex.map,
      bumpMap: nacelleTex.bumpMap,
      bumpScale: 0.018,
      roughness: 1.0,
      roughnessMap: nacelleTex.roughnessMap,
      metalness: 0.04,
      envMapIntensity: 0.65
    }),
    bladeMat: new THREE.MeshStandardMaterial({
      map: bladeTex,
      roughness: 0.36,
      metalness: 0.02,
      envMapIntensity: 0.60
    }),
    sealDark: new THREE.MeshStandardMaterial({
      color: 0x242b34,
      roughness: 0.58,
      metalness: 0.42,
      envMapIntensity: 0.55
    }),
    steelDark: new THREE.MeshStandardMaterial({
      color: 0x525962,
      map: metalTex,
      roughness: 0.38,
      metalness: 0.82
    }),
    steelBright: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: metalTex,
      roughness: 0.24,
      metalness: 0.88
    }),
    gearGold: new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.30,
      metalness: 0.78
    }),
    gearSteel: new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.28,
      metalness: 0.86
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xbb683e,
      roughness: 0.26,
      metalness: 0.90,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0
    }),
    generatorRotor: new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      roughness: 0.32,
      metalness: 0.72,
      emissive: new THREE.Color(0x0ea5e9),
      emissiveIntensity: 0.25
    }),
    brakeRed: new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.35,
      metalness: 0.45,
      emissive: new THREE.Color(0xef4444),
      emissiveIntensity: 0.0
    }),
    cutEdge: new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.4,
      metalness: 0.2,
      emissive: new THREE.Color(0xf97316),
      emissiveIntensity: 0.18
    }),
    towerMat: new THREE.MeshStandardMaterial({
      color: 0xc6ced6,
      roughness: 0.60,
      metalness: 0.20,
      envMapIntensity: 0.52
    }),
    towerCutaway: new THREE.MeshStandardMaterial({
      color: 0xc6ced6,
      roughness: 0.60,
      metalness: 0.20,
      envMapIntensity: 0.52,
      transparent: true,
      opacity: 1
    }),
    towerFlangeMat: new THREE.MeshStandardMaterial({
      color: 0x8d97a4,
      roughness: 0.50,
      metalness: 0.52,
      envMapIntensity: 0.58
    }),

    substation: new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.48,
      metalness: 0.55
    }),
    beaconRed: new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: new THREE.Color(0xff2222),
      emissiveIntensity: 1.5,
      roughness: 0.2
    }),
    xrayShell: new THREE.MeshMatcapMaterial({
      name: 'xraySmoke', color: 0x555555, transparent: true, opacity: 0.13,
      depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, fog: false
    })
  };
  const xrayFocus = mats.xrayShell.clone();
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0x727272, transparent: true, opacity: 0, depthWrite: false, fog: false
  });

  function registerPartGroup(id, group) {
    partGroups.set(id, group);
    root.add(group);
    return group;
  }

  function registerXrayShell(mesh) {
    const line = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 26), edgeMat);
    line.visible = false;
    mesh.add(line);
    shellXrayRecords.push({ mesh, line });
  }

  // =========================================================================
  // 1. ROTORNABE & BLÄTTER (z = +3.9, rotieren um Z-Achse)
  // =========================================================================
  const hubGroup = registerPartGroup('hub', new THREE.Group());
  hubGroup.position.set(0, ROTOR.y, ROTOR.z);

  const rotorSpinGroup = new THREE.Group();
  hubGroup.add(rotorSpinGroup);

  // Innerer Sphäroguss-Nabenkern
  const hubCore = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 1.15, 24), mats.steelDark);
  hubCore.rotation.x = Math.PI / 2;
  rotorSpinGroup.add(hubCore);

  // 3 interne Pitch-Antriebsmotoren + Lagerflansche
  const pitchMotors = [];
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3;
    const holder = new THREE.Group();
    holder.rotation.z = angle;

    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.26, 20), mats.gearGold);
    ring.position.set(0, 0.72, 0);
    holder.add(ring);

    // Dunkler Blattwurzel-Dichtungsring (Pitch-Lager-Austritt am Spinner)
    const pitchSeal = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.048, 10, 24), mats.sealDark.clone());
    pitchSeal.name = 'Blattwurzel-Dichtring';
    pitchSeal.rotation.x = Math.PI / 2;
    pitchSeal.position.set(0, 0.855, 0);
    holder.add(pitchSeal);
    registerXrayShell(pitchSeal);

    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.45, 16), mats.generatorRotor);
    motor.position.set(0.24, 0.45, 0.12);
    holder.add(motor);
    pitchMotors.push(motor);

    rotorSpinGroup.add(holder);
  }

  // Aerodynamischer Spinner (2 Halbschalen für Cutaway!)
  const spinnerPoints = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const y = -0.65 + t * 2.25;
    const r = spinnerRadius(y);
    spinnerPoints.push(new THREE.Vector2(r, y));
  }
  const spinnerBackGeo = new THREE.LatheGeometry(spinnerPoints, 28, Math.PI * 0.5, Math.PI);
  const spinnerBack = new THREE.Mesh(spinnerBackGeo, mats.compositeWhite.clone());
  spinnerBack.rotation.x = Math.PI / 2;
  rotorSpinGroup.add(spinnerBack);
  registerXrayShell(spinnerBack);

  const spinnerFrontGeo = new THREE.LatheGeometry(spinnerPoints, 28, -Math.PI * 0.5, Math.PI);
  const spinnerFront = new THREE.Mesh(spinnerFrontGeo, mats.compositeCutaway.clone());
  spinnerFront.rotation.x = Math.PI / 2;
  rotorSpinGroup.add(spinnerFront);
  shellCutawayMeshes.push(spinnerFront);
  registerXrayShell(spinnerFront);

  // Dunkler Spinner-Abschlussring am Übergang zur Gondel (Ringspalt-Gegenkante)
  for (const [isFront, startAng] of [[false, Math.PI * 0.5], [true, -Math.PI * 0.5]]) {
    const rimGeo = new THREE.CylinderGeometry(1.148, 1.158, 0.055, 28, 1, true, startAng, Math.PI);
    const rim = new THREE.Mesh(rimGeo, mats.sealDark.clone());
    rim.material.side = THREE.DoubleSide;
    rim.name = isFront ? 'Spinner-Abschlussring vorn' : 'Spinner-Abschlussring hinten';
    rim.rotation.x = Math.PI / 2;
    rim.position.z = -0.642;
    rotorSpinGroup.add(rim);
    registerXrayShell(rim);
    if (isFront) shellCutawayMeshes.push(rim);
  }

  // 2. ROTORBLÄTTER (eigene Explosionsgruppe, folgt Rotation der Nabe!)
  const bladesGroup = registerPartGroup('blades', new THREE.Group());
  bladesGroup.position.set(0, ROTOR.y, ROTOR.z);
  const bladesSpinGroup = new THREE.Group();
  bladesGroup.add(bladesSpinGroup);

  const bladeGeo = createAirfoilBladeGeometry();
  const bladePitchPivots = [];
  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI * 2) / 3;

    const pitchPivot = new THREE.Group();
    pitchPivot.position.set(0, ROTOR.root, 0);

    const bladeMesh = new THREE.Mesh(bladeGeo, mats.bladeMat);
    pitchPivot.add(bladeMesh);

    const rootCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.24, 18), mats.sealDark);
    rootCollar.name = 'Blattwurzel-Flansch';
    rootCollar.position.y = 0.04;
    pitchPivot.add(rootCollar);

    arm.add(pitchPivot);
    bladesSpinGroup.add(arm);
    bladePitchPivots.push(pitchPivot);
  }

  // =========================================================================
  // 3. HAUPTWELLE & HAUPTLAGER
  // =========================================================================
  const mainShaftGroup = registerPartGroup('mainShaft', new THREE.Group());
  mainShaftGroup.position.set(0, 0.25, 2.2);

  const mainShaftSpin = new THREE.Group();
  const shaftCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 2.3, 24), mats.steelBright);
  shaftCyl.name = 'Hauptwelle';
  shaftCyl.rotation.x = Math.PI / 2;
  mainShaftSpin.add(shaftCyl);

  const flangeFront = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.18, 24), mats.steelDark);
  flangeFront.rotation.x = Math.PI / 2;
  flangeFront.position.z = 0.95;
  mainShaftSpin.add(flangeFront);
  mainShaftGroup.add(mainShaftSpin);

  // Hauptlagerbock (stationär)
  const bearingHousing = new THREE.Mesh(sleeve(0.56, 0.308, 0.55), mats.steelDark);
  bearingHousing.position.z = 0.35;
  mainShaftGroup.add(bearingHousing);

  const bearingFoot = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.44, 0.62), mats.steelDark);
  bearingFoot.position.set(0, -0.78, 0.35);
  mainShaftGroup.add(bearingFoot);

  // =========================================================================
  // 4. PLANETENSTUFE UND ZWEI STIRNRADSTUFEN
  // =========================================================================
  const gearboxGroup = registerPartGroup('gearbox', new THREE.Group());
  gearboxGroup.position.set(0, 0.25, 0.45);

  const updateGears = createGearbox(gearboxGroup, mats, registerXrayShell, shellCutawayMeshes);

  // =========================================================================
  // 5. SCHEIBENBREMSE (Geometrie vorgekippt -> rotation.z dreht exakt um Z-Achse!)
  // =========================================================================
  const brakeGroup = registerPartGroup('brake', new THREE.Group());
  brakeGroup.position.set(0, 0.25, -0.78);

  const brake = createBrake(brakeGroup,mats);
  const drive = createBrakeControl();

  // =========================================================================
  // 6. SCHNELLE GENERATORWELLE (Geometrie vorgekippt -> rotation.z dreht exakt um Z-Achse!)
  // =========================================================================
  const highSpeedGroup = registerPartGroup('highSpeedShaft', new THREE.Group());
  highSpeedGroup.position.set(0, 0.25, -1.18);

  const hsShaftGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.335, 24);
  hsShaftGeo.rotateX(Math.PI / 2);
  const hsShaft = new THREE.Mesh(hsShaftGeo, mats.steelBright);
  hsShaft.name = 'Schnelle Welle';
  hsShaft.position.z = 0.2075;
  highSpeedGroup.add(hsShaft);

  const hsCoupling = createCoupling(highSpeedGroup,mats);

  // =========================================================================
  // 7. GENERATOR (Stator-Kupferwicklungen + rotierender Läufer)
  // =========================================================================
  const generatorGroup = registerPartGroup('generator', new THREE.Group());
  generatorGroup.position.set(0, 0.25, -2.42);

  // Generator-Hintergehäuse (links -x immer sichtbar)
  const genShellBack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.86, 1.85, 28, 1, true, Math.PI, Math.PI),
    mats.steelDark.clone()
  );
  genShellBack.rotation.x = Math.PI / 2;
  generatorGroup.add(genShellBack);
  registerXrayShell(genShellBack);

  // Generator-Cutaway-Halbschale (rechts +x öffnet im Cutaway!)
  const genShellFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.86, 1.85, 28, 1, true, 0, Math.PI),
    mats.steelDark.clone()
  );
  genShellFront.rotation.x = Math.PI / 2;
  generatorGroup.add(genShellFront);
  shellCutawayMeshes.push(genShellFront);
  registerXrayShell(genShellFront);

  // 12 radiale Kupfer-Statorspulen
  const statorCoils = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const coil = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.24, 1.48), mats.copper);
    coil.position.set(Math.cos(a) * 0.64, Math.sin(a) * 0.64, 0);
    coil.rotation.z = a;
    statorCoils.add(coil);
  }
  generatorGroup.add(statorCoils);

  // Rotierender elektromagnetischer Generator-Läufer
  const genRotorGroup = new THREE.Group();
  genRotorGroup.name = 'Generatorläufer';
  const genRotorCore = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.56, 20), mats.generatorRotor);
  genRotorCore.rotation.x = Math.PI / 2;
  genRotorGroup.add(genRotorCore);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 1.5), mats.steelBright);
    pole.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0);
    pole.rotation.z = a;
    genRotorGroup.add(pole);
  }
  generatorGroup.add(genRotorGroup);

  // =========================================================================
  // 8. GONDELGEHÄUSE (Maschinenhaus mit Cutaway-Seitenwand & Bodenplatte)
  // =========================================================================
  const nacelleGroup = registerPartGroup('nacelle', new THREE.Group());
  nacelleGroup.position.set(0, 0.25, -0.3);

  // Maschinenträger / Grundrahmen (bleibt sichtbar als stabile Plattform)
  const bedplate = createBedplate(mats.steelDark);
  bedplate.name = 'Maschinenträger';
  bedplate.position.set(0, -1.16, -0.2);
  nacelleGroup.add(bedplate);

  const [cutTrimTop, cutTrimBottom] = createNacelle(nacelleGroup, mats, registerXrayShell, shellCutawayMeshes);

  // Kühler-Lamellen auf dem Heck + Warnfeuer
  const cooler = new THREE.Mesh(new THREE.BoxGeometry(.95, 0.16, 0.85), mats.steelDark);
  cooler.position.set(0, 1.16, -2.29);
  cooler.name = 'Dachkühler';
  const fins = new THREE.InstancedMesh(new THREE.BoxGeometry(.91, .14, .036), mats.gearSteel, 11);
  const finMatrix = new THREE.Matrix4();
  for (let i = 0; i < fins.count; i++) fins.setMatrixAt(i, finMatrix.makeTranslation(0, .12, (i - 5) * .084));
  cooler.add(fins); nacelleGroup.add(cooler);

  const beaconPole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.55, 10), mats.steelBright);
  beaconPole.position.set(-0.54, 1.19, -2.7);
  nacelleGroup.add(beaconPole);
  const beaconLightMesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), mats.beaconRed);
  beaconLightMesh.position.set(-0.54, 1.49, -2.7);
  nacelleGroup.add(beaconLightMesh);

  addNacelleDetails(nacelleGroup, cooler, mats, registerXrayShell, shellCutawayMeshes);

  // =========================================================================
  // 9. ANEMOMETER & WINDFAHNE
  // =========================================================================
  const anemoGroup = registerPartGroup('anemometer', new THREE.Group());
  anemoGroup.position.set(0.10, 1.32, -3.17);
  const updateInstruments = createWindInstruments(anemoGroup, mats);

  // =========================================================================
  // 10. AZIMUTANTRIEB (YAW RING + 4 MOTOREN)
  // =========================================================================
  const yawGroup = registerPartGroup('yawDrive', new THREE.Group());
  yawGroup.position.set(0, -1.32, 0);

  const updateYaw = createYaw(yawGroup, mats);

  // =========================================================================
  // 11. STAHLROHRTURM & 3-PHASEN-LEITUNGEN
  // =========================================================================
  const towerGroup = registerPartGroup('tower', new THREE.Group());
  towerGroup.position.set(0, TOWER_Y, 0);

  // Rückhälfte des Turms (bleibt sichtbar)
  const towerBack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.55, TOWER_HEIGHT, 32, 1, true, Math.PI * 0.65, Math.PI * 1.15),
    mats.towerMat.clone()
  );
  towerBack.position.y = TOWER_TOP - TOWER_HEIGHT / 2;
  towerGroup.add(towerBack);
  registerXrayShell(towerBack);

  // Vorderes Turm-Segment (öffnet sich im Cutaway um Stromkabel zu zeigen!)
  const towerFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.55, TOWER_HEIGHT, 32, 1, true, -Math.PI * 0.2, Math.PI * 0.85),
    mats.towerCutaway.clone()
  );
  towerFront.position.y = TOWER_TOP - TOWER_HEIGHT / 2;
  towerGroup.add(towerFront);
  shellCutawayMeshes.push(towerFront);
  registerXrayShell(towerFront);

  // Dunkler Azimut-Lagerring / Kragen am Übergang Turmkopf ↔ Gondelunterseite
  for (const [isFront, startAng, sweep] of [[false, Math.PI * 0.65, Math.PI * 1.15], [true, -Math.PI * 0.2, Math.PI * 0.85]]) {
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.035, 1.015, 0.34, 32, 1, true, startAng, sweep),
      mats.sealDark.clone()
    );
    collar.material.side = THREE.DoubleSide;
    collar.name = isFront ? 'Azimut-Lagerring vorn' : 'Azimut-Lagerring hinten';
    collar.position.y = TOWER_TOP - 0.19;
    towerGroup.add(collar);
    registerXrayShell(collar);
    if (isFront) shellCutawayMeshes.push(collar);

    const lip = new THREE.Mesh(
      new THREE.CylinderGeometry(1.065, 1.045, 0.075, 32, 1, true, startAng, sweep),
      mats.steelDark.clone()
    );
    lip.material.side = THREE.DoubleSide;
    lip.name = isFront ? 'Azimut-Kragen vorn' : 'Azimut-Kragen hinten';
    lip.position.y = TOWER_TOP - 0.34;
    towerGroup.add(lip);
    registerXrayShell(lip);
    if (isFront) shellCutawayMeshes.push(lip);
  }

  const towerFlange = new THREE.Mesh(sleeve(0.99, 0.70, 0.02), mats.steelBright);
  towerFlange.name = 'Turmkopfflansch';
  towerFlange.rotation.x = -Math.PI / 2;
  towerFlange.position.y = TOWER_TOP + .01;
  towerGroup.add(towerFlange);

  // Flanschringe am Turm (leicht abgesetzte Stahlflansche zwischen den Turmsegmenten)
  TOWER_FLANGES.forEach(ry => {
    const rad = towerRadius(ry);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rad + 0.036, 0.052, 10, 32), mats.towerFlangeMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    towerGroup.add(ring);
  });

  // Fundament-Sockel & Eingangstür
  const foundation = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.75, 0.72, 32), mats.steelDark);
  foundation.name = 'Turmfundament';
  foundation.position.y = -4.95;
  towerGroup.add(foundation);

  const accessGroup = registerPartGroup('serviceAccess', new THREE.Group());
  accessGroup.position.copy(towerGroup.position);
  const access = createAccess(accessGroup, mats, registerXrayShell, shellCutawayMeshes);

  const cables = createPowerCables(root,generatorGroup,mats);

  // =========================================================================
  // 12. TRANSFORMATOR & NETZEINSPEISUNG
  // =========================================================================
  const trafoGroup = registerPartGroup('transformer', new THREE.Group());
  trafoGroup.position.set(3.80, BASE_Y + 1.26, 0.25);

  const trafoBox = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.35, 1.45), mats.substation);
  trafoBox.name = 'Trafogehäuse';
  trafoGroup.add(trafoBox);
  const plinthHeight = trafoGroup.position.y - 0.675 - terrainHeight(trafoGroup.position.x, trafoGroup.position.z);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.96, plinthHeight, 1.66), mats.steelDark);
  plinth.name = 'Trafosockel';
  plinth.position.y = -0.675 - plinthHeight / 2;
  trafoGroup.add(plinth);

  // Kühlrippen am Transformator
  for (let i = -3; i <= 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.05, 1.56), mats.steelBright);
    fin.position.set(i * 0.22, 0, 0);
    trafoGroup.add(fin);
  }
  // 3 Hochspannungs-Isolatoren oben
  for (let i = -1; i <= 1; i++) {
    const iso = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.42, 12), mats.copper);
    iso.position.set(i * 0.36, 0.88, 0);
    trafoGroup.add(iso);
  }
  addGridConduits(trafoGroup, mats, foundation);

  // =========================================================================
  // Zugang vom Grasniveau zum Fundament und zur Türschwelle.
  for (let i = 0; i < 4; i++) {
    const h = (i + 1) * 0.18;
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.70, h, 0.30), mats.gearSteel);
    step.name = 'Eingangsstufe';
    step.position.set(0, BASE_Y - towerGroup.position.y + h / 2, 3.36 - i * 0.29);
    towerGroup.add(step);
  }

  // Tag alle Baugruppen für Klick-Raycasting & Highlighting + Basispositionen sichern
  for (const [id, group] of partGroups.entries()) {
    basePositions.set(id, group.position.clone());
    tagPart(group, id);
    const meshes = [];
    group.traverse(child => {
      if (child.isMesh) meshes.push(child);
    });
    allPartMeshes.set(id, meshes);
  }

  // Zustand für sanfte Übergänge
  const state = {
    viewMode: 'normal',
    cutawayTarget: 0,
    cutawayCurrent: 0,
    xrayTarget: 0,
    xrayCurrent: 0,
    rotorAngle: 0,
    currentPitchRad: 0,
    selectedPart: null,
    showFlow: true,
    time: 0
  };

  function setViewMode(mode) {
    state.viewMode = mode;
    state.cutawayTarget = mode === 'cutaway' ? 1 : 0;
    state.xrayTarget = mode === 'xray' ? 1 : 0;
  }

  const animatedMats = new Set([mats.generatorRotor, mats.copper, mats.beaconRed, mats.xrayShell]);

  for (const [id, meshes] of allPartMeshes.entries()) {
    const clonedForPart = new Map();
    for (const m of meshes) {
      if (!m.material || !m.material.emissive || animatedMats.has(m.material)) continue;
      if (m === beaconLightMesh || m === genRotorCore) continue;
      if (!m.material.userData?._isolatedPartId) {
        let clone = clonedForPart.get(m.material);
        if (!clone) {
          clone = m.material.clone();
          clone.userData = {
            ...(m.material.userData || {}),
            _isolatedPartId: id,
            _baseEmissiveHex: clone.emissive.getHex(),
            _baseEmissiveIntensity: clone.emissiveIntensity || 0
          };
          clonedForPart.set(m.material, clone);
        }
        m.material = clone;
      }
    }
  }

  for (const rec of shellXrayRecords) rec.normalMat = rec.mesh.material;
  const highlights = new Map();
  for (const [id, meshes] of allPartMeshes) {
    highlights.set(id, new Set(meshes.map(m => m.material).filter(m => m.userData._isolatedPartId)));
  }
  function setSelectedPart(partId) {
    state.selectedPart = partId;
    for (const [id, materials] of highlights) {
      for (const mat of materials) {
        mat.emissive.setHex(id === partId ? 0x2563eb : mat.userData._baseEmissiveHex);
        const strength = id === 'brake' ? 0.13 : 0.38;
        mat.emissiveIntensity = id === partId ? strength : mat.userData._baseEmissiveIntensity;
      }
    }
  }

  function setFlowVisible(visible) {
    state.showFlow = visible;
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    mats.xrayShell.color.setHex(isDark ? 0x808080 : 0x555555);
    xrayFocus.color.setHex(isDark ? 0xd4d4d4 : 0x989898);
    edgeMat.color.setHex(isDark ? 0xbcbcbc : 0x727272);
  }

  const axisY = new THREE.Vector3(0, 1, 0);
  const upper = [...partGroups].filter(([id]) => !['tower','serviceAccess','transformer'].includes(id));
  const anchorOffsets = new Map(TURBINE_PARTS.map(part => [part.id, new THREE.Vector3(...part.anchor)]));
  function getPartWorldAnchor(partId, out = new THREE.Vector3()) {
    const group = partGroups.get(partId);
    if (!group) return out.set(0, 0, 0);
    return out.copy(anchorOffsets.get(partId)).sub(basePositions.get(partId)).applyQuaternion(group.quaternion).add(group.position);
  }
  function setFastShafts(angle) {
    const highSpeedAngle = updateGears(angle);
    brake.disc.rotation.z = highSpeedAngle;
    hsShaft.rotation.z = highSpeedAngle;
    hsCoupling.rotation.z = highSpeedAngle;
    genRotorGroup.rotation.z = highSpeedAngle;
  }
  const accident = createTurbineAccident({
    root, groups: partGroups, blades: bladePitchPivots, spinning: [rotorSpinGroup, bladesSpinGroup, mainShaftSpin],
    brake, setFastShafts, shells: shellXrayRecords, hidden: [cables.loom, cutTrimTop, cutTrimBottom],
    win: globalThis.window
  });
  const flowPose = {};

  function update(dt, telemetry) {
    if (accident.state.phase !== 'idle') {
      accident.update(dt);
      return flowPose;
    }
    const heading = telemetry.heading ?? 0;
    for (const [id, group] of upper) {
      group.position.copy(basePositions.get(id)).applyAxisAngle(axisY, heading);
      group.rotation.y = heading;
    }
    updateYaw(heading, telemetry.yawActive);
    const viewDt = Math.min(0.25, dt);
    const clampedDt = Math.min(0.05, dt);
    state.time += clampedDt;
    flowPose.driveChanged = drive.update(clampedDt,telemetry);

    // Sanfte, zügige Übergänge für Cutaway und X-Ray
    const lerpSpeed = Math.min(1, viewDt * 8.5);
    state.cutawayCurrent += (state.cutawayTarget - state.cutawayCurrent) * lerpSpeed;
    state.xrayCurrent += (state.xrayTarget - state.xrayCurrent) * lerpSpeed;
    if (Math.abs(state.cutawayTarget - state.cutawayCurrent) < 0.015) state.cutawayCurrent = state.cutawayTarget;
    if (Math.abs(state.xrayTarget - state.xrayCurrent) < 0.015) state.xrayCurrent = state.xrayTarget;

    // 2) X-Ray-Material umschalten (vor Cutaway-Transparenz anwenden!)
    const useXray = state.xrayCurrent > 0.18;
    mats.xrayShell.opacity = 0.04 + state.xrayCurrent * 0.09;
    xrayFocus.opacity = mats.xrayShell.opacity * 1.35;
    edgeMat.opacity = state.xrayCurrent * 0.48;
    for (const rec of shellXrayRecords) {
      const shell = rec.mesh.userData.partId === state.selectedPart ? xrayFocus : mats.xrayShell;
      rec.mesh.material = useXray ? shell : rec.normalMat;
      rec.mesh.castShadow = !useXray;
      rec.line.visible = useXray;
    }

    // 3) Cutaway-Deckel weich ausblenden (mit needsUpdate beim Wechsel transparent)
    const cutAlpha = 1 - state.cutawayCurrent;
    for (const mesh of shellCutawayMeshes) {
      if (useXray) {
        mesh.visible = true;
      } else {
        mesh.visible = cutAlpha > 0.04;
        if (mesh.material && mesh.material !== mats.xrayShell) {
          const wantTrans = state.cutawayCurrent > 0.01;
          if (mesh.material.transparent !== wantTrans) {
            mesh.material.transparent = wantTrans;
            mesh.material.needsUpdate = true;
          }
          mesh.material.opacity = cutAlpha;
          mesh.material.depthWrite = !wantTrans;
        }
      }
    }
    cutTrimTop.visible = cutTrimBottom.visible = state.cutawayCurrent > 0.01;
    cutTrimTop.material.opacity = cutTrimBottom.material.opacity = state.cutawayCurrent * (1 - state.xrayCurrent);

    // 4) Mechanische Rotation (Rotor, Wellen, verzahnte Zahnräder, Generator)
    // Visuelle Skalierung: 14.8 U/min = ca. 1.55 rad/s (realistisch & angenehm fürs Auge!)
    const rotorOmega = (telemetry.rotorRpm * Math.PI * 2) / 60;
    state.rotorAngle += ROTOR.spinSign * rotorOmega * clampedDt;
    rotorSpinGroup.rotation.z = state.rotorAngle;
    bladesSpinGroup.rotation.z = state.rotorAngle;
    mainShaftSpin.rotation.z = state.rotorAngle;

    setFastShafts(state.rotorAngle);

    // 5) Aktive Pitch-Blattverstellung (sanft interpoliert!)
    state.currentPitchRad = THREE.MathUtils.degToRad(telemetry.pitchDeg);
    for (const pivot of bladePitchPivots) {
      pivot.rotation.y = state.currentPitchRad;
    }

    updateInstruments(clampedDt, telemetry.windSpeed, state.time, (telemetry.windAngle ?? 0) - heading);
    access.update(clampedDt, useXray || state.cutawayCurrent > 0.1, state.cutawayCurrent);

    // 7) Generator-Induktionsglühen & Bremsen-Status
    const loadRatio = telemetry.powerMW / 3.6;
    mats.generatorRotor.emissiveIntensity = 0.12 + loadRatio * 1.35;
    mats.copper.emissive.setHex(0xb75a28);
    mats.copper.emissiveIntensity = loadRatio * 0.42;
    brake.applyPressure(telemetry.releasePressure);
    cables.update(clampedDt,telemetry.powerMW,heading,state.showFlow,useXray || state.cutawayCurrent > .1);

    // Warnfeuer blinkt rhythmisch
    const blink = Math.sin(state.time * 3.1) > 0.35 ? 2.2 : 0.15;
    mats.beaconRed.emissiveIntensity = blink;

    flowPose.angle = state.rotorAngle;
    flowPose.pitch = state.currentPitchRad;
    flowPose.skew = (telemetry.windAngle ?? 0) - heading;
    flowPose.bladeZ = basePositions.get('blades').z;
    flowPose.hubZ = basePositions.get('hub').z;
    flowPose.towerY = towerGroup.position.y;
    flowPose.nacelleY = nacelleGroup.position.y;
    flowPose.nacelleZ = basePositions.get('nacelle').z;

    return flowPose;
  }

  return {
    root,
    accident,
    setAccessTour: accessInspection(root, access),
    setViewMode,
    setSelectedPart,
    setFlowVisible,
    applyTheme,
    syncDrive(tel) { drive.update(0,tel); },
    getPartWorldAnchor,
    update
  };
}
