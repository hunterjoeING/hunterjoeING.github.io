// USS Nimitz (CVN-68) – Single Source of Truth for Dimensions, Flight Deck, Sub-Deck Machinery, Hotspots & Presets
// Coordinate System: 1 unit = 1 meter (right-handed, matching f14_tomcat.glb!)
//   +X = Forward / Bow (+166.4 m)      -X = Aft / Stern (-166.4 m)
//   +Y = Up (Waterline = 0 m, Flight Deck = 20.0 m)
//   +Z = Starboard / Right (Island side)  -Z = Port / Left (Angled Deck side)

export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;
export const KT_TO_MS = 0.514444;
export const MS_TO_KT = 1 / KT_TO_MS;
export const M_TO_FT = 3.28084;

export const NIMITZ_SPECS = Object.freeze({
  identity: {
    name: 'USS Nimitz (CVN-68)',
    hullNumber: '68',
    className: 'Nimitz-Klasse (Flugzeugträger)',
    lengthM: 332.8,
    beamFlightDeckM: 76.8,
    beamWaterlineM: 40.8,
    flightDeckHeightM: 20.0,
    hangarDeckHeightM: 10.5,
    galleryDeckHeightM: 16.5,
    draftM: 11.3,
    displacementTons: 100020,
    propulsion: '2× Westinghouse A4W Druckwasserreaktoren (194 MW)',
    cruiseSpeedKt: 28.0
  },

  hull: {
    bowX: 166.4,
    sternX: -166.4,
    waterlineY: 0.0,
    keelY: -11.3,
    deckY: 20.0,
    deckThickness: 0.65
  },

  // 9° Port-Angled Landing Deck (runs from stern-starboard toward bow-port)
  // Heading vector in XZ: (cos(9°), 0, -sin(9°))
  angledDeck: {
    angleDeg: 9.0,
    angleRad: 9.0 * DEG2RAD,
    // Touchdown reference origin on centerline (stern ramp edge of angled deck)
    rampX: -162.0,
    rampZ: 4.5,
    lengthM: 237.0,
    widthM: 32.0,
    // Target glideslope (3.5°) intersecting ideal touchdown point (Wire 3)
    glideslopeDeg: 3.5,
    glideslopeRad: 3.5 * DEG2RAD,
    // Distance along angled centerline from ramp edge to each arresting wire (meters)
    wiresS: Object.freeze([42.0, 54.0, 66.0, 78.0]),
    wireSpanHalfM: 14.5,
    wireMaxRunoutM: 94.0
  },

  // 4 Steam Catapults (C-13 Mod 1, 94.5 m stroke)
  // Cat 1 (starboard bow) is the primary animated & playable launch track
  catapults: Object.freeze([
    {
      id: 'cat1',
      label: 'Katapult 1 (Steuerbord Bug)',
      startX: 54.0,
      endX: 148.5,
      z: 9.2,
      headingRad: 0.0,
      strokeM: 94.5,
      jbdX: 40.5,
      jbdZ: 9.2,
      jbdWidth: 11.2
    },
    {
      id: 'cat2',
      label: 'Katapult 2 (Backbord Bug)',
      startX: 50.0,
      endX: 144.5,
      z: -6.8,
      headingRad: 0.015,
      strokeM: 94.5,
      jbdX: 36.5,
      jbdZ: -6.8,
      jbdWidth: 11.2
    },
    {
      id: 'cat3',
      label: 'Katapult 3 (Winkeldeck Innen)',
      startX: -14.0,
      endX: 78.0,
      z: -16.5,
      headingRad: 0.08,
      strokeM: 92.0,
      jbdX: -27.0,
      jbdZ: -15.4,
      jbdWidth: 10.5
    },
    {
      id: 'cat4',
      label: 'Katapult 4 (Winkeldeck Außen)',
      startX: -20.0,
      endX: 70.0,
      z: -29.5,
      headingRad: 0.08,
      strokeM: 90.0,
      jbdX: -32.5,
      jbdZ: -28.4,
      jbdWidth: 10.5
    }
  ]),

  // Island Superstructure (Starboard +Z, slimmer beam & longer longitudinal profile)
  island: {
    centerX: -38.0,
    centerZ: 31.6,
    lengthM: 42.0,
    widthM: 9.2,
    baseY: 20.0,
    bridgeHeightM: 22.0,
    mastTopY: 62.0
  },

  // 4 Flush Deck-Edge Aircraft Elevators (25.0 m × 15.8 m — authentic CVN-68 proportions, outer edge 100% flush with flight deck!)
  elevatorDims: Object.freeze({
    lengthX: 25.0,
    depthZ: 15.8,
    deckEdgeZ: 35.5,
    deckNotchZ: 19.55,     // Starboard flight-deck cutout inner edge
    innerEdgeZ: 19.70,     // 0.15 m clearance from deck notch wall
    outerEdgeZ: 35.50,     // 100% flush with starboard flight deck silhouette (zero balcony overhang)
    centerZ: 27.60,        // [19.70 .. 35.50]
    jetCenterZ: 29.80,     // Default / Elev 1 (+PI/2 nose inward): nose tip 20.84 (> 19.55), wheels [25.03..31.24] on pad, tail overhangs sea
    jetCenterZ_elev1: 29.80,
    jetCenterZ_elev2: 28.80, // Elev 2 (-PI/2 nose outward): tail 20.92 (> 19.55), wheels [27.36..33.57] on pad, nose overhangs sea
    hangarFloorY: 11.2,
    hangarWallZ: 19.40,
    doorWidthX: 22.0,
    doorHeightY: 7.4
  }),
  elevators: Object.freeze([
    { id: 'elev1', label: 'Aufzug 1 (Steuerbord Vorne)', x: 34.0, z: 19.70, outerZ: 35.50, side: 1 },
    { id: 'elev2', label: 'Aufzug 2 (Steuerbord Mitte)', x: 2.0, z: 19.70, outerZ: 35.50, side: 1 },
    { id: 'elev3', label: 'Aufzug 3 (Steuerbord Achtern)', x: -86.0, z: 19.70, outerZ: 35.50, side: 1 },
    { id: 'elev4', label: 'Aufzug 4 (Backbord Achtern)', x: -102.0, z: -22.70, outerZ: -38.50, side: -1 }
  ]),

  // IFLOLS ("Meatball") Optical Landing System on Port Sponson
  iflols: {
    x: -76.0,
    y: 22.2,
    z: -33.8
  },

  // 3 Mk 15 Phalanx CIWS Sponson Mounts (anchored flush to bow/stern gallery & flared hull)
  // yawRad: 0 = +X bow, -PI/2 = +Z starboard
  // Strict seaward-only firing arcs (No-Fire-Zone protects flight deck, parked F-14s & island)
  ciws: Object.freeze([
    {
      id: 'ciws-stbd-bow',
      label: 'Phalanx 1 (Steuerbord Bug)',
      x: 114.0,
      y: 18.4,
      z: 26.0,
      baseYawRad: -1.18, // Starboard-bow open sea sector (-67.6°)
      minYawOffset: -1.12, // Aft limit -131.8° (>=12° clear of starboard sponson, parked F-14s & island)
      maxYawOffset: 0.80,  // Bow limit -21.8° (>=12° clear of bow flight deck)
      isPrimary: true
    },
    {
      id: 'ciws-port-bow',
      label: 'Phalanx 2 (Backbord Bug)',
      x: 108.0,
      y: 18.2,
      z: -29.8,
      baseYawRad: 1.25, // Port-bow open sea sector (+71.6°)
      minYawOffset: -1.16, // Bow limit +5.2° (strictly port of bow deck)
      maxYawOffset: 1.16,  // Aft limit +138.1° (>=13° clear of angled deck corner)
      isPrimary: false
    },
    {
      id: 'ciws-stern',
      label: 'Phalanx 3 (Heck Steuerbord)',
      x: -160.0,
      y: 17.8,
      z: 25.2,
      baseYawRad: -1.77, // Aft-starboard open sea sector (-101.4°)
      minYawOffset: -1.16, // Stern limit -167.9° (>=12° clear of stern deck)
      maxYawOffset: 1.16,  // Fwd-stbd limit -35.0° (>=13° clear of starboard sponson, F-14s & island)
      isPrimary: false
    }
  ]),

  // Under-deck machinery elevations (visible via X-Ray Flight Deck transparency)
  machinery: {
    catCylinderY: 18.2,
    catCylinderSpacingZ: 0.85,
    catCylinderRadius: 0.34,
    arrestingEngineY: 15.6,
    arrestingRoomX: -98.0,
    arrestingRoomZ: 8.5,
    sheaveY: 18.7
  },

  // F-14D carrier stance offsets (scaled 0.90 for crisp flush-elevator wheel clearance & monumental carrier proportions)
  f14: {
    scale: 0.90,
    gearHeightM: 1.962,        // Fuselage center Y above deck when on landing gear (2.18 * 0.90)
    noseGearOffsetX: 4.77,     // Nose gear launch bar X offset relative to F-14 origin (5.30 * 0.90)
    mainGearOffsetX: -1.44,    // Main gear X offset relative to F-14 origin (-1.60 * 0.90)
    noseTipOffsetX: 8.964,     // Nose tip X offset (9.96 * 0.90)
    tailTipOffsetX: -7.875,    // Tail nozzle X offset (-8.75 * 0.90)
    hookHingeLocalX: -6.0075,  // -6.675 * 0.90
    hookHingeLocalY: -0.4122,  // -0.458 * 0.90
    hookLengthM: 2.115,        // 2.35 * 0.90
    launchSpeedKt: 165.0,
    approachSpeedKt: 138.0
  }
});

/**
 * Converts angled-deck local coordinates (s = meters forward from ramp edge,
 * lateral = meters right of angled centerline, h = meters above flight deck)
 * into world-space (x, y, z) coordinates.
 */
export function angledToWorld(s, lateral = 0, h = 0) {
  const { rampX, rampZ, angleRad } = NIMITZ_SPECS.angledDeck;
  const cosA = Math.cos(angleRad);
  const sinA = Math.sin(angleRad);
  // Forward unit vector along angled deck: (cosA, 0, -sinA)
  // Right (starboard) unit vector perpendicular to angled deck: (sinA, 0, cosA)
  return {
    x: rampX + s * cosA + lateral * sinA,
    y: NIMITZ_SPECS.hull.deckY + h,
    z: rampZ - s * sinA + lateral * cosA
  };
}

/**
 * Converts world-space (x, y, z) into angled-deck local coordinates (s, lateral, h).
 */
export function worldToAngled(x, y, z) {
  const { rampX, rampZ, angleRad } = NIMITZ_SPECS.angledDeck;
  const dx = x - rampX;
  const dz = z - rampZ;
  const cosA = Math.cos(angleRad);
  const sinA = Math.sin(angleRad);
  return {
    s: dx * cosA - dz * sinA,
    lateral: dx * sinA + dz * cosA,
    h: y - NIMITZ_SPECS.hull.deckY
  };
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep01(e0, e1, v) {
  const t = clamp01((v - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

/**
 * Forward-raked clipper bow stem X(y): rakes smoothly from x=147.5 at keel -> 159.0 at WL -> 166.4 at deck.
 */
export function evalNimitzBowX(y) {
  const u = clamp01((y + 11.3) / (19.35 + 11.3));
  return 147.5 + 18.9 * Math.pow(u, 0.92);
}

/**
 * Stern transom X(y): rakes slightly aft toward the flight deck overhang.
 */
export function evalNimitzSternX(y) {
  const u = clamp01((y + 11.3) / (19.35 + 11.3));
  return -157.5 - 8.5 * Math.pow(u, 1.15);
}

/**
 * Evaluates exact port (-Z) and starboard (+Z) hull half-beams at longitudinal station x and height y.
 * Shared single source of truth for hull lofting, CIWS sponson brackets, bow bulkheads, and bow wake.
 */
export function evalNimitzHullZ(x, y) {
  const xStern = evalNimitzSternX(y);
  const xBow = evalNimitzBowX(y);
  const t = clamp01((x - xStern) / Math.max(1, xBow - xStern));

  const bowStart = 66.0;
  let bowFactor = 1.0;
  if (x > bowStart) {
    const bu = clamp01((x - bowStart) / Math.max(1, xBow - bowStart));
    bowFactor = Math.pow(Math.max(0, 1.0 - bu), 0.78);
  }
  let sternFactor = 1.0;
  if (x < -126.0) {
    const su = clamp01((-126.0 - x) / Math.max(1, -126.0 - xStern));
    sternFactor = 1.0 - 0.28 * su * su;
  }

  const bilge = y < 0 ? (1.0 - 0.30 * Math.pow(clamp01(-y / 11.3), 1.65)) : 1.0;
  const wlHalf = 20.4 * bowFactor * sternFactor * bilge;

  const flareU = smoothstep01(11.0, 19.35, y);
  const flareCurve = Math.pow(flareU, 1.45);

  let stbdTop = 26.8;
  if (x > 78.0) {
    const u = clamp01((x - 78.0) / Math.max(1, xBow - 78.0));
    stbdTop = 26.8 * Math.pow(Math.max(0, 1.0 - u), 0.68);
  } else if (x < -112.0) {
    const u = clamp01((-112.0 - x) / Math.max(1, -112.0 - xStern));
    stbdTop = 26.8 - 6.8 * u * u;
  }

  let portTop = 29.8;
  if (x > 84.0) {
    const u = clamp01((x - 84.0) / Math.max(1, xBow - 84.0));
    portTop = 29.8 * Math.pow(Math.max(0, 1.0 - u), 0.72);
  } else if (x < -116.0) {
    const u = clamp01((-116.0 - x) / Math.max(1, -116.0 - xStern));
    portTop = 29.8 - 10.2 * u * u;
  }

  const tipPinch = t > 0.995 ? 0.0 : 1.0;
  const zStbd = (wlHalf + (Math.max(wlHalf, stbdTop) - wlHalf) * flareCurve) * tipPinch;
  const zPort = -(wlHalf + (Math.max(wlHalf, portTop) - wlHalf) * flareCurve) * tipPinch;
  return { x, zPort, zStbd };
}

export const WEATHER_PRESETS = Object.freeze({
  day: {
    id: 'day',
    label: 'Klarer Tag',
    sunElevationDeg: 29,
    sunAzimuthDeg: 118,
    sunColor: 0xfff4de,
    sunIntensity: 3.15,
    hemiSky: 0xb8dcff,
    hemiGround: 0x2a4968,
    hemiIntensity: 1.32,
    fillColor: 0x7dd3fc,
    fillIntensity: 0.58,
    skyTop: [0.07, 0.25, 0.56],
    skyHorizon: [0.58, 0.76, 0.91],
    fogColor: 0x8fb8d9,
    fogDensity: 0.00038,
    waterDeep: [0.008, 0.052, 0.125],
    waterShallow: [0.025, 0.195, 0.305],
    waveHeight: 1.05,
    waveChop: 1.15,
    exposure: 1.08
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset (Gold)',
    sunElevationDeg: 11.5,
    sunAzimuthDeg: 210,
    sunColor: 0xff944d,
    sunIntensity: 3.25,
    hemiSky: 0xffbc8a,
    hemiGround: 0x222c46,
    hemiIntensity: 1.02,
    fillColor: 0x60a5fa,
    fillIntensity: 0.45,
    skyTop: [0.07, 0.11, 0.27],
    skyHorizon: [0.94, 0.49, 0.27],
    fogColor: 0xc27752,
    fogDensity: 0.00046,
    waterDeep: [0.012, 0.036, 0.105],
    waterShallow: [0.09, 0.13, 0.22],
    waveHeight: 0.95,
    waveChop: 1.0,
    exposure: 1.10
  },
  swell: {
    id: 'swell',
    label: 'Nordatlantik-Seegang',
    sunElevationDeg: 24,
    sunAzimuthDeg: 145,
    sunColor: 0xe2efff,
    sunIntensity: 2.25,
    hemiSky: 0xa5b7cc,
    hemiGround: 0x1b3248,
    hemiIntensity: 1.35,
    fillColor: 0x94a3b8,
    fillIntensity: 0.52,
    skyTop: [0.16, 0.24, 0.34],
    skyHorizon: [0.53, 0.62, 0.70],
    fogColor: 0x879ba9,
    fogDensity: 0.00056,
    waterDeep: [0.008, 0.042, 0.088],
    waterShallow: [0.03, 0.135, 0.195],
    waveHeight: 2.15,
    waveChop: 1.6,
    exposure: 1.04
  }
});

export const CAMERA_PRESETS = Object.freeze([
  {
    id: 'overview',
    key: '1',
    label: 'Gesamt',
    position: [230, 92, 185],
    target: [0, 22, 0],
    infoBadge: 'CVN-68 · 332,8 m · 100.020 t',
    infoTitle: 'USS Nimitz (CVN-68) – Flugzeugträger',
    infoText: 'Schwimmender Flughafen mit zwei A4W-Kernreaktoren, 9°-Winkeldeck für gleichzeitige Starts und Landungen sowie 28 kt Fahrt gegen den Wind.',
    infoBullets: [
      'Flugdeck: 332,8 m Länge × 76,8 m Breite (1,8 ha Fläche)',
      '4 Dampfkatapulte C-13 (0 → 165 kt in 2,2 s)',
      '4 Fangseile Mk 7 Mod 3 (138 → 0 kt auf ~95 m)',
      'Tipp: Nutze den X-Ray-Regler für den Blick unter das Flugdeck!'
    ]
  },
  {
    id: 'catapult',
    key: '2',
    label: 'Katapult C-13',
    position: [135, 36, 48],
    target: [88, 21, 9],
    infoBadge: 'C-13 Mod 1 · 94,5 m Hub · 41 bar',
    infoTitle: 'Dampfkatapult & Jet Blast Deflector',
    infoText: 'Zwei parallele geschlitzte Dampfzylinder unter dem Flugdeck katapultieren eine 30 t schwere F-14D in gut 2 Sekunden auf 165 Knoten.',
    infoBullets: [
      'Holdback-Bar hält den Jet bis zum vollen Nachbrennerschub fest',
      'JBD (Jet Blast Deflector) lenkt ~1.500 °C heiße Abgase nach oben ab',
      'Dampf aus den Reaktor-Kesseln treibt zwei gekoppelte Kolben',
      'Wasserbremse am Bugende stoppt den Katapultschlitten auf 1,5 m'
    ]
  },
  {
    id: 'arresting',
    key: '3',
    label: 'Fangseil Mk 7',
    position: [-148, 42, -52],
    target: [-96, 20, -4],
    infoBadge: 'Mk 7 Mod 3 · 4 Fangseile · ~4 G',
    infoTitle: '9°-Winkeldeck & Fangseil-Landung',
    infoText: 'Der Fanghaken greift im Idealfall das 3. Fangseil (3-Wire). Unter Deck lenken Rollen (Sheaves) das Seil in hydraulische Bremszylinder.',
    infoBullets: [
      '4 Fangseile im Abstand von je 12 m (Ziel: Wire 3)',
      'Sofortiger Vollgas-Stoß beim Aufsetzen (Bolter-Sicherung)',
      'Hydraulikzylinder vernichten ~60 MJ kinetische Energie in 2,1 s',
      '9°-Winkeldeck erlaubt sofortiges Durchstarten ohne Bug-Kollision'
    ]
  },
  {
    id: 'xray',
    key: '4',
    label: 'X-Ray Unterdeck',
    position: [52, 54, -76],
    target: [12, 16, 4],
    autoXray: 0.72,
    infoBadge: 'Schnittansicht · Galerie- & Maschinen-Deck',
    infoTitle: 'Unterdeck-Technik im Röntgenblick',
    infoText: 'Direkt unter den 25 mm dicken Flugdeck-Stahlplatten liegen die 95 m langen C-13-Dampfzylinder und die hydraulischen Mk-7-Bremsmaschinen.',
    infoBullets: [
      'Vorne: Doppelzylinder-Dampfkatapulte C-13 mit Hochdruck-Speicher',
      'Hinten: 4 Mk-7-Hydraulikzylinder mit Umlenkrollen-Flaschenzug',
      'Synchron-Animation zeigt Kolbenhub live bei Start und Landung'
    ]
  },
  {
    id: 'island',
    key: '5',
    label: 'Insel & Aufzüge',
    position: [12, 56, 98],
    target: [-38, 34, 28],
    infoBadge: 'Pri-Fly · SPS-48E/49 · 4 Aufzüge',
    infoTitle: 'Insel-Aufbauten & Flugzeugaufzüge',
    infoText: 'Die kompakte Insel an Steuerbord bündelt Brücke, Flugdeckkontrolle (Pri-Fly) und 3D-Luftraumradar. Vier Außenaufzüge verbinden Hangar und Flugdeck.',
    infoBullets: [
      'Pri-Fly („Primary Flight Control“) steuert alle Starts & Landungen',
      'SPS-48E 3D-Radar & SPS-49 Langstrecken-Suchradar rotieren am Mast',
      '4 Deckrand-Aufzüge heben je zwei Jets (~60 t) in 15 Sekunden'
    ]
  },
  {
    id: 'meatball',
    key: '6',
    label: 'IFLOLS Meatball',
    position: [-156, 30, -30],
    target: [-76, 22, -33],
    infoBadge: '3,5° Gleitpfad · Optisches Landesystem',
    infoTitle: 'IFLOLS – Fresnel-Landespiegel („Meatball“)',
    infoText: 'Das kreiselstabilisierte Fresnel-Linsensystem projiziert einen bernsteinfarbenen Lichtpunkt („Ball“) zwischen grüne Referenzbalken.',
    infoBullets: [
      'Ball auf Linie mit grünen Datum-Lights = exakter 3,5°-Gleitpfad',
      'Ball zu hoch = zu hoch über Gleitpfad · Ball rot unten = Wave-Off!',
      'Zusammen mit dem LSO (Landing Signal Officer) präzise auf ±0,5 m'
    ]
  },
  {
    id: 'reactor',
    key: '7',
    label: 'Reaktor & Dampf',
    position: [38, 42, -132],
    target: [-22, 6, 0],
    autoXray: 0.85,
    infoBadge: '2× Westinghouse A4W · 194 MW · Zweikreis',
    infoTitle: 'Nuklearantrieb & Katapult-Dampferzeugung',
    infoText: 'Zwei getrennte A4W-Druckwasserreaktoren liefern über Wärmetauscher nicht-radioaktiven Frischdampf für 4 Antriebsturbinen und die C-13-Katapulte.',
    infoBullets: [
      '2× A4W PWR: je ~550 MW thermisch, ~20–25 Jahre Betrieb ohne Brennelementwechsel, ~194 MW (260.000 PS) auf 4 Schrauben',
      'Zweikreis-Prinzip: Geschlossener Primärkreis (Orange-Rot) bleibt im Dampferzeuger getrennt – Sekundärdampf (Cyan) ist nicht radioaktiv',
      'Dampfspeicher (Accumulators): Puffern ~600 kg Dampf für jeden 2-Sekunden-Start, statt ihn direkt den Antriebsturbinen zu entziehen'
    ]
  },
  {
    id: 'ciws',
    key: '8',
    label: 'CIWS Abwehr',
    position: [120.4, 22.2, 29.6],
    target: [114.2, 20.6, 26.0],
    ctaMode: 'ciws',
    ctaLabel: '🎯 Jetzt selbst abwehren →',
    infoBadge: 'Mk 15 Phalanx CIWS · 20 mm Vulcan · 4.500/min',
    infoTitle: 'Mk 15 Phalanx CIWS – Nächstbereichs-Raketenabwehr',
    infoText: 'Das letzte Schutzschild der USS Nimitz: Ein autonomes Ku-Band-Radar in der weißen „R2-D2“-Kuppel erfasst anfliegende Seezielflugkörper und richtet die sechsläufige 20-mm-M61A1-Vulcan-Kanone blitzschnell ins Ziel.',
    infoBullets: [
      'Waffe: 20 mm M61A1 Vulcan Gatling (6 rotierende Läufe, 4.500 Schuss/Min)',
      'Magazin: 1.550 Schuss unter dem Geschütz (Wolfram-/DU-Treibspiegelmunition)',
      'Sensorik: Autonomes Ku-Band-Such- & Folgeradar + seitliche FLIR-Optik (Block 1B)',
      'Geschlossener Regelkreis: Radar verfolgt Ziel & eigene Geschossgarbe live'
    ]
  },
  {
    id: 'hangar',
    key: '9',
    label: 'Hangar & Aufzug',
    position: [34, 22.5, 76],
    target: [6, 15.2, 22],
    autoXray: 0.35,
    ctaAction: 'elevator',
    ctaLabel: '⬆️⬇️ Aufzug fahren',
    infoBadge: '4 Seitenaufzüge · ~47 t · >60 Luftfahrzeuge',
    infoTitle: 'Hangardeck & Flugzeugaufzüge',
    infoText: 'Direkt unter dem Flugdeck erstreckt sich das beleuchtete Hangardeck (3 gepanzerte Bays mit Brandschutztoren) – verbunden über vier bündige Deckrand-Aufzüge mit Deckschlepper-Betrieb.',
    infoBullets: [
      '4 bündige Deckrand-Aufzüge (25,0 × 15,8 m) nahtlos in die Träger-Silhouette eingelassen',
      'Deckschlepper (Tow Tractor) zieht gelandete Jets tief ins beleuchtete Hangardeck',
      'Gepanzerte Hangartore öffnen synchron vor jeder Ein- und Ausfahrt',
      'Blinkende Warnlichter & bewegliche Führungsstreben sichern jede Aufzugsfahrt'
    ]
  }
]);

export const HOTSPOT_SPECS = Object.freeze([
  {
    id: 'hs-angled',
    num: '1',
    label: '9°-Winkeldeck',
    pos: [-110, 22.5, -6],
    cameraPreset: 'arresting',
    badge: '9°-Winkeldeck · 237 m',
    title: 'Abgewinkeltes Landedeck (9°)',
    text: 'Die britische Erfindung der 1950er revolutionierte die Trägerluftfahrt: Landende Jets können bei verfehltem Fangseil sofort durchstarten, ohne geparkte Maschinen am Bug zu gefährden.',
    bullets: [
      '237 m Landebahnlänge bei 32 m nutzbarer Breite',
      'Rot-weiße Foul-Lines markieren die Sicherheitszone',
      'Erlaubt parallelen Katapultbetrieb am Bug'
    ]
  },
  {
    id: 'hs-cat1',
    num: '2',
    label: 'Katapult C-13 & JBD',
    pos: [86, 22.8, 9.2],
    cameraPreset: 'catapult',
    badge: 'C-13 Mod 1 · 94,5 m',
    title: 'Dampfkatapult C-13 & Jet Blast Deflector',
    text: 'Über den Katapultschlitten (Shuttle) wird das Bugrad der F-14 eingehakt. Nach Freigabe beschleunigen 41 bar Dampfdruck den Jet mit bis zu 4,5 G auf Abhebegeschwindigkeit.',
    bullets: [
      'Beschleunigung 0 → 165 kt (305 km/h) in ~2,2 Sekunden',
      'Wassergekühlter JBD schützt Crew & Jets hinter dem Starter',
      'Unter Deck arbeiten zwei 94,5 m lange geschlitzte Zylinder'
    ]
  },
  {
    id: 'hs-wires',
    num: '3',
    label: 'Fangseile 1–4 (Mk 7)',
    pos: [-96, 22.0, -5.5],
    cameraPreset: 'arresting',
    badge: 'Mk 7 Mod 3 · Wire 1–4',
    title: 'Fangseile & Hydraulik-Bremsanlage',
    text: 'Vier 36 mm starke Stahlseile spannen sich 10 cm über dem Deck. Trifft der Fanghaken Wire 3, ziehen Umlenkrollen den Hydraulikkolben unter Deck durch ein kalibriertes Drosselventil.',
    bullets: [
      'Idealziel: 3. Fangseil („OK 3-Wire“)',
      'Auslaufweg ca. 94 m bei 3,5–4,2 G Verzögerung',
      'Seile werden nach 100–125 Landungen komplett getauscht'
    ]
  },
  {
    id: 'hs-meatball',
    num: '4',
    label: 'IFLOLS „Meatball“',
    pos: [-76, 24.5, -34.0],
    cameraPreset: 'meatball',
    badge: '3,5° Gleitpfad · IFLOLS',
    title: 'Optischer Landespiegel (IFLOLS)',
    text: 'Das Improved Fresnel Lens Optical Landing System zeigt dem Piloten im Endanflug auf einen Blick, ob er exakt auf dem 3,5°-Gleitpfad zum 3. Fangseil liegt.',
    bullets: [
      '12 vertikale Fresnel-Zellen für feinste Höhenauflösung',
      'Aktiv gegen Stampfen und Rollen des Trägers stabilisiert',
      'Im Spiel-Modus direkt im Cockpit-HUD ablesbar!'
    ]
  },
  {
    id: 'hs-island',
    num: '5',
    label: 'Insel & Radar',
    pos: [-38, 44.0, 31.0],
    cameraPreset: 'island',
    badge: 'Brücke · Pri-Fly · Radar',
    title: 'Insel-Aufbauten & Pri-Fly',
    text: 'Kommandozentrale des Schiffes: Navigationsbrücke, Admiral-Brücke und die verglaste Primary Flight Control (Pri-Fly) mit Rundumblick über alle 4 Katapulte und das Landedeck.',
    bullets: [
      'AN/SPS-48E 3D-Luftraumradar & AN/SPS-49 Suchradar',
      'Kein Schornstein nötig dank 2× A4W-Kernreaktoren',
      'Hüllnummer „68“ beleuchtet an der Steuerbordseite'
    ]
  },
  {
    id: 'hs-elev',
    num: '6',
    label: 'Hangar & Aufzug 2',
    pos: [2, 22.0, 29.0],
    cameraPreset: 'hangar',
    ctaAction: 'elevator',
    ctaLabel: '⬆️⬇️ Aufzug fahren',
    badge: '4 Seitenaufzüge · ~47 t · >60 Jets',
    title: 'Hangardeck & Flugzeugaufzüge',
    text: 'Vier bündige Deckrand-Aufzüge mit je ~47 t Tragkraft heben bis zu zwei Kampfjets in ca. 15 Sekunden vom beleuchteten Hangardeck (3 Bays mit Brandschutztoren) aufs Flugdeck.',
    bullets: [
      'Plattformgröße: 25,0 m × 15,8 m (außen bündig mit Flugdeck) · ~47 t Tragkraft',
      'Träger-Air-Wing: Platz für über 60 Flugzeuge & Helikopter',
      'Gepanzerte Brandschutztore teilen den Hangar in 3 Sicherheitszonen'
    ]
  },
  {
    id: 'hs-reactor',
    num: '7',
    label: 'A4W Reaktor & Dampf',
    pos: [-16, 8.5, -4.0],
    cameraPreset: 'reactor',
    badge: '2× A4W PWR · 260.000 PS',
    title: 'Nuklearantrieb, Zweikreis-System & Dampfspeicher',
    text: 'Zwei Westinghouse A4W Druckwasserreaktoren liefern über getrennte Wärmetauscher sauberen Sekundärdampf für 4 Antriebsturbinen (4× 5-Blatt-Bronzeschrauben) und die Katapult-Dampfspeicher.',
    bullets: [
      '2× A4W PWR: ~550 MW thermisch pro Reaktor, ~20–25 Jahre ohne Brennelementwechsel, ~194 MW (260.000 PS) Wellenleistung',
      'Zweikreis-Prinzip: Strikte Trennung im Dampferzeuger hält den Katapultdampf 100 % frei von Radioaktivität',
      'Dampfspeicher (Accumulators): Liefern ~600 kg Dampf in ~2 s pro Start, ohne die Antriebsturbinen einzubremsen'
    ]
  },
  {
    id: 'hs-ciws',
    num: '8',
    label: 'Phalanx CIWS',
    pos: [114, 23.6, 26.0],
    cameraPreset: 'ciws',
    ctaMode: 'ciws',
    ctaLabel: '🎯 Jetzt selbst abwehren →',
    badge: 'Mk 15 Phalanx · 20 mm Vulcan',
    title: 'Mk 15 Phalanx CIWS Geschützturm',
    text: 'Sechsläufiges 20-mm-Nahbereichs-Abwehrsystem mit autonomem Ku-Band-Radar („R2-D2“) und FLIR-Optik gegen tief anfliegende Seezielflugkörper.',
    bullets: [
      'Feuerrate: 4.500 Schuss/Min · 1.550 Schuss Magazin',
      'Autonomer Radar-Vorhalt oder manuelle Steuerung im CIWS-Modus',
      '3 Türme auf Rumpf-Sponsons sichern Bug und Heck der CVN-68'
    ]
  },
  {
    id: 'hs-crew',
    num: '9',
    label: 'Rainbow Shirts',
    pos: [58.2, 22.8, 14.5],
    cameraPreset: 'catapult',
    badge: 'US Navy Deck-Crew · Farbcodierung',
    title: '„Rainbow Shirts“ – Rollen auf dem Flugdeck',
    text: 'Bei über 130 dB Lärmpegel kommuniziert die Flugdeck-Crew über klare Funktionsfarben an Trikots und Helmen:',
    bullets: [
      '🟡 Gelb: Katapult-„Shooter“ (geduckte Start-Geste!) & Einweiser',
      '🟢 Grün: Katapult- & Fangseil-Crew · 🔴 Rot: Waffen & Feuerwehr',
      '🟣 Violett („Grapes“): Kerosin-Betankung · 🔵 Blau: Aufzüge & Traktoren',
      '⚪ Weiß: Sicherheitsoffiziere & LSO-Beobachter am Heck'
    ]
  },
  {
    id: 'hs-seahawk',
    num: '10',
    label: 'SH-60 Plane Guard',
    pos: [-38, 34.5, 82],
    cameraPreset: 'overview',
    badge: 'SH-60 Seahawk · SAR-Bereitschaft',
    title: 'SH-60 Seahawk – „Plane Guard“ Helikopter',
    text: 'Bei jedem Start- und Landezyklus schwebt ein SH-60 Seahawk seitlich neben dem Träger in ständiger Rettungs-Bereitschaft (Search & Rescue).',
    bullets: [
      'Sofort-Bergung: Rettungsschwimmer & Seilwinde erreichen verunglückte Crews in Sekunden',
      'Fliegt parallel zu den 28 kt Fahrtwind – erkennbar am weißen Downwash-Gischtkreis',
      '4-Blatt-Hauptrotor (16,4 m) + gekippter Heckrotor für stabilen Schwebeflug'
    ]
  }
]);
