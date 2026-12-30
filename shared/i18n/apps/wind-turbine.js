// English dictionary for Wind Turbine 3D Explainer (games/wind-turbine/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  const BRAKE_STATUS_EN = {
    'Lösedruck an · Beläge offen': 'Release pressure on · Pads open',
    'Pitch bremst · Lösedruck an · Beläge offen': 'Pitch braking · Release pressure on · Pads open',
    'Beläge angelegt · Rotor läuft aus': 'Pads engaged · Rotor coasting down',
    'Parkbremse geschlossen · Lösedruck abgebaut': 'Parking brake locked · Release pressure vented',
    'Federn legen die Beläge an': 'Springs engaging brake pads',
    'Lösedruck baut sich auf': 'Release pressure building up'
  };

  function formatRpmNumber(raw) {
    // Handle German thousands dot (e.g. "1.233") vs decimal dot (e.g. "13.4") vs German decimal comma ("2,5")
    if (/^\d+\.\d{3}$/.test(raw)) return raw.replace('.', ',');
    return raw.replace(',', '.');
  }

  window.ArcadeI18n.registerDict('wind-turbine', {
    title: 'Wind Turbine 3D – Interactive Explainer · HunterJoe Arcade',
    description:
      'Interactive 3D explainer of a 3.6 MW wind turbine: cutaway view, X-ray mode, 13 labeled assemblies, wind speed control, live power curve & 9-step guided tour.',
    exact: {
      // Topbar & Navigation
      'Zurück zu den 3D-Technik-Explainer-Modellen': 'Back to 3D Technical Explainers',
      '🌬️ Windkraftanlage 3D': '🌬️ Wind Turbine 3D',
      'Änderungen dieser Version anzeigen': 'View changelog for this version',

      // Viewport, Mode Dock & Graphics Settings
      'Interaktive 3D-Ansicht Windkraftanlage': 'Interactive 3D wind turbine view',
      'Bauteil-Beschriftungen': 'Component labels',
      '3D-Ansicht und Einstellungen': '3D view and settings',
      'Außenansicht': 'Exterior',
      'Explosionsansicht': 'Exploded View',
      'Alle 13 Bauteile beschriften': 'Label all 13 assemblies',
      'Wind- & Stromfluss anzeigen': 'Toggle wind & power flow',
      '💨 Fluss': '💨 Flow',
      'Kamera zurücksetzen': 'Reset camera',
      'Einstellungen': 'Settings',
      'Kontaktschatten · automatisch': 'Contact shadows · automatic',
      'Kontaktschatten · manuell': 'Contact shadows · manual',
      'Kontaktschatten · per URL vorgegeben': 'Contact shadows · set via URL',
      'Kontaktschatten auf diesem Gerät nicht verfügbar': 'Contact shadows unavailable on this device',
      'Aus': 'Off',
      'Niedrig': 'Low',
      'Mittel': 'Medium',
      'Stark': 'High',
      'Gras': 'Grass',
      'Schatten': 'Shadows',
      'Partikeldichte': 'Particle density',

      // Accident / Overrev Banner & Quips
      '🔧 Anlage reparieren': '🔧 Repair turbine',
      'Regelung aus': 'Control off',
      'Parkbremse außer Funktion': 'Parking brake offline',
      'Anlage außer Betrieb': 'Turbine out of service',
      'Bremse und Pitch offline': 'Brake and pitch offline',
      'Die Blattverstellung reagiert nicht. Der Rotor dreht hoch.':
        'Pitch control is unresponsive. The rotor is overspeeding.',
      'Blatt 2 hat sich für eine Karriere als Bumerang entschieden.':
        'Blade 2 has decided to pursue a career as a boomerang.',
      'Die Gondel meldet sich heute aus dem Erdgeschoss.':
        'The nacelle is reporting from the ground floor today.',
      'Das Getriebe bittet um einen windstillen Arbeitsplatz.':
        'The gearbox has requested a calmer workplace.',

      // Bottom Bar & Mobile Drawer
      'Schritt-für-Schritt-Tour': 'Step-by-step tour',
      '🧭 Tour in 9 Schritten': '🧭 9-Step Tour',
      '⚙️ Wind, Kurve & Details': '⚙️ Wind, Curve & Details',
      '✕ Steuerung ausblenden': '✕ Hide Controls',
      'Ziehen: Drehen · Scroll/Pinch: Zoom · Klick: Bauteil prüfen':
        'Drag: Orbit · Scroll/Pinch: Zoom · Click: Inspect component',
      'Windsteuerung, Leistungskurve & Bauteil-Inspektor':
        'Wind controls, power curve & component inspector',
      'Zurück zur 3D-Ansicht': 'Back to 3D view',
      '✕ Zurück zu 3D': '✕ Back to 3D',

      // Wind Speed, Direction, Yaw & Brake Controls
      '04 · Windgeschwindigkeit': '04 · Wind Speed',
      'Flaute': 'Calm',
      'Brise': 'Breeze',
      'Nennwind': 'Rated Wind',
      'Sturm': 'Storm',
      'Lange cyanfarbene Striche zeigen schnelle Luft, kurze violettblaue den langsameren Nachlauf. Die helle Spitze zeigt die Richtung. Geschwindigkeitsunterschiede überzeichnet.':
        'Long cyan streaks indicate fast freestream air; short violet-blue ones show the slower wake. The bright tip marks flow direction. Speed differences are exaggerated.',
      'Windrichtung': 'Wind Direction',
      'Windrichtung wählen': 'Select wind direction',
      'Die Windfahne reagiert sofort. Die Gondel folgt ab 8° Abweichung nach zwei Sekunden, hier beschleunigt auf 7° pro Sekunde.':
        'The wind vane responds immediately. Beyond 8° yaw misalignment, the nacelle follows after a two-second delay—accelerated here to 7° per second.',
      'Parkbremse': 'Parking brake',
      'Lösedruck an · Beläge offen': 'Release pressure on · Pads open',
      'Pitch bremst · Lösedruck an · Beläge offen': 'Pitch braking · Release pressure on · Pads open',
      'Beläge angelegt · Rotor läuft aus': 'Pads engaged · Rotor coasting down',
      'Parkbremse geschlossen · Lösedruck abgebaut': 'Parking brake locked · Release pressure vented',
      'Federn legen die Beläge an': 'Springs engaging brake pads',
      'Lösedruck baut sich auf': 'Release pressure building up',

      // Turbine Operating Status Badges
      'Stillstand (Flaute)': 'Standstill (Calm)',
      'Flaute (< 3 m/s)': 'Calm (< 3 m/s)',
      'Teillast (Optimal-Cp)': 'Part Load (Optimal Cp)',
      'Nennbetrieb (Pitch aktiv)': 'Rated Operation (Pitch Active)',
      'Sturmabschaltung (> 25 m/s)': 'Storm Cut-Out (> 25 m/s)',

      // Live Telemetry & Power Curve
      'Live-Telemetrie': 'Live Telemetry',
      'Elektr. Leistung': 'Electrical Power',
      'Rotor-Drehzahl': 'Rotor Speed',
      'Blattwinkel (Pitch)': 'Blade Pitch Angle',
      'Generator-Drehzahl': 'Generator Speed',
      'Wirkungsgrad Cp': 'Power Coefficient Cp',
      'Versorgte Haushalte': 'Homes Powered',
      '05 · Leistungskurve P(v)': '05 · Power Curve P(v)',
      '3,6 MW Klasse': '3.6 MW Class',
      'Leistungskurve in Megawatt über Windgeschwindigkeit in Meter pro Sekunde':
        'Power curve in megawatts versus wind speed in meters per second',
      'Tipp: Direkt im Diagramm klicken oder ziehen, um den Wind zu regeln.':
        'Tip: Click or drag directly on the chart to adjust wind speed.',

      // Legal Footer
      'Unabhängiges, nicht-kommerzielles Technikprojekt – genannte Markennamen gehören den jeweiligen Rechteinhabern.':
        'Independent, non-commercial engineering project – mentioned brand names belong to their respective owners.',

      // Inspector UI
      'Klicke ein Bauteil im 3D-Modell oder aktiviere':
        'Click any component on the 3D model or enable',
      ', um alle 13 Baugruppen im Detail zu untersuchen.':
        ' to inspect all 13 assemblies in detail.',
      'Auswahl aufheben': 'Clear selection',

      // Component Categories
      'Aerodynamik': 'Aerodynamics',
      'Triebstrang': 'Drivetrain',
      'Sicherheit': 'Safety',
      'Elektrotechnik': 'Electrical Engineering',
      'Struktur': 'Structure',
      'Steuerung': 'Control System',
      'Wartung': 'Maintenance',

      // Component Names, Short Labels, Energy Stages, Specs & Descriptions (13 Assemblies)
      // 01 Blades
      'Rotorblätter (3×)': 'Rotor Blades (3×)',
      'Rotorblätter': 'Rotor Blades',
      '⚡ Windenergie → Rotationsenergie': '⚡ Wind Energy → Rotational Energy',
      'Länge 61,5 m · GFK/CFK-Verbund · Verwindung':
        'Length 61.5 m · GFRP/CFRP Composite · Aerodynamic Twist',
      'Wie Flugzeugtragflächen erzeugen die aerodynamisch profilierten Rotorblätter Auftrieb. Ein Teil dieser Kraft treibt den Rotor an. Die Luft gibt Energie ab und fließt hinter den Blättern langsamer weiter. Bei Starkwind dreht die Pitch-Regelung die Blätter aus dem Wind.':
        'Like aircraft wings, the aerodynamically profiled rotor blades generate lift. A component of this force drives the rotor while extracting energy from the air, which slows down in the wake. In high winds, the pitch control feathers the blades out of the wind.',

      // 02 Hub & Pitch
      'Rotornabe & Pitch-Antrieb': 'Rotor Hub & Pitch Drive',
      'Nabe & Pitch': 'Hub & Pitch',
      '⚡ Blattverstellung & Drehmoment-Übertragung': '⚡ Blade Pitching & Torque Transfer',
      'Sphäroguss · 3× elektrischer Pitch-Motor': 'Ductile Cast Iron · 3× Electric Pitch Drives',
      'Die Rotornabe verbindet alle drei Blätter mit der Hauptwelle. Im Inneren sitzen drei unabhängige Pitch-Motoren, die jedes Blatt stufenlos zwischen 0° (Volllast) und 86° (Sturm-Fahnenstellung) verdrehen.':
        'The rotor hub connects all three blades to the main shaft. Inside sit three independent electric pitch motors that continuously rotate each blade between 0° (full load) and 86° (feathered storm position).',

      // 03 Main Shaft
      'Hauptwelle & Hauptlager': 'Main Shaft & Main Bearing',
      'Hauptwelle': 'Main Shaft',
      '⚡ Hohes Drehmoment · 6–15 U/min': '⚡ High Torque · 6–15 rpm',
      'Geschmiedeter Vergütungsstahl · Pendelrollenlager':
        'Forged Alloy Steel · Spherical Roller Bearing',
      'Die massive Langsamläufer-Welle überträgt das gewaltige Drehmoment des Rotors (über 2 MNm) auf das Getriebe und leitet Windlasten über das Hauptlager sicher in den Maschinenträger ab.':
        'The massive low-speed shaft transmits the rotor’s immense torque (over 2 MNm) to the gearbox and safely channels aerodynamic wind loads through the main bearing into the bedplate.',

      // 04 Gearbox
      'Planetenstufe & zwei Stirnradstufen': 'Planetary Stage & Two Helical Gear Stages',
      'Getriebe 1:92': 'Gearbox 1:92',
      '⚡ Drehzahl-Übersetzung 15 → 1.360 U/min': '⚡ Speed Step-Up 15 → 1,360 rpm',
      'Übersetzung 1 : 92 · Zwangsumlaufschmierung':
        'Gear Ratio 1 : 92 · Forced-Circulation Lubrication',
      'Die Rotorwelle treibt den Planetenträger an. Vier Planeten wälzen sich im festen Hohlrad ab und treiben das Sonnenrad. Zwei schrägverzahnte Stirnradpaare erhöhen die Drehzahl weiter.':
        'The main shaft drives the planet carrier. Four planet gears mesh inside the stationary ring gear to drive the sun gear, followed by two helical parallel-shaft stages that step the speed up further.',

      // 05 Brake
      'Hydraulische Scheibenbremse': 'Hydraulic Disc Brake',
      'Scheibenbremse': 'Disc Brake',
      '⚡ Stillsetzen & Parken': '⚡ Stopping & Parking',
      'Bremsscheibe auf schneller Welle · Fail-Safe': 'Brake Disc on High-Speed Shaft · Fail-Safe',
      'Zum Anhalten drehen die Blätter in Fahnenstellung. Erst bei niedriger Rotordrehzahl lässt die Steuerung den hydraulischen Lösedruck ab. Federn drücken dann die Beläge an die innenbelüftete Scheibe. Auf der schnellen Welle genügt ein kleineres Haltemoment.':
        'To stop the turbine, the blades first pitch into the feathered position. Only at low rotor speed does the controller vent hydraulic release pressure so springs press the pads onto the ventilated disc. On the high-speed shaft, a much smaller holding torque is sufficient.',

      // 06 High-Speed Shaft
      'Schnelle Generatorwelle': 'High-Speed Generator Shaft',
      'Schnelle Welle': 'High-Speed Shaft',
      '⚡ Hochdrehzahl-Kopplung': '⚡ High-Speed Coupling',
      'Bis rund 1.360 U/min · Elastische Bolzenkupplung':
        'Up to ~1,360 rpm · Flexible Pin Coupling',
      'Die schnelle Welle verbindet Getriebe, Bremse und Generator über zwei Flansche mit Bolzen und elastischen Buchsen. Die Kupplung dämpft Drehschwingungen und gleicht kleinen Wellenversatz aus.':
        'The high-speed shaft links gearbox, brake, and generator via two flanges fitted with pins and elastomeric bushings. The flexible coupling damps torsional vibration and compensates for minor shaft misalignment.',

      // 07 Generator
      'Generator (Stator & Rotor)': 'Generator (Stator & Rotor)',
      'Generator': 'Generator',
      '⚡ Mechanische → Elektrische Energie': '⚡ Mechanical → Electrical Energy',
      '3,6 MW · Kupfer-Statorwicklungen · Luftkühlung':
        '3.6 MW · Copper Stator Windings · Air Cooling',
      'Das Herzstück der Stromerzeugung: Im Generator rotiert ein Magnetfeld innerhalb von Kupferwicklungen (Stator) und induziert nach dem Faradayschen Gesetz dreiphasigen Wechselstrom.':
        'The heart of power generation: inside the generator, a rotating magnetic field sweeps past copper stator windings, inducing three-phase alternating current by Faraday’s law of induction.',

      // 08 Nacelle
      'Gondelgehäuse (Maschinenhaus)': 'Nacelle Housing (Machine House)',
      'Gondelgehäuse': 'Nacelle Housing',
      '⚡ Wetterschutz & Schalldämmung': '⚡ Weather Protection & Acoustic Enclosure',
      'GFK-Verkleidung · Wärmetauscher · Warnfeuer':
        'GFRP Fairing · Heat Exchanger · Aviation Beacon',
      'Die gerundete Gondel umschließt auch den Zahnkranz am Turmkopf. Sie schützt Getriebe, Generator und Steuerungselektronik vor Regen, Eis und UV-Strahlung. Auf dem Heck sitzt das Kühlsystem sowie das rote Hindernisfeuer für den Flugverkehr.':
        'The rounded nacelle also encloses the tower-top yaw ring gear, shielding the gearbox, generator, and control cabinets from rain, ice, and UV exposure. At the rear sit the cooling system and the red aviation obstruction light.',

      // 09 Anemometer
      'Anemometer & Windfahne': 'Anemometer & Wind Vane',
      'Windsensorik': 'Wind Sensors',
      '⚡ Echtzeit-Windmessung (m/s & Richtung)': '⚡ Real-Time Wind Measurement (m/s & Direction)',
      'Schalenstern-Anemometer + Richtungssensor': 'Cup Anemometer + Wind Direction Sensor',
      'Auf dem hinteren Messmast dreht der Wind drei halbkugelige Schalen. Daneben richtet sich die Spitze der Windfahne gegen den Wind aus. Die Steuerung nutzt diese Daten für Pitch-Regelung, Windnachführung und automatische Sturmabschaltung.':
        'On the rear met mast, the wind spins three hemispherical cups while the adjacent wind vane aligns into the incoming breeze. The controller uses these readings for pitch regulation, active yaw tracking, and automatic storm cut-out.',

      // 10 Yaw Drive
      'Azimutantrieb (Windnachführung)': 'Active Yaw Drive (Wind Tracking)',
      'Azimutantrieb': 'Yaw Drive',
      '⚡ 360°-Ausrichtung in den Wind': '⚡ 360° Alignment into the Wind',
      'Verzahnter Großwälzlager-Kranz · 4× E-Motoren': 'Geared Slewing Bearing Ring · 4× Electric Motors',
      'Dreht der Wind, führen vier Getriebemotoren die Gondel nach. Ihre Ritzel greifen von außen in den festen Zahnkranz am Turmkopf. Die Nachführung beginnt nach einer kurzen Verzögerung. Solange der Wind schräg einfällt, sinkt die Leistung.':
        'When the wind shifts, four geared electric motors rotate the nacelle. Their pinions engage the stationary ring gear on the tower top from the outside. Tracking begins after a short delay; while yaw misalignment persists, power output drops.',

      // 11 Tower
      'Stahlrohrturm & Leistungskabel': 'Tubular Steel Tower & Power Cables',
      'Turm & Leitungen': 'Tower & Cables',
      '⚡ Höhengewinn & Stromableitung': '⚡ Hub Elevation & Power Transmission',
      'Konischer Stahlrohrturm · 114 m Nabenhöhe': 'Tapered Tubular Steel Tower · 114 m Hub Height',
      'In größerer Höhe weht der Wind stärker und gleichmäßiger. Im hohlen Turminneren verlaufen isolierte 3-Phasen-Leistungskabel, die den erzeugten Strom hinunter zum Umrichter führen.':
        'Higher above ground, winds blow stronger and more steadily. Inside the hollow tower, insulated three-phase power cables carry the generated electricity down to the power converter.',

      // 12 Transformer
      'Umrichter & Transformator': 'Power Converter & Transformer',
      'Trafo & Netz': 'Transformer & Grid',
      '⚡ 50-Hz-Synchronisation & Mittelspannung': '⚡ 50 Hz Grid Synchronization & Medium Voltage',
      'Frequenzumrichter + 20-kV-Transformator': 'Frequency Converter + 20 kV Step-Up Transformer',
      'Der Vollumrichter wandelt den frequenzvariablen Generatorstrom in sauberen 50-Hz-Wechselstrom um. Der Transformator hebt die Spannung auf 20 kV an, um ihn verlustarm ins Stromnetz einzuspeisen.':
        'The full-scale power converter transforms variable-frequency generator output into clean 50 Hz AC power. The step-up transformer raises the voltage to 20 kV for low-loss grid feed-in.',

      // 13 Service Access
      'Aufstieg im Turm': 'Tower Service Access',
      'Leiter & Service-Lift': 'Ladder & Service Lift',
      '⚡ Zugang zum Maschinenhaus': '⚡ Access to the Nacelle',
      'Befahranlage · Steigschutzschiene · Ruhepodeste':
        'Service Lift · Fall-Arrest Rail · Rest Platforms',
      'Hinter der Turmtür liegt das Eingangspodest. Der Lift endet an der obersten Turmplattform. Eine kurze Leiter führt von dort durch die Luke ins Maschinenhaus.':
        'Behind the tower door sits the entry platform. The service lift travels up to the top tower deck, from which a short ladder leads through the floor hatch into the nacelle.',

      // 9-Step Guided Tour
      'Tour beenden': 'End tour',
      '← Zurück': '← Back',
      'Weiter →': 'Next →',
      'Fertig ✓': 'Done ✓',

      // Tour Step 1
      'Wind trifft auf die Rotorblätter': 'Wind Meets the Rotor Blades',
      'Aerodynamik · Auftrieb': 'Aerodynamics · Lift',
      'Vor dem Rotor rücken die Windstriche zusammen. Dahinter weitet sich der langsamere Luftstrom und dreht sich leicht entgegen dem Rotor. Die drei hellen Spiralen am Rand entstehen an den Blattspitzen.':
        'Upstream of the rotor, streamlines converge slightly. Downstream, the slower wake expands and rotates gently opposite to the rotor. The three bright helical ribbons at the outer edge are blade-tip vortices.',

      // Tour Step 2 (Froude-Rankine)
      'Froude-Rankine & Betz-Grenze': 'Froude-Rankine & Betz Limit',
      'Strahltheorie': 'Momentum Theory',
      'Am idealen Rotor gilt das Mittel aus Anströmung und fernem Nachlauf: v':
        'At the ideal actuator disk, rotor wind speed equals the mean of freestream and far wake: v',

      // Tour Step 3
      'Nabe & aktive Pitch-Regelung': 'Hub & Active Pitch Control',
      'Leistungsregelung · 0°–86°': 'Power Control · 0°–86°',
      'Ab 12 m/s erreicht die Anlage ihre Nennleistung von 3,6 MW. Damit Rotor und Generator nicht überlasten, drehen elektrische Pitch-Motoren in der Nabe die Blätter schrittweise aus dem Wind. Beobachte, wie sich der Anstellwinkel der Blätter verstellt!':
        'At 12 m/s, the turbine reaches its rated output of 3.6 MW. To prevent overloading the rotor and generator, electric pitch motors inside the hub progressively feather the blades out of the wind. Watch the blade pitch angle adjust!',

      // Tour Step 4
      'Hauptwelle & 3-Stufen-Getriebe': 'Main Shaft & 3-Stage Gearbox',
      'Mechanik · Übersetzung 1 : 92': 'Mechanics · Ratio 1 : 92',
      'Folge der Hauptwelle zum goldenen Planetenträger. Seine vier Planeten umlaufen das Sonnenrad und treiben es an. Dahinter kämmen zwei Stirnradpaare. Zusammen machen sie aus einer Rotorumdrehung 92 Umdrehungen der Generatorwelle.':
        'Follow the main shaft to the gold planet carrier. Its four planet gears orbit and drive the central sun gear, followed by two helical gear pairs. Together they convert one rotor revolution into 92 generator-shaft revolutions.',

      // Tour Step 5
      'Wie der Rotor zum Stillstand kommt': 'How the Rotor Comes to a Stop',
      'Sicherheit · Parkbremse': 'Safety · Parking Brake',
      'Beim Sturmstopp drehen die Blätter in Fahnenstellung und bremsen den Rotor. So nimmt die Scheibe nur wenig Bremswärme auf. Erst bei 2,5 U/min sinkt der Lösedruck und Federn legen die Beläge an. Auf der schnellen Welle genügt ein kleines Haltemoment. Die Bolzenkupplung verbindet sie mit dem Generator.':
        'During a storm shutdown, the blades feather into the wind to decelerate the rotor aerodynamically, keeping brake-disc heat minimal. Only below 2.5 rpm does hydraulic release pressure drop so springs clamp the pads. On the high-speed shaft, a modest holding torque suffices; the flexible pin coupling links it to the generator.',

      // Tour Step 6
      'Elektromagnetische Induktion im Generator': 'Electromagnetic Induction in the Generator',
      'Elektrotechnik · 3,6 MW': 'Electrical Engineering · 3.6 MW',
      'Im Röntgenblick siehst du das Herz der Stromerzeugung: Die schnelle Welle treibt den Generator-Rotor im Inneren der kupfernen Statorwicklungen an. Das rotierende Magnetfeld induziert Spannung. An den drei Verschraubungen des Klemmenkastens beginnen die Leistungskabel. Ihr blauer Schimmer wandert mit wachsender Leistung schneller.':
        'In X-ray view, you see the core of power generation: the high-speed shaft spins the generator rotor inside copper stator windings, inducing voltage via the rotating magnetic field. Three power cables exit the terminal box glands, their blue pulse moving faster as output rises.',

      // Tour Step 7
      'Wie die Gondel dem Wind folgt': 'How the Nacelle Tracks the Wind',
      'Steuerung · Windnachführung': 'Control · Active Yaw',
      'Der Schalenstern misst die Windgeschwindigkeit, die Fahne zeigt die Richtung. Der Wind dreht. Nach kurzer Wartezeit lösen die Azimutbremsen. Vier Ritzel laufen am festen Zahnkranz entlang und drehen die Gondel in den Wind. Die Nachführung ist hier beschleunigt.':
        'The cup anemometer measures wind speed while the vane senses direction. When the wind shifts, the yaw brakes release after a short delay. Four pinions walk around the stationary ring gear to align the nacelle into the wind (accelerated here for clarity).',

      // Tour Step 8
      'Aufstieg für Techniker': 'Technician Tower Access',
      'Wartung · Zugang zum Maschinenhaus': 'Maintenance · Nacelle Access',
      'Der Service-Lift bringt Personen und Werkzeug bis zur obersten Turmplattform. Die letzten Meter führen über die kurze Leiter mit Steigschutz durch eine Luke ins Maschinenhaus. Vom Eingang aus gibt es auch eine durchgehende Leiter für den Auffanggurt und Ruhepodeste an den Flanschen.':
        'The service lift carries technicians and tools up to the top tower platform. The final few meters go up a short ladder with a fall-arrest rail through a hatch into the nacelle. A full-height harness ladder with rest platforms at the tower flanges also runs from the entrance.',

      // Tour Step 9
      'Vom Turm ins Stromnetz': 'From the Tower to the Power Grid',
      'Leistungskabel · Transformator': 'Power Cables · Transformer',
      'Drei isolierte Kabel führen vom Klemmenkasten des Generators durch die Kabelschleife zum Umrichter am Turmfuß. Der blaue Schimmer läuft bei höherer Leistung schneller. Der Transformator hebt die Spannung für die Einspeisung ins Netz auf 20 kV.':
        'Three insulated cables run from the generator terminal box down through the yaw drip loop to the converter at the tower base, pulsing faster at higher output. The transformer steps the voltage up to 20 kV for grid connection.',

      // Froude-Rankine Actuator-Disk Panel (wt-froude-panel.js)
      'Anströmung in Metern pro Sekunde': 'Freestream wind speed in meters per second',
      'Aktuelle Modellwerte': 'Live model values',
      'Modellvergleich, Herleitung und Auslegung': 'Model comparison, derivation & sizing',
      'Modellvergleich und Herleitung': 'Model comparison and derivation',
      'Die Ringe stehen quer zum Wind. Bei Schräganströmung sinkt die modellierte Induktion mit cos(Δ), die elektrische Leistung mit cos³(Δ). Die Betz-Referenz gilt für einen ausgerichteten Rotor.':
        'The rings face perpendicular to the wind. Under yaw misalignment, modeled axial induction scales with cos(Δ) and electrical power with cos³(Δ). The Betz reference applies to an aligned rotor.',
      'Massenstrom durch die Rotorscheibe': 'Mass flow through the rotor disk',
      'Schub aus dem Impulsverlust': 'Axial thrust from momentum loss',
      'Leistung aus Arbeit und Energieverlust': 'Power from work and kinetic energy loss',
      'Mit x = v₃/v₁ gilt c': 'With x = v₃/v₁, we get c',
      '= ½ · (1 + x) · (1 − x²). Das Maximum liegt bei x = ⅓.':
        '= ½ · (1 + x) · (1 − x²), reaching its maximum at x = ⅓.',
      'Am Optimum gilt v': 'At the optimum, v',
      '= ⅔ v₁, v₃ = ⅓ v₁ und c': '= ⅔ v₁, v₃ = ⅓ v₁, and c',
      '= 16/27 ≈ 59,3 %.': '= 16/27 ≈ 59.3%.',
      'Für eine gewünschte Leistung P bei gegebenem Wind ergibt sich die ideale Mindestfläche A = 2P/(ρ · v₁³ · c':
        'For a target power P at a given wind speed, the ideal minimum swept area is A = 2P/(ρ · v₁³ · c',
      '). Reale Verluste erhöhen den Flächenbedarf.':
        '). Real-world losses increase the required swept area.',
      'Anströmung v₁': 'Freestream v₁',
      'Nachlauf v₃': 'Wake v₃',
      'Windleistung': 'Wind Power',
      'Betz-Grenze': 'Betz Limit',
      'Elektrisch': 'Electrical',
      'Anteil an Betz': 'Share of Betz',
      '– (Windstille)': '– (Calm)',
      'Geschwindigkeit': 'Velocity',
      'Modell': 'Model',
      'Betz-Optimum': 'Betz Optimum',
      'Induktion a = 1 − v': 'Axial induction a = 1 − v',
      'im Modell, ⅓ am Optimum.': 'in the model, ⅓ at the optimum.',
      'Bei Windstille ruht die Strömung. Das Modell setzt a = 0.':
        'At zero wind, the flow is at rest and the model sets a = 0.',
      'Im Modell gilt v': 'In the model, v',
      '= (1 − a)v₁ und v₃ = (1 − 2a)v₁. Die äußeren Ringe markieren die Fernwerte schematisch.':
        '= (1 − a)v₁ and v₃ = (1 − 2a)v₁. The outer rings mark the far-field values schematically.',
      'Unterhalb des Einschaltwinds speist die Anlage keinen Strom ein.':
        'Below cut-in wind speed, the turbine feeds no power to the grid.',
      'Die elektrische Leistung folgt der Leistungskurve der Anlage.':
        'Electrical output follows the turbine power curve.',
      'Pitch begrenzt die Leistung auf 3,6 MW. Bei weiter steigendem Wind sinkt deshalb der elektrische Leistungsbeiwert.':
        'Pitch control caps output at 3.6 MW, so the electrical power coefficient drops as wind speed increases further.',
      'Bei Sturmabschaltung stehen die Blätter in Fahnenstellung. Die elektrische Leistung ist null.':
        'During storm cut-out, the blades are feathered and electrical output is zero.'
    },
    patterns: [
      // Tour step buttons & aria-labels
      [/^Schritt (\d+)$/, 'Step $1'],
      [/^Schritt (\d+) \/ (\d+)$/, 'Step $1 / $2'],

      // Yaw status line
      [/^Azimut-Nachführung aktiv · Gierabweichung (-?\d+°)$/, 'Active yaw tracking · Yaw error $1'],
      [/^Azimutbremse geschlossen · Gierabweichung (-?\d+°)$/, 'Yaw brake locked · Yaw error $1'],

      // Brake tour live status + RPM
      [
        /^(Lösedruck an · Beläge offen|Pitch bremst · Lösedruck an · Beläge offen|Beläge angelegt · Rotor läuft aus|Parkbremse geschlossen · Lösedruck abgebaut|Federn legen die Beläge an|Lösedruck baut sich auf) · ([\d.,]+) U\/min$/,
        (_, status, rpm) => `${BRAKE_STATUS_EN[status] || status} · ${formatRpmNumber(rpm)} rpm`
      ],

      // Accident / Overrev titles
      [/^Anlagenschaden bei (\d+) U\/min!$/, 'Turbine failure at $1 rpm!'],
      [/^⚠️ BREMSE OFFLINE · (\d+) U\/min!$/, '⚠️ BRAKE OFFLINE · $1 rpm!'],

      // Dynamic hub height spec fallback
      [/^Konischer Stahlrohrturm · (\d+) m Nabenhöhe$/, 'Tapered Tubular Steel Tower · $1 m Hub Height'],

      // Telemetry RPM & Homes formatting
      [/^([\d.,]+) U\/min$/, (_, num) => `${formatRpmNumber(num)} rpm`],
      [/^~(\d+)\.(\d{3})$/, '~$1,$2']
    ]
  });
})();
