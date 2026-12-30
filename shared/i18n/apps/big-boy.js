// English dictionary for Union Pacific Big Boy 4014 3D Technical Explainer (games/big-boy/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  // Idempotent German -> English number formatting helper for live numeric readouts
  // Converts German thousands dots (e.g. 4.120) and decimal commas (e.g. 20,7 / 2,10).
  function deNum(s) {
    return String(s)
      .replace(/\.(?=\d{3}(?:[,\D]|$))/g, '\uE000')
      .replace(/,(\d{1,2})(?=\D|$)/g, '.$1')
      .replace(/\uE000/g, ',');
  }

  window.ArcadeI18n.registerDict('big-boy', {
    title: 'Union Pacific Big Boy 4014 – 3D Technical Explainer · HunterJoe Arcade',
    description:
      'Interactive 3D simulation & engineering visualization of the Union Pacific Big Boy (4000 Class / #4014): 4-8-8-4 simple articulated chassis, 4 live-steam cylinders, exact Walschaerts valve gear, boiler & cylinder cutaways, live p-V indicator diagram, and guided engineering tour.',

    exact: {
      // =====================================================================
      // 1. TOPBAR, VIEWPORT & GLOBAL CONTROLS (index.html + bb-main.js)
      // =====================================================================
      '← 3D-Explainer': '← 3D Explainers',
      'Zurück zu den 3D-Technik-Explainer-Modellen': 'Back to 3D Technical Explainer models',
      'Änderungen dieser Version anzeigen': 'Show changes in this version',
      '🎺 Pfeife': '🎺 Whistle',
      'Big-Boy-Dampfpfeife auslösen': 'Sound the Big Boy steam whistle',
      'Hell-/Dunkel-Modus wechseln': 'Toggle light/dark mode',
      'Dampf-Audio aktivieren': 'Enable steam audio',
      'Dampf-Audio stummschalten': 'Mute steam audio',
      'Interaktive 3D-Ansicht Union Pacific Big Boy 4014': 'Interactive 3D view of Union Pacific Big Boy 4014',
      '3D-Baugruppen-Hotspots': '3D assembly hotspots',
      'Armaturen': 'Cab controls & gauges',
      'Führerstand': 'Cab',
      'Armatur im Führerstand': 'Cab control or gauge',
      'Bedienen': 'Operate',
      'Tour': 'Tour',
      'Schnittansichten und Demo-Modi': 'Cutaway views and demo modes',
      'Außen': 'Exterior',
      'Kesselschnitt': 'Boiler Cutaway',
      'Zylinderschnitt': 'Cylinder Cutaway',
      'Explosionsansicht': 'Boiler Explosion',
      '🔥 Thermodynamik': '🔥 Thermodynamics',
      '⚙️ Prüfstand': '⚙️ Roller Stand',
      'Zwischen Fahrt und Rollenprüfstand umschalten': 'Switch between track run and stationary roller test stand',
      '🥁 8-Schlag': '🥁 8-Beat',
      'Asynchroner Big-Boy-8-Schlag-Auspuff vs. Synchron': 'Asynchronous Big Boy 8-beat exhaust vs. synchronized',
      '🏷️ Hotspots': '🏷️ Hotspots',
      'Klickbare 3D-Hotspots ein-/ausblenden': 'Show/hide clickable 3D hotspots',
      '↺ Reset': '↺ Reset',
      'Kamera zurücksetzen': 'Reset camera',
      '💡 Licht': '💡 Lights',
      'Lokbeleuchtung und Abendhimmel ein- oder ausschalten': 'Toggle locomotive lights and evening sky',
      'Einstellungen': 'Settings',
      'Steuerungspult ein-/ausklappen': 'Collapse/expand control panel',
      '◨ Vollbild': '◨ Fullscreen',
      '◧ Pult': '◧ Panel',

      // =====================================================================
      // 2. GRAPHICS SETTINGS PANEL (index.html + bb-settings.js)
      // =====================================================================
      'Kontaktschatten · automatisch': 'Contact shadows · automatic',
      'Kontaktschatten · manuell': 'Contact shadows · manual',
      'Kontaktschatten · Schatten ausgeschaltet': 'Contact shadows · shadows disabled',
      'Kontaktschatten auf diesem Gerät nicht verfügbar': 'Contact shadows unavailable on this device',
      'Kontaktschatten · per URL vorgegeben': 'Contact shadows · set via URL',
      'Aus': 'Off',
      'Niedrig': 'Low',
      'Mittel': 'Medium',
      'Stark': 'High',
      'Echtzeitschatten': 'Real-time Shadows',
      'Kantenglättung': 'Anti-Aliasing',
      'MSAA 4× · nicht verfügbar': 'MSAA 4× · unavailable',
      'Supersampling 4× · langsam¹': 'Supersampling 4× · slow¹',
      '¹ Mobil und auf schwacher Hardware auf 1,25× je Achse begrenzt.':
        '¹ Capped at 1.25× per axis on mobile and low-power hardware.',

      // =====================================================================
      // 3. THERMODYNAMICS & FLOW LEGENDS (index.html + bb-tour-views.js)
      // =====================================================================
      'Farblegende zur aktuellen Ansicht': 'Color legend for the current view',
      'Feuer ~1.400 °C': 'Fire ~1,400 °C',
      'Wasser/Sattdampf 216 °C': 'Water/Saturated Steam 216 °C',
      'Heißdampf 395 °C · 20,7 bar': 'Superheated Steam 395 °C · 20.7 bar',
      'Expansion': 'Expansion',
      'Abdampf 115 °C': 'Exhaust Steam 115 °C',
      'Kugelsitze und Außenhülse': 'Ball joints & outer sleeve',
      'Schieberohr': 'Slip-joint pipe',
      'Hilfsdampf': 'Auxiliary steam',
      '32 V Gleichstrom': '32 V DC',
      'Tenderwasser': 'Tender water',
      'Warmes Speisewasser': 'Preheated feedwater',
      'Sattdampf · 216 °C': 'Saturated steam · 216 °C',
      'Heißdampf · 395 °C': 'Superheated steam · 395 °C',
      'Einlass · Hochdruck': 'Admission · High pressure',
      'Auslass · Abdampf': 'Exhaust · Waste steam',
      'Frischdampf zum Zylinder': 'Live steam to cylinder',
      'Vorderes Triebwerk': 'Front engine unit',
      'Hinteres Triebwerk': 'Rear engine unit',
      'Schmieröl': 'Cylinder oil',
      'Streusand': 'Traction sand',

      // =====================================================================
      // 4. BOTTOM BAR, CONTROL PANEL, AIR BRAKE, p-V CHART & TELEMETRY
      // =====================================================================
      'Geführte Technik-Tour': 'Guided Engineering Tour',
      'Führerhaus-Tour': 'Cab Tour',
      'Explosionsansicht und Unfallsequenz': 'Boiler explosion and failure sequence',
      '🧭 Technik-Tour': '🧭 Engineering Tour',
      '🧭 Technik-Tour (12 Stationen)': '🧭 Engineering Tour (12 Stations)',
      '🎛️ Pult, p-V & Daten': '🎛️ Controls, p-V & Data',
      'Ziehen: Drehen · Scroll/Pinch: Zoom · Leertaste: Pause · Klick: Bauteil':
        'Drag: Orbit · Scroll/Pinch: Zoom · Space: Pause · Click: Component',
      'Führerstand-Steuerungspult, p-V-Diagramm und Live-Telemetrie':
        'Cab control desk, p-V diagram, and live telemetry',
      '🎛️ Führerstand & Diagnostik': '🎛️ Cab Controls & Diagnostics',
      'Zurück zur 3D-Ansicht': 'Back to 3D view',
      '✕ Zurück zu 3D': '✕ Back to 3D',
      'Regler (Throttle)': 'Throttle (Regulator)',
      'Steuerung (Cut-Off / Füllung)': 'Reverser (Cutoff)',
      '+45 % (Vorwärts)': '+45 % (Forward)',
      'Anfahrt +75%': 'Starting +75%',
      'Marsch +25%': 'Cruise +25%',
      'Leerlauf 0%': 'Mid-Gear 0%',
      'Rückwärts −60%': 'Reverse −60%',
      'Druckluftbremse': 'Air Brake',
      'Führerbremsventil': 'Automatic Brake Valve',
      'Lösen': 'Release',
      'Fahrt': 'Running',
      'Betriebsbremsung': 'Service Brake',
      'Vollbremsung': 'Full Service',
      'Zusatzbremse': 'Independent Brake',
      'Hauptbehälter': 'Main Reservoir',
      'Hauptleitung': 'Brake Pipe',
      'Bremszylinder': 'Brake Cylinder',
      'Verzögerung': 'Deceleration',
      'Bremsweg': 'Stopping Distance',
      'In den Führerstand': 'Enter the Cab',
      'Zeitlupe & Einzelschritt': 'Slow Motion & Single Step',
      '🔇 Sound Aus': '🔇 Sound Off',
      '🔊 Sound An': '🔊 Sound On',
      'Einzelschritt': 'Single step',
      '0,02×': '0.02×',
      '0,12×': '0.12×',
      '0,65×': '0.65×',
      '1,5×': '1.5×',
      'Live p-V-Indikatordiagramm': 'Live p-V Indicator Diagram',
      'Live p-V-Indikatordiagramm eines 603 mm Frischdampfzylinders':
        'Live p-V indicator diagram of a 603 mm live-steam cylinder',
      'Gestrichelt: 75 % Anfahrfüllung (rot) vs. 25 % sparsame Marschfüllung (blau, „Hooking Up“).':
        'Dashed: 75% starting cutoff (red) vs. 25% economical cruising cutoff (blue, “Hooking Up”).',
      '20,7': '20.7',
      'Kolbenhub V (Ø 603 × 813 mm)': 'Piston Stroke V (Ø 603 × 813 mm)',
      'Füllung (Frischdampf)': 'Admission (Live Steam)',
      'Expansion (Arbeit)': 'Expansion (Work)',
      'Auslass (Blasrohr)': 'Exhaust (Blastpipe)',
      'Kompression': 'Compression',
      'Live-Telemetrie Big Boy 4014': 'Live telemetry Big Boy 4014',
      'Geschwindigkeit': 'Speed',
      'Zugkraft (4 Zyl.)': 'Tractive Effort (4 Cyl.)',
      'max. 602 kN Anfahrt': 'max. 602 kN starting',
      'Indizierte Leistung': 'Indicated Power',
      'Kesseldruck / Dampf': 'Boiler Pressure / Steam',
      'Heißdampf': 'Superheat',
      'Zylinderdruck (live)': 'Cylinder Pressure (Live)',
      'Saugzug': 'Draft',
      'Dampf / Kohle': 'Steam / Coal',
      'Versatz': 'Phase Offset',
      '0° (Synchron)': '0° (Synchronized)',
      'Unabhängiges, nicht-kommerzielles Technikprojekt – genannte Markennamen gehören den jeweiligen Rechteinhabern.':
        'Independent, non-commercial engineering project – named trademarks belong to their respective owners.',
      'Rechtliche Hinweise': 'Legal Notices',
      'Impressum': 'Legal Notice',
      'Datenschutz': 'Privacy Policy',

      // =====================================================================
      // 5. CAB INSTRUMENTS, STATUS READOUTS & 3D CALLOUTS
      //    (bb-cab-instruments.js, specs.js, bb-crew-desk.js, bb-camera.js)
      // =====================================================================
      'Regler': 'Throttle',
      'Kraftumsteuerung': 'Power Reverser',
      'Zusatzbremsventil': 'Independent Brake Valve',
      'Kesseldruck': 'Boiler Pressure',
      'Stokerdruck': 'Stoker Pressure',
      'Bremsdoppelmanometer': 'Duplex Air Brake Gauge',
      'Hauptbehälterdruck': 'Main Reservoir Pressure',
      'Wasserstand': 'Water Glass',
      'Probierhähne': 'Try Cocks',
      'Injektor': 'Injector',
      'Speisepumpe': 'Feedwater Pump',
      'Stokermaschine': 'Stoker Engine',
      'Verteildüsen': 'Distributor Jets',
      'Feuertür': 'Firebox Door',
      'Sandstreuer': 'Sander',
      'Zylinderhähne': 'Cylinder Cocks',
      'Bläser': 'Blower',
      'Pfeifenzug': 'Whistle Cord',
      'Glockenventil': 'Bell Valve',
      'Sichtöler': 'Sight-Feed Lubricator',
      'Lichtschalter · 32 V': 'Light Switch · 32 V',

      // 3D callout badges
      'Klotz liegt an': 'Brake shoe applied',
      'Klotz frei': 'Brake shoe clear',
      'Drehzapfen': 'Articulation Hinge Pin',
      'Gleitlager': 'Sliding Boiler Bearing',
      'Kugelsitz': 'Ball Joint',
      'Gleitstück · zwei Kugelsitze': 'Slip joint · two ball joints',
      'Schmierpresse': 'Mechanical Lubricator',
      'Tendertrog mit Schnecke': 'Tender trough with auger',
      'Steigrohr und Verteiltisch': 'Elevator pipe & distributing table',

      // Operate button states (bb-crew-desk.js)
      'Bedienen · Lösen': 'Operate · Release',
      'Bedienen · Fahrt': 'Operate · Running',
      'Bedienen · Betriebsbremsung': 'Operate · Service Brake',
      'Bedienen · Vollbremsung': 'Operate · Full Service',
      'Bedienen · Offen': 'Operate · Open',
      'Bedienen · Geschlossen': 'Operate · Closed',
      'Bedienen · Ein': 'Operate · On',
      'Bedienen · Aus': 'Operate · Off',
      'Bedienen · Zu': 'Operate · Closed',
      'Bedienen · Wasser · unten': 'Operate · Water · bottom',
      'Bedienen · Wasser · mittig': 'Operate · Water · middle',
      'Bedienen · Wasser · oben': 'Operate · Water · top',
      'Bedienen · Dampf · unten': 'Operate · Steam · bottom',
      'Bedienen · Dampf · mittig': 'Operate · Steam · middle',
      'Bedienen · Dampf · oben': 'Operate · Steam · top',

      // =====================================================================
      // 6. 3D HOTSPOTS & PART INSPECTOR (bb-data.js – BIG_BOY_PARTS)
      // =====================================================================
      '4-8-8-4 Gelenkfahrwerk': '4-8-8-4 Articulated Chassis',
      'Gelenkfahrwerk': 'Articulated Chassis',
      'Simple Articulated · R_min = 87,3 m (20°-Kurve)': 'Simple Articulated · R_min = 87.3 m (20° curve)',
      'Das hintere 4-achsige Triebwerk ist fest mit Rahmen und Langkessel verschraubt. Das vordere Triebwerk schwenkt um einen massiven Drehzapfen aus – so meistert der 26 m lange Riese enge Bergkurven in den Wasatch Mountains.':
        'The rear four-axle engine unit is bolted rigidly to the main frame and boiler barrel. The front engine unit pivots around a massive articulation hinge pin, allowing the 26 m giant to negotiate tight mountain curves in the Wasatch Mountains.',

      '68"-Boxpok-Treibräder': '68" Boxpok Driving Wheels',
      'Boxpok-Räder': 'Boxpok Drivers',
      '16 Treibräder · Ø 1.727 mm (68") · 90°-Versatz': '16 driving wheels · Ø 1,727 mm (68") · 90° quartering',
      'Kompakte Güterzug-Treibräder in gegossener Boxpok-Hohlkastenbauweise („Box-Spoke“) mit schweren Gegengewichten. Sie verbinden 602 kN Anfahrzugkraft am Berg mit 112 km/h (70 mph) Streckentempo.':
        'Compact freight driving wheels cast in hollow Boxpok (“box-spoke”) design with heavy counterweights. They combine 602 kN (135,375 lbf) starting tractive effort on mountain grades with 112 km/h (70 mph) mainline speed.',

      'Feuerbüchse & Kohle-Stoker': 'Firebox & Mechanical Stoker',
      'Feuerbüchse & Stoker': 'Firebox & Stoker',
      'Rostfläche 14 m² · 28 short tons Kohlevorrat · ~1.400 °C': '14 m² (150 sq ft) grate · 28 short tons coal · ~1,400 °C',
      'Eine dampfgetriebene Schnecke fördert Kohle zum Verteilertisch an der Feuertür. Von dort werfen Dampfstrahlen sie über den Rost.':
        'A steam-driven auger conveys coal forward to the distributing table at the firedoor, where steam jets blow it evenly across the grate.',

      'Heißdampfkessel & Elesco-Überhitzer': 'Superheated Boiler & Elesco Superheater',
      'Kessel & Überhitzer': 'Boiler & Superheater',
      '20,7 bar (300 psi) · Sattdampf 216 °C → Heißdampf 395 °C':
        '20.7 bar (300 psi) · Saturated 216 °C → Superheated 395 °C',
      'Im konischen Langkessel verdampfen Heizrohre bis zu 48 Tonnen Wasser pro Stunde zu 216 °C Sattdampf. Anschließend trocknen und erhitzen Elesco-Überhitzerschleifen den Dampf auf ~395 °C – das verhindert Kondensationsverluste im Zylinder.':
        'Inside the conical wagon-top boiler barrel, fire tubes evaporate up to 48 tonnes of water per hour into 216 °C saturated steam. Elesco superheater units then dry and heat the steam to ~395 °C (743 °F), preventing condensation losses in the cylinders.',

      'Kugel- & Schiebegelenk-Dampfrohre': 'Ball- & Slip-Joint Steam Pipes',
      'Kugelgelenk-Rohre': 'Articulated Steam Pipes',
      '395 °C · 20,7 bar Frischdampf ins schwenkbare Vordergestell':
        '395 °C · 20.7 bar live steam to the pivoting front engine',
      'Weil das vordere Triebwerk in Kurven ausschwenkt, strömt der 395 °C heiße Hochdruck-Frischdampf über massive Stahlrohre mit kugelgelagerten Dreh- und teleskopierenden Schiebegelenken nach vorn.':
        'Because the front engine unit swings out on curves, 395 °C high-pressure live steam travels forward through heavy steel pipes fitted with spherical ball joints and a telescoping slip joint.',

      'Vordere Frischdampfzylinder': 'Front Live-Steam Cylinders',
      'Vorderzylinder (Ø 603)': 'Front Cylinders (23.75")',
      'Ø 603 mm Bohrung × 813 mm Hub · Kolbenschieber Ø 305 mm':
        'Ø 603 mm bore × 813 mm stroke (23.75" × 32") · 12" piston valve',
      'Alle 4 Zylinder des Big Boy sind identische Hochdruck-Frischdampfzylinder (einfache Dehnung statt Verbund). Ein innen einströmender Kolbenschieber speist abwechselnd Vorder- und Rückseite des doppeltwirkenden Kolbens.':
        'All four cylinders on the Big Boy are identical high-pressure live-steam cylinders (simple expansion rather than compound). An inside-admission piston valve alternately feeds live steam to the front and rear faces of the double-acting piston.',

      'Hintere Frischdampfzylinder': 'Rear Live-Steam Cylinders',
      'Hinterzylinder (Ø 603)': 'Rear Cylinders (23.75")',
      'Ø 603 mm × 813 mm · Unabhängig vom Vorder-Triebwerk': 'Ø 603 mm × 813 mm · Independent of front engine',
      'Baugleich zu den vorderen Zylindern, aber mechanisch nicht per Stange mit dem vorderen Triebwerk gekoppelt. Dadurch driften beide Triebwerke leicht gegeneinander und erzeugen den legendären 8-Schlag-Auspuff.':
        'Identical to the front cylinders, yet not mechanically linked by rods to the front engine unit. As a result, the two engines drift slightly in phase relative to each other, creating the legendary 8-beat exhaust.',

      'Walschaerts-/Heusinger-Steuerung': 'Walschaerts Valve Gear',
      'Walschaerts-Steuerung': 'Walschaerts Valve Gear',
      'Außenliegend · Cut-Off −80 % bis +80 % · Max. Hub 190 mm': 'Outside gear · Cutoff −80% to +80% · Max travel 190 mm',
      'Überlagert die 90°-Bewegung der Gegenkurbel (über Schwinge und verschiebbaren Kulissenstein) mit der Kreuzkopfbewegung am Voreilhebel. Verschiebt man den Kulissenstein, ändert sich der Füllungsgrad – oder die Lok fährt ohne Getriebe rückwärts.':
        'Combines the 90° motion of the eccentric crank (via the expansion link and movable die block) with the crosshead motion at the combination lever. Shifting the die block changes cutoff—or reverses the locomotive with no gearbox.',

      'Rauchkammer, Doppel-Blasrohr & Schornstein': 'Smokebox, Double Blastpipe & Twin Stack',
      'Doppel-Blasrohr': 'Double Blastpipe',
      'Getrennte Abdampfführung · Selbstregelnder Saugzug': 'Separate exhaust ducts · Self-regulating draft',
      'Vorderes und hinteres Triebwerk blasen ihren Abdampf getrennt durch ein Doppel-Blasrohr in den Doppelschornstein. Jeder Auspuffstoß erzeugt Unterdruck in der Rauchkammer und facht die Glut exakt passend zur Leistungsabgabe an.':
        'The front and rear engine units exhaust separately through a double blastpipe into the twin smokestack. Each exhaust blast creates a partial vacuum in the smokebox, drawing fresh air through the firebed in direct proportion to power output.',

      'Führerhaus #4014': 'Cab #4014',
      'Regler · Umsteuerung · Stoker-Ventile · Manometer': 'Throttle · Reverser · Stoker valves · Gauges',
      'Die Umsteuerung muss beide Triebwerke erreichen, auch wenn das vordere in der Kurve ausschwenkt. Darum sitzt selbst in ihrer Welle ein Gelenk.':
        'The power reverser linkage must reach both engine units even while the front engine swings out on curves—so even its reach rod carries an articulated joint.',

      '5 bar Hauptleitung · getrennte Bremszylinder an Lok und Tender':
        '5 bar brake pipe · Separate engine and tender brake cylinders',
      'Sinkt der Hauptleitungsdruck, strömt gespeicherte Luft in die Bremszylinder. Hebel und Zugstangen drücken die Klötze an die Radreifen. Die Zusatzbremse wirkt nur auf die Lok.':
        'When brake-pipe pressure drops, stored reservoir air flows into the brake cylinders. Levers and pull rods press the shoes against the wheel tires. The independent brake applies only to the locomotive.',

      'Pyle-National-Turbogenerator': 'Pyle-National Turbogenerator',
      'Turbogenerator': 'Turbogenerator',
      '32 V Gleichstrom · Dampfturbine und Dynamo': '32 V DC · Steam turbine and dynamo',
      'Hilfsdampf treibt das Turbinenrad. Auf derselben Welle erzeugt der Dynamo Strom für die Beleuchtung.':
        'Auxiliary steam drives the turbine wheel. On the same shaft, the dynamo generates 32 V DC power for locomotive lighting.',

      'Tender · Wasser und Kohle': 'Tender · Water and Coal',
      'Tendervorräte': 'Tender Supplies',
      '25.000 US-gal Wasser · 28 short tons Kohle': '25,000 US gal water · 28 short tons coal',
      'Das vordere Drehgestell und fünf feste Achsen tragen Kohlenkasten und Wassertank. Zwei Schläuche verbinden den Wasservorrat mit der Lok.':
        'A leading four-wheel truck and five pedestal-mounted axles carry the coal bunker and water tank. Twin hoses connect the water supply to the locomotive.',

      'Mechanische Schmierpresse': 'Mechanical Lubricator',
      'Zwangsschmierung · dosierter Ölhub': 'Force-feed lubrication · Metered oil stroke',
      'Das Triebwerk betätigt den Pumpenhebel. Jede Druckleitung versorgt einen eigenen Schmieranschluss am Zylinder oder Schieber.':
        'The valve gear drives the pump lever. Each pressurized delivery line feeds its own lubrication point on the cylinders or piston valves.',

      // =====================================================================
      // 7. GUIDED ENGINEERING TOUR (bb-data.js, bb-tour.js, bb-tour-views.js)
      // =====================================================================
      'Einklappen ▾': 'Collapse ▾',
      'Tour beenden': 'End tour',
      'Führerhaus-Tour starten': 'Start Cab Tour',
      '← Zurück': '← Back',
      'Weiter →': 'Next →',
      'Fertig ✓': 'Done ✓',

      // Station 1
      'Das Big-Boy-Konzept (4-8-8-4 Simple Articulated)': 'The Big Boy Concept (4-8-8-4 Simple Articulated)',
      'Unter dem Kessel verbindet ein senkrechter Drehzapfen die beiden Triebwerke. Der hintere Rahmen trägt den Kessel fest. In der Kurve dreht sich der vordere Rahmen im Zapfen, und die Gleitlager tragen weiter das Kesselgewicht. Im Überblick siehst du beide Gruppen mit je acht Treibrädern.':
        'Beneath the boiler, a vertical articulation hinge pin links the two engine units. The rear frame supports the boiler rigidly. On curves, the front frame pivots about the hinge pin while sliding boiler bearings continue carrying the boiler weight. In the overview you can see both sets of eight driving wheels.',

      // Station 2
      'Feuerbüchse, Stoker & 20,7-bar-Kessel': 'Firebox, Stoker & 20.7-bar (300 psi) Boiler',
      'Die Stokerschnecke fördert Kohle zum Verteilertisch an der Feuertür. Dampfdüsen verteilen sie über den 14 m² großen Rost. Das Schamottegewölbe lenkt die Flammen um und verlängert den heißen Gasweg. Das Modell zeigt den Kohlezustand 1941–1961. Zur Rückkehr im Mai 2019 wurde 4014 auf No. 5 Heizöl umgestellt.':
        'The stoker auger feeds coal forward to the distributing table at the firedoor, where steam jets spread it over the 14 m² (150 sq ft) grate. The firebrick arch deflects the flames and lengthens the hot gas path. This model depicts the 1941–1961 coal-fired configuration; for its May 2019 return to steam, #4014 was converted to burn No. 5 fuel oil.',

      // Station 3
      'Elesco-Überhitzer (Heißdampf ~395 °C)': 'Elesco Superheater (Superheated Steam ~395 °C)',
      'Der blaue Weg führt Sattdampf vom Regler zum Sammelkasten. In den großen Rauchrohren nimmt er auf dem Hin- und Rückweg Wärme auf. Rot kehrt er als Heißdampf mit rund 395 °C zurück. Der Big Boy verwendet den Überhitzer Typ E der Superheater Co. (Marke Elesco).':
        'The blue path carries saturated steam from the throttle to the superheater header. Passing forward and back through the large flues, it absorbs additional heat and returns in red as superheated steam at roughly 395 °C (743 °F). The Big Boy uses the Type E superheater built by The Superheater Co. (Elesco).',

      // Station 4
      '4 Frischdampfzylinder & Kugelgelenk-Rohre': '4 Live-Steam Cylinders & Ball-Joint Steam Pipes',
      'Vom Dom gelangt der Dampf über Regler und Überhitzer in die gemeinsame Zuleitung. Die hinteren Zylinder sitzen fest am Rahmen. Zur vorderen Gruppe übertragen ein Kugelgelenk und ein Schieberohr den Frischdampf auch dann, wenn die Achsen in der Kurve ausschwenken.':
        'From the steam dome, steam flows past the throttle and superheater into the common main steam pipe. The rear cylinders are bolted rigidly to the frame, while a ball joint and telescoping slip-joint pipe deliver live steam to the front engine even as its axles swing out on curves.',

      // Station 5
      'Doppeltwirkender Zylinder & Kolbenschieber': 'Double-Acting Cylinder & Piston Valve',
      'In Zeitlupe sieht man den doppeltwirkenden 603-mm-Kolben und darüber den innen einströmenden 305-mm-Kolbenschieber. Rot glühender Hochdruckdampf drückt abwechselnd von vorn und hinten auf den Kolben, während auf der Gegenseite der entspannte graue Abdampf über die äußeren Schieberkanten entweicht – jeder Zylinder liefert zwei Arbeitshübe pro Radumdrehung.':
        'In slow motion you can observe the double-acting 603 mm (23.75") piston and, above it, the 305 mm (12") inside-admission piston valve. Glowing red high-pressure steam pushes alternately against the front and rear faces of the piston while expanded gray exhaust steam escapes past the outer valve edges—delivering two power strokes per wheel revolution in each cylinder.',

      // Station 6
      'Walschaerts-Steuerung & „Hooking Up“ (Cut-Off)': 'Walschaerts Valve Gear & “Hooking Up” (Cutoff)',
      'Die außenliegende Walschaerts-Steuerung überlagert Gegenkurbel (über Schwinge und Messing-Kulissenstein) und Kreuzkopf-Voreilhebel. Nimmt der Lokführer bei Fahrt die Füllung zurück („Hooking Up“, z. B. 25–30 % statt 75 %), schließt der Schieber früher: Der Dampf dehnt sich im p-V-Diagramm wirtschaftlich aus. Wandert der Kulissenstein unter die Schwingenmitte, fährt der Riese ohne Getriebe rückwärts.':
        'The outside Walschaerts valve gear combines the eccentric crank (via expansion link and brass die block) with the crosshead combination lever. When the engineer shortens cutoff underway (“hooking up,” e.g. to 25–30% instead of 75%), the valve closes earlier so steam expands economically in the p-V diagram. Moving the die block past the center of the link reverses the giant with no gearbox.',

      // Station 7
      'Doppel-Blasrohr & Doppelschornstein': 'Double Blastpipe & Twin Smokestack',
      'Zwei getrennte Wege führen in die Rauchkammer. Orange zeigt den Abdampf des vorderen Triebwerks zum vorderen Schlot, Blau den des hinteren zum hinteren Schlot. Die Strahlen reißen Rauchgase mit. Der entstehende Unterdruck zieht Frischluft durch das Feuer.':
        'Two separate exhaust passages enter the smokebox: orange traces exhaust from the front engine to the front stack, and blue traces the rear engine to the rear stack. The high-velocity jets entrain combustion gases, creating a partial vacuum that pulls fresh air up through the fire.',

      // Station 8
      '90°-Kurbelversatz & Asynchroner 8-Schlag-Auspuff': '90° Quartering & Asynchronous 8-Beat Exhaust',
      'Innerhalb jedes Triebwerks sind linke und rechte Kurbel exakt um 90° versetzt – so kann die Lok in keiner Stellung im Totpunkt steckenbleiben. Zwischen vorderem und hinterem Triebwerk gibt es jedoch keine mechanische Koppelstange: Minimale Drehzahldifferenzen lassen beide Einheiten gegeneinander driften und erzeugen die berühmte synkopierte Big-Boy-Auspuff-Schwebung am Doppelschornstein.':
        'Within each engine unit, the left and right cranks are quartered at exactly 90° so the locomotive can never stall on dead center. Between the front and rear engines, however, there is no mechanical coupling rod: tiny speed differences let the two units drift in and out of phase, producing the famous syncopated 8-beat exhaust cadence from the twin stack.',

      // Station 9
      'Im Führerstand': 'Inside the Cab',
      'Rechts bestimmt der Lokführer, wie viel Dampf die Zylinder verbrauchen. Links hält der Heizer mit Wasser und Feuer dagegen, damit der Kessel unter Last genug Dampf liefert. Die 4014 ging 1941 als Kohlelok mit mechanischem Stoker in Dienst und wurde 1961 ausgemustert. Seit ihrer Rückkehr 2019 feuert sie mit Öl.':
        'On the right side, the engineer controls how much steam the cylinders draw. On the left, the fireman balances water and fire so the boiler keeps steaming under load. Built in 1941 as a coal-burner with a mechanical stoker and retired in 1961, #4014 has burned fuel oil since returning to service in 2019.',

      // Station 10
      'Bei Fahrt stehen 5 bar in der Hauptleitung. Sinkt der Druck, bewegt der Bremskolben das Gestänge. Achte darauf, wie sich der Spalt zwischen Klotz und Radreifen schließt. Am Führerbremsventil lässt sich die Bremse wieder lösen.':
        'While running, the brake pipe holds 5 bar. When pipe pressure drops, the brake piston drives the rigging—watch the gap close between brake shoe and wheel tire. Moving the automatic brake valve back to Release releases the brakes.',

      // Station 11
      'Strom & Beleuchtung': 'Electrical Power & Lighting',
      'Dampf treibt die Turbine des Pyle-National-Satzes. Ihr Dynamo liefert 32 V Gleichstrom direkt an die Lampen, ohne Akku oder Achsgenerator. Ab 1946 saß der Satz auf dem Kesselscheitel, zuvor tief rechts vorn am Schleppgestell. Die restaurierte 4014 trägt heute drei Einheiten.':
        'Steam spins the turbine of the Pyle-National set, whose dynamo supplies 32 V DC directly to the lights without batteries or an axle generator. From 1946 onward it sat atop the boiler; earlier it was mounted low on the right ahead of the trailing truck. Today, restored #4014 carries three units.',

      // Station 12
      'Tender · Wasser & Kohle': 'Tender · Water & Coal',
      '14 Räder tragen 25.000 US-gal Wasser (94,6 m³) und 28 short tons Kohle (56.000 lb oder 25,4 t). Das spätere UP-Aufsatzgitter erlaubte 32 short tons. Bei Volllast benötigt die Lok bis zu 12.500 gal Wasser und rund 22 short tons Kohle je Stunde.':
        'Fourteen wheels carry 25,000 US gallons of water (94.6 m³) and 28 short tons of coal (56,000 lb / 25.4 t); later UP coal-board extensions raised capacity to 32 short tons. At full output, the locomotive consumes up to 12,500 gallons of water and roughly 22 short tons of coal per hour.',

      // Tour detail sub-view tabs & descriptions (bb-tour-views.js)
      'Rost und Feuergewölbe': 'Grate & Brick Arch',
      'Schmelzpfropfen': 'Fusible Plug',
      'Eine kleine Portion Weichmetall wacht über viele Tonnen Stahl. Wasser kühlt den in die Feuerbüchsdecke geschraubten Bronzekörper. Liegt die Decke trocken, kann der Zinnkern schmelzen. Dampf schießt durch die Bohrung ins Feuer und warnt die Mannschaft.':
        'A tiny plug of soft metal watches over many tons of steel. Boiler water cools the bronze body threaded into the crown sheet. If the crown sheet runs dry, its tin core melts and steam blasts down into the fire, warning the crew.',
      'Die breite Gleitfläche unter dem Kessel lässt den vorderen Rahmen seitlich ausweichen.':
        'The wide sliding bearing pad beneath the boiler allows the front engine frame to swing laterally on curves.',
      'Gesamtüberblick': 'Full Overview',
      'Kugelgelenk': 'Ball Joint',
      'Das Schieberohr bewegt sich in der Außenhülse. Die Kugelsitze erlauben, dass das Rohr beim Ausschwenken seinen Winkel ändert.':
        'The slip-joint pipe telescopes inside its outer sleeve while spherical ball joints let the pipe change angle as the front engine swings.',
      'Vordere Zylinder': 'Front Cylinders',
      'Hintere Zylinder': 'Rear Cylinders',
      'Turbine & Dynamo': 'Turbine & Dynamo',
      'Leitungsnetz': 'Wiring Harness',
      'Blau folgt dem Hilfsdampf, Gold dem elektrischen Leitungsnetz. An der Kupplung führt ein bewegliches Kabel zum Tenderrücklicht.':
        'Blue traces auxiliary steam and gold traces the 32 V electrical wiring. Across the drawbar, a flexible jumper cable feeds the tender backup light.',
      'Vorräte': 'Supplies',
      'Förderschnecke': 'Stoker Auger',
      'Die Schnecke läuft im Trog. Ihr gelenkiger Übergang führt die Kohle vom Tender zum Verteilertisch.':
        'The conveyor auger turns inside the tender trough, and its articulated coupling carries coal forward from the tender to the distributing table.',
      'Speisewasser': 'Feedwater',
      'Blau markiert das Wasser aus dem Tender. Es gelangt durch den Schlauch zur Speisepumpe und in den Vorwärmer. Grün führt das erwärmte Wasser über das Speiseventil in den Kessel.':
        'Blue traces cold water from the tender through the hose to the feedwater pump and heater; green follows the preheated water through the boiler check valve into the boiler.',
      'Sicherheitsventile': 'Safety Valves',
      'Bei geschlossenem Regler sinkt die Dampfabnahme. Oberhalb von 20,7 bar heben die Sicherheitsventile ab und lassen Dampf entweichen.':
        'With the throttle closed, steam demand drops. Above 20.7 bar (300 psi), the pop safety valves lift and vent excess steam to the atmosphere.',
      'Beim Anfahren öffnen die Zylinderhähne. Sie lassen Kondenswasser entweichen, ehe der Kolben es am Zylinderdeckel einschließen kann.':
        'When starting, the cylinder cocks open to drain condensed water before the piston can trap it against the cylinder head.',
      'Sanden': 'Sanding',
      'Sand fällt vom Sanddom durch die beweglich angeschlossenen Rohre vor die Treibräder. Eine dünne Schicht auf dem Schienenkopf verbessert die Haftung.':
        'Sand drops from the sand dome through flexible pipes ahead of the driving wheels. A thin film on the railhead restores adhesion.',
      'Die mechanische Schmierpresse dosiert mit jedem Hub Öl. Die goldenen Leitungen führen getrennt zu den Zylinderlaufbahnen und den Kolbenschiebern.':
        'The mechanical lubricator meters oil on every stroke, sending it through separate gold delivery lines to the cylinder walls and piston valves.',

      // =====================================================================
      // 8. CAB TOUR LESSONS – ALL 23 STATIONS (bb-cab-tour-data.js)
      // =====================================================================
      // Crew roles (both standalone and with trailing period inside <strong>)
      'Lokführer': 'Engineer',
      'Lokführer.': 'Engineer.',
      'Lokführer und Heizer': 'Engineer and Fireman',
      'Lokführer und Heizer.': 'Engineer and Fireman.',
      'Heizer': 'Fireman',
      'Heizer.': 'Fireman.',
      'Besatzung': 'Crew',
      'Besatzung.': 'Crew.',
      'Kontrollstelle': 'Inspection Point',
      'Kontrollstelle.': 'Inspection Point.',

      // Cab tour action buttons
      'Regler öffnen': 'Open throttle',
      'Füllung zurücknehmen': 'Shorten cutoff (hook up)',
      'Lokbremse anlegen': 'Apply independent brake',
      'Zeiger bei Bremsung beobachten': 'Watch needles during braking',
      'Stokerdampf absperren': 'Shut off stoker steam',
      'Wasser nachspeisen': 'Feed water to boiler',
      'Nächsten Probierhahn öffnen': 'Open next try cock',
      'Injektor einschalten': 'Start injector',
      'Speisung vorführen': 'Demonstrate feedwater pump',
      'Kohleförderer schalten': 'Toggle mechanical stoker',
      'Düsendampf schalten': 'Toggle distributor jets',
      'Feuertür betätigen': 'Operate firebox door',
      'Am Pfeifenzug ziehen': 'Pull whistle cord',
      'Glocke schalten': 'Toggle bell',
      'Sandstreuer schalten': 'Toggle sander',
      'Zylinderhähne schalten': 'Toggle cylinder cocks',
      'Bläser schalten': 'Toggle blower',
      'Betriebslicht schalten': 'Toggle locomotive lights',

      // Cab tour readouts (exact states)
      'Offen': 'Open',
      'Geschlossen': 'Closed',
      'Alle Hähne zu': 'All try cocks closed',
      'Wasser · unten': 'Water · bottom',
      'Wasser · mittig': 'Water · middle',
      'Wasser · oben': 'Water · top',
      'Dampf · unten': 'Steam · bottom',
      'Dampf · mittig': 'Steam · middle',
      'Dampf · oben': 'Steam · top',
      'Stoker läuft': 'Stoker running',
      'Stoker hält': 'Stoker stopped',
      'Pfeifenzug gezogen': 'Whistle cord pulled',
      'Pfeifenzug in Ruhe': 'Whistle cord released',
      'Glocke an': 'Bell on',
      'Glocke aus': 'Bell off',
      'Sichtkontrolle am Schauglas': 'Visual check at sight glass',
      'Beleuchtung an': 'Lights on',
      'Beleuchtung aus': 'Lights off',
      'Tendertrog → Kugelgelenke → Elevator': 'Tender trough → Ball joints → Elevator',

      // Lesson 1: throttle
      'Der Regler bestimmt, wie viel Dampf vom Kessel zu den Zylindern strömt. Bei gleichmäßiger Fahrt spart ein weit offener Regler mit kurzer Füllung Dampf, weil weniger Druck am Ventil verloren geht und der Dampf länger im Zylinder arbeitet. Bei rascher Dampfentnahme und hohem Pegel kann Wasser aus dem Kessel mitgerissen werden. Das nennt man Priming.':
        'The throttle regulates how much steam flows from the boiler to the cylinders. At steady speed, running with a wide-open throttle and short cutoff saves steam because less pressure is lost across the valve and the steam expands longer inside the cylinder. Rapid steam draw at a high water level can carry water out of the boiler—a hazard known as priming.',

      // Lesson 2: reverser
      'Die Umsteuerung legt über die Walschaerts-Steuerung Fahrtrichtung und Füllung fest, also wann beim Kolbenhub der Dampfeinlass schließt. Lange Füllung liefert beim Anfahren viel Zugkraft, solange die Räder haften. Bei kurzer Füllung dehnt sich dieselbe Dampfportion über einen größeren Teil des Hubs aus und liefert mehr Arbeit pro Kilogramm Dampf.':
        'Through the Walschaerts valve gear, the power reverser sets both direction of travel and cutoff—the point in the piston stroke where steam admission closes. Long cutoff provides maximum tractive effort when starting, up to the limit of adhesion. Short cutoff lets the same charge of steam expand over more of the stroke, extracting more work per kilogram of steam.',

      // Lesson 3: automatic brake
      'Weniger Luftdruck bedeutet hier mehr Bremse. Sinkt der Druck in der Hauptleitung, schicken die Steuerventile der Wagen Luft aus den Hilfsbehältern in die Bremszylinder. Das ist der Kniff der automatischen Westinghouse-Bremse. Reißt der Zug auseinander, entweicht Luft aus der Leitung und beide Zugteile bremsen selbsttätig.':
        'Here, less air pressure means more braking. When brake-pipe pressure drops, each car’s control valve sends air from its auxiliary reservoir into the brake cylinder. That is the fail-safe genius of the Westinghouse automatic air brake: if a train breaks in two, air escapes from the pipe and both halves automatically apply their brakes.',

      // Lesson 4: independent brake
      'Die Zusatzbremse wirkt nur auf die Lok und kann sie beim Rangieren unabhängig vom Zug festhalten. Beim Anfahren am Hang hilft ihr dosiertes Lösen, die Lok beim Übergang von Brems- zu Zugkraft ruhig zu halten. Auf langer Talfahrt würde sie allein die Bremsarbeit auf wenige Räder konzentrieren und Klötze und Radreifen stark erhitzen.':
        'The independent brake acts only on the locomotive, holding it during switching independently of the train. When starting on a grade, feathering it off keeps the locomotive steady during the transition from braking to tractive effort. On a long downgrade, relying on it alone would concentrate all braking energy on too few wheels and severely overheat shoes and tires.',

      // Lesson 5: pressure gauge (evaluated template literal)
      'Beim Big Boy lag der Betriebsdruck bei 20,7 bar. Im Manometer biegt der Druck ein gekrümmtes Metallrohr auf und bewegt so den Zeiger. Der wassergefüllte Siphon darunter überträgt den Druck und hält heißen Dampf vom Messwerk fern. Sinkt der Zeiger unter Last, verbraucht die Lok gerade mehr Dampf, als das Feuer nachliefert.':
        'The Big Boy’s working boiler pressure was 20.7 bar (300 psi). Inside the Bourdon gauge, pressure uncurls a curved metal tube to sweep the needle. The water-filled siphon loop underneath transmits pressure while keeping live steam away from the delicate movement. If the needle drops under load, the cylinders are drawing steam faster than the fire is making it.',

      // Lesson 6: duplex air gauge
      'Beim Bremsen fällt der Druck in der Hauptleitung, während er im Lokbremszylinder steigt. Der eine Zeiger zeigt den Befehl für den Zug, der andere die Antwort der Lokbremse. Auch bei unverändertem Leitungsdruck kann der Zylinderzeiger steigen, wenn nur die Zusatzbremse wirkt.':
        'During a brake application, brake-pipe pressure drops while locomotive brake-cylinder pressure rises. One needle shows the command sent to the train; the other shows the locomotive brake’s response. Even with brake-pipe pressure unchanged, the cylinder needle rises whenever the independent brake is applied.',

      // Lesson 7: main reservoir gauge
      'Die dampfgetriebene Luftpumpe lädt den Hauptluftbehälter auf einen höheren Druck als die Zugleitung. Dieses Gefälle lässt beim Lösen wieder Luft durch die Leitung in die Hilfsbehälter der Wagen strömen. Folgen Bremsungen zu schnell aufeinander, kann den Wagen die Zeit zum Nachladen fehlen.':
        'Steam-driven air compressors charge the main reservoir well above train-line pressure. On release, this pressure differential pushes air back down the brake pipe to recharge each car’s auxiliary reservoir. If brake applications follow too closely together, the cars may run out of time to recharge.',

      // Lesson 8: stoker pressure gauge
      'Ein hoher Dampfdruck kann auch Stillstand bedeuten. Klemmt die Förderschnecke, nimmt ihre Dampfmaschine kaum noch Dampf ab und der Druck vor ihr kann bis nahe an den Kesseldruck steigen. Der Zeiger im Modell zeigt nur den verfügbaren Druck im Stokerzweig.':
        'High gauge pressure can actually mean a jam. If the conveyor auger stalls on a rock or lump, its steam engine stops drawing steam and pressure ahead of it spikes nearly to full boiler pressure. In this model, the needle displays the available pressure in the stoker branch.',

      // Lesson 9: water glass
      'Das Glas ist oben mit dem Dampfraum und unten mit dem Wasserraum verbunden und zeigt so den Pegel im Kessel. Für Gefällestrecken hatte der Big Boy ein tieferes Glas, weil der Pegel hinten absinkt. Wasser kühlt die Feuerbüchsdecke von oben. Fällt sie trocken, kann der Stahl unter Kesseldruck nachgeben und der Kessel explodieren.':
        'Connected to the steam space at the top and the water space at the bottom, the sight glass reveals the boiler water level. Because water shifts forward on downgrades, lowering the level at the backhead, the Big Boy carried a deep water glass. Water cools the firebox crown sheet from above; if it runs dry, the steel weakens under pressure and the boiler can explode.',

      // Lesson 10: try cocks
      'Ein verstopfter Anschluss kann im Glas einen falschen Wasserstand vortäuschen. Die Probierhähne haben eigene Öffnungen auf unterschiedlichen Höhen. Unter dem Wasserspiegel kommt Wasser, darüber Dampf. Bei manchen Dampfloks warnte zusätzlich ein Schmelzpfropfen, der bei freiliegender, überhitzter Feuerbüchsdecke Dampf ins Feuer entließ.':
        'A plugged fitting can trap water in the glass and show a false level. Try cocks have independent passages tapped at three heights: below the waterline they discharge water, above it steam. Some steam locomotives also used a fusible plug that melted if the crown sheet overheated, blasting steam into the fire as a warning.',

      // Lesson 11: injector
      'Der Injektor speist den Kessel mit dessen eigenem Dampf. Ein schneller Dampfstrahl reißt Tenderwasser mit und kondensiert darin. In einem sich weitenden Rohr wird der Wasserstrahl langsamer und sein Druck steigt so weit, dass er das Speiseventil gegen den Kesseldruck aufdrückt.':
        'The live-steam injector feeds the boiler using the boiler’s own steam. A high-velocity steam jet entrains cold tender water and condenses inside it. As the water jet slows down in a diverging nozzle, its kinetic energy converts to pressure high enough to force open the check valve against full boiler pressure.',

      // Lesson 12: feedwater pump
      'Das Modell zeigt die Speisung als Pumpe mit Vorwärmer. Beim Big Boy ließ der Elesco-Injektor den Abdampf der Zylinder im Speisewasser kondensieren. Das Wasser kam so schon warm am Kessel an. Ein Rückschlagventil verhindert, dass Kesselwasser in die Speiseleitung zurückströmt.':
        'This model represents feedwater delivery as a pump and heater. On the real Big Boy, an Elesco exhaust-steam injector condensed cylinder exhaust steam into the feedwater so it entered the boiler preheated. A boiler check valve prevents pressurized boiler water from blowing back into the feed line.',

      // Lesson 13: stoker engine
      'Der Kohlerost des Big Boy war mit rund 14 Quadratmetern so groß wie ein kleines Zimmer. Die Kohle dafür schob eine Förderschnecke bis zum Verteilertisch. Ihre Dampfmaschine fuhr im Tender mit.':
        'At roughly 14 square meters (150 sq ft), the Big Boy’s coal grate was the size of a small room—far too large for hand firing. A mechanical conveyor auger pushed coal forward to the distributing table, driven by a dedicated steam engine mounted in the tender.',

      // Lesson 14: conveyor ("Coal Beneath Your Boots")
      'Kohle unter den Stiefeln': 'Coal Beneath Your Boots',
      'Bei Volllast verschwinden über 300 Kilo Kohle pro Minute auf dem Rost. Eine kleine Zweizylinder-Dampfmaschine am Tender dreht die Förderschnecke über eine Querwelle. Das dicke Rohr unter den Stiefeln ist das Gleitstück zwischen zwei Kugelgelenken und folgt dem Tender in die Kurve. Der Elevator hebt die Kohle zum Verteiltisch an der Feuertür, wo drei Dampfstrahlen die Brocken über den Rost fächern.':
        'At full output, more than 300 kg (660 lb) of coal vanish onto the grate every minute. A compact two-cylinder steam engine in the tender turns the conveyor screw via a cross shaft. The heavy conduit beneath the crew’s boots is an articulated slip joint between two ball joints that flexes with the tender on curves. The elevator lifts coal to the distributing table at the firedoor, where steam jets fan the lumps across the grate.',

      // Lesson 15: distributor jets
      'Die Schnecke liefert Kohle nur bis zur Feuerbüchse. Dampfstrahlen werfen sie vom Verteilertisch bis in die Ecken des Rosts. Durch kahle Stellen zieht Luft am Brennstoff vorbei, während ein zu dicker Kohlehaufen den Luftstrom bremst. Darum kommt es bei den Düsen auf die Verteilung an.':
        'The auger only delivers coal to the firebox opening; steam jets blast it off the distributing table into every corner of the grate. Bare spots let cold air bypass the fuel, while overly thick banks choke the draft—so careful jet adjustment is essential for an even fire.',

      // Lesson 16: firebox door
      'Durch die Feuertür erkennt der Heizer kahle Stellen, Schlackeklumpen (Klinker) und Schäden am Feuergewölbe. Dosierte Zweitluft über dem Rost hilft, Rauchgase zu verbrennen. Ein Schwall kalter Luft kann Rohrwand und Feuerbüchse verspannen, Rohre undicht machen und Kesseldruck kosten. Darum öffnet der Heizer die Tür kurz mit Bläserzug, der die Flammen in der Feuerbüchse hält.':
        'Through the firedoor, the fireman checks for bare spots, clinkers, and damage to the brick arch. Measured secondary air above the grate helps burn volatile gases, but a sudden rush of cold air can thermally shock the flue sheet and firebox, loosening tubes and dropping pressure. That is why the fireman cracks the door only briefly with the blower on to hold flames inside.',

      // Lesson 17: whistle
      'Ein Dampfstrahl versetzt die Luft in der Pfeife in Schwingung. Hörst du zwei lange, einen kurzen und wieder einen langen Ton, kündigt der Zug damit in den USA einen Bahnübergang an. Der Rhythmus trägt die Nachricht.':
        'A jet of steam sets the air column inside the chime whistle vibrating. In North American railroad rules, two long blasts, one short, and one long announce a train approaching a grade crossing—the cadence itself carries the signal.',

      // Lesson 18: bell
      'Die Glocke warnt Menschen in Gleisnähe mit einem wiederkehrenden Klang. Im Regelwerk der Union Pacific gehört sie etwa vor dem Anfahren und bei der Annäherung an Personal am Gleis dazu. So ist die Lok schon zu hören, bevor du ihre Räder rollen siehst.':
        'The bell gives a steady warning to anyone near the tracks. Under Union Pacific operating rules, the bell must be rung before starting and when approaching crews along the right-of-way—so you hear the locomotive before its wheels even start to roll.',

      // Lesson 19: sander
      'Vier Dampfzylinder können beim Anfahren mehr Kraft liefern, als die Räder auf nasser Schiene übertragen. Beim Big Boy kann auch ein Triebwerk allein durchdrehen, denn die Kuppelstangen verbinden nur die Räder desselben Triebwerks. Sand zwischen Rad und Schiene erhöht die Haftung, damit die Zylinderkraft wieder am Zughaken ankommt.':
        'Four high-pressure cylinders can easily deliver more torque at starting than steel wheels can hold on wet rail. On a Big Boy, either engine unit can slip independently because side rods only couple the drivers within each unit. Dropping sand onto the railhead boosts adhesion so cylinder force reaches the drawbar.',

      // Lesson 20: cylinder cocks
      'In kalten Zylindern kondensiert ein Teil des ersten Dampfs. Am Hubende braucht der Kolben Platz, doch Wasser lässt sich fast nicht zusammendrücken. Die Hähne lassen den Zylinder ablaufen, bevor ein Wasserschlag den Deckel oder das Triebwerk beschädigt.':
        'When steam first enters cold cylinders, part of it condenses into liquid water. Water is virtually incompressible, and at the end of the stroke there is little clearance—so the cylinder cocks drain condensate before hydrostatic lock can blow out a cylinder head or bend a rod.',

      // Lesson 21: sight-feed lubricator
      'Die vom Triebwerk bewegte Schmierpresse dosiert Öl gegen den Dampfdruck zu Schiebern und Zylindern. Der heiße Dampf trägt den Schmierstoff weiter, der Ölfilm hält die Gleitflächen auseinander. Das Schauglas im Modell macht die Ölversorgung sichtbar.':
        'Driven mechanically from the valve gear, the lubricator pumps metered oil against boiler pressure to the valves and cylinders. Hot steam atomizes and carries the oil across the sliding surfaces. The cab sight glass lets the crew confirm oil flow at a glance.',

      // Lesson 22: blower
      'Bei geschlossenem Regler fehlt der Abdampf aus den Zylindern, der sonst das Feuer anfacht. Ein Dampfstrahl am Schornstein saugt Rauchgase durch die Kesselrohre. Kippt der Zug um, etwa durch eine Druckwelle am Tunnelportal, können Flammen aus der offenen Feuertür schlagen. Darum helfen Bläserzug und geschlossene Feuertür im Tunnel.':
        'With the throttle shut, there is no cylinder exhaust to draft the fire. Opening the blower sends a steam jet up the smokestack to draw flue gases through the boiler tubes. If draft reverses—such as from a pressure wave at a tunnel portal—flames can blow back out an open firedoor, making a strong blower and a closed door vital in tunnels.',

      // Lesson 23: lights
      'Der Big Boy konnte sich auch im Stand selbst mit Strom versorgen. Kesseldampf dreht eine kleine Turbine, ihr Dynamo erzeugt 32 Volt Gleichstrom. So bleibt der Scheinwerfer unabhängig davon, ob sich die Achsen drehen.':
        'The Big Boy generated its own electrical power even at a standstill. Boiler steam drives a compact turbine coupled to a 32-volt DC dynamo, keeping the headlight and cab lamps lit regardless of whether the wheels are turning.',

      // =====================================================================
      // 9. BOILER EXPLOSION SEQUENCE & HISTORY (bb-explosion.js & -data.js)
      // =====================================================================
      'Film wird vorbereitet …': 'Preparing sequence…',
      'Kamera frei · Was in echt geholfen hätte': 'Free camera · What prevents this in real life',
      'Lok wiederherstellen': 'Restore Locomotive',
      'Nochmal': 'Replay',
      'Zum Ende springen': 'Skip to End',
      'Abbrechen': 'Cancel',

      // Prevention list items (bb-explosion-data.js)
      'Wasserstand mit einer unabhängigen Anzeige gegenprüfen.':
        'Cross-check boiler water level with an independent indicator (try cocks / second glass).',
      'Beide Speisewege regelmäßig auf Funktion prüfen.':
        'Test both independent boiler-feed systems regularly for proper operation.',
      'Deckenblech, Stehbolzen und Sicherheitseinrichtungen untersuchen.':
        'Inspect the crown sheet, staybolts, and safety devices on schedule.',
      'Bei unklarem Wasserstand den Betrieb nach den Sicherheitsvorschriften einstellen.':
        'If the water level is ever uncertain, shut down immediately according to safety rules.',
      'Wasserstand mit einer unabhängigen Anzeige gegenprüfen. Beide Speisewege regelmäßig auf Funktion prüfen. Deckenblech, Stehbolzen und Sicherheitseinrichtungen untersuchen. Bei unklarem Wasserstand den Betrieb nach den Sicherheitsvorschriften einstellen.':
        'Cross-check boiler water level with an independent indicator. Test both independent boiler-feed systems regularly. Inspect the crown sheet, staybolts, and safety devices. If the water level is ever uncertain, shut down immediately according to safety rules.',

      // All 14 failureSteps (kicker, title, body)
      'Red Butte · Ein Gedankenexperiment': 'Red Butte · A Thought Experiment',
      'Wasser zu niedrig': 'Low Water Level',
      'Der Kessel gibt Dampf ab. Über der Feuerbüchse schrumpft das schützende Wasserpolster.':
        'The boiler continues steaming while the protective blanket of water above the firebox crown sheet shrinks.',

      'Führerstand · Wasserstand': 'Cab · Water Glass',
      'Das Glas täuscht': 'A False Water Reading',
      'Ein zugesetzter Anschluss kann einen scheinbar beruhigenden Pegel festhalten.':
        'A clogged fitting can trap water in the sight glass, showing a deceptively reassuring level.',

      'Speisung · Reserve fällt aus': 'Boiler Feed · Backup Fails',
      'Der Injektor streikt': 'The Injector Fails to Prime',
      'Ein Dampfstrahl kann Wasser gegen den Kesseldruck fördern. Hier bleibt auch der zweite Speiseweg aus.':
        'Normally a steam jet forces water against boiler pressure—here the second feed system fails as well.',

      'Feuerbüchse · Kühlung fehlt': 'Firebox · Loss of Cooling',
      'Die Decke glüht': 'The Crown Sheet Glows Red',
      'Freiliegendes Deckenblech verliert Festigkeit. Schon normaler Betriebsdruck kann es jetzt überfordern.':
        'Uncovered crown-sheet steel rapidly loses structural strength; even normal working pressure can now overwhelm it.',

      'Schmelzpfropfen · Lehrbeispiel': 'Fusible Plug · Educational Example',
      'Der Zinnkern schmilzt': 'The Tin Core Melts',
      'Der Bronzekörper bleibt im Gewinde. Durch seine frei gewordene Bohrung zischt Dampf ins Feuer. Das warnt die Mannschaft, ersetzt aber kein Kühlwasser.':
        'The bronze body stays threaded in place while steam screams through its open bore into the fire—warning the crew, yet unable to replace missing cooling water.',

      'Führerstand · 300 psi Betriebsdruck': 'Cab · 300 psi Working Pressure',
      'Im roten Bereich': 'In the Red Zone',
      'Der Zeiger zittert. Ein Sicherheitsventil klemmt, während die übrigen Ventile hörbar abblasen.':
        'The gauge needle trembles. One safety valve sticks while the remaining pop valves lift and roar.',

      'Kesselscheitel · Entlastung': 'Boiler Top · Pressure Relief',
      'Dampf schlägt durch': 'Safety Valves Lifting',
      'Die Pfeife spricht an. Auch entweichender Dampf bringt das fehlende Kühlwasser nicht zurück.':
        'Steam vents violently, yet blowing off steam cannot restore the missing water above the crown sheet.',

      'Drucksturz · bis zum 1.600-fachen Volumen': 'Flash Boil · Up to 1,600× Volume Expansion',
      'Die Decke reißt': 'The Crown Sheet Ruptures',
      'Ein Teil des heißen Wassers verdampft schlagartig. Bei 100 °C füllt ein Kilo Dampf rund 1.600 Liter.':
        'Superheated boiler water flashes instantly into steam—at 100 °C, a single kilogram of steam expands to roughly 1,600 liters.',

      'Aufprall · Sand und Stahl': 'Impact · Sand and Steel',
      'Der Kessel schlägt ein': 'The Boiler Strikes the Ground',
      'Der Druckstoß trennt den Tender ab. Kessel und Rahmen folgen jetzt verschiedenen Bahnen.':
        'The blast tears the tender free; boiler and running gear now follow separate trajectories.',

      'Tender · Kohle auf dem Gleisbett': 'Tender · Coal Across the Roadbed',
      'Die Zugstange ist ab': 'The Drawbar Has Sheared',
      'Der Tender ist aus dem Gleis gedrückt. Die Vorderwand seines Kohlenkastens hat sich in Falten gelegt.':
        'The tender has been shoved off the rails, the front sheet of its coal bunker crumpled into folds.',

      'Auslauf · gebrochene Kuppelstangen': 'Coast-Down · Broken Side Rods',
      'Stahl auf Stahl': 'Steel on Steel',
      'Die Triebwerke rollen weiter. Lose Stangenenden schlagen auf die Schienen.':
        'The engine units roll onward as broken rod ends thrash against the rails.',

      'Auslauf · letzte Umdrehungen': 'Coast-Down · Final Revolutions',
      'Ein Rad läuft weiter': 'A Loose Wheel Rolls On',
      'Auch ein freies Rad trägt Bewegungsenergie mit. Im Sand kommt es schließlich zur Ruhe.':
        'Even a detached wheel carries immense kinetic energy before finally coming to rest in the sand.',

      'Abendlicht · Zeitlupe': 'Evening Light · Slow Motion',
      'Über Red Butte': 'Over Red Butte',
      'Verstreute Kohle glüht weiter. Funken haben das Depot und zwei Läden in Red Butte erreicht.':
        'Scattered coal embers glow across the desert floor; sparks have ignited the depot and two storefronts in Red Butte.',

      'Lehrbeispiel · kein Unfall der 4014': 'Educational Scenario · Never Happened to #4014',
      'Das Inferno': 'The Aftermath',

      // Historical accident context (accidentHistory)
      'Echt passiert? Bei keiner der 25 Big Boys, gebaut 1941 und 1944. Diese Szene ist ein Lehrbeispiel.':
        'Did this really happen? Never to any of the 25 Big Boys built in 1941 and 1944. This sequence is an educational demonstration.',
      'Louviers, Colorado · 19. Oktober 1952. Bei 15 mph explodierte der Kessel der Denver & Rio Grande Western 3703. Er wurde vom Fahrwerk gerissen. Laut Untersuchungsbericht war die Feuerbüchsdecke durch Wassermangel überhitzt. Vier Menschen im Führerhaus starben.':
        'Louviers, Colorado · October 19, 1952. Traveling at 15 mph, the boiler of Denver & Rio Grande Western #3703 exploded and tore free from its running gear. Investigators concluded the crown sheet overheated due to low water. Four people in the cab were killed.',
      'Gardners, Pennsylvania · 16. Juni 1995. Bergauf blieb die Speisepumpe der Ausflugslok 1278 rund zehn Minuten abgeschaltet. Das Wasser sank unter die Decke, die daraufhin versagte. Dampf und Feuer schossen durch die Feuertür ins Führerhaus. Drei Männer wurden schwer verbrüht. Die 310 Fahrgäste blieben unverletzt.':
        'Gardners, Pennsylvania · June 16, 1995. Climbing a grade, the feedwater pump on excursion locomotive #1278 remained shut off for roughly ten minutes. Water dropped below the crown sheet, which failed, blasting steam and fire through the firedoor into the cab. Three crewmen suffered severe scalds; all 310 passengers escaped uninjured.'
    },

    patterns: [
      // Tour & Inspector dynamic headers
      [/^🧭 Technik-Tour \((\d+) Stationen\)$/, '🧭 Engineering Tour ($1 Stations)'],
      [/^Baugruppe (\d+)$/, 'Assembly $1'],
      [/^Führerhaus (\d+) \/ (\d+)$/, 'Cab $1 of $2'],
      [/^Station (\d+) \/ (\d+)$/, 'Station $1 of $2'],
      [/^Station (\d+)$/, 'Station $1'],

      // Cutoff slider live readout
      [/^([+−-]?\d+)\s*%\s*\(Vorwärts\)$/, '$1 % (Forward)'],
      [/^([+−-]?\d+)\s*%\s*\(Rückwärts\)$/, '$1 % (Reverse)'],
      [/^([+−-]?\d+)\s*%\s*\(Leerlauf\)$/, '$1 % (Mid-Gear)'],

      // Cab operate button dynamic numeric/status readouts
      [/^Bedienen · ([−-]?[\d.,]+\s*%)$/, (_, v) => 'Operate · ' + deNum(v)],
      [/^Bedienen · (.+)$/, 'Operate · $1'],

      // Live cab tour & engineering tour readouts
      [/^Schieberkastendruck ([\d.,]+) bar$/, (_, v) => 'Steam chest pressure ' + deNum(v) + ' bar'],
      [/^Füllung ([−-]?[\d.,]+)\s*%$/, (_, v) => 'Cutoff ' + deNum(v) + '%'],
      [
        /^Leitung ([\d.,]+) bar · Lokzylinder ([\d.,]+) bar$/,
        (_, pipe, cyl) => `Brake pipe ${deNum(pipe)} bar · Loco cylinder ${deNum(cyl)} bar`
      ],
      [/^Wasserstand ([\d.,]+)\s*%$/, (_, v) => 'Water level ' + deNum(v) + '%'],
      [/^Saugzug ([\d.,]+) kPa$/, (_, v) => 'Draft ' + deNum(v) + ' kPa'],
      [/^Ausschwenkwinkel · ([−-]?[\d.,]+)°$/, (_, v) => 'Articulation angle · ' + deNum(v) + '°'],
      [/^Kesseldruck · ([\d.,]+) bar$/, (_, v) => 'Boiler pressure · ' + deNum(v) + ' bar'],
      [
        /^([\d.,]+) l Wasser · ([\d.,]+) kg Kohle$/,
        (_, w, c) => `${deNum(w)} L water · ${deNum(c)} kg coal`
      ],
      [/^Bremszylinder · ([\d.,]+) bar$/, (_, v) => 'Brake cylinder · ' + deNum(v) + ' bar'],

      // Live telemetry readouts (bb-main.js + bb-crew-desk.js)
      [/^([−-]?[\d.,]+) mph · ([\d.,]+) U\/min$/, (_, mph, rpm) => `${deNum(mph)} mph · ${deNum(rpm)} RPM`],
      [/^([\d.,]+) PS$/, (_, ps) => `${deNum(ps)} hp`],
      [/^([\d.,]+) kW indiziert$/, (_, kw) => `${deNum(kw)} kW indicated`],
      [/^(\d+)° \(8-Schlag\)$/, '$1° (8-Beat)'],
      [/^([−-]?[\d.,]+) km\/h$/, (_, v) => `${deNum(v)} km/h`],
      [/^([\d.,]+) \/ ([\d.,]+) t\/h$/, (_, a, b) => `${deNum(a)} / ${deNum(b)} t/h`],
      [/^([\d.,]+) \/ ([\d.,]+) bar$/, (_, a, b) => `${deNum(a)} / ${deNum(b)} bar`],
      [/^([\d.,]+) bar$/, (_, v) => `${deNum(v)} bar`],
      [/^([\d.,]+) kPa$/, (_, v) => `${deNum(v)} kPa`],
      [/^([\d.,]+) kN$/, (_, v) => `${deNum(v)} kN`],
      [/^([\d.,]+) m\/s²$/, (_, v) => `${deNum(v)} m/s²`],
      [/^([\d.,]+) m$/, (_, v) => `${deNum(v)} m`]
    ]
  });
})();
