// Procedural 3D Builder for UP Big Boy #4014 Boiler, Cutaway Internals, Stoker, Superheater,
// Articulated steam pipes and cutaway internals. Exterior fittings use independent builders.

import * as THREE from 'three';
import { BIG_BOY_SPECS } from './specs.js';

import { batchShells } from './bb-shells.js';
import { buildFace } from './bb-model-front.js';
import { buildCab } from './bb-model-cab.js';
import { buildFittings } from './bb-model-fittings.js';
const { layout } = BIG_BOY_SPECS;
const B = layout.boiler;

/**
 * Helper to create a curved longitudinal half-cylinder (left -Z side, open toward +Z viewer for cutaway).
 */
function makeHalfCylinder(rFront, rRear, length, segs, mat, openEnded = false) {
  // CylinderGeometry axis = Y; after rotateZ(PI/2), +Y -> -X, +X -> +Y, +Z -> +Z
  // thetaStart = PI/2, thetaLength = PI keeps z <= 0 (-Z rear/left hemisphere)
  const geo = new THREE.CylinderGeometry(rRear, rFront, length, segs, 1, openEnded, Math.PI * 0.5, Math.PI);
  geo.rotateZ(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Helper to create a right-half (+Z) removable cutaway lid for a cylinder.
 */
function makeRightLidCylinder(rFront, rRear, length, segs, mat, openEnded = false) {
  // thetaStart = -PI/2, thetaLength = PI keeps z >= 0 (+Z right hemisphere facing viewer!)
  const geo = new THREE.CylinderGeometry(rRear, rFront, length, segs, 1, openEnded, -Math.PI * 0.5, Math.PI);
  geo.rotateZ(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildBoilerAndSuperstructure(mats) {
  const root = new THREE.Group();
  const exteriorRemovable = []; // Right-half (+Z) meshes hidden during Boiler Cutaway
  const cutawayOnly = [];       // Machined section edges & interior components visible in Boiler Cutaway
  const xrayTargets = [];       // Exterior shells swapped to X-Ray material when X-Ray mode is toggled

  const cy = B.centerY;
  const barrelLen = B.barrelFrontX - B.barrelRearX; // 11.40 m
  const barrelMidX = (B.barrelFrontX + B.barrelRearX) * 0.5;
  const smokeLen = B.smokeboxFrontX - B.smokeboxRearX; // 3.75 m
  const smokeMidX = (B.smokeboxFrontX + B.smokeboxRearX) * 0.5;
  const fbLen = B.fireboxFrontX - B.fireboxRearX; // 5.35 m
  const fbMidX = (B.fireboxFrontX + B.fireboxRearX) * 0.5;

  // =========================================================================
  // 1. BOILER BARREL (Left Permanent Half + Right Removable Cutaway Lid)
  // =========================================================================
  const boilerGroup = new THREE.Group();
  boilerGroup.userData.partId = 'boiler_superheater';

  const barrelLeft = makeHalfCylinder(B.barrelFrontRadius, B.barrelRearRadius, barrelLen, 36, mats.boilerBlack);
  barrelLeft.position.set(barrelMidX, cy, 0);
  const barrelRight = makeRightLidCylinder(B.barrelFrontRadius, B.barrelRearRadius, barrelLen, 36, mats.boilerBlack);
  barrelRight.position.set(barrelMidX, cy, 0);
  boilerGroup.add(barrelLeft, barrelRight);
  exteriorRemovable.push(barrelRight);
  xrayTargets.push(barrelLeft, barrelRight);

  // Boiler steel bands (straps) wrapped around barrel
  for (let bx = B.barrelRearX + 1.0; bx < B.barrelFrontX - 0.5; bx += 1.65) {
    const t = (bx - B.barrelRearX) / barrelLen;
    const r = B.barrelRearRadius + (B.barrelFrontRadius - B.barrelRearRadius) * t + 0.014;
    const bandLeft = makeHalfCylinder(r, r, 0.065, 36, mats.castSteel, true);
    bandLeft.position.set(bx, cy, 0);
    const bandRight = makeRightLidCylinder(r, r, 0.065, 36, mats.castSteel, true);
    bandRight.position.set(bx, cy, 0);
    boilerGroup.add(bandLeft, bandRight);
    exteriorRemovable.push(bandRight);
    xrayTargets.push(bandLeft, bandRight);
  }

  // Cutaway section wall rims along barrel (top & bottom longitudinal crimson/steel cut strips)
  const barrelCutWallGroup = new THREE.Group();
  const topSlopeLen = Math.hypot(barrelLen, B.barrelRearRadius - B.barrelFrontRadius);
  const topSlopeAng = Math.atan2(B.barrelFrontRadius - B.barrelRearRadius, barrelLen);
  const avgR = (B.barrelFrontRadius + B.barrelRearRadius) * 0.5;
  const topCutStrip = new THREE.Mesh(new THREE.BoxGeometry(topSlopeLen, 0.065, 0.025), mats.cutSectionRed);
  topCutStrip.position.set(barrelMidX, cy + avgR - 0.02, 0.005);
  topCutStrip.rotation.z = topSlopeAng;
  const botCutStrip = new THREE.Mesh(new THREE.BoxGeometry(topSlopeLen, 0.065, 0.025), mats.cutSectionRed);
  botCutStrip.position.set(barrelMidX, cy - avgR + 0.02, 0.005);
  botCutStrip.rotation.z = -topSlopeAng;
  barrelCutWallGroup.add(topCutStrip, botCutStrip);
  boilerGroup.add(barrelCutWallGroup);
  cutawayOnly.push(barrelCutWallGroup);

  root.add(boilerGroup);

  // =========================================================================
  // 2. GRAPHITE SMOKEBOX, FRONT DOOR, HEADLIGHT, NUMBERBOARDS & AIR COMPRESSORS
  // =========================================================================
  const smokeboxGroup = new THREE.Group();
  smokeboxGroup.userData.partId = 'smokebox_blastpipe';

  const smokeLeft = makeHalfCylinder(B.smokeboxRadius, B.smokeboxRadius, smokeLen, 36, mats.smokeboxGraphite);
  smokeLeft.position.set(smokeMidX, cy, 0);
  const smokeRight = makeRightLidCylinder(B.smokeboxRadius, B.smokeboxRadius, smokeLen, 36, mats.smokeboxGraphite);
  smokeRight.position.set(smokeMidX, cy, 0);
  smokeboxGroup.add(smokeLeft, smokeRight);
  exteriorRemovable.push(smokeRight);
  xrayTargets.push(smokeLeft, smokeRight);

  // Smokebox cutaway section strips
  const smokeCutGroup = new THREE.Group();
  for (const sy of [B.smokeboxRadius - 0.02, -B.smokeboxRadius + 0.02]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(smokeLen, 0.06, 0.025), mats.cutSectionRed);
    strip.position.set(smokeMidX, cy + sy, 0.006);
    smokeCutGroup.add(strip);
  }
  smokeboxGroup.add(smokeCutGroup);
  cutawayOnly.push(smokeCutGroup);

  buildFace(smokeboxGroup, mats);
  root.add(smokeboxGroup);

  // =========================================================================
  // 3. FIREBOX WRAPPER AND CAB
  // =========================================================================
  const fireboxGroup = new THREE.Group();
  fireboxGroup.userData.partId = 'firebox_stoker';

  // Firebox outer wrapper (rounded Belpaire/radial-stay top + wide lower mudring)
  const fbTopLeft = makeHalfCylinder(B.barrelRearRadius, B.barrelRearRadius * 0.96, fbLen, 28, mats.smokeboxGraphite);
  fbTopLeft.position.set(fbMidX, cy, 0);
  const fbTopRight = makeRightLidCylinder(B.barrelRearRadius, B.barrelRearRadius * 0.96, fbLen, 28, mats.smokeboxGraphite);
  fbTopRight.position.set(fbMidX, cy, 0);

  const fbLowerH = 1.48;
  const fbLowerLeft = new THREE.Mesh(new THREE.BoxGeometry(fbLen, fbLowerH, B.fireboxWidth * 0.5), mats.smokeboxGraphite);
  fbLowerLeft.position.set(fbMidX, cy - fbLowerH * 0.5, -B.fireboxWidth * 0.25);
  const fbLowerRight = new THREE.Mesh(new THREE.BoxGeometry(fbLen, fbLowerH, B.fireboxWidth * 0.5), mats.smokeboxGraphite);
  fbLowerRight.position.set(fbMidX, cy - fbLowerH * 0.5, B.fireboxWidth * 0.25);

  fireboxGroup.add(fbTopLeft, fbTopRight, fbLowerLeft, fbLowerRight);
  exteriorRemovable.push(fbTopRight, fbLowerRight);
  xrayTargets.push(fbTopLeft, fbTopRight, fbLowerLeft, fbLowerRight);

  // Ashpan underneath firebox (allows warm firebox glow to peek out underneath!)
  const ashpan = new THREE.Mesh(new THREE.BoxGeometry(fbLen * 0.84, 0.42, 1.55), mats.castSteelDark);
  ashpan.position.set(fbMidX, B.fireboxGrateY - 0.34, 0);
  fireboxGroup.add(ashpan);

  // Cutaway crimson rim around firebox opening
  const fbCutRim = new THREE.Group();
  const fbCutTop = new THREE.Mesh(new THREE.BoxGeometry(fbLen, 0.065, 0.025), mats.cutSectionRed);
  fbCutTop.position.set(fbMidX, cy + B.barrelRearRadius - 0.02, 0.008);
  const fbCutBot = new THREE.Mesh(new THREE.BoxGeometry(fbLen, 0.065, 0.025), mats.cutSectionRed);
  fbCutBot.position.set(fbMidX, B.fireboxGrateY - 0.06, 0.008);
  const fbCutBack = new THREE.Mesh(new THREE.BoxGeometry(0.065, 2.75, 0.025), mats.cutSectionRed);
  fbCutBack.position.set(B.fireboxRearX + 0.03, cy + 0.02, 0.008);
  fbCutRim.add(fbCutTop, fbCutBot, fbCutBack);
  fireboxGroup.add(fbCutRim);
  cutawayOnly.push(fbCutRim);

  root.add(fireboxGroup);

  root.add(buildCab(mats, exteriorRemovable, xrayTargets));
  buildFittings(root, mats, exteriorRemovable, xrayTargets);
  batchShells(root, exteriorRemovable, cutawayOnly, xrayTargets);
  const rDummy = new THREE.Object3D();

  // 5. BOILER CUTAWAY INTERNALS (Firebox, Stoker Auger, Water, Firetubes,
  //    Elesco Superheater, Steam Dome Regulator, Double Blastpipe!)
  // =========================================================================
  const internalsGroup = new THREE.Group();
  internalsGroup.userData.partId = 'boiler_superheater';
  cutawayOnly.push(internalsGroup);

  // 5a. Firebox Grate, Glowing Coal Bed & Brick Arch (Feuerbrücke)
  const grateMesh = new THREE.Mesh(
    new THREE.BoxGeometry(fbLen - 0.45, 0.12, B.fireboxWidth * 0.46),
    mats.castSteelDark
  );
  grateMesh.position.set(fbMidX, B.fireboxGrateY, -B.fireboxWidth * 0.22);
  internalsGroup.add(grateMesh);

  const coalBedMesh = new THREE.Mesh(
    new THREE.BoxGeometry(fbLen - 0.55, 0.24, B.fireboxWidth * 0.44),
    mats.coalBed
  );
  coalBedMesh.position.set(fbMidX, B.fireboxGrateY + 0.16, -B.fireboxWidth * 0.22);
  internalsGroup.add(coalBedMesh);

  // Sloped Refractory Brick Arch forcing flames up and back around the combustion chamber!
  const brickArch = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.18, B.fireboxWidth * 0.42), mats.brickArch);
  brickArch.position.set(B.fireboxFrontX - 1.35, B.fireboxGrateY + 0.85, -B.fireboxWidth * 0.22);
  brickArch.rotation.z = -0.34;
  internalsGroup.add(brickArch);

  // ---- ANIMATED MECHANICAL COAL STOKER AUGER SCREW (Förderschnecke: Tender -> Firebox!) ----
  const stokerGroup = new THREE.Group();
  stokerGroup.userData.partId = 'firebox_stoker';
  const feedLength = -9.96 - B.cabRearX;
  stokerGroup.position.set(B.cabRearX + feedLength / 2, B.fireboxGrateY + 0.22, -0.32);
  const stokerTrough = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, feedLength, 16, 1, true, Math.PI * 0.5, Math.PI),
    mats.castSteel
  );
  stokerTrough.rotation.z = Math.PI / 2;
  stokerGroup.add(stokerTrough);

  // Helical auger screw mesh that spins continuously proportional to coal rate!
  const augerSpinGroup = new THREE.Group();
  const augerShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, feedLength, 12), mats.polishedSteel);
  augerShaft.rotation.z = Math.PI / 2;
  augerSpinGroup.add(augerShaft);

  // Build helical blade flights using Curve + TubeGeometry
  const helixPts = [];
  const turns = 11;
  for (let i = 0; i <= 110; i++) {
    const u = i / 110;
    const x = (u - .5) * feedLength;
    const ang = u * turns * Math.PI * 2;
    helixPts.push(new THREE.Vector3(x, Math.sin(ang) * 0.135, Math.cos(ang) * 0.135));
  }
  const helixCurve = new THREE.CatmullRomCurve3(helixPts);
  const helixGeo = new THREE.TubeGeometry(helixCurve, 130, 0.026, 6, false);
  const helixMesh = new THREE.Mesh(helixGeo, mats.polishedSteel);
  augerSpinGroup.add(helixMesh);
  stokerGroup.add(augerSpinGroup);
  internalsGroup.add(stokerGroup);

  // 5b. Rear & Front Tube Sheets (Rohrwände) + Instanced Firetubes (Heizrohre) & Flue Tubes!
  for (const tx of [B.barrelRearX + 0.12, B.barrelFrontX - 0.12]) {
    const rSheet = tx < 0 ? B.barrelRearRadius - 0.12 : B.barrelFrontRadius - 0.12;
    const sheetGeo = new THREE.CylinderGeometry(rSheet, rSheet, 0.08, 28, 1, false, Math.PI * 0.5, Math.PI);
    sheetGeo.rotateZ(Math.PI / 2);
    const sheet = new THREE.Mesh(sheetGeo, mats.cutSectionSteel);
    sheet.position.set(tx, cy, 0);
    internalsGroup.add(sheet);
  }

  // Instanced horizontal firetubes spanning the entire 11.1 m boiler barrel
  const tubeLen = barrelLen - 0.30;
  const tubeGeo = new THREE.CylinderGeometry(0.042, 0.042, tubeLen, 8);
  tubeGeo.rotateZ(Math.PI / 2);
  const tubeOffsets = [];
  for (let row = -5; row <= 2; row++) {
    const ty = cy + row * 0.165 - 0.10;
    for (let col = 0; col <= 4; col++) {
      const tz = -0.14 - col * 0.19;
      const dist = Math.hypot(ty - cy, tz);
      if (dist < B.barrelFrontRadius - 0.22) {
        tubeOffsets.push([ty, tz]);
      }
    }
  }
  const firetubeInst = new THREE.InstancedMesh(tubeGeo, mats.fireTubeSteel, tubeOffsets.length);
  tubeOffsets.forEach(([ty, tz], idx) => {
    rDummy.position.set(barrelMidX, ty, tz);
    rDummy.rotation.set(0, 0, 0);
    rDummy.updateMatrix();
    firetubeInst.setMatrixAt(idx, rDummy.matrix);
  });
  firetubeInst.instanceMatrix.needsUpdate = true;
  internalsGroup.add(firetubeInst);

  // 5c. ELESCO SUPERHEATER ELEMENTS (glowing red-orange hairpin loops inside upper flue tubes!)
  const superheaterGroup = new THREE.Group();
  const shHeader = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.42, 1.35), mats.superheaterPipe);
  shHeader.position.set(B.smokeboxRearX + 0.55, cy + 0.65, -0.35);
  superheaterGroup.add(shHeader);

  for (let i = 0; i < 5; i++) {
    const sy = cy + 0.18 + (i % 3) * 0.19;
    const sz = -0.16 - Math.floor(i / 2) * 0.28;
    const loopPts = [
      new THREE.Vector3(B.smokeboxRearX + 0.55, sy + 0.04, sz),
      new THREE.Vector3(B.barrelRearX + 0.85, sy + 0.04, sz),
      new THREE.Vector3(B.barrelRearX + 0.68, sy, sz - 0.04),
      new THREE.Vector3(B.barrelRearX + 0.85, sy - 0.04, sz),
      new THREE.Vector3(B.smokeboxRearX + 0.55, sy - 0.04, sz)
    ];
    const shTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loopPts), 36, 0.032, 8, false),
      mats.superheaterPipe
    );
    superheaterGroup.add(shTube);
  }
  internalsGroup.add(superheaterGroup);

  // 5d. Animated Boiling Water Surface inside Boiler Barrel (subdivided plane with wave motion!)
  const waterGeo = new THREE.PlaneGeometry(barrelLen - 0.35, B.barrelFrontRadius * 0.92, 36, 6);
  waterGeo.rotateX(-Math.PI / 2);
  const waterBaseY = new Float32Array(waterGeo.attributes.position.count);
  for (let i = 0; i < waterBaseY.length; i++) waterBaseY[i] = waterGeo.attributes.position.getY(i);
  const waterMesh = new THREE.Mesh(waterGeo, mats.boilerWater);
  waterMesh.position.set(barrelMidX, B.waterLevelY, -B.barrelFrontRadius * 0.46);
  internalsGroup.add(waterMesh);

  // Translucent front water-bath cross-section face so 216 °C water surrounding firetubes reads clearly side-on
  const waterBathH = B.waterLevelY - (cy - B.barrelFrontRadius + 0.08);
  const waterSideMat = mats.boilerWater.clone();
  waterSideMat.opacity = 0.24;
  const waterSidePlane = new THREE.Mesh(new THREE.PlaneGeometry(barrelLen - 0.35, waterBathH), waterSideMat);
  waterSidePlane.position.set(barrelMidX, B.waterLevelY - waterBathH * 0.5, -0.04);
  internalsGroup.add(waterSidePlane);

  // 5e. Steam Dome Regulator Valve & Main Dry Steam Pipe (Dampfdom -> Überhitzer -> Zylinder!)
  const regPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.92, 14), mats.brass);
  regPipe.position.set(B.steamDomeX, cy + B.barrelRearRadius + 0.08, -0.18);
  const regValveHead = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.24, 16), mats.copper);
  regValveHead.position.set(B.steamDomeX, cy + B.barrelRearRadius + 0.45, -0.18);
  const dryPipeLen = (B.smokeboxRearX + 0.55) - B.steamDomeX;
  const dryPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, dryPipeLen, 14), mats.superheaterPipe);
  dryPipe.rotation.z = Math.PI / 2;
  dryPipe.position.set((B.steamDomeX + B.smokeboxRearX + 0.55) * 0.5, cy + 0.85, -0.18);
  internalsGroup.add(regPipe, regValveHead, dryPipe);

  // Superheated live-steam branch pipe dropping down from superheater header to rear cylinder manifold
  const mainDropPts = [
    new THREE.Vector3(B.smokeboxRearX + 0.48, cy + 0.60, -0.22),
    new THREE.Vector3(B.smokeboxRearX + 0.20, cy - 0.30, -0.30),
    new THREE.Vector3(2.8, 1.98, -0.28),
    new THREE.Vector3(-0.92, 1.85, 0.0)
  ];
  const mainDropPipe = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mainDropPts), 28, 0.11, 12, false),
    mats.superheaterPipe
  );
  internalsGroup.add(mainDropPipe);

  // 5f. DOUBLE BLASTPIPE (Doppel-Blasrohr) inside Smokebox!
  // Rear blastpipe (at stackRearX = 7.35) & Front blastpipe (at stackFrontX = 8.20)
  for (const [idx, sx] of [B.stackRearX, B.stackFrontX].entries()) {
    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, 1.15, 16),
      idx === 0 ? mats.castSteel : mats.copper
    );
    nozzle.position.set(sx, cy - 0.52, -0.05);
    const petticoat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.34, 0.92, 18, 1, true),
      mats.smokeboxGraphite
    );
    petticoat.position.set(sx, cy + 0.55, -0.05);
    internalsGroup.add(nozzle, petticoat);
  }
  // Spark arrestor diaphragm baffle plate in smokebox
  const baffle = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 1.10), mats.castSteel);
  baffle.position.set(B.smokeboxRearX + 0.72, cy + 0.15, -0.55);
  baffle.rotation.z = -0.55;
  internalsGroup.add(baffle);

  root.add(internalsGroup);

  // =========================================================================
  // 6. ARTICULATED BALL-JOINT & SLIP-JOINT STEAM PIPES (Live & Exhaust!)
  //    Always visible underneath boiler (and highlighted in cutaway/thermo!)
  // =========================================================================
  const articulatedPipesGroup = new THREE.Group();
  articulatedPipesGroup.userData.partId = 'ball_joint_pipes';

  function makeTelescopicPipe(radius, pipeMat, jointMat) {
    const g = new THREE.Group();
    const ballStart = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.52, 16, 14), jointMat);
    const ballEnd = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.52, 16, 14), jointMat);
    // Outer sleeve + inner sliding tube oriented along +Z (for lookAt!)
    const outerSleeve = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.16, radius * 1.16, 1.0, 14), pipeMat);
    outerSleeve.rotation.x = Math.PI / 2;
    const innerTube = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.94, radius * 0.94, 1.0, 14), jointMat);
    innerTube.rotation.x = Math.PI / 2;
    const body = new THREE.Group();
    body.add(outerSleeve, innerTube);
    g.add(ballStart, ballEnd, body);
    return { group: g, ballStart, ballEnd, body, outerSleeve, innerTube };
  }

  const liveSteamPipe = makeTelescopicPipe(0.115, mats.castSteel, mats.smokeboxGraphite);
  const exhaustSteamPipe = makeTelescopicPipe(0.145, mats.smokeboxGraphite, mats.polishedSteel);
  articulatedPipesGroup.add(liveSteamPipe.group, exhaustSteamPipe.group);
  root.add(articulatedPipesGroup);

  // =========================================================================
  // 7. DYNAMIC FIREBOX GLOW LIGHT & HEADLIGHT SPOT
  // =========================================================================
  const fireboxLight = new THREE.PointLight(0xff6b1a, 8.5, 11.5, 1.6);
  fireboxLight.position.set(fbMidX, B.fireboxGrateY + 0.55, 0.35);
  root.add(fireboxLight);

  const ashpanGlowLight = new THREE.PointLight(0xff4d00, 3.2, 5.2, 1.8);
  ashpanGlowLight.position.set(fbMidX, 0.72, 0.25);
  root.add(ashpanGlowLight);

  // =========================================================================
  // UPDATE & CUTAWAY CONTROL METHODS
  // =========================================================================
  const vStart = new THREE.Vector3();
  const vEnd = new THREE.Vector3();

  function placeTelescopic(pipeObj, startPt, endPt) {
    vStart.set(startPt.x, startPt.y, startPt.z);
    vEnd.set(endPt.x, endPt.y, endPt.z);
    const len = vStart.distanceTo(vEnd);
    pipeObj.ballStart.position.copy(vStart);
    pipeObj.ballEnd.position.copy(vEnd);

    pipeObj.body.position.copy(vStart);
    pipeObj.body.lookAt(vEnd);

    // Outer sleeve covers first 60% from start, inner sliding tube extends smoothly to end!
    const sleeveLen = len * 0.58;
    const innerLen = len * 0.52;
    pipeObj.outerSleeve.scale.set(1, sleeveLen, 1);
    pipeObj.outerSleeve.position.set(0, 0, sleeveLen * 0.5);
    pipeObj.innerTube.scale.set(1, innerLen, 1);
    pipeObj.innerTube.position.set(0, 0, len - innerLen * 0.5);
  }

  let boilerCutawayActive = false;
  let xrayActive = false;
  const origMaterials = new Map();
  for (const m of xrayTargets) origMaterials.set(m, m.material);

  function setBoilerCutaway(enabled) {
    boilerCutawayActive = enabled;
    for (const obj of exteriorRemovable) obj.visible = !enabled;
    for (const obj of cutawayOnly) obj.visible = enabled || xrayActive;
  }

  function setXRay(enabled) {
    xrayActive = enabled;
    for (const m of xrayTargets) {
      m.material = enabled ? mats.xrayShell : origMaterials.get(m);
    }
    for (const obj of cutawayOnly) obj.visible = boilerCutawayActive || enabled;
  }

  // Initialize to exterior mode cleanly
  setBoilerCutaway(false);

  function update(dt, elapsed, telemetry, articulation, thermoOverlay) {
    // Update articulated ball-joint live & exhaust pipes every frame!
    placeTelescopic(liveSteamPipe, articulation.livePipe.start, articulation.livePipe.end);
    placeTelescopic(exhaustSteamPipe, articulation.exhaustPipe.start, articulation.exhaustPipe.end);

    // Spin mechanical coal stoker auger screw proportional to firing rate!
    augerSpinGroup.rotation.x += dt * telemetry.stokerSpeed * 2.6;

    // Flickering firebox embers & dynamic warm light proportional to draft-fanned fire intensity
    const flicker =
      0.86 +
      0.14 * Math.sin(elapsed * 19.3) * Math.cos(elapsed * 11.7) +
      0.06 * Math.sin(elapsed * 37.1);
    const fire = telemetry.fireIntensity * flicker;
    mats.coalBed.emissiveIntensity = 1.4 + fire * 2.8;
    fireboxLight.intensity = (boilerCutawayActive || xrayActive ? 14.0 : 0.1) * fire;
    fireboxLight.visible = ashpanGlowLight.visible = boilerCutawayActive || xrayActive;
    ashpanGlowLight.intensity = 0.85 * fire;

    // Superheater glow intensity boosts with steam temp & thermo overlay
    mats.superheaterPipe.emissiveIntensity = thermoOverlay ? 1.55 : 0.35 + 0.45 * fire;

    // Gently ripple water surface inside cutaway boiler!
    if (internalsGroup.visible) {
      const pos = waterGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const wave =
          Math.sin(x * 1.45 + elapsed * 3.8) * 0.022 +
          Math.cos(z * 3.2 - elapsed * 2.9) * 0.014;
        pos.setY(i, waterBaseY[i] + wave * (0.5 + 0.7 * telemetry.fireIntensity));
      }
      pos.needsUpdate = true;
    }
  }

  return {
    root,
    setBoilerCutaway,
    setXRay,
    update
  };
}
