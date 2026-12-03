import { conveyorInspection } from './bb-stoker-view.js';
import { buildTourFlow } from './bb-tour-flow.js';
import { buildBrakes } from './bb-brake-rig.js';
import { buildCrewEffects } from './bb-crew-effects.js';
import { buildCabInstruments } from './bb-cab-instruments.js';
import { setSolidShadows } from './bb-shadows.js';
import { reflectionLayer } from './bb-river.js';
import * as THREE from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { solveEngineUnitKinematics } from './bb-kinematics.js';
import { createBigBoyMaterials } from './bb-materials.js';
import { instanceMoving } from './bb-geometry.js';
import { buildEngineUnit } from './bb-model-chassis.js';
import { buildTender } from './bb-model-tender.js';
import { buildServiceFlex } from './bb-service-flex.js';
import { buildFrontPilotAssembly } from './bb-model-front.js';
import { buildLamps } from './bb-lights.js';
import { buildWayside } from './bb-wayside.js';
import { buildDesert } from './bb-desert.js';
import { WATER_TOWER, stationOffset } from './bb-route.js';
import { buildTrackSystem } from './bb-track.js';
import { buildBogieTruck } from './bb-model-wheels.js';
import { buildBoilerAndSuperstructure } from './bb-model-boiler.js';
import { buildCab } from './bb-model-cab.js';
import { buildSteamFlow } from './bb-steam-flow.js';
import { BigBoyParticleSystem } from './bb-particles.js';
const { layout, wheels } = BIG_BOY_SPECS;
const frontParts = new Set(['articulated_chassis', 'cylinders_front', 'walschaerts_gear']);

export function buildBigBoy(scene, mats = createBigBoyMaterials()) {
  const desert = buildDesert(scene);
  const wayside = buildWayside(scene);
  const trackSys = buildTrackSystem(mats, false, scene);
  let yardTrack;
  scene.add(trackSys.group);

  const locoRoot = new THREE.Group();
  scene.add(locoRoot);

  // Both engine units share steelwork templates. Keep their distinct pivots
  // while submitting identical wheel centres and rod eyes in the same batch.
  const assemblies = new Map();
  function bindInstances(owner, pivots) {
    const id = owner.userData.partId;
    if (!assemblies.has(id)) assemblies.set(id, []);
    assemblies.get(id).push(...pivots);
  }
  // Rear 4-axle Engine Unit (rigidly attached to main frame, origin at world x = 0)
  const rearEngine = buildEngineUnit(layout.rearEngine, mats, 0, bindInstances);
  locoRoot.add(rearEngine.root);

  // Articulated Front 4-axle Engine Unit (pivots around hingeX = -0.70 m on curves!)
  const frontPivotGroup = new THREE.Group();
  frontPivotGroup.position.set(layout.hingeX, 0, 0);
  const frontEngine = buildEngineUnit(layout.frontEngine, mats, layout.hingeX, bindInstances);
  // Reset frontEngine.root.position.x since frontPivotGroup is already at hingeX
  frontEngine.root.position.x = 0;
  frontPivotGroup.add(frontEngine.root);

  // Front Pilot (Cowcatcher) & Boiler Bearer mounted on front articulated unit
  const frontPilot = buildFrontPilotAssembly(mats, layout.hingeX);
  frontPivotGroup.add(frontPilot);

  // Leading 2-axle truck mounted on front articulated unit at kingpinX
  const leadingTruck = buildBogieTruck(wheels.leadingRadius, layout.leadingTruck.axleOffsets, mats, 'articulated_chassis');
  leadingTruck.group.position.set(layout.leadingTruck.kingpinX - layout.hingeX, 0, 0);
  frontPivotGroup.add(leadingTruck.group);

  locoRoot.add(frontPivotGroup);

  // Trailing 2-axle truck under firebox & cab (pivots on rear frame)
  const trailingTruck = buildBogieTruck(wheels.trailingRadius, layout.trailingTruck.axleOffsets, mats, 'articulated_chassis');
  trailingTruck.group.position.set(layout.trailingTruck.kingpinX, 0, 0);
  locoRoot.add(trailingTruck.group);

  // The boiler and cab are fixed to the rear engine.
  const boilerSys = buildBoilerAndSuperstructure(mats);
  locoRoot.add(boilerSys.root);
  const cabShell = [];
  boilerSys.root.traverse(group => {
    if (group.userData.partId === 'cab_controls') group.traverse(mesh => {
      if (mesh.isMesh && !mesh.material.transparent) cabShell.push(mesh);
    });
  });
  let cabFirst = false;

  const serviceFlex = buildServiceFlex(locoRoot, mats);
  const tender = buildTender(mats);
  locoRoot.add(tender.root);
  bindInstances(leadingTruck.group, [...leadingTruck.wheelsets, ...trailingTruck.wheelsets]);
  const updates = [];
  for (const [id, pivots] of assemblies) {
    const layer = new THREE.Group();
    layer.userData.partId = id;
    locoRoot.add(layer);
    updates.push(instanceMoving(layer, pivots));
  }
  // Large painted masses, tyres and lamps read in the broken reflection.
  // Omit fine valve gear and fasteners from the half-resolution pass.
  const reflected = new Set([
    mats.boilerBlack,
    mats.smokeboxGraphite,
    mats.coal,
    mats.wheelTireSteel,
    mats.lettering,
    mats.headlightGlass,
    mats.markerGlass,
    mats.numberboard
  ]);
  locoRoot.traverse((o) => {
    if (o.isMesh && reflected.has(o.material)) o.layers.enable(reflectionLayer);
  });
  const applyBrakeRig = buildBrakes(mats, rearEngine.root, frontPivotGroup, tender, leadingTruck.group, trailingTruck.group);
  const instruments = buildCabInstruments(mats);
  locoRoot.add(instruments.root);
  instruments.root.visible = false;
  const crewEffects = buildCrewEffects(locoRoot, frontPivotGroup, mats);
  const { generator } = boilerSys;
  const setLamps = buildLamps(locoRoot, mats, tender.body);
  const steamFlow = buildSteamFlow(locoRoot);
  const tourFlow = buildTourFlow(locoRoot, steamFlow);
  const particleSys = new BigBoyParticleSystem(scene, mats, steamFlow);
  setSolidShadows(locoRoot);
  const hatchPoint = new THREE.Vector3();
  const shell = (id) => boilerSys.root.children.filter(o => (o.userData.assembly ?? o.userData.partId) === id);
  const fireLights=boilerSys.root.children.filter(o=>o.isPointLight);
  const firebox = shell('firebox_stoker');
  const cab = [...boilerSys.root.children.filter(o => o.userData.partId === 'cab_controls'), instruments.root];
  const pipes = [...shell('ball_joint_pipes'), ...serviceFlex.groups];
  const hidden = [...firebox, ...cab, boilerSys.internalsGroup, tender.coal,
    ...tender.root.children.filter(o=>o!==tender.body)];
  const vessel = boilerSys.root.children.filter(o => !hidden.includes(o) && !pipes.includes(o) && !o.isLight);
  const frame = [frontPivotGroup,rearEngine.root,trailingTruck.group];
  const rods = locoRoot.children.filter(o => o.userData.partId === 'walschaerts_gear');
  const wreckage = {vessel, hidden, frame, rods, pipes, looseAxle:[frontEngine.wheelsets[3]], bell:[crewEffects.bell], tender:[tender.root]};
  function buildWreckCab(parent) {
    const shell = buildCab(mats, [], [], true);
    parent.add(shell);
    setSolidShadows(shell);
    const panels = { roof: [], left: [], right: [], windows: [] };
    for (const panel of shell.children) {
      panel.visible = false;
      panels[panel.userData.assembly].push(panel);
    }
    return panels;
  }


  const inspectConveyor = conveyorInspection(locoRoot);
  function applyModes(state) {
    inspectConveyor(state.tourFocus === 'conveyor');
    setLamps(Boolean(state.lights && !(state.explosionWreck || state.xray || state.thermoOverlay || state.boilerCutaway || state.cylinderCutaway)));
    serviceFlex.setCutaway(state.boilerCutaway);
    boilerSys.setBoilerCutaway(state.boilerCutaway);
    boilerSys.setXRay(state.xray);
    tender.setMode(state.boilerCutaway, state.xray);
    rearEngine.setCylinderCutaway(state.cylinderCutaway);
    frontEngine.setCylinderCutaway(state.cylinderCutaway);

  }
  function update(simDt, elapsed, telemetry, articulation, state, wide = false) {
    // Solve exact kinematics for BOTH 4-axle engines (with 90° quartering & independent front/rear phase!)
    const rearKin = solveEngineUnitKinematics(layout.rearEngine, telemetry.rearCrankAngle, telemetry.cutoff);
    const frontKin = solveEngineUnitKinematics(layout.frontEngine, telemetry.frontCrankAngle, telemetry.cutoff);

    // Apply articulation yaw to Front Engine, Leading Truck & Trailing Truck!
    frontPivotGroup.rotation.y = articulation.frontYaw;
    serviceFlex.update(articulation.frontYaw);
    leadingTruck.group.rotation.y = articulation.leadingTruckYaw;
    trailingTruck.group.rotation.y = articulation.trailingTruckYaw;

    const leadPoint = articulation.trackPoint(layout.leadingTruck.kingpinX);
    const dx = leadPoint.x - layout.hingeX;
    const c = Math.cos(articulation.frontYaw), sn = Math.sin(articulation.frontYaw);
    leadingTruck.group.position.set(dx * c - leadPoint.z * sn, 0, dx * sn + leadPoint.z * c);
    const tailPoint = articulation.trackPoint(layout.trailingTruck.kingpinX);
    trailingTruck.group.position.set(tailPoint.x, 0, tailPoint.z);

    // Spin Leading & Trailing truck wheelsets proportionally to ground speed
    const leadRotDelta = -(telemetry.speedMs * simDt) / wheels.leadingRadius;
    const trailRotDelta = -(telemetry.speedMs * simDt) / wheels.trailingRadius;
    for (const ws of leadingTruck.wheelsets) ws.rotation.z += leadRotDelta;
    for (const ws of trailingTruck.wheelsets) ws.rotation.z += trailRotDelta;

    // Update all rods, Boxpok wheels, Walschaerts valve gears & cutaway cylinders!
    rearEngine.updateKinematics(rearKin, telemetry.cylinders.rearFront, telemetry.cylinders.rearRear, state.thermoOverlay);
    frontEngine.updateKinematics(frontKin, telemetry.cylinders.frontFront, telemetry.cylinders.frontRear, state.thermoOverlay);

    instruments.root.visible = Boolean(telemetry.cab?.door || state.explosionCab || state.cabVisible || state.boilerCutaway || state.xray);
    const prioritizeCab = Boolean(state.cabNear && !state.xray);
    if (cabFirst !== prioritizeCab) {
      cabFirst = prioritizeCab;
      // The solid backhead writes depth before the much larger boiler seen behind it.
      for (const mesh of cabShell) mesh.renderOrder = cabFirst ? -3 : 0;
    }
    instruments.highlight(state.explosionCab ?? (state.cabNear ? state.cabSelection : null));
    instruments.update(telemetry, state.lights);
    for (const sync of updates) sync();

    // Update Boiler cutaway water waves, Stoker auger, Firebox glow & Articulated Ball-Joint Steam Pipes!
    boilerSys.update(simDt, elapsed, telemetry, articulation, state.thermoOverlay, state.cabInterior, state.tourFocus, state.cabNear || state.cabInterior);

    if(state.explosionMode) for(const light of fireLights) light.visible=false;
    tender.update(simDt, telemetry.tenderSpeed ?? telemetry.speedMs, articulation, telemetry.stokerSpeed, state.rollerStand, telemetry.supplies, state.tourFocus==='tender');
    generator.update(simDt, state.tourFocus === 'generator', state.lights);
    tourFlow(simDt, state.tourFocus, articulation);

    applyBrakeRig(telemetry.brake, state.selectedPartId === 'air_brake');
    crewEffects(simDt, telemetry, state, articulation);

    // Update Dynamic Track Bed (bending rails/sleepers/ballast or Roller Test Stand)
    desert.update(articulation);
    const lit =
      state.lights && !(state.xray || state.thermoOverlay || state.boilerCutaway || state.cylinderCutaway);
    wayside.update(articulation, lit, wide);
    if (!state.explosionMode) {
      const parked = !state.rollerStand && !state.cabTourActive && Math.abs(telemetry.speedMs) < .025 &&
        Math.abs(stationOffset(articulation.distance, WATER_TOWER)) < layout.tender.length * 2;
      if (parked) tender.body.localToWorld(hatchPoint.set(layout.tender.waterHatches[0], layout.tender.waterDeckY + .05, 0));
      tender.setHatch(wayside.tower.update(simDt, parked, hatchPoint, telemetry.supplies));
    }
    if (telemetry.speedMs && !state.rollerStand) wayside.river.advance(simDt);
    if (wide && !yardTrack) {
      yardTrack = buildTrackSystem(mats, true, scene);
      scene.add(yardTrack.group);
    }
    const activeTrack = wide ? yardTrack : trackSys;
    if (trackSys.group.visible === wide) activeTrack.activate();
    trackSys.group.visible = !wide;
    if (yardTrack) yardTrack.group.visible = wide;
    activeTrack.update(simDt, telemetry.speedMs, articulation, state.rollerStand, wayside.siding.visible);

    // Update Soft-Sprite Dual-Stack Exhaust Plumes, Sparks & Thermodynamics Flow Particles
    if (state.explosionMode) particleSys.show(false);
    else particleSys.update(simDt, telemetry, articulation, {
      boilerCutaway: state.boilerCutaway,
      cylinderCutaway: state.cylinderCutaway,
      thermoOverlay: state.thermoOverlay,
      rollerStand: state.rollerStand, tourFocus: state.tourFocus
    });

  }
  function anchor(part, point) {
    point.fromArray(part.anchor);
    if (part.id === 'tender_supplies') {
      point.x -= layout.boiler.tenderFrontX;
      tender.body.localToWorld(point);
    } else if (frontParts.has(part.id)) {
      point.x -= layout.hingeX;
      frontPivotGroup.localToWorld(point);
    }
    return point;
  }
  return { get waterTowerMoving() { return wayside.tower.moving; }, cabAnchor: instruments.anchor, river: wayside.river,
    root: locoRoot, applyModes, anchor, update, wreckage, tenderSkin:tender.shell, wreckSite:{track:trackSys, desert, siding:wayside.siding}, buildWreckCab, syncMoving: () => updates.forEach(sync => sync()),
    visibleWater: [boilerSys.waterMesh, boilerSys.waterSidePlane],
    effectMaterials: { townRoofs:wayside.townRoofs, wheel:mats, spark: mats.sparkSpriteTex, metal: mats.smokeboxGraphite, steel: mats.castSteel, brass: mats.brass } };
}
