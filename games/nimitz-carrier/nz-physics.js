// USS Nimitz (CVN-68) – Pure Simulation, Explainer Sequences & Decoupled Carrier Flight/Deck Physics
// Zero Three.js dependencies -> 100% deterministic & unit-testable in Node.js

import {
  NIMITZ_SPECS,
  DEG2RAD,
  RAD2DEG,
  KT_TO_MS,
  MS_TO_KT,
  M_TO_FT,
  angledToWorld,
  worldToAngled
} from './nz-data.js';

export const SEQUENCE_DURATION = 12.0;
export const INITIAL_TRANSITION_COOLDOWN_S = 2.5;
export const INTER_OP_COOLDOWN_S = 18.0;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes world-space tip position of the F-14 arrestor hook given aircraft world pose & hook angle.
 */
export function computeHookTipWorld(pos, headingRad, pitchRad, hookAngleRad) {
  const { hookHingeLocalX, hookHingeLocalY, hookLengthM } = NIMITZ_SPECS.f14;
  // Local hook tip relative to fuselage center (+X forward, +Y up)
  const localX = hookHingeLocalX - Math.cos(hookAngleRad) * hookLengthM;
  const localY = hookHingeLocalY - Math.sin(hookAngleRad) * hookLengthM;

  // Apply pitch around Z then heading around Y
  const cp = Math.cos(pitchRad);
  const sp = Math.sin(pitchRad);
  const px = localX * cp - localY * sp;
  const py = localX * sp + localY * cp;

  const ch = Math.cos(headingRad);
  const sh = Math.sin(headingRad);
  return {
    x: pos.x + px * ch,
    y: pos.y + py,
    z: pos.z - px * sh
  };
}

/**
 * Deterministic Explainer Sequence Frame (Catapult Launch or Arresting Wire Recovery).
 * Returns aircraft pose, deck machinery states, wire V-deflection, and engineering telemetry.
 */
export function computeExplainerFrame(sequenceId, rawTime) {
  const t = ((rawTime % SEQUENCE_DURATION) + SEQUENCE_DURATION) % SEQUENCE_DURATION;
  const deckY = NIMITZ_SPECS.hull.deckY;
  const gearY = NIMITZ_SPECS.f14.gearHeightM;
  const cat1 = NIMITZ_SPECS.catapults[0];
  const { angleRad, wiresS, wireMaxRunoutM, glideslopeRad } = NIMITZ_SPECS.angledDeck;

  if (sequenceId === 'arresting') {
    // 12-second Arresting Wire Recovery Sequence (Wire 3 ideal 3-Wire catch + taxi clear)
    const wireIdx = 2; // Wire 3 (0-indexed)
    const wire3S = wiresS[wireIdx]; // 66 m
    const touchS = 54.0;
    const stopS = wire3S + wireMaxRunoutM; // 160 m

    let s = -220;
    let lateral = 0;
    let h = 0;
    let headingRad = angleRad;
    let pitchRad = 0;
    let sweepDeg = 20;
    let speedKt = 138;
    let throttle = 0.72;
    let afterburner = 0.0;
    let hookAngleRad = 40 * DEG2RAD;
    let caughtWireIndex = -1;
    let hydraulicStroke = 0;
    let gLoad = 1.0;
    let visible = true;
    let phaseLabel = 'Endanflug · 3,5° Gleitpfad (IFLOLS Ball zentriert)';

    if (t < 3.6) {
      // Final approach along 3.5° glideslope down to touchdown
      const u = t / 3.6;
      s = -210 + (touchS - -210) * u;
      const distToTouch = Math.max(0, touchS - s);
      h = distToTouch * Math.tan(glideslopeRad);
      pitchRad = 8.5 * DEG2RAD; // Classic F-14 15-unit AoA nose-up landing attitude
      speedKt = 138;
      throttle = 0.72;
      hookAngleRad = 40 * DEG2RAD;
      phaseLabel = 'Endanflug · 3,5° Gleitpfad (IFLOLS Meatball mittig)';
    } else if (t < 4.0) {
      // Touchdown & rollout to Wire 3 + full MIL/AB bolter insurance
      const u = (t - 3.6) / 0.4;
      s = touchS + (wire3S - touchS) * u;
      h = 0;
      pitchRad = (8.5 * (1 - u)) * DEG2RAD;
      speedKt = 138;
      throttle = 1.0;
      afterburner = 0.65;
      hookAngleRad = 42 * DEG2RAD;
      gLoad = 1.6;
      phaseLabel = 'Aufsetzen · Vollgas (Bolter-Sicherung) · Fanghaken greift Wire 3';
    } else if (t < 6.2) {
      // Arrested deceleration on Wire 3 (138 -> 0 kt in 2.2s)
      const u = (t - 4.0) / 2.2;
      const decelEase = 1 - Math.pow(1 - u, 2.15);
      s = wire3S + (stopS - wire3S) * decelEase;
      h = 0;
      pitchRad = -1.8 * Math.sin(u * Math.PI) * DEG2RAD; // Nose dips under arresting tension
      speedKt = 138 * Math.pow(1 - u, 1.15);
      throttle = u < 0.75 ? 1.0 : 1.0 - (u - 0.75) * 3.2;
      afterburner = u < 0.68 ? 0.85 * (1 - u * 0.4) : 0;
      hookAngleRad = 32 * DEG2RAD;
      caughtWireIndex = wireIdx;
      hydraulicStroke = decelEase;
      gLoad = 1.0 + 3.1 * Math.sin(u * Math.PI);
      phaseLabel = 'Fangseil Wire 3 gefangen! Mk-7-Hydraulik bremst mit ~4,1 G';
    } else if (t < 8.2) {
      // Stopped on deck briefly, wire detaches and retracts
      const u = (t - 6.2) / 2.0;
      s = stopS - Math.sin(Math.min(1, u * 1.4) * Math.PI) * 1.4;
      h = 0;
      pitchRad = 0;
      speedKt = 0;
      throttle = 0.15;
      afterburner = 0;
      hookAngleRad = (32 * (1 - smoothstep(0.42, 0.92, u))) * DEG2RAD;
      caughtWireIndex = u < 0.42 ? wireIdx : -1;
      hydraulicStroke = 1.0 - smoothstep(0.32, 0.96, u);
      phaseLabel = 'OK 3-WIRE · Stillstand nach 94 m · Seil löst sich';
    } else if (t < 11.4) {
      // Taxi starboard clear of the angled landing box & sweep wings for parking
      const u = (t - 8.2) / 3.2;
      const moveEase = smoothstep(0.0, 1.0, u);
      s = stopS + 35.0 * moveEase;
      lateral = 26.0 * Math.pow(moveEase, 1.35);
      headingRad = angleRad - 38 * DEG2RAD * Math.sin(Math.min(1, u * 1.15) * (Math.PI * 0.5));
      sweepDeg = 20 + 48 * smoothstep(0.15, 0.85, u);
      h = 0;
      pitchRad = 0;
      speedKt = 12 * Math.sin(Math.min(1, u * 1.1) * Math.PI * 0.85);
      throttle = 0.28;
      afterburner = 0;
      hookAngleRad = 0;
      caughtWireIndex = -1;
      hydraulicStroke = 0;
      phaseLabel = 'Landebereich wird geräumt · F-14D rollt vom Winkeldeck';
    } else {
      // Landing deck completely clear & jet despawned
      s = stopS + 35.0;
      lateral = 26.0;
      headingRad = angleRad - 38 * DEG2RAD;
      sweepDeg = 68;
      h = 0;
      speedKt = 0;
      throttle = 0;
      afterburner = 0;
      hookAngleRad = 0;
      visible = false;
      phaseLabel = 'Winkeldeck geräumt · Bereit für nächsten Flugbetrieb';
    }

    const pos = angledToWorld(s, lateral, gearY + h);
    const hookTip = computeHookTipWorld(pos, headingRad, pitchRad, hookAngleRad);

    return {
      sequenceId: 'arresting',
      t,
      phaseLabel,
      aircraft: {
        visible,
        x: pos.x,
        y: pos.y,
        z: pos.z,
        headingRad,
        pitchRad,
        rollRad: 0,
        sweepDeg,
        gearDeployed: 1,
        hookAngleRad,
        throttle,
        afterburner
      },
      machinery: {
        jbdAngleRad: 0,
        catShuttleX: cat1.startX,
        catPistonProgress: 0,
        steamIntensity: 0,
        steamBar: 41.0,
        caughtWireIndex,
        wireTipWorld: caughtWireIndex >= 0 ? { x: hookTip.x, y: deckY + 0.18, z: hookTip.z } : null,
        hydraulicStroke,
        hydraulicBar: caughtWireIndex >= 0 ? Math.round(45 + hydraulicStroke * 265) : 45
      },
      telemetry: {
        speedKt,
        altitudeFt: h * M_TO_FT,
        gLoad,
        sinkFpm: t < 3.6 ? -680 : 0
      }
    };
  }

  // Default: 12-second C-13 Steam Catapult Launch Sequence (Cat 1)
  let x = cat1.startX;
  let y = deckY + gearY;
  let z = cat1.z;
  let pitchRad = 0;
  let rollRad = 0;
  let speedKt = 0;
  let throttle = 0.25;
  let afterburner = 0;
  let gearDeployed = 1;
  let jbdAngleRad = 0;
  let catShuttleX = cat1.startX;
  let catPistonProgress = 0;
  let steamIntensity = 0;
  let steamBar = 41.0;
  let gLoad = 1.0;
  let visible = true;
  let phaseLabel = 'Einhaken am Katapult 1 · JBD fährt hoch';

  if (t < 1.6) {
    const u = smoothstep(0.0, 1.5, t);
    jbdAngleRad = u * 48 * DEG2RAD;
    throttle = 0.25 + u * 0.35;
    steamIntensity = 0.18 * u;
    phaseLabel = 'Startvorbereitung · Jet Blast Deflector fährt hoch';
  } else if (t < 3.2) {
    const u = (t - 1.6) / 1.6;
    jbdAngleRad = 48 * DEG2RAD;
    throttle = 0.6 + u * 0.4;
    afterburner = smoothstep(0.15, 0.8, u);
    // Subtle tension vibration against holdback bar
    x = cat1.startX + Math.sin(t * 55) * 0.06 * u;
    steamIntensity = 0.35 + u * 0.35;
    phaseLabel = 'Voller Nachbrenner (241 kN) · Holdback-Bar unter Spannung';
  } else if (t < 5.4) {
    // 2.2s catapult stroke: 0 -> 165 kt across 94.5 m
    const u = (t - 3.2) / 2.2;
    const stroke = u * u * (1.25 - 0.25 * u); // Rapid punchy steam acceleration
    x = cat1.startX + stroke * cat1.strokeM;
    catShuttleX = x;
    catPistonProgress = clamp(stroke, 0, 1);
    jbdAngleRad = 48 * DEG2RAD;
    throttle = 1.0;
    afterburner = 1.0;
    speedKt = NIMITZ_SPECS.f14.launchSpeedKt * Math.pow(u, 0.85);
    steamIntensity = 1.0;
    steamBar = 41.0 - stroke * 14.0;
    gLoad = 1.0 + 3.4 * Math.sin(u * Math.PI);
    phaseLabel = `Katapult-Schuss! C-13 Doppelzylinder beschleunigt (${Math.round(speedKt)} kt)`;
  } else if (t < 9.8) {
    // Liftoff off the bow & climbout with clearing turn
    const u = (t - 5.4) / 4.4;
    const flyTime = t - 5.4;
    const speedMs = (NIMITZ_SPECS.f14.launchSpeedKt + u * 55) * KT_TO_MS;
    x = cat1.endX + flyTime * speedMs * 0.88;
    const climb = Math.pow(flyTime, 1.48) * 6.2;
    y = deckY + gearY + climb;
    z = cat1.z + Math.pow(flyTime, 1.7) * 2.1; // Slight starboard clearing turn
    pitchRad = clamp(flyTime * 0.16, 0, 13 * DEG2RAD);
    rollRad = clamp((flyTime - 0.6) * 0.14, 0, 14 * DEG2RAD);
    speedKt = NIMITZ_SPECS.f14.launchSpeedKt + u * 55;
    throttle = 1.0;
    afterburner = 1.0 - smoothstep(0.65, 1.0, u) * 0.5;
    gearDeployed = 1 - smoothstep(0.25, 0.65, u);
    jbdAngleRad = (1 - smoothstep(0.15, 0.6, u)) * 48 * DEG2RAD;
    catShuttleX = cat1.endX - smoothstep(0.35, 0.9, u) * cat1.strokeM;
    catPistonProgress = 1 - smoothstep(0.35, 0.9, u);
    steamIntensity = Math.max(0, 0.95 * (1 - u * 1.15));
    steamBar = 27.0 + u * 14.0;
    phaseLabel = 'Abgehoben! Positives Steigen · Fahrwerk fährt ein';
  } else {
    // Departed & deck reset cleanly (JBD flat, shuttle home, no teleport spam)
    x = cat1.startX;
    y = deckY + gearY;
    z = cat1.z;
    throttle = 0;
    afterburner = 0;
    jbdAngleRad = 0;
    catShuttleX = cat1.startX;
    catPistonProgress = 0;
    steamIntensity = 0;
    steamBar = 41.0;
    visible = false;
    phaseLabel = 'Katapultschlitten zurück · JBD eingefahren · Deck frei';
  }

  return {
    sequenceId: 'catapult',
    t,
    phaseLabel,
    aircraft: {
      visible,
      x,
      y,
      z,
      headingRad: 0,
      pitchRad,
      rollRad,
      sweepDeg: 20,
      gearDeployed,
      hookAngleRad: 0,
      throttle,
      afterburner
    },
    machinery: {
      jbdAngleRad,
      catShuttleX,
      catPistonProgress,
      steamIntensity,
      steamBar,
      caughtWireIndex: -1,
      wireTipWorld: null,
      hydraulicStroke: 0,
      hydraulicBar: 45
    },
    telemetry: {
      speedKt,
      altitudeFt: Math.max(0, (y - (deckY + gearY)) * M_TO_FT),
      gLoad,
      sinkFpm: t > 5.4 && t < 9.8 ? 1450 : 0
    }
  };
}

/**
 * Automatic Carrier Flight Operations State Machine (Explainer Mode).
 * Alternates cleanly 1:1 between Catapult Launch and Arresting Wire Recovery with realistic
 * deck-clear cooldown intervals (18 s) after a short initial transition (2.5 s) so the first
 * landing appears promptly right after scene load.
 */
export function createDeckOpsController({
  initialOp = 'catapult',
  initialOpTime = 2.0,
  initialTransitionCooldownS = INITIAL_TRANSITION_COOLDOWN_S,
  interOpCooldownS = INTER_OP_COOLDOWN_S
} = {}) {
  const cat1 = NIMITZ_SPECS.catapults[0];
  const deckY = NIMITZ_SPECS.hull.deckY;
  const gearY = NIMITZ_SPECS.f14.gearHeightM;

  let phase = 'active'; // 'active' | 'cooldown'
  let currentOp = initialOp === 'arresting' ? 'arresting' : 'catapult';
  let nextOp = currentOp === 'catapult' ? 'arresting' : 'catapult';
  let opTime = clamp(initialOpTime, 0, SEQUENCE_DURATION - 0.01);
  let cooldownRemaining = 0;
  let cooldownDuration = interOpCooldownS;
  let completedOps = 0;

  function buildCooldownFrame() {
    const secsLeft = Math.max(1, Math.ceil(cooldownRemaining));
    const nextLabel = nextOp === 'arresting' ? 'Fangseil-Landung' : 'Katapultstart';
    const progress01 = cooldownDuration > 0
      ? clamp(1 - cooldownRemaining / cooldownDuration, 0, 1)
      : 1;

    return {
      sequenceId: 'cooldown',
      t: cooldownDuration - cooldownRemaining,
      phaseLabel: `Flugdeck frei · Nächster Vorgang: ${nextLabel} in ${secsLeft} s`,
      aircraft: {
        visible: false,
        x: cat1.startX,
        y: deckY + gearY,
        z: cat1.z,
        headingRad: 0,
        pitchRad: 0,
        rollRad: 0,
        sweepDeg: 20,
        gearDeployed: 1,
        hookAngleRad: 0,
        throttle: 0,
        afterburner: 0
      },
      machinery: {
        jbdAngleRad: 0,
        catShuttleX: cat1.startX,
        catPistonProgress: 0,
        steamIntensity: 0,
        steamBar: 41.0,
        caughtWireIndex: -1,
        wireTipWorld: null,
        hydraulicStroke: 0,
        hydraulicBar: 45
      },
      telemetry: {
        speedKt: 0,
        altitudeFt: 0,
        gLoad: 1.0,
        sinkFpm: 0
      },
      deckOps: {
        phase: 'cooldown',
        currentOp: null,
        nextOp,
        cooldownRemaining,
        cooldownDuration,
        completedOps,
        progress01
      }
    };
  }

  function getFrame() {
    if (phase === 'cooldown') {
      return buildCooldownFrame();
    }
    const frame = computeExplainerFrame(currentOp, opTime);
    frame.deckOps = {
      phase: 'active',
      currentOp,
      nextOp,
      cooldownRemaining: 0,
      cooldownDuration: 0,
      completedOps,
      progress01: clamp(opTime / SEQUENCE_DURATION, 0, 1)
    };
    return frame;
  }

  function step(rawDt) {
    let remainingDt = Math.max(0, Number.isFinite(rawDt) ? rawDt : 0);
    let guard = 0;

    while (remainingDt > 1e-9 && guard < 16) {
      guard++;
      if (phase === 'active') {
        const timeLeftInOp = SEQUENCE_DURATION - opTime;
        if (remainingDt < timeLeftInOp) {
          opTime += remainingDt;
          remainingDt = 0;
        } else {
          remainingDt -= timeLeftInOp;
          completedOps += 1;
          nextOp = currentOp === 'catapult' ? 'arresting' : 'catapult';
          phase = 'cooldown';
          cooldownDuration = completedOps === 1 ? initialTransitionCooldownS : interOpCooldownS;
          cooldownRemaining = cooldownDuration;
          opTime = 0;
        }
      } else {
        if (remainingDt < cooldownRemaining) {
          cooldownRemaining -= remainingDt;
          remainingDt = 0;
        } else {
          remainingDt -= cooldownRemaining;
          cooldownRemaining = 0;
          phase = 'active';
          currentOp = nextOp;
          nextOp = currentOp === 'catapult' ? 'arresting' : 'catapult';
          opTime = 0;
        }
      }
    }

    return getFrame();
  }

  function triggerSequence(seqId) {
    const normalized = seqId === 'arresting' ? 'arresting' : 'catapult';
    phase = 'active';
    currentOp = normalized;
    nextOp = normalized === 'catapult' ? 'arresting' : 'catapult';
    opTime = 0;
    cooldownRemaining = 0;
    return getFrame();
  }

  function getState() {
    return {
      phase,
      currentOp: phase === 'active' ? currentOp : null,
      nextOp,
      opTime,
      cooldownRemaining,
      cooldownDuration,
      completedOps
    };
  }

  return {
    step,
    getFrame,
    triggerSequence,
    getState
  };
}

/**
 * Evaluates carrier deck touchdown, arresting wire capture (Wire 1–4), bolter, and LSO grade.
 * Completely decoupled from rendering for deterministic unit testing.
 */
export function evaluateDeckContact({ s, lateral, h, hookTipS, hookDown, sinkFpm, ballNorm }) {
  const { wiresS, widthM, lengthM } = NIMITZ_SPECS.angledDeck;
  const halfW = widthM * 0.5 + 1.5;

  // Check if aircraft is over the angled deck footprint
  const overDeck = s >= -4 && s <= lengthM + 6 && Math.abs(lateral) <= halfW;
  if (!overDeck) {
    return { status: 'off_deck', wireIndex: -1, grade: null };
  }

  // Ramp strike check (hitting stern transom below deck lip)
  if (s < 8 && h < -0.6) {
    return {
      status: 'ramp_strike',
      wireIndex: -1,
      grade: 'WAVE-OFF · RAMP STRIKE',
      detail: 'Zu tief am Heck – nächster Anflug höher auf dem Gleitpfad!'
    };
  }

  if (h > 0.35) {
    return { status: 'airborne', wireIndex: -1, grade: null };
  }

  // Touchdown! Check arresting wire engagement (Wire 1–4)
  if (hookDown) {
    let bestIdx = -1;
    let bestDist = Infinity;
    for (let i = 0; i < wiresS.length; i++) {
      const dist = Math.abs(hookTipS - wiresS[i]);
      if (dist <= 5.6 && dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    if (bestIdx >= 0) {
      const wireNum = bestIdx + 1;
      const centered = Math.abs(lateral) <= 4.5;
      const goodBall = Math.abs(ballNorm) <= 0.45;
      const softTouch = Math.abs(sinkFpm) <= 1150;

      let grade = `FAIR ${wireNum}-WIRE`;
      let detail = `Fangseil ${wireNum} gefangen`;

      if (wireNum === 3 && centered && goodBall && softTouch) {
        grade = 'OK 3-WIRE';
        detail = 'Perfekter 3-Wire! Exakt auf Centerline & Meatball.';
      } else if (wireNum === 3) {
        grade = 'OK 3-WIRE';
        detail = 'Zielseil 3 gefangen! Sehr gute Landung.';
      } else if (wireNum === 2 || wireNum === 4) {
        grade = centered ? `OK ${wireNum}-WIRE` : `FAIR ${wireNum}-WIRE`;
        detail = wireNum === 2 ? 'Etwas tief, aber sicher auf Seil 2.' : 'Etwas hoch, aber sicher auf Seil 4.';
      } else if (wireNum === 1) {
        grade = 'FAIR 1-WIRE';
        detail = 'Knapp über dem Heck! Nächstes Mal etwas höher (Ziel: Wire 3).';
      }

      return { status: 'wire_caught', wireIndex: bestIdx, grade, detail };
    }
  }

  // Past Wire 4 without catching -> BOLTER!
  if (s > wiresS[3] + 6.5) {
    return {
      status: 'bolter',
      wireIndex: -1,
      grade: 'BOLTER · DURCHSTARTEN!',
      detail: 'Fangseile verfehlt – voller Schub & durchstarten!'
    };
  }

  return { status: 'rolling', wireIndex: -1, grade: null };
}

/**
 * Interactive Playable Flight & Carrier Deck Simulator ("Selbst landen & starten")
 */
export function createFlightSim() {
  const deckY = NIMITZ_SPECS.hull.deckY;
  const gearY = NIMITZ_SPECS.f14.gearHeightM;
  const { angleRad, wiresS, glideslopeRad, wireMaxRunoutM } = NIMITZ_SPECS.angledDeck;
  const cat1 = NIMITZ_SPECS.catapults[0];

  const sim = {
    phase: 'approach', // 'approach' | 'arrested' | 'bolter' | 'ramp_strike' | 'catapult_ready' | 'catapult_launch' | 'airborne'
    x: 0,
    y: 0,
    z: 0,
    headingRad: angleRad,
    pitchRad: 0,
    rollRad: 0,
    speedKt: 138,
    throttle: 0.72,
    afterburner: 0,
    sinkFpm: -650,
    gearDeployed: 1,
    hookDown: true,
    hookAngleRad: 40 * DEG2RAD,
    caughtWireIndex: -1,
    arrestStartS: 66,
    arrestProgress: 0,
    catProgress: 0,
    jbdAngleRad: 0,
    steamIntensity: 0,
    lsoGrade: null,
    lsoDetail: '',
    // HUD indicators
    ballNorm: 0,       // -1 (too low) .. 0 (on glideslope) .. +1 (too high)
    centerlineNorm: 0, // -1 (left) .. 0 (centered) .. +1 (right)
    distToWire3M: 1400,
    touchdownTimer: 0
  };

  function resetApproach() {
    const startS = -1320; // ~1.32 km behind stern ramp (~1.39 km to Wire 3)
    const idealH = (wiresS[2] - startS) * Math.tan(glideslopeRad); // ~85 m above deck
    const startPos = angledToWorld(startS, 0, gearY + idealH);

    sim.phase = 'approach';
    sim.x = startPos.x;
    sim.y = startPos.y;
    sim.z = startPos.z;
    sim.headingRad = angleRad;
    sim.pitchRad = -1.5 * DEG2RAD;
    sim.rollRad = 0;
    sim.speedKt = 138;
    sim.throttle = 0.72;
    sim.afterburner = 0;
    sim.sinkFpm = -640;
    sim.gearDeployed = 1;
    sim.hookDown = true;
    sim.hookAngleRad = 40 * DEG2RAD;
    sim.caughtWireIndex = -1;
    sim.arrestProgress = 0;
    sim.catProgress = 0;
    sim.jbdAngleRad = 0;
    sim.steamIntensity = 0;
    sim.lsoGrade = null;
    sim.lsoDetail = '';
    sim.touchdownTimer = 0;
    updateGlideslopeHUD();
  }

  function prepareCatapult() {
    sim.phase = 'catapult_ready';
    sim.x = cat1.startX;
    sim.y = deckY + gearY;
    sim.z = cat1.z;
    sim.headingRad = 0;
    sim.pitchRad = 0;
    sim.rollRad = 0;
    sim.speedKt = 0;
    sim.throttle = 0.85;
    sim.afterburner = 0.6;
    sim.sinkFpm = 0;
    sim.gearDeployed = 1;
    sim.hookDown = false;
    sim.hookAngleRad = 0;
    sim.caughtWireIndex = -1;
    sim.arrestProgress = 0;
    sim.catProgress = 0;
    sim.jbdAngleRad = 48 * DEG2RAD;
    sim.steamIntensity = 0.45;
    sim.lsoGrade = 'KATAPULT 1 BEREIT';
    sim.lsoDetail = 'Leertaste / „STARTEN“ drücken für C-13 Dampfkatapult-Start!';
  }

  function triggerCatapultLaunch() {
    if (sim.phase !== 'catapult_ready') return false;
    sim.phase = 'catapult_launch';
    sim.catProgress = 0;
    sim.throttle = 1.0;
    sim.afterburner = 1.0;
    sim.lsoGrade = 'KATAPULT-SCHUSS!';
    sim.lsoDetail = '0 → 165 kt in 2,2 Sekunden!';
    return true;
  }

  function updateGlideslopeHUD() {
    const local = worldToAngled(sim.x, sim.y - gearY, sim.z);
    const distToW3 = wiresS[2] - local.s;
    sim.distToWire3M = distToW3;
    const idealH = Math.max(0, distToW3 * Math.tan(glideslopeRad));
    // Angular glideslope error in degrees (±1.0° full scale on meatball)
    const distClamped = Math.max(40, Math.abs(distToW3));
    const angleErrDeg = Math.atan2(local.h - idealH, distClamped) * RAD2DEG;
    sim.ballNorm = clamp(angleErrDeg / 1.15, -1, 1);
    sim.centerlineNorm = clamp(local.lateral / 24.0, -1, 1);
    return local;
  }

  function step(dt, input = {}) {
    const safeDt = clamp(dt || 0.016, 0.001, 0.05);
    const pitchIn = clamp(input.pitch || 0, -1, 1);
    const rollIn = clamp(input.roll || 0, -1, 1);

    if (typeof input.throttleSet === 'number') {
      sim.throttle = clamp(input.throttleSet, 0, 1);
    } else if (input.throttleDelta) {
      sim.throttle = clamp(sim.throttle + input.throttleDelta * safeDt * 0.55, 0, 1);
    }

    if (sim.phase === 'catapult_ready') {
      sim.jbdAngleRad = 48 * DEG2RAD;
      sim.afterburner = sim.throttle > 0.78 ? (sim.throttle - 0.78) / 0.22 : 0;
      sim.steamIntensity = 0.35 + sim.throttle * 0.3;
      return getSnapshot();
    }

    if (sim.phase === 'catapult_launch') {
      sim.catProgress += safeDt / 2.2;
      const u = clamp(sim.catProgress, 0, 1);
      const stroke = u * u * (1.25 - 0.25 * u);
      sim.x = cat1.startX + stroke * cat1.strokeM;
      sim.y = deckY + gearY;
      sim.z = cat1.z;
      sim.speedKt = NIMITZ_SPECS.f14.launchSpeedKt * Math.pow(u, 0.85);
      sim.throttle = 1.0;
      sim.afterburner = 1.0;
      sim.steamIntensity = 1.0;
      sim.jbdAngleRad = 48 * DEG2RAD;
      if (u >= 1) {
        sim.phase = 'airborne';
        sim.pitchRad = 8 * DEG2RAD;
        sim.lsoGrade = 'ABGEHOBEN! 165 KT';
        sim.lsoDetail = 'Steuerung aktiv – flieg eine Runde oder starte neuen Anflug!';
      }
      return getSnapshot();
    }

    if (sim.phase === 'arrested') {
      sim.arrestProgress = Math.min(1, sim.arrestProgress + safeDt / 2.1);
      const u = sim.arrestProgress;
      const decelEase = 1 - Math.pow(1 - u, 2.1);
      const s = sim.arrestStartS + decelEase * (wireMaxRunoutM * 0.9);
      const pos = angledToWorld(s, sim.centerlineNorm * 6, gearY);
      sim.x = pos.x;
      sim.y = pos.y;
      sim.z = pos.z;
      sim.speedKt = Math.max(0, 138 * (1 - u));
      sim.pitchRad = -1.5 * Math.sin(u * Math.PI) * DEG2RAD;
      sim.rollRad *= Math.max(0, 1 - safeDt * 6);
      sim.afterburner = u < 0.6 ? 0.6 : 0;
      sim.sinkFpm = 0;
      return getSnapshot();
    }

    if (sim.phase === 'ramp_strike') {
      sim.speedKt = 0;
      sim.afterburner = 0;
      sim.sinkFpm = 0;
      return getSnapshot();
    }

    // Active flight ('approach', 'bolter', 'airborne')
    const targetSpeedKt = 112 + sim.throttle * 128; // 112 kt idle -> 240 kt full AB
    sim.speedKt += (targetSpeedKt - sim.speedKt) * safeDt * 0.85;
    sim.afterburner = sim.throttle > 0.8 ? (sim.throttle - 0.8) / 0.2 : 0;

    // Responsive, damped attitude controls
    const targetRoll = rollIn * 36 * DEG2RAD;
    sim.rollRad += (targetRoll - sim.rollRad) * Math.min(1, safeDt * 5.0);
    // Coordinated turn from bank angle (right roll = turn right = decrease headingRad)
    sim.headingRad -= Math.sin(sim.rollRad) * safeDt * 0.42;

    const pitchRate = pitchIn * 28 * DEG2RAD;
    // Slight natural pitch damping toward level/glideslope when stick centered
    const trimPitch = sim.phase === 'approach' ? -2.2 * DEG2RAD : 2.0 * DEG2RAD;
    if (Math.abs(pitchIn) > 0.02) {
      sim.pitchRad = clamp(sim.pitchRad + pitchRate * safeDt, -22 * DEG2RAD, 26 * DEG2RAD);
    } else {
      sim.pitchRad += (trimPitch - sim.pitchRad) * Math.min(1, safeDt * 0.7);
    }

    // Compute velocity relative to moving carrier (carrier sails at 28 kt along +X!)
    const airspeedMs = sim.speedKt * KT_TO_MS;
    const carrierSpeedMs = NIMITZ_SPECS.identity.cruiseSpeedKt * KT_TO_MS;

    // Lift/sink coupling: low speed (<132 kt) increases sink; high speed adds lift
    const speedLiftMs = (sim.speedKt - 136) * 0.14;
    const vy = Math.sin(sim.pitchRad) * airspeedMs + speedLiftMs - 1.4;
    const vHoriz = Math.cos(sim.pitchRad) * airspeedMs;

    const vx = Math.cos(sim.headingRad) * vHoriz - carrierSpeedMs;
    const vz = -Math.sin(sim.headingRad) * vHoriz;

    sim.x += vx * safeDt;
    sim.y += vy * safeDt;
    sim.z += vz * safeDt;
    sim.sinkFpm = vy * M_TO_FT * 60;

    // Retract gear automatically once climbing out in airborne phase
    if (sim.phase === 'airborne') {
      sim.gearDeployed = Math.max(0, sim.gearDeployed - safeDt * 0.8);
      sim.jbdAngleRad = Math.max(0, sim.jbdAngleRad - safeDt * 0.6);
      sim.steamIntensity = Math.max(0, sim.steamIntensity - safeDt * 0.5);
    }

    // Prevent dipping into ocean
    if (sim.y < 3.5) {
      sim.y = 3.5;
      if (sim.pitchRad < 0) sim.pitchRad = 4 * DEG2RAD;
    }

    const local = updateGlideslopeHUD();

    // Evaluate deck contact & wire capture during approach
    if (sim.phase === 'approach') {
      const hookTip = computeHookTipWorld(
        { x: sim.x, y: sim.y, z: sim.z },
        sim.headingRad,
        sim.pitchRad,
        sim.hookAngleRad
      );
      const hookLocal = worldToAngled(hookTip.x, hookTip.y, hookTip.z);
      const contact = evaluateDeckContact({
        s: local.s,
        lateral: local.lateral,
        h: local.h,
        hookTipS: hookLocal.s,
        hookDown: sim.hookDown,
        sinkFpm: sim.sinkFpm,
        ballNorm: sim.ballNorm
      });

      if (contact.status === 'wire_caught') {
        sim.phase = 'arrested';
        sim.caughtWireIndex = contact.wireIndex;
        sim.arrestStartS = wiresS[contact.wireIndex];
        sim.arrestProgress = 0;
        sim.lsoGrade = contact.grade;
        sim.lsoDetail = contact.detail;
        sim.y = deckY + gearY;
      } else if (contact.status === 'bolter') {
        sim.phase = 'bolter';
        sim.throttle = 1.0;
        sim.afterburner = 1.0;
        sim.pitchRad = 9 * DEG2RAD;
        sim.lsoGrade = contact.grade;
        sim.lsoDetail = contact.detail;
      } else if (contact.status === 'ramp_strike') {
        sim.phase = 'ramp_strike';
        sim.lsoGrade = contact.grade;
        sim.lsoDetail = contact.detail;
      } else if (contact.status === 'rolling') {
        // Keep wheels on flight deck while rolling toward wires
        sim.y = deckY + gearY;
        sim.pitchRad = Math.max(0, sim.pitchRad * 0.8);
      }
    }

    return getSnapshot();
  }

  function getSnapshot() {
    const hookTip = computeHookTipWorld(
      { x: sim.x, y: sim.y, z: sim.z },
      sim.headingRad,
      sim.pitchRad,
      sim.hookAngleRad
    );
    const catShuttleX =
      sim.phase === 'catapult_launch'
        ? cat1.startX + clamp(sim.catProgress, 0, 1) * cat1.strokeM
        : cat1.startX;

    return {
      phase: sim.phase,
      aircraft: {
        x: sim.x,
        y: sim.y,
        z: sim.z,
        headingRad: sim.headingRad,
        pitchRad: sim.pitchRad,
        rollRad: sim.rollRad,
        sweepDeg: sim.speedKt > 210 ? 45 : 20,
        gearDeployed: sim.gearDeployed,
        hookAngleRad: sim.hookAngleRad,
        throttle: sim.throttle,
        afterburner: sim.afterburner
      },
      machinery: {
        jbdAngleRad: sim.jbdAngleRad,
        catShuttleX,
        catPistonProgress: sim.phase === 'catapult_launch' ? clamp(sim.catProgress, 0, 1) : 0,
        steamIntensity: sim.steamIntensity,
        steamBar: sim.phase === 'catapult_launch' ? 41.0 - clamp(sim.catProgress, 0, 1) * 14.0 : 41.0,
        caughtWireIndex: sim.caughtWireIndex,
        wireTipWorld: sim.caughtWireIndex >= 0 ? { x: hookTip.x, y: deckY + 0.18, z: hookTip.z } : null,
        hydraulicStroke: sim.phase === 'arrested' ? sim.arrestProgress : 0,
        hydraulicBar: sim.phase === 'arrested' ? Math.round(45 + sim.arrestProgress * 265) : 45
      },
      hud: {
        speedKt: sim.speedKt,
        altitudeFt: Math.max(0, (sim.y - deckY) * M_TO_FT),
        sinkFpm: sim.sinkFpm,
        throttlePct: Math.round(sim.throttle * 100),
        ballNorm: sim.ballNorm,
        centerlineNorm: sim.centerlineNorm,
        distToWire3M: sim.distToWire3M,
        lsoGrade: sim.lsoGrade,
        lsoDetail: sim.lsoDetail
      }
    };
  }

  resetApproach();

  return {
    resetApproach,
    prepareCatapult,
    triggerCatapultLaunch,
    step,
    getSnapshot
  };
}
