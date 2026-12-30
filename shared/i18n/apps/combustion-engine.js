// English dictionary for Combustion Engine 3D Explainer (games/combustion-engine/)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  const LAYOUT_SHORT_EN = {
    R4: 'I4',
    R6: 'I6',
    'Boxer-4': 'Flat-4',
    'Boxer-6': 'Flat-6',
    V6: 'V6',
    V8: 'V8',
    W16: 'W16',
    V16: 'V16'
  };

  const LAYOUT_FULL_EN = {
    Reihenvierzylinder: 'inline-4',
    Reihensechszylinder: 'inline-6',
    'Vierzylinder-Boxermotor': 'flat-4 boxer',
    'Sechszylinder-Boxermotor': 'flat-6 boxer',
    '60°-V6-Motor': '60° V6',
    '90°-Crossplane-V8': '90° crossplane V8'
  };

  const CONCEPT_SHORT_EN = {
    'Otto-Sauger': 'Gasoline NA',
    'Otto-Turbo': 'Gasoline Turbo',
    'Otto VTG-Turbo': 'Gasoline VTG',
    Turbodiesel: 'Turbodiesel',
    'Turbodiesel (WG)': 'Turbodiesel (WG)',
    'Quad-Turbo': 'Quad-Turbo',
    'Quad-VTG': 'Quad-VTG',
    'V16-Sauger': 'V16 NA'
  };

  const BANK_CONFIG_EN = {
    '0° Reihe · DOHC 16V': '0° Inline · DOHC 16V',
    '0° Reihe · DOHC 24V': '0° Inline · DOHC 24V',
    '180° Boxer · DOHC 16V': '180° Boxer · DOHC 16V',
    '180° Boxer · DOHC 24V': '180° Boxer · DOHC 24V',
    '60° V-Motor · DOHC 24V': '60° V-Engine · DOHC 24V',
    '90° Crossplane V8 · DOHC 32V': '90° Crossplane V8 · DOHC 32V',
    'W16 (4 Bänke) · DOHC 64V · Quad-Turbo': 'W16 (4 Banks) · DOHC 64V · Quad-Turbo',
    '90° V16 · DOHC 64V · 9.000 U/min Sauger': '90° V16 · DOHC 64V · 9,000 rpm NA'
  };

  const FUEL_TAIL_EN = {
    Saugrohreinspritzung: 'Port Fuel Injection',
    'Common-Rail DI · Standard-Turbo': 'Common-Rail DI · Wastegate Turbo',
    'Common-Rail DI · VTG-Turbo': 'Common-Rail DI · VTG Turbo',
    'Saugrohreinspritzung · Standard-Turbolader (Wastegate)': 'Port Fuel Injection · Wastegate Turbocharger',
    'Saugrohreinspritzung · VTG-Turbolader (Variable Geometrie)': 'Port Fuel Injection · VTG Turbocharger (Variable Geometry)',
    'Saugrohreinspritzung · 4× Standard-Turbolader (Wastegate)': 'Port Fuel Injection · 4× Wastegate Turbochargers',
    'Saugrohreinspritzung · 4× VTG-Turbolader': 'Port Fuel Injection · 4× VTG Turbochargers'
  };

  const TURBO_LABEL_EN = {
    'Standard-Turbolader (Wastegate)': 'wastegate turbocharger',
    'VTG-Turbolader (Variable Geometrie)': 'VTG turbocharger',
    '4× Standard-Turbolader (Wastegate)': '4× wastegate turbochargers',
    '4× VTG-Turbolader': '4× VTG turbochargers'
  };

  const DRIVE_MODE_EN = {
    Stillstand: 'Stationary',
    Konstantfahrt: 'Steady Cruise',
    beschleunigt: 'Accelerating',
    Schub: 'Coasting'
  };

  const PEDAL_MECH_EN = {
    'Die Common-Rail-Direkteinspritzung dosiert mehr Diesel direkt in den Brennraum, und der Turbolader baut zusätzlichen Ladedruck auf.':
      'Common-rail direct injection meters more diesel directly into the combustion chamber, and the turbocharger builds additional boost pressure.',
    'Die Drosselklappe öffnet weiter, die Saugrohreinspritzung dosiert mehr Benzin, und die Aufladung baut zusätzlichen Ladedruck auf.':
      'The throttle valve opens wider, port fuel injection meters more gasoline, and forced induction builds additional boost pressure.',
    'Die Drosselklappe lässt mehr Luft durch, und die Saugrohreinspritzung dosiert mehr Kraftstoff.':
      'The throttle valve admits more air, and port fuel injection meters more fuel.'
  };

  const LOW_SPEED_REASON_EN = {
    'arbeiten Reibung und Nebenverluste gegen sehr wenig Nutzleistung, sodass der Wirkungsgrad sinkt':
      'friction and parasitic losses act against very little brake power, reducing efficiency',
    'ist die Drosselklappe nur wenig geöffnet und der Wirkungsgrad geringer':
      'the throttle is barely open and thermal efficiency is lower'
  };

  function ordinal(n) {
    const num = Number(n);
    if (num === 1) return '1st';
    if (num === 2) return '2nd';
    if (num === 3) return '3rd';
    return `${num}th`;
  }

  function deNumToEn(s) {
    // Convert German thousands dot (1.200 -> 1,200) and decimal comma (3,2 -> 3.2)
    return String(s)
      .replace(/(\d)\.(\d{3})\b/g, '$1,$2')
      .replace(/(\d),(\d)/g, '$1.$2');
  }

  function formatMetrics(str) {
    return deNumToEn(str)
      .replace(/\bl\/100km\b/g, 'L/100 km')
      .replace(/\bmomentan\b/g, 'instant');
  }

  window.ArcadeI18n.registerDict('combustion-engine', {
    title: 'Combustion Engine 3D – Interactive Explainer · HunterJoe Arcade',
    description:
      'Interactive 3D explainer of internal combustion engines (I4, I6, Flat-4, Flat-6, V6, V8, Bugatti 8.0 L W16 Quad-Turbo & 8.3 L V16 Tourbillon) with selectable VTG or wastegate turbochargers: cutaway, X-ray, RPM, throttle load, BSFC map, and guided tour.',
    exact: {
      // Topbar & Navigation
      'Zurück zu den 3D-Technik-Explainer-Modellen': 'Back to 3D Technical Explainers',
      '🔥 Verbrennungsmotor 3D': '🔥 Combustion Engine 3D',
      'Änderungen dieser Version anzeigen': 'View changelog for this version',

      // Viewport, Mode Dock & Graphics Settings
      'Interaktive 3D-Ansicht Verbrennungsmotor': 'Interactive 3D combustion engine view',
      'Bauteil-Beschriftungen': 'Component labels',
      '3D-Ansicht und Einstellungen': '3D view and settings',
      'Außenansicht': 'Exterior',
      'Explosionsansicht': 'Exploded View',
      'Aktiven Motor wechseln': 'Switch active engine',
      'Baugruppen beschriften': 'Label assemblies',
      'Gaswechsel-Partikel anzeigen': 'Toggle gas-exchange particles',
      '💨 Gasfluss': '💨 Gas Flow',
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
      'Schatten': 'Shadows',
      'Gasdichte': 'Gas particle density',

      // Bottom Bar & Mobile Drawer
      'Schritt-für-Schritt-Tour': 'Step-by-step tour',
      '🧭 06 Schritt-für-Schritt-Tour': '🧭 06 Step-by-Step Tour',
      '⚙️ Motor, Last & Diagramme': '⚙️ Engine, Load & Charts',
      '✕ Steuerung ausblenden': '✕ Hide Controls',
      'Ziehen: Drehen · Scroll/Pinch: Zoom · Klick: Bauteil prüfen':
        'Drag: Orbit · Scroll/Pinch: Zoom · Click: Inspect component',
      'Motorauswahl, Drehzahl, Last, Diagramme und Bauteil-Inspektor':
        'Engine selection, RPM, load, charts & component inspector',
      'Zurück zur 3D-Ansicht': 'Back to 3D view',
      '✕ Zurück zu 3D': '✕ Back to 3D',

      // 00 Engine Concept, Layout & Aspiration Picker
      '00 · Motor & Bauform': '00 · Engine & Layout',
      'Antriebskonzept': 'Engine concept',
      '⛽ Otto (Benzin)': '⛽ Spark-Ignition (Gasoline)',
      '🛢️ Turbodiesel': '🛢️ Turbodiesel',
      'Motor-Bauform': 'Engine layout',
      'R4': 'I4',
      'R6': 'I6',
      'Boxer 4': 'Flat-4',
      'Boxer 6': 'Flat-6',
      '180° Vierzylinder-Boxer (2,0 l)': '180° flat-four boxer (2.0 L)',
      '180° Sechszylinder-Boxer (3,0 l)': '180° flat-six boxer (3.0 L)',
      'Bugatti 8,0 l W16 Quad-Turbo (nur Otto)': 'Bugatti 8.0 L W16 Quad-Turbo (gasoline only)',
      'Bugatti Tourbillon 8,3 l V16 Sauger (nur Otto)': 'Bugatti Tourbillon 8.3 L V16 NA (gasoline only)',
      'Aufladung / Turbolader': 'Aspiration / Turbocharger',
      'Aufladung und Turbolader-Typ': 'Aspiration and turbocharger type',
      'Sauger': 'Naturally Aspirated',
      'Standard-Turbo': 'Wastegate Turbo',
      'VTG-Lader': 'VTG Turbo',
      '4× Standard': '4× Wastegate',
      '4× VTG-Lader': '4× VTG Turbo',
      '2,0 l · DOHC 16V': '2.0 L · DOHC 16V',

      // 04 RPM, Throttle Load, Gear & Slow-Motion Controls
      '04 · Motordrehzahl (RPM)': '04 · Engine Speed (RPM)',
      '04b · Gaspedal (Last)': '04b · Throttle Pedal (Load)',
      'Das Pedal öffnet die Drosselklappe und stellt hier zugleich die Motorlast ein.':
        'The pedal opens the throttle valve and directly sets engine load here.',
      'Ohne Drosselklappe dosiert das Pedal direkt die Einspritzmenge – der VTG-Turbolader baut lastabhängig Ladedruck auf.':
        'Without a throttle valve, the pedal directly meters fuel injection quantity—the VTG turbocharger builds boost according to load.',
      'Ohne Drosselklappe dosiert das Pedal direkt die Einspritzmenge – der VTG-Turbolader verstellt seine Leitschaufeln für schnellen Ladedruckaufbau.':
        'Without a throttle valve, the pedal directly meters fuel injection quantity—the VTG turbocharger adjusts its guide vanes for rapid boost buildup.',
      'Ohne Drosselklappe dosiert das Pedal direkt die Einspritzmenge – der Standard-Turbolader regelt den Spitzendruck über das Wastegate.':
        'Without a throttle valve, the pedal directly meters fuel injection quantity—the wastegate turbocharger regulates peak boost pressure.',
      'Die Drosselklappe steuert die Last; die verstellbaren VTG-Leitschaufeln reduzieren das Turboloch bei niedrigen Drehzahlen.':
        'The throttle valve controls load; variable VTG guide vanes reduce turbo lag at low engine speeds.',
      'Die Drosselklappe steuert die Last; der klassische Wastegate-Turbolader baut ab mittleren Drehzahlen kräftigen Ladedruck auf.':
        'The throttle valve controls load; the classic wastegate turbocharger builds strong boost from mid-range RPM upward.',
      'Gangwahlanzeige': 'Gear indicator',
      'Leerlauf': 'Idle',
      'Darstellungs-Tempo (Zeitlupe für 4-Takt-Analyse)':
        'Playback Speed (Slow Motion for 4-Stroke Analysis)',
      '0,06×': '0.06×',
      '0,16×': '0.16×',
      '0,38×': '0.38×',

      // Operating Status Badges
      'Leerlauf · keine Nutzleistung': 'Idle · No Net Output',
      'Schubbetrieb': 'Overrun (Fuel Cut)',
      'Niedrige Drehzahl': 'Low RPM',
      'Teillast': 'Part Load',
      'Volllast · max. Drehmoment-Bereich': 'Full Load · Peak Torque Band',
      'Volllast · Nennleistungs-Bereich': 'Full Load · Rated Power Band',
      'Volllast': 'Full Load',
      'ÜBERDREHZAHL!': 'OVERREV!',
      'MOTORSCHADEN!': 'ENGINE FAILURE!',

      // 4-Stroke Cylinder Display
      'Aktueller Takt pro Zylinder': 'Current stroke per cylinder',
      'Ansaugen': 'Intake',
      'Verdichten': 'Compression',
      'Arbeiten': 'Power',
      'Ausstoßen': 'Exhaust',
      'Defekt': 'Failed',

      // Live Telemetry & Turbocharger Boost
      'Live-Telemetrie': 'Live Telemetry',
      'Leistung': 'Power',
      'Drehmoment': 'Torque',
      'Zündungen / Sek.': 'Ignitions / sec',
      'Wirkungsgrad η': 'Thermal Eff. η',
      'keine Nutzleistung': 'no net output',
      'Gang': 'Gear',
      '1. Gang': '1st Gear',
      '2. Gang': '2nd Gear',
      '3. Gang': '3rd Gear',
      '4. Gang': '4th Gear',
      '5. Gang': '5th Gear',
      '6. Gang': '6th Gear',
      'Stillstand': 'Stationary',
      'Konstantfahrt': 'Steady Cruise',
      'beschleunigt': 'Accelerating',
      'Schub': 'Coasting',
      'N · Stillstand': 'N · Stationary',
      'Geschwindigkeit': 'Vehicle Speed',
      'Spez. Verbrauch': 'BSFC',
      'Verbrauch': 'Fuel Consumption',
      'Ladedruck (VTG-Lader)': 'Boost Pressure (VTG Turbo)',
      'Ladedruck (Standard-Turbo)': 'Boost Pressure (Wastegate Turbo)',
      'Ladedruck (4× Quad-Turbo)': 'Boost Pressure (4× Quad-Turbo)',
      'Ladedruck (4× VTG-Quad-Turbo)': 'Boost Pressure (4× VTG Quad-Turbo)',
      '🔍 Lader-Detail': '🔍 Turbo Detail',
      '🔍 VTG-Detail': '🔍 VTG Detail',
      'Kamera nah an die Turbine fahren, um VTG-Leitschaufeln bzw. Wastegate im Detail zu beobachten':
        'Move camera close to the turbine to inspect the VTG guide vanes or wastegate in detail',
      'VTG-Leitschaufeln · 50 %': 'VTG guide vanes · 50%',

      // 05 Dyno Chart & 05b BSFC Map
      '05 · Leistung & Drehmoment': '05 · Power & Torque',
      'Prüfstand': 'Dyno',
      'Leistung und Drehmoment bei Volllast über der Motordrehzahl':
        'Full-load power and torque versus engine speed',
      'Leistung (kW) ·': 'Power (kW) ·',
      'Drehmoment (Nm) · Volllast': 'Torque (Nm) · Full Load',
      'Ziehen ändert die Drehzahl': 'Drag to adjust RPM',
      '05b · Muschelkurve (Wirkungsgradkennfeld)': '05b · BSFC Map (Efficiency Contours)',
      'Wirkungsgradkennfeld mit Drehzahl, Nutzmoment und effektivem Mitteldruck':
        'BSFC efficiency map showing engine speed, brake torque, and BMEP',
      'Drehzahl (U/min)': 'Engine Speed (rpm)',
      'Fahrwiderstand je Gang (konstante Fahrt)': 'Road load per gear (steady cruise)',
      'Muschellinien in g/kWh. Tippen oder Ziehen setzt Drehzahl und Last.':
        'BSFC contours in g/kWh. Tap or drag to set RPM and load.',
      'Vereinfachtes Beispielkennfeld für einen klassischen 2,0-l-Saugbenziner mit Saugrohreinspritzung, keine Messdaten.':
        'Simplified reference BSFC map for a classic 2.0 L naturally aspirated port-injected gasoline engine; not measured test data.',

      // Explosion / Overrev Banner & Quips
      'Öldruck kritisch – Ventiltrieb im kritischen Resonanzbereich …':
        'Oil pressure critical – valvetrain entering resonance …',
      '🔧 Neuen Motor einbauen': '🔧 Install new engine',
      'Pleuel #2 hat den Chat verlassen.': 'Connecting rod #2 has left the chat.',
      'Kolben auf dem direkten Weg in den niedrigen Erdorbit.':
        'Pistons on a direct trajectory to low Earth orbit.',
      'Ventilsalat à la carte – ganz ohne Ölwechsel.':
        'Valve salad à la carte – no oil change required.',
      'Der Drehzahlbegrenzer war wohl nur eine unverbindliche Empfehlung.':
        'Apparently the rev limiter was just a polite suggestion.',
      'Kurbelwelle und Motorblock gehen ab sofort getrennte Wege.':
        'Crankshaft and engine block are officially going their separate ways.',

      // Legal Footer
      'Unabhängiges, nicht-kommerzielles Technikprojekt – genannte Markennamen gehören den jeweiligen Rechteinhabern.':
        'Independent, non-commercial engineering project – mentioned brand names belong to their respective owners.',

      // Inspector UI
      'Klicke ein Bauteil im 3D-Motor oder aktiviere':
        'Click any component on the 3D engine or enable',
      ', um die Baugruppen im Detail zu erkunden.':
        ' to inspect the assemblies in detail.',
      'Auswahl aufheben': 'Clear selection',

      // Component Categories
      'Grundstruktur': 'Core Structure',
      'Kurbeltrieb': 'Cranktrain',
      'Gaswechsel': 'Gas Exchange',
      'Ventiltrieb': 'Valvetrain',
      'Zündung': 'Ignition',
      'Direkteinspritzung': 'Direct Injection',
      'Aufladung': 'Forced Induction',
      'Antrieb & Schmierung': 'Drive & Lubrication',
      'Stoffwege': 'Flow Paths',

      // Component Short Labels (3D Pins)
      'Motorblock': 'Engine Block',
      'Pleuelstangen': 'Connecting Rods',
      'Kurbelwelle': 'Crankshaft',
      'Zylinderkopf': 'Cylinder Head',
      'Nockenwellen': 'Camshafts',
      'Zündkerzen': 'Spark Plugs',
      'DI-Injektoren': 'DI Injectors',
      'Ansaugtrakt': 'Intake Tract',
      'Saugrohr': 'Intake Manifold',
      'Abgaskrümmer': 'Exhaust Manifold',
      'Steuertrieb': 'Timing Drive',
      'Schwungrad & Öl': 'Flywheel & Oil',
      'Einspritzleiste': 'Fuel Rail',
      'Turbolader': 'Turbocharger',
      'Turbolader (WG)': 'Turbocharger (WG)',
      '4× Turbolader': '4× Turbochargers',
      '4× VTG-Turbo': '4× VTG Turbo',
      'Ladeluftkühler': 'Intercooler',
      'HD-AGR': 'HP-EGR',
      'ND-AGR': 'LP-EGR',

      // Component Names (All Layouts & Flow Guide Parts)
      'Zylinderblock & Laufbuchsen': 'Cylinder Block & Liners',
      'Zylinderblock & Laufbuchsen (R4)': 'Cylinder Block & Liners (I4)',
      'Zylinderblock & Laufbuchsen (R6)': 'Cylinder Block & Liners (I6)',
      'Boxer-Motorblock (180° geteilt)': 'Boxer Engine Block (180° Split Case)',
      'Boxer-6-Motorblock (180° geteilt)': 'Flat-6 Engine Block (180° Split Case)',
      '60°-V6-Zylinderblock': '60° V6 Cylinder Block',
      '90°-V8-Zylinderblock': '90° V8 Cylinder Block',
      'Bugatti 8,0 l W16-Zylinderblock (4 Bänke)': 'Bugatti 8.0 L W16 Cylinder Block (4 Banks)',
      'Bugatti Tourbillon 8,3 l V16-Block (90°)': 'Bugatti Tourbillon 8.3 L V16 Block (90°)',
      'Kurbelwelle & Gegengewichte': 'Crankshaft & Counterweights',
      'DOHC-Zylinderkopf': 'DOHC Cylinder Head',
      'DOHC-Zylinderköpfe (2 Bänke)': 'DOHC Cylinder Heads (2 Banks)',
      'DOHC-Zylinderköpfe (4 Bänke)': 'DOHC Cylinder Heads (4 Banks)',
      'Nockenwellen (DOHC Ein-/Auslass)': 'Camshafts (DOHC Intake/Exhaust)',
      'Ansaugkrümmer & Drosselklappe': 'Intake Manifold & Throttle Body',
      'Saugrohr und Luftverteilung': 'Intake Manifold & Air Distribution',
      'Ladeluft-Saugrohr & Drosselklappe': 'Charge-Air Manifold & Throttle Body',
      'Quad-Turbo-Ladeluft & Drosselklappe': 'Quad-Turbo Charge Air & Throttle Body',
      'Fächerkrümmer (Abgastrakt)': 'Tubular Exhaust Header',
      'Abgaskrümmer und Sammler': 'Exhaust Manifold & Collector',
      '4-fach-Abgaskrümmer & Quad-Turbinen': 'Quad Exhaust Manifolds & Turbines',
      'Zahnriemen und Spannrolle': 'Timing Belt & Tensioner',
      'Schwungrad & Ölwanne': 'Flywheel & Oil Pan',
      'Was zeigen die Kügelchen?': 'What Do the Particles Show?',
      'Saugrohreinspritzung': 'Port Fuel Injection',
      'Vom Common Rail in den Brennraum': 'From Common Rail into the Cylinder',
      'Turbine und Verdichter': 'Turbine and Compressor',
      'VTG-Turbolader (Variable Geometrie)': 'VTG Turbocharger (Variable Geometry)',
      'Quad-Turbo mit VTG-Leitschaufeln': 'Quad-Turbo with VTG Guide Vanes',
      'Standard-Turbolader (Wastegate)': 'Standard Turbocharger (Wastegate)',
      'Bugatti Quad-Turbo (4× Wastegate)': 'Bugatti Quad-Turbo (4× Wastegate)',
      'Warum die Ladeluft kühlen?': 'Why Cool the Charge Air?',
      'Dieselpartikelfilter': 'Diesel Particulate Filter (DPF)',
      'Hochdruck-AGR auf kurzem Weg': 'Short-Route High-Pressure EGR',
      'Niederdruck-AGR nach dem Filter': 'Low-Pressure EGR After DPF',

      // Component Energy Stages (with 🔥 prefix in inspector)
      '🔥 Führung & Kühlung der 4 Zylinder': '🔥 Guiding & Cooling the 4 Cylinders',
      '🔥 Gasdruck → Lineare Hubbewegung': '🔥 Gas Pressure → Reciprocating Motion',
      '🔥 Kraftübertragung Kolben → Kurbelwelle': '🔥 Force Transfer Piston → Crankshaft',
      '🔥 Hubarbeit → Nutzbares Drehmoment': '🔥 Piston Work → Brake Torque',
      '🔥 Brennraumdach & Gasführung': '🔥 Combustion Chamber Roof & Porting',
      '🔥 Präzise Steuerzeiten (0,5× Drehzahl)': '🔥 Precision Valve Timing (0.5× Crank Speed)',
      '🔥 Einlass (Blau) & Auslass (Bronze)': '🔥 Intake (Blue) & Exhaust (Bronze)',
      '🔥 Elektrischer Funke → Verbrennung': '🔥 Electric Spark → Combustion',
      '🔥 Hochdruck-Einspritzung → Selbstzündung': '🔥 High-Pressure Injection → Compression Ignition',
      '🔥 Frischluft + Kraftstoff-Gemisch': '🔥 Fresh Air + Fuel Mixture',
      '🔥 Vorverdichtete Frischluft (bis +1,8 bar)': '🔥 Boosted Fresh Air (up to +1.8 bar)',
      '🔥 Vorverdichtete Frischluft + Benzin-Gemisch': '🔥 Boosted Fresh Air + Gasoline Mixture',
      '🔥 Heiße Abgase (bis 900 °C) ableiten': '🔥 Evacuating Hot Exhaust Gases (up to 900 °C)',
      '🔥 Abgasenergie → Turbolader-Antrieb': '🔥 Exhaust Enthalpy → Turbocharger Drive',
      '🔥 Feste Synchronisation Kurbel ↔ Nocke': '🔥 Fixed Crank ↔ Cam Synchronization',
      '🔥 Drehimpuls-Glättung & Ölreservoir': '🔥 Angular Momentum Smoothing & Oil Sump',
      '🔥 Einspritzleiste': '🔥 Fuel Rail',
      '🔥 Turbolader (WG)': '🔥 Turbocharger (WG)',
      '🔥 4× Turbolader': '🔥 4× Turbochargers',
      '🔥 VTG-Lader': '🔥 VTG Turbo',
      '🔥 4× VTG-Turbo': '🔥 4× VTG Turbo',
      '🔥 Ladeluftkühler': '🔥 Intercooler',
      '🔥 HD-AGR': '🔥 HP-EGR',
      '🔥 ND-AGR': '🔥 LP-EGR',

      // Component Specs
      'Aluminium-Druckguss · 4× 500 cm³ · Kühlmantel':
        'Die-Cast Aluminum · 4× 500 cc · Water Jacket',
      'Aluminium-Druckguss · 4× 500 cm³ · Reihenanordnung':
        'Die-Cast Aluminum · 4× 500 cc · Inline Layout',
      'Aluminium-Druckguss · 6× 500 cm³ · 3,0 l Reihensechszylinder':
        'Die-Cast Aluminum · 6× 500 cc · 3.0 L Inline-Six',
      'Geteiltes Alu-Kurbelgehäuse · 2× 2 liegende Zylinder · Tiefer Schwerpunkt':
        'Split Aluminum Crankcase · 2× 2 Horizontally Opposed Cylinders · Low Center of Gravity',
      'Geteiltes Alu-Kurbelgehäuse · 2× 3 liegende Zylinder · 3,0 l · Tiefer Schwerpunkt':
        'Split Aluminum Crankcase · 2× 3 Horizontally Opposed Cylinders · 3.0 L · Low Center of Gravity',
      'Aluminium-V-Block (60°) · 6× 500 cm³ · 3,0 l Hubraum':
        'Aluminum V-Block (60°) · 6× 500 cc · 3.0 L Displacement',
      'Aluminium-V-Block (90°) · 8× 500 cm³ · 4,0 l Hubraum':
        'Aluminum V-Block (90°) · 8× 500 cc · 4.0 L Displacement',
      'Kompakter W16-Block · 16× 500 cm³ · 8,0 l Hubraum · 64V Quad-Turbo':
        'Compact W16 Block · 16× 500 cc · 8.0 L Displacement · 64V Quad-Turbo',
      'Hochdrehzahl-V16 (90°) · 16× 519 cm³ · 8,3 l Saugmotor · bis 9.000 U/min':
        'High-Revving V16 (90°) · 16× 519 cc · 8.3 L Naturally Aspirated · up to 9,000 rpm',
      'Leichtmetall-Alu · 2 Verdichtungs- + 1 Ölabstreifring':
        'Lightweight Aluminum Alloy · 2 Compression + 1 Oil Control Ring',
      'Verstärkter Diesel-Muldenkolben · Verdichtung 16,5 : 1 · über 160 bar Spitzendruck':
        'Reinforced Bowl-in-Piston · 16.5 : 1 Compression · >160 bar Peak Pressure',
      'Geschmiedeter I-Profil-Stahl · Geteilte Lagerschalen':
        'Forged I-Beam Steel · Split Big-End Bearing Shells',
      '5 Hauptlager · 180°-Flat-Plane · Ausgleichsmassen':
        '5 Main Bearings · 180° Flat-Plane · Counterweights',
      '7 Hauptlager · Spiegelsymmetrische 120°-Kurbelwelle · 0 freie Massenkräfte':
        '7 Main Bearings · Mirror-Symmetric 120° Crankshaft · Zero Free Inertia Forces',
      '4 getrennte Hubzapfen (180° versetzt) · Gegenläufige Box-Bewegung':
        '4 Individual Crankpins (180° Opposed) · True Boxer Motion',
      '7 Hauptlager · 6 getrennte Hubzapfen (60°-Schritte) · 0 freie Massenkräfte & -momente':
        '7 Main Bearings · 6 Individual Crankpins (60° Intervals) · Zero Free Forces & Couples',
      '4 Hauptlager · 60°-Split-Pin-Hubzapfen · Zündabstand 120°':
        '4 Main Bearings · 60° Split-Pin Journals · Even 120° Firing Interval',
      '5 Hauptlager · 90°-Crossplane-Kurbelwelle · 4 geteilte Hubzapfen':
        '5 Main Bearings · 90° Crossplane Crankshaft · 4 Shared Crankpins',
      '5 Hauptlager · 4 gemeinsame Hubzapfen (je 4 Pleuel) · Zündabstand 45°':
        '5 Main Bearings · 4 Shared Crankpins (4 Rods Each) · 45° Firing Interval',
      '9 Hauptlager · 8 Hubzapfen in 45°-Schritten · Zündabstand 45°':
        '9 Main Bearings · 8 Crankpins at 45° Steps · 45° Firing Interval',
      'Aluminium-Querstromkopf · 4 Ventile/Zylinder':
        'Aluminum Crossflow Head · 4 Valves/Cylinder',
      'Zwei obenliegende Wellen · 16 gehärtete Nocken':
        'Dual Overhead Camshafts · 16 Hardened Lobes',
      '4 Schwingrohre · Drosselklappe · Saugrohreinspritzung':
        '4 Tuned Runners · Throttle Body · Port Fuel Injection',
      '4-in-1 Edelstahl-Rohrkrümmer · Katalysator-Anbindung':
        '4-into-1 Stainless Tubular Header · Catalytic Converter Flange',
      '2:1 Übersetzung · Zwei Nockenwellenräder je Bank':
        '2:1 Drive Ratio · Two Camshaft Sprockets per Bank',
      'Verzahnte Schwungscheibe · Ölwanne mit Motoröl':
        'Toothed Flywheel Ring Gear · Oil Pan with Engine Oil',
      'Standard-Turbolader (Wastegate) · Verdichterrad · Ladeluftrohr · keine Drosselklappe':
        'Wastegate Turbocharger · Compressor Wheel · Charge Pipe · No Throttle Valve',
      'VTG-Turbolader · Verdichterrad · Ladeluftrohr · keine Drosselklappe':
        'VTG Turbocharger · Compressor Wheel · Charge Pipe · No Throttle Valve',
      'Standard-Turbolader (Wastegate) · Ladeluftkühler · Drosselklappe · Saugrohreinspritzung':
        'Wastegate Turbocharger · Intercooler · Throttle Body · Port Fuel Injection',
      'VTG-Turbolader · Ladeluftkühler · Drosselklappe · Saugrohreinspritzung':
        'VTG Turbocharger · Intercooler · Throttle Body · Port Fuel Injection',
      '4× Quad-Turbo (Wastegate) · Ladeluftkühler · Drosselklappe · Saugrohreinspritzung':
        '4× Quad-Turbo (Wastegate) · Intercoolers · Throttle Body · Port Fuel Injection',
      '4× VTG-Quad-Turbo · Ladeluftkühler · Drosselklappe · Saugrohreinspritzung':
        '4× VTG Quad-Turbo · Intercoolers · Throttle Body · Port Fuel Injection',
      'Krümmer + Abgasturbine mit Wastegate-Bypass':
        'Manifold + Exhaust Turbine with Wastegate Bypass',
      'Krümmer + 4× Abgasturbine mit Wastegate-Bypass':
        'Manifolds + 4× Exhaust Turbines with Wastegate Bypass',
      'Krümmer + Abgasturbine mit variabler Geometrie (VTG)':
        'Manifold + Variable-Geometry Exhaust Turbine (VTG)',
      'Krümmer + 4× Abgasturbine mit variabler Geometrie (VTG)':
        'Manifolds + 4× Variable-Geometry Exhaust Turbines (VTG)',
      'Blau · Rot · Dunkelbraun': 'Blue · Red · Dark Brown',
      'Eine Düse je Zylinder': 'One Injector per Cylinder',
      'Hochdruckpumpe · Speicher · Injektor': 'High-Pressure Pump · Rail · Injector',
      'Zwei Laufräder auf einer Welle': 'Two Impellers on One Shaft',
      '11 schwenkbare Leitschaufeln · Verstellring · Aktuator':
        '11 Pivoting Guide Vanes · Unison Ring · Actuator',
      '4× VTG-Turbine · 11 Leitschaufeln je Lader · Verstellring':
        '4× VTG Turbines · 11 Guide Vanes Each · Unison Ring',
      'Feste Turbinengeometrie · Wastegate-Bypass-Klappe · Druckdose':
        'Fixed Turbine Geometry · Wastegate Bypass Flap · Vacuum/Boost Actuator',
      '4× Festgeometrie-Lader · Bypass-Wastegate · Druckdose':
        '4× Fixed-Geometry Turbos · Wastegate Bypass · Pneumatic Actuator',
      'Zwischen Verdichter und Saugrohr': 'Between Compressor and Intake Manifold',
      'Abgasnachbehandlung hinter der Turbine': 'Exhaust Aftertreatment Downstream of Turbine',
      'Krümmer → Kühler und Ventil → Saugrohr': 'Manifold → Cooler & Valve → Intake Manifold',
      'Nach DPF → Kühler und Ventil → vor den Verdichter':
        'Post-DPF → Cooler & Valve → Pre-Compressor',

      // Component Descriptions (All Layouts, Fuel Systems & Flow Guide)
      'Der steife Zylinderblock bildet das Rückgrat des Motors. In den vier gehonten Laufbuchsen gleiten die Kolben mit minimaler Reibung; umgebende Kühlkanäle führen überschüssige Verbrennungswärme ab.':
        'The rigid cylinder block forms the structural backbone of the engine. Pistons glide inside precision-honed liners with minimal friction while surrounding coolant jackets carry away excess combustion heat.',
      'Jeder Kolben dichtet den Brennraum über drei Kolbenringe ab und nimmt bei der Verbrennung über 80 bar Gasdruck auf – das entspricht mehr als 4 Tonnen Kraft pro Arbeitstakt!':
        'Each piston seals the combustion chamber with three piston rings and absorbs over 80 bar of combustion pressure—equivalent to more than 4 metric tons of force per power stroke!',
      'Die Pleuel verbinden den geradlinig auf- und ablaufenden Kolbenbolzen mit dem kreisenden Hubzapfen der Kurbelwelle und übersetzen so die lineare Hub- in eine Drehbewegung.':
        'Connecting rods link the reciprocating wrist pin to the rotating crankpin, converting linear piston motion into crankshaft rotation.',
      'Die vier um 180° versetzten Hubzapfen (0°–180°–180°–0°) wandeln die Arbeitstakte in eine gleichmäßige Drehbewegung um. Gegengewichte kompensieren die rotierenden Massenkräfte.':
        'Four crankpins phased at 180° (0°–180°–180°–0°) convert the power strokes into smooth rotation, while counterweights balance rotating inertia forces.',
      'Die vier um 180° versetzten Hubzapfen (0°–180°–180°–0°) wandeln die Arbeitstakte in eine gleichmäßige Drehbewegung um.':
        'Four crankpins phased at 180° (0°–180°–180°–0°) convert the power strokes into smooth rotation.',
      'Sechs um 120° versetzte Hubzapfen in Spiegelsymmetrie (1&6, 2&5, 3&4) gleichen freie Massenkräfte und -momente 1. und 2. Ordnung von Natur aus vollständig aus – der Maßstab für seidenweiche Laufruhe.':
        'Six crankpins spaced 120° apart in mirror symmetry (1&6, 2&5, 3&4) inherently cancel all primary and secondary inertia forces and couples—the benchmark for silky-smooth running.',
      'Jeder gegenüberliegende Kolben hat einen eigenen, um 180° versetzten Hubzapfen – beide Kolbenpaare bewegen sich spiegelbildlich nach außen und innen und gleichen freie Massenkräfte perfekt aus.':
        'Each opposing piston rides on its own 180°-offset crankpin—both piston pairs move outward and inward in mirror symmetry, naturally canceling free reciprocating forces.',
      'Drei gegenüberliegende Kolbenpaare arbeiten auf sechs getrennten, paarweise um 180° versetzten Hubzapfen (60°-Teilung). Wie beim Reihensechszylinder heben sich freie Massenkräfte und -momente 1. und 2. Ordnung vollständig auf – bei extrem tiefem Schwerpunkt.':
        'Three opposing piston pairs run on six individual crankpins offset in 180° pairs (60° intervals). Just like an inline-six, primary and secondary inertia forces and couples cancel out completely—with an ultra-low center of gravity.',
      'Die Split-Pin-Kurbelwelle versetzt die Hubzapfen je Zylinderpaar um 60°, sodass alle sechs Zylinder exakt gleichmäßig alle 120° zünden.':
        'The split-pin crankshaft offsets each pair of crankpins by 60°, giving all six cylinders an even 120° firing interval.',
      'Vier um 90° gekreuzte Hubzapfen (Crossplane) tragen je zwei Pleuel nebeneinander und erzeugen den seidenweichen Lauf und charakteristischen V8-Takt mit 90° Zündabstand.':
        'Four crankpins crossed at 90° (crossplane) carry two connecting rods side by side per journal, producing smooth refinement and the signature V8 cadence with 90° firing intervals.',
      'Im Bugatti W16 (im Original zwei 15°-VR8-Blöcke im 90°-V, hier zur klaren Einsicht in vier W-Bänke aufgefächert) treiben 16 Kolben eine erstaunlich kurze Kurbelwelle – alle 45° zündet ein Zylinder für bis zu 1.600 Nm und 1.500 PS.':
        'In the Bugatti W16 (originally two narrow-angle 15° VR8 banks set at a 90° V, fanned here into four banks for clear visibility), 16 pistons drive a remarkably compact crankshaft—firing a cylinder every 45° for up to 1,600 Nm and 1,500 hp.',
      'Acht um jeweils 45° versetzte Hubzapfen tragen je zwei gegenüberliegende Pleuel der 90°-Zylinderbänke. Ganz ohne Turbolader dreht der 8,3-Liter-Saugmotor bis 9.000 U/min und liefert rund 1.000 PS.':
        'Eight crankpins phased at 45° intervals each carry two opposing connecting rods from the 90° cylinder banks. Naturally aspirated with no turbochargers, this 8.3-liter engine revs to 9,000 rpm and produces around 1,000 hp.',
      'Der Zylinderkopf schließt die Brennräume nach oben ab und beherbergt die präzisen Ein- und Auslasskanäle, Ventilführungen, Zündkerzen sowie die Lagerung beider Nockenwellen.':
        'The cylinder head seals the top of the combustion chambers and houses the intake and exhaust ports, valve guides, spark plugs, and camshaft bearings.',
      'Der Querstromkopf führt Einlass und Auslass getrennt. Zwischen den Ventilen sitzt der Injektor, seitlich davon die Glühkerze.':
        'The crossflow head separates intake and exhaust porting. The direct fuel injector sits centrally between the four valves with the glow plug angled beside it.',
      'Beide Nockenwellen drehen mit exakt halber Kurbelwellendrehzahl (1:2). Ihre eiförmigen Nocken drücken Ein- und Auslassventile millisekundengenau im richtigen Takt auf.':
        'Both camshafts spin at exactly half crankshaft speed (1:2). Their egg-shaped cam lobes open the intake and exhaust valves with millisecond precision on every cycle.',
      'Zwei Einlassventile pro Zylinder lassen frisches Luft-Kraftstoff-Gemisch einströmen; zwei hitzebeständige Auslassventile entlassen das heiße Abgas. Starke Federn schließen die Ventile blitzschnell wieder gasdicht.':
        'Two intake valves per cylinder admit fresh air-fuel charge, while two heat-resistant exhaust valves release hot combustion gases. Stiff coil springs snap the valves shut gas-tight.',
      'Kurz vor dem oberen Totpunkt am Ende des Verdichtungstakts erzeugt die Zündkerze einen heißen Lichtbogen. Dieser entzündet das hochverdichtete Gemisch – die rasche Expansion liefert die Antriebskraft.':
        'Just before top dead center (TDC) at the end of compression, the spark plug strikes a high-voltage arc that ignites the compressed mixture—rapid gas expansion drives the piston downward.',
      'Die Hochdruckpumpe speist das Common Rail. Von dort gelangt Kraftstoff zu den zentralen Injektoren. In der verdichteten heißen Luft entzündet sich der eingespritzte Diesel nach kurzem Zündverzug. Seitliche Glühkerzen helfen beim Kaltstart.':
        'The high-pressure pump pressurizes the common rail, feeding the central injectors. Injected into hot compressed air, diesel auto-ignites after a brief ignition delay; side-mounted glow plugs assist cold starts.',
      'Die Drosselklappe dosiert die Luft, die über das Sammelrohr in die vier Ansaugkanäle strömt. Eine gemeinsame Kraftstoffleiste versorgt vier Einspritzventile. Sie spritzen Benzin vor den Einlassventilen in die Ansaugkanäle, wo es sich mit der Luft mischt.':
        'The throttle valve meters airflow through the plenum into the intake runners. A shared fuel rail feeds the injectors, which spray gasoline into the intake ports just upstream of the intake valves where it mixes with air.',
      'Das vom Abgas angetriebene Verdichterrad presst deutlich mehr Sauerstoff in die Zylinder als ein Saugmotor ansaugen könnte. Die Last wird ohne Drosselklappe rein über die eingespritzte Dieselmenge geregelt – das vermeidet Drosselverluste.':
        'Driven by exhaust gas, the compressor wheel forces far more oxygen into the cylinders than a naturally aspirated engine could draw. Load is controlled purely by injected diesel quantity with no throttle plate, eliminating throttling losses.',
      'Vier Verdichter pressen Frischluft durch vier Ladeluftkühler in die vier Zylinderbänke des W16. Die Drosselklappe regelt den Luftstrom, während 16 Einspritzventile das Benzin exakt vor den Einlassventilen dosieren.':
        'Four compressors force fresh air through four intercoolers into the W16’s four cylinder banks. The throttle body regulates airflow while 16 port injectors meter gasoline precisely upstream of the intake valves.',
      'Der Turbolader verdichtet die Frischluft und führt sie über den Ladeluftkühler zur Drosselklappe. Vor den Einlassventilen dosieren die Einspritzventile den Kraftstoff für ein zündfähiges Gemisch.':
        'The turbocharger compresses intake air and routes it through the intercooler to the throttle body. Upstream of the intake valves, port injectors meter fuel to form a combustible mixture.',
      'Die vier gleich langen Abgasrohre führen die heißen Verbrennungsgase strömungsgünstig zusammen. Durch geschickte Druckwellen-Abstimmung verbessert der Fächerkrümmer den Gaswechsel.':
        'Four equal-length exhaust primary tubes merge the hot combustion gases smoothly. Tuned pressure-wave scavenging improves cylinder emptying and volumetric efficiency.',
      'Die heißen Abgase strömen durch schwenkbare VTG-Leitschaufeln auf das Turbinenrad. Durch den verstellbaren Querschnitt spricht der Lader schon bei niedrigen Drehzahlen blitzschnell an.':
        'Hot exhaust gases pass through pivoting VTG guide vanes onto the turbine wheel. Continuously varying the flow area gives rapid spool-up even at low RPM.',
      'Die heißen Abgase treiben das Turbinenrad mit bis zu 200.000 U/min an. Bei Erreichen des maximalen Ladedrucks öffnet die Wastegate-Klappe einen Bypass, um die Turbine vor Überdrehzahl zu schützen.':
        'Hot exhaust gases spin the turbine wheel at up to 200,000 rpm. Once target boost is reached, the wastegate flap opens a bypass channel to prevent overboost and turbine overspeed.',
      'Der Zahnriemen treibt beide Nockenwellen einer Bank an. Ihre Räder haben doppelt so viele Zähne wie das Kurbelwellenrad. Die Spannrolle hält den Riemen auf Zug.':
        'The toothed timing belt drives both camshafts of each bank. Each cam sprocket has twice as many teeth as the crank sprocket (2:1 ratio), while the tensioner maintains proper belt tension.',
      'Das schwere Schwungrad speichert Rotationsenergie und glättet die einzelnen Verbrennungsstöße für ruhigen Rundlauf. In der Ölwanne sammelt sich das Motoröl unterhalb der Kurbelwelle. In der Schnittansicht siehst du, wie die Oberfläche mit steigender Drehzahl stärker vibriert.':
        'The heavy flywheel stores rotational inertia, smoothing individual firing pulses into steady rotation. Below the crankshaft, the oil pan collects engine oil—in cutaway view you can see its surface ripple more intensely as RPM rises.',

      // Flow Guide Descriptions (used in both Inspector and Tour)
      'Blau steht für Luft, Rot für Kraftstoff und Dunkelbraun für Abgas. Im Gemisch siehst du rote und blaue Kügelchen nebeneinander. Engere Abstände zeigen höhere Gasdichte an, etwa beim Verdichten. Die Farben und Mengen sind schematisch.':
        'Blue represents fresh air, red represents fuel, and dark brown represents exhaust gas. In the air-fuel mixture, red and blue particles travel together. Tighter spacing indicates higher gas density, such as during compression. Colors and quantities are schematic.',
      'Im Leerlauf strömt wenig Luft am Rand der Drosselklappe vorbei. Mit dem Gaspedal öffnest du den Durchlass. Kurz vor dem Einlassventil spritzt die Düse Benzin in den Luftstrom. Beim Öffnen des Ventils strömt das Gemisch ein. Bei Volllast steigt hier der Kraftstoffanteil.':
        'At idle, only a thin stream of air slips past the throttle plate. Pressing the accelerator opens the passage. Just upstream of the intake valve, the injector sprays gasoline into the airstream; when the valve opens, the mixture enters the cylinder. Fuel proportion increases at full load.',
      'Die Pumpe füllt das Common Rail. Kurz vor dem oberen Totpunkt spritzt der zentrale Injektor Diesel in die heiße, verdichtete Luft. Der Strahl entzündet sich nach kurzem Zündverzug selbst. Die seitliche Glühkerze unterstützt den Kaltstart.':
        'The high-pressure pump feeds the common rail. Just before TDC, the central injector sprays diesel into the hot compressed air, where the spray auto-ignites after a short ignition delay. The side glow plug assists cold starting.',
      'Im Turbineneinlass beschleunigt das heiße Abgas. Es expandiert und treibt das Turbinenrad an. Hinter der Turbine ist es weniger dicht. Auf derselben Welle saugt das Verdichterrad Frischluft an und erhöht ihren Druck.':
        'Hot exhaust gas accelerates in the turbine housing, expanding to spin the turbine wheel and exiting at lower density. On the same shaft, the compressor wheel draws in fresh air and boosts its pressure.',
      'Alle vier Turbolader besitzen je elf verstellbare Leitschaufeln. Bei niedriger Drehzahl schließt der Verstellring den Spalt für blitzschnellen Ladedruckaufbau ohne Turboloch; bei hoher Drehzahl öffnen die Schaufeln weit für maximalen Abgasdurchsatz.':
        'All four turbochargers feature eleven variable guide vanes each. At low RPM, the unison ring closes the vanes for rapid boost buildup without lag; at high RPM, the vanes open wide for maximum exhaust throughput.',
      'Elf schwenkbare Leitschaufeln rund um das Turbinenrad verändern den Strömungsquerschnitt laufend. Bei niedriger Drehzahl und Last schließt der Aktuator über den Verstellring den Spalt und beschleunigt den Abgasstrahl – bei hoher Drehzahl öffnen die Schaufeln weit, um Abgasgegendruck und Überdruck zu vermeiden.':
        'Eleven pivoting guide vanes around the turbine wheel continuously vary the flow cross-section. At low speed and load, the actuator narrows the vane gap via the unison ring to accelerate exhaust flow; at high RPM, the vanes open wide to limit backpressure and overboost.',
      'Vier klassische Abgasturbolader mit fester Turbinengeometrie versorgen die vier Zylinderbänke. Sobald der Soll-Ladedruck erreicht ist, öffnen die Druckdosen die Wastegate-Klappen und leiten überschüssiges Abgas an der Turbine vorbei.':
        'Four classic fixed-geometry turbochargers feed the four cylinder banks. Once target boost pressure is reached, pneumatic actuators open the wastegate flaps to bypass excess exhaust around the turbines.',
      'Ein klassischer Turbolader mit fester Turbinengeometrie baut erst bei höherem Abgasstrom vollen Ladedruck auf (spürbares Turboloch). Erreicht der Druck sein Maximum, öffnet die Druckdose die Wastegate-Klappe und leitet überschüssiges Abgas im Bypass an der Turbine vorbei.':
        'A classic fixed-geometry turbocharger requires higher exhaust flow before reaching full boost (noticeable turbo lag). Once boost peaks, the actuator opens the wastegate flap to bypass excess exhaust gas around the turbine.',
      'Verdichten erwärmt die Luft. Der Ladeluftkühler gibt Wärme über Lamellen ab. Bei ähnlichem Druck steigt die Dichte, mehr Sauerstoff passt in den Zylinder. Die kühlere Ladung kann Temperaturspitzen und damit die Bildung von Stickoxiden mindern.':
        'Compression heats the intake air. The intercooler rejects this heat through finned cores, increasing air density at similar pressure so more oxygen fits into each cylinder. Cooler charge air also lowers peak combustion temperatures and NOₓ formation.',
      'Der DPF hält Ruß in porösen Filterwänden zurück. Das gereinigte Abgas strömt zum Auspuff oder über die Niederdruck-AGR zurück. Braun kennzeichnet auch gefiltertes Abgas.':
        'The DPF traps soot particles inside porous ceramic walls. Cleaned exhaust flows out to the tailpipe or recirculates through the low-pressure EGR loop. Brown particles still denote filtered exhaust gas.',
      'Vor der Turbine zweigt heißes Abgas ab. Das Ventil dosiert die Rückführung hinter den Ladeluftkühler. Der kurze Weg reagiert bei niedriger Last schnell. Im Warmlauf kann ein Kühlerbypass die Wärme erhalten. Abgas in der Ladung senkt Verbrennungsspitzen und NOₓ.':
        'Hot exhaust branches off upstream of the turbine and is metered by the EGR valve downstream of the intercooler. This short path responds rapidly at low load, and a cooler bypass can preserve warmth during warm-up. Inert exhaust lowers peak combustion temperatures and NOₓ.',
      'Kühleres, rußarmes Abgas gelangt hinter Turbine und DPF zurück zum Verdichtereinlass. Die Turbine erhält den vollen Abgasstrom dieses Pfads, auch bei höherer Last. Der lange Weg reagiert träger und kann Kondensat bilden. Euro-6-Diesel kombinieren beide Wege je nach Betriebspunkt.':
        'Cooler, soot-free exhaust is drawn downstream of the turbine and DPF back to the compressor inlet. The turbine keeps full exhaust mass flow even at higher loads, though the longer path responds slower and can form condensate. Euro 6 diesels combine both EGR paths depending on operating point.',

      // Guided Tour UI, Legend & Step Titles/Badges/Bodies
      'Tour beenden': 'End tour',
      '← Zurück': '← Back',
      'Weiter →': 'Next →',
      'Fertig ✓': 'Done ✓',
      'Luft': 'Air',
      'Kraftstoff': 'Fuel',
      'Abgas': 'Exhaust',

      // Tour Step Titles
      '1. Takt: Ansaugen (Einlass öffnet)': 'Stroke 1: Intake (Intake Valves Open)',
      '2. Takt: Verdichten (Druck steigt)': 'Stroke 2: Compression (Pressure Rises)',
      '3. Takt: Zünden & Arbeiten (Leistung!)': 'Stroke 3: Ignition & Power (Work!)',
      '3. Takt: Direkteinspritzung & Selbstzündung': 'Stroke 3: Direct Injection & Auto-Ignition',
      '4. Takt: Ausstoßen (Abgas raus)': 'Stroke 4: Exhaust (Spent Gas Out)',
      'DOHC-Ventiltrieb & Zahnriemen': 'DOHC Valvetrain & Timing Belt',
      'Gas geben: Drosselklappe auf': 'Accelerating: Throttle Opens',
      'Gas geben: Drosselklappe & Ladedruck': 'Accelerating: Throttle & Boost',
      'Gas geben: Mehr Diesel & Ladedruck': 'Accelerating: More Diesel & Boost',
      'Fahrwiderstand und Gleichgewicht': 'Road Load & Equilibrium',
      'Warum ein Getriebe?': 'Why Do We Need a Gearbox?',
      'Die Muschelkurve lesen': 'Reading the BSFC Map',

      // Tour Step Badges
      '0°–180° · Luft-Kraftstoff-Gemisch': '0°–180° · Air-Fuel Mixture',
      '0°–180° · Vorverdichtete Frischluft': '0°–180° · Boosted Fresh Air',
      '180°–360° · Verdichtung 11 : 1': '180°–360° · Compression 11 : 1',
      '360°–540° · Chemisch → Mechanisch': '360°–540° · Chemical → Mechanical',
      '360°–540° · Common-Rail bis 2.200 bar': '360°–540° · Common Rail up to 2,200 bar',
      '540°–720° · Fächerkrümmer': '540°–720° · Tubular Exhaust Header',
      '540°–720° · Abgas treibt den Turbolader': '540°–720° · Exhaust Drives the Turbocharger',
      '540°–720° · Abgas treibt 4 Turbolader': '540°–720° · Exhaust Drives 4 Turbochargers',
      'Synchronisation · 16 Ventile': 'Synchronization · 16 Valves',
      'Last und Nutzmoment': 'Load & Brake Torque',
      'Last, Ladedruck und Nutzmoment': 'Load, Boost & Brake Torque',
      'Last, Einspritzmenge und Ladedruck': 'Load, Injection Quantity & Boost',
      'Beschleunigung und Konstantfahrt': 'Acceleration & Steady Cruise',
      'Übersetzung und Verbrauch': 'Gear Ratios & Fuel Economy',
      'Wirkungsgrad und Leistungsbedarf': 'Efficiency & Power Demand',

      // Tour Step Bodies
      'Die Nockenwelle öffnet die blauen Einlassventile, während der Kolben abwärtsläuft. Der dabei entstehende Unterdruck saugt das Gemisch aus Luft (blau) und Benzin (rot) aus dem Ansaugkanal in den Zylinder.':
        'The camshaft opens the blue intake valves as the piston moves downward. The resulting vacuum draws the mixture of air (blue) and gasoline (red) from the intake port into the cylinder.',
      'Die blauen Einlassventile öffnen sich und die vorverdichtete Luft strömt in den Zylinder. Je nach Last enthält sie rückgeführtes Abgas. Der Kraftstoff folgt erst bei der Direkteinspritzung.':
        'The blue intake valves open and boosted fresh air flows into the cylinder. Depending on load, it includes recirculated exhaust gas (EGR). Fuel is not added until direct injection near TDC.',
      'Alle vier Ventile sind fest geschlossen. Der nach oben eilende Kolben komprimiert das Gasgemisch auf ein Elftel seines ursprünglichen Volumens – Temperatur und Druck steigen rasant an.':
        'All four valves are tightly closed. The rising piston compresses the trapped air-fuel charge to a fraction of its initial volume—temperature and pressure surge rapidly.',
      'Alle Ventile sind geschlossen. Der Kolben verdichtet die eingeschlossene Ladung (16,5 : 1) – dabei erhitzt sie sich auf über 700 °C, heiß genug für die Selbstzündung.':
        'All valves are closed. The piston compresses the trapped air charge at 16.5 : 1, heating it above 700 °C—hot enough for spontaneous auto-ignition.',
      'Kurz vor dem oberen Totpunkt feuert die Zündkerze einen 30.000-Volt-Funken. Die Flamme breitet sich im Gemisch aus. Der steigende Gasdruck drückt den Kolben nach unten.':
        'Just before top dead center, the spark plug fires a 30,000-volt spark. A flame front spreads across the chamber, and the soaring gas pressure drives the piston downward.',
      'Knapp vor dem oberen Totpunkt spritzt der zentrale Injektor Diesel mit Hochdruck direkt in die heiße Luft. Ganz ohne Zündfunken entzündet sich der Nebel selbst und liefert enormes Drehmoment!':
        'Just before top dead center, the central injector sprays high-pressure diesel directly into the superheated air. With no spark plug needed, the fuel mist auto-ignites and delivers massive torque!',
      'Im Röntgenblick siehst du den Gaswechsel durch den gesamten Motor: Die bronzefarbenen Auslassventile öffnen sich und der aufsteigende Kolben schiebt das heiße Abgas durch den Krümmer in den Sammler.':
        'In X-ray view, you can follow gas exchange through the entire engine: the bronze exhaust valves open and the rising piston pushes hot exhaust gases through the header into the collector.',
      'Die Auslassventile öffnen. Der aufsteigende Kolben schiebt braunes Abgas in den Krümmer. Der Sammler führt es zur Turbine.':
        'The exhaust valves open and the rising piston expels brown exhaust gas into the manifold, where the collector directs it into the turbocharger turbine.',
      'Je Bank treibt ein Zahnriemen zwei Nockenwellen mit halber Kurbeldrehzahl an. Die Nocken drücken auf die Tassenstößel und öffnen die Ventile. Die Feder schließt den Ventilteller wieder am Kegelsitz.':
        'On each bank, a toothed timing belt drives two camshafts at half crankshaft speed. The cam lobes press down on the bucket tappets to open the valves, while coil springs snap each valve head back onto its tapered seat.'
    },
    patterns: [
      // Tour step buttons & aria-labels
      [/^Schritt (\d+)$/, 'Step $1'],
      [/^Schritt (\d+) \/ (\d+)$/, 'Step $1 / $2'],

      // Disabled concept tooltip
      [
        /^(.+) ist nur als Otto-Motor verfügbar$/,
        (_, layout) => `${LAYOUT_SHORT_EN[layout] || layout} is only available as a gasoline engine`
      ],

      // Engine chip badgeLabel (33 combinations)
      [
        /^(R4|R6|Boxer-4|Boxer-6|V6|V8|W16|V16) · (Otto-Sauger|Otto-Turbo|Otto VTG-Turbo|Turbodiesel|Turbodiesel \(WG\)|Quad-Turbo|Quad-VTG|V16-Sauger)$/,
        (_, lay, con) => `${LAYOUT_SHORT_EN[lay] || lay} · ${CONCEPT_SHORT_EN[con] || con}`
      ],

      // Engine spec tag (e.g. "2,0 l · 16V")
      [/^(\d+),(\d+) l · (\d+V)$/, '$1.$2 L · $3'],

      // Engine subtitle (short 8 + full 33 combinations)
      [
        /^(\d+),(\d+) l · ([^·]+(?: · [^·]+)*?) · (Common-Rail DI · (?:Standard-Turbo|VTG-Turbo)|Saugrohreinspritzung(?: · .+)?)$/,
        (_, d1, d2, bank, tail) =>
          `${d1}.${d2} L · ${BANK_CONFIG_EN[bank] || bank} · ${FUEL_TAIL_EN[tail] || tail}`
      ],
      [
        /^(\d+),(\d+) l · (0° Reihe · DOHC \d+V|180° Boxer · DOHC \d+V|60° V-Motor · DOHC 24V|90° Crossplane V8 · DOHC 32V|W16 \(4 Bänke\) · DOHC 64V · Quad-Turbo|90° V16 · DOHC 64V · 9\.000 U\/min Sauger)$/,
        (_, d1, d2, bank) => `${d1}.${d2} L · ${BANK_CONFIG_EN[bank] || bank}`
      ],

      // 4-Stroke cylinder grid title & pills
      [/^4-Takt Live · Zündfolge (.+)$/, '4-Stroke Live · Firing Order $1'],
      [/^Zyl (\d+)$/, 'Cyl $1'],

      // Rev limiter status & Explosion banners
      [/^Drehzahlbegrenzer \(> ([\d.]+)\)$/, (_, rpm) => `Rev Limiter (> ${deNumToEn(rpm)} rpm)`],
      [/^⚠️ DREHZAHLBEGRENZER AUS · ([\d.]+) U\/min!$/, (_, rpm) => `⚠️ REV LIMITER OFF · ${deNumToEn(rpm)} rpm!`],
      [/^💥 Motorschaden bei ([\d.]+) U\/min!$/, (_, rpm) => `💥 Engine failure at ${deNumToEn(rpm)} rpm!`],

      // Telemetry readouts
      [/^([\d.]+) U\/min$/, (_, rpm) => `${deNumToEn(rpm)} rpm`],
      [/^([\d.]+) kW \(([\d.]+) PS\)$/, (_, kw, ps) => `${deNumToEn(kw)} kW (${deNumToEn(ps)} hp)`],
      [/^(\+?)(\d+),(\d+) bar$/, '$1$2.$3 bar'],
      [/^(\d+),(\d+) l\/100km$/, '$1.$2 L/100 km'],
      [/^(\d+),(\d+) l\/h$/, '$1.$2 L/h'],
      [/^(\d+)\.(\d{3}) g\/kWh$/, '$1,$2 g/kWh'],
      [
        /^momentan, (Stillstand|Konstantfahrt|beschleunigt|Schub) · ([\d,]+) l\/h$/,
        (_, mode, lph) => `instant, ${(DRIVE_MODE_EN[mode] || mode).toLowerCase()} · ${deNumToEn(lph)} L/h`
      ],

      // Gear info bar
      [
        /^(\d+)\. Gang · i = ([\d,]+) · Achse ([\d,]+) · (Stillstand|Konstantfahrt|beschleunigt|Schub)$/,
        (_, g, ratio, axle, mode) =>
          `${ordinal(g)} Gear · i = ${deNumToEn(ratio)} · Final drive ${deNumToEn(axle)} · ${DRIVE_MODE_EN[mode] || mode}`
      ],

      // Live tour bar
      [
        /^([\d.]+) km\/h · (?:(\d+)\. Gang|(N)) · (Stillstand|Konstantfahrt|beschleunigt|Schub) · ([\d,]+) (l\/100km|l\/h)$/,
        (_, spd, g, n, mode, fuel, unit) => {
          const gText = g ? `${ordinal(g)} Gear` : n;
          const uText = unit === 'l/100km' ? 'L/100 km' : 'L/h';
          return `${deNumToEn(spd)} km/h · ${gText} · ${DRIVE_MODE_EN[mode] || mode} · ${deNumToEn(fuel)} ${uText}`;
        }
      ],

      // Turbo actuator live note (VTG & Wastegate)
      [/^VTG-Leitschaufeln: (\d+) % · eng · max\. Anströmung$/, 'VTG vanes: $1% · closed · max spool'],
      [/^VTG-Leitschaufeln: (\d+) % · mittel · Regelbereich$/, 'VTG vanes: $1% · mid · regulating'],
      [/^VTG-Leitschaufeln: (\d+) % · weit · hoher Durchsatz$/, 'VTG vanes: $1% · open · high flow'],
      [/^Wastegate-Klappe: (\d+) % · geschlossen · voller Abgasstrom$/, 'Wastegate flap: $1% · closed · full exhaust flow'],
      [/^Wastegate-Klappe: (\d+) % · teilweise offen · Ladedruckregelung$/, 'Wastegate flap: $1% · partially open · boost control'],
      [/^Wastegate-Klappe: (\d+) % · weit offen · Überdruck-Bypass$/, 'Wastegate flap: $1% · wide open · overboost bypass'],

      // Drivetrain reference note
      [
        /^Beispielwerte: 6-Gang-Automatik \(4,04 … 0,69\), Achsantrieb ([\d,]+), Reifen 225\/45 R17, Kompaktklasse 1500 kg, cw·A 0,65 m²\.$/,
        (_, axle) =>
          `Reference vehicle: 6-speed automatic (4.04 … 0.69), final drive ${deNumToEn(axle)}, 225/45 R17 tires, 1,500 kg compact car, Cd·A 0.65 m².`
      ],

      // BSFC Map notes (all 27 variants)
      [
        /^Vereinfachtes Beispielkennfeld für den 8,0 l Bugatti 8,0 l W16 Quad-Turbo mit (.+), keine Messdaten\.$/,
        (_, turbo) =>
          `Simplified reference BSFC map for the Bugatti 8.0 L W16 Quad-Turbo with ${TURBO_LABEL_EN[turbo] || turbo}; not measured test data.`
      ],
      [
        /^Vereinfachtes Beispielkennfeld für den hochdrehenden 8,3 l Bugatti Tourbillon 8,3 l V16 Sauger \(bis 9\.000 U\/min\), keine Messdaten\.$/,
        'Simplified reference BSFC map for the high-revving Bugatti Tourbillon 8.3 L V16 naturally aspirated engine (up to 9,000 rpm); not measured test data.'
      ],
      [
        /^Vereinfachtes Beispielkennfeld für einen ([\d,]+) l (.+?) Turbobenziner mit (.+), keine Messdaten\.$/,
        (_, disp, lay, turbo) =>
          `Simplified reference BSFC map for a ${deNumToEn(disp)} L ${LAYOUT_FULL_EN[lay] || lay} turbocharged gasoline engine with ${TURBO_LABEL_EN[turbo] || turbo}; not measured test data.`
      ],
      [
        /^Vereinfachtes Beispielkennfeld für einen klassischen ([\d,]+) l (.+?) Saugbenziner mit Saugrohreinspritzung, keine Messdaten\.$/,
        (_, disp, lay) =>
          `Simplified reference BSFC map for a classic ${deNumToEn(disp)} L ${LAYOUT_FULL_EN[lay] || lay} naturally aspirated port-injected gasoline engine; not measured test data.`
      ],
      [
        /^Vereinfachtes Beispielkennfeld für einen ([\d,]+) l (.+?) Turbodiesel mit Common-Rail-Direkteinspritzung, keine Messdaten\.$/,
        (_, disp, lay) =>
          `Simplified reference BSFC map for a ${deNumToEn(disp)} L ${LAYOUT_FULL_EN[lay] || lay} common-rail direct-injection turbodiesel; not measured test data.`
      ],

      // Dynamic Part Names, Short Labels, Energy Stages & Specs across all layouts
      [/^Kolben & Kolbenringe \((\d+)×\)$/, 'Pistons & Piston Rings ($1×)'],
      [/^Muldenkolben & Ringe \((\d+)×\)$/, 'Bowl-in-Crown Pistons & Rings ($1×)'],
      [/^Kolben \((\d+)×\)$/, 'Pistons ($1×)'],
      [/^Pleuelstangen \((\d+)×\)$/, 'Connecting Rods ($1×)'],
      [/^Nockenwellen \((\d+)× DOHC\)$/, 'Camshafts ($1× DOHC)'],
      [/^Ventile & Ventilfedern \((\d+V)\)$/, 'Valves & Valve Springs ($1)'],
      [/^Ventile & Federn \((\d+V)\)$/, 'Valves & Springs ($1)'],
      [/^(\d+) Ventile$/, '$1 Valves'],
      [/^Zündkerzen & Hochspannung \((\d+)×\)$/, 'Spark Plugs & Ignition Coils ($1×)'],
      [/^Common-Rail-Injektoren & Glühkerzen \((\d+)×\)$/, 'Common-Rail Injectors & Glow Plugs ($1×)'],
      [
        /^🔥 Führung & Kühlung der (\d+) Zylinder \((.+)\)$/,
        (_, n, lay) => `🔥 Guiding & Cooling the ${n} Cylinders (${LAYOUT_SHORT_EN[lay] || lay})`
      ],
      [
        /^Leichtmetall-Alu · (\d+)× Kolben · Verdichtung ([\d,]+ : 1)$/,
        (_, n, cr) => `Lightweight Aluminum Alloy · ${n}× Pistons · ${deNumToEn(cr)} Compression`
      ],
      [
        /^(\d+)× Aluminium-Querstromkopf · 4 Ventile\/Zylinder \((\d+V)\)$/,
        '$1× Aluminum Crossflow Head · 4 Valves/Cylinder ($2)'
      ],
      [/^(\d+) obenliegende Wellen · (\d+) gehärtete Nocken$/, '$1 Overhead Camshafts · $2 Hardened Lobes'],
      [/^(\d+) Einlass- \+ (\d+) Auslassventile · Schraubenfedern$/, '$1 Intake + $2 Exhaust Valves · Coil Springs'],
      [/^30\.000 V Zündspule · Iridium-Elektrode · Zündfolge (.+)$/, '30,000 V Ignition Coil · Iridium Electrode · Firing Order $1'],
      [/^Bis 2\.200 bar Common-Rail · Piezo-Injektoren · Zündfolge (.+)$/, 'Up to 2,200 bar Common Rail · Piezo Injectors · Firing Order $1'],

      // Dynamic Tour Badges
      [/^180°–360° · Verdichtung ([\d,]+ : 1)$/, (_, cr) => `180°–360° · Compression ${deNumToEn(cr)}`],
      [/^180°–360° · Hohe Verdichtung ([\d,]+ : 1)$/, (_, cr) => `180°–360° · High Compression ${deNumToEn(cr)}`],
      [
        /^Synchronisation · (\d+) Ventile · (.+)$/,
        (_, v, lay) => `Synchronization · ${v} Valves · ${LAYOUT_SHORT_EN[lay] || lay}`
      ],

      // Dynamic Drive Tour Demo Paragraphs (pedal, equilibrium, gearing, map)
      [
        /^Das Pedal geht von (\d+) % auf (\d+) %\. (.+?) Das Nutzmoment steigt von ([\d.]+) Nm auf ([\d.]+) Nm\. Bei ([\d.,]+) kW Nutzleistung und ([\d.,]+) kW Fahrwiderstand beschleunigt das Auto\.$/,
        (_, l1, l2, mech, t1, t2, p1, p2) =>
          `The throttle moves from ${l1}% to ${l2}%. ${PEDAL_MECH_EN[mech] || mech} Brake torque rises from ${deNumToEn(t1)} Nm to ${deNumToEn(t2)} Nm. With ${deNumToEn(p1)} kW of net power against ${deNumToEn(p2)} kW of road load, the car accelerates.`
      ],
      [
        /^Die Luftwiderstandskraft wächst mit v²\. Ihr Leistungsbedarf wächst mit v³, jener fürs Rollen mit v\. Die Automatik schaltet hoch\. Bei ([\d.]+) km\/h im (\d+)\. Gang sind Nutzleistung \(([\d.,]+) kW\) und Fahrwiderstandsleistung \(([\d.,]+) kW\) fast gleich\. Das Auto fährt konstant weiter, bis du das Pedal verstellst\.$/,
        (_, spd, g, p1, p2) =>
          `Aerodynamic drag force grows with v²; its power demand grows with v³, while rolling resistance power grows linearly with v. The automatic transmission upshifts. At ${deNumToEn(spd)} km/h in ${ordinal(g)} gear, net engine power (${deNumToEn(p1)} kW) and road load (${deNumToEn(p2)} kW) nearly match—the car cruises at constant speed until you change the throttle.`
      ],
      [
        /^Am Drehzahlbegrenzer schafft der 1\. Gang ([\d.]+) km\/h\. Bei ([\d.]+) km\/h senken längere Gänge die Drehzahl und erhöhen die Last\. Vom (\d+)\. zum (\d+)\. Gang sinkt der spezifische Verbrauch von ([\d.]+) g\/kWh auf ([\d.]+) g\/kWh und der Streckenverbrauch von ([\d.,]+) l\/100km auf ([\d.,]+) l\/100km\.$/,
        (_, s1, s2, g1, g2, b1, b2, f1, f2) =>
          `At the rev limiter, 1st gear reaches ${deNumToEn(s1)} km/h. At ${deNumToEn(s2)} km/h, taller gears lower engine RPM and raise load. Shifting from ${ordinal(g1)} to ${ordinal(g2)} gear lowers BSFC from ${deNumToEn(b1)} g/kWh to ${deNumToEn(b2)} g/kWh and cuts fuel consumption from ${deNumToEn(f1)} L/100 km to ${deNumToEn(f2)} L/100 km.`
      ],
      [
        /^Im Optimum ist die Last hoch und der spezifische Verbrauch am niedrigsten \((.+?)\)\. Bei ([\d.]+) km\/h (.+?) \((.+?)\)\. Weil die Fahrt dort so wenig Leistung erfordert, ist der Streckenverbrauch von den drei Betriebspunkten am niedrigsten\. Zum Vergleich die Konstantfahrt bei ([\d.]+) km\/h \((.+?)\)\.$/,
        (_, mOpt, sLow, reason, mLow, sEnd, mEnd) =>
          `At the BSFC optimum, engine load is high and specific fuel consumption is lowest (${formatMetrics(mOpt)}). At ${deNumToEn(sLow)} km/h, ${LOW_SPEED_REASON_EN[reason] || reason} (${formatMetrics(mLow)}). Because cruising at low speed demands so little power, its distance fuel consumption is still the lowest of all three operating points. For comparison, steady cruise at ${deNumToEn(sEnd)} km/h (${formatMetrics(mEnd)}).`
      ]
    ]
  });
})();
