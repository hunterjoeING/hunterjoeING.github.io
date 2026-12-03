# Union Pacific Big Boy 4014 – Interaktiver 3D-Technik-Explainer (`games/big-boy/`)

## Überblick

Interaktive Three.js-3D-Simulation und Technik-Visualisierung der **Union Pacific Big Boy (Class 4000 / Betriebsnummer 4014)** – der legendären 4-8-8-4-Gelenkdampflokomotive (`(2'D)D2' h4`, „Simple Articulated“) für HunterJoe Arcade. Komplett prozedural modelliert ohne externe 3D-Modelle oder Bilddateien.

## Modulübersicht

| Datei | Aufgabe |
| :--- | :--- |
| `specs.js` | **Single Source of Truth** für alle Maße (1 Einheit = 1 Meter), Achsstände (4-8-8-4, 68"-Boxpok-Räder Ø 1,727 m), Z-Ebenen-Staffelung (kollisionsfreie Trennung von Rahmen, Rädern, Kuppelstangen, Treibstange & Steuerung), Drehzapfen (`hingeX = -0,70 m`), 4 identische Frischdampfzylinder (Ø 603 × 813 mm), Walschaerts-Abmessungen und Dampf-/Kesseldaten (20,7 bar, 395 °C) |
| `bb-kinematics.js` | Exakter mathematischer Kinematik-Solver (ohne Three.js-Abhängigkeit, direkt per Node testbar): Schubkurbel, 4-achsige Kuppelstangen, 90°-Kurbelversatz (Quartering), vollständige außenliegende Walschaerts-/Heusinger-Steuerung mit Kreis-Kreis-Schnitt für die Schwinge, beweglichem Kulissenstein, Voreilhebel (Inneneinströmung) & Schieberphasen sowie 20°-Kurvenfahrt-Artikulation (`R = 87,3 m`) inkl. Kugel-/Schiebegelenk-Dampfrohren |
| `bb-physics.js` | Echtzeit-Thermodynamik & Leistungsmodell: Zylinder-Indikatordruck `p(θ, Cut-Off)` für Vorder- & Hinterkammer, p-V-Schleife & IMEP, Zugkraft bis 602 kN, indizierte Leistung bis ~6.300 PS, Dampf-/Kohleverbrauch, Saugzug-Regelkreis (Doppel-Blasrohr ↔ Feuerbüchse ↔ Stoker) sowie unabhängige Vorder-/Hinter-Triebwerksphasen (synchron vs. asynchroner 8-Schlag-Auspuff) |
| `bb-model.js` | Montiert Hinterrahmen, schwenkbares Vordertriebwerk, Laufgestelle, Kessel und Tender. Überträgt die Solver-Pose in die lokalen Baugruppen und die gemeinsamen Rad- und Stangeninstanzen. Projiziert bewegliche Hotspot-Anker aus dem Vorderrahmen. |
| `bb-geometry.js` | Drehprofile, gebogene Rohre, ausgeschnittene Platten, Zusammenfassen starrer Geometrien und Instanzmatrizen für bewegliche Teile. Maße in Metern. |
| `bb-shells.js` | Fasst starre Außenbleche mit gleichem Material, gleicher Hotspot-ID und gleichem Verhalten im Schnitt und im Röntgenmodus zusammen. |
| `bb-textures.js` / `bb-lettering.js` | Canvas-Texturen für Lack, Graphit, Stahl, Gleisbett, Glut und Partikel. Die Beschriftungsmodule zeichnen Führerhausnummer, X4014-Nummernkästen, UP-Schild und Tenderanschrift. |
| `bb-materials.js` | Geteilte PBR-Materialien für seidenmatten Kessellack, Graphitmantel, geölte Stangen, Glas und Radreifen sowie die Schnitt- und Thermomaterialien. |
| `bb-model-chassis.js` / `bb-model-rods.js` | Rahmen, Aufhängung und Kreuzkopfgleitbahnen beider Triebwerke. Geschmiedete Stangen mit Flanschen, Zapfen und Augen bewegen sich zwischen den Solver-Punkten. Bei veränderlichem Abstand skaliert nur der Steg in Längsrichtung. |
| `bb-model-wheels.js` | Boxpok-Gusskörper mit durchbrochenen Taschen, Gegengewicht, profiliertem Radreifen und weißer Außenflanke. Speichenräder, Achslager und Blattfedern für Laufgestelle und Tender. |
| `bb-model-cylinders.js` | Zylinderguss, Sattel, Ein- und Ausströmkrümmer, verschraubte Deckel, Stopfbuchsen und Ablasshähne. Der rechte Längsschnitt zeigt Schieber, Kolben, Ringe und druckabhängig gefärbte Kammern. |
| `bb-model-boiler.js` | Kessel- und Feuerbüchsenhüllen, Rohrwände, Heizrohre, Überhitzer, Wasseroberfläche, Rost, Stoker und Doppelblasrohr. Die Kugel- und Schiebegelenkleitungen verbinden die beweglichen Anschlüsse. |
| `bb-model-fittings.js` | Profilierte Sand- und Dampfdome, zwei offene Schlote, Generator, Vorwärmer, Pfeife, Sicherheitsventile, Laufblechstützen, Behälter, Sand-, Luft- und Speiseleitungen. |
| `bb-model-front.js` | Rauchkammertür, Handrad, Spitzenlicht, Glocke, Nummernkästen und Wappen am Kessel. Pumpenschutz, Geländer, geschlitzter Gusspilot und Kupplung sitzen auf dem Vorderrahmen. |
| `bb-model-cab.js` | Gewölbtes Dach mit Überstand, Rinnen und Lüfter, tiefe Fensterrahmen, zurückgesetzte Frontscheiben neben der Kesselrückwand, Schiebescheiben, Windabweiser, Rückdurchgang, Bedienstand, Tritte und Griffstangen. |
| `bb-model-tender.js` | Centipede-Kohletender mit Schüttgutoberfläche, einzelnen Kohlestücken, Bunkerförderschnecke, Wasserdeck, Luken, Leitern, Rücklichtern, Kupplung und Übergang. Der Kesselschnitt öffnet die rechte Tenderhälfte. |
| `bb-backhead.js` / `bb-firebox.js` | Stehkesselrückwand mit Feuertür, Skalen, Wasserständen, Regler, Umsteuerung und Bremsventil. Der Längsschnitt nimmt die nahe Seitenwand vollständig weg und legt Krümmung und Stirnflächen der Schamotte in einer entlang der Fugen gestuften Schnittkante frei. Vier zur Bogenunterseite tangentiale Wasserrohre tragen die versetzten Steinlagen. Rost und Feuerbüchsenstoker liegen darunter. |
| `bb-drawgear.js` / `bb-fuel.js` | Bolzen und Zugtaschen an beiden Rahmen, längenveränderliche Zugstange, Fallblech, Schlauchkupplungen und gelenkiges Förderrohr. Geschlossener Kohlekörper mit eigener körniger Schnittfläche, schrägem Bunkerboden, Trog und gewendelten Stahlflügeln. |
| `bb-route.js` / `bb-desert.js` | In Bogenlänge vermessene Strecke mit glatten Krümmungsübergängen, mitfahrendem Koordinatensystem und signiertem Wegzähler. Sand, geschichtete Tafelberge, Felsnadeln, Kakteen und Salbeibüsche folgen festen Weltkoordinaten. |
| `bb-terrain.js` | Recycelt vermessene Geländestreifen für Dämme, Einschnitte, trockene Rinnen und Flusstal. Landschaft, Uferbewuchs und Orbitkamera verwenden dieselbe Höhenabtastung. |
| `bb-wayside.js` | Verankert Stahlfachwerkbrücke, Pfeiler, Flussufer und Wasserfläche im Tal. Auf der zweiten Geraden liegen Weiche, Nebengleis mit Prellbock und Wasserturm mit Ausleger. |
| `bb-lights.js` | Schaltet den zweistufigen Scheinwerferkegel, Aschkastenschlitze und Leuchtflächen. Ein gemeinsames Mesh zeichnet die Lichthöfe von Stirnlampe, Markern, Führerhaus und Tender. Die Tenderlichter folgen der Wagenmatrix. Schienen, Schwellen, Schotter und Gelände berechnen den örtlichen Lichtfleck auf ihrer Oberfläche. |
| `bb-settings.js` / `bb-settings.css` / `bb-ao.js` | Grafikmenü mit gespeichertem AO-Level, Schatten und gemessenen FPS. Opake Szene und Kontaktschatten werden vor Glas, Partikeln und Schnittflächen gerendert. |
| `vendor/three-0.170.0-addons/` | Lokale Three-Ergänzungen für GTAO. Enthält `postprocessing/GTAOPass.js`, `shaders/GTAOShader.js`, `shaders/PoissonDenoiseShader.js`, `math/SimplexNoise.js` und die MIT-Lizenz. |
| `bb-track.js` | Verformbares Schotterbett, Schienen mit Fuß, Steg und Kopf sowie instanzierte Schwellen, Unterlagsplatten und Schienennägel. Rollenprüfstand und mitlaufende Strecke. |
| `bb-particles.js` / `bb-puffs.js` | Getrennte Auspuffstöße, Zylinderhähne, Sicherheitsventile, Funken und vier Thermodynamikkreise. Rauch und Funken nutzen je einen instanzierten Satz kamerazugewandter Flächen. |
| `bb-pv-chart.js` | Live-SVG-Renderer für das p-V-Indikatordiagramm (0–22 bar über Kolbenhub) mit farbigen Phasen (Füllung, Expansion, Auslass, Kompression), synchronisiertem Kolben-Marker und einblendbarer Referenz-Geisterkurve (75 % Anfahrfüllung vs. 25 % „Hooking Up“-Marschfüllung) |
| `bb-audio.js` | Prozeduraler Web-Audio-Synthesizer (standardmäßig stumm): zweistimmige, auslass-synchrone Dampfschläge (vorderes/hinteres Triebwerk inkl. 8-Schlag-Schwebung), Saugzug-Kesselrauschen und 5-Klang-Big-Boy-Dampfpfeife |
| `bb-data.js` | 8 geführte Technik-Tour-Stationen (Kameraflüge, automatische Schnitte/Zeitlupe/Kurvenfahrt, deutsche Ingenieur-Fachtexte) sowie 10 klickbare 3D-Baugruppen-Hotspots |
| `bb-main.js` | Verknüpft Simulation, Telemetrie, Audio, p-V-Diagramm, acht Tourstationen, Ansichtsmodi und Debug-Hook. |
| `bb-studio.js` / `bb-quality.js` | Orbit-Kamera, Studioleuchten, PMREM-Umgebung, ACES, Schatten und Hell-/Dunkelumschaltung. Zwei gerichtete Leuchten und zwei nur in die Umgebungstextur eingerechnete Lichtflächen zeichnen Glanzkanten auf Lack, Rohren und Glas. Bloom kommt auf stärkerer Hardware bei Schnitt, X-Ray oder Thermo hinzu. |
| `bb-output.js` | Richtungsabhängige Kantenglättung aus den Nachbarpixeln des einfach abgetasteten HDR-Bildes. Ein Vollbilddreieck übernimmt zugleich ACES und die sRGB-Ausgabe. |
| `bb-camera.js` | Kameraflüge, anklickbare Baugruppen, Raycasting und Projektion der zehn Hotspots. Im Einschnitt prüft die Orbitkamera die Sichtlinie zu den Rädern und hebt den Blick für die Dauer der Verdeckung über die Böschung. |
| `index.html` / `styles.css` | Responsives Studio-Layout (einklappbare Desktop-Sidebar + mobiler Drawer), Meta-CSP & lokale Three.js-Importmap |
| `tests/big-boy.test.mjs` | Automatisierte Node-Testsuite für Z-Ebenen-Abstände, Stangenlängen-Invarianz über 360° & alle Füllungen, 90°-Versatz, Walschaerts-Steuerzeiten, 87,3-m-Kurven-Artikulation und Thermodynamik/p-V-Plausibilität |
| `tests/index.js` / `tests/importmap.mjs` / `tests/model-fixture.mjs` | Einstieg für `node --test games/big-boy/tests/`. Die Tests laden dieselbe lokale Three-Version wie die Seite und ersetzen nur die Canvas-Zeichenoperationen. |
| `tests/geometry.test.mjs` | Prüft Tenderabmessung und -achsfolge, Kurvenlauf und Drehrichtung, reale Rad- und Schienenoberflächen, Gelenk- und Instanzpositionen, Sattelkontakt, freie Sicht durch die zurückgesetzten Frontfenster, Schnittumschaltung sowie das Geometriebudget mit und ohne neuen Schattenpass. |
| `tests/landscape.test.mjs` | Misst Gelände und Vegetationshöhe, offenen Brückenquerschnitt, Schienen- und Schwellenauflage, abzweigendes Gleis und Lichtumschaltung an der erzeugten Geometrie. |
| `tests/route.test.mjs`, `tests/settings.test.mjs`, `tests/ao.test.mjs` | Stetigkeit und Radweg, Menü/Persistenz/FPS sowie AO-Ebenen, Renderziele und Freigabe der GPU-Ressourcen. Die Geometrietests prüfen zusätzlich Federbügel, Zugstangenbolzen, Kohlequerschnitt und ortsfeste Schwellen und Felsen beim Abschnittswechsel. |

## Fahrwerk und Sichtmodi

Der Tenderkörper folgt der Tangente an der mittleren seiner fünf hinteren Achsen. Kleine Querbewegungen der Achsen gleichen die Krümmung aus. Das zweiachsige Vorderdrehgestell richtet sich separat an seiner Gleisstation aus. Übergangsblech, Zugstange, Förderschaft und Schläuche verbinden die Endpunkte an Lok und Tender auch während des Einschwenkens. Die Winkeländerung der Tenderräder ergibt sich aus dem vorzeichenbehafteten Fahrweg geteilt durch den Laufradius.

Die Außenansicht teilt Geometrien der beiden Triebwerke und fasst Gleichteile nach Material zusammen. Der Kesselschnitt entfernt die rechte Hülle, die lokale Schnittebene des Tenders dreht sich mit seinem Körper. Im X-Ray-Modus stehen die Außenmaterialien für die Rückkehr zur Außenansicht bereit. Die aktuelle Zahl der Zeichenaufrufe und Dreiecke pro Bild liefert `window.__BIG_BOY__.renderStats`.

Die Kurven ergeben sich aus der Strecke. Die Stationen zum Gelenkfahrwerk und zu den Kugelgelenkrohren versetzen die Lok in einen Bogen. Der frühere Kurven-Umschalter entfällt. Alle Sichtmodi benutzen denselben Fahrweg. Pro Simulationsschritt kommen `speedMs × simDt` Meter hinzu, beim Fahren mit `simDt = dt × timeScale`. Auch bei langen sichtbaren Frames zählt die tatsächliche Zeit zwischen den Bildern. Nach einem Tabwechsel beginnt das Zeitintervall neu. Das entspricht dem Winkelweg der hinteren Treibräder. Das separat simulierte Schleudern des Vordertriebwerks im 8-Schlag-Modus bleibt sichtbar. Ein Einzelschritt führt genau 0,035 Simulationssekunden aus. In Pause und bei 0 km/h ruhen Strecke und beide Förderschnecken. Auf dem Prüfstand folgen die Rollen den Achsen. Zwischen den äußeren Treibachsen öffnet sich die Grube im Gleisbett, die Landschaft hält ihre aktuelle Position.

Der Zug bleibt im lokalen Koordinatensystem des Hintertriebwerks. Schwellen, Schienen, Sandmaserung und Pflanzen besitzen feste Stationen bzw. Weltkoordinaten. Der Austausch entfernter Abschnitte erfolgt auch bei Rückwärtsfahrt auf ganzen Schwellen- bzw. Landschaftsabschnitten. Der Gleisanker wird direkt an seiner vermessenen Station ausgewertet. Periodennummer und lokale Station verwenden denselben gerundeten Rest, damit das Gleis an Meter 0 durchläuft. Die Schnittfläche der Kohle folgt der örtlichen Tenderhälfte. Im Führerhaus öffnen sich im Kesselschnitt zugleich die Seitenwand und die zugehörige Dachhälfte.

Mit **💡 Licht** wechselt die Außenansicht im hellen Design zur Abenddämmerung und im dunklen Design zur Nacht. Loklaternen, Nummernkästen, Führerhaus und Aschkasten leuchten. Der 49 m lange Kegel sitzt auf der starren Rauchkammertür. Seine Achse neigt sich um 8,3° und trifft das Gleis rund 21 m vor der Lampe. Schwellen und Schotter nehmen warmes Streulicht auf, die Schienenköpfe einen helleren Reflex. Im hellen Design liegt die Sonnenscheibe knapp über dem Horizont unter einem blauvioletten Himmel. Kühles Streulicht erhält die Zeichnung im Sand. Gelände und Himmel werden nach der opaken Lok gezeichnet. Der Tiefenpuffer spart die Berechnung verdeckter Bildpunkte. Die Lichthöfe teilen sich auch mobil einen Zeichenaufruf. Der Shader berechnet die sichtbare Weglänge des Blickstrahls im Kegel. Die gerichteten Studioleuchten liefern das warme Gegenlicht. Im Kessel- und Zylinderschnitt, in X-Ray und in der Thermodynamik gelten die normalen Analysefarben. Beim Schließen der Schnittansicht kehrt die gespeicherte Beleuchtung zurück.

Für reproduzierbare Ansichten versetzt `window.__BIG_BOY__.setRouteStation(m)` den Streckenbezugspunkt am Hintertriebwerk zum angegebenen Meter. Vorzeichen und vollständige Perioden bleiben erhalten. Die Führerhaussteuerung und die Stellung der Räder bleiben beim Stationssprung erhalten.

## Renderleistung

Chrome mit SwiftShader, dunkler Außenmodus, 1400 × 785 Renderpixel bei DPR 1. Kamera bei `[12, 7, 33]` auf `[-7, 2, 0]`, Anfahrfüllung +75 %. Pro Messpunkt 14 Bilder Aufwärmzeit und 20 Bildabstände, Median. Die Ausgangsversion hat eine gemeinsame Renderstufe. Für den Low-Vergleich meldet der Browser vier CPU-Threads und 4 GB Speicher. Die Zahlen in jeder Zelle sind Draw Calls / Dreiecke / Millisekunden. Für jeden Stand wurden Pause und Fahrt getrennt gemessen. Die hohe Stufe rendert in R2 1568 × 879 Bildpunkte vor der Ausgabe auf das 1400 × 785 große Canvas. Niedrig rendert bis einschließlich R2 mit 1400 × 785.

| Stufe und Zustand | Ausgangsstand 592772f | R1 mit Tender | R2 |
| :--- | ---: | ---: | ---: |
| Hoch, Pause | 842 / 295.804 / 283,3 | 226 / 310.390 / 666,7 | 229 / 310.619 / 300,0 |
| Hoch, Fahrt 0,65× | 878 / 295.876 / 316,7 | 342 / 527.180 / 700,0 | 229 / 310.691 / 300,0 |
| Niedrig, Pause | 842 / 295.804 / 300,0 | 226 / 290.950 / 716,7 | 229 / 291.179 / 250,0 |
| Niedrig, Fahrt 0,65× | 878 / 295.876 / 283,3 | 342 / 505.484 / 716,7 | 229 / 291.251 / 266,7 |

Wiederholungsmessung für R3 am selben Arbeitsplatz, jeweils mit demselben Preset und 20 Bildabständen. R2 stammt aus dem Quellstand `62ad1bd`. In der Mitte steht die Zeit pro Bild. Rechts stehen die Zeichenaufrufe und Dreiecke einschließlich Partikeln und Ausgabepass.

| Stufe und Zustand | R2 → R3 (ms, Median) | R2 Calls / Dreiecke | R3 Calls / Dreiecke |
| :--- | ---: | ---: | ---: |
| Hoch, Pause | 299,9 → 299,9 | 229 / 310.619 | 252 / 384.323 |
| Hoch, Fahrt 0,65× | 300,0 → 300,0 | 229 / 310.691 | 252 / 384.439 |
| Niedrig, Pause | 266,7 → 233,3 | 229 / 291.179 | 252 / 337.332 |
| Niedrig, Fahrt 0,65× | 250,0 → 249,9 | 229 / 291.251 | 252 / 337.498 |

R3 rendert die Außenansicht bei DPR 1 intern mit 1400 × 785 Pixeln (hoch) oder 1260 × 707 (niedrig). Holz, Schotter, Wüstenboden und Pflanzen verwenden diffuse Materialien. Die Schattenkarte bleibt im vermessenen Streckenabschnitt während der Fahrt zwischengespeichert. Automatisches AO war bei der gemessenen SwiftShader-Bildrate aus. Während der Fahrmessung wurde jeder Bildweg gegen Geschwindigkeit und realen Bildabstand geprüft. Die größte Abweichung lag unter 0,001 mm. Eine manuelle AO-Stufe fügt Normalen-, Tiefen- und Filterdurchläufe hinzu.

Der frühere Abnahmelauf auf hoher Stufe ergab für Pause / Fahrt 283,3 / 283,3 ms auf dem Ausgangsstand und 650,0 / 750,0 ms auf R1. Die Tabelle zeigt die Wiederholungsmessung.

Das Richtungslicht speichert den Schatten von Kessel, Fahrwerk und rotationssymmetrischen Radreifen. Ein Wechsel der Schnittansicht oder eine Winkeländerung von mehr als 0,001 rad am Vordertriebwerk oder Tender aktualisiert die Karte. Kuppelstangen und einzelne Speichen werfen keinen mitdrehenden Schatten. Die Schwellen empfangen beim Scrollen weiterhin den Schatten der Lok.

### Vergleich R3 und R4

R3 (`8739f8d`) und R4 liefen im gleichen Chrome mit SwiftShader bei DPR 1 und 1400 × 785 Canvaspixeln. Kamera, Preset und Aufwärmphase entsprechen der obigen Messung. Jeder Messpunkt startet bei Streckenmeter −40. Auf diesem Abschnitt bleibt die Messkamera über der Böschung. Die Tabelle zeigt je Messgröße den mittleren von drei Durchläufen mit jeweils 20 Bildabständen nach 14 Aufwärmbildern. Die Zellen enthalten **Millisekunden / Zeichenaufrufe / Dreiecke**. Der R3-Vergleich verwendet dessen normale Außenbeleuchtung. In R4 rendert die niedrige Stufe intern 1204 × 675 Pixel, die hohe Stufe 1400 × 785 Pixel.

| Stufe und Zustand | R3 | R4 Licht aus | R4 Licht an |
| :--- | ---: | ---: | ---: |
| Hoch, Pause | 300,0 / 252 / 384.435 | 283,3 / 261 / 394.243 | 300,0 / 264 / 394.409 |
| Hoch, Fahrt 0,65× | 316,6 / 252 / 384.437 | 300,1 / 261 / 394.225 | 283,4 / 264 / 394.407 |
| Niedrig, Pause | 233,3 / 252 / 337.488 | 216,7 / 261 / 340.482 | 216,7 / 264 / 340.670 |
| Niedrig, Fahrt 0,65× | 233,4 / 252 / 337.490 | 216,6 / 261 / 340.464 | 216,7 / 264 / 340.636 |

Bei einem neuen Schattenbild im Übergangsbogen kommen die Schattenwerfer zum normalen Farbpass hinzu. Die Anzahl der Dreiecke hängt außerdem von sichtbaren Geländestreifen, Uferbauwerken und Auspuffstößen ab. Die Prüfung auf dem echten Handy bezog sich auf R3.

### Reviewmessung R4 und R4b

Für den direkten Vergleich wurde der vor dem Review gesicherte R4-Arbeitsbaum mit derselben Messroutine erneut gerendert. Kamera, Streckenmeter −40, Auflösung und Stichprobengröße entsprechen der R4-Messung. Millisekunden pro Bild, Zeichenaufrufe und Dreiecke sind je Zelle in dieser Reihenfolge angegeben.

| Stufe und Zustand | R4 aus | R4b aus | R4 an | R4b an |
| :--- | ---: | ---: | ---: | ---: |
| Hoch, Pause | 283,3 / 261 / 394.099 | 283,3 / 261 / 396.295 | 283,3 / 264 / 394.273 | 283,3 / 264 / 396.483 |
| Hoch, Fahrt 0,65× | 283,4 / 261 / 394.237 | 283,3 / 261 / 396.433 | 283,3 / 264 / 394.409 | 283,4 / 264 / 396.621 |
| Niedrig, Pause | 200,1 / 261 / 340.300 | 200,0 / 261 / 342.462 | 200,0 / 264 / 340.474 | 200,0 / 264 / 342.650 |
| Niedrig, Fahrt 0,65× | 200,0 / 261 / 340.456 | 200,0 / 261 / 342.658 | 200,1 / 264 / 340.634 | 200,1 / 264 / 342.848 |

<details>
<summary>Einzelmessungen zur Ursachenprüfung</summary>

Hohe Stufe, pro Zeile eine Änderung an R1. Kurzmessung mit fünf Bildern zum Aufwärmen und sieben gemessenen Bildabständen je Zustand. Die Werte schwanken stärker als die Mediane der längeren Vergleichsmessung. Die Verglasung verwendet Alpha-Blending und Umgebungsreflexion. Kein Außenmaterial fordert einen Transmission-Renderpass an.

| Einzelversuch | Pause (ms) | Fahrt (ms) |
| :--- | ---: | ---: |
| R1 unverändert | 783,2 | 716,6 |
| MSAA des Canvas ausgeschaltet | 300,0 | 366,6 |
| Boden mit Lambert-Material | 666,6 | 700,0 |
| Kessellack mit Standardmaterial ohne Clearcoat | 633,3 | 800,0 |
| Kabinenverglasung opak geschaltet | 683,3 | 683,3 |
| Schatten vollständig ausgeschaltet | 650,0 | 666,7 |
| Schattenkarte 1024² statt 2048² | 683,3 | 716,7 |
| Schattenkarte in Fahrt festgehalten | 683,2 | 650,0 |
| Partikelsystem angehalten | 683,3 | 766,6 |
| Instanzmatrizen von Rädern und Gestänge auf der ersten Pose festgehalten | 783,3 | 733,2 |
| Eine gerichtete Füllleuchte entfernt | 683,3 | 699,9 |
| 512-Pixel-Materialtexturen auf 256 Pixel verkleinert | 666,6 | 716,6 |
| Pixelverhältnis 0,75 statt 1, Canvas 1050 × 588 | 550,0 | 566,7 |
| Bloom-Pfad explizit umgangen (außen bereits inaktiv) | 749,9 | 733,3 |

Beim Festhalten der Schattenkarte entfielen 116 Draw Calls und 216.718 Dreiecke pro Fahrbild. Beim Anhalten des Partikelsystems entfielen ein Draw Call und 64 Dreiecke. Das komplette Modellupdate in R2 belegte in Fahrt 0,4 ms CPU-Zeit im Median. Über die Messbilder blieb die Zahl der registrierten GPU-Geometrien bei 215. Räder und Stangen verwenden vorbereitete Matrizen, die Puffs wiederverwendete Instanzattribute.

</details>

## Stellschrauben und Kennwerte

| Parameter | Wert | Bedeutung |
| :--- | :--- | :--- |
| `wheels.driverDiameter` | `1,727 m` (68") | Kompakte Güterzug-Boxpok-Treibräder (16 Stück) |
| `cylinder.bore × stroke` | `0,603 × 0,813 m` | 4 identische Frischdampfzylinder (23¾" × 32") |
| `cylinder.valveBore` | `0,305 m` (12") | Innen einströmender Kolbenschieber (max. ~190 mm Hub) |
| `layout.hingeX` | `-0,70 m` | Drehzapfen zwischen starrem Hinter- und schwenkbarem Vordergestell |
| `track.demoCurveRadius` | `87,3 m` (20°) | Vorbildgerechter Mindestkurvenradius mit sichtbarem Kessel-Überhang |
| `thermo.ratedPressureBar` | `20,7 bar` (300 psi) | Betriebsdruck (Sattdampf ~216 °C, Elesco-Heißdampf ~395 °C) |
| `identity.maxTractiveEffortKN` | `602,2 kN` | Anfahrzugkraft (135.375 lbf) |
| `identity.maxIndicatedPowerPS` | `6.390 PS` (4.700 kW) | Dauerleistung am Berg (bis ~11 t/h Kohle per Stoker) |
| `layout.tender` | Länge 14,8 m, Breite 3,22 m, Seitenwand bis 4,28 m | Kohletender mit 94,6 m³ Wasser und 25,4 t Kohle. Achsabstände sind ab Tendervorderkante nach hinten angegeben. |
| `layout.tender.wheelRadius` | 0,457 m | Zwei Achsen im Drehgestell und fünf unter dem hinteren Tank. |
| `bb-route.js` | 2016 m, Seed 4014, Radien 302 / 370 / 339 m | Drei Paare gegenläufiger Bögen. Übergänge von 24, 36 und 32 m mit stetiger Krümmung. Tangentenintegration alle 2 m. Einstieg der Gelenktour bei Meter 78. |
| `bb-track.js` | 1024 Schwellenabstände à 0,56 m, 288 Segmente je Schienenband | Der Gleisausschnitt misst 573,44 m. Wechsel alle 32 Schwellen, Befestigungen an den inneren 128 Schwellen. An beiden Brückensitzen endet das Schotterprofil exakt auf dem Widerlager. |
| `bb-terrain.js` | Neun Streifen à 192 m, Nahgitter 4 m / 8 m, Ferngitter 32 m | Durchgehend ebene Schienen. Beidseits des Planums wechseln aufgeschüttete Böschungen, Einschnitte und Dünen. Die Kanten benachbarter Streifen teilen Höhen, Beleuchtungsnormalen und die Phase der 64-Pixel-Sandtextur. |
| `bb-desert.js` | 13 Felder à 48 m, fünf Instanzgruppen | Geschichtete Mesas und Sandsteinbänke, Felsnadeln, Kakteen, Salbeibüsche und loses Geröll. Die niedrige Stufe setzt weniger Exemplare. |
| `RIVER`, `BRIDGE_HALF` | Meter 504, Fachwerk zwischen 476 und 532 m | Zwei Stahlüberbauten à 28 m. Sechs 36 cm hohe Stahllager übertragen die Last der Untergurtknoten über Schuh, Kippbolzen und Fußplatte in die steinernen Auflager. Der Wasserspiegel liegt 6,15 m unter Schienenoberkante. Uferpflanzen stehen an der örtlichen Schnittlinie zwischen Tal und Wasser. |
| `TURNOUT`, `SIDING_LENGTH` | Ab Meter 1112, Abzweig über 48 m, Länge 246 m | Der Zug bleibt auf dem Hauptgleis. Das Nebengleis verläuft in 5,8 m Abstand. Wasserturm bei Meter 1193, Prellbock am Gleisende. |
| `bb-firebox.js` | Lichte Weite 2,49 m, Stich 0,67 m, Längsneigung 16 % | Kreisbogengewölbe mit getrennten rußigen Oberseiten und glühenden Unterseiten. Vier Gewölberohre mit 140 mm Außendurchmesser. |
| `big_boy_settings` | `lights` standardmäßig aus, `shadows` an, `aoLevel` automatisch oder 0–3 | GTAO Aus/Niedrig/Mittel/Stark, Radien 0,38/0,52/0,66 m. Berechnung in halber Auflösung, Tiefe ab Mittel in voller Szenenauflösung. Niedrige Hardware startet ohne AO, hohe schaltet bei über 48 FPS automatisch auf Niedrig und bei unter 32 FPS aus (Messfenster 2 s). Manuelle Auswahl und Betriebslicht bleiben gespeichert. |
| `bb-studio.js` / erste Station in `bb-data.js` | 40° vertikales Sichtfeld, Orbit 2,6–145 m | Start, Reset und Tourübersicht rahmen die äußeren Fahrzeugecken nach Fensterformat ein. |
| `bb-quality.js` | Bis 4 gemeldete CPU-Threads oder 4 GB Gerätespeicher | Kleine Stufe mit 32 Profilsegmenten, 1024² Schattenkarte und maximal 1,25-facher Pixeldichte. Sonst 56 Segmente, 2048² und maximal Faktor 2. Der Szenenpuffer nutzt hoch die Canvas-Auflösung, niedrig 86 % je Achse. Die Fahrschatten werden ab etwa einem Texel Versatz am Tender aktualisiert. Menü, Beschriftungen und Canvas-Ausgabe behalten die volle Auflösung. |

**Version/Release-Eintrag geprüft (shared/releases.js, Regel 10)**. Auf Wunsch bleibt v0.1.0 im Katalog. Der Release-Check gegen `upstream/main` meldet wie erwartet den fehlenden Bump für `big_boy`.

## Changelog

- **2026-11-27** (`main`, `913f4a3`) – Erstversion `v0.1.0`: Vollständige interaktive 3D-Simulation & Technik-Visualisierung der Union Pacific Big Boy 4014 (4-8-8-4 Simple Articulated) mit prozeduralen PBR-Texturen, Kessel- & Zylinderschnitt, exakter Walschaerts-Steuerung an beiden Triebwerken, 20°-Kurvenfahrt-Artikulation, Kugelgelenk-Dampfrohren, Live-p-V-Diagramm, Thermodynamik-Overlay, Web-Audio und 8-Stationen-Tour.

- **2026-12-02** (`codex/bigboy-hd`, `be160b7`) – Vollständiger Centipede-Tender, neu geformte Front und Kabine, Kesselarmaturen, Radreifen und Steuerung. Versenkte Frontscheiben und gerichtete Reflexe, Kantenglättung im Ausgabepass und wiederverwendete Fahrschatten. Geometrietests prüfen Kontakt, Gelenkschluss, Fenster und Zeichenbudget.

- **2026-12-02 · R3** (`codex/bigboy-hd`, `3154353`) – Federung, beweglicher Tenderübergang, Kohleschnitt, Feuergewölbe und Führerhaus überarbeitet. Endlose Wüstenstrecke mit radwegsynchroner Bewegung und automatischen Kurven, Grafikmenü mit GTAO, Schatten und FPS.

- **2026-12-03 · R4** (`codex/bigboy-hd`, `SHA: (folgt)`) – Schamottegewölbe und wandgebundene Stehbolzen. Wüstenrelief über 2016 m mit Flussbrücke, Weiche und Wasserturm sowie schaltbare Lokbeleuchtung bei Dämmerung und Nacht. R4b verfeinert Lichtkegel und Lichtflecken, legt den gemauerten Bogen im Seitenschnitt frei und zeigt die Fachwerklager.
