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

export const LOGISTICS_CYCLE_S = 72.0;
export const LOGISTICS_JET_COUNT = 3;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function evalCubicBezier2D(p0, p1, p2, p3, u) {
  const t = clamp(u, 0, 1);
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const x = mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x;
  const z = mt2 * mt * p0.z + 3 * mt2 * t * p1.z + 3 * mt * t2 * p2.z + t2 * t * p3.z;
  const dx = 3 * mt2 * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t2 * (p3.x - p2.x);
  const dz = 3 * mt2 * (p1.z - p0.z) + 6 * mt * t * (p2.z - p1.z) + 3 * t2 * (p3.z - p2.z);
  return { x, z, headingRad: Math.atan2(-dz, dx) };
}

/**
 * Evaluates a single F-14D's seamless 72-second carrier operations loop (zero spawning/despawning):
 *   0.0 -  5.5s: Hangar Bay 1 -> Tug smoothly pulls F-14D (75° oversweep) onto Elevator 1 (centered in clearance)
 *   5.5 -  6.4s: Brief chock/clearance hold on Elevator 1 before ascent
 *   6.4 - 11.4s: Starboard Elevator 1 rises calmly Hangar (11.2m) -> Flight Deck (20.0m)
 *  11.4 - 12.2s: Brief hold at Flight Deck level
 *  12.2 - 18.2s: Taxi off Elevator 1 onto Catapult 1 + unfold wings 75° -> 20°
 *  18.2 - 19.7s: Cat 1 hookup, JBD raises 0° -> 48°
 *  19.7 - 22.0s: Shooter overhead circular run-up signal, AB spools up, steam rises
 *  22.0 - 23.1s: Shooter salute check with cockpit, full AB holdback tension
 *  23.1 - 23.8s: Shooter iconic one-knee lunge, deck tap & forward launch point
 *  23.8 - 26.0s: Catapult shot! 0 -> 165 kt across 94.5 m in 2.2 s
 *  26.0 - 40.5s: Climbout, gear retract, wide traffic pattern (Platzrunde) to final
 *  40.5 - 44.7s: 3.5° glideslope final approach onto 9° angled deck
 *  44.7 - 47.3s: Touchdown & Wire 3 arrest (Mk 7 hydraulics) to full stop
 *  47.3 - 50.0s: Wire release, hook retract & 75° oversweep wing fold
 *  50.0 - 57.0s: Yellow Shirt marshals jet starboard off landing box onto Elevator 2 (centered in clearance)
 *  57.0 - 57.9s: Brief hold at Flight Deck level on Elevator 2 before descent
 *  57.9 - 62.9s: Starboard Elevator 2 lowers calmly Flight Deck (20.0m) -> Hangar (11.2m), Bay 2 door opens
 *  62.9 - 63.8s: Elevator 2 rests calmly at Hangar level while Tow Tractor couples to nose gear
 *  63.8 - 68.4s: Tow Tractor pushes F-14D off Elevator 2 deep into illuminated Hangar Bay 2 (z = 0.0)
 *  68.4 - 69.6s: Brief stop at illuminated Bay 2 maintenance spot
 *  69.6 - 72.0s: Smooth hangar centerline transfer Bay 2 -> Bay 1 ready spot
 */
export function evaluateLogisticsJet(rawCycleT, jetId = 0) {
  const t = ((rawCycleT % LOGISTICS_CYCLE_S) + LOGISTICS_CYCLE_S) % LOGISTICS_CYCLE_S;
  const deckY = NIMITZ_SPECS.hull.deckY;
  const elDims = NIMITZ_SPECS.elevatorDims;
  const hangarY = elDims.hangarFloorY; // 11.2
  const gearY = NIMITZ_SPECS.f14.gearHeightM;
  const cat1 = NIMITZ_SPECS.catapults[0];
  const elev1 = NIMITZ_SPECS.elevators[0]; // x = 34
  const elev2 = NIMITZ_SPECS.elevators[1]; // x = 2
  const elev1Z = elDims.jetCenterZ; // 46.44 -> F-14D spans [37.30 .. 56.40], >= 1.80 m clear of flight deck!
  const elev2Z = elDims.jetCenterZ; // 46.44
  const { angleRad, wiresS, wireMaxRunoutM, glideslopeRad } = NIMITZ_SPECS.angledDeck;
  const wire3S = wiresS[2]; // 66 m
  const touchS = 54.0;
  const stopS = wire3S + wireMaxRunoutM; // 160 m
  const stopWorld = angledToWorld(stopS, 0, gearY); // (-4.0, 22.18, -20.5)
  const approachStartS = -245.0;
  const approachStartH = (touchS - approachStartS) * Math.tan(glideslopeRad);
  const approachStartWorld = angledToWorld(approachStartS, 0, gearY + approachStartH);

  let x = elev1.x;
  let y = hangarY + gearY;
  let z = elev1Z;
  let headingRad = -Math.PI / 2; // facing +Z starboard
  let pitchRad = 0;
  let rollRad = 0;
  let sweepDeg = 75;
  let gearDeployed = 1;
  let hookAngleRad = 0;
  let throttle = 0.10;
  let afterburner = 0;
  let speedKt = 0;
  let gLoad = 1.0;
  let sinkFpm = 0;
  let stage = 'hangar_to_elev1';
  let phaseLabel = 'Hangardeck · Deckschlepper zieht F-14D auf Steuerbord-Aufzug 1';

  // Machinery contributions from this jet
  let jbdAngleRad = 0;
  let catShuttleX = null;
  let catPistonProgress = 0;
  let steamIntensity = 0;
  let steamBar = 41.0;
  let shooterPhase = 'idle';
  let shooterPhaseT = 0;
  let caughtWireIndex = -1;
  let wireTipWorld = null;
  let hydraulicStroke = 0;
  let hydraulicBar = 45;
  let elev1Demand = null;
  let elev2Demand = null;
  let elev1DoorOpen = 0;
  let elev2DoorOpen = 0;
  let hangarTug = null;
  let marshalActive = false;

  if (t < 5.5) {
    // 1. Hangar Bay 1 (z = 0.0) -> smoothly towed onto Elevator 1 (z = 46.44)
    const u = smoothstep(0.0, 5.5, t);
    x = elev1.x;
    y = hangarY + gearY;
    z = lerp(0.0, elev1Z, u);
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    speedKt = 9 * Math.sin(u * Math.PI);
    elev1Demand = 0.0;
    elev1DoorOpen = 1.0;
    // Tow tractor pulls nose-first out of Bay 1, then detaches onto apron once jet reaches elevator
    const tugZ = u < 0.78 ? z + 8.6 : lerp(lerp(0.0, elev1Z, 0.78) + 8.6, 26.0, smoothstep(0.78, 1.0, u));
    hangarTug = {
      active: true,
      x: elev1.x,
      y: hangarY,
      z: tugZ,
      headingRad: -Math.PI / 2,
      coupled: u < 0.78
    };
    stage = 'hangar_to_elev1';
    phaseLabel = 'Hangardeck · Deckschlepper rollt F-14D kontrolliert auf Aufzug 1';
  } else if (t < 6.4) {
    // 2. Brief alignment & chock hold on Elevator 1 before ascent
    x = elev1.x;
    y = hangarY + gearY;
    z = elev1Z;
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    elev1Demand = 0.0;
    elev1DoorOpen = 1.0 - smoothstep(5.8, 6.4, t);
    stage = 'elev1_align';
    phaseLabel = 'Aufzug 1 · F-14D im 75°-Oversweep ausgerichtet · Warnleuchten aktiv';
  } else if (t < 11.4) {
    // 3. Elevator 1 rises calmly from Hangar Deck (11.2m) to Flight Deck (20.0m)
    const u = smoothstep(6.4, 11.4, t);
    x = elev1.x;
    y = lerp(hangarY, deckY, u) + gearY;
    z = elev1Z;
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    elev1Demand = u;
    stage = 'elev1_up';
    phaseLabel = 'Steuerbord-Aufzug 1 hebt F-14D sanft aus dem Hangar aufs Flugdeck';
  } else if (t < 12.2) {
    // 4. Brief settle pause at Flight Deck level
    x = elev1.x;
    y = deckY + gearY;
    z = elev1Z;
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    elev1Demand = 1.0;
    stage = 'elev1_ready';
    phaseLabel = 'Aufzug 1 oben · Freigabe zum Rollen auf Katapult 1';
  } else if (t < 18.2) {
    // 5. Taxi off Elevator 1 onto Catapult 1 & unfold wings 75° -> 20° once clear of elevator
    const u = smoothstep(12.2, 18.2, t);
    const bez = evalCubicBezier2D(
      { x: elev1.x, z: elev1Z },
      { x: elev1.x + 2.0, z: 24.0 },
      { x: 43.0, z: cat1.z },
      { x: cat1.startX, z: cat1.z },
      u
    );
    x = bez.x;
    y = deckY + gearY;
    z = bez.z;
    headingRad = bez.headingRad;
    sweepDeg = lerp(75, 20, smoothstep(13.4, 17.2, t));
    throttle = 0.28;
    speedKt = 11 * Math.sin(u * Math.PI);
    // Keep Elevator 1 up while jet clears platform, then lower calmly back to hangar
    elev1Demand = t < 14.4 ? 1.0 : 1.0 - smoothstep(14.4, 18.0, t);
    stage = 'taxi_to_cat1';
    phaseLabel = 'F-14D schwenkt Flügel auf 20° und rollt zu Katapult 1';
  } else if (t < 19.7) {
    // 6. Cat 1 hookup & JBD raises behind engines
    const u = smoothstep(18.2, 19.7, t);
    x = cat1.startX;
    y = deckY + gearY;
    z = cat1.z;
    headingRad = 0;
    sweepDeg = 20;
    throttle = lerp(0.28, 0.58, u);
    jbdAngleRad = u * 48 * DEG2RAD;
    catShuttleX = cat1.startX;
    steamIntensity = 0.20 * u;
    shooterPhase = 'hookup';
    shooterPhaseT = u;
    stage = 'cat_hookup';
    phaseLabel = 'Katapult 1 · Bugfahrwerk eingehakt · JBD klappt hoch';
  } else if (t < 22.0) {
    // 7. Shooter circular overhead run-up -> Afterburners spool up, steam rises
    const u = (t - 19.7) / 2.3;
    x = cat1.startX + Math.sin(t * 52) * 0.04 * u;
    y = deckY + gearY;
    z = cat1.z;
    headingRad = 0;
    sweepDeg = 20;
    throttle = lerp(0.58, 1.0, u);
    afterburner = smoothstep(0.12, 0.85, u);
    jbdAngleRad = 48 * DEG2RAD;
    catShuttleX = cat1.startX;
    steamIntensity = 0.28 + u * 0.44;
    shooterPhase = 'runup';
    shooterPhaseT = u;
    stage = 'cat_runup';
    phaseLabel = 'Shooter-Signal „Run-up“ · Nachbrenner fahren hoch (241 kN)';
  } else if (t < 23.1) {
    // 8. Brief salute check between Shooter and Cockpit
    const u = (t - 22.0) / 1.1;
    x = cat1.startX + Math.sin(t * 64) * 0.055;
    y = deckY + gearY;
    z = cat1.z;
    headingRad = 0;
    sweepDeg = 20;
    throttle = 1.0;
    afterburner = 1.0;
    jbdAngleRad = 48 * DEG2RAD;
    catShuttleX = cat1.startX;
    steamIntensity = 0.76;
    shooterPhase = 'salute';
    shooterPhaseT = u;
    stage = 'cat_salute';
    phaseLabel = 'Salut-Check zwischen Shooter & Cockpit · Holdback unter Spannung';
  } else if (t < 23.8) {
    // 9. Iconic Top Gun launch pose: Shooter drops to one knee, taps deck & points forward!
    const u = (t - 23.1) / 0.7;
    x = cat1.startX + Math.sin(t * 68) * 0.06;
    y = deckY + gearY;
    z = cat1.z;
    headingRad = 0;
    sweepDeg = 20;
    throttle = 1.0;
    afterburner = 1.0;
    jbdAngleRad = 48 * DEG2RAD;
    catShuttleX = cat1.startX;
    steamIntensity = 0.88;
    shooterPhase = 'launch_pose';
    shooterPhaseT = u;
    stage = 'cat_signal';
    phaseLabel = 'Shooter-Startsignal! Ausfallschritt & Feuerfreigabe Katapult 1';
  } else if (t < 26.0) {
    // 10. Catapult Shot! 0 -> 165 kt across 94.5 m in 2.2 s
    const u = (t - 23.8) / 2.2;
    const stroke = u * u * (1.25 - 0.25 * u);
    x = cat1.startX + stroke * cat1.strokeM;
    y = deckY + gearY;
    z = cat1.z;
    headingRad = 0;
    sweepDeg = 20;
    throttle = 1.0;
    afterburner = 1.0;
    speedKt = NIMITZ_SPECS.f14.launchSpeedKt * Math.pow(u, 0.85);
    gLoad = 1.0 + 3.4 * Math.sin(u * Math.PI);
    jbdAngleRad = 48 * DEG2RAD;
    catShuttleX = x;
    catPistonProgress = clamp(stroke, 0, 1);
    steamIntensity = 1.0;
    steamBar = 41.0 - stroke * 14.0;
    shooterPhase = 'fire';
    shooterPhaseT = u;
    stage = 'cat_launch';
    phaseLabel = `Katapult-Schuss! C-13 beschleunigt auf ${Math.round(speedKt)} kt`;
  } else if (t < 40.5) {
    // 11. Climbout off the bow + continuous traffic pattern (Platzrunde) to final approach!
    const flyT = t - 26.0; // 0 .. 14.5 s
    if (flyT < 3.4) {
      const u = flyT / 3.4;
      const speedMs = (NIMITZ_SPECS.f14.launchSpeedKt + u * 50) * KT_TO_MS;
      x = cat1.endX + flyT * speedMs * 0.86;
      y = deckY + gearY + Math.pow(flyT, 1.52) * 5.8;
      z = cat1.z + Math.pow(flyT, 1.72) * 2.2;
      pitchRad = clamp(flyT * 0.16, 0, 14 * DEG2RAD);
      rollRad = clamp((flyT - 0.5) * 0.15, 0, 16 * DEG2RAD);
      headingRad = -clamp((flyT - 0.4) * 0.06, 0, 0.18);
      speedKt = NIMITZ_SPECS.f14.launchSpeedKt + u * 50;
      throttle = 1.0;
      afterburner = 1.0 - smoothstep(0.55, 1.0, u) * 0.65;
      gearDeployed = 1.0 - smoothstep(0.2, 0.65, u);
      sweepDeg = lerp(20, 38, smoothstep(0.4, 1.0, u));
      sinkFpm = 1480;
      jbdAngleRad = (1 - smoothstep(0.15, 0.72, u)) * 48 * DEG2RAD;
      catShuttleX = cat1.endX - smoothstep(0.30, 0.95, u) * cat1.strokeM;
      catPistonProgress = 1 - smoothstep(0.30, 0.95, u);
      steamIntensity = Math.max(0, 0.95 * (1 - u * 1.15));
      steamBar = 27.0 + u * 14.0;
      if (flyT < 2.1) {
        shooterPhase = 'recover';
        shooterPhaseT = flyT / 2.1;
      }
      stage = 'climbout';
      phaseLabel = 'Abgehoben! Positives Steigen in die Platzrunde · JBD klappt ein';
    } else {
      const u = (flyT - 3.4) / (14.5 - 3.4); // 0 .. 1
      const climbEndX = cat1.endX + 3.4 * ((NIMITZ_SPECS.f14.launchSpeedKt + 50) * KT_TO_MS) * 0.86;
      const climbEndY = deckY + gearY + Math.pow(3.4, 1.52) * 5.8;
      const climbEndZ = cat1.z + Math.pow(3.4, 1.72) * 2.2;

      let pos;
      if (u < 0.5) {
        const su = u * 2.0;
        pos = evalCubicBezier2D(
          { x: climbEndX, z: climbEndZ },
          { x: climbEndX + 260, z: climbEndZ + 220 },
          { x: 180, z: 460 },
          { x: -160, z: 410 },
          su
        );
        y = lerp(climbEndY, 138, smoothstep(0, 0.65, su));
        rollRad = -26 * DEG2RAD * Math.sin(su * Math.PI);
        pitchRad = 4 * DEG2RAD * (1 - su);
        sweepDeg = lerp(38, 48, su);
        gearDeployed = 0;
        hookAngleRad = 0;
        speedKt = lerp(215, 195, su);
      } else {
        const su = (u - 0.5) * 2.0;
        pos = evalCubicBezier2D(
          { x: -160, z: 410 },
          { x: -560, z: 350 },
          { x: approachStartWorld.x - 180, z: approachStartWorld.z + 65 },
          { x: approachStartWorld.x, z: approachStartWorld.z },
          su
        );
        y = lerp(138, approachStartWorld.y, smoothstep(0.1, 1.0, su));
        rollRad = -28 * DEG2RAD * Math.sin(su * Math.PI);
        pitchRad = lerp(-3 * DEG2RAD, 8.5 * DEG2RAD, smoothstep(0.6, 1.0, su));
        sweepDeg = lerp(48, 20, smoothstep(0.3, 0.85, su));
        gearDeployed = smoothstep(0.45, 0.82, su);
        hookAngleRad = 40 * DEG2RAD * smoothstep(0.55, 0.9, su);
        speedKt = lerp(195, 138, su);
      }
      x = pos.x;
      z = pos.z;
      headingRad = u > 0.9 ? lerp(pos.headingRad, angleRad, smoothstep(0.9, 1.0, u)) : pos.headingRad;
      throttle = 0.72;
      afterburner = 0;
      stage = 'pattern';
      phaseLabel = 'Platzrunde · F-14D schwenkt auf Endanflug zum 9°-Winkeldeck';
    }
  } else if (t < 44.7) {
    // 12. Final approach along 3.5° glideslope onto 9° angled deck
    const u = (t - 40.5) / 4.2;
    const s = lerp(approachStartS, touchS, u);
    const h = Math.max(0, touchS - s) * Math.tan(glideslopeRad);
    const w = angledToWorld(s, 0, gearY + h);
    x = w.x;
    y = w.y;
    z = w.z;
    headingRad = angleRad;
    pitchRad = 8.5 * DEG2RAD;
    sweepDeg = 20;
    gearDeployed = 1;
    hookAngleRad = 40 * DEG2RAD;
    speedKt = 138;
    throttle = 0.72;
    sinkFpm = -680;
    stage = 'final_approach';
    phaseLabel = 'Endanflug · 3,5° Gleitpfad auf das 9°-Winkeldeck';
  } else if (t < 47.3) {
    // 13. Touchdown (0.4s) + Wire 3 Arresting Deceleration (2.2s)
    if (t < 45.1) {
      const u = (t - 44.7) / 0.4;
      const s = lerp(touchS, wire3S, u);
      const w = angledToWorld(s, 0, gearY);
      x = w.x;
      y = w.y;
      z = w.z;
      headingRad = angleRad;
      pitchRad = 8.5 * (1 - u) * DEG2RAD;
      sweepDeg = 20;
      hookAngleRad = 42 * DEG2RAD;
      speedKt = 138;
      throttle = 1.0;
      afterburner = 0.65;
      gLoad = 1.6;
      stage = 'touchdown';
      phaseLabel = 'Aufsetzen · Fanghaken greift Fangseil Wire 3';
    } else {
      const u = (t - 45.1) / 2.2;
      const decelEase = 1 - Math.pow(1 - u, 2.15);
      const s = wire3S + (stopS - wire3S) * decelEase;
      const w = angledToWorld(s, 0, gearY);
      x = w.x;
      y = w.y;
      z = w.z;
      headingRad = angleRad;
      pitchRad = -1.8 * Math.sin(u * Math.PI) * DEG2RAD;
      sweepDeg = 20;
      hookAngleRad = 32 * DEG2RAD;
      speedKt = 138 * Math.pow(1 - u, 1.15);
      throttle = u < 0.75 ? 1.0 : 1.0 - (u - 0.75) * 3.2;
      afterburner = u < 0.68 ? 0.85 * (1 - u * 0.4) : 0;
      caughtWireIndex = 2;
      const tip = computeHookTipWorld({ x, y, z }, headingRad, pitchRad, hookAngleRad);
      wireTipWorld = { x: tip.x, y: deckY + 0.18, z: tip.z };
      hydraulicStroke = decelEase;
      hydraulicBar = Math.round(45 + hydraulicStroke * 265);
      gLoad = 1.0 + 3.1 * Math.sin(u * Math.PI);
      stage = 'arresting';
      phaseLabel = 'Fangseil Wire 3 gefangen! Mk-7-Hydraulik bremst mit ~4,1 G';
    }
  } else if (t < 50.0) {
    // 14. Wire detaches, tailhook retracts, F-14D sweeps wings to 75° OVERSWEEP!
    const u = (t - 47.3) / 2.7;
    const s = stopS - Math.sin(Math.min(1, u * 1.4) * Math.PI) * 1.2;
    const w = angledToWorld(s, 0, gearY);
    x = w.x;
    y = w.y;
    z = w.z;
    headingRad = angleRad;
    pitchRad = 0;
    speedKt = 0;
    throttle = 0.18;
    hookAngleRad = 32 * (1 - smoothstep(0.25, 0.7, u)) * DEG2RAD;
    caughtWireIndex = u < 0.28 ? 2 : -1;
    if (caughtWireIndex >= 0) {
      const tip = computeHookTipWorld({ x, y, z }, headingRad, 0, hookAngleRad);
      wireTipWorld = { x: tip.x, y: deckY + 0.18, z: tip.z };
    }
    hydraulicStroke = 1.0 - smoothstep(0.2, 0.85, u);
    hydraulicBar = Math.round(45 + hydraulicStroke * 265);
    sweepDeg = lerp(20, 75, smoothstep(0.32, 0.98, u));
    marshalActive = u > 0.55;
    stage = 'oversweep';
    phaseLabel = 'OK 3-WIRE · Fanghaken fährt ein · Flügel in 75°-Oversweep-Parkstellung';
  } else if (t < 57.0) {
    // 15. Yellow Shirt marshals jet starboard off landing box straight onto Elevator 2 clearance center!
    const u = smoothstep(50.0, 57.0, t);
    const bez = evalCubicBezier2D(
      { x: stopWorld.x, z: stopWorld.z },
      { x: stopWorld.x + 10.0, z: 2.0 },
      { x: elev2.x, z: 26.0 },
      { x: elev2.x, z: elev2Z },
      u
    );
    x = bez.x;
    y = deckY + gearY;
    z = bez.z;
    // Align cleanly to -PI/2 as jet settles onto the elevator pad
    headingRad = u > 0.85 ? lerp(bez.headingRad, -Math.PI / 2, smoothstep(0.85, 1.0, u)) : bez.headingRad;
    sweepDeg = 75;
    throttle = 0.24;
    speedKt = 11 * Math.sin(u * Math.PI);
    marshalActive = true;
    // Raise Elevator 2 smoothly to meet the arriving F-14D
    elev2Demand = smoothstep(51.2, 55.0, t);
    stage = 'taxi_to_elev2';
    phaseLabel = 'Yellow Shirt winkt F-14D nach rechts auf Steuerbord-Aufzug 2';
  } else if (t < 57.9) {
    // 16. Brief hold at top of Elevator 2 while wheels are chocked before lowering
    x = elev2.x;
    y = deckY + gearY;
    z = elev2Z;
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    throttle = 0.10;
    elev2Demand = 1.0;
    stage = 'elev2_hold_top';
    phaseLabel = 'Aufzug 2 · F-14D mittig gesichert · Vorbereitung Absenkung';
  } else if (t < 62.9) {
    // 17. Starboard Elevator 2 lowers F-14D calmly from Flight Deck (20.0m) to Hangar Deck (11.2m)
    const u = smoothstep(57.9, 62.9, t);
    x = elev2.x;
    y = lerp(deckY, hangarY, u) + gearY;
    z = elev2Z;
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    throttle = 0.08;
    elev2Demand = 1.0 - u;
    elev2DoorOpen = smoothstep(0.55, 0.98, u);
    stage = 'elev2_down';
    phaseLabel = 'Steuerbord-Aufzug 2 senkt F-14D kollisionsfrei ins Hangardeck ab';
  } else if (t < 63.8) {
    // 18. Elevator 2 stays calmly parked at Hangar level; Bay 2 door open; Tow Tractor couples to nose gear
    x = elev2.x;
    y = hangarY + gearY;
    z = elev2Z;
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    throttle = 0.05;
    elev2Demand = 0.0;
    elev2DoorOpen = 1.0;
    hangarTug = {
      active: true,
      x: elev2.x,
      y: hangarY,
      z: lerp(33.0, elev2Z + 8.6, smoothstep(62.9, 63.75, t)),
      headingRad: Math.PI / 2,
      coupled: t > 63.5
    };
    stage = 'elev2_hold_bottom';
    phaseLabel = 'Hangardeck · Aufzug 2 unten · Deckschlepper koppelt an Bugfahrwerk an';
  } else if (t < 68.4) {
    // 19. Tow Tractor pushes F-14D tail-first off Elevator 2 deep into illuminated Hangar Bay 2 (z = 0.0)!
    const u = smoothstep(63.8, 68.4, t);
    x = elev2.x;
    y = hangarY + gearY;
    z = lerp(elev2Z, 0.0, u);
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    throttle = 0.05;
    speedKt = 8 * Math.sin(u * Math.PI);
    elev2Demand = 0.0;
    elev2DoorOpen = 1.0;
    hangarTug = {
      active: true,
      x: elev2.x,
      y: hangarY,
      z: z + 8.6,
      headingRad: Math.PI / 2,
      coupled: true
    };
    stage = 'hangar_rollout_elev2';
    phaseLabel = 'Hangardeck · Deckschlepper schiebt F-14D vom Aufzug 2 tief in Hangar Bay 2';
  } else if (t < 69.6) {
    // 20. Parked cleanly at illuminated Bay 2 maintenance spot
    x = elev2.x;
    y = hangarY + gearY;
    z = 0.0;
    headingRad = -Math.PI / 2;
    sweepDeg = 75;
    throttle = 0.04;
    elev2Demand = 0.0;
    elev2DoorOpen = 1.0 - smoothstep(68.6, 69.5, t);
    hangarTug = {
      active: true,
      x: elev2.x,
      y: hangarY,
      z: 8.6,
      headingRad: Math.PI / 2,
      coupled: true
    };
    stage = 'hangar_parked';
    phaseLabel = 'Hangardeck Bay 2 · F-14D auf Wartungsplatz abgestellt';
  } else {
    // 21. Smooth hangar centerline transfer Bay 2 (x=2, z=0) -> Bay 1 ready spot (x=34, z=0)
    const u = smoothstep(69.6, 72.0, t);
    x = lerp(elev2.x, elev1.x, u);
    y = hangarY + gearY;
    z = 0.0;
    // Smooth steering bell curve: turns gently toward +X bow along centerline, then aligns -PI/2 for Bay 1!
    headingRad = -Math.PI / 2 + (Math.PI / 2) * Math.sin(u * Math.PI);
    sweepDeg = 75;
    throttle = 0.06;
    speedKt = 9 * Math.sin(u * Math.PI);
    elev2Demand = 0.0;
    elev1DoorOpen = smoothstep(0.65, 1.0, u);
    hangarTug = {
      active: true,
      x: x + Math.cos(headingRad) * 8.6,
      y: hangarY,
      z: z - Math.sin(headingRad) * 8.6,
      headingRad,
      coupled: true
    };
    stage = 'hangar_transfer';
    phaseLabel = 'Hangardeck · Deckschlepper verlegt F-14D durch Bay 2 nach Bay 1 (Aufzug 1)';
  }

  return {
    id: jetId,
    t,
    stage,
    phaseLabel,
    aircraft: {
      visible: true,
      x,
      y,
      z,
      headingRad,
      pitchRad,
      rollRad,
      sweepDeg,
      gearDeployed,
      hookAngleRad,
      throttle,
      afterburner
    },
    machinery: {
      jbdAngleRad,
      catShuttleX,
      catPistonProgress,
      steamIntensity,
      steamBar,
      shooterPhase,
      shooterPhaseT,
      caughtWireIndex,
      wireTipWorld,
      hydraulicStroke,
      hydraulicBar,
      elev1Demand,
      elev2Demand,
      elev1DoorOpen,
      elev2DoorOpen,
      hangarTug,
      marshalActive
    },
    telemetry: {
      speedKt,
      altitudeFt: Math.max(0, (y - (deckY + gearY)) * M_TO_FT),
      gLoad,
      sinkFpm
    }
  };
}

/**
 * Seamless 3-Jet Carrier Deck Logistics Controller (Explainer Mode).
 * Runs 3 staggered F-14D Tomcats in a continuous 72-second closed loop so no jet ever
 * visibly pops in or out: Hangar -> Elev 1 -> Cat 1 (with 5-phase Shooter) -> Climbout ->
 * Traffic Pattern -> Wire 3 Arrest -> 75° Oversweep -> Yellow Shirt Taxi -> Elev 2 -> Hangar Tug Park.
 */
export function createDeckOpsController({
  initialCycleTime = 18.4
} = {}) {
  const cat1 = NIMITZ_SPECS.catapults[0];
  let cycleTime = ((initialCycleTime % LOGISTICS_CYCLE_S) + LOGISTICS_CYCLE_S) % LOGISTICS_CYCLE_S;
  let focusOp = 'catapult'; // 'catapult' | 'arresting'

  function getFrame() {
    const offsets = [0, 24.0, 48.0];
    const jets = offsets.map((off, idx) => evaluateLogisticsJet(cycleTime + off, idx));

    // Merge deck machinery states across all 3 non-overlapping jets
    let jbdAngleRad = 0;
    let catShuttleX = cat1.startX;
    let catPistonProgress = 0;
    let steamIntensity = 0;
    let steamBar = 41.0;
    let shooterPhase = 'idle';
    let shooterPhaseT = 0;
    let caughtWireIndex = -1;
    let wireTipWorld = null;
    let hydraulicStroke = 0;
    let hydraulicBar = 45;
    let elev1T = 0.0;
    let elev2T = 0.0;
    let elev1DoorOpen = 0.0;
    let elev2DoorOpen = 0.0;
    let hangarTug = null;
    let marshalActive = false;

    for (const j of jets) {
      const m = j.machinery;
      if (m.jbdAngleRad > jbdAngleRad) jbdAngleRad = m.jbdAngleRad;
      if (m.catShuttleX !== null) catShuttleX = m.catShuttleX;
      if (m.catPistonProgress > catPistonProgress) catPistonProgress = m.catPistonProgress;
      if (m.steamIntensity > steamIntensity) {
        steamIntensity = m.steamIntensity;
        steamBar = m.steamBar;
      }
      if (m.shooterPhase !== 'idle') {
        shooterPhase = m.shooterPhase;
        shooterPhaseT = m.shooterPhaseT;
      }
      if (m.caughtWireIndex >= 0) {
        caughtWireIndex = m.caughtWireIndex;
        wireTipWorld = m.wireTipWorld;
      }
      if (m.hydraulicStroke > hydraulicStroke) {
        hydraulicStroke = m.hydraulicStroke;
        hydraulicBar = m.hydraulicBar;
      }
      if (m.elev1Demand !== null) elev1T = m.elev1Demand;
      if (m.elev2Demand !== null) elev2T = m.elev2Demand;
      if (m.elev1DoorOpen > elev1DoorOpen) elev1DoorOpen = m.elev1DoorOpen;
      if (m.elev2DoorOpen > elev2DoorOpen) elev2DoorOpen = m.elev2DoorOpen;
      if (m.hangarTug) hangarTug = m.hangarTug;
      if (m.marshalActive) marshalActive = true;
    }

    // Choose the active jet matching current focusOp (or most dramatic active maneuver) for HUD telemetry & audio
    const catStages = new Set(['taxi_to_cat1', 'cat_hookup', 'cat_runup', 'cat_salute', 'cat_signal', 'cat_launch', 'climbout']);
    const arrestStages = new Set([
      'final_approach', 'touchdown', 'arresting', 'oversweep', 'taxi_to_elev2',
      'elev2_hold_top', 'elev2_down', 'elev2_hold_bottom', 'hangar_rollout_elev2', 'hangar_parked'
    ]);

    const primarySet = focusOp === 'arresting' ? arrestStages : catStages;
    let hero = jets.find((j) => primarySet.has(j.stage));
    if (!hero) {
      hero = jets.find((j) =>
        j.stage === 'cat_launch' || j.stage === 'cat_signal' || j.stage === 'cat_salute' || j.stage === 'cat_runup' ||
        j.stage === 'arresting' || j.stage === 'touchdown'
      ) || jets[0];
    }

    const activeOp = arrestStages.has(hero.stage) ? 'arresting' : 'catapult';
    focusOp = activeOp;

    return {
      sequenceId: activeOp,
      t: cycleTime,
      phaseLabel: hero.phaseLabel,
      aircraft: hero.aircraft,
      aircraftList: jets.map((j) => j.aircraft),
      jets,
      machinery: {
        jbdAngleRad,
        catShuttleX,
        catPistonProgress,
        steamIntensity,
        steamBar,
        shooterPhase,
        shooterPhaseT,
        caughtWireIndex,
        wireTipWorld,
        hydraulicStroke,
        hydraulicBar,
        elev1T,
        elev2T,
        elev1DoorOpen,
        elev2DoorOpen,
        hangarTug,
        marshalActive
      },
      telemetry: hero.telemetry,
      deckOps: {
        phase: 'active',
        currentOp: activeOp,
        nextOp: activeOp === 'catapult' ? 'arresting' : 'catapult',
        cycleTime,
        progress01: (cycleTime % 24.0) / 24.0
      }
    };
  }

  function step(rawDt) {
    const dt = Math.max(0, Number.isFinite(rawDt) ? rawDt : 0);
    cycleTime = (cycleTime + dt) % LOGISTICS_CYCLE_S;
    return getFrame();
  }

  function triggerSequence(seqId) {
    if (seqId === 'arresting') {
      focusOp = 'arresting';
      cycleTime = 40.7; // Jet 0 on final approach to Wire 3
    } else if (seqId === 'elevator') {
      focusOp = 'arresting';
      cycleTime = 57.4; // Jet 0 centered on Elevator 2 ready to lower & roll into Hangar Bay 2!
    } else {
      focusOp = 'catapult';
      cycleTime = 18.2; // Jet 0 hooking up on Cat 1 for full Shooter sequence
    }
    return getFrame();
  }

  function getState() {
    return {
      phase: 'active',
      currentOp: focusOp,
      cycleTime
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
        shooterPhase: sim.phase === 'catapult_launch' ? 'fire' : (sim.phase === 'catapult_ready' ? 'runup' : 'idle'),
        shooterPhaseT: sim.phase === 'catapult_launch' ? clamp(sim.catProgress, 0, 1) : 0.5,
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
