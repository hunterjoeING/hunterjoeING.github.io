// English i18n dictionary for PistenBully 800 W 3D Technical Explainer
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  function enNum(s) {
    return String(s).replace(/\./g, '\x00').replace(/,/g, '.').replace(/\x00/g, ',');
  }

  window.ArcadeI18n.registerDict('pistenbully-800w', {
    title: 'PistenBully 800 W – 3D Steep-Slope Simulation & Technical Explainer · HunterJoe Arcade',
    description: 'Interactive 3D simulation & technical visualization of the Kässbohrer PistenBully 800 W on steep alpine slopes: MAN D3876 540 hp, 450-bar hydrostatic X-ray, 4.7 t cable winch, 12-way snow blade, AlpinFlexTiller, segmented rubber finisher (corduroy & sintering), SNOWsat heatmap & 8-station guided tour.',
    exact: {
      // Topbar & Navigation
      '← 3D-Explainer': '← 3D Explainers',
      'Zurück zu den 3D-Technik-Explainer-Modellen': 'Back to 3D Technical Explainer models',
      'Änderungen dieser Version anzeigen': 'View changelog for this version',
      '🌙 Blaue Stunde': '🌙 Blue Hour',
      '☀️ Alpiner Tag': '☀️ Alpine Day',
      'Zwischen Nachtpräparierung (Blaue Stunde) und Alpinem Sonnentag umschalten': 'Toggle between Night Grooming (Blue Hour) and Alpine Sunny Day',
      'UI Hell-/Dunkel-Modus wechseln': 'Toggle UI light/dark mode',
      'Diesel- & Hydraulik-Audio aktivieren': 'Enable diesel & hydraulics audio',

      // Viewport, Dock & Toolbar
      'Interaktive 3D-Ansicht Kässbohrer PistenBully 800 W': 'Interactive 3D view of Kässbohrer PistenBully 800 W',
      '3D-Baugruppen-Hotspots': '3D component hotspots',
      '3D-Kraftvektor-Beschriftungen': '3D force vector labels',
      'Schnittansichten und Overlays': 'Cutaway views and overlays',
      'Außen': 'Exterior',
      'Hydraulik-X-Ray': 'Hydraulics X-Ray',
      'Fräsen-/Sinter-Schnitt': 'Tiller / Sinter Cutaway',
      '↗ Kräfte': '↗ Forces',
      'Klickbare 3D-Hotspots ein-/ausblenden': 'Show/hide clickable 3D hotspots',
      'Kamera zurücksetzen': 'Reset camera',
      '◨ Vollbild': '◨ Fullscreen',
      '◧ Pult': '◧ Panel',
      'Steuerungspult ein-/ausklappen': 'Expand/collapse control panel',
      'Farblegende der aktiven Ansicht': 'Color legend for active view',
      'Geführte Technik-Tour': 'Guided Engineering Tour',

      // Bottom Bar
      '🧭 Technik-Tour (8 Stationen)': '🧭 Engineering Tour (8 Stations)',
      '🎛️ Cockpit & Diagnostik': '🎛️ Cockpit & Diagnostics',
      'Ziehen: Drehen · Scroll/Pinch: Zoom · Leertaste: Pause · Klick: Baugruppe': 'Drag: Orbit · Scroll/Pinch: Zoom · Space: Pause · Click: Component',

      // Side Panel & Mobile Drawer
      'PistenBully 800 W Cockpit-Steuerung, Live-Diagnostik und Telemetrie': 'PistenBully 800 W cockpit controls, live diagnostics and telemetry',
      '🎛️ Cockpit 800 W & Diagnostik': '🎛️ 800 W Cockpit & Diagnostics',
      'Zurück zur 3D-Ansicht': 'Back to 3D view',
      '✕ Zurück zu 3D': '✕ Back to 3D',

      // Section 01: Steep Slope, Speed & Slow-Mo
      'Hangneigung (0–45° / 0–100 %)': 'Slope Gradient (0–45° / 0–100%)',
      'Fahrgeschwindigkeit': 'Driving Speed',
      'Simulations-Zeitlupe': 'Simulation Slow-Mo',
      '🔇 Sound Aus': '🔇 Sound Off',
      '🔊 Sound Ein': '🔊 Sound On',
      '0,05×': '0.05×',
      '0,25×': '0.25×',
      '0,85×': '0.85×',
      '1,5×': '1.5×',

      // Section 02: 4.7 t Steep-Slope Winch
      '4,7-t-Seilwinde (360°)': '4.7 t Cable Winch (360°)',
      'Automatik': 'Automatic',
      'Manuell': 'Manual',
      'Aus (Schlupf!)': 'Off (Slip!)',
      'Aus (0,0 t)': 'Off (0.0 t)',

      // Section 03: Implements (12-Way Blade & AlpinFlexTiller / Finisher)
      '12-Wege-Schild': '12-Way Blade',
      'AlpinFlexFräse & Finisher': 'AlpinFlexTiller & Finisher',
      'Planieren': 'Grading',
      'Schnee schieben': 'Push Snow',
      'Höhe': 'Lift',
      'Schwenken': 'Angle',
      'Klappohren': 'Side Wings',
      'Schnittwinkel': 'Pitch',
      '● Fräse Aktiv': '● Tiller Active',
      '○ Fräse Gehoben': '○ Tiller Raised',
      'Flügel: 6,3 m Breit': 'Wings: 6.3 m Wide',
      'Flügel: 4,3 m Geklappt': 'Wings: 4.3 m Folded',
      'Anpressdruck Fräse & Finisher': 'Tiller & Finisher Downpressure',

      // Section 04: Diagnostics Tabs
      'Hangphysik': 'Slope Physics',
      'Hydraulik 400 kW': 'Hydraulics 400 kW',
      'Bodendruck': 'Ground Pressure',
      'Live-Diagnostik Hangphysik, Hydraulik und Bodendruck': 'Live diagnostics for slope physics, hydraulics, and ground pressure',

      // Section 05: Live Telemetry Grid
      'Live-Telemetrie PistenBully 800 W': 'Live telemetry for PistenBully 800 W',
      'Hangneigung': 'Slope Gradient',
      'Tempo & Fläche': 'Speed & Coverage',
      'MAN D3876 Motor': 'MAN D3876 Engine',
      'Hydraulikdruck': 'Hydraulic Pressure',
      'Fahrantrieb / Fräse': 'Drive / Tiller',
      'Seilwinde (4,7 t)': 'Cable Winch (4.7 t)',
      'Kettenschlupf': 'Track Slip',
      'Sauberer Griff im Schnee': 'Solid Grip in Snow',
      '⚠ Haftung überschritten!': '⚠ Traction Limit Exceeded!',
      'AlpinFlexFräse': 'AlpinFlexTiller',
      'Aus': 'Off',
      'Skischuh ~250 g/cm²': 'Ski boot ~250 g/cm²',

      // Dynamic Contextual Legends (pb-main.js)
      'Hochdruck-Vorlauf (bis 450 bar)': 'High-Pressure Supply (up to 450 bar)',
      'Rücklauf (~25 bar)': 'Return Line (~25 bar)',
      'Fräsenkreis': 'Tiller Circuit',
      '4,7-t-Winde': '4.7 t Winch',
      'Eisbrocken (vor Fräse)': 'Ice Chunks (pre-tiller)',
      'Fräs-Reibungswärme': 'Milling Friction Heat',
      'Gummi-Finisher': 'Rubber Finisher',
      'Eisbrücken (Sintern)': 'Ice Bridges (Sintering)',
      '< 25 cm kritisch': '< 25 cm critical',
      '40 cm flach': '40 cm shallow',
      '> 100 cm Depot': '> 100 cm depot',
      'FG Gewicht': 'FG Gravity',
      'FH Hangabtrieb': 'FH Downhill Pull',
      'FN Normalkraft': 'FN Normal Force',
      'FW Seilwinde': 'FW Cable Winch',
      'FT Kettenschub': 'FT Track Thrust',

      // Tour Navigation Controls
      'Tour beenden': 'End Tour',
      '← Zurück': '← Back',
      'Weiter →': 'Next →',
      'Fertig ✓': 'Done ✓',

      // Legal Footer
      'Rechtliche Hinweise': 'Legal Notices',
      'Unabhängiges, nicht-kommerzielles Technikprojekt – genannte Markennamen gehören den jeweiligen Rechteinhabern.': 'Independent, non-commercial engineering project – mentioned trademarks belong to their respective owners.',

      // 8 Clickable 3D Component Hotspots & Inspector (pb-data.js)
      // Part 1: Cab & Cockpit
      'Kabine, Joystick & LED-Armada': 'Cab, Joystick & LED Array',
      'Ergonomische Panoramakabine · SNOWsat Cockpit': 'Ergonomic Panoramic Cab · SNOWsat Cockpit',
      'In der zentralen Panoramakabine steuert der Fahrer per Multi-Achs-Joystick das 12-Wege-Schild, die AlpinFlexFräse und die 4,7-t-Seilwinde. Hochleistungs-LED-Arbeitsscheinwerfer leuchten Vorfeld und Cord-Rillen bei Nachtpräparierung taghell aus.': 'Inside the panoramic cab, the operator controls the 12-way snow blade, AlpinFlexTiller, and 4.7 t cable winch via a multi-axis joystick. High-output LED work lights illuminate the slope ahead and corduroy finish like daylight during night grooming.',
      'Steuerung': 'Controls',
      'Einhand-Joystick + Fahrpedale': 'Single-hand joystick + drive pedals',
      'Beleuchtung': 'Lighting',
      '10× Dach-LED + 2× Rundumleuchte': '10× Roof LEDs + 2× Warning Beacons',

      // Part 2: MAN D3876 & Hydrostatic Drive
      'MAN D3876 & Hydrostatik (450 bar)': 'MAN D3876 & Hydrostatic Drive (450 bar)',
      'MAN D3876 & Hydrostatik': 'MAN D3876 & Hydrostatics',
      '540 PS (400 kW) · 2.500 Nm · Geschlossener Kreis': '540 hp (400 kW) · 2,500 Nm · Closed-Loop Circuit',
      'Der 15,2-Liter-6-Zylinder-Diesel liefert enorme 2.500 Nm schon bei niedriger Drehzahl. Statt eines Schaltgetriebes treibt er Axialkolben-Verstellpumpen an, die Hydrauliköl mit bis zu 450 bar stufenlos zu den beiden hinteren Hydromotoren drücken.': 'The 15.2-liter 6-cylinder diesel delivers a massive 2,500 Nm even at low RPM. Instead of a mechanical gearbox, it drives variable-displacement axial-piston pumps that supply hydraulic oil at up to 450 bar steplessly to both rear hydraulic drive motors.',
      'Motor': 'Engine',
      'MAN D3876 · 6-Zyl. · 15,2 l': 'MAN D3876 · 6-cyl. · 15.2 L',
      'Leistung / Moment': 'Power / Torque',
      '540 PS (400 kW) · 2.500 Nm': '540 hp (400 kW) · 2,500 Nm',
      'Arbeitsdruck': 'Operating Pressure',
      'bis 450 bar (Rücklauf ~25 bar)': 'up to 450 bar (return ~25 bar)',

      // Part 3: 4.7 t Steep-Slope Winch
      '4,7-t-Steilhang-Seilwinde (360°)': '4.7 t Steep-Slope Winch (360°)',
      '4,7-t-Steilhang-Seilwinde': '4.7 t Steep-Slope Winch',
      '47 kN Zugkraft · Automatische Hangregelung': '47 kN Pulling Force · Automatic Slope Control',
      'Der 360° frei schwenkbare Windenarm hält das gespannte Stahlseil bergauf zu einem Ankerpunkt. Die automatische Zugkraftregelung kompensiert die Hangabtriebskraft FH, sodass die Ketten auch bei 100 % Steigung kaum durchdrehen und die Piste nicht aufreißen.': 'The 360° continuously slewing winch boom guides the tensioned steel cable uphill to an anchor point. Automatic pull-force control counteracts downhill gravity force FH so the tracks barely slip even on 100% gradients and never tear up the piste.',
      'Max. Zugkraft': 'Max. Pulling Force',
      '47 kN (~4,7 Tonnen)': '47 kN (~4.7 tonnes)',
      'Schwenkbereich': 'Slew Range',
      '360° endlos frei drehbar': '360° continuous rotation',
      'Regelung': 'Control',
      'Neigungsabhängige Automatik': 'Slope-adaptive automatic',

      // Part 4: 12-Way Snow Blade
      '12-Wege-Räumschild (Schieber)': '12-Way Snow Blade',
      '12-Wege-Räumschild': '12-Way Snow Blade',
      '5,3 m Gesamtbreite · 8 Hydraulikzylinder': '5.3 m Total Width · 8 Hydraulic Cylinders',
      'Über den mehrgelenkigen Frontgeräteträger lässt sich das Räumschild heben, senken, neigen (Tilt), schwenken (Angle), im Schnittwinkel kippen (Pitch) und über hydraulische Klappohren seitlich anwinkeln – ideal zum Buckel-Abtragen und Schneeschieben bergauf.': 'Mounted on a multi-link front carrier, the snow blade can lift, lower, tilt, angle, pitch, and fold its hydraulic side wings inward or outward—ideal for shaving off icy moguls and pushing large volumes of snow uphill.',
      'Breite': 'Width',
      '~5,30 m inkl. Klappohren': '~5.30 m incl. side wings',
      'Freiheitsgrade': 'Degrees of Freedom',
      '12 Wege (Heben/Tilt/Angle/Pitch/Ohren)': '12-way (Lift/Tilt/Angle/Pitch/Wings)',
      'Schürfleiste': 'Cutting Edge',
      'Gehärteter, blank polierter Stahl': 'Hardened, mirror-polished steel',

      // Part 5: AlpinFlexTiller
      'AlpinFlexFräse (AFF)': 'AlpinFlexTiller (AFT)',
      'Hochdrehende Fräswelle · Eis-Mahlwerk': 'High-Speed Cutter Shaft · Ice Mill',
      'Die hydraulisch angetriebene, mit gehärteten Stahlzähnen bestückte Fräswelle dreht mit über 1.000 U/min. Sie zerschlägt grobe Eisbrocken und verfahrene Buckel, mischt Luft unter und wärmt die Kristalloberflächen durch Reibung kurzzeitig leicht an.': 'The hydraulically driven cutter shaft, armed with hardened steel teeth, spins at over 1,000 RPM. It pulverizes hard ice chunks and rutted moguls, aerates the snow, and briefly warms the crystal surfaces through friction.',
      'Antrieb': 'Drive',
      'Seitliche Axialkolben-Hydromotoren': 'Side axial-piston hydraulic motors',
      'Drehzahl': 'Shaft Speed',
      'ca. 920 – 1.280 U/min': 'approx. 920 – 1,280 RPM',
      'Anpressdruck': 'Downpressure',
      'Hydraulisch stufenlos regelbar': 'Stepless hydraulic control',

      // Part 6: Segmented Rubber Finisher
      'Segmentierter Gummi-Finisher (Glättbrett)': 'Segmented Rubber Finisher (Corduroy Mat)',
      'Segmentierter Gummi-Finisher': 'Segmented Rubber Finisher',
      '6,3 m Arbeitsbreite · Cord-Rillen & Sintern': '6.3 m Working Width · Corduroy Grooves & Sintering',
      'Das segmentierte, längsgerippte Gummi-Glättbrett liegt bündig auf der Piste auf, verdichtet den frisch gefrästen Schnee kontrolliert und formt gestochen scharfe Cord-Rillen. Die vergrößerte Oberfläche beschleunigt Auskühlung und Sintern (Bildung fester Eisbrücken).': 'The segmented, longitudinally ribbed rubber corduroy finisher rides flush on the piste, compacting freshly milled snow and molding razor-sharp corduroy grooves. The increased surface area accelerates cooling and sintering (forming strong ice bridges).',
      'Arbeitsbreite': 'Working Width',
      '~6,30 m (4,3 m geklappt)': '~6.30 m (4.3 m folded)',
      'Segmentierter, gerippter Spezialgummi': 'Segmented ribbed specialty rubber',
      'Effekt': 'Effect',
      'Sintern zur griffigen Morgenpiste': 'Sintering into a crisp morning piste',

      // Part 7: Combi/X-Track Undercarriage
      'Kombi-/X-Track-Aluketten & Laufwerk': 'Combi/X-Track Aluminum Tracks & Undercarriage',
      '4,2 m Spurbreite · Nur ~65 g/cm² Bodendruck': '4.2 m Track Width · Only ~65 g/cm² Ground Pressure',
      '14 Tonnen Gewicht verteilen sich auf 4,2 m breite Aluminium-Stege mit gehärteten Stahl-Spikes und 5 gefederten Vollgummi-Laufrollen pro Seite. Der Bodendruck liegt bei nur ~65 g/cm² – rund viermal geringer als bei einem Menschen in Skischuhen!': '14 tonnes of machine weight are spread across 4.2 m wide aluminum grousers with hardened steel ice spikes and 5 sprung solid-rubber road wheels per side. Ground pressure is just ~65 g/cm²—around four times lower than a person in ski boots!',
      'Fahrzeugbreite': 'Vehicle Width',
      '~4,20 m über X-Track-Ketten': '~4.20 m over X-Track tracks',
      '~60 – 70 g/cm² (Skischuh: ~250)': '~60 – 70 g/cm² (ski boot: ~250)',
      'Sternrad': 'Drive Sprocket',
      'Hinten, 13 Zähne + Planetengetriebe': 'Rear, 13 teeth + planetary gear',

      // Part 8: SNOWsat GNSS/LiDAR
      'SNOWsat GNSS/LiDAR Schneehöhenmessung': 'SNOWsat GNSS/LiDAR Snow-Depth Measurement',
      'Zentimetergenaue Pisten-Effizienz': 'Centimeter-Accurate Slope Efficiency',
      'SNOWsat vergleicht per RTK-GNSS und LiDAR das aktuelle Pistenprofil mit dem im Sommer vermessenen Geländemodell. Der Fahrer sieht live auf dem Display, wo Schnee fehlt (Rot) oder im Überschuss liegt (Blau) – das spart massiv Kunstschnee und Diesel.': 'Using RTK-GNSS and LiDAR, SNOWsat compares the live snow surface against a summer-surveyed digital terrain model. The operator sees in real time where snow is thin (red) or abundant (blue)—saving huge amounts of artificial snow and diesel.',
      'Genauigkeit': 'Accuracy',
      '±2 – 3 cm über RTK-GNSS': '±2 – 3 cm via RTK-GNSS',
      'Farbcode': 'Color Code',
      'Rot flach · Grün optimal · Blau tief': 'Red thin · Green optimal · Blue deep',
      'Einsparung': 'Savings',
      'Weniger Kunstschnee & Treibstoff': 'Less artificial snow & fuel',

      // 8-Station Guided Engineering Tour (pb-data.js)
      // Station 1
      'Station 1 / 8 · 14 Tonnen · ~65 g/cm²': 'Station 1 / 8 · 14 Tonnes · ~65 g/cm²',
      'Der PistenBully 800 W & das Bodendruck-Wunder': 'The PistenBully 800 W & the Ground-Pressure Paradox',
      'Obwohl der PistenBully 800 W rund 14 Tonnen wiegt, sinkt er im Tiefschnee weniger tief ein als ein Skifahrer zu Fuß. Der Trick sind die 4,2 Meter breiten X-Track-Aluketten: Sie verteilen die Masse so großflächig, dass der Bodendruck auf nur etwa 60–70 g/cm² fällt (Skischuh: ~250 g/cm², PKW-Reifen: ~2.500 g/cm²).': 'Even though the PistenBully 800 W weighs around 14 tonnes, it sinks less deeply into soft snow than a skier on foot. The secret is its 4.2-meter-wide X-Track aluminum tracks: they distribute the vehicle mass across such a large footprint that ground pressure drops to just ~60–70 g/cm² (ski boot: ~250 g/cm², passenger car tire: ~2,500 g/cm²).',

      // Station 2
      'Station 2 / 8 · MAN D3876 · 540 PS · 2.500 Nm': 'Station 2 / 8 · MAN D3876 · 540 hp · 2,500 Nm',
      'Hydrostatischer Antrieb: 450 bar statt Schaltgetriebe': 'Hydrostatic Drive: 450 bar Instead of a Gearbox',
      'Unter der aufgeschnittenen Haube arbeitet der 15,2-Liter-MAN-Reihensechszylinder (400 kW / 2.500 Nm). Er treibt Axialkolben-Verstellpumpen an, die Öl mit bis zu 450 bar (rot) zu den hinteren Hydromotoren & Planetengetrieben fördern (blauer Rücklauf ~25 bar). Das ermöglicht stufenloses Drehmoment, Gegenlauf-Lenkung und volle Arbeitsleistung unabhängig vom Tempo.': 'Beneath the cutaway hood runs the 15.2-liter MAN inline-6 diesel (400 kW / 2,500 Nm). It drives variable-displacement axial-piston pumps sending oil at up to 450 bar (red) to the rear hydraulic motors and planetary drives (blue return line ~25 bar). This delivers stepless torque, counter-rotating track steering, and full implement power independent of ground speed.',

      // Station 3
      'Station 3 / 8 · 38° / 78 % Steigung · 47 kN': 'Station 3 / 8 · 38° / 78% Grade · 47 kN',
      'Steilhang-Physik & 4,7-t-Seilwinde am Limit': 'Steep-Slope Physics & 4.7 t Cable Winch at the Limit',
      'Am 38°-Steilhang zieht die Hangabtriebskraft FH (rot) mit über 84 kN talwärts – deutlich über der Schneescher-Haftgrenze der Ketten! Die 360°-Seilwinde entlastet das Laufwerk mit bis zu 47 kN (4,7 t, goldener Pfeil). Schalte die Winde rechts testweise auf „Aus“ und beobachte sofort, wie der Kettenschlupf explodiert und den Schnee aufreißt.': 'On a 38° steep slope, downhill gravity force FH (red) pulls with over 84 kN—far exceeding the snow-shear traction limit of the tracks! The 360° cable winch relieves the undercarriage by up to 47 kN (4.7 t, gold arrow). Try switching the winch to “Off” on the right and watch track slip immediately spike and tear up the snow.',

      // Station 4
      'Station 4 / 8 · 5,3 m Breite · 8 Hydraulikzylinder': 'Station 4 / 8 · 5.3 m Width · 8 Hydraulic Cylinders',
      'Das 12-Wege-Räumschild (Schieber)': 'The 12-Way Snow Blade',
      'Vor dem Kettenlaufwerk bricht das 5,3 m breite 12-Wege-Räumschild vereiste Skibuckel auf und verschiebt Tonnen von Schnee bergauf. Acht exakt angelenkte Hydraulikzylinder steuern Höhe, Neigung (Tilt), Schwenkwinkel (Angle), Schnittwinkel (Pitch) und die seitlichen Klappohren – so lässt sich Schnee wahlweise breit planieren oder wie in einer Schaufel bergauf tragen.': 'Ahead of the tracks, the 5.3 m wide 12-way snow blade breaks up icy ski moguls and pushes tonnes of snow uphill. Eight precision-linked hydraulic cylinders control lift, tilt, angle, pitch, and the folding side wings—letting the operator either grade wide paths or cup and carry snow uphill like a scoop.',

      // Station 5
      'Station 5 / 8 · 1.150 U/min · Schneemikroskop': 'Station 5 / 8 · 1,150 RPM · Snow Microscope',
      'Die AlpinFlexFräse: Das Hochleistungs-Schneemahlwerk': 'The AlpinFlexTiller: High-Performance Snow Mill',
      'Im geöffneten Längsschnitt sieht man die schnell rotierende, verzahnte Fräswelle der AlpinFlexFräse. Mit über 1.100 U/min zerschlägt sie grobe Eisbrocken und Kettenabdrücke in ein gleichmäßiges, luftdurchmischtes Kristallbett. Die mechanische Reibung erwärmt die Schneekristalle kurzzeitig um Bruchteile eines Grads – die Startzündung fürs anschließende Verfestigen.': 'The longitudinal cutaway reveals the high-speed toothed cutter shaft of the AlpinFlexTiller. Spinning at over 1,100 RPM, it shatters hard ice chunks and track marks into a uniform, aerated bed of snow crystals. Mechanical friction briefly warms the crystals by fractions of a degree—the thermal trigger for subsequent bonding.',

      // Station 6
      'Station 6 / 8 · 6,3 m Corduroy · Eisbrücken': 'Station 6 / 8 · 6.3 m Corduroy · Ice Bridges',
      'Segmentierter Gummi-Finisher & das Sintern': 'Segmented Rubber Finisher & Snow Sintering',
      'Die berühmten Cord-Rillen des segmentierten schwarzen Gummi-Glättbretts sind reine Physik, keine Deko: Der elastische Finisher liegt bündig auf der Piste auf, verdichtet den gelockerten Schnee präzise und vergrößert durch die parallelen Rillen die Oberfläche. Dadurch entweicht die Fräswärme schneller in die kalte Nachtluft – die Kristalle bilden mikroskopische Eisbrücken (Sintern) und härten bis zum Morgen zur perfekten Weltcup-Piste aus!': 'The signature corduroy grooves molded by the segmented rubber finisher mat are pure physics, not decoration: the flexible finisher rides flush on the piste, compacts the aerated snow evenly, and maximizes surface area with parallel ribs. Milling heat dissipates faster into the cold night air—crystals fuse via microscopic ice bridges (sintering) and cure by morning into a crisp World Cup race surface!',

      // Station 7
      'Station 7 / 8 · 13-Zahn-Sternrad · Zeitlupe': 'Station 7 / 8 · 13-Tooth Sprocket · Slow-Mo',
      'Kettenlaufwerk & Sternrad-Kinematik': 'Track Undercarriage & Sprocket Kinematics',
      'In Zeitlupe zeigt sich die Präzision des X-Track-Laufwerks: Jeder der 60 gebürsteten Aluminium-Stege mit gehärteten Stahl-Spikes greift passgenau in die Zahnlücken des geschmiedeten hinteren Sternrads. Fünf gefederte Vollgummi-Laufrollen übertragen die Radlast gleichmäßig auf die vier Gummibänder – perfekt für griffigen Vortrieb auf steilem Eis.': 'Slow motion highlights the precision of the X-Track undercarriage: each of the 60 brushed aluminum grousers with hardened steel spikes meshes cleanly into the forged rear 13-tooth drive sprocket. Five sprung solid-rubber bogie road wheels distribute load evenly across the four rubber belts for positive traction on steep ice.',

      // Station 8
      'Station 8 / 8 · GNSS/LiDAR Heatmap · Nachhaltigkeit': 'Station 8 / 8 · GNSS/LiDAR Heatmap · Sustainability',
      'SNOWsat & Moderne Pisten-Effizienz': 'SNOWsat & Modern Slope Efficiency',
      'Mit aktivierter SNOWsat-Heatmap sieht der Fahrer vor dem 12-Wege-Schild auf den Zentimeter genau die verbleibende Schneehöhe: Blau signalisiert Überschuss, Grün ist optimal, Rot warnt vor flachen Stellen. So wird gezielt Schnee aus Depots verschoben statt unnötig teuer zu beschneien – das spart Energie, Wasser und bis zu 20 % Kraftstoff.': 'With the SNOWsat heatmap enabled, the operator sees the exact snow depth ahead of the 12-way blade down to the centimeter: blue marks surplus depots, green is optimal, and red warns of shallow spots. Snow is moved selectively from depots instead of costly over-snowmaking—saving energy, water, and up to 20% fuel.',

      // Diagnostics SVG labels (for completeness if SVG text translation is enabled)
      'Hangabtrieb FH': 'Downhill Pull FH',
      'Winde FW': 'Winch FW',
      'Ketten-Bedarf': 'Track Demand',
      'Haftgrenze': 'Traction Limit',
      'Gestrichelt = Schneescher-Grenze': 'Dashed = Snow-shear limit',
      'Fahrantrieb L/R': 'Track Drive L/R',
      '4,7-t-Seilwinde': '4.7 t Cable Winch',
      'Spezifischer Bodendruck (log. Skala · g/cm²)': 'Specific Ground Pressure (log scale · g/cm²)',
      'Mensch im Skischuh': 'Person in Ski Boots',
      'PKW-Reifen (1,8 t)': 'Car Tire (1.8 t)',
      '4,2 m X-Track': '4.2 m X-Track',
      '~3,8× höher!': '~3.8× higher!',
      '~38× höher!': '~38× higher!',
      '14.000 kg verteilt auf ~18,4 m² Kettenfläche = kaum Einsinken im Tiefschnee': '14,000 kg over ~18.4 m² track area = minimal sinkage in deep snow'
    },
    patterns: [
      [/^FH ([\d.,]+) kN Hangabtrieb$/, (_, v) => `FH ${enNum(v)} kN Downhill Pull`],
      [/^Fläche ([\d.,]+) ha\/h$/, (_, v) => `Coverage ${enNum(v)} ha/h`],
      [/^([\d.,]+) U\/min$/, (_, v) => `${enNum(v)} RPM`],
      [/^([\d.,]+) kW · ([\d.,]+) % Last$/, (_, kw, pct) => `${enNum(kw)} kW · ${enNum(pct)}% Load`],
      [/^([\d.,]+) t \(max\. 4,7 t\)$/, (_, v) => `${enNum(v)} t (max 4.7 t)`],
      [/^Sintern ([\d.,]+) % · ([\d.,]+) m$/, (_, q, w) => `Sintering ${enNum(q)}% · ${enNum(w)} m`],
      [/^Auto \((\d+),(\d+) t\)$/, 'Auto ($1.$2 t)'],
      [/^(\d+),(\d+) t \((\d+) kN\)$/, '$1.$2 t ($3 kN)'],
      [/^([+-]?\d+),(\d+) km\/h$/, '$1.$2 km/h'],
      [/^(\d+),(\d+) kN$/, '$1.$2 kN'],
      [/^(\d+),(\d+) %$/, '$1.$2%'],
      [/^(\d+)° \((\d+) %\)$/, '$1° ($2%)'],
      [/^(\d+)° \/ (\d+) %$/, '$1° / $2%'],
      [/^(-?\d+) %$/, '$1%'],
      // Diagnostics SVG dynamic patterns
      [/^Hang (\d+)° \((\d+) %\)$/, 'Slope $1° ($2%)'],
      [/^⚠ SCHLUPF ([\d.,]+) % \(Winde fehlt!\)$/, (_, s) => `⚠ SLIP ${enNum(s)}% (No winch!)`],
      [/^Haftung OK · Schlupf ([\d.,]+) %$/, (_, s) => `Traction OK · Slip ${enNum(s)}%`],
      [/^MAN D3876: ([\d.,]+) \/ 400 kW \(([\d.,]+) %\)$/, (_, kw, pct) => `MAN D3876: ${enNum(kw)} / 400 kW (${enNum(pct)}%)`],
      [/^Hochdruck-Vorlauf bis 450 bar · Rücklauf ~(\d+) bar · ([\d.,]+) Nm$/, (_, ret, nm) => `High-pressure supply to 450 bar · Return ~${ret} bar · ${enNum(nm)} Nm`]
    ]
  });
})();
