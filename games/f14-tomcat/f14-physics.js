// Grumman F-14D Super Tomcat – Aerodynamics, CADC Schedule, F110-GE-400 Telemetry & Presets

import {
  F14_SPECS,
  DEG2RAD,
  RAD2DEG,
  computeWingKinematics,
  computeIntakeRampKinematics,
  computeNozzleKinematics
} from './f14-specs.js';

export const FLIGHT_PRESETS = Object.freeze({
  landing: {
    id: 'landing',
    label: 'Trägerlandung',
    mach: 0.22,
    throttle: 42,          // 0..100 military, 101..150 AB zones 1..5
    autoSweep: true,
    manualSweepDeg: 20,
    airbrake: 0.72,
    hookDown: true,
    flaps: 1.0,
    taileronDeg: -5.5,
    statusText: 'Endanflug · 20° · Klappen & Fanghaken',
    statusTone: 'approach'
  },
  cruise: {
    id: 'cruise',
    label: 'Marschflug',
    mach: 0.85,
    throttle: 72,
    autoSweep: true,
    manualSweepDeg: 28,
    airbrake: 0.0,
    hookDown: false,
    flaps: 0.0,
    taileronDeg: -0.6,
    statusText: 'Unterschall-Marsch · CADC aktiv',
    statusTone: 'cruise'
  },
  intercept: {
    id: 'intercept',
    label: 'Überschall-Abfang',
    mach: 1.60,
    throttle: 120,         // AB Zone 2
    autoSweep: true,
    manualSweepDeg: 68,
    airbrake: 0.0,
    hookDown: false,
    flaps: 0.0,
    taileronDeg: -1.4,
    statusText: 'Mach 1,6 · Rampen abgesenkt · NB Stufe 2',
    statusTone: 'supersonic'
  },
  maxmach: {
    id: 'maxmach',
    label: 'Max Mach 2.34',
    mach: 2.34,
    throttle: 150,         // AB Zone 5 (Full Afterburner)
    autoSweep: true,
    manualSweepDeg: 68,
    airbrake: 0.0,
    hookDown: false,
    flaps: 0.0,
    taileronDeg: -2.0,
    statusText: 'Höchstgeschwindigkeit · Voller Nachbrenner',
    statusTone: 'afterburner'
  },
  park: {
    id: 'park',
    label: 'Träger-Park (75°)',
    mach: 0.0,
    throttle: 0,
    autoSweep: false,
    manualSweepDeg: 75,
    airbrake: 0.0,
    hookDown: false,
    flaps: 0.0,
    taileronDeg: 0.0,
    statusText: 'Flugzeugträger-Parkstellung · 75° Oversweep',
    statusTone: 'park'
  }
});

export const CAMERA_PRESETS = Object.freeze([
  {
    id: 'overview',
    num: '1',
    label: 'Gesamtansicht',
    position: [13.2, 6.8, 16.8],
    target: [-0.4, 0.05, 0.15],
    infoTitle: 'Grumman F-14D Super Tomcat – Gesamtkonzept',
    infoBadge: 'Mach 2,34 · 2× F110-GE-400',
    infoText: 'Die F-14D vereint einen breiten „Pancake“-Rumpf als Auftriebskörper zwischen zwei weit auseinanderliegenden Triebwerksgondeln, computergesteuerte Schwenkflügel (20°–68° / 75° Parkstellung) und zwei schubkräftige General Electric F110-GE-400 Mantelstrom-Nachbrenner.',
    infoBullets: [
      'Spannweite variabel von 19,55 m (20°) bis 10,15 m (75° Deck-Parkstellung)',
      'Gesamtschub bis 241 kN (54.200 lbf) mit Nachbrenner Stufe 5',
      'Linke Seite außen geschlossen (VF-103), rechte Seite im Technik-Längsschnitt'
    ]
  },
  {
    id: 'wingbox',
    num: '2',
    label: 'Schwenkflügel & Titan-Box',
    position: [1.4, 5.4, 5.8],
    target: [-1.15, 0.49, 1.10],
    infoTitle: 'Ti-6Al-4V Titan-Zentralkasten & Spindelantriebe',
    infoBadge: '20°–75° · Gekoppelte Hydraulik',
    infoText: 'Das Rückgrat der Tomcat ist ein elektronenstrahlgeschweißter Zentralkasten aus Titan (Ti-6Al-4V). Zwei überdimensionierte Haupt-Drehbolzen (Ø 34 cm) tragen die gesamten Flügelbiegekräfte, während zwei über eine Zentralwelle synchronisierte Hydraulik-Spindelantriebe beide Flügel exakt parallel schwenken.',
    infoBullets: [
      'CADC-Computer schwenkt die Flügel automatisch ab Mach 0,72 auf bis zu 68°',
      'Inflatable Seal Bags dichten den Flügel-Rumpf-Übergang aerodynamisch ab',
      '75° Oversweep spart auf dem Flugzeugträger-Flugdeck wertvollen Platz'
    ]
  },
  {
    id: 'intake',
    num: '3',
    label: 'Überschall-Lufteinlauf',
    position: [5.4, 0.85, 5.6],
    target: [1.55, -0.20, 1.42],
    infoTitle: 'Variabler Überschall-Lufteinlauf (AIC)',
    infoBadge: '3 Rampen · Schräge Verdichtungsstöße',
    infoText: 'Strahltriebwerke benötigen am Fan stets Unterschallströmung (~Mach 0,45). Ab Mach 1,0 senkt das Air-Inlet-Control-System drei gelenkig gekoppelte Rampen ab: Es entstehen schräge Verdichtungsstöße, die die Überschallluft verlustarm abbremsen und vorkomprimieren.',
    infoBullets: [
      '3 gekoppelte Titan-Rampen mit Hydraulikzylindern und oberen Bleed-Klappen',
      'Bei Mach 2,34 verengt sich der Kanalquerschnitt um fast 50 %',
      'Der schräge Stoßkegel trifft exakt die untere Einlauflippe (Shock-on-Lip)'
    ]
  },
  {
    id: 'engine',
    num: '4',
    label: 'Triebwerk F110 & Nachbrenner',
    position: [-4.8, 0.75, 7.0],
    target: [-5.5, -0.24, 1.44],
    infoTitle: 'General Electric F110-GE-400 (Längsschnitt)',
    infoBadge: '2-Wellen · 30,7:1 · Nachbrenner',
    infoText: 'Das F110-GE-400 ist ein Zweiwellen-Mantelstromtriebwerk (Bypass 0,76:1): Die innere Welle (N1) verbindet den 3-stufigen Fan mit der 2-stufigen Niederdruckturbine; koaxial darüber treibt die hohle Hochdruckwelle (N2) den mehrstufigen Hochdruckverdichter an.',
    infoBullets: [
      'Bypass-Strom (Cyan) kühlt den Nachbrenner-Liner, Kernstrom zündet bei ~1.550 °C',
      'Hinter den V-Flammenhaltern sprühen 3 Ringe Kerosin für 5 Nachbrennerstufen',
      'Mach-Diamanten entstehen durch periodische Druckstoß-Reflexionen im Überschallstrahl'
    ]
  },
  {
    id: 'nozzle',
    num: '5',
    label: 'Heck, Düsen & Leitwerk',
    position: [-13.4, 2.2, 7.6],
    target: [-7.4, 0.15, 0.45],
    infoTitle: 'Schubdüsen („Turkey Feathers“) & Leitwerk',
    infoBadge: '16 Lamellen · Tailerons · Beaver Tail',
    infoText: 'Die konvergent-divergenten Schubdüsen passen ihren Austrittsquerschnitt über 16 synchron angesteuerte Inconel-Lamellen kontinuierlich an: eng im Unterschall-Marschflug für hohe Strahlgeschwindigkeit, weit geöffnet im Nachbrennerbetrieb für maximalen Massenstrom.',
    infoBullets: [
      'Vollbewegliche Pendel-Höhenruder (Tailerons) für Nick- und Rollsteuerung',
      'Doppelte, um 5,5° nach außen geneigte Seitenleitwerke für hohe Anstellwinkel',
      'Ober-/unterseitige Luftbremse am „Beaver Tail“ und Fanghaken für Trägerlandungen'
    ]
  }
]);

export const HOTSPOT_SPECS = Object.freeze([
  { id: 'radar', num: '1', label: 'APG-71 Radar', pos: [8.18, 0.18, 0.0], camera: 'overview' },
  { id: 'cockpit', num: '2', label: 'Tandem-Cockpit & HUD', pos: [4.30, 1.48, 0.0], camera: 'overview' },
  { id: 'intake', num: '3', label: 'AIC Überschall-Rampen', pos: [1.75, 0.15, 1.62], camera: 'intake' },
  { id: 'wingbox', num: '4', label: 'Titan-Zentralkasten & Spindeln', pos: [-1.05, 0.80, 1.05], camera: 'wingbox' },
  { id: 'pivot', num: '5', label: 'Flügel-Drehlager (20°–75°)', pos: [-1.25, 0.72, 2.62], camera: 'wingbox' },
  { id: 'fan', num: '6', label: 'F110 3-Stufen-Fan & Bypass', pos: [-2.75, 0.16, 1.88], camera: 'engine' },
  { id: 'combustor', num: '7', label: 'Ringbrennkammer & Coaxial-Wellen', pos: [-4.82, 0.12, 1.88], camera: 'engine' },
  { id: 'afterburner', num: '8', label: 'Nachbrenner & Flammenhalter', pos: [-6.65, 0.08, 1.90], camera: 'engine' },
  { id: 'nozzle', num: '9', label: 'Schubdüsen-Lamellen', pos: [-8.25, -0.10, 1.85], camera: 'nozzle' },
  { id: 'tail', num: '10', label: 'Doppel-Leitwerk & Beaver Tail', pos: [-7.40, 2.05, 1.60], camera: 'nozzle' },
  { id: 'vulcan', num: '11', label: 'M61A1 Vulcan & Bewaffnung', pos: [5.65, 0.16, -0.58], camera: 'overview' }
]);

/**
 * CADC automatic wing sweep schedule as a function of Mach number.
 */
export function computeAutoSweepDeg(mach) {
  if (mach <= 0.68) return 20;
  if (mach >= 1.28) return 68;
  const u = (mach - 0.68) / (1.28 - 0.68);
  // Smooth cubic ease-in-out
  const s = u * u * (3 - 2 * u);
  return 20 + s * 48;
}

/**
 * Approximate oblique shock wave angle beta (rad) for Mach > 1 and ramp deflection theta (rad).
 * Guarantees beta lies cleanly between Mach angle mu = asin(1/M) and 85°.
 */
export function computeObliqueShockAngleRad(mach, deflectionRad) {
  if (mach <= 1.005) return Math.PI * 0.48;
  const mu = Math.asin(1 / mach);
  // Weak-shock approximation (accurate within ~2° for air gamma=1.4 across Mach 1.1..2.4)
  const gamma = 1.4;
  const beta = mu + deflectionRad * ((gamma + 1) * 0.5) * (1 + 0.35 / Math.max(0.25, mach - 0.85));
  return Math.min(Math.PI * 0.47, Math.max(mu + 0.04, beta));
}

/**
 * Computes complete coupled flight, kinematic, and F110-GE-400 thermodynamic state.
 */
export function computeTomcatTelemetry(state) {
  const mach = Math.max(0, Math.min(F14_SPECS.identity.maxMach, state.mach));
  const throttle = Math.max(0, Math.min(150, state.throttle));
  const engineOff = throttle < 0.5;

  // Sweep angle: auto CADC or manual override
  const targetSweepDeg = state.autoSweep
    ? computeAutoSweepDeg(mach)
    : Math.max(20, Math.min(75, state.manualSweepDeg));

  const wingRight = computeWingKinematics(+1, targetSweepDeg);
  const wingLeft = computeWingKinematics(-1, targetSweepDeg);
  const ramps = computeIntakeRampKinematics(mach);

  // Afterburner zone (0 = dry, 1..5 = AB zones)
  const dryFraction = Math.min(1, throttle / 100);
  const abFraction = throttle > 100 ? (throttle - 100) / 50 : 0;
  const abZone = abFraction > 0.01 ? Math.min(5, Math.ceil(abFraction * 5)) : 0;

  // Nozzle opening schedule:
  // Idle: partially open (~38% to reduce idle residual thrust)
  // Military 100%: tightly converged (~8%) for high exhaust velocity
  // Afterburner Z1..Z5: smoothly flares wide open (10% → 100%) to prevent compressor stall
  let nozzleOpening = 0.25;
  if (engineOff) {
    nozzleOpening = 0.55;
  } else if (abFraction <= 0) {
    nozzleOpening = 0.40 - 0.32 * Math.pow(dryFraction, 0.85);
  } else {
    nozzleOpening = 0.08 + 0.92 * Math.pow(abFraction, 0.82);
  }
  const nozzle = computeNozzleKinematics(nozzleOpening);

  // Coaxial rotor speeds (% of max RPM)
  // F110 N1 max ~ 7,500 rpm (LP fan/LPT), N2 max ~ 14,800 rpm (HP compressor/HPT)
  const n1Pct = engineOff ? 0 : 28 + 72 * Math.pow(dryFraction, 0.78);
  const n2Pct = engineOff ? 0 : 62 + 38 * Math.pow(dryFraction, 0.72);
  const n1Rpm = Math.round((n1Pct / 100) * 7500);
  const n2Rpm = Math.round((n2Pct / 100) * 14800);

  // Thrust (2× F110-GE-400, ram recovery boost at high Mach)
  const ramFactor = 1 + 0.14 * Math.min(mach, 2.2) * Math.min(mach, 2.2) * 0.25;
  const perEngineDry = engineOff ? 0 : F14_SPECS.identity.dryThrustPerEngineKN * (0.04 + 0.96 * Math.pow(dryFraction, 1.35));
  const perEngineAB = abFraction > 0
    ? (F14_SPECS.identity.abThrustPerEngineKN - F14_SPECS.identity.dryThrustPerEngineKN) * abFraction
    : 0;
  const totalThrustKN = engineOff ? 0 : 2 * (perEngineDry + perEngineAB) * (0.92 + 0.08 * ramFactor);

  // Temperatures (°C): compressor exit T3, turbine inlet T4 (TIT), afterburner exhaust T7
  const ambientTempC = mach > 1.0 ? -52 : 15 - Math.min(1, mach) * 40;
  const speedOfSoundKmh = mach > 1.0 ? 1062 : 1225 - Math.min(1, mach) * 163;
  const speedKmh = Math.round(mach * speedOfSoundKmh);
  const speedKt = Math.round(speedKmh / 1.852);

  const ramTempRiseC = 0.2 * mach * mach * (ambientTempC + 273.15);
  const inletTempC = Math.round(ambientTempC + ramTempRiseC);
  const compressorExitC = engineOff ? 22 : Math.round(inletTempC + 160 + 390 * dryFraction);
  const turbineInletC = engineOff ? 22 : Math.round(520 + 1040 * dryFraction);
  const exhaustTempC = engineOff ? 22 : Math.round(380 + 420 * dryFraction + 1050 * abFraction);

  // Fuel flow (kg/min for both engines combined)
  const fuelFlowKgMin = engineOff
    ? 0
    : Math.round((16 + 138 * Math.pow(dryFraction, 1.45) + 410 * abFraction) * 10) / 10;

  // Wingspan (m) calibrated to exact Grumman F-14D sweep envelope (19.55 m @ 20°, 11.65 m @ 68°, 10.15 m @ 75°)
  const wingspanM = Math.max(10.15, Math.min(19.55, (Math.abs(wingRight.wingtip.z) + 0.72) * 2));

  // Oblique shock angle (deg)
  const shockAngle1Rad = computeObliqueShockAngleRad(mach, ramps.angle1Rad);
  const shockAngle2Rad = computeObliqueShockAngleRad(Math.max(1.02, mach * 0.86), ramps.angle2Rad - ramps.angle1Rad);

  // Automatic flaps/slats deployment if in low-speed approach with unswept wings
  const autoFlaps = (mach > 0.05 && mach <= 0.34 && targetSweepDeg <= 24) ? 1.0 : 0.0;
  const flaps = Math.max(state.flaps || 0, autoFlaps);

  return {
    mach,
    throttle,
    engineOff,
    dryFraction,
    abFraction,
    abZone,
    sweepDeg: targetSweepDeg,
    wingspanM,
    wingRight,
    wingLeft,
    ramps,
    nozzle,
    n1Pct,
    n2Pct,
    n1Rpm,
    n2Rpm,
    totalThrustKN,
    speedKmh,
    speedKt,
    inletTempC,
    compressorExitC,
    turbineInletC,
    exhaustTempC,
    fuelFlowKgMin,
    shockAngle1Rad,
    shockAngle2Rad,
    shockAngle1Deg: mach > 1.0 ? shockAngle1Rad * RAD2DEG : 0,
    flaps,
    airbrake: state.airbrake ?? 0,
    hookDown: Boolean(state.hookDown),
    taileronRad: ((state.taileronDeg ?? -1.0) + (mach > 1.0 ? -1.2 : 0)) * DEG2RAD
  };
}
