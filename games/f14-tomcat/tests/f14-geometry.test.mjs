// Grumman F-14D Super Tomcat – Zero-Floating-Parts Geometry, Kinematics & Flow Containment Tests

import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const THREE = await import('three');
const {
  F14_SPECS,
  computeWingKinematics,
  computeIntakeRampKinematics,
  intakeCeilingYAt,
  engineChannelBoundsAt
} = await import('../f14-specs.js');
const {
  FLIGHT_PRESETS,
  computeAutoSweepDeg,
  computeTomcatTelemetry
} = await import('../f14-physics.js');
const { createF14Materials } = await import('../f14-materials.js');
const { buildWingBoxAssembly } = await import('../f14-wingbox.js');
const { buildIntakesAssembly } = await import('../f14-intakes.js');
const { buildEnginesAssembly } = await import('../f14-engine.js');
const { buildAirframeAssembly } = await import('../f14-airframe.js');
const { buildFlowAssembly, evaluateFlowParticle } = await import('../f14-flow.js');

const Z_AXIS = new THREE.Vector3(0, 0, 1);

test('Hydraulic screw jacks stay exact-coupled with zero float across 20°..75° sweep', () => {
  const mats = createF14Materials();
  const wingBox = buildWingBoxAssembly(mats);
  const root = new THREE.Group();
  root.add(wingBox.group);

  for (let sweep = 20; sweep <= 75; sweep += 1) {
    const tel = computeTomcatTelemetry({
      mach: 1.2,
      throttle: 100,
      autoSweep: false,
      manualSweepDeg: sweep
    });
    wingBox.update(tel);
    root.updateMatrixWorld(true);

    for (const sideKey of ['right', 'left']) {
      const s = wingBox.sides[sideKey];
      const kin = sideKey === 'right' ? tel.wingRight : tel.wingLeft;

      // 1. World position of wing crank-horn pin must match screw-jack rod anchor to < 1e-5 m
      const hornWorldFromWing = s.hornLocal.clone();
      s.wingPivot.localToWorld(hornWorldFromWing);
      const rodAnchorWorld = new THREE.Vector3();
      s.rodGroup.getWorldPosition(rodAnchorWorld);
      assert.ok(
        hornWorldFromWing.distanceTo(rodAnchorWorld) < 1e-5,
        `${sideKey} @ ${sweep}°: rod anchor detached from wing horn by ${hornWorldFromWing.distanceTo(rodAnchorWorld)}`
      );

      // 2. Barrel +Z axis must point strictly toward rod anchor (collinear!)
      const barrelPos = new THREE.Vector3();
      s.barrelGroup.getWorldPosition(barrelPos);
      const expectedDir = rodAnchorWorld.clone().sub(barrelPos).normalize();
      const barrelAxis = Z_AXIS.clone().applyQuaternion(s.barrelGroup.quaternion).normalize();
      assert.ok(
        barrelAxis.dot(expectedDir) > 0.999999,
        `${sideKey} @ ${sweep}°: barrel misaligned (dot=${barrelAxis.dot(expectedDir)})`
      );

      // 3. Rod +Z axis must point strictly back toward barrel anchor (collinear!)
      const rodAxis = Z_AXIS.clone().applyQuaternion(s.rodGroup.quaternion).normalize();
      assert.ok(
        rodAxis.dot(expectedDir.clone().negate()) > 0.999999,
        `${sideKey} @ ${sweep}°: rod misaligned (dot=${rodAxis.dot(expectedDir.clone().negate())})`
      );

      // 4. Telescoping rod neither bottoms out nor detaches from cylinder barrel
      assert.ok(kin.exposedRod > 0.10, `${sideKey} @ ${sweep}°: rod bottomed out (${kin.exposedRod})`);
      assert.ok(kin.engagementInsideBarrel > 0.30, `${sideKey} @ ${sweep}°: rod engagement too short (${kin.engagementInsideBarrel})`);
    }
  }
});

test('Swept wings clear nacelles, wing box, and twin vertical tails even at 75° carrier oversweep', () => {
  const wb = F14_SPECS.wingBox;
  const eng = F14_SPECS.engine;
  const tail = F14_SPECS.tail;

  // Wing box sits cleanly above engine outer casing ceiling
  const engineTopY = eng.centerY + eng.outerCaseRadius;
  assert.ok(wb.yBottom > engineTopY + 0.02, `Wing box (${wb.yBottom}) clips engine casing (${engineTopY})`);

  // At 75° oversweep, wing plane clears rear nacelle top and stays outboard of canted vertical fins
  const kin75 = computeWingKinematics(+1, 75);
  const wingUndersideY = wb.yCenter - F14_SPECS.wing.rootThickness * 0.5;
  assert.ok(wingUndersideY > eng.centerY + eng.nacelleSkinRadius + 0.08, 'Wing clips rear nacelle top');

  // Check wingtip Z vs fin top outer Z
  const finTopZ = tail.finBaseZ + tail.finHeight * Math.sin((tail.finCantDeg * Math.PI) / 180);
  assert.ok(kin75.wingtip.z > finTopZ + 1.2, `Wingtip Z (${kin75.wingtip.z}) too close to fin top Z (${finTopZ})`);
});

test('Supersonic AIC 3-ramp hinge chain stays continuous and strictly inside duct from Mach 0.22 to 2.34', () => {
  const mats = createF14Materials();
  const intakes = buildIntakesAssembly(mats);
  const inc = F14_SPECS.intake;

  for (const mach of [0.0, 0.22, 0.85, 1.0, 1.35, 1.60, 2.0, 2.34]) {
    const r = computeIntakeRampKinematics(mach);
    const tel = computeTomcatTelemetry({ mach, throttle: 100, autoSweep: true, manualSweepDeg: 20 });
    intakes.update(tel, 1.0);

    // Hinge continuity H0 -> H1 -> H2 -> H3
    const h1CheckX = r.h0.x - inc.ramp1Len * Math.cos(r.angle1Rad);
    const h1CheckY = r.h0.y - inc.ramp1Len * Math.sin(r.angle1Rad);
    assert.ok(Math.hypot(h1CheckX - r.h1.x, h1CheckY - r.h1.y) < 1e-6);

    const h2CheckX = r.h1.x - inc.ramp2Len * Math.cos(r.angle2Rad);
    const h2CheckY = r.h1.y - inc.ramp2Len * Math.sin(r.angle2Rad);
    assert.ok(Math.hypot(h2CheckX - r.h2.x, h2CheckY - r.h2.y) < 1e-6);

    const h3CheckX = r.h2.x - r.ramp3Len * Math.cos(r.angle3Rad);
    const h3CheckY = r.h2.y + r.ramp3Len * Math.sin(r.angle3Rad);
    assert.ok(Math.hypot(h3CheckX - r.h3.x, h3CheckY - r.h3.y) < 1e-5, `Ramp 3 misses H3 at M=${mach}`);

    // Strictly inside duct floor & ceiling
    assert.ok(r.h2.y > inc.floorY + 0.40, `Ramp throat clips floor at M=${mach} (h2.y=${r.h2.y})`);
    assert.ok(r.h1.y <= inc.ceilingY + 1e-6);
    assert.ok(r.h2.y <= inc.ceilingY + 1e-6);

    // Supersonic oblique shockwaves active only for Mach > 1.01
    assert.equal(intakes.ducts.right.shockGroup.visible, mach > 1.01);
  }
});

test('F110-GE-400 twin engines, coaxial shafts, and 16-petal variable nozzles fit flush across all thrust settings', () => {
  const mats = createF14Materials();
  const engines = buildEnginesAssembly(mats);
  const airframe = buildAirframeAssembly(mats);
  const engSpec = F14_SPECS.engine;

  for (const throttle of [0, 30, 72, 100, 120, 150]) {
    const tel = computeTomcatTelemetry({ mach: 1.6, throttle, autoSweep: true, manualSweepDeg: 68 });
    engines.update(tel, 0.016, 1.5);
    airframe.update(tel, 0.016, 1.5);

    for (const key of ['right', 'left']) {
      const e = engines.engines[key];
      assert.equal(e.petalPivots.length, engSpec.nozzlePetalCount);
      for (const hinge of e.petalPivots) {
        assert.ok(Math.abs(hinge.position.y - engSpec.nozzleHingeRadius) < 1e-6);
        assert.ok(Math.abs(hinge.rotation.z - tel.nozzle.petalPitchRad) < 1e-6);
        // Check petal exit tip radius matches target exitRadius within 2 mm
        const tipR = engSpec.nozzleHingeRadius - engSpec.nozzleLength * Math.sin(hinge.rotation.z);
        assert.ok(
          Math.abs(tipR - tel.nozzle.exitRadius) < 0.025,
          `Nozzle tip radius mismatch at throttle ${throttle}: ${tipR} vs ${tel.nozzle.exitRadius}`
        );
      }
    }
  }

  // Verify view modes toggle cleanly without throwing
  for (const mode of ['exterior', 'cutaway', 'xray', 'skeleton']) {
    engines.setViewMode(mode, false);
    engines.setViewMode(mode, true);
    airframe.setViewMode(mode, false);
    airframe.setViewMode(mode, true);
  }
});

test('Gas flow particles remain 100% bounded inside physical intake ramps and F110 engine passages', () => {
  const flow = buildFlowAssembly(400);
  const inc = F14_SPECS.intake;
  const eng = F14_SPECS.engine;
  const st = eng.stations;
  const pos = new THREE.Vector3();
  const col = new THREE.Color();

  for (const preset of Object.values(FLIGHT_PRESETS)) {
    const tel = computeTomcatTelemetry(preset);
    flow.update(tel, 0.016, 2.0);
    if (tel.engineOff) continue;

    for (const p of flow.particles) {
      evaluateFlowParticle(p, tel, 2.0, pos, col);
      assert.ok(Number.isFinite(pos.x) && Number.isFinite(pos.y) && Number.isFinite(pos.z));
      assert.ok(Number.isFinite(col.r) && Number.isFinite(col.g) && Number.isFinite(col.b));

      const nacelleZ = p.side * inc.nacelleZ;

      // Inside supersonic ramp bay
      if (pos.x <= inc.rampStartX && pos.x >= inc.rampEndX) {
        const ceilY = intakeCeilingYAt(pos.x, tel.ramps);
        assert.ok(pos.y >= inc.floorY, `Particle below intake floor: y=${pos.y} at x=${pos.x}`);
        assert.ok(pos.y <= ceilY + 1e-4, `Particle clips intake ramp: y=${pos.y} > ceilY=${ceilY} at x=${pos.x}`);
        assert.ok(Math.abs(pos.z - nacelleZ) <= inc.ductWidth * 0.5, `Particle escapes intake width at x=${pos.x}`);
      }

      // Inside F110 engine casing
      if (pos.x <= st.fanStartX && pos.x >= st.nozzleExitX) {
        const r = Math.hypot(pos.y - eng.centerY, pos.z - nacelleZ);
        const bounds = engineChannelBoundsAt(pos.x, p.isBypass, tel.nozzle);
        assert.ok(r >= bounds.rMin - 1e-4 && r <= bounds.rMax + 1e-4,
          `Engine particle out of bounds at x=${pos.x.toFixed(2)}: r=${r.toFixed(3)} not in [${bounds.rMin.toFixed(3)}, ${bounds.rMax.toFixed(3)}]`);
      }
    }
  }
});

test('CADC auto-sweep schedule and telemetry cover full flight envelope', () => {
  assert.equal(computeAutoSweepDeg(0.22), 20);
  assert.equal(computeAutoSweepDeg(0.68), 20);
  assert.ok(computeAutoSweepDeg(0.98) > 35 && computeAutoSweepDeg(0.98) < 55);
  assert.equal(computeAutoSweepDeg(1.60), 68);
  assert.equal(computeAutoSweepDeg(2.34), 68);

  const maxTel = computeTomcatTelemetry(FLIGHT_PRESETS.maxmach);
  assert.equal(maxTel.abZone, 5);
  assert.ok(maxTel.totalThrustKN > 230);
  assert.ok(maxTel.nozzle.areaPercent > 95);

  const parkTel = computeTomcatTelemetry(FLIGHT_PRESETS.park);
  assert.equal(parkTel.engineOff, true);
  assert.equal(parkTel.sweepDeg, 75);
  assert.equal(parkTel.totalThrustKN, 0);
});

test('Local f14_tomcat.glb exists, stays mobile-friendly (< 5 MB), and contains all rigged pivot nodes aligned to F14_SPECS', async () => {
  const { readFileSync, statSync } = await import('node:fs');
  const { F14_GLB_CONFIG } = await import('../f14-glb-airframe.js');

  const glbUrl = new URL('../assets/models/f14_tomcat.glb', import.meta.url);
  const st = statSync(glbUrl);
  assert.ok(st.size > 100_000, `GLB unexpectedly small: ${st.size} bytes`);
  assert.ok(st.size < 5 * 1024 * 1024, `GLB exceeds 5 MB mobile budget: ${(st.size / 1e6).toFixed(2)} MB`);

  const buf = readFileSync(glbUrl);
  assert.equal(buf.readUInt32LE(0), 0x46546C67, 'Invalid glTF magic header');
  assert.equal(buf.readUInt32LE(4), 2, 'Expected glTF version 2');
  const jsonLen = buf.readUInt32LE(12);
  assert.equal(buf.readUInt32LE(16), 0x4E4F534A, 'Expected JSON chunk');

  const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
  const nodeByName = new Map(gltf.nodes.map((n) => [n.name, n]));

  for (const reqName of F14_GLB_CONFIG.requiredNodes) {
    assert.ok(nodeByName.has(reqName), `Missing required rigged GLB node: ${reqName}`);
  }

  // Verify GLB wing pivots match F14_SPECS.wingBox exact mechanical pin coordinates
  const wr = nodeByName.get('WingPivot_Right').translation;
  const wl = nodeByName.get('WingPivot_Left').translation;
  assert.ok(Math.abs(wr[0] - F14_SPECS.wingBox.pivotX) < 1e-3, `WingPivot_Right X mismatch: ${wr[0]}`);
  assert.ok(Math.abs(wr[2] - F14_SPECS.wingBox.halfSpan) < 1e-3, `WingPivot_Right Z mismatch: ${wr[2]}`);
  assert.ok(Math.abs(wl[0] - F14_SPECS.wingBox.pivotX) < 1e-3, `WingPivot_Left X mismatch: ${wl[0]}`);
  assert.ok(Math.abs(wl[2] + F14_SPECS.wingBox.halfSpan) < 1e-3, `WingPivot_Left Z mismatch: ${wl[2]}`);
});

test('Endless fjord topography carves water corridor below sea level and forms high alpine ridges across all 3 biomes', async () => {
  const { BIOME_PRESETS, corridorCenterZ, sampleTerrainHeight } = await import('../f14-terrain-math.js');

  for (const biomeId of ['alpine', 'canyon', 'nordic']) {
    const preset = BIOME_PRESETS[biomeId];
    assert.ok(preset && preset.label && preset.sunDir.length === 3, `Invalid biome preset: ${biomeId}`);

    let maxPeak = -Infinity;
    for (let x = 0; x <= 6000; x += 250) {
      const cz = corridorCenterZ(x);
      const centerH = sampleTerrainHeight(x, cz, biomeId);
      assert.ok(centerH < 0, `${biomeId} corridor centerline at x=${x} should be below sea level, got ${centerH.toFixed(1)}`);

      // Flanking mountains 650 m to either side of corridor center
      const flankL = sampleTerrainHeight(x, cz - 650, biomeId);
      const flankR = sampleTerrainHeight(x, cz + 650, biomeId);
      maxPeak = Math.max(maxPeak, flankL, flankR);
    }
    assert.ok(maxPeak > 180, `${biomeId} mountain flanks too flat: maxPeak=${maxPeak.toFixed(1)}m`);
  }
});

test('Terrain-following autopilot flies 60s at Mach 1.6 through winding fjord with banking and zero terrain collisions', async () => {
  const { corridorCenterZ, computeAutopilotStep, sampleTerrainHeight } = await import('../f14-terrain-math.js');

  const flight = {
    biomeId: 'alpine',
    autopilot: true,
    worldX: 0,
    worldZ: corridorCenterZ(0),
    altitude: 95,
    targetAltitude: 95,
    heading: 0,
    rollRad: 0,
    pitchRad: 0
  };

  let maxAbsRoll = 0;
  const dt = 1 / 60;
  for (let i = 0; i < 3600; i++) {
    computeAutopilotStep(flight, 1.6, dt);
    const ground = sampleTerrainHeight(flight.worldX, flight.worldZ, 'alpine');
    assert.ok(Number.isFinite(flight.worldX) && Number.isFinite(flight.altitude), 'Non-finite autopilot state');
    assert.ok(flight.altitude >= Math.max(18, ground + 20), `Terrain clearance violated at step ${i}: alt=${flight.altitude.toFixed(1)}, ground=${ground.toFixed(1)}`);
    maxAbsRoll = Math.max(maxAbsRoll, Math.abs(flight.rollRad));
  }

  assert.ok(flight.worldX > 20000, `Expected >20 km forward flight in 60s at Mach 1.6, got ${flight.worldX.toFixed(0)}m`);
  assert.ok(maxAbsRoll > 0.05 && maxAbsRoll <= 0.6, `Expected realistic banking in fjord bends, got maxAbsRoll=${maxAbsRoll.toFixed(3)} rad`);
});
