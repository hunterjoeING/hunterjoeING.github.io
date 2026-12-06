import test from 'node:test';
import assert from 'node:assert/strict';

import { NIMITZ_SPECS, angledToWorld, worldToAngled } from '../nz-data.js';
import {
  SEQUENCE_DURATION,
  INITIAL_TRANSITION_COOLDOWN_S,
  INTER_OP_COOLDOWN_S,
  computeExplainerFrame,
  createDeckOpsController,
  evaluateDeckContact,
  createFlightSim
} from '../nz-physics.js';

test('angledToWorld and worldToAngled are exact inverses', () => {
  const w = angledToWorld(66.0, -3.5, 4.2);
  const back = worldToAngled(w.x, w.y, w.z);
  assert.ok(Math.abs(back.s - 66.0) < 1e-6);
  assert.ok(Math.abs(back.lateral - (-3.5)) < 1e-6);
  assert.ok(Math.abs(back.h - 4.2) < 1e-6);
});

test('catapult explainer sequence accelerates F-14 from 0 to ~165 kt across 94.5 m stroke', () => {
  const start = computeExplainerFrame('catapult', 0.5);
  assert.equal(start.telemetry.speedKt, 0);
  assert.ok(start.machinery.jbdAngleRad > 0);
  assert.equal(start.aircraft.visible, true);

  const mid = computeExplainerFrame('catapult', 4.3);
  assert.ok(mid.telemetry.speedKt > 60 && mid.telemetry.speedKt < 150);
  assert.ok(mid.machinery.catPistonProgress > 0.2);
  assert.ok(mid.machinery.steamIntensity > 0.8);

  const airborne = computeExplainerFrame('catapult', 6.5);
  assert.ok(airborne.aircraft.y > NIMITZ_SPECS.hull.deckY + NIMITZ_SPECS.f14.gearHeightM + 2);

  const cleared = computeExplainerFrame('catapult', 10.5);
  assert.equal(cleared.aircraft.visible, false);
  assert.equal(cleared.machinery.jbdAngleRad, 0);
  assert.equal(cleared.machinery.steamIntensity, 0);
});

test('arresting explainer sequence catches Wire 3, releases, taxis clear, and despawns', () => {
  const approach = computeExplainerFrame('arresting', 1.5);
  assert.equal(approach.machinery.caughtWireIndex, -1);
  assert.ok(approach.aircraft.y > NIMITZ_SPECS.hull.deckY + 5);
  assert.equal(approach.aircraft.visible, true);

  const arrest = computeExplainerFrame('arresting', 5.0);
  assert.equal(arrest.machinery.caughtWireIndex, 2); // Wire 3 (0-indexed)
  assert.ok(arrest.machinery.wireTipWorld !== null);
  assert.ok(arrest.machinery.hydraulicStroke > 0.3);
  assert.ok(arrest.telemetry.gLoad > 2.0);

  const released = computeExplainerFrame('arresting', 7.8);
  assert.equal(released.machinery.caughtWireIndex, -1);
  assert.equal(released.aircraft.visible, true);

  const taxi = computeExplainerFrame('arresting', 10.5);
  assert.equal(taxi.aircraft.visible, true);
  assert.equal(taxi.machinery.caughtWireIndex, -1);
  const angledPos = worldToAngled(taxi.aircraft.x, taxi.aircraft.y, taxi.aircraft.z);
  assert.ok(angledPos.lateral > 12.0, `Expected landed F-14 to taxi starboard clear of angled deck, got lateral=${angledPos.lateral}`);
  assert.ok(taxi.aircraft.sweepDeg > 40, 'Expected wings to sweep back during deck taxi');

  const cleared = computeExplainerFrame('arresting', 11.7);
  assert.equal(cleared.aircraft.visible, false);
});

test('createDeckOpsController runs 3 seamless F-14D jets with 5-phase Shooter, 75° oversweep, and Elev 1/2 sync (zero popping)', () => {
  const ops = createDeckOpsController({ initialCycleTime: 12.2 });
  const f0 = ops.getFrame();
  assert.equal(f0.aircraftList.length, 3);
  assert.equal(f0.deckOps.phase, 'active');
  // Every jet stays continuously visible (no visible spawn/despawn!)
  for (const ac of f0.aircraftList) {
    assert.equal(ac.visible, true);
  }
  assert.equal(f0.machinery.shooterPhase, 'hookup');

  // Step through Shooter 5-phase sequence: hookup -> runup -> salute -> launch_pose -> fire
  const fRunup = ops.step(2.0); // t = 14.2
  assert.equal(fRunup.machinery.shooterPhase, 'runup');
  assert.ok(fRunup.machinery.jbdAngleRad > 0.5);
  assert.ok(fRunup.machinery.steamIntensity > 0.25);

  const fSalute = ops.step(2.0); // t = 16.2
  assert.equal(fSalute.machinery.shooterPhase, 'salute');

  const fPose = ops.step(1.0); // t = 17.2
  assert.equal(fPose.machinery.shooterPhase, 'launch_pose');

  const fFire = ops.step(1.2); // t = 18.4 (mid catapult stroke)
  assert.equal(fFire.machinery.shooterPhase, 'fire');
  assert.ok(fFire.machinery.catPistonProgress > 0.1);
  assert.ok(fFire.telemetry.speedKt > 40);

  // Trigger arresting sequence -> verify Wire 3 catch, 75° oversweep, taxi to Elev 2, descent to hangar
  const fApp = ops.triggerSequence('arresting');
  assert.equal(fApp.sequenceId, 'arresting');
  assert.equal(fApp.jets[0].stage, 'final_approach');

  const fWire = ops.step(5.0); // t = 40.2 -> Wire 3 catch
  assert.equal(fWire.machinery.caughtWireIndex, 2);
  assert.ok(fWire.machinery.hydraulicStroke > 0.1);

  const fOversweep = ops.step(4.0); // t = 44.2 -> 75° oversweep!
  assert.ok(fOversweep.jets[0].aircraft.sweepDeg >= 72, `Expected 75° oversweep, got ${fOversweep.jets[0].aircraft.sweepDeg}`);

  const fTaxiElev2 = ops.step(4.5); // t = 48.7 -> Yellow Shirt marshaling onto Elevator 2
  assert.equal(fTaxiElev2.jets[0].stage, 'taxi_to_elev2');
  assert.equal(fTaxiElev2.machinery.marshalActive, true);
  assert.ok(fTaxiElev2.machinery.elev2T > 0.5);

  const fElevDown = ops.step(6.5); // t = 55.2 -> lowering into hangar deck!
  assert.equal(fElevDown.jets[0].stage, 'elev2_down');
  assert.ok(fElevDown.jets[0].aircraft.y < NIMITZ_SPECS.hull.deckY);
  assert.ok(fElevDown.machinery.elev2T < 0.2);

  // Verify across full 60s cycle that no two jets ever occupy Cat 1 or Angled Deck simultaneously
  const scan = createDeckOpsController({ initialCycleTime: 0 });
  for (let i = 0; i < 120; i++) {
    const fr = scan.step(0.5);
    const onCat = fr.jets.filter((j) => j.stage.startsWith('cat_')).length;
    const onWire = fr.jets.filter((j) => j.stage === 'touchdown' || j.stage === 'arresting').length;
    assert.ok(onCat <= 1, `Multiple jets on Cat 1 at t=${fr.t}`);
    assert.ok(onWire <= 1, `Multiple jets on arresting wires at t=${fr.t}`);
    for (const ac of fr.aircraftList) {
      assert.equal(ac.visible, true);
    }
  }
});

test('evaluateDeckContact accurately grades OK 3-WIRE, FAIR 1-WIRE, BOLTER, and RAMP STRIKE', () => {
  const w3 = evaluateDeckContact({
    s: 66.5, lateral: 1.2, h: 0.1, hookTipS: 66.2, hookDown: true, sinkFpm: -650, ballNorm: 0.1
  });
  assert.equal(w3.status, 'wire_caught');
  assert.equal(w3.wireIndex, 2);
  assert.equal(w3.grade, 'OK 3-WIRE');

  const w1 = evaluateDeckContact({
    s: 43.0, lateral: 0.5, h: 0.1, hookTipS: 42.3, hookDown: true, sinkFpm: -700, ballNorm: -0.3
  });
  assert.equal(w1.status, 'wire_caught');
  assert.equal(w1.wireIndex, 0);
  assert.equal(w1.grade, 'FAIR 1-WIRE');

  const bolter = evaluateDeckContact({
    s: 92.0, lateral: 0.0, h: 0.1, hookTipS: 92.0, hookDown: true, sinkFpm: -500, ballNorm: 0.5
  });
  assert.equal(bolter.status, 'bolter');
  assert.ok(bolter.grade.includes('BOLTER'));

  const ramp = evaluateDeckContact({
    s: 2.0, lateral: 0.0, h: -1.5, hookTipS: 2.0, hookDown: true, sinkFpm: -900, ballNorm: -1.0
  });
  assert.equal(ramp.status, 'ramp_strike');
});

test('createFlightSim spawns ~1.3–1.4 km behind carrier and supports catapult launch transition', () => {
  const sim = createFlightSim();
  const s0 = sim.getSnapshot();
  assert.equal(s0.phase, 'approach');
  assert.ok(s0.hud.distToWire3M > 1200 && s0.hud.distToWire3M < 1500);
  assert.ok(Math.abs(s0.hud.ballNorm) < 0.25);

  // Prepare & launch from Catapult 1
  sim.prepareCatapult();
  assert.equal(sim.getSnapshot().phase, 'catapult_ready');
  assert.equal(sim.triggerCatapultLaunch(), true);
  assert.equal(sim.getSnapshot().phase, 'catapult_launch');

  // Step through full 2.2s launch stroke
  for (let i = 0; i < 60; i++) sim.step(0.04, {});
  const launched = sim.getSnapshot();
  assert.equal(launched.phase, 'airborne');
  assert.ok(launched.hud.speedKt >= 150);
});
