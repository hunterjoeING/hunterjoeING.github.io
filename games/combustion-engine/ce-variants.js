// Verbrennungsmotor 3D – Bauformen (R4, R6, Boxer B4, V6, V8, W16 Quad-Turbo, V16 Tourbillon),
// Konzepte (Otto & Turbodiesel DI) & Aufladung (Sauger, Standard-Turbo Wastegate, VTG-Lader)

export const TURBO_MODES = {
  none: {
    id: 'none',
    shortName: 'Sauger',
    label: 'Saugmotor',
    hasTurbo: false,
    isVtg: false
  },
  wastegate: {
    id: 'wastegate',
    shortName: 'Standard-Turbo',
    label: 'Standard-Turbolader (Wastegate)',
    hasTurbo: true,
    isVtg: false
  },
  vtg: {
    id: 'vtg',
    shortName: 'VTG-Turbo',
    label: 'VTG-Turbolader (Variable Geometrie)',
    hasTurbo: true,
    isVtg: true
  }
};

export const ENGINE_LAYOUTS = {
  r4: {
    id: 'r4',
    shortName: 'R4',
    name: 'Reihen-4',
    fullName: 'Reihenvierzylinder',
    cylinders: 4,
    valves: 16,
    displacementL: 2.0,
    firingOrder: '1 – 3 – 4 – 2',
    bankConfigLabel: '0° Reihe · DOHC 16V',
    bankAnglesDeg: [0],
    rodsPerPin: 1,
    allowedConcepts: ['otto', 'diesel'],
    // Zyklus pro Zylinder (0..720°): Zündung bei 360° -> Zündfolge 1–3–4–2 alle 180°
    cylinderSpecs: [
      { index: 0, number: 1, x: -2.1, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 0, crankPinAngleDeg: 0 },
      { index: 1, number: 2, x: -0.7, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 180, crankPinAngleDeg: 180 },
      { index: 2, number: 3, x: 0.7, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 540, crankPinAngleDeg: 180 },
      { index: 3, number: 4, x: 2.1, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 360, crankPinAngleDeg: 0 }
    ],
    cameraScale: 1.0,
    crankLength: 6.45,
    flywheelX: 3.32
  },
  r6: {
    id: 'r6',
    shortName: 'R6',
    name: 'Reihen-6',
    fullName: 'Reihensechszylinder',
    cylinders: 6,
    valves: 24,
    displacementL: 3.0,
    firingOrder: '1 – 5 – 3 – 6 – 2 – 4',
    bankConfigLabel: '0° Reihe · DOHC 24V',
    bankAnglesDeg: [0],
    rodsPerPin: 1,
    allowedConcepts: ['otto', 'diesel'],
    // Klassischer Reihensechszylinder: spiegelsymmetrische 120°-Kurbelwelle (1&6: 0°, 2&5: 240°, 3&4: 120°),
    // perfekte primäre & sekundäre Laufruhe, gleichmäßige Zündfolge 1–5–3–6–2–4 alle 120°.
    cylinderSpecs: [
      { index: 0, number: 1, x: -3.5, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 360, crankPinAngleDeg: 0 },
      { index: 1, number: 2, x: -2.1, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 600, crankPinAngleDeg: 240 },
      { index: 2, number: 3, x: -0.7, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 120, crankPinAngleDeg: 120 },
      { index: 3, number: 4, x: 0.7, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 480, crankPinAngleDeg: 120 },
      { index: 4, number: 5, x: 2.1, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 240, crankPinAngleDeg: 240 },
      { index: 5, number: 6, x: 3.5, bankIndex: 0, bankAngleDeg: 0, phaseDeg: 0, crankPinAngleDeg: 0 }
    ],
    cameraScale: 1.24,
    crankLength: 9.25,
    flywheelX: 4.72
  },
  boxer4: {
    id: 'boxer4',
    shortName: 'Boxer-4',
    name: 'Boxer-4',
    fullName: 'Vierzylinder-Boxermotor',
    cylinders: 4,
    valves: 16,
    displacementL: 2.0,
    firingOrder: '1 – 3 – 2 – 4',
    bankConfigLabel: '180° Boxer · DOHC 16V',
    bankAnglesDeg: [-90, 90],
    rodsPerPin: 1,
    allowedConcepts: ['otto', 'diesel'],
    // Echter 180°-Boxer: Gegenüberliegende Kolben (1&2 sowie 3&4) haben getrennte,
    // um 180° versetzte Hubzapfen -> echte gegenläufige „Box“-Bewegung (symmetrisch alle 180°)!
    // Prüfung: pinAngle = (phaseDeg + bankAngleDeg) mod 360
    cylinderSpecs: [
      { index: 0, number: 1, x: -1.45, bankIndex: 0, bankAngleDeg: -90, phaseDeg: 0, crankPinAngleDeg: 270 },
      { index: 1, number: 2, x: -0.85, bankIndex: 1, bankAngleDeg: 90, phaseDeg: 360, crankPinAngleDeg: 90 },
      { index: 2, number: 3, x: 0.85, bankIndex: 0, bankAngleDeg: -90, phaseDeg: 540, crankPinAngleDeg: 90 },
      { index: 3, number: 4, x: 1.45, bankIndex: 1, bankAngleDeg: 90, phaseDeg: 180, crankPinAngleDeg: 270 }
    ],
    cameraScale: 1.18,
    crankLength: 5.2,
    flywheelX: 2.7
  },
  boxer6: {
    id: 'boxer6',
    shortName: 'Boxer-6',
    name: 'Boxer-6',
    fullName: 'Sechszylinder-Boxermotor',
    cylinders: 6,
    valves: 24,
    displacementL: 3.0,
    firingOrder: '1 – 6 – 3 – 2 – 5 – 4',
    bankConfigLabel: '180° Boxer · DOHC 24V',
    bankAnglesDeg: [-90, 90],
    rodsPerPin: 1,
    allowedConcepts: ['otto', 'diesel'],
    // Echter 180°-Sechszylinder-Boxer (7 Hauptlager, 6 getrennte Hubzapfen in 60°-Schritten):
    // Gegenüberliegende Paare (1&2, 3&4, 5&6) erreichen OT exakt gleichzeitig, Zündabstand 120°,
    // null freie Massenkräfte und -momente 1. & 2. Ordnung!
    // Prüfung: pinAngle = (phaseDeg + bankAngleDeg) mod 360
    cylinderSpecs: [
      { index: 0, number: 1, x: -1.80, bankIndex: 0, bankAngleDeg: -90, phaseDeg: 360, crankPinAngleDeg: 270 },
      { index: 1, number: 2, x: -1.20, bankIndex: 1, bankAngleDeg: 90, phaseDeg: 0, crankPinAngleDeg: 90 },
      { index: 2, number: 3, x: -0.30, bankIndex: 0, bankAngleDeg: -90, phaseDeg: 120, crankPinAngleDeg: 30 },
      { index: 3, number: 4, x: 0.30, bankIndex: 1, bankAngleDeg: 90, phaseDeg: 480, crankPinAngleDeg: 210 },
      { index: 4, number: 5, x: 1.20, bankIndex: 0, bankAngleDeg: -90, phaseDeg: 600, crankPinAngleDeg: 150 },
      { index: 5, number: 6, x: 1.80, bankIndex: 1, bankAngleDeg: 90, phaseDeg: 240, crankPinAngleDeg: 330 }
    ],
    cameraScale: 1.28,
    crankLength: 5.9,
    flywheelX: 3.05
  },
  v6: {
    id: 'v6',
    shortName: 'V6',
    name: 'V6 (60°)',
    fullName: '60°-V6-Motor',
    cylinders: 6,
    valves: 24,
    displacementL: 3.0,
    firingOrder: '1 – 2 – 3 – 4 – 5 – 6',
    bankConfigLabel: '60° V-Motor · DOHC 24V',
    bankAnglesDeg: [-30, 30],
    rodsPerPin: 1,
    allowedConcepts: ['otto', 'diesel'],
    // Moderner Even-Fire 60°-V6 mit 60°-Split-Pin-Kurbelwelle (Zündabstand exakt 120°)
    // Prüfung: pinAngle = (phaseDeg + bankAngleDeg) mod 360
    cylinderSpecs: [
      { index: 0, number: 1, x: -1.78, bankIndex: 0, bankAngleDeg: -30, phaseDeg: 360, crankPinAngleDeg: 330 },
      { index: 1, number: 2, x: -1.32, bankIndex: 1, bankAngleDeg: 30, phaseDeg: 240, crankPinAngleDeg: 270 },
      { index: 2, number: 3, x: -0.22, bankIndex: 0, bankAngleDeg: -30, phaseDeg: 120, crankPinAngleDeg: 90 },
      { index: 3, number: 4, x: 0.22, bankIndex: 1, bankAngleDeg: 30, phaseDeg: 0, crankPinAngleDeg: 30 },
      { index: 4, number: 5, x: 1.32, bankIndex: 0, bankAngleDeg: -30, phaseDeg: 600, crankPinAngleDeg: 210 },
      { index: 5, number: 6, x: 1.78, bankIndex: 1, bankAngleDeg: 30, phaseDeg: 480, crankPinAngleDeg: 150 }
    ],
    cameraScale: 1.14,
    crankLength: 5.65,
    flywheelX: 2.95
  },
  v8: {
    id: 'v8',
    shortName: 'V8',
    name: 'V8 (90°)',
    fullName: '90°-Crossplane-V8',
    cylinders: 8,
    valves: 32,
    displacementL: 4.0,
    firingOrder: '1 – 8 – 4 – 3 – 6 – 5 – 7 – 2',
    bankConfigLabel: '90° Crossplane V8 · DOHC 32V',
    bankAnglesDeg: [45, -45],
    rodsPerPin: 2,
    allowedConcepts: ['otto', 'diesel'],
    // Klassischer 90°-Crossplane-V8: 4 gemeinsame Hubzapfen (45°, 135°, 315°, 225°),
    // je 2 Pleuel nebeneinander auf einem Hubzapfen, gleichmäßige Zündung alle 90°.
    cylinderSpecs: [
      { index: 0, number: 1, x: -2.28, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 360, crankPinAngleDeg: 45 },
      { index: 1, number: 2, x: -1.86, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 450, crankPinAngleDeg: 45 },
      { index: 2, number: 3, x: -0.88, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 90, crankPinAngleDeg: 135 },
      { index: 3, number: 4, x: -0.46, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 180, crankPinAngleDeg: 135 },
      { index: 4, number: 5, x: 0.46, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 630, crankPinAngleDeg: 315 },
      { index: 5, number: 6, x: 0.88, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 0, crankPinAngleDeg: 315 },
      { index: 6, number: 7, x: 1.86, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 540, crankPinAngleDeg: 225 },
      { index: 7, number: 8, x: 2.28, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 270, crankPinAngleDeg: 225 }
    ],
    cameraScale: 1.24,
    crankLength: 6.7,
    flywheelX: 3.48
  },
  w16: {
    id: 'w16',
    shortName: 'W16',
    name: 'W16 8,0 l Quad-Turbo',
    fullName: 'Bugatti 8,0 l W16 Quad-Turbo',
    cylinders: 16,
    valves: 64,
    displacementL: 8.0,
    firingOrder: '1 – 2 – 15 – 16 – 9 – 6 – 11 – 8 – 13 – 14 – 3 – 4 – 5 – 10 – 7 – 12',
    bankConfigLabel: 'W16 (4 Bänke) · DOHC 64V · Quad-Turbo',
    bankAnglesDeg: [-67.5, -22.5, 22.5, 67.5],
    rodsPerPin: 4,
    turboCount: 4,
    allowedConcepts: ['otto'],
    allowedTurboModes: ['wastegate', 'vtg'],
    defaultTurboMode: 'wastegate',
    ottoOnly: true,
    redlineRpm: 6900,
    maxRpm: 7200,
    compressionRatio: '9,0 : 1',
    // Kompakter Bugatti-W16 (4 Bänke à 4 Zylinder auf 4 gemeinsamen Hubzapfen,
    // 45° Bankstaffelung für volle Cutaway-Sichtbarkeit, Zündabstand exakt 45°).
    // Prüfung: (crankPinAngleDeg - bankAngleDeg) mod 360 === phaseDeg mod 360
    cylinderSpecs: [
      { index: 0, number: 1, x: -3.15, bankIndex: 0, bankAngleDeg: -67.5, phaseDeg: 360, crankPinAngleDeg: 292.5 },
      { index: 1, number: 2, x: -2.85, bankIndex: 1, bankAngleDeg: -22.5, phaseDeg: 315, crankPinAngleDeg: 292.5 },
      { index: 2, number: 3, x: -2.55, bankIndex: 2, bankAngleDeg: 22.5, phaseDeg: 630, crankPinAngleDeg: 292.5 },
      { index: 3, number: 4, x: -2.25, bankIndex: 3, bankAngleDeg: 67.5, phaseDeg: 585, crankPinAngleDeg: 292.5 },
      { index: 4, number: 5, x: -1.35, bankIndex: 0, bankAngleDeg: -67.5, phaseDeg: 540, crankPinAngleDeg: 112.5 },
      { index: 5, number: 6, x: -1.05, bankIndex: 1, bankAngleDeg: -22.5, phaseDeg: 135, crankPinAngleDeg: 112.5 },
      { index: 6, number: 7, x: -0.75, bankIndex: 2, bankAngleDeg: 22.5, phaseDeg: 450, crankPinAngleDeg: 112.5 },
      { index: 7, number: 8, x: -0.45, bankIndex: 3, bankAngleDeg: 67.5, phaseDeg: 45, crankPinAngleDeg: 112.5 },
      { index: 8, number: 9, x: 0.45, bankIndex: 0, bankAngleDeg: -67.5, phaseDeg: 180, crankPinAngleDeg: 112.5 },
      { index: 9, number: 10, x: 0.75, bankIndex: 1, bankAngleDeg: -22.5, phaseDeg: 495, crankPinAngleDeg: 112.5 },
      { index: 10, number: 11, x: 1.05, bankIndex: 2, bankAngleDeg: 22.5, phaseDeg: 90, crankPinAngleDeg: 112.5 },
      { index: 11, number: 12, x: 1.35, bankIndex: 3, bankAngleDeg: 67.5, phaseDeg: 405, crankPinAngleDeg: 112.5 },
      { index: 12, number: 13, x: 2.25, bankIndex: 0, bankAngleDeg: -67.5, phaseDeg: 0, crankPinAngleDeg: 292.5 },
      { index: 13, number: 14, x: 2.55, bankIndex: 1, bankAngleDeg: -22.5, phaseDeg: 675, crankPinAngleDeg: 292.5 },
      { index: 14, number: 15, x: 2.85, bankIndex: 2, bankAngleDeg: 22.5, phaseDeg: 270, crankPinAngleDeg: 292.5 },
      { index: 15, number: 16, x: 3.15, bankIndex: 3, bankAngleDeg: 67.5, phaseDeg: 225, crankPinAngleDeg: 292.5 }
    ],
    cameraScale: 1.48,
    crankLength: 8.3,
    flywheelX: 4.25
  },
  v16: {
    id: 'v16',
    shortName: 'V16',
    name: 'V16 8,3 l Tourbillon',
    fullName: 'Bugatti Tourbillon 8,3 l V16 Sauger',
    cylinders: 16,
    valves: 64,
    displacementL: 8.3,
    firingOrder: '1 – 8 – 4 – 16 – 12 – 15 – 11 – 14 – 10 – 13 – 9 – 7 – 3 – 6 – 2 – 5',
    bankConfigLabel: '90° V16 · DOHC 64V · 9.000 U/min Sauger',
    bankAnglesDeg: [45, -45],
    rodsPerPin: 2,
    turboCount: 0,
    allowedConcepts: ['otto'],
    allowedTurboModes: ['none'],
    defaultTurboMode: 'none',
    ottoOnly: true,
    redlineRpm: 9000,
    maxRpm: 9500,
    compressionRatio: '13,0 : 1',
    // Hochdrehzahl-90°-V16 (Bugatti Tourbillon / Cosworth): 8 gemeinsame Hubzapfen
    // in 45°-Schritten, Zündabstand exakt 45°, voll ausgeglichene Massenkräfte.
    cylinderSpecs: [
      { index: 0, number: 1, x: -4.97, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 360, crankPinAngleDeg: 45 },
      { index: 1, number: 2, x: -4.55, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 450, crankPinAngleDeg: 45 },
      { index: 2, number: 3, x: -3.61, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 540, crankPinAngleDeg: 225 },
      { index: 3, number: 4, x: -3.19, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 270, crankPinAngleDeg: 225 },
      { index: 4, number: 5, x: -2.25, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 405, crankPinAngleDeg: 90 },
      { index: 5, number: 6, x: -1.83, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 495, crankPinAngleDeg: 90 },
      { index: 6, number: 7, x: -0.89, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 585, crankPinAngleDeg: 270 },
      { index: 7, number: 8, x: -0.47, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 315, crankPinAngleDeg: 270 },
      { index: 8, number: 9, x: 0.47, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 630, crankPinAngleDeg: 315 },
      { index: 9, number: 10, x: 0.89, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 0, crankPinAngleDeg: 315 },
      { index: 10, number: 11, x: 1.83, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 90, crankPinAngleDeg: 135 },
      { index: 11, number: 12, x: 2.25, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 180, crankPinAngleDeg: 135 },
      { index: 12, number: 13, x: 3.19, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 675, crankPinAngleDeg: 0 },
      { index: 13, number: 14, x: 3.61, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 45, crankPinAngleDeg: 0 },
      { index: 14, number: 15, x: 4.55, bankIndex: 0, bankAngleDeg: 45, phaseDeg: 135, crankPinAngleDeg: 180 },
      { index: 15, number: 16, x: 4.97, bankIndex: 1, bankAngleDeg: -45, phaseDeg: 225, crankPinAngleDeg: 180 }
    ],
    cameraScale: 1.56,
    crankLength: 11.4,
    flywheelX: 5.82
  }
};

export const ENGINE_CONCEPTS = {
  otto: {
    id: 'otto',
    shortName: 'Otto-Sauger',
    name: 'Otto-Saugmotor (Saugrohreinspritzung)',
    fuelLabel: 'Benzin',
    hasTurbo: false,
    hasThrottle: true,
    hasSparkPlugs: true,
    directInjection: false,
    compressionRatio: '11,0 : 1',
    idleRpm: { r4: 800, r6: 650, boxer4: 750, boxer6: 650, v6: 700, v8: 650, w16: 650, v16: 750 },
    ignitionStartDeg: 348,
    redlineRpm: 6500,
    maxRpm: 7000,
    fuelHeatingValueMJkg: 42.7,
    fuelDensityGL: 745,
    maxEfficiencyCap: 0.40,
    finalDrive: 3.2,
    contourLevels: [250, 260, 280, 300, 350, 450],
    contourLabelRpms: [3675, 1850, 3900, 4850, 5800, 5100],
    loadHelp: 'Das Pedal öffnet die Drosselklappe und stellt hier zugleich die Motorlast ein.',
    mapNoteTemplate: 'Vereinfachtes Beispielkennfeld für einen klassischen {disp} {layoutName} Saugbenziner mit Saugrohreinspritzung, keine Messdaten.'
  },
  diesel: {
    id: 'diesel',
    shortName: 'Turbodiesel',
    name: 'Turbodiesel (Common-Rail DI + VTG-Turbo)',
    fuelLabel: 'Diesel',
    hasTurbo: true,
    hasThrottle: false,
    hasSparkPlugs: false,
    directInjection: true,
    compressionRatio: '16,5 : 1',
    idleRpm: { r4: 750, r6: 650, boxer4: 750, boxer6: 650, v6: 700, v8: 600 },
    ignitionStartDeg: 356,
    redlineRpm: 4500,
    maxRpm: 5000,
    fuelHeatingValueMJkg: 42.6,
    fuelDensityGL: 835,
    maxEfficiencyCap: 0.48,
    finalDrive: 2.48,
    contourLevels: [205, 215, 230, 255, 300, 400],
    contourLabelRpms: [2400, 1550, 2850, 3450, 4050, 3600],
    loadHelp: 'Ohne Drosselklappe dosiert das Pedal direkt die Einspritzmenge – der VTG-Turbolader baut lastabhängig Ladedruck auf.',
    mapNoteTemplate: 'Vereinfachtes Beispielkennfeld für einen {disp} {layoutName} Turbodiesel mit Common-Rail-Direkteinspritzung, keine Messdaten.'
  }
};

export const DEFAULT_ENGINE_CONFIG = { layout: 'r4', concept: 'otto', turboMode: 'none' };

export function allowedConceptsForLayout(layoutId) {
  const layout = ENGINE_LAYOUTS[layoutId] || ENGINE_LAYOUTS.r4;
  return layout.allowedConcepts || ['otto', 'diesel'];
}

export function allowedTurboModesFor(layoutId, conceptId) {
  const layout = ENGINE_LAYOUTS[layoutId] || ENGINE_LAYOUTS.r4;
  const concept = allowedConceptsForLayout(layout.id).includes(conceptId) ? conceptId : 'otto';
  if (layout.allowedTurboModes) return layout.allowedTurboModes;
  return concept === 'diesel' ? ['wastegate', 'vtg'] : ['none', 'wastegate', 'vtg'];
}

export function defaultTurboModeFor(layoutId, conceptId) {
  const layout = ENGINE_LAYOUTS[layoutId] || ENGINE_LAYOUTS.r4;
  const concept = allowedConceptsForLayout(layout.id).includes(conceptId) ? conceptId : 'otto';
  if (layout.defaultTurboMode) return layout.defaultTurboMode;
  return concept === 'diesel' ? 'vtg' : 'none';
}

export function resolveEngineConfig(layoutId = 'r4', conceptId = 'otto', turboModeInput) {
  const layout = ENGINE_LAYOUTS[layoutId] || ENGINE_LAYOUTS.r4;
  const allowedConcepts = allowedConceptsForLayout(layout.id);
  const concept = allowedConcepts.includes(conceptId) ? conceptId : allowedConcepts[0];
  const allowedTurbos = allowedTurboModesFor(layout.id, concept);
  const turboMode = allowedTurbos.includes(turboModeInput)
    ? turboModeInput
    : defaultTurboModeFor(layout.id, concept);
  return { layout: layout.id, concept, turboMode };
}

function clamp01(value) {
  return Math.max(0, Math.min(1, Number(value) || 0));
}

function smoothstep(a, b, value) {
  const t = clamp01((value - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/**
 * Erzeugt ein vollständiges physikalisches Motorprofil für jede gültige Kombination
 * aus Bauform (r4, r6, boxer4, boxer6, v6, v8, w16, v16), Konzept (otto, diesel) und
 * Aufladung (none, wastegate, vtg).
 */
export function buildEngineProfile(layoutId = 'r4', conceptId = 'otto', turboModeInput) {
  const resolved = resolveEngineConfig(layoutId, conceptId, turboModeInput);
  const layout = ENGINE_LAYOUTS[resolved.layout];
  const baseConcept = ENGINE_CONCEPTS[resolved.concept];
  const turbo = TURBO_MODES[resolved.turboMode];
  const hasTurbo = turbo.hasTurbo;
  const isVtg = turbo.isVtg;
  const turboCount = hasTurbo ? (layout.turboCount || 1) : 0;
  const isW16 = layout.id === 'w16';
  const isV16 = layout.id === 'v16';
  const isDiesel = baseConcept.id === 'diesel';

  const idleRpm = baseConcept.idleRpm[layout.id] ?? 700;
  const redlineRpm = layout.redlineRpm ?? baseConcept.redlineRpm;
  const maxRpm = layout.maxRpm ?? baseConcept.maxRpm;
  const compressionRatio = layout.compressionRatio
    ?? (!isDiesel && hasTurbo ? '9,5 : 1' : baseConcept.compressionRatio);

  const dispScale = layout.displacementL / 2.0;
  const isDefaultR4Otto = layout.id === 'r4' && !isDiesel && !hasTurbo;
  const isDefaultTurbo = resolved.turboMode === defaultTurboModeFor(layout.id, baseConcept.id);

  // Nm/bar skaliert exakt mit dem Hubraum: V_h [dm³] * 100 / (4π) ≈ 7.9577 * V_h
  const torqueNmPerBar = isDefaultR4Otto ? 15.915 : Number((15.915 * dispScale).toFixed(3));
  const isBoxer = layout.id === 'boxer4' || layout.id === 'boxer6';
  const boxerBonus = isBoxer && !isDiesel ? 1.03 : 1.0;

  const conceptShortName = isDiesel
    ? (isVtg ? 'Turbodiesel' : 'Turbodiesel (WG)')
    : isW16
      ? (isVtg ? 'Quad-VTG' : 'Quad-Turbo')
      : isV16
        ? 'V16-Sauger'
        : hasTurbo
          ? (isVtg ? 'Otto VTG-Turbo' : 'Otto-Turbo')
          : 'Otto-Sauger';

  const turboLabel = turboCount > 1
    ? `${turboCount}× ${isVtg ? 'VTG-Turbolader' : 'Standard-Turbolader (Wastegate)'}`
    : turbo.label;

  const loadHelp = isDiesel
    ? (isVtg
      ? 'Ohne Drosselklappe dosiert das Pedal direkt die Einspritzmenge – der VTG-Turbolader verstellt seine Leitschaufeln für schnellen Ladedruckaufbau.'
      : 'Ohne Drosselklappe dosiert das Pedal direkt die Einspritzmenge – der Standard-Turbolader regelt den Spitzendruck über das Wastegate.')
    : hasTurbo
      ? (isVtg
        ? 'Die Drosselklappe steuert die Last; die verstellbaren VTG-Leitschaufeln reduzieren das Turboloch bei niedrigen Drehzahlen.'
        : 'Die Drosselklappe steuert die Last; der klassische Wastegate-Turbolader baut ab mittleren Drehzahlen kräftigen Ladedruck auf.')
      : baseConcept.loadHelp;

  const concept = {
    ...baseConcept,
    shortName: conceptShortName,
    hasTurbo,
    isVtg,
    turboMode: turbo.id,
    turboCount,
    turboLabel,
    redlineRpm,
    maxRpm,
    compressionRatio,
    loadHelp
  };

  // Volllast-Drehmomentkurve
  function fullTorqueNmForProfile(rpmInput) {
    const rpm = Math.max(0, Math.min(maxRpm, Number(rpmInput) || 0));
    const x = rpm / 1000;

    if (!isDiesel && isV16) {
      // Bugatti Tourbillon 8,3 l V16 Sauger: ~900 Nm @ 6.750 U/min, ~735 kW (1.000 PS) @ 9.000 U/min
      const lowRise = smoothstep(200, 1900, rpm);
      const midSwell = 640 + 260 * Math.exp(-(((x - 6.75) / 3.35) ** 2));
      const highBreathe = 1 - 0.08 * smoothstep(8200, 9300, rpm);
      const limiter = 1 - 0.50 * smoothstep(redlineRpm, maxRpm, rpm);
      return midSwell * lowRise * highBreathe * limiter;
    }

    if (!isDiesel && isW16) {
      // Bugatti 8,0 l W16 Quad-Turbo: ~1.600 Nm Plateau, ~1.103 kW (1.500 PS) @ 6.700 U/min
      const lowRise = smoothstep(200, 1250, rpm);
      const spool = isVtg
        ? 0.44 + 0.56 * smoothstep(1150, 2100, rpm)
        : 0.36 + 0.64 * smoothstep(1700, 3150, rpm);
      const plateau = 0.96 + 0.04 * Math.exp(-(((x - 4.2) / 2.2) ** 2));
      const topFade = 1 - 0.015 * smoothstep(6200, 7150, rpm);
      const limiter = 1 - 0.52 * smoothstep(redlineRpm, maxRpm, rpm);
      return (isVtg ? 1615 : 1600) * lowRise * spool * plateau * topFade * limiter;
    }

    if (!isDiesel && hasTurbo) {
      // Aufgeladener Ottomotor (Standard-Wastegate vs. VTG-Lader)
      const lowRise = smoothstep(200, 1300, rpm);
      const spool = isVtg
        ? 0.48 + 0.52 * smoothstep(1200, 2250, rpm)
        : 0.40 + 0.60 * smoothstep(1850, 3300, rpm);
      const peakShape = (325 + 32 * Math.exp(-(((x - 3.7) / 1.9) ** 2))) * dispScale * boxerBonus;
      const highDrop = 1 - 0.20 * smoothstep(5100, 6800, rpm);
      const limiter = 1 - 0.50 * smoothstep(redlineRpm, maxRpm, rpm);
      return peakShape * (isVtg ? 1.02 : 0.98) * lowRise * spool * highDrop * limiter;
    }

    if (!isDiesel) {
      const lowRise = smoothstep(200, 2000, rpm);
      const peakOffset = (x - 4.25) / 2.65;
      const baseTorque = (125 + 75 * Math.exp(-(peakOffset ** 2))) * dispScale * boxerBonus;
      const highDrop = 1 - 0.12 * smoothstep(5900, 7200, rpm);
      const limiter = 1 - 0.48 * smoothstep(redlineRpm, maxRpm, rpm);
      return baseTorque * lowRise * highDrop * limiter;
    }

    // Turbodiesel (Common-Rail + VTG vs. Standard-Wastegate):
    const lowRise = smoothstep(200, 1150, rpm);
    const turboSpool = isVtg
      ? 0.46 + 0.54 * smoothstep(1050, 1850, rpm)
      : 0.39 + 0.61 * smoothstep(1450, 2650, rpm);
    const plateau = isVtg
      ? 0.86 + 0.14 * Math.exp(-(((x - 2.25) / 1.15) ** 2))
      : 0.84 + 0.16 * Math.exp(-(((x - 2.65) / 1.05) ** 2));
    const topFade = 1 - 0.34 * smoothstep(2850, 4650, rpm);
    const limiter = 1 - 0.58 * smoothstep(redlineRpm, maxRpm, rpm);
    const baseDieselNm = (isVtg ? 385 : 374) * dispScale * (isBoxer ? 0.96 : 1.0);
    return baseDieselNm * lowRise * turboSpool * plateau * topFade * limiter;
  }

  // Reibung, Ladungswechsel & indizierter Wirkungsgrad
  function fuelModelForProfile(rpm, load, bmep) {
    const x = rpm / 1000;
    if (!isDiesel && isV16) {
      const fmep = 0.84 + 0.068 * x + 0.009 * x ** 2;
      const pmep = 1.45 * (1 - load ** 1.7);
      const etaI = 0.415 - 0.028 * ((x - 4.6) / 4.4) ** 2;
      const knock = 1 - 0.065 * smoothstep(0.82, 1, load)
        - 0.025 * smoothstep(7.5, 9.0, x) * smoothstep(0.85, 1, load);
      return { totalPressureBar: bmep + fmep + pmep, indicatedEfficiency: etaI * knock };
    }
    if (!isDiesel && hasTurbo) {
      const fmep = 0.82 + 0.08 * x + 0.013 * x ** 2;
      const pmep = 1.15 * (1 - load ** 1.55) + (isVtg ? 0 : 0.08 * (1 - smoothstep(1500, 3000, rpm)));
      const etaI = (isVtg ? 0.412 : 0.405) - 0.028 * ((x - 3.0) / 3.2) ** 2;
      const knock = 1 - 0.075 * smoothstep(0.80, 1, load)
        - 0.035 * smoothstep(5.2, 6.8, x) * smoothstep(0.82, 1, load);
      return { totalPressureBar: bmep + fmep + pmep, indicatedEfficiency: etaI * knock };
    }
    if (!isDiesel) {
      const fmep = 0.78 + 0.08 * x + 0.014 * x ** 2;
      const pmep = 1.53 * (1 - load ** 1.7);
      const etaI = 0.404 - 0.030 * ((x - 2.7) / 3.2) ** 2;
      const knock = 1 - 0.085 * smoothstep(0.78, 1, load)
        - 0.035 * smoothstep(5, 6.5, x) * smoothstep(0.8, 1, load);
      return { totalPressureBar: bmep + fmep + pmep, indicatedEfficiency: etaI * knock };
    }

    // Turbodiesel: keine Drosselklappe -> minimaler PMEP, höhere Kompression -> höheres η_i (~45,2 %)
    const fmep = 0.95 + 0.11 * x + 0.022 * x ** 2;
    const pmep = 0.34 * (1 - load ** 1.4) + 0.08 * x * 0.25 + (isVtg ? 0 : 0.07 * (1 - smoothstep(1400, 2600, rpm)));
    const etaI = (isVtg ? 0.452 : 0.445) - 0.036 * ((x - 2.15) / 2.2) ** 2;
    const smokeLimit = 1 - 0.045 * smoothstep(0.86, 1.0, load) * smoothstep(3.3, 4.6, x);
    return { totalPressureBar: bmep + fmep + pmep, indicatedEfficiency: etaI * smokeLimit };
  }

  // Maximaler Ladedruck & Ladedruckkennfeld (Überdruck in bar)
  const maxBoostBar = !hasTurbo
    ? 0
    : isDiesel
      ? (layout.cylinders >= 6 ? 1.85 : 1.65)
      : isW16
        ? 1.85
        : (isVtg ? 1.45 : 1.40);

  function boostBarForProfile(rpmInput, loadInput) {
    if (!hasTurbo) return 0;
    const rpm = Math.max(0, Math.min(maxRpm, Number(rpmInput) || 0));
    const load = clamp01(loadInput);
    let spool;
    let highDrop;
    if (isDiesel) {
      spool = isVtg ? smoothstep(900, 1950, rpm) : smoothstep(1350, 2600, rpm);
      highDrop = 1 - 0.14 * smoothstep(3800, 4900, rpm);
    } else if (isW16) {
      spool = isVtg ? smoothstep(1050, 2150, rpm) : smoothstep(1600, 3100, rpm);
      highDrop = 1 - 0.08 * smoothstep(6100, 7100, rpm);
    } else {
      spool = isVtg ? smoothstep(1100, 2250, rpm) : smoothstep(1750, 3250, rpm);
      highDrop = 1 - 0.12 * smoothstep(5400, 6800, rpm);
    }
    return maxBoostBar * spool * highDrop * (0.08 + 0.92 * (load ** 1.15));
  }

  // Aktuator-Stellung für VTG-Leitschaufeln (0 = eng/steil, 1 = weit/offen) bzw. Wastegate-Klappe (0 = zu, 1 = offen)
  function turboActuatorForProfile(rpmInput, loadInput) {
    if (!hasTurbo) return { vaneOpen: 0, wastegateOpen: 0, label: '' };
    const rpm = Math.max(idleRpm, Math.min(maxRpm, Number(rpmInput) || idleRpm));
    const load = clamp01(loadInput);
    if (isVtg) {
      const loadDrive = smoothstep(0.08, 0.62, load);
      const rpmOpen = smoothstep(idleRpm + 250, redlineRpm * 0.84, rpm);
      const activeVane = 0.08 + 0.88 * Math.pow(rpmOpen, 0.85);
      const relaxedVane = 0.62 + 0.26 * rpmOpen;
      const vaneOpen = clamp01(relaxedVane * (1 - loadDrive) + activeVane * loadDrive);
      const label = vaneOpen < 0.32
        ? 'eng · max. Anströmung'
        : vaneOpen < 0.68
          ? 'mittel · Regelbereich'
          : 'weit · hoher Durchsatz';
      return { vaneOpen, wastegateOpen: 0, label };
    }
    const boost = boostBarForProfile(rpm, load);
    const boostNorm = maxBoostBar > 0 ? clamp01(boost / maxBoostBar) : 0;
    const rpmExcess = smoothstep(redlineRpm * 0.38, redlineRpm * 0.85, rpm);
    const wastegateOpen = clamp01(smoothstep(0.55, 0.96, boostNorm) * (0.28 + 0.72 * rpmExcess) * smoothstep(0.22, 0.72, load));
    const label = wastegateOpen < 0.08
      ? 'geschlossen · voller Abgasstrom'
      : wastegateOpen < 0.45
        ? 'teilweise offen · Ladedruckregelung'
        : 'weit offen · Überdruck-Bypass';
    return { vaneOpen: 0, wastegateOpen, label };
  }

  // Maxima & gerundete Voreinstellungen direkt aus der Kurve bestimmen
  let maxTorqueNm = 0;
  let peakTorqueRpm = 0;
  let maxPowerKW = 0;
  let peakPowerRpm = 0;
  for (let r = idleRpm; r <= maxRpm; r += 25) {
    const t = fullTorqueNmForProfile(r);
    const p = (t * 2 * Math.PI * r) / 60000;
    if (t > maxTorqueNm) { maxTorqueNm = t; peakTorqueRpm = r; }
    if (p > maxPowerKW) { maxPowerKW = p; peakPowerRpm = r; }
  }

  const roundedMaxTorque = isDefaultR4Otto ? 200 : Math.round(maxTorqueNm);
  const roundedMaxPower = isDefaultR4Otto ? 109 : Math.round(maxPowerKW);
  const presetPeakTorqueRpm = isDefaultR4Otto ? 4250 : Math.round(peakTorqueRpm / 50) * 50;
  const presetPeakPowerRpm = isDefaultR4Otto ? 5950 : Math.round(peakPowerRpm / 50) * 50;
  const cruiseRpm = isDefaultR4Otto
    ? 2400
    : isW16
      ? 1750
      : isV16
        ? 2100
        : isDiesel
          ? 1800
          : (layout.cylinders >= 6 ? 2100 : 2400);
  const cruiseLoad = isDefaultR4Otto
    ? 0.38
    : isW16
      ? 0.10
      : isV16
        ? 0.12
        : isDiesel
          ? Math.max(0.16, Math.round((0.36 / dispScale) * 100) / 100)
          : Math.max(0.14, Math.round(((hasTurbo ? 0.28 : 0.38) / dispScale) * 100) / 100);

  const dispText = `${layout.displacementL.toFixed(1).replace('.', ',')} l`;
  const finalDrive = isDefaultR4Otto
    ? 3.2
    : isW16
      ? 2.15
      : isV16
        ? 2.55
        : Number((baseConcept.finalDrive / (1 + (dispScale - 1) * 0.12)).toFixed(2));

  const contourLevels = isV16
    ? [240, 250, 270, 295, 345, 440]
    : (!isDiesel && hasTurbo)
      ? [245, 255, 275, 300, 350, 450]
      : baseConcept.contourLevels;

  const contourLabelRpms = isV16
    ? [5100, 2500, 5600, 6800, 8200, 7400]
    : isW16
      ? [3300, 1750, 3900, 4900, 6100, 5400]
      : baseConcept.contourLabelRpms;

  const mapNote = isW16
    ? `Vereinfachtes Beispielkennfeld für den ${dispText} ${layout.fullName} mit ${turboLabel}, keine Messdaten.`
    : isV16
      ? `Vereinfachtes Beispielkennfeld für den hochdrehenden ${dispText} ${layout.fullName} (bis 9.000 U/min), keine Messdaten.`
      : (!isDiesel && hasTurbo)
        ? `Vereinfachtes Beispielkennfeld für einen ${dispText} ${layout.fullName} Turbobenziner mit ${turboLabel}, keine Messdaten.`
        : baseConcept.mapNoteTemplate
          .replace('{disp}', dispText)
          .replace('{layoutName}', layout.fullName);

  const key = isDefaultTurbo
    ? `${layout.id}_${baseConcept.id}`
    : `${layout.id}_${baseConcept.id}_${turbo.id}`;

  return {
    key,
    layout,
    concept,
    turbo,
    turboMode: turbo.id,
    hasTurbo,
    isVtg,
    turboCount,
    isDefaultR4Otto,
    specs: {
      displacementL: layout.displacementL,
      cylinders: layout.cylinders,
      valves: layout.valves,
      compressionRatio,
      firingOrder: layout.firingOrder,
      idleRpm,
      redlineRpm,
      maxRpm,
      maxTorqueNm: roundedMaxTorque,
      maxPowerKW: roundedMaxPower
    },
    torqueNmPerBar,
    fuelHeatingValueMJkg: baseConcept.fuelHeatingValueMJkg,
    fuelDensityGL: baseConcept.fuelDensityGL,
    maxEfficiencyCap: baseConcept.maxEfficiencyCap,
    finalDrive,
    contourLevels,
    contourLabelRpms,
    presets: [
      { label: 'Leerlauf', rpm: idleRpm, load: 0 },
      { label: 'Cruise', rpm: cruiseRpm, load: Math.round(cruiseLoad * 100) },
      { label: 'Max Nm', rpm: presetPeakTorqueRpm, load: 100 },
      { label: 'Max kW', rpm: presetPeakPowerRpm, load: 100 }
    ],
    cruiseRpm,
    cruiseLoad,
    shiftThresholds: isDiesel
      ? { partLoadShiftRpm: 2250, fullLoadShiftRpm: 3950, minShiftRpm: 1150 }
      : isV16
        ? { partLoadShiftRpm: 3600, fullLoadShiftRpm: 8400, minShiftRpm: 1400 }
        : { partLoadShiftRpm: 3000, fullLoadShiftRpm: 5500, minShiftRpm: 1300 },
    peakTorqueBand: isDiesel
      ? (isVtg ? [1650, 2900] : [2100, 3200])
      : isW16
        ? [2000, 6000]
        : isV16
          ? [6000, 7600]
          : hasTurbo
            ? (isVtg ? [2200, 4800] : [2900, 5000])
            : [3800, 4700],
    peakPowerMinRpm: isDiesel ? 3700 : isV16 ? 8200 : isW16 ? 6200 : 5700,
    subtitle: `${dispText} · ${layout.bankConfigLabel}`,
    badgeLabel: `${layout.shortName} · ${conceptShortName}`,
    mapNote,
    fullTorqueNm: fullTorqueNmForProfile,
    fuelModel: fuelModelForProfile,
    boostBar: boostBarForProfile,
    turboActuator: turboActuatorForProfile
  };
}
