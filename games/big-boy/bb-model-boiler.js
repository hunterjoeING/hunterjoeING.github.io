import { castsSolidShadow } from './bb-shadows.js';
// Procedural 3D Builder for UP Big Boy #4014 Boiler, Cutaway Internals, Stoker, Superheater,
// Articulated steam pipes and cutaway internals. Exterior fittings use independent builders.

import * as THREE from 'three';
import { BIG_BOY_SPECS } from './specs.js';

import { generatorSet } from './bb-generator.js';
import { batchShells } from './bb-shells.js';
import { pipeSurvey } from './bb-pipes.js';
import { boilerJacket } from './bb-steam-jacket.js';
import { weld } from './bb-geometry.js';
import { boilerBank } from './bb-steam-bank.js';
import { boilerDistribution } from './bb-steam-circuit.js';
import { buildFace } from './bb-model-front.js';
import { serviceLevel } from './bb-crown.js';
import { buildFirebox } from './bb-firebox.js';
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
  const smokeMidX = (B.smokeboxFrontX + B.smokeboxRearX) * 0.5;
  const fbLen = B.fireboxFrontX - B.fireboxRearX; // 5.35 m
  const fbMidX = (B.fireboxFrontX + B.fireboxRearX) * 0.5;

  // =========================================================================
  // 1. BOILER BARREL (Left Permanent Half + Right Removable Cutaway Lid)
  // =========================================================================
  const boilerGroup = new THREE.Group();
  boilerGroup.userData.partId = 'boiler_superheater';

  const generator = generatorSet(mats);
  root.add(generator.base);
  buildFittings(root, mats, exteriorRemovable, xrayTargets);
  const serviceBores = pipeSurvey(root).filter(p => p.kind === 'port' &&
    /^(check-seat|blower-bulkhead--1|pump-supply-cock|blower-valve)/.test(p.id));
  const barrelLeft = boilerJacket(false,-1,mats.boilerBlack,serviceBores);
  barrelLeft.position.set(barrelMidX, cy, 0);
  const barrelRight = boilerJacket(false,1,mats.boilerBlack,serviceBores);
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
  for (const [a,b] of [[B.barrelRearX,B.steamDomeX-.40],[B.steamDomeX+.40,B.barrelFrontX]]) {
    const x=(a+b)/2;
    const strip=new THREE.Mesh(new THREE.BoxGeometry((b-a)/Math.cos(topSlopeAng),.065,.025),mats.cutSectionRed);
    strip.position.set(x,cy+avgR+(x-barrelMidX)*Math.tan(topSlopeAng)-.02,.005);
    strip.rotation.z=topSlopeAng;
    barrelCutWallGroup.add(strip);
  }
  const botCutStrip = new THREE.Mesh(new THREE.BoxGeometry(topSlopeLen, 0.065, 0.025), mats.cutSectionRed);
  botCutStrip.position.set(barrelMidX, cy - avgR + 0.02, 0.005);
  botCutStrip.rotation.z = -topSlopeAng;
  barrelCutWallGroup.add(botCutStrip);
  boilerGroup.add(barrelCutWallGroup);
  cutawayOnly.push(barrelCutWallGroup);

  root.add(boilerGroup);

  // =========================================================================
  // 2. GRAPHITE SMOKEBOX, FRONT DOOR, HEADLIGHT, NUMBERBOARDS & AIR COMPRESSORS
  // =========================================================================
  const smokeboxGroup = new THREE.Group();
  smokeboxGroup.userData.partId = 'smokebox_blastpipe';

  const smokeLeft = boilerJacket(true,-1,mats.smokeboxGraphite,serviceBores);
  smokeLeft.position.set(smokeMidX, cy, 0);
  const smokeRight = boilerJacket(true,1,mats.smokeboxGraphite,serviceBores);
  smokeRight.position.set(smokeMidX, cy, 0);
  smokeboxGroup.add(smokeLeft, smokeRight);
  exteriorRemovable.push(smokeRight);
  xrayTargets.push(smokeLeft, smokeRight);

  // Smokebox cutaway section strips
  const smokeCutGroup = new THREE.Group();
  for (const [sy,spans] of [
    [B.smokeboxRadius-.02,[[B.smokeboxRearX,B.stackRearX-.286],[B.stackRearX+.286,B.stackFrontX-.286],[B.stackFrontX+.286,B.smokeboxFrontX]]],
    [-B.smokeboxRadius+.02,[[B.smokeboxRearX,7.91-.65],[7.91+.65,B.smokeboxFrontX]]]
  ]) for (const [start,end] of spans) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(end-start,.06,.025),mats.cutSectionRed);
    strip.position.set((start+end)/2,cy+sy,.006);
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
  // The crown ends at the spring line. A complete cylinder here would run
  // through the hearth and expose the backs of outside fittings in section.
  function crown(start) {
    const geo = new THREE.CylinderGeometry(B.fireboxWidth / 2, B.fireboxWidth / 2,
      fbLen, 32, 1, true, start, Math.PI / 2);
    geo.rotateZ(Math.PI / 2);
    const sheet = new THREE.Mesh(geo, mats.smokeboxGraphite);
    sheet.position.set(fbMidX, cy, 0);
    return sheet;
  }
  const fbTopLeft = crown(Math.PI / 2), fbTopRight = crown(0);

  const fbLowerH = 1.48;
  const fbLowerLeft = new THREE.Mesh(new THREE.BoxGeometry(fbLen, fbLowerH, .085), mats.smokeboxGraphite);
  fbLowerLeft.position.set(fbMidX, cy - fbLowerH * 0.5, -(B.fireboxWidth - .085) / 2);
  const fbLowerRight = new THREE.Mesh(new THREE.BoxGeometry(fbLen, fbLowerH, .085), mats.smokeboxGraphite);
  fbLowerRight.position.set(fbMidX, cy - fbLowerH * 0.5, (B.fireboxWidth - .085) / 2);

  fireboxGroup.add(fbTopLeft, fbTopRight, fbLowerLeft, fbLowerRight);
  exteriorRemovable.push(fbTopRight, fbLowerRight);
  xrayTargets.push(fbTopLeft, fbTopRight, fbLowerLeft, fbLowerRight);

  // The foot of each stay sits inside its own outer wrapper plate. Both
  // follow exactly the same section and X-ray visibility as the host sheet.
  for (const [sheet, side] of [[fbLowerLeft, -1], [fbLowerRight, 1]]) {
    const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(.021, 7, 4), mats.castSteel, 68);
    const placement = new THREE.Matrix4().makeScale(1, 1, .58);
    for (let i = 0; i < heads.count; i++) {
      placement.setPosition(B.fireboxRearX + .27 + Math.floor(i / 4) * .30,
        2.44 + (i % 4) * .21, sheet.position.z + side * .040);
      heads.setMatrixAt(i, placement);
    }
    heads.name = 'firebox-stays';
    fireboxGroup.add(heads);
    if (side > 0) exteriorRemovable.push(heads);
    xrayTargets.push(heads);
  }

  // Ashpan underneath firebox (allows warm firebox glow to peek out underneath!)
  const ashpan = new THREE.Mesh(new THREE.BoxGeometry(fbLen * 0.84, 0.42, 1.55), mats.castSteelDark);
  ashpan.position.set(fbMidX, B.fireboxGrateY - 0.34, 0);
  fireboxGroup.add(ashpan);

  root.add(fireboxGroup);

  root.add(buildCab(mats, exteriorRemovable, xrayTargets));

  // 5. BOILER CUTAWAY INTERNALS (Firebox, Stoker Auger, Water, Firetubes,
  //    Elesco Superheater, Steam Dome Regulator, Double Blastpipe!)
  // =========================================================================
  const internalsGroup = new THREE.Group();
  internalsGroup.userData.partId = 'boiler_superheater';
  internalsGroup.userData.assembly = 'tubes';
  const hearth = buildFirebox(mats);

  const nozzles = new THREE.Group(), bank = new THREE.Group(), distribution = new THREE.Group();
  distribution.userData.partId = 'ball_joint_pipes';
  boilerDistribution(distribution, nozzles, mats, boilerBank(bank, mats));
  root.add(distribution);
  const housing=new THREE.Group();housing.userData.partId='cab_controls';
  housing.add(...hearth.housing);root.add(housing);
  batchShells(root, exteriorRemovable, cutawayOnly, xrayTargets);
  cutawayOnly.push(internalsGroup);
  internalsGroup.add(weld(bank), weld(nozzles));
  root.add(generator.root);

  // 5d. Animated Boiling Water Surface inside Boiler Barrel (subdivided plane with wave motion!)
  const waterGeo = new THREE.PlaneGeometry(barrelLen - 0.35, B.barrelFrontRadius * 0.92, 36, 6);
  waterGeo.rotateX(-Math.PI / 2);
  const waterBaseY = new Float32Array(waterGeo.attributes.position.count);
  for (let i = 0; i < waterBaseY.length; i++) waterBaseY[i] = waterGeo.attributes.position.getY(i);
  const cutWater = mats.boilerWater.clone();
  cutWater.color.setHex(0x567b84);
  cutWater.emissive.setHex(0x182b30);
  cutWater.emissiveIntensity = .08;
  cutWater.opacity = .18;
  cutWater.roughness = .49;
  cutWater.depthWrite = false;
  const waterMesh = new THREE.Mesh(waterGeo, cutWater);
  waterMesh.position.set(barrelMidX, B.waterLevelY, -B.barrelFrontRadius * 0.46);
  internalsGroup.add(waterMesh);

  // Translucent front water-bath cross-section face so 216 °C water surrounding firetubes reads clearly side-on
  const waterBathH = B.waterLevelY - (cy - B.barrelFrontRadius + 0.08);
  const waterSideMat = cutWater.clone();
  waterSideMat.opacity = .10;
  const waterSidePlane = new THREE.Mesh(new THREE.PlaneGeometry(barrelLen - 0.35, waterBathH), waterSideMat);
  waterSidePlane.position.set(barrelMidX, B.waterLevelY - waterBathH * 0.5, -0.04);
  internalsGroup.add(waterSidePlane);

  root.add(internalsGroup,hearth.root);hearth.root.visible=false;

  // =========================================================================
  // 6. ARTICULATED BALL-JOINT & SLIP-JOINT STEAM PIPES (Live & Exhaust!)
  //    Always visible underneath boiler (and highlighted in cutaway/thermo!)
  // =========================================================================
  const articulatedPipesGroup = new THREE.Group();
  articulatedPipesGroup.userData.partId = 'ball_joint_pipes';

  function makeTelescopicPipe(radius, pipeMat, jointMat, id, first, last) {
    const g = new THREE.Group();
    const ballStart = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.52, 16, 14), jointMat);
    const ballEnd = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.52, 16, 14), jointMat);
    // Outer sleeve + inner sliding tube oriented along +Z (for lookAt!)
    const outerSleeve = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.16, radius * 1.16, 1.0, 14), pipeMat);
    outerSleeve.rotation.x = Math.PI / 2;
    const innerTube = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.94, radius * 0.94, 1.0, 14), jointMat);
    innerTube.rotation.x = Math.PI / 2;
    for (const [tube,row,port] of [[outerSleeve,1,first],[innerTube,0,last]]) {
      tube.geometry.userData.pipeRings = [{kind:'end',id,port,
        indices:Array.from({length:14},(_,k)=>row*15+k)}];
    }
    const body = new THREE.Group();
    const gland = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.29, radius * 1.29, .065, 20), pipeMat);
    gland.rotation.x = Math.PI / 2;
    body.add(outerSleeve, innerTube, gland);
    g.add(ballStart, ballEnd, body);
    return { group: g, ballStart, ballEnd, body, outerSleeve, innerTube, gland };
  }

  const liveSteamPipe = makeTelescopicPipe(0.115, mats.castSteel, mats.smokeboxGraphite,
    'articulated-live', 'live-rear-ball', 'live-front-ball');
  const exhaustSteamPipe = makeTelescopicPipe(0.145, mats.smokeboxGraphite, mats.polishedSteel,
    'articulated-exhaust', 'exhaust-front-ball', 'exhaust-stack-ball');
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
    pipeObj.gland.position.z = sleeveLen;
    pipeObj.outerSleeve.scale.set(1, sleeveLen, 1);
    pipeObj.outerSleeve.position.set(0, 0, sleeveLen * 0.5);
    pipeObj.innerTube.scale.set(1, innerLen, 1);
    pipeObj.innerTube.position.set(0, 0, len - innerLen * 0.5);
  }

  const jointFinish = mats.smokeboxGraphite.clone();
  jointFinish.color.setHex(0xcc7840);
  jointFinish.emissive.setHex(0x75351a);
  const slideFinish = mats.polishedSteel.clone();
  slideFinish.color.setHex(0x83bacb);
  slideFinish.emissive.setHex(0x254751);
  let boilerCutawayActive = false;
  let xrayActive = false, hearthExposed = false, filmActive = false;
  const origMaterials = new Map();
  for (const m of xrayTargets) origMaterials.set(m, m.material);

  const cabGuards = exteriorRemovable.filter(o => ['firebox_stoker','cab_controls'].includes(o.userData.partId));
  const guardMaterials = [];
  for (const group of cabGuards) group.traverse(o => {
    if (origMaterials.has(o)) guardMaterials.push([o,origMaterials.get(o)]);
  });
  function setBoilerCutaway(enabled) {
    boilerCutawayActive = enabled;
    hearth.crown.near.visible=hearth.near.visible=!(enabled || xrayActive);
    for (const obj of exteriorRemovable) obj.visible = !enabled;
    for (const obj of cutawayOnly) obj.visible = enabled || xrayActive;
  }

  function setXRay(enabled) {
    xrayActive = enabled;
    hearth.crown.near.visible=!(enabled || boilerCutawayActive);
    hearth.near.visible=!(enabled || boilerCutawayActive);
    for (const m of xrayTargets) {
      m.material = enabled ? mats.xrayShell : origMaterials.get(m);
      m.castShadow = castsSolidShadow(m);
    }
    for (const obj of cutawayOnly) obj.visible = boilerCutawayActive || enabled;
  }

  // Initialize to exterior mode cleanly
  setBoilerCutaway(false);

  function update(dt, elapsed, telemetry, articulation, thermoOverlay, cabInterior=false, focus, cabWindowView=cabInterior) {
    for (const sheet of cabGuards) sheet.visible = !boilerCutawayActive || cabWindowView;
    for (const [mesh, metal] of guardMaterials) mesh.material = xrayActive && !cabWindowView ? mats.xrayShell : metal;
    hearth.root.visible=boilerCutawayActive || xrayActive || Boolean(telemetry.cab?.door);
    hearth.crown.setSection(boilerCutawayActive || xrayActive, focus === 'plug-film');
    hearth.ring.visible = focus !== 'plug-film';
    bank.visible = focus !== 'exhaust';
    const joint = focus === 'joint' || focus === 'joint-slide';
    liveSteamPipe.ballStart.material = liveSteamPipe.ballEnd.material = joint ? jointFinish : mats.smokeboxGraphite;
    liveSteamPipe.outerSleeve.material = joint ? jointFinish : mats.castSteel;
    liveSteamPipe.gland.material = liveSteamPipe.innerTube.material = joint ? slideFinish : mats.smokeboxGraphite;
    // Update articulated ball-joint live & exhaust pipes every frame!
    placeTelescopic(liveSteamPipe, articulation.livePipe.start, articulation.livePipe.end);
    placeTelescopic(exhaustSteamPipe, articulation.exhaustPipe.start, articulation.exhaustPipe.end);

    // Spin mechanical coal stoker auger screw proportional to firing rate!
    if (telemetry.speedMs !== 0) hearth.screw.rotation.x += dt * telemetry.stokerSpeed * 2.6;

    // Flickering firebox embers & dynamic warm light proportional to draft-fanned fire intensity
    const flicker =
      0.86 +
      0.14 * Math.sin(elapsed * 19.3) * Math.cos(elapsed * 11.7) +
      0.06 * Math.sin(elapsed * 37.1);
    const fire = telemetry.fireIntensity * flicker;
    mats.coalBed.emissiveIntensity = .48 + fire * .86;
    fireboxLight.intensity = (boilerCutawayActive || xrayActive ? 3.4 : 0.1) * fire;
    // Steel floor and backhead screen the crew from the ashpan and hearth.
    const exposeFire=boilerCutawayActive||xrayActive;
    fireboxLight.visible=exposeFire&&(!cabInterior||telemetry.cab?.door);
    ashpanGlowLight.visible=exposeFire&&!cabInterior;
    ashpanGlowLight.intensity = 0.85 * fire;

    // Superheater glow intensity boosts with steam temp & thermo overlay
    mats.superheaterPipe.emissiveIntensity = thermoOverlay ? 1.55 : 0.35 + 0.45 * fire;

    // Gently ripple water surface inside cutaway boiler!
    const level=telemetry.lessonWaterY ?? serviceLevel+((telemetry.cab?.water ?? .59)-.59)*.4;
    const leavingFilm=filmActive && telemetry.lessonTime===undefined;
    filmActive=telemetry.lessonTime!==undefined;
    if(hearth.root.visible || hearthExposed || leavingFilm)hearth.crown.update(level,telemetry.lessonTime);
    hearthExposed=hearth.root.visible;
    hearth.fire.material.uniforms.clock.value=telemetry.lessonTime ?? elapsed;
    hearth.jets(telemetry.lessonTime ?? elapsed,hearth.root.visible && (telemetry.cab?.jets ?? true),telemetry.stokerSpeed>0);
    if (internalsGroup.visible || leavingFilm) {
      const lift=level-B.waterLevelY;
      waterMesh.position.y=B.waterLevelY+lift;
      waterSidePlane.position.y=B.waterLevelY-waterBathH*.5+lift*.5;
      waterSidePlane.scale.y=1+lift/waterBathH;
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
    root, internalsGroup, waterMesh, waterSidePlane,
    generator, setBoilerCutaway,
    setXRay,
    update
  };
}
