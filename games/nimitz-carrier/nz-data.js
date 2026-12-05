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

  // Island Superstructure (Starboard +Z)
  island: {
    centerX: -38.0,
    centerZ: 31.0,
    lengthM: 38.0,
    widthM: 11.5,
    baseY: 20.0,
    bridgeHeightM: 22.0,
    mastTopY: 62.0
  },

  // 4 Deck-Edge Aircraft Elevators (21.3 m × 15.8 m)
  elevators: Object.freeze([
    { id: 'elev1', label: 'Aufzug 1 (Steuerbord Vorne)', x: 34.0, z: 37.5, side: 1 },
    { id: 'elev2', label: 'Aufzug 2 (Steuerbord Mitte)', x: 2.0, z: 37.5, side: 1 },
    { id: 'elev3', label: 'Aufzug 3 (Steuerbord Achtern)', x: -86.0, z: 37.5, side: 1 },
    { id: 'elev4', label: 'Aufzug 4 (Backbord Achtern)', x: -112.0, z: -36.5, side: -1 }
  ]),

  // IFLOLS ("Meatball") Optical Landing System on Port Sponson
  iflols: {
    x: -76.0,
    y: 22.2,
    z: -33.8
  },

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

  // F-14D carrier stance offsets (f14_tomcat.glb is 1:1 in meters!)
  f14: {
    gearHeightM: 2.18,         // Fuselage center Y above deck when on landing gear
    hookHingeLocalX: -6.675,
    hookHingeLocalY: -0.458,
    hookLengthM: 2.35,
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

export const WEATHER_PRESETS = Object.freeze({
  day: {
    id: 'day',
    label: 'Klarer Tag',
    sunElevationDeg: 42,
    sunAzimuthDeg: 135,
    sunColor: 0xfff6e5,
    sunIntensity: 2.65,
    hemiSky: 0x9bd0ff,
    hemiGround: 0x16324f,
    hemiIntensity: 1.05,
    skyTop: [0.09, 0.28, 0.58],
    skyHorizon: [0.64, 0.80, 0.94],
    fogColor: 0x9ec4e2,
    fogDensity: 0.00055,
    waterDeep: [0.015, 0.09, 0.19],
    waterShallow: [0.04, 0.22, 0.34],
    waveHeight: 1.0,
    waveChop: 1.0,
    exposure: 1.05
  },
  sunset: {
    id: 'sunset',
    label: 'Sunset (Gold)',
    sunElevationDeg: 9.5,
    sunAzimuthDeg: 215,
    sunColor: 0xff8c42,
    sunIntensity: 2.8,
    hemiSky: 0xffb380,
    hemiGround: 0x1a1e35,
    hemiIntensity: 0.78,
    skyTop: [0.08, 0.12, 0.28],
    skyHorizon: [0.95, 0.48, 0.26],
    fogColor: 0xc97b55,
    fogDensity: 0.00068,
    waterDeep: [0.02, 0.05, 0.14],
    waterShallow: [0.10, 0.14, 0.24],
    waveHeight: 0.9,
    waveChop: 0.9,
    exposure: 1.08
  },
  swell: {
    id: 'swell',
    label: 'Nordatlantik-Seegang',
    sunElevationDeg: 28,
    sunAzimuthDeg: 155,
    sunColor: 0xdbeafe,
    sunIntensity: 1.85,
    hemiSky: 0x94a3b8,
    hemiGround: 0x0f2234,
    hemiIntensity: 1.1,
    skyTop: [0.18, 0.26, 0.36],
    skyHorizon: [0.56, 0.65, 0.72],
    fogColor: 0x8ea1b0,
    fogDensity: 0.00085,
    waterDeep: [0.01, 0.06, 0.11],
    waterShallow: [0.04, 0.14, 0.20],
    waveHeight: 2.2,
    waveChop: 1.55,
    exposure: 0.98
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
    label: 'Deckrand-Aufzug',
    pos: [2, 22.0, 38.0],
    cameraPreset: 'island',
    badge: '4 Außenaufzüge · 60 t',
    title: 'Hydraulische Flugzeugaufzüge',
    text: 'Vier riesige Plattformen an den Deckrändern transportieren bis zu zwei Jagdflugzeuge gleichzeitig zwischen dem unterirdischen Hangardeck und dem Flugdeck.',
    bullets: [
      'Plattformgröße: ca. 21 m × 16 m',
      'Hubzeit Hangar → Flugdeck: nur ~15 Sekunden',
      'Außenliegende Bauweise erhält volle Flugdeck-Struktur'
    ]
  }
]);
