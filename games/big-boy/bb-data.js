// Engineering Tour Stations & Clickable 3D Hotspot Catalog for UP Big Boy #4014

export const BIG_BOY_PARTS = [
  {
    id: 'articulated_chassis',
    num: 1,
    name: '4-8-8-4 Gelenkfahrwerk',
    shortName: 'Gelenkfahrwerk',
    anchor: [-0.7, 1.34, 0],
    spec: 'Simple Articulated · R_min = 87,3 m (20°-Kurve)',
    summary:
      'Das hintere 4-achsige Triebwerk ist fest mit Rahmen und Langkessel verschraubt. Das vordere Triebwerk schwenkt um einen massiven Drehzapfen aus – so meistert der 26 m lange Riese enge Bergkurven in den Wasatch Mountains.'
  },
  {
    id: 'boxpok_drivers',
    num: 2,
    name: '68"-Boxpok-Treibräder',
    shortName: 'Boxpok-Räder',
    anchor: [-4.8, 0.92, 1.05],
    spec: '16 Treibräder · Ø 1.727 mm (68") · 90°-Versatz',
    summary:
      'Kompakte Güterzug-Treibräder in gegossener Boxpok-Hohlkastenbauweise („Box-Spoke“) mit schweren Gegengewichten. Sie verbinden 602 kN Anfahrzugkraft am Berg mit 112 km/h (70 mph) Streckentempo.'
  },
  {
    id: 'firebox_stoker',
    num: 3,
    name: 'Feuerbüchse & Kohle-Stoker',
    shortName: 'Feuerbüchse & Stoker',
    anchor: [-8.2, 2.75, 0.65],
    spec: 'Rostfläche 14 m² · 28 short tons Kohlevorrat · ~1.400 °C',
    summary:
      'Eine dampfgetriebene Schnecke fördert Kohle zum Verteilertisch an der Feuertür. Von dort werfen Dampfstrahlen sie über den Rost.'
  },
  {
    id: 'boiler_superheater',
    num: 4,
    name: 'Heißdampfkessel & Elesco-Überhitzer',
    shortName: 'Kessel & Überhitzer',
    anchor: [0.8, 3.65, 0.55],
    spec: '20,7 bar (300 psi) · Sattdampf 216 °C → Heißdampf 395 °C',
    summary:
      'Im konischen Langkessel verdampfen Heizrohre bis zu 48 Tonnen Wasser pro Stunde zu 216 °C Sattdampf. Anschließend trocknen und erhitzen Elesco-Überhitzerschleifen den Dampf auf ~395 °C – das verhindert Kondensationsverluste im Zylinder.'
  },
  {
    id: 'ball_joint_pipes',
    num: 5,
    name: 'Kugel- & Schiebegelenk-Dampfrohre',
    shortName: 'Kugelgelenk-Rohre',
    anchor: [-0.92, 1.85, 0],
    spec: '395 °C · 20,7 bar Frischdampf ins schwenkbare Vordergestell',
    summary:
      'Weil das vordere Triebwerk in Kurven ausschwenkt, strömt der 395 °C heiße Hochdruck-Frischdampf über massive Stahlrohre mit kugelgelagerten Dreh- und teleskopierenden Schiebegelenken nach vorn.'
  },
  {
    id: 'cylinders_front',
    num: 6,
    name: 'Vordere Frischdampfzylinder',
    shortName: 'Vorderzylinder (Ø 603)',
    anchor: [7.6, 1.15, 1.55],
    spec: 'Ø 603 mm Bohrung × 813 mm Hub · Kolbenschieber Ø 305 mm',
    summary:
      'Alle 4 Zylinder des Big Boy sind identische Hochdruck-Frischdampfzylinder (einfache Dehnung statt Verbund). Ein innen einströmender Kolbenschieber speist abwechselnd Vorder- und Rückseite des doppeltwirkenden Kolbens.'
  },
  {
    id: 'cylinders_rear',
    num: 7,
    name: 'Hintere Frischdampfzylinder',
    shortName: 'Hinterzylinder (Ø 603)',
    anchor: [-1.35, 1.15, 1.55],
    spec: 'Ø 603 mm × 813 mm · Unabhängig vom Vorder-Triebwerk',
    summary:
      'Baugleich zu den vorderen Zylindern, aber mechanisch nicht per Stange mit dem vorderen Triebwerk gekoppelt. Dadurch driften beide Triebwerke leicht gegeneinander und erzeugen den legendären 8-Schlag-Auspuff.'
  },
  {
    id: 'walschaerts_gear',
    num: 8,
    name: 'Walschaerts-/Heusinger-Steuerung',
    shortName: 'Walschaerts-Steuerung',
    anchor: [4.65, 1.38, 1.48],
    spec: 'Außenliegend · Cut-Off −80 % bis +80 % · Max. Hub 190 mm',
    summary:
      'Überlagert die 90°-Bewegung der Gegenkurbel (über Schwinge und verschiebbaren Kulissenstein) mit der Kreuzkopfbewegung am Voreilhebel. Verschiebt man den Kulissenstein, ändert sich der Füllungsgrad – oder die Lok fährt ohne Getriebe rückwärts.'
  },
  {
    id: 'smokebox_blastpipe',
    num: 9,
    name: 'Rauchkammer, Doppel-Blasrohr & Schornstein',
    shortName: 'Doppel-Blasrohr',
    anchor: [7.8, 4.15, 0.55],
    spec: 'Getrennte Abdampfführung · Selbstregelnder Saugzug',
    summary:
      'Vorderes und hinteres Triebwerk blasen ihren Abdampf getrennt durch ein Doppel-Blasrohr in den Doppelschornstein. Jeder Auspuffstoß erzeugt Unterdruck in der Rauchkammer und facht die Glut exakt passend zur Leistungsabgabe an.'
  },
  {
    id: 'cab_controls',
    num: 10,
    name: 'Führerhaus #4014',
    shortName: 'Führerhaus #4014',
    anchor: [-11.9, 3.35, 1.65],
    spec: 'Regler · Umsteuerung · Stoker-Ventile · Manometer',
    summary:
      'Die Umsteuerung muss beide Triebwerke erreichen, auch wenn das vordere in der Kurve ausschwenkt. Darum sitzt selbst in ihrer Welle ein Gelenk.'
  },
  {
    id: 'air_brake',
    num: 11,
    name: 'Druckluftbremse',
    shortName: 'Druckluftbremse',
    anchor: [-4.1, 1.42, 0.82],
    spec: '5 bar Hauptleitung · getrennte Bremszylinder an Lok und Tender',
    summary:
      'Sinkt der Hauptleitungsdruck, strömt gespeicherte Luft in die Bremszylinder. Hebel und Zugstangen drücken die Klötze an die Radreifen. Die Zusatzbremse wirkt nur auf die Lok.'
  },
  {
    id: 'turbogenerator',
    num: 12,
    name: 'Pyle-National-Turbogenerator',
    shortName: 'Turbogenerator',
    anchor: [-8.65, 4.68, -0.42],
    cameraOffset: [2.15, 1.18, -2.05],
    spec: '32 V Gleichstrom · Dampfturbine und Dynamo',
    summary: 'Hilfsdampf treibt das Turbinenrad. Auf derselben Welle erzeugt der Dynamo Strom für die Beleuchtung.'
  },
  {
    id: 'tender_supplies',
    num: 13,
    name: 'Tender · Wasser und Kohle',
    shortName: 'Tendervorräte',
    anchor: [-21.1, 3.25, 0.25],
    cameraOffset: [3.3, 3.0, 12.5],
    spec: '25.000 US-gal Wasser · 28 short tons Kohle',
    summary:
      'Das vordere Drehgestell und fünf feste Achsen tragen Kohlenkasten und Wassertank. Zwei Schläuche verbinden den Wasservorrat mit der Lok.'
  },
  {
    id: 'lubricator',
    num: 14,
    name: 'Mechanische Schmierpresse',
    shortName: 'Schmierpresse',
    anchor: [-1.96, 2.43, 1.4],
    cameraOffset: [1.32, 0.90, 2.28],
    spec: 'Zwangsschmierung · dosierter Ölhub',
    summary:
      'Das Triebwerk betätigt den Pumpenhebel. Jede Druckleitung versorgt einen eigenen Schmieranschluss am Zylinder oder Schieber.'
  }
];

export const BIG_BOY_TOUR_STEPS = [
  {
    id: 'concept',
    num: 1,
    title: 'Das Big-Boy-Konzept (4-8-8-4 Simple Articulated)',
    partId: 'articulated_chassis',
    cameraPos: [-0.10, 0.76, 2.02],
    cameraTarget: [-0.70, 1.31, 0],
    preset: {
      boilerCutaway: false,
      cylinderCutaway: false,
      thermoOverlay: false,
      routeSection: 'bend',
      timeScale: 0.55,
      throttle: 0.62,
      cutoff: 0.45
    },
    body: 'Unter dem Kessel verbindet ein senkrechter Drehzapfen die beiden Triebwerke. Der hintere Rahmen trägt den Kessel fest. In der Kurve dreht sich der vordere Rahmen im Zapfen, und die Gleitlager tragen weiter das Kesselgewicht. Im Überblick siehst du beide Gruppen mit je acht Treibrädern.'
  },
  {
    id: 'firebox',
    num: 2,
    title: 'Feuerbüchse, Stoker & 20,7-bar-Kessel',
    partId: 'firebox_stoker',
    cameraPos: [-6.3, 3.11, 3.65],
    cameraTarget: [-8.35, 2.65, -0.1],
    preset: {
      boilerCutaway: true,
      cylinderCutaway: false,
      thermoOverlay: false,
      timeScale: 0.55,
      throttle: 0.78,
      cutoff: 0.55
    },
    body: 'Die Stokerschnecke fördert Kohle zum Verteilertisch an der Feuertür. Dampfdüsen verteilen sie über den 14 m² großen Rost. Das Schamottegewölbe lenkt die Flammen um und verlängert den heißen Gasweg. Das Modell zeigt den Kohlezustand 1941–1961. Zur Rückkehr im Mai 2019 wurde 4014 auf No. 5 Heizöl umgestellt.'
  },
  {
    id: 'superheater',
    num: 3,
    title: 'Elesco-Überhitzer (Heißdampf ~395 °C)',
    partId: 'boiler_superheater',
    cameraPos: [8.26, 3.24, 4.33],
    cameraTarget: [5.63, 3.62, -0.16],
    preset: {
      boilerCutaway: true,
      cylinderCutaway: false,
      thermoOverlay: true,
      timeScale: 0.45,
      throttle: 0.7,
      cutoff: 0.45
    },
    body: 'Der blaue Weg führt Sattdampf vom Regler zum Sammelkasten. In den großen Rauchrohren nimmt er auf dem Hin- und Rückweg Wärme auf. Rot kehrt er als Heißdampf mit rund 395 °C zurück. Der Big Boy verwendet den Überhitzer Typ E der Superheater Co. (Marke Elesco).'
  },
  {
    id: 'four_cylinders',
    num: 4,
    title: '4 Frischdampfzylinder & Kugelgelenk-Rohre',
    partId: 'ball_joint_pipes',
    cameraPos: [-1.77, 1.39, 2.16],
    cameraTarget: [-0.78, 1.81, 0.02],
    preset: {
      boilerCutaway: false,
      cylinderCutaway: false,
      thermoOverlay: false,
      routeSection: 'bend',
      timeScale: 0.4,
      throttle: 0.65,
      cutoff: 0.5
    },
    body: 'Vom Dom gelangt der Dampf über Regler und Überhitzer in die gemeinsame Zuleitung. Die hinteren Zylinder sitzen fest am Rahmen. Zur vorderen Gruppe übertragen ein Kugelgelenk und ein Schieberohr den Frischdampf auch dann, wenn die Achsen in der Kurve ausschwenken.'
  },
  {
    id: 'piston_valve',
    num: 5,
    title: 'Doppeltwirkender Zylinder & Kolbenschieber',
    partId: 'cylinders_front',
    cameraPos: [8.15, 1.95, 5.24],
    cameraTarget: [7.43, 1.15, 1.04],
    preset: {
      boilerCutaway: false,
      cylinderCutaway: true,
      thermoOverlay: true,
      timeScale: 0.12,
      throttle: 0.75,
      cutoff: 0.65
    },
    body: 'In Zeitlupe sieht man den doppeltwirkenden 603-mm-Kolben und darüber den innen einströmenden 305-mm-Kolbenschieber. Rot glühender Hochdruckdampf drückt abwechselnd von vorn und hinten auf den Kolben, während auf der Gegenseite der entspannte graue Abdampf über die äußeren Schieberkanten entweicht – jeder Zylinder liefert zwei Arbeitshübe pro Radumdrehung.'
  },
  {
    id: 'walschaerts',
    num: 6,
    title: 'Walschaerts-Steuerung & „Hooking Up“ (Cut-Off)',
    partId: 'walschaerts_gear',
    cameraPos: [5.4, 1.8, 5.8],
    cameraTarget: [4.6, 1.05, 1.15],
    preset: {
      boilerCutaway: false,
      cylinderCutaway: true,
      thermoOverlay: true,
      timeScale: 0.14,
      throttle: 0.75,
      cutoff: 0.28
    },
    body: 'Die außenliegende Walschaerts-Steuerung überlagert Gegenkurbel (über Schwinge und Messing-Kulissenstein) und Kreuzkopf-Voreilhebel. Nimmt der Lokführer bei Fahrt die Füllung zurück („Hooking Up“, z. B. 25–30 % statt 75 %), schließt der Schieber früher: Der Dampf dehnt sich im p-V-Diagramm wirtschaftlich aus. Wandert der Kulissenstein unter die Schwingenmitte, fährt der Riese ohne Getriebe rückwärts.'
  },
  {
    id: 'double_blastpipe',
    num: 7,
    title: 'Doppel-Blasrohr & Doppelschornstein',
    partId: 'smokebox_blastpipe',
    cameraPos: [10.4, 4.9, 4.18],
    cameraTarget: [7.81, 3.6, -0.03],
    preset: {
      boilerCutaway: true,
      cylinderCutaway: false,
      thermoOverlay: true,
      timeScale: 0.55,
      throttle: 0.85,
      cutoff: 0.58
    },
    body: 'Zwei getrennte Wege führen in die Rauchkammer. Orange zeigt den Abdampf des vorderen Triebwerks zum vorderen Schlot, Blau den des hinteren zum hinteren Schlot. Die Strahlen reißen Rauchgase mit. Der entstehende Unterdruck zieht Frischluft durch das Feuer.'
  },
  {
    id: 'quartering_beat',
    num: 8,
    title: '90°-Kurbelversatz & Asynchroner 8-Schlag-Auspuff',
    partId: 'boxpok_drivers',
    cameraPos: [2.5, 2.5, 11.8],
    cameraTarget: [1.5, 1.5, 0.2],
    preset: {
      boilerCutaway: false,
      cylinderCutaway: true,
      thermoOverlay: false,
      timeScale: 0.45,
      throttle: 0.72,
      cutoff: 0.55,
      asyncMode: true
    },
    body: 'Innerhalb jedes Triebwerks sind linke und rechte Kurbel exakt um 90° versetzt – so kann die Lok in keiner Stellung im Totpunkt steckenbleiben. Zwischen vorderem und hinterem Triebwerk gibt es jedoch keine mechanische Koppelstange: Minimale Drehzahldifferenzen lassen beide Einheiten gegeneinander driften und erzeugen die berühmte synkopierte Big-Boy-Auspuff-Schwebung am Doppelschornstein.'
  },
  {
    id: 'crew',
    num: 9,
    title: 'Im Führerstand',
    partId: 'cab_controls',
    cameraPos: [-13.35, 3.43, 0.04],
    cameraTarget: [-10.86, 3.23, 0],
    preset: { timeScale: 0.65 },
    body: 'Rechts bestimmt der Lokführer, wie viel Dampf die Zylinder verbrauchen. Links hält der Heizer mit Wasser und Feuer dagegen, damit der Kessel unter Last genug Dampf liefert. Die 4014 ging 1941 als Kohlelok mit mechanischem Stoker in Dienst und wurde 1961 ausgemustert. Seit ihrer Rückkehr 2019 feuert sie mit Öl.'
  },
  {
    id: 'automatic_brake',
    num: 10,
    title: 'Druckluftbremse',
    partId: 'air_brake',
    cameraPos: [-3.18, 1.98, 5.75],
    cameraTarget: [-3.52, 1.17, 0.82],
    preset: { timeScale: 1, throttle: 0, cutoff: 0.25 },
    body: 'Bei Fahrt stehen 5 bar in der Hauptleitung. Sinkt der Druck, bewegt der Bremskolben das Gestänge. Achte darauf, wie sich der Spalt zwischen Klotz und Radreifen schließt. Am Führerbremsventil lässt sich die Bremse wieder lösen.'
  },
  {
    id: 'generator',
    num: 11,
    title: 'Strom & Beleuchtung',
    partId: 'turbogenerator',
    cameraPos: [-6.99, 5.75, -1.92],
    cameraTarget: [-8.65, 4.67, -0.44],
    preset: { timeScale: 0.8, throttle: 0.25, cutoff: 0.28 },
    body: 'Dampf treibt die Turbine des Pyle-National-Satzes. Ihr Dynamo liefert 32 V Gleichstrom direkt an die Lampen, ohne Akku oder Achsgenerator. Ab 1946 saß der Satz auf dem Kesselscheitel, zuvor tief rechts vorn am Schleppgestell. Die restaurierte 4014 trägt heute drei Einheiten.'
  },
  {
    id: 'tender',
    num: 12,
    title: 'Tender · Wasser & Kohle',
    partId: 'tender_supplies',
    cameraPos: [-17.8, 5.15, 11.9],
    cameraTarget: [-20.4, 2.75, 0],
    preset: { boilerCutaway: true, timeScale: 0.8, throttle: 0.72, cutoff: 0.55 },
    body: '14 Räder tragen 25.000 US-gal Wasser (94,6 m³) und 28 short tons Kohle (56.000 lb oder 25,4 t). Das spätere UP-Aufsatzgitter erlaubte 32 short tons. Bei Volllast benötigt die Lok bis zu 12.500 gal Wasser und rund 22 short tons Kohle je Stunde.'
  }
];
