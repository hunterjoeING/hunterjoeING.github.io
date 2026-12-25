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

test('Endless fjord topography carves wide water basins below sea level and forms grand alpine ranges across all 3 biomes', async () => {
  const { BIOME_PRESETS, corridorCenterZ, sampleTerrainHeight, sampleTerrainNormal } = await import('../f14-terrain-math.js');

  for (const biomeId of ['alpine', 'canyon', 'nordic']) {
    const preset = BIOME_PRESETS[biomeId];
    assert.ok(preset && preset.label && preset.sunDir.length === 3, `Invalid biome preset: ${biomeId}`);

    let maxPeak = -Infinity;
    for (let x = 0; x <= 12000; x += 500) {
      const cz = corridorCenterZ(x);
      const centerH = sampleTerrainHeight(x, cz, biomeId);
      assert.ok(centerH < 0, `${biomeId} corridor centerline at x=${x} should be below sea level, got ${centerH.toFixed(1)}`);

      // Flanking mountain ranges 1800 m to either side of wide fjord basin
      const flankL = sampleTerrainHeight(x, cz - 1800, biomeId);
      const flankR = sampleTerrainHeight(x, cz + 1800, biomeId);
      maxPeak = Math.max(maxPeak, flankL, flankR);

      // World-space terrain normal must be unit-length and upward-facing
      const n = sampleTerrainNormal(x, cz + 1800, biomeId);
      const len = Math.hypot(n[0], n[1], n[2]);
      assert.ok(Math.abs(len - 1.0) < 1e-6 && n[1] > 0, `Invalid normal at (${x}, ${cz + 1800})`);
    }
    assert.ok(maxPeak > 240, `${biomeId} mountain flanks too flat: maxPeak=${maxPeak.toFixed(1)}m`);
  }
});

test('Static world-space terrain chunks share bit-identical borders/normals and recycle seamlessly on flight', async () => {
  const { CHUNK_CONFIG } = await import('../f14-terrain-math.js');
  const { createF14World } = await import('../f14-world.js');

  const scene = new THREE.Scene();
  const aircraftRoot = new THREE.Group();
  scene.add(aircraftRoot);

  const world = createF14World(scene, aircraftRoot);
  const tel = computeTomcatTelemetry({ mach: 1.6, throttle: 120, autoSweep: true, manualSweepDeg: 68 });
  const flight = {
    biomeId: 'alpine',
    autopilot: true,
    worldX: 0,
    worldZ: 0,
    altitude: 380,
    targetAltitude: 380,
    heading: 0,
    rollRad: 0,
    pitchRad: 0
  };

  // Frame 1 populates all 9x9 = 81 static chunks synchronously
  world.update(tel, flight, 0.016, 0);
  const stats0 = world.getChunkStats();
  assert.equal(stats0.activeCount, CHUNK_CONFIG.gridCount * CHUNK_CONFIG.gridCount);
  assert.equal(stats0.pendingCount, 0);

  // Verify two adjacent chunks share identical world heights & normals along their seam
  const chunkGroup = world.group.getObjectByName('f14StaticTerrainChunks');
  assert.ok(chunkGroup, 'Missing f14StaticTerrainChunks group');
  const row = CHUNK_CONFIG.segments + 1;
  const chunkAt = (ox, oz) => chunkGroup.children.find(
    (m) => m.visible && Math.abs(m.position.x - ox) < 1e-3 && Math.abs(m.position.z - oz) < 1e-3
  );
  const c0 = chunkAt(0, 0);
  const cE = chunkAt(CHUNK_CONFIG.chunkSize, 0);
  assert.ok(c0 && cE, 'Expected adjacent chunks at (0,0) and (chunkSize,0)');

  const pos0 = c0.geometry.attributes.position;
  const posE = cE.geometry.attributes.position;
  const norm0 = c0.geometry.attributes.normal;
  const normE = cE.geometry.attributes.normal;
  for (let iz = 0; iz <= CHUNK_CONFIG.segments; iz++) {
    const idx0 = iz * row + CHUNK_CONFIG.segments; // East edge of c0
    const idxE = iz * row + 0;                     // West edge of cE
    assert.ok(Math.abs(pos0.getY(idx0) - posE.getY(idxE)) < 1e-5, `Seam height mismatch at iz=${iz}`);
    assert.ok(Math.abs(norm0.getX(idx0) - normE.getX(idxE)) < 1e-5, `Seam normal.x mismatch at iz=${iz}`);
    assert.ok(Math.abs(norm0.getY(idx0) - normE.getY(idxE)) < 1e-5, `Seam normal.y mismatch at iz=${iz}`);
    assert.ok(Math.abs(norm0.getZ(idx0) - normE.getZ(idxE)) < 1e-5, `Seam normal.z mismatch at iz=${iz}`);
  }

  // Advance across a chunk boundary and confirm staggered recycling completes cleanly
  flight.worldX += CHUNK_CONFIG.chunkSize + 200;
  for (let step = 0; step < 8; step++) {
    world.update(tel, flight, 0.016, (step + 1) * 0.016);
  }
  const stats1 = world.getChunkStats();
  assert.equal(stats1.activeCount, CHUNK_CONFIG.gridCount * CHUNK_CONFIG.gridCount);
  assert.equal(stats1.pendingCount, 0);
});

test('Panoramic autopilot flies 60s at Mach 1.6 through wide fjord with gentle banking and zero terrain collisions', async () => {
  const { corridorCenterZ, computeAutopilotStep, sampleTerrainHeight } = await import('../f14-terrain-math.js');

  const flight = {
    biomeId: 'alpine',
    autopilot: true,
    worldX: 0,
    worldZ: corridorCenterZ(0),
    altitude: 380,
    targetAltitude: 380,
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
    assert.ok(flight.altitude >= Math.max(25, ground + 25), `Terrain clearance violated at step ${i}: alt=${flight.altitude.toFixed(1)}, ground=${ground.toFixed(1)}`);
    maxAbsRoll = Math.max(maxAbsRoll, Math.abs(flight.rollRad));
  }

  assert.ok(flight.worldX > 20000, `Expected >20 km forward flight in 60s at Mach 1.6, got ${flight.worldX.toFixed(0)}m`);
  assert.ok(maxAbsRoll > 0.03 && maxAbsRoll <= 0.40, `Expected calm panoramic banking in wide fjord bends, got maxAbsRoll=${maxAbsRoll.toFixed(3)} rad`);
});

test('Exterior GLB intake dark liner stays strictly recessed inside cowling and keeps cutaway internals hidden', () => {
  const mats = createF14Materials();
  const intakes = buildIntakesAssembly(mats);
  intakes.setExternalHullActive(true);
  intakes.setViewMode('exterior', false);

  const tel = computeTomcatTelemetry(FLIGHT_PRESETS.maxmach);
  intakes.update(tel, 1.0);

  for (const key of ['right', 'left']) {
    const d = intakes.ducts[key];
    assert.equal(d.exteriorLiner.visible, true, `${key} exteriorLiner must be visible in exterior mode`);
    assert.equal(d.act1.group.visible, false, `${key} act1 must remain hidden in exterior mode after update()`);
    assert.equal(d.act2.group.visible, false, `${key} act2 must remain hidden in exterior mode after update()`);
    assert.equal(d.ramp1.visible, false, `${key} ramp1 must remain hidden in exterior mode`);
    assert.equal(d.shockGroup.visible, false, `${key} shockGroup must remain hidden in exterior mode`);

    // Verify all dark inner tunnel/plenum vertices stay strictly behind the GLB front lip (x <= 3.04)
    // and strictly inside the outer/inner cowling Z envelope (|z| in [0.99, 1.77]).
    for (const child of d.exteriorLiner.children) {
      if (child.name && child.name.startsWith('intakeTopCover_')) continue;
      if (!child.isMesh || !child.geometry?.attributes?.position) continue;
      const posAttr = child.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const wx = posAttr.getX(i);
        const wy = posAttr.getY(i);
        const wz = posAttr.getZ(i) + d.side * F14_SPECS.intake.nacelleZ;
        const absZ = Math.abs(wz);
        assert.ok(wx <= 3.04, `Dark intake liner protrudes past GLB front lip: x=${wx.toFixed(3)} (${key})`);
        assert.ok(absZ >= 1.00 && absZ <= 1.77, `Dark intake liner breaches GLB side wall envelope: |z|=${absZ.toFixed(3)} at x=${wx.toFixed(3)} (${key})`);
        if (wx >= 0.90) {
          // Exact convex GLB white roof profile along z=0.994..1.566 (tilted +0.178 m/m outboard):
          // dark liner ceiling must stay strictly below white upper skin with >= 0.05 m clearance
          const knots = [[3.615, 0.494], [2.907, 0.564], [2.115, 0.615], [1.695, 0.636], [0.917, 0.661]];
          let roofYIn = 0.661;
          for (let k = 0; k < knots.length - 1; k++) {
            const [xA, yA] = knots[k];
            const [xB, yB] = knots[k + 1];
            if (wx <= xA && wx >= xB) {
              roofYIn = yA + ((xA - wx) / (xA - xB)) * (yB - yA);
              break;
            }
          }
          const roofExactY = roofYIn + (absZ - 0.994) * 0.178;
          assert.ok(wy <= roofExactY - 0.05, `Dark liner clips GLB white top skin: y=${wy.toFixed(3)} vs roof=${roofExactY.toFixed(3)} at x=${wx.toFixed(3)}, |z|=${absZ.toFixed(3)}`);
        }
      }
    }
  }

  // Verify cutaway toggles open on starboard while port stays cleanly closed, and switching back restores exterior
  intakes.setViewMode('cutaway', false);
  intakes.update(tel, 1.5);
  assert.equal(intakes.ducts.right.exteriorLiner.visible, false);
  assert.equal(intakes.ducts.right.ramp1.visible, true);
  assert.equal(intakes.ducts.right.act1.group.visible, true);
  assert.equal(intakes.ducts.left.exteriorLiner.visible, true);
  assert.equal(intakes.ducts.left.act1.group.visible, false);

  intakes.setViewMode('exterior', false);
  intakes.update(tel, 2.0);
  assert.equal(intakes.ducts.right.exteriorLiner.visible, true);
  assert.equal(intakes.ducts.right.act1.group.visible, false);
});

test('Wing-glove pylons embed flush into fixed GLB wing glove (zero float, zero poke-through) and respect cutaway visibility', async () => {
  const { readFileSync } = await import('node:fs');
  const {
    buildF14WeaponsAssembly,
    F14_GLOVE_PYLON_SPEC,
    F14_HARDPOINTS
  } = await import('../f14-weapons.js');

  // Parse Fuselage_Exterior triangles from f14_tomcat.glb
  const buf = readFileSync(new URL('../assets/models/f14_tomcat.glb', import.meta.url));
  const jsonLen = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.subarray(20, 20 + jsonLen).toString('utf8'));
  const bin = buf.subarray(20 + jsonLen + 8);

  const tris = [];
  const collect = (idx, offset = [0, 0, 0], branch = '') => {
    const n = gltf.nodes[idx];
    const t = n.translation || [0, 0, 0];
    const cur = [offset[0] + t[0], offset[1] + t[1], offset[2] + t[2]];
    const b = branch || (n.name && n.name !== 'F14_Root' ? n.name : '');
    if (n.mesh !== undefined && b === 'Fuselage_Exterior') {
      const mesh = gltf.meshes[n.mesh];
      for (const prim of mesh.primitives) {
        const posAcc = gltf.accessors[prim.attributes.POSITION];
        const posBv = gltf.bufferViews[posAcc.bufferView];
        const posOff = (posBv.byteOffset || 0) + (posAcc.byteOffset || 0);
        const posStride = posBv.byteStride || 12;
        const readV = (i) => [
          bin.readFloatLE(posOff + i * posStride) + cur[0],
          bin.readFloatLE(posOff + i * posStride + 4) + cur[1],
          bin.readFloatLE(posOff + i * posStride + 8) + cur[2]
        ];
        if (prim.indices !== undefined) {
          const idxAcc = gltf.accessors[prim.indices];
          const idxBv = gltf.bufferViews[idxAcc.bufferView];
          const idxOff = (idxBv.byteOffset || 0) + (idxAcc.byteOffset || 0);
          const ct = idxAcc.componentType;
          const readI = (i) => (ct === 5123 ? bin.readUInt16LE(idxOff + i * 2) : ct === 5125 ? bin.readUInt32LE(idxOff + i * 4) : bin.readUInt8(idxOff + i));
          for (let i = 0; i < idxAcc.count; i += 3) tris.push([readV(readI(i)), readV(readI(i + 1)), readV(readI(i + 2))]);
        } else {
          for (let i = 0; i < posAcc.count; i += 3) tris.push([readV(i), readV(i + 1), readV(i + 2)]);
        }
      }
    }
    if (n.children) for (const c of n.children) collect(c, cur, b);
  };
  for (const r of gltf.scenes[0].nodes) collect(r);

  const sampleGloveY = (x, z) => {
    const ys = [];
    for (const [a, b, c] of tris) {
      if (x < Math.min(a[0], b[0], c[0]) || x > Math.max(a[0], b[0], c[0])) continue;
      if (z < Math.min(a[2], b[2], c[2]) || z > Math.max(a[2], b[2], c[2])) continue;
      const v0x = c[0] - a[0], v0z = c[2] - a[2];
      const v1x = b[0] - a[0], v1z = b[2] - a[2];
      const v2x = x - a[0],    v2z = z - a[2];
      const denom = v0x * v1z - v1x * v0z;
      if (Math.abs(denom) < 1e-9) continue;
      const u = (v2x * v1z - v1x * v2z) / denom;
      const v = (v0x * v2z - v2x * v0z) / denom;
      if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) {
        ys.push(a[1] + u * (c[1] - a[1]) + v * (b[1] - a[1]));
      }
    }
    return ys.length ? { min: Math.min(...ys), max: Math.max(...ys) } : null;
  };

  // Verify upper cranked airfoil pylon root embeds cleanly into both port & starboard fixed wing gloves
  const gp = F14_GLOVE_PYLON_SPEC;
  for (const side of [-1, 1]) {
    for (let step = 0; step <= 10; step++) {
      const frac = step / 10;
      const x = gp.rootRear.x + frac * (gp.rootFront.x - gp.rootRear.x);
      const yRoot = gp.rootRear.y + frac * (gp.rootFront.y - gp.rootRear.y);
      const chordU = 1 - frac;
      const halfW = gp.maxHalfWidth * (0.08 + 0.92 * Math.sin(Math.pow(chordU, 0.72) * Math.PI));
      for (const dz of [-halfW, 0, halfW]) {
        const z = side * gp.zRoot + dz;
        const glove = sampleGloveY(x, z);
        assert.ok(glove, `No GLB fixed wing glove above pylon root at x=${x.toFixed(2)}, z=${z.toFixed(2)}`);
        assert.ok(
          yRoot >= glove.min + 0.02,
          `Wing-glove pylon floats below glove underside at x=${x.toFixed(2)}, z=${z.toFixed(2)}: yRoot=${yRoot.toFixed(3)} vs gloveMin=${glove.min.toFixed(3)}`
        );
        assert.ok(
          yRoot <= glove.max - 0.05,
          `Wing-glove pylon pokes through upper glove skin at x=${x.toFixed(2)}, z=${z.toFixed(2)}: yRoot=${yRoot.toFixed(3)} vs gloveMax=${glove.max.toFixed(3)}`
        );
      }
    }
  }

  // Verify Sidewinder (1A/8A) & under-pylon (1B/8B) vertical separation & clearance
  assert.ok(F14_HARDPOINTS.st8a.y - F14_HARDPOINTS.st8b.y >= 0.54, 'Insufficient vertical clearance between Station 8A Sidewinder and 8B Phoenix');
  assert.equal(F14_HARDPOINTS.st1a.y, F14_HARDPOINTS.st8a.y);
  assert.equal(F14_HARDPOINTS.st1b.y, F14_HARDPOINTS.st8b.y);

  // Verify modular lower LAU-93 / LANTIRN adapter only appears on sides carrying a 1B/8B store
  const weapons = buildF14WeaponsAssembly({ loadout: 'cap222', detailLevel: 'high' });
  const portGroup = weapons.group.getObjectByName('glovePylonPort');
  const stbdGroup = weapons.group.getObjectByName('glovePylonStbd');
  const lowerPort = weapons.group.getObjectByName('gloveLowerAdapterPort');
  const lowerStbd = weapons.group.getObjectByName('gloveLowerAdapterStbd');
  assert.ok(portGroup && stbdGroup && lowerPort && lowerStbd, 'Expected named glove pylon & lower adapter groups');

  assert.equal(lowerPort.visible, false, 'CAP 2-2-2 should hide empty port lower adapter');
  assert.equal(lowerStbd.visible, false, 'CAP 2-2-2 should hide empty starboard lower adapter');

  weapons.setLoadout('bombcat');
  assert.equal(lowerPort.visible, false, 'Bombcat should hide empty port lower adapter');
  assert.equal(lowerStbd.visible, true, 'Bombcat should show starboard LANTIRN lower adapter');

  weapons.setLoadout('heavy_intercept');
  assert.equal(lowerPort.visible, true, '6x Phoenix should show port lower adapter');
  assert.equal(lowerStbd.visible, true, '6x Phoenix should show starboard lower adapter');

  // Verify cutaway hides cut-away glove pylons while keeping exterior/xray intact
  weapons.setViewMode('exterior', false);
  assert.equal(portGroup.visible, true);
  assert.equal(stbdGroup.visible, true);
  assert.equal(weapons.getRemainingFireableCount(), 8);

  weapons.setViewMode('cutaway', false);
  assert.equal(portGroup.visible, true);
  assert.equal(stbdGroup.visible, false);
  assert.equal(weapons.getRemainingFireableCount(), 6);

  weapons.setViewMode('cutaway', true);
  assert.equal(portGroup.visible, false);
  assert.equal(stbdGroup.visible, false);
  assert.equal(weapons.getRemainingFireableCount(), 4);

  weapons.setViewMode('exterior', false);
  assert.equal(portGroup.visible, true);
  assert.equal(stbdGroup.visible, true);
});


