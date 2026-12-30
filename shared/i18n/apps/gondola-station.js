// English i18n dictionary for Double-Deck Funitel Gondola Station (Galzigbahn) 3D Technical Explainer
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  function enNum(s) {
    return String(s).replace(/\./g, '\x00').replace(/,/g, '.').replace(/\x00/g, ',');
  }

  window.ArcadeI18n.registerDict('gondola-station', {
    title: 'Double-Deck Funitel Gondola Station – 4 Ferris Wheels & Dual-Rope 3D · HunterJoe Arcade',
    description: 'Interactive 3D simulation & engineering visualization of a modern double-deck Funitel valley station modeled on the Galzigbahn St. Anton: dual-rope Funitel (4 parallel haul ropes), 4 vertical Ferris wheels (Ø 8.56 m), ground-floor level walk-in, 24-passenger cabins with 4× 28 kN detachable spring grips, twin bullwheel DirectDrive X-ray & 8-station guided tour.',
    exact: {
      // Topbar & Navigation
      '← 3D-Explainer': '← 3D Explainers',
      'Zurück zu den 3D-Technik-Explainer-Modellen': 'Back to 3D Technical Explainer models',
      '🚡 2-Etagen-Funitel · 4 Riesenräder 3D': '🚡 Double-Deck Funitel · 4 Ferris Wheels 3D',
      'Änderungen dieser Version anzeigen': 'View changelog for this version',
      '🌙 Blaue Stunde': '🌙 Blue Hour',
      '☀️ Alpiner Tag': '☀️ Alpine Day',
      'Zwischen Blauer Stunde (Flutlichtbetrieb) und Alpinem Sonnentag umschalten': 'Toggle between Blue Hour (floodlight operation) and Alpine Sunny Day',
      'UI Hell-/Dunkel-Modus wechseln': 'Toggle UI light/dark mode',
      'DirectDrive- & Klemmen-Audio aktivieren': 'Enable DirectDrive & grip audio',

      // Viewport, Dock & Toolbar
      'Interaktive 3D-Ansicht 2-Etagen-Gondelstation': 'Interactive 3D view of Double-Deck Gondola Station',
      'Klickbare 3D-Baugruppen-Hotspots': 'Clickable 3D component hotspots',
      'Schnittansichten und Overlays': 'Cutaway views and overlays',
      '🏛️ Glas-Station': '🏛️ Glass Station',
      '🏛️ Dach Offen': '🏛️ Open Roof',
      'Klemmen-Schnitt': 'Grip Cutaway',
      'DirectDrive-X-Ray': 'DirectDrive X-Ray',
      'Zonen v(s)': 'Zones v(s)',
      '🚡 Gondel folgen': '🚡 Follow Cabin',
      'Klickbare 3D-Hotspots ein-/ausblenden': 'Show/hide clickable 3D hotspots',
      'Kamera & Ansicht zurücksetzen (R)': 'Reset camera & view (R)',
      '◨ Vollbild': '◨ Fullscreen',
      '◧ Pult': '◧ Panel',
      'Steuerungspult ein-/ausklappen': 'Expand/collapse control panel',
      'Farblegende der aktiven Ansicht': 'Color legend for active view',
      'Geführte Technik-Tour': 'Guided Engineering Tour',

      // Bottom Bar
      '🧭 Technik-Tour (8 Stationen)': '🧭 Engineering Tour (8 Stations)',
      '🎛️ Leitstand & Diagnostik': '🎛️ Control Room & Diagnostics',
      'Ziehen: Drehen · Scroll/Pinch: Zoom · Space: Pause · Punkt (.): Einzelschritt · F: Gondel folgen': 'Drag: Orbit · Scroll/Pinch: Zoom · Space: Pause · Period (.): Single Step · F: Follow Cabin',

      // Side Panel & Mobile Drawer
      'Leitstand, Sicherheits-Demo, Live-Diagnostik und Telemetrie': 'Control room, safety demo, live diagnostics and telemetry',
      '🎛️ D-Line Leitstand & Diagnostik': '🎛️ D-Line Control Room & Diagnostics',
      'Zurück zur 3D-Ansicht': 'Back to 3D view',
      '✕ Zurück zu 3D': '✕ Back to 3D',

      // Section 01: Line Speed & Slow-Mo
      'Fahrgeschwindigkeit (0–7,0 m/s)': 'Line Speed (0–7.0 m/s)',
      '6,0 m/s (21,6 km/h)': '6.0 m/s (21.6 km/h)',
      '0,0 m/s (Sanft-Stopp)': '0.0 m/s (Soft Stop)',
      '⏹ Sanft-Stopp': '⏹ Soft Stop',
      '▶ Nennbetrieb (6,0 m/s)': '▶ Nominal Speed (6.0 m/s)',
      'Zeitlupe & Einzelschritt': 'Slow-Mo & Single Step',
      '🔇 Sound Aus': '🔇 Sound Off',
      '🔊 Sound An': '🔊 Sound On',
      'Einzelschritt +40 ms (.)': 'Single step +40 ms (.)',
      'Super-Zeitlupe 0,02× für Klemmen-Detail': 'Super slow-mo 0.02× for grip detail',
      '0,02×': '0.02×',
      '0,15×': '0.15×',
      '1,0×': '1.0×',
      '1,5×': '1.5×',

      // Section 02: Safety Fault & Emergency Stop Demo
      'Prüfstrecke & Sicherheitsbremse': 'Check Zone & Safety Brake',
      '⚠️ Klemmfehler simulieren': '⚠️ Simulate Grip Fault',
      '⏳ Fehler-Kabine läuft ein… (Abbrechen)': '⏳ Faulted cabin approaching… (Cancel)',
      '↺ Störung quittieren & Anfahren': '↺ Acknowledge Fault & Restart',
      'Lässt die nächste Kabine mit zu geringer Klemmkraft (11,4 kN < 24 kN) einlaufen → Prüfstrecke löst sofort die Bullwheel-Sicherheitsbremse aus.': 'Sends the next cabin in with insufficient clamping force (11.4 kN < 24 kN) → Check zone immediately triggers the bullwheel safety brake.',

      // Section 03: Diagnostics Tabs
      'v(s) Profil': 'v(s) Profile',
      'Klemmkraft': 'Grip Force',
      'Antrieb & Bilanz': 'Drive & Balance',
      'Live-Diagnostik Geschwindigkeitsprofil, Klemmkraft und DirectDrive-Leistungsbilanz': 'Live diagnostics for velocity profile, clamping force, and DirectDrive power balance',

      // Section 04: Live Telemetry Grid
      'Live-Telemetrie 2-Etagen-Gondelstation': 'Live telemetry for Double-Deck Gondola Station',
      'Seil & EG-Tempo': 'Rope & GF Speed',
      'DirectDrive (1.350 kW)': 'DirectDrive (1,350 kW)',
      'Doppelseil-Spannung': 'Dual-Rope Tension',
      '4× Federklemmen': '4× Spring Grips',
      'Förderleistung': 'Throughput',
      'Sicherheitsbremse': 'Safety Brake',
      'Frei / Bereit': 'Released / Ready',
      'NOTHALT AKTIV': 'E-STOP ACTIVE',
      'Bullwheel-Scheibenbremse': 'Bullwheel Disc Brake',

      // Dynamic Contextual Legends (gs-main.js)
      '0,30 m/s EG & Riesenräder': '0.30 m/s Ground Floor & Ferris Wheels',
      'Reifenförderer (a ≈ 1,35 m/s²)': 'Tire Conveyors (a ≈ 1.35 m/s²)',
      'Ein-/Auskuppelstelle': 'Coupling / Detaching Zone',
      '6,0 m/s Förderseil': '6.0 m/s Haul Rope',
      'Tellerfedern gespannt (Klemme offen)': 'Disc Springs Compressed (Grip Open)',
      '28 kN Klemmkraft (Fail-Safe zu)': '28 kN Clamping Force (Fail-Safe Closed)',
      'Klemmfehler (< 24 kN)': 'Grip Fault (< 24 kN)',
      'Kupfer-Statorwicklungen': 'Copper Stator Windings',
      'Permanentmagnet-Rotor (N/S)': 'Permanent Magnet Rotor (N/S)',
      'Drehfeld & 165-bar-Druckspeicher': 'Rotating Field & 165-bar Accumulators',

      // Tour & Hotspot Card Controls
      '🧭 Geführte Tour starten': '🧭 Start Guided Tour',
      'Tour beenden': 'End Tour',
      'Schließen': 'Close',
      '← Zurück': '← Back',
      'Weiter →': 'Next →',
      '✓ Beenden': '✓ Finish',

      // Legal Footer
      'Rechtliche Hinweise': 'Legal Notices',
      'Unabhängiges, nicht-kommerzielles Technikprojekt – genannte Markennamen gehören den jeweiligen Rechteinhabern.': 'Independent, non-commercial engineering project – mentioned trademarks belong to their respective owners.',

      // Follow-Cabin Zone Labels (specs.js ZONE_META + "Folgt #01: ..." prefix)
      'Doppelseil · Talfahrt (6,0 m/s)': 'Dual Rope · Descent (6.0 m/s)',
      'Doppel-Auskuppelstelle (4 Klemmen)': 'Dual Detach Zone (4 Grips)',
      'Verzögerungs-Reifenförderer': 'Deceleration Tire Conveyor',
      'Abwärts-Riesenrad-Paar (OG → EG)': 'Downward Ferris Wheel Pair (UF → GF)',
      'EG Ausstieg (0,30 m/s)': 'GF Unloading (0.30 m/s)',
      'EG Level Walk-In Bogen': 'GF Level Walk-In Turn',
      'EG Einstieg · Türen zu': 'GF Boarding · Doors Closing',
      'Aufwärts-Riesenrad-Paar (EG → OG)': 'Upward Ferris Wheel Pair (GF → UF)',
      'Beschleunigungs-Reifenförderer': 'Acceleration Tire Conveyor',
      'Doppel-Einkuppelstelle (4× 28 kN)': 'Dual Attach Zone (4× 28 kN)',
      'Doppel-Prüfstrecke (4 Klemmen)': 'Dual Check Zone (4 Grips)',
      'Doppelseil · Stütze 1 (6,0 m/s)': 'Dual Rope · Tower 1 (6.0 m/s)',
      'Folgt #01: Doppelseil · Talfahrt (6,0 m/s)': 'Following #01: Dual Rope · Descent (6.0 m/s)',
      'Folgt #01: Doppel-Auskuppelstelle (4 Klemmen)': 'Following #01: Dual Detach Zone (4 Grips)',
      'Folgt #01: Verzögerungs-Reifenförderer': 'Following #01: Deceleration Tire Conveyor',
      'Folgt #01: Abwärts-Riesenrad-Paar (OG → EG)': 'Following #01: Downward Ferris Wheel Pair (UF → GF)',
      'Folgt #01: EG Ausstieg (0,30 m/s)': 'Following #01: GF Unloading (0.30 m/s)',
      'Folgt #01: EG Level Walk-In Bogen': 'Following #01: GF Level Walk-In Turn',
      'Folgt #01: EG Einstieg · Türen zu': 'Following #01: GF Boarding · Doors Closing',
      'Folgt #01: Aufwärts-Riesenrad-Paar (EG → OG)': 'Following #01: Upward Ferris Wheel Pair (GF → UF)',
      'Folgt #01: Beschleunigungs-Reifenförderer': 'Following #01: Acceleration Tire Conveyor',
      'Folgt #01: Doppel-Einkuppelstelle (4× 28 kN)': 'Following #01: Dual Attach Zone (4× 28 kN)',
      'Folgt #01: Doppel-Prüfstrecke (4 Klemmen)': 'Following #01: Dual Check Zone (4 Grips)',
      'Folgt #01: Doppelseil · Stütze 1 (6,0 m/s)': 'Following #01: Dual Rope · Tower 1 (6.0 m/s)',

      // 10 Clickable 3D Component Hotspots (gs-data.js)
      // #1
      'EG Level Walk-In (0,30 m/s)': 'Ground-Floor Level Walk-In (0.30 m/s)',
      'Ebenerdiger Einstieg ohne Treppen in die 24er-Funitel-Kabinen: automatische Schiebetüren & Glas-Zugangsschranken bei 0,30 m/s Schleichfahrt.': 'Step-free, level walk-in boarding into the 24-passenger Funitel cabins: automatic sliding doors & glass access gates at a 0.30 m/s crawl speed.',
      // #2
      'Aufwärts-Riesenrad-Paar (2× Ø 8,5 m)': 'Upward Ferris Wheel Pair (2× Ø 8.5 m)',
      'Ein Zwillingspaar aus 2 parallelen Vertikal-Riesenrädern greift jede Funitel-Kabine beidseitig und hebt sie über 7 Höhenmeter absolut kippfrei ins OG.': 'A twin pair of parallel vertical Ferris wheels engages each Funitel cabin on both sides and lifts it 7 meters vertically to the upper level without any tilting.',
      // #3
      'Abwärts-Riesenrad-Paar (2× Ø 8,5 m)': 'Downward Ferris Wheel Pair (2× Ø 8.5 m)',
      'Das zweite Zwillingspaar (insgesamt 4 Riesenräder!) senkt die ankommenden 24er-Kabinen auf beiden Gehänge-Seiten gleichzeitig ins EG ab.': 'The second twin pair (4 giant Ferris wheels in total!) lowers incoming 24-passenger cabins smoothly down to ground level on both hanger arms simultaneously.',
      // #4
      'Doppel-Reifenförderer (Beschleuniger)': 'Dual Tire Conveyor (Accelerator)',
      'Doppelseitige Gummireifen-Reihen mit gestuften Keilriemen beschleunigen die Funitel-Kabine ruckfrei von 0,30 m/s auf exakt 6,0 m/s (Δv = 0).': 'Dual-side rows of rubber friction tires driven by stepped V-belts accelerate the Funitel cabin smoothly from 0.30 m/s to exactly 6.0 m/s (Δv = 0).',
      // #5
      'Doppel-Einkuppelstelle (4× 28 kN)': 'Dual Coupling Ramp (4× 28 kN)',
      'Zwei parallele Kuppelrampen öffnen gleichzeitig alle 4 Federklemmen (2 je Förderseil) – beim Verlassen schnappen sie mit 4 × 28 kN = 112 kN fail-safe ums Doppelseil.': 'Two parallel cam ramps open all 4 detachable spring grips simultaneously (2 per haul rope)—upon exit, they snap shut fail-safe around both ropes with 4 × 28 kN = 112 kN.',
      // #6
      'Doppel-Prüfstrecke & Sicherheitssensor': 'Dual Check Zone & Safety Sensor',
      'Prüft beide Parallelseile und alle 4 Klemmen jeder Kabine auf Seillage & Klemmkraft (24–32 kN je Klemme). Bei Fehler löst sofort die Sicherheitsbremse aus!': 'Inspects both parallel haul ropes and all 4 grips of every cabin for rope seating & clamping force (24–32 kN per grip). Any fault triggers the safety brake immediately!',
      // #7
      'Doppel-Antriebsscheibe & DirectDrive': 'Twin Bullwheels & DirectDrive',
      'Zwei koaxiale Ø-5,9-m-Bullwheels treiben das Funitel-Doppelseil direkt über einen getriebelosen 1.350-kW-Synchronmotor (540.000 Nm) an.': 'Two coaxial Ø 5.9 m bullwheels drive the dual-rope Funitel directly via a gearless 1,350 kW synchronous motor (540,000 Nm peak torque).',
      // #8
      'Hydraulische Doppelseil-Spannung (640 kN)': 'Hydraulic Dual-Rope Tensioning (640 kN)',
      'Zwei Hochdruck-Hydraulikzylinder mit Druckspeichern verschieben den Spannwagen und halten die Zugkraft beider Parallelseile bei ~640 kN konstant.': 'Two high-pressure hydraulic cylinders with nitrogen accumulators shift the tensioning carriage and hold tension on both parallel ropes constant at ~640 kN.',
      // #9
      'Funitel-Stütze 1 (4×12 = 48 Rollen)': 'Funitel Tower 1 (4×12 = 48 Sheaves)',
      'Extra breites Funitel-Querhaupt mit 4 gewippten 12er-Rollenbatterien (48 Tragrollen) für alle 4 parallelen Stahlseile – sturmsicher bis 100 km/h!': 'Extra-wide Funitel crossarm carrying four rocking 12-sheave batteries (48 support sheaves) for all 4 parallel steel haul ropes—wind-stable up to 100 km/h!',
      // #10
      '24er-Funitel-Kabine (Doppelgehänge)': '24-Passenger Funitel Cabin (Twin Hanger)',
      'Klassische blaue Arlberg-Funitel-Kabine für 24 Personen mit breitem Doppelgehänge und 4 Federklemmen auf zwei parallelen Förderseilen.': 'Signature cobalt-blue Arlberg Funitel cabin for 24 passengers with a wide twin hanger arm and 4 detachable spring grips riding on two parallel haul ropes.',

      // 8-Station Guided Engineering Tour (gs-data.js)
      // Station 1
      'Galzigbahn-Prinzip: 2-Etagen-Funitel': 'The Galzigbahn Principle: Double-Deck Funitel',
      'Level Walk-In im EG · Doppelseil & 4 Riesenräder im OG': 'Ground-Floor Level Walk-In · Dual-Rope & 4 Ferris Wheels Upstairs',
      'Die weltberühmte Galzigbahn in St. Anton ist keine gewöhnliche Einseilbahn, sondern ein hochwindstabiles Doppelseil-Funitel: Jede 24er-Kabine hängt an zwei weit auseinander liegenden parallelen Förderseilen. Im Erdgeschoss (0 m) steigen Wintersportler barrierefrei bei 0,30 m/s ein, während 7 m höher im gläsernen Maschinenraum die Doppelseil-Technik arbeitet.': 'The world-famous Galzigbahn in St. Anton is no ordinary mono-cable gondola, but a high-wind-stability dual-rope Funitel: each 24-passenger cabin hangs from two widely spaced parallel haul ropes. On the ground floor (0 m), skiers board step-free at 0.30 m/s while the dual-rope machinery runs 7 m higher inside the glass upper hall.',

      // Station 2
      'Die 4 gigantischen Vertikal-Riesenräder': 'The 4 Giant Vertical Ferris Wheels',
      '2 Zwillingspaare (4× Ø 8,56 m) · 7 m Hub · Beidseitig geführt': '2 Twin Pairs (4× Ø 8.56 m) · 7 m Lift · Dual-Sided Guidance',
      'Weil eine Funitel-Kabine zwei parallele Gehängearme (links und rechts für beide Förderseile) besitzt, braucht jede Fahrbahn ein Zwillingspaar aus zwei Riesenrädern – insgesamt also 4 riesige Vertikal-Riesenräder! Das Abwärts-Paar senkt ankommende Kabinen auf beiden Seiten gleichzeitig ins EG ab, das Aufwärts-Paar hebt besetzte Kabinen absolut kippfrei und waagerecht wieder ins OG.': 'Because a Funitel cabin has two parallel hanger arms (left and right for the twin haul ropes), each side requires a twin pair of Ferris wheels—4 giant vertical Ferris wheels in total! The downward pair lowers incoming cabins to ground level on both sides simultaneously, while the upward pair lifts boarded cabins completely level and tilt-free back to the upper deck.',

      // Station 3
      'Doppelseitige Reifenförderer': 'Dual-Side Tire Conveyors',
      '80 gestufte Gummiräder · 0,30 → 6,0 m/s (a ≈ 1,35 m/s²)': '80 Stepped Rubber Tires · 0.30 → 6.0 m/s (a ≈ 1.35 m/s²)',
      'Auf beiden parallelen Laufschienen der Funitel-Kabine greifen jeweils 20 Gummireifen mit gestuften Keilriemen-Übersetzungen (im Zonen-Overlay orange markiert). Sie beschleunigen die schwere 24er-Kabine ruckfrei auf exakt 6,0 m/s (21,6 km/h), sodass an beiden Förderseilen exakt 0,00 m/s Relativgeschwindigkeit herrscht.': 'Along both parallel running rails of the Funitel cabin, 20 rubber friction tires per rail with stepped V-belt drive ratios (highlighted orange in the zone overlay) smoothly accelerate the heavy 24-passenger cabin to exactly 6.0 m/s (21.6 km/h), matching both haul ropes with 0.00 m/s relative speed.',

      // Station 4
      'Doppelseil-Einkuppeln (4× 28 kN = 112 kN)': 'Dual-Rope Coupling (4× 28 kN = 112 kN)',
      '2×2 Federklemmen pro Kabine · Parallele Kuppelrampen · Fail-Safe': '2×2 Spring Grips per Cabin · Parallel Cam Ramps · Fail-Safe',
      'Jede Funitel-Kabine trägt insgesamt 4 kuppelbare Federklemmen: zwei hintereinander auf dem inneren und zwei auf dem äußeren Förderseil! Zwei parallele gelbe Kuppelrampen drücken alle vier Tellerfederpakete (orange) gleichzeitig auf. Sobald beide 54-mm-Seile sauber im Maul liegen, schnappen alle 4 Backen mechanisch fail-safe mit zusammen 112 kN Klemmkraft zu.': 'Every Funitel cabin carries 4 detachable spring grips in total: two in tandem on the inner haul rope and two on the outer haul rope! Two parallel yellow cam ramps compress all four disc-spring stacks (orange) at once. As soon as both 54 mm ropes seat cleanly inside the jaws, all 4 grips snap closed mechanically fail-safe with 112 kN combined clamping force.',

      // Station 5
      'Doppel-Prüfstrecke & Sicherheitsbremse': 'Dual Check Zone & Safety Brake',
      'Überwachung beider Seile & aller 4 Klemmen (24–32 kN)': 'Monitoring Both Ropes & All 4 Grips (24–32 kN)',
      'Direkt nach dem Einhängen durchläuft die Kabine das breite Doppel-Prüfportal über beiden Förderseilen. Sensoren messen Seillage und Federkraft jeder einzelnen Klemme in Millisekunden (grüner Blitz). Weicht auch nur eine Klemme unter 24 kN ab (teste „Klemmfehler simulieren“!), stoppt die Sicherheitsbremse an der Antriebsscheibe die gesamte Bahn sofort.': 'Immediately after coupling, the cabin passes through the wide dual check-zone portal spanning both haul ropes. Sensors verify rope position and spring force on every single grip within milliseconds (green flash). If even one grip drops below 24 kN (try “Simulate Grip Fault”!), the bullwheel safety brake halts the entire ropeway immediately.',

      // Station 6
      '2× Ø 5,9 m Bullwheels koaxial · 1.350 kW · 540.000 Nm': '2× Ø 5.9 m Coaxial Bullwheels · 1,350 kW · 540,000 Nm',
      'Im X-Ray-Schnitt zeigt sich der Funitel-Doppelantrieb: Zwei koaxial übereinander sitzende Ø-5,9-m-Antriebsscheiben auf einer gemeinsamen DirectDrive-Welle bewegen das innere und das über rote Ablenkscheiben herangeführte äußere Förderseil absolut synchron – ohne Getriebe, mit Permanentmagnet-Rotor, Kupfer-Stator und vier direkten Scheibenbremsen.': 'X-ray mode reveals the twin Funitel drive: two coaxial Ø 5.9 m bullwheels stacked on a single DirectDrive shaft drive the inner haul rope and the outer rope (routed via red deflection sheaves) in perfect synchronization—completely gearless, with a permanent-magnet rotor, copper stator, and four direct disc brakes.',

      // Station 7
      'Hydraulische Doppelseil-Spannung': 'Hydraulic Dual-Rope Tensioning',
      '640 kN Gesamtzugkraft · Spannwagen & Stickstoff-Druckspeicher': '640 kN Total Tension · Tension Carriage & Nitrogen Accumulators',
      'Um beide parallel laufenden 54-mm-Stahlseile bei Vollbesetzung (bis zu 24 Personen pro Kabine!), Windlast und Temperaturwechseln straff zu halten, ruht das komplette Doppel-Bullwheel samt DirectDrive auf einem hydraulischen Spannwagen mit ~640 kN Zugkraft und 175-bar-Druckspeichern.': 'To keep both parallel 54 mm steel haul ropes taut under full load (up to 24 passengers per cabin!), wind gusts, and temperature swings, the entire twin bullwheel and DirectDrive assembly rides on a hydraulic tensioning carriage delivering ~640 kN pull force via 175-bar nitrogen accumulators.',

      // Station 8
      'Funitel-Ausfahrt & Stütze 1 (48 Rollen)': 'Funitel Departure & Tower 1 (48 Sheaves)',
      '4 parallele Förderseile · 4×12 Tragrollen · Sturmstabil bis 100 km/h': '4 Parallel Haul Ropes · 4×12 Support Sheaves · Wind-Stable to 100 km/h',
      'Auf der Strecke zeigt das Funitel seinen größten Trumpf am stürmischen Arlberg: Durch den breiten Abstand der beiden parallelen Förderseile und das steife Doppelgehänge können die 24er-Kabinen selbst bei 100 km/h Seitenwind kaum pendeln. An Stütze 1 tragen vier gewippte 12er-Rollenbatterien (48 Rollen!) alle vier parallelen Stahlseile bergwärts.': 'Out on the line, the Funitel plays its strongest card on the windswept Arlberg: thanks to the wide spacing between the two parallel haul ropes and the rigid twin hanger, the 24-passenger cabins barely sway even in 100 km/h crosswinds. At Tower 1, four rocking 12-sheave batteries (48 sheaves!) support all four parallel steel haul ropes uphill.',

      // Diagnostics SVG labels (for completeness if SVG text translation is enabled)
      'v(s) Stationsprofil · live alle Kabinen': 'v(s) Station Profile · All Cabins Live',
      'Verzög.': 'Decel.',
      'Riesenräder & EG (0,3 m/s)': 'Ferris Wheels & GF (0.3 m/s)',
      'Beschl.': 'Accel.',
      'Seil': 'Rope',
      '24–32 kN SOLL': '24–32 kN TARGET',
      'Kuppelrampe (offen)': 'Cam Ramp (open)',
      'Relativgeschw. beim Einhängen:': 'Relative speed at coupling:',
      'DirectDrive Leistung': 'DirectDrive Power',
      'Antriebsmoment': 'Drive Torque',
      'Doppelseil-Zugkraft': 'Dual-Rope Tension',
      'Förderleistung (24er)': 'Throughput (24-pax)',
      'Gelüftet (Frei)': 'Released (Free)',
      'Funitel DirectDrive 1.350 kW & Bilanz': 'Funitel DirectDrive 1,350 kW & Balance'
    },
    patterns: [
      // Hotspot card badge
      [/^Baugruppe #(\d+)$/, 'Component #$1'],

      // Safety fault banners (gs-physics.js)
      [/^Kabine #(\d+) – Seillage & Klemmkraftfehler \(11,4 kN < 24 kN\) im Zulauf$/, 'Cabin #$1 – Rope Position & Clamping Force Fault (11.4 kN < 24 kN) Approaching'],
      [/^NOTHALT! Kabine #(\d+) · Klemmkraft 11,4 kN \(Soll: 24–32 kN\) · Sicherheitsbremse aktiv$/, 'EMERGENCY STOP! Cabin #$1 · Clamping Force 11.4 kN (Target: 24–32 kN) · Safety Brake Engaged'],

      // Telemetry & Slider dynamic readouts (gs-main.js)
      [/^(\d+),(\d+) m\/s \((\d+),(\d+) km\/h\)$/, '$1.$2 m/s ($3.$4 km/h)'],
      [/^(\d+),(\d+) m\/s$/, '$1.$2 m/s'],
      [/^([\d.,]+) km\/h · EG ([\d.,]+) m\/s$/, (_, kmh, eg) => `${enNum(kmh)} km/h · GF ${enNum(eg)} m/s`],
      [/^(\d+)\.(\d{3}) kW$/, '$1,$2 kW'],
      [/^([\d.,]+) kNm · ([\d.,]+) U\/min$/, (_, tq, rpm) => `${enNum(tq)} kNm · ${enNum(rpm)} RPM`],
      [/^([\d.,]+) bar · 2× Seilspannung$/, (_, b) => `${enNum(b)} bar · 2× Rope Tension`],
      [/^4× (\d+),(\d+) kN$/, '4× $1.$2 kN'],
      [/^Kabine #(\d+) · Σ ([\d.,]+) kN · Δv ([\d.,]+)$/, (_, num, sum, dv) => `Cabin #${num} · Σ ${enNum(sum)} kN · Δv ${enNum(dv)}`],
      [/^([\d.,]+) P\/h$/, (_, c) => `${enNum(c)} pph`],
      [/^24er-Funitel · Folge ([\d.,]+ s|–)$/, (_, hw) => `24-Pax Funitel · Headway ${hw === '–' ? '–' : enNum(hw)}`],

      // Diagnostics SVG dynamic patterns
      [/^Federklemme #(\d+) · Prüftoleranz$/, 'Spring Grip #$1 · Check Tolerance'],
      [/^ALARM: (\d+),(\d+) kN \(< 24 kN\)$/, 'ALARM: $1.$2 kN (< 24 kN)'],
      [/^OK: (\d+),(\d+) kN · Δv = (\d+),(\d+) m\/s$/, 'OK: $1.$2 kN · Δv = $3.$4 m/s'],
      [/^([\d.,]+) % AKTIV$/, (_, p) => `${enNum(p)}% ACTIVE`],
      [/^([\d.,]+) U\/min · Folgezeit ([\d.,]+ s|–)$/, (_, rpm, hw) => `${enNum(rpm)} RPM · Headway ${hw === '–' ? '–' : enNum(hw)}`]
    ]
  });
})();
