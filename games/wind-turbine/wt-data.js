// Windkraftanlage 3D – Physik-Modell, Bauteile-Katalog & 9-Schritte-Tour
import { BASE_Y, TOWER_Y, ROTOR_DIAMETER_M, HUB_HEIGHT_M } from './wt-tower.js?v=0.2.0';
import { applyYaw } from './wt-yaw.js?v=0.2.0';

export const TURBINE_SPECS = {
  ratedPowerMW: 3.6,
  rotorDiameterM: ROTOR_DIAMETER_M,
  hubHeightM: HUB_HEIGHT_M,
  cutInSpeed: 3.0,
  ratedSpeed: 12.0,
  cutOutSpeed: 25.0,
  maxWindSpeed: 28.0,
  gearRatio: 92,
  airDensity: 1.225, // kg/m³
  avgHouseholdKWhPerYear: 3500
};

/**
 * Berechnet alle Echtzeit-Betriebswerte einer 3,6-MW-Windkraftanlage
 * in Abhängigkeit von der Windgeschwindigkeit v (m/s).
 */
export function computeTurbineTelemetry(windSpeed, wind = 0, heading = 0) {
  const v = Math.max(0, Math.min(TURBINE_SPECS.maxWindSpeed, Number(windSpeed) || 0));
  const { cutInSpeed, ratedSpeed, cutOutSpeed, ratedPowerMW, rotorDiameterM, gearRatio, airDensity } = TURBINE_SPECS;

  let status = 'standby';
  let statusLabel = 'Stillstand (Flaute)';
  let powerMW = 0;
  let rotorRpm = 0;
  let pitchDeg = 12;

  if (v < cutInSpeed) {
    status = 'standby';
    statusLabel = 'Flaute (< 3 m/s)';
    powerMW = 0;
    rotorRpm = v > 1.2 ? (v - 1.2) * 0.9 : 0;
    pitchDeg = 14 - Math.min(10, v * 3);
  } else if (v <= ratedSpeed) {
    status = 'partial';
    statusLabel = 'Teillast (Optimal-Cp)';
    // Realistische S-förmig geglättete kubische Leistungskurve P ~ v^3
    const t = (v - cutInSpeed) / (ratedSpeed - cutInSpeed);
    const cubic = Math.pow(t, 2.75);
    const smooth = cubic / (cubic + Math.pow(1 - t, 2.3) * 0.14 + 0.0001);
    powerMW = ratedPowerMW * Math.min(1, cubic * 0.88 + smooth * 0.12);
    if (t < 0.08) powerMW = ratedPowerMW * Math.pow(t, 2.4) * 0.8;
    powerMW = Math.max(0.02, Math.min(ratedPowerMW, powerMW));
    rotorRpm = 6.2 + t * 8.6; // 6.2 bis 14.8 U/min
    pitchDeg = 2.0 * (1 - t); // optimaler Anstellwinkel ~0°–2°
  } else if (v <= cutOutSpeed) {
    status = 'rated';
    statusLabel = 'Nennbetrieb (Pitch aktiv)';
    powerMW = ratedPowerMW;
    rotorRpm = 14.8;
    const t = (v - ratedSpeed) / (cutOutSpeed - ratedSpeed);
    // Blätter drehen sich schrittweise aus dem Wind (Fahnenstellung bis ~24°)
    pitchDeg = 2.5 + Math.pow(t, 0.85) * 23.5;
  } else {
    status = 'cutout';
    statusLabel = 'Sturmabschaltung (> 25 m/s)';
    powerMW = 0;
    rotorRpm = 0; // Mechanische Bremse hält Rotor fest
    pitchDeg = 86; // volle Fahnenstellung
  }

  const sweptArea = Math.PI * Math.pow(rotorDiameterM / 2, 2);
  const availableWindMW = (0.5 * airDensity * sweptArea * Math.pow(v, 3)) / 1e6;
  const cp = availableWindMW > 0.02 ? Math.min(0.49, powerMW / availableWindMW) : 0;
  const generatorRpm = rotorRpm * gearRatio;
  const tipSpeedMs = (rotorRpm / 60) * Math.PI * rotorDiameterM;

  const parkRequested = rotorRpm === 0;
  if (parkRequested) pitchDeg=86;
  return applyYaw({
    alignedPower: powerMW, alignedCp: cp, sweptArea, availableWindMW,
    windSpeed: v,
    status,
    statusLabel,
    rotorRpm,
    generatorRpm,
    pitchDeg,
    tipSpeedMs,
    targetRpm: rotorRpm, targetPitch: pitchDeg, parkRequested,
    releasePressure: parkRequested ? 0 : 1, brakeActive: parkRequested
  }, wind, heading);
}

export const TURBINE_PARTS = [
  {
    id: 'blades',
    number: '01',
    name: 'Rotorblätter (3×)',
    shortLabel: 'Rotorblätter',
    category: 'Aerodynamik',
    energyStage: 'Windenergie → Rotationsenergie',
    spec: 'Länge 61,5 m · GFK/CFK-Verbund · Verwindung',
    description:
      'Wie Flugzeugtragflächen erzeugen die aerodynamisch profilierten Rotorblätter Auftrieb. Ein Teil dieser Kraft treibt den Rotor an. Die Luft gibt Energie ab und fließt hinter den Blättern langsamer weiter. Bei Starkwind dreht die Pitch-Regelung die Blätter aus dem Wind.',
    anchor: [0.0, 5.2, 4.1],
    cameraPos: [14.5, 5.5, 16.5],
    cameraTarget: [0, 2.0, 3.5]
  },
  {
    id: 'hub',
    number: '02',
    name: 'Rotornabe & Pitch-Antrieb',
    shortLabel: 'Nabe & Pitch',
    category: 'Aerodynamik',
    energyStage: 'Blattverstellung & Drehmoment-Übertragung',
    spec: 'Sphäroguss · 3× elektrischer Pitch-Motor',
    description:
      'Die Rotornabe verbindet alle drei Blätter mit der Hauptwelle. Im Inneren sitzen drei unabhängige Pitch-Motoren, die jedes Blatt stufenlos zwischen 0° (Volllast) und 86° (Sturm-Fahnenstellung) verdrehen.',
    anchor: [0.0, 0.3, 4.7],
    cameraPos: [7.2, 2.0, 9.2],
    cameraTarget: [0, 0.2, 4.0]
  },
  {
    id: 'mainShaft',
    number: '03',
    name: 'Hauptwelle & Hauptlager',
    shortLabel: 'Hauptwelle',
    category: 'Triebstrang',
    energyStage: 'Hohes Drehmoment · 6–15 U/min',
    spec: 'Geschmiedeter Vergütungsstahl · Pendelrollenlager',
    description:
      'Die massive Langsamläufer-Welle überträgt das gewaltige Drehmoment des Rotors (über 2 MNm) auf das Getriebe und leitet Windlasten über das Hauptlager sicher in den Maschinenträger ab.',
    anchor: [0.0, 0.25, 2.25],
    cameraPos: [6.4, 2.2, 5.4],
    cameraTarget: [0, 0.2, 2.1]
  },
  {
    id: 'gearbox',
    number: '04',
    name: 'Planetenstufe & zwei Stirnradstufen',
    shortLabel: 'Getriebe 1:92',
    category: 'Triebstrang',
    energyStage: 'Drehzahl-Übersetzung 15 → 1.360 U/min',
    spec: 'Übersetzung 1 : 92 · Zwangsumlaufschmierung',
    description:
      'Die Rotorwelle treibt den Planetenträger an. Vier Planeten wälzen sich im festen Hohlrad ab und treiben das Sonnenrad. Zwei schrägverzahnte Stirnradpaare erhöhen die Drehzahl weiter.',
    anchor: [0.0, 0.35, 0.45],
    cameraPos: [5.8, 2.4, 3.2],
    cameraTarget: [0, 0.25, 0.4]
  },
  {
    id: 'brake',
    number: '05',
    name: 'Hydraulische Scheibenbremse',
    shortLabel: 'Scheibenbremse',
    category: 'Sicherheit',
    energyStage: 'Stillsetzen & Parken',
    spec: 'Bremsscheibe auf schneller Welle · Fail-Safe',
    description:
      'Zum Anhalten drehen die Blätter in Fahnenstellung. Erst bei niedriger Rotordrehzahl lässt die Steuerung den hydraulischen Lösedruck ab. Federn drücken dann die Beläge an die innenbelüftete Scheibe. Auf der schnellen Welle genügt ein kleineres Haltemoment.',
    anchor: [0.0, 0.35, -0.75],
    cameraPos: [5.4, 2.0, 0.8],
    cameraTarget: [0, 0.25, -0.8]
  },
  {
    id: 'highSpeedShaft',
    number: '06',
    name: 'Schnelle Generatorwelle',
    shortLabel: 'Schnelle Welle',
    category: 'Triebstrang',
    energyStage: 'Hochdrehzahl-Kopplung',
    spec: 'Bis rund 1.360 U/min · Elastische Bolzenkupplung',
    description:
      'Die schnelle Welle verbindet Getriebe, Bremse und Generator über zwei Flansche mit Bolzen und elastischen Buchsen. Die Kupplung dämpft Drehschwingungen und gleicht kleinen Wellenversatz aus.',
    anchor: [0.0, 0.25, -1.25],
    cameraPos: [5.6, 1.8, -0.4],
    cameraTarget: [0, 0.25, -1.3]
  },
  {
    id: 'generator',
    number: '07',
    name: 'Generator (Stator & Rotor)',
    shortLabel: 'Generator',
    category: 'Elektrotechnik',
    energyStage: 'Mechanische → Elektrische Energie',
    spec: '3,6 MW · Kupfer-Statorwicklungen · Luftkühlung',
    description:
      'Das Herzstück der Stromerzeugung: Im Generator rotiert ein Magnetfeld innerhalb von Kupferwicklungen (Stator) und induziert nach dem Faradayschen Gesetz dreiphasigen Wechselstrom.',
    anchor: [0.0, 0.35, -2.35],
    cameraPos: [6.4, 2.3, -1.2],
    cameraTarget: [0, 0.3, -2.2]
  },
  {
    id: 'nacelle',
    number: '08',
    name: 'Gondelgehäuse (Maschinenhaus)',
    shortLabel: 'Gondelgehäuse',
    category: 'Struktur',
    energyStage: 'Wetterschutz & Schalldämmung',
    spec: 'GFK-Verkleidung · Wärmetauscher · Warnfeuer',
    description:
      'Die gerundete Gondel umschließt auch den Zahnkranz am Turmkopf. Sie schützt Getriebe, Generator und Steuerungselektronik vor Regen, Eis und UV-Strahlung. Auf dem Heck sitzt das Kühlsystem sowie das rote Hindernisfeuer für den Flugverkehr.',
    anchor: [0.0, 1.65, -0.8],
    cameraPos: [9.5, 4.2, 6.2],
    cameraTarget: [0, 0.6, -0.2]
  },
  {
    id: 'anemometer',
    number: '09',
    name: 'Anemometer & Windfahne',
    shortLabel: 'Windsensorik',
    category: 'Steuerung',
    energyStage: 'Echtzeit-Windmessung (m/s & Richtung)',
    spec: 'Schalenstern-Anemometer + Richtungssensor',
    description:
      'Auf dem hinteren Messmast dreht der Wind drei halbkugelige Schalen. Daneben richtet sich die Spitze der Windfahne gegen den Wind aus. Die Steuerung nutzt diese Daten für Pitch-Regelung, Windnachführung und automatische Sturmabschaltung.',
    anchor: [0.0, 2.3, -3.2],
    cameraPos: [5.5, 4.0, -0.6],
    cameraTarget: [0, 2.0, -3.0]
  },
  {
    id: 'yawDrive',
    number: '10',
    name: 'Azimutantrieb (Windnachführung)',
    shortLabel: 'Azimutantrieb',
    category: 'Steuerung',
    energyStage: '360°-Ausrichtung in den Wind',
    spec: 'Verzahnter Großwälzlager-Kranz · 4× E-Motoren',
    description:
      'Dreht der Wind, führen vier Getriebemotoren die Gondel nach. Ihre Ritzel greifen von außen in den festen Zahnkranz am Turmkopf. Die Nachführung beginnt nach einer kurzen Verzögerung. Solange der Wind schräg einfällt, sinkt die Leistung.',
    anchor: [0.0, -1.35, 0.0],
    cameraPos: [6.8, -0.3, 5.5],
    cameraTarget: [0, -1.3, 0]
  },
  {
    id: 'tower',
    number: '11',
    name: 'Stahlrohrturm & Leistungskabel',
    shortLabel: 'Turm & Leitungen',
    category: 'Struktur',
    energyStage: 'Höhengewinn & Stromableitung',
    spec: `Konischer Stahlrohrturm · ${HUB_HEIGHT_M} m Nabenhöhe`,
    description:
      'In größerer Höhe weht der Wind stärker und gleichmäßiger. Im hohlen Turminneren verlaufen isolierte 3-Phasen-Leistungskabel, die den erzeugten Strom hinunter zum Umrichter führen.',
    anchor: [0.0, TOWER_Y + 3, 0.0],
    cameraPos: [13.0, TOWER_Y + 4.3, 11.5],
    cameraTarget: [0, TOWER_Y + 3.3, 0]
  },
  {
    id: 'transformer',
    number: '12',
    name: 'Umrichter & Transformator',
    shortLabel: 'Trafo & Netz',
    category: 'Elektrotechnik',
    energyStage: '50-Hz-Synchronisation & Mittelspannung',
    spec: 'Frequenzumrichter + 20-kV-Transformator',
    description:
      'Der Vollumrichter wandelt den frequenzvariablen Generatorstrom in sauberen 50-Hz-Wechselstrom um. Der Transformator hebt die Spannung auf 20 kV an, um ihn verlustarm ins Stromnetz einzuspeisen.',
    anchor: [3.8, BASE_Y + 1.76, 0.25],
    cameraPos: [10.0, BASE_Y + 3.76, 9.2],
    cameraTarget: [1.4, BASE_Y + 1.96, 0.2]
  },
  {
    id: 'serviceAccess', number: '13', name: 'Aufstieg im Turm', shortLabel: 'Leiter & Service-Lift',
    category: 'Wartung', energyStage: 'Zugang zum Maschinenhaus',
    spec: 'Befahranlage · Steigschutzschiene · Ruhepodeste',
    description: 'Hinter der Turmtür liegt das Eingangspodest. Der Lift endet an der obersten Turmplattform. Eine kurze Leiter führt von dort durch die Luke ins Maschinenhaus.',
    anchor: [0.23, TOWER_Y, -0.26], cameraPos: [4.4, TOWER_Y + .5, 4.3], cameraTarget: [0, TOWER_Y, 0]
  }
];

export const TURBINE_TOUR_STEPS = [
  {
    step: 1,
    title: 'Wind trifft auf die Rotorblätter',
    badge: 'Aerodynamik · Auftrieb',
    viewMode: 'normal',
    focusPart: 'blades',
    demoWind: 10.5,
    cameraPos: [32, -6.8, 17],
    cameraTarget: [0, -3.7, 2.4],
    body:
      'Vor dem Rotor rücken die Windstriche zusammen. Dahinter weitet sich der langsamere Luftstrom und dreht sich leicht entgegen dem Rotor. Die drei hellen Spiralen am Rand entstehen an den Blattspitzen.'
  },
  {
    step: 2,
    title: 'Froude-Rankine & Betz-Grenze', badge: 'Strahltheorie',
    lesson: 'froude', viewMode: 'normal', focusPart: 'blades',
    cameraPos: [42, -5.5, 14], cameraTarget: [0, -3.3, 2.8],
    portraitPos: [18.3, -3.9, 41.85], portraitTarget: [0, -1.3, 8],
    body: 'Am idealen Rotor gilt das Mittel aus Anströmung und fernem Nachlauf: v<sub>R</sub> = (v₁ + v₃)/2.'
  },
  {
    step: 3,
    title: 'Nabe & aktive Pitch-Regelung',
    badge: 'Leistungsregelung · 0°–86°',
    viewMode: 'cutaway',
    focusPart: 'hub',
    demoWind: 17.5,
    cameraPos: [8.4, 2.3, 10.2],
    cameraTarget: [0, 0.2, 3.6],
    body:
      'Ab 12 m/s erreicht die Anlage ihre Nennleistung von 3,6 MW. Damit Rotor und Generator nicht überlasten, drehen elektrische Pitch-Motoren in der Nabe die Blätter schrittweise aus dem Wind. Beobachte, wie sich der Anstellwinkel der Blätter verstellt!'
  },
  {
    step: 4,
    title: 'Hauptwelle & 3-Stufen-Getriebe',
    badge: 'Mechanik · Übersetzung 1 : 92',
    viewMode: 'cutaway',
    focusPart: 'gearbox',
    demoWind: 11.0,
    cameraPos: [3.9, 1.5, 3.0],
    cameraTarget: [0, 0.25, 0.6],
    body:
      'Folge der Hauptwelle zum goldenen Planetenträger. Seine vier Planeten umlaufen das Sonnenrad und treiben es an. Dahinter kämmen zwei Stirnradpaare. Zusammen machen sie aus einer Rotorumdrehung 92 Umdrehungen der Generatorwelle.'
  },
  {
    step: 5,
    title: 'Wie der Rotor zum Stillstand kommt',
    badge: 'Sicherheit · Parkbremse',
    viewMode: 'cutaway', focusPart: 'brake', lesson: 'brake', demoWind: 26.5,
    cameraPos: [1.92, 1.97, -2.55], cameraTarget: [0, -.035, -.96],
    body: 'Beim Sturmstopp drehen die Blätter in Fahnenstellung und bremsen den Rotor. So nimmt die Scheibe nur wenig Bremswärme auf. Erst bei 2,5 U/min sinkt der Lösedruck und Federn legen die Beläge an. Auf der schnellen Welle genügt ein kleines Haltemoment. Die Bolzenkupplung verbindet sie mit dem Generator.'
  },
  {
    step: 6,
    title: 'Elektromagnetische Induktion im Generator',
    badge: 'Elektrotechnik · 3,6 MW',
    viewMode: 'xray',
    focusPart: 'generator',
    demoWind: 12.5,
    cameraPos: [6.8, 2.1, -0.8],
    cameraTarget: [0, 0.25, -2.0],
    body:
      'Im Röntgenblick siehst du das Herz der Stromerzeugung: Die schnelle Welle treibt den Generator-Rotor im Inneren der kupfernen Statorwicklungen an. Das rotierende Magnetfeld induziert Spannung. An den drei Verschraubungen des Klemmenkastens beginnen die Leistungskabel. Ihr blauer Schimmer wandert mit wachsender Leistung schneller.'
  },
  {
    step: 7,
    title: 'Wie die Gondel dem Wind folgt',
    badge: 'Steuerung · Windnachführung',
    viewMode: 'cutaway',
    focusPart: 'yawDrive',
    demoWind: 10.5, lesson: 'yaw',
    cameraPos: [3.6, -0.65, 2.55],
    cameraTarget: [0, -1.10, 0],
    body:
      'Der Schalenstern misst die Windgeschwindigkeit, die Fahne zeigt die Richtung. Der Wind dreht. Nach kurzer Wartezeit lösen die Azimutbremsen. Vier Ritzel laufen am festen Zahnkranz entlang und drehen die Gondel in den Wind. Die Nachführung ist hier beschleunigt.'
  },
  {
    step: 8,
    title: 'Aufstieg für Techniker',
    badge: 'Wartung · Zugang zum Maschinenhaus',
    viewMode: 'cutaway', focusPart: 'serviceAccess', demoWind: 9,
    cameraPos: [3.15, -1.94, 2.9], cameraTarget: [0, -2.11, 0.17],
    body: 'Der Service-Lift bringt Personen und Werkzeug bis zur obersten Turmplattform. Die letzten Meter führen über die kurze Leiter mit Steigschutz durch eine Luke ins Maschinenhaus. Vom Eingang aus gibt es auch eine durchgehende Leiter für den Auffanggurt und Ruhepodeste an den Flanschen.'
  },
  {
    step: 9,
    title: 'Vom Turm ins Stromnetz',
    badge: 'Leistungskabel · Transformator',
    viewMode: 'cutaway',
    focusPart: 'transformer',
    demoWind: 12.0,
    cameraPos: [11.5, BASE_Y + 7.56, 10.2],
    cameraTarget: [0.8, BASE_Y + 4.96, 0.2],
    body:
      'Drei isolierte Kabel führen vom Klemmenkasten des Generators durch die Kabelschleife zum Umrichter am Turmfuß. Der blaue Schimmer läuft bei höherer Leistung schneller. Der Transformator hebt die Spannung für die Einspeisung ins Netz auf 20 kV.'
  }
];
