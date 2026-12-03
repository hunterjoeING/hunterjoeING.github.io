# Union Pacific Big Boy 4014 – Interaktiver 3D-Technik-Explainer (`games/big-boy/`)

## Überblick

Interaktive Three.js-3D-Simulation und Technik-Visualisierung der **Union Pacific Big Boy (Class 4000 / Betriebsnummer 4014)** – der legendären 4-8-8-4-Gelenkdampflokomotive (`(2'D)D2' h4`, „Simple Articulated“) für HunterJoe Arcade. Komplett prozedural modelliert ohne externe 3D-Modelle oder Bilddateien.

## Modulübersicht

| Datei | Aufgabe |
| :--- | :--- |
| `specs.js` | **Single Source of Truth** für alle Maße (1 Einheit = 1 Meter), Achsstände (4-8-8-4, 68"-Boxpok-Räder Ø 1,727 m), Z-Ebenen-Staffelung (kollisionsfreie Trennung von Rahmen, Rädern, Kuppelstangen, Treibstange & Steuerung), Drehzapfen (`hingeX = -0,70 m`), 4 identische Frischdampfzylinder (Ø 603 × 813 mm), Walschaerts-Abmessungen und Dampf-/Kesseldaten (20,7 bar, 395 °C) sowie Positionen, Radien und Skalen der Führerhausmanometer |
| `bb-kinematics.js` | Exakter mathematischer Kinematik-Solver (ohne Three.js-Abhängigkeit, direkt per Node testbar): Schubkurbel, 4-achsige Kuppelstangen, 90°-Kurbelversatz (Quartering), vollständige außenliegende Walschaerts-/Heusinger-Steuerung mit Kreis-Kreis-Schnitt für die Schwinge, beweglichem Kulissenstein, Voreilhebel (Inneneinströmung) & Schieberphasen sowie 20°-Kurvenfahrt-Artikulation (`R = 87,3 m`) inkl. Kugel-/Schiebegelenk-Dampfrohren |
| `bb-physics.js` | Echtzeit-Thermodynamik & Leistungsmodell: Zylinder-Indikatordruck `p(θ, Cut-Off)` für Vorder- & Hinterkammer, p-V-Schleife & IMEP, Zugkraft bis 602 kN, indizierte Leistung bis ~6.300 PS, Dampf-/Kohleverbrauch, Saugzug-Regelkreis (Doppel-Blasrohr ↔ Feuerbüchse ↔ Stoker) sowie unabhängige Vorder-/Hinter-Triebwerksphasen (synchron vs. asynchroner 8-Schlag-Auspuff) |
| `bb-model.js` | Montiert Hinterrahmen, schwenkbares Vordertriebwerk, Laufgestelle, Kessel und Tender. Überträgt die Solver-Pose in die lokalen Baugruppen und die gemeinsamen Rad- und Stangeninstanzen. Projiziert bewegliche Hotspot-Anker aus Vorderrahmen und Tenderkörper. |
| `bb-geometry.js` | Drehprofile, gebogene Rohre, ausgeschnittene Platten, Zusammenfassen starrer Geometrien und Instanzmatrizen für bewegliche Teile. Maße in Metern. |
| `bb-pipes.js` | Erstellt Rohrbögen mit geraden Anschlussstücken, Überwurfmuttern und Flanschen mit sechs Schraubenköpfen. Die Anschlussringe bleiben beim Zusammenfassen der Geometrie vermessbar. |
| `bb-steam-bank.js` / `bb-steam-jacket.js` | Bohrbilder für beide Rohrwände und die gekrümmte Kesselhaut, eingewalzte Heizrohre, fünf aufgeschnittene große Rauchrohre mit innenliegenden Überhitzerschleifen. Der Domregler speist den Sattdampfsammler über das Trockenrohr. |
| `bb-steam-flow.js` | Liest die Mittellinien der montierten Rohre einmal aus dem Modell. Im Thermobild folgen die Dampfmarkierungen Regler, Überhitzerschleifen und dem gewählten Zylindersattel. Die heißen Rauchgase nehmen die tatsächlichen Heizrohrbohrungen. |
| `bb-steam-circuit.js` | Verbindet die Heißdampfkammer mit den Einlassverteilern beider Triebwerke und die Auslassverteiler mit dem jeweiligen Blasrohr. Bewegliche Kugelpfannen, Manteldurchführungen und geteilte Zylindersättel folgen der vorhandenen Kinematik. |
| `bb-service-pipes.js` / `bb-service-flex.js` | Führt Speisewasser, Heiz- und Hilfsdampf, Luft und Sand zwischen Aggregaten, Streudüsen und Ventilen. Die Endringe der beweglichen Schlauchstücke folgen dem jeweiligen Rahmen. |
| `bb-trainline.js` | Luftleitung vom Führerbremsventil bis zu den Endhähnen an Pilot und Tender, Dampfheizung und zwei Tankentnahmen. Kupplungsköpfe sitzen im Ruhezustand auf Haltern. |
| `bb-shells.js` | Fasst starre Außenbleche mit gleichem Material, gleicher Hotspot-ID und gleichem Verhalten im Schnitt und im Röntgenmodus zusammen. |
| `bb-textures.js` / `bb-lettering.js` | Canvas-Texturen für Lack, Graphit, Stahl, Gleisbett, Glut und Partikel. Die Beschriftungsmodule zeichnen Führerhausnummer, X4014-Nummernkästen, UP-Schild und Tenderanschrift. |
| `bb-materials.js` | Geteilte PBR-Materialien für seidenmatten Kessellack, Graphitmantel, geölte Stangen, Glas und Radreifen sowie die Schnitt- und Thermomaterialien. |
| `bb-model-chassis.js` / `bb-model-rods.js` | Rahmen, Aufhängung und Kreuzkopfgleitbahnen beider Triebwerke. Geschmiedete Stangen mit Flanschen, Zapfen und Augen bewegen sich zwischen den Solver-Punkten. Bei veränderlichem Abstand skaliert nur der Steg in Längsrichtung. |
| `bb-model-wheels.js` | Boxpok-Gusskörper mit durchbrochenen Taschen, Gegengewicht, profiliertem Radreifen und weißer Außenflanke. Speichenräder, Achslager und Blattfedern für Laufgestelle und Tender. |
| `bb-model-cylinders.js` | Zylinderguss, Sattel, Ein- und Ausströmkrümmer, verschraubte Deckel, Stopfbuchsen und Ablasshähne. Der rechte Längsschnitt zeigt Schieber, Kolben, Ringe und druckabhängig gefärbte Kammern. |
| `bb-model-boiler.js` | Montiert Kessel, Feuerbüchse, Rohrbündel, Armaturen und Dampfverteilung. Steuert Schnittdarstellung, Wasser, Feuerbett sowie Kugelsitze, Außenhülse und Schieberohr an den beweglichen Dampfanschlüssen. |
| `bb-model-fittings.js` | Profilierte Sand- und Dampfdome, zwei offene Schlote, Vorwärmer, Pfeife, Sicherheitsventile, Laufblechstützen, Behälter, Sand-, Luft- und Speiseleitungen. |
| `bb-generator.js` | Pyle-National-Satz mit Konsolen, getrennten Gehäusehälften, Turbinenrad und Dynamo auf derselben Welle. Hilfsdampf, Auspuff und verzweigte Kabelkanäle bis zur Tenderlampe. |
| `bb-lubrication.js` | Drehzapfen mit Sicherung und Lagerbuchsen, Gabel, Gleitschuhe und Gegenplatten zwischen den Triebwerken. Je eine mechanische Schmierpresse versorgt beide Zylinder und Schieber des jeweiligen Triebwerks. |
| `bb-model-front.js` | Rauchkammertür, Handrad, Spitzenlicht, Glocke, Nummernkästen und Wappen am Kessel. Pumpenschutz, Geländer, geschlitzter Gusspilot und Kupplung sitzen auf dem Vorderrahmen. |
| `bb-model-cab.js` | Gewölbtes Dach mit Überstand, Rinnen und Lüfter, tiefe Fensterrahmen, zurückgesetzte Frontscheiben neben der Kesselrückwand, Schiebescheiben, Windabweiser, Rückdurchgang, Bedienstand, Tritte und Griffstangen. Vier gedrehte Durchführungen sitzen in Bohrungen des Führerhausbodens. Die beiden Injektoren hängen an dessen Unterseite. |
| `bb-model-tender.js` | Centipede-Kohletender mit Schüttgutoberfläche, einzelnen Kohlestücken, Bunkerförderschnecke, Wasserdeck, schwenkbarer Fülldeckel, Leitern, Rücklichtern, Kupplung und Übergang. Der Kesselschnitt öffnet die rechte Tenderhälfte und zeigt das Wasser im hinteren Tank. |
| `bb-backhead.js` / `bb-firebox.js` / `bb-crown.js` | Stehkesselrückwand mit Türrahmen, Glashaltern und Anschlusssitzen. Die Dampfdruckmanometer sitzen mit ihren Siphons in Anschlüssen an der Rückwand. Die beiden Luftleitungen des Doppelmanometers enden am eigenen Abzweigblock. Die beweglichen Armaturen ergänzt `bb-cab-instruments.js`. Der Längsschnitt lässt am hinteren Ende einen Querabschnitt des Wassermantels stehen und legt Krümmung und Stirnflächen der Schamotte an einem schrägen Anschnitt frei. Der hintere Abschluss bleibt als vollständiger Bogen mit ebener Stirnfläche erhalten. Vier zur Bogenunterseite tangentiale Wasserrohre tragen die versetzten Steinlagen. Unter dem Gewölbe liegen Rost und Glutbett. Darüber schließt ein gewölbtes Stahlblech mit Stehbolzen den Feuerraum ab. Wasser umgibt die Decke und die seitlichen Feuerbüchswände. Der Zinnkern sitzt in einer durchbohrten Bronzebuchse. |
| `bb-drawgear.js` / `bb-fuel.js` / `bb-stoker.js` / `bb-stoker-view.js` | Bolzen und Zugtaschen an beiden Rahmen, längenveränderliche Zugstange, Fallblech und Schlauchkupplungen über dem gelenkigen Förderrohr. Der Zweizylinder-Dampfantrieb am Tender treibt die Schnecke über eine Querwelle an. Trog, Gleitstück, Elevator, Verteiltisch und drei Düsen sind über vermessene Anschlüsse verbunden. In der Stokerführung zeichnet eine eigene Kameraebene die gekennzeichneten Dreiecke aus denselben Stahl- und Rohrbaugruppen. Geschlossener Kohlekörper mit eigener körniger Schnittfläche, schrägem Bunkerboden, Trog und gewendelten Stahlflügeln. |
| `bb-route.js` / `bb-desert.js` | In Bogenlänge vermessene Strecke mit glatten Krümmungsübergängen, mitfahrendem Koordinatensystem und signiertem Wegzähler. Sand, geschichtete Tafelberge, Felsnadeln, Kakteen und Salbeibüsche folgen festen Weltkoordinaten. Die Füße der breiten Sandsteinblöcke folgen den Gelände-Dreiecken über die gesamte Aufstandsfläche. |
| `bb-terrain.js` | Recycelt vermessene Geländestreifen für Dämme, Einschnitte, trockene Rinnen und Flusstal. Landschaft, Uferbewuchs und Orbitkamera verwenden dieselbe Höhenabtastung. |
| `bb-wayside.js` / `bb-pier.js` | Positionieren Flussquerung und Bahnhofsgelände. Spitzer Vorkopf stromauf, gerundeter Rücken stromab, 22 cm hohe Steinlagen, Gesims und abgestufter Sockel mit Kolkschutz unter den Fachwerklagern. |
| `bb-river.js` | Vermisst die Tiefe über dem Flussbett. Zwei bewegte Normalenschichten, Fresnelreflex und tiefenabhängige Absorption lassen die Steine im Uferwasser durchscheinen. Echtzeitschatten dämpfen vor allem die Wasserfarbe und zu einem kleineren Teil die Spiegelung. |
| `bb-tender-water.js` | Fünf genietete Spanten und Tankinnenbleche rahmen das geschnittene Wasservolumen ein. Zwei gedämpfte Schwinger neigen die freie Oberfläche längs und quer, die Schnittfläche zeigt die optische Tiefe. |
| `bb-gravel.js` | Abgeflachte Kiesel mit unregelmäßiger Krone und gebogene Grashalme folgen in einem Instanzsatz der örtlichen Geländeneigung. |
| `bb-siding.js` / `bb-water-tower.js` | Vermessenes Kreuzungsgleis mit zwei Weichen, Herzstücken, Radlenkern und beleuchtbaren Weichenlaternen. Der Wasserturm versorgt das Hauptgleis gegenüber dem Bahnhof über einen schwenkbaren Ausleger. Ein Wasserstrahl verbindet die Düse mit der offenen Tenderluke. |
| `bb-town.js` / `bb-town-props.js` | Holzdepot und vier Geschäftsgebäude von Red Butte mit Bohlensteigen, Stations- und Ladenschildern. Gepäckwagen, Planwagen, Windpumpe, Trog und Anbindebalken sind an den Baugrund gebunden. Der Lichtschalter schaltet Fenster, Laternen und den Schein auf den Bohlen. |
| `bb-scenery-batch.js` / `bb-town-paint.js` | Fassen ortsfeste Geometrie mit Vertexfarben zusammen. Jeder Farbpass erhält die Instanzen seines Sichtfelds. Bei einer Aktualisierung der Schattenkarte kommen Instanzen im Sichtfeld der Schattenkamera hinzu. Die Flussspiegelung verwendet ihr eigenes Sichtfeld. Eine kachelbare Holzmaserung und ein gemeinsamer Schriftatlas versorgen das Dorf. |
| `bb-lights.js` | Schaltet den zweistufigen Scheinwerferkegel, Aschkastenschlitze und Leuchtflächen. Ein gemeinsames Mesh zeichnet die Lichthöfe von Stirnlampe, Markern, Führerhaus und Tender. Die Tenderlichter folgen der Wagenmatrix. Schienen, Schwellen, Schotter und Gelände berechnen den örtlichen Lichtfleck auf ihrer Oberfläche. |
| `bb-settings.js` / `bb-settings.css` / `bb-ao.js` | Grafikmenü mit gespeichertem AO-Level, Echtzeitschatten, Kantenglättung und gemessenen FPS. Opake Szene und Kontaktschatten werden vor Glas, Partikeln und Schnittflächen gerendert. |
| `vendor/three-0.170.0-addons/` | Lokale Three-Ergänzungen für GTAO. Enthält `postprocessing/GTAOPass.js`, `shaders/GTAOShader.js`, `shaders/PoissonDenoiseShader.js`, `math/SimplexNoise.js` und die MIT-Lizenz. |
| `bb-track.js` | Verformbares Schotterbett, Schienen mit Fuß, Steg und Kopf sowie instanzierte Schwellen, Unterlagsplatten und Schienennägel. Rollenprüfstand und mitlaufende Strecke. |
| `bb-particles.js` / `bb-puffs.js` | Getrennte Auspuffstöße, Zylinderhähne, Sicherheitsventile, Funken und vier Thermodynamikkreise. Kamerazugewandte, instanzierte Flächen für Rauch und Funken mit rücksetzbarem Partikelpuffer für die Unfallsequenz. |
| `bb-pv-chart.js` | Live-SVG-Renderer für das p-V-Indikatordiagramm (0–22 bar über Kolbenhub) mit farbigen Phasen (Füllung, Expansion, Auslass, Kompression), synchronisiertem Kolben-Marker und einblendbarer Referenz-Geisterkurve (75 % Anfahrfüllung vs. 25 % „Hooking Up“-Marschfüllung) |
| `bb-audio.js` / `bb-film-piano.js` | Prozeduraler Web-Audio-Synthesizer für zweistimmige Dampfschläge, Saugzug, 5-Klang-Dampfpfeife und abbrechbaren Kesselknall. Beim Abschmelzen zischt ein gefilterter Dampfstrahl. Der Film spielt eine eigene synthetisierte Klavierpartitur. Der Ton startet stumm. |
| `bb-data.js` | 12 geführte Technik-Tour-Stationen (Kameraflüge, automatische Schnitte/Zeitlupe/Kurvenfahrt, deutsche Ingenieur-Fachtexte) sowie 14 klickbare 3D-Baugruppen-Hotspots |
| `bb-air-brake.js` | Druckregler, Hauptbehälter, Hauptleitung, Steuerventile, Hilfsluftbehälter und getrennte Zylinderdrücke. Liefert die Bremskraft an die Fahrphysik. |
| `bb-brake-rig.js` / `bb-rig-batch.js` | Rahmenfeste Zylinder und Verteiler, profilierte Sohlen, Wellen, Gehänge und Zugstangen an beiden Triebwerken, Laufgestellen und Tenderachsen. Starr gewichtete Geometrien teilen sich einen Zeichenaufruf pro Träger. |
| `bb-cab-instruments.js` | Armaturenplan, beschriftete Zifferblätter, Wasserstände, Hähne, Quadranten, bewegliche Griffe und Flügel der Feuertür. Der Plan verankert die Bedienelemente direkt an den beweglichen Griffen. Rote Handräder, sichtbare Speichen und Messingnaben erleichtern das Erkennen der Ventile. |
| `bb-cab-fittings.js` | Sichtöler mit Schauglas und modellierter, beweglicher 32-V-Lichtschalter auf dem Führerstand. |
| `bb-crew-desk.js` / `bb-crew.css` | Bremsregler, Manometer, Messwerte, projizierte Armaturen und bedienbare Auswahlliste für Tastatur und Touch. |
| `bb-crew-effects.js` | Luftmarkierungen aus vermessenen Rohrmittellinien, Sandstrahlen, Zylinderentwässerung, Kontaktglut und Funken an den Bremssohlen, Pumpenhub und schwenkende Glocke. |
| `bb-tour.js` | Stationswechsel, Zähler aus den Tourdaten, Vorführung einer Bremsung und gemeinsame Tourkarte für Technik-Tour und Führerhaus-Tour. |
| `bb-cab-tour.js` / `bb-cab-tour-data.js` | 23 Führerhausstationen zu den Armaturen und zum Förderweg unter dem Übergang, jeweils mit Kameraziel und Live-Messwert. Sichern die laufende Fahrt und zeigen Vorführungen im Stand. |
| `bb-explosion.js` / `bb-explosion.css` / `bb-film-camera.js` | Führt den Unfallfilm mit Kameraschnitten, begrenzten Maus- und Touch-Gesten, Einblendungen, Ton und Unterbrechung. Sichert den Zustand vor dem ersten Bild und stellt ihn beim Verlassen wieder her. |
| `bb-explosion-data.js` | Zeitmarken, Einstellungen für Quer- und Hochformat, Faktenzeilen, vier Hinweise zur Prävention und die beiden historischen Vergleichsfälle im Schlussbild. |
| `bb-wreck.js` | Bewegt Kessel, Glocke, gebrochene Leitungen und Kabinenplatten, lässt das Fahrwerk ausrollen und tauscht die Tenderbleche gegen eingeknickte Geometrie. Sichert die Originalmatrizen. Ersetzt `bb-exploded-model.js` aus R9. |
| `bb-blast-motion.js` / `bb-blast-debris.js` | Flug, Bodenberührung, Drehung und Auslauf. Instanzierte Kleinteile, Schamotte, Kohle, Schwellen und Glassplitter teilen sich Geometrie und Material. |
| `bb-blast-effects.js` / `bb-wreck-fire.js` / `bb-volume-fire.js` / `bb-fire-field.js` / `bb-fire-depth.js` / `bb-clinker.js` | Raymarching für Rostfeuer, Feuerball sowie Brandherde an Wrack und Häusern. Ein gekacheltes 3D-Rauschfeld bestimmt die Dichte. Vor dem ersten sichtbaren Volumen kopiert das Spiel die opake Szenentiefe des aktuellen Renderziels. Bei MSAA adressiert es den Lesepuffer für die Kopie ausdrücklich und stellt danach die vorherigen Bindungen wieder her. Auf dem Boden glühen Risse in einzelnen Schlackestücken. Dampf, fliegender Sand und Funken haben feste Puffer. Flammen und schwarzer Rauch werden pro optischer Schicht in einem Aufruf gezeichnet. Ein Boxpok-Rad löst sich vom vorderen Triebwerk. |
| `bb-break-fittings.js` / `bb-loose-metal.js` | Trennen Lampe, Pfeife, Dome, Generator, Leitern, Geländer und Leitungen für den Flug aus ihren Materialgeometrien. Lose Metallteile werden anhand der zusammenhängenden Dreiecke einzeln gedreht und je Material gemeinsam gezeichnet. Die intakte Lok behält ihre Zeichenaufrufe. |
| `bb-wreck-site.js` / `bb-wreck-ground.js` | Verbiegt die vermessenen Schienen bei Red Butte, öffnet das Schotterbett, versetzt Schwellen und Kakteen und entfernt die Fensterscheiben aus den Rahmen. Speichert die berührten Geometrie- und Instanzdaten für den Rückbau. Die Auflagekarte erfasst die tragenden Dreiecke der verformten Dünen, Schwellen, Schotterflächen und Schienenköpfe bei Red Butte. |
| `bb-tour-views.js` | Detailkameras und Leitungslegenden der Stationen. Hintere Zylinder, Speisewasserweg, Stoker, Schmelzpfropfen, Sicherheitsventile, Zylinderhähne, Sandstreuer und Schmierpresse sind einzeln anwählbar. Die Gelenkstation zeigt Kugelsitz und Schieberohr in eigenen Ansichten. |
| `bb-tour-flow.js` / `bb-flow-strokes.js` | Abtastung der vermessenen Rohrmittellinien und der beweglichen Schlauchkupplung. Alle aktiven Wege teilen sich einen instanzierten Linienzug und einen Punktpuffer. Die Strichbreite bleibt beim Herauszoomen lesbar. |
| `tests/cab-clearance.test.mjs` | Sichtstrahlen aus beiden Frontfenstern, Freigang des Steigrohrs, Feuer bei geöffneten Türflügeln und Fakten im Finale. Prüft die realen Dreiecke von Armaturen, Stokerzuleitung, Zifferblättern und Gehäusen vor dem Zusammenfassen, einschließlich der Hebel an beiden Endanschlägen. Anschlüsse innerhalb derselben Armatur und Verschraubungen mit der Rückwand sind beabsichtigt. |
| `tests/wreck-contact.test.mjs` | Misst im ausgebrannten Gleisfeld den Abstand der gedrehten Teile zu den tragenden Flächen. Einzelprüfung für Glocke, Fensterrahmen, Leitungen, Bruchbleche, Rad, gebrochene Stangen, lose Kohle und Splitter. Unabhängige Sichtstrahlen kontrollieren die Höhenkarte. |
| `tests/cab-tour.test.mjs` | Prüft die vollständige Zuordnung der Armaturen und ihre Kameraziele, zwei bis vier Sätze pro Karte einschließlich des Führerhaus-Einstiegs, getrennte Vorführaktionen und die Wiederherstellung von Fahrt, Bremse, Licht und Kamera. |
| `tests/firebox-film.test.mjs` | Vermisst die gemauerten Bogenflächen, den Wasserquerschnitt und den Pfropfensitz. Prüft die separate Tiefenkopie, die reversible Indexauswahl am Förderer, Abschmelzen, freie Dampfstrahlachse, Rücksetzen hinter der geschlossenen Hülle, die drei Brandherde an vermessenen Dächern, Gestengrenzen und Lebensdauer der Klaviertöne. |
| `tests/explosion.test.mjs` | Prüft den Filmzeitplan, beide Kameraprofile, Flug und Bodenkontakt, drei Rückbauten einschließlich Instanzmatrizen und Geometrien sowie Halton-Jitter und Kamerareset. |
| `tests/tour.test.mjs` | Prüft Reihenfolge und Anker der zwölf Stationen, Detailkameras, Generatoraufstellung und Drehung sowie Kapazitäten, Verbrauchsraten, Förderung pro Schneckenumdrehung und absinkende Kohleschnittfläche. Ein Modelltest prüft auch die Koordinaten und den Zeichenaufwand der Leitungspfade. |
| `tests/brake.test.mjs` / `tests/brake-geometry.test.mjs` | Prüfen Bremsweg, Verzögerung, Lösen, Zusatzbremse, Prüfstand, druckabhängigen Abstand der Klotzsohlen und Bewegung der Griffe. |
| `bb-main.js` | Verknüpft Simulation, Telemetrie, Audio, p-V-Diagramm, Tour, Ansichtsmodi, Versionsplakette und Debug-Hook. |
| `bb-studio.js` / `bb-quality.js` | Orbit-Kamera, Studioleuchten, PMREM-Umgebung, ACES, Schatten und Hell-/Dunkelumschaltung. Zwei gerichtete Leuchten und zwei nur in die Umgebungstextur eingerechnete Lichtflächen zeichnen Glanzkanten auf Lack, Rohren und Glas. In den Gelenkdetails und in der Führerhaus-Tour ergänzt ein Arbeitslicht die Studioleuchten. Bloom kommt auf stärkerer Hardware bei Schnitt, X-Ray oder Thermo hinzu. |
| `bb-shadows.js` | Kennzeichnet opake Schattenwerfer, schaltet den Empfang um und richtet die orthografische Schattenkarte texelgerastert auf das Kameraziel. |
| `bb-output.js` / `bb-temporal.js` | Gemeinsame HDR-Ausgabe mit FXAA, Vierfach-Abtastung und radialer Bildverzerrung an der Druckfront. Der optionale temporale Pass versetzt die Projektion und begrenzt den Farbverlauf anhand der aktuellen Nachbarschaft. |
| `bb-camera.js` | Kameraflüge, anklickbare Baugruppen, Raycasting und Projektion der Baugruppen-Hotspots. Im Einschnitt prüft die Orbitkamera die Sichtlinie zu den Rädern und hebt den Blick für die Dauer der Verdeckung über die Böschung. Die Projektionsmatrix verschiebt das Motiv oberhalb der mobilen Tourkarte und rechts neben der Führerhauskarte auf breiten Bildschirmen. |
| `index.html` / `styles.css` | Responsives Studio-Layout (einklappbare Desktop-Sidebar + mobiler Drawer), Meta-CSP & lokale Three.js-Importmap |
| `tests/big-boy.test.mjs` | Automatisierte Node-Testsuite für Z-Ebenen-Abstände, Stangenlängen-Invarianz über 360° & alle Füllungen, 90°-Versatz, Walschaerts-Steuerzeiten, 87,3-m-Kurven-Artikulation und Thermodynamik/p-V-Plausibilität |
| `tests/index.js` / `tests/importmap.mjs` / `tests/model-fixture.mjs` | Einstieg für `node --test games/big-boy/tests/`. Die Tests laden dieselbe lokale Three-Version wie die Seite und ersetzen nur die Canvas-Zeichenoperationen. |
| `tests/pipe-connections.test.mjs`, `tests/steam-pipes.test.mjs`, `tests/service-pipes.test.mjs` | Vermessen die tatsächlichen Rohr- und Anschlussringe nach dem Zusammenfassen und Schwenken. Strahl- und Dreieckstests prüfen Rohrwandbohrungen, Durchführungen, Überhitzerkehren, Ventilsitze, die Verschraubungen aller acht Sandfallrohre sowie die Freigängigkeit an den Feuerbüchsenwänden. Die Thermomarker werden an den vier Schieberkästen in beiden Kurvenrichtungen geprüft. Strahlen vermessen die Abstützung der Manometeranschlüsse an Rückwand und Verteiler. |
| `tests/geometry.test.mjs` | Prüft Tenderabmessung und -achsfolge, Kurvenlauf und Drehrichtung, reale Rad- und Schienenoberflächen, Gelenk- und Instanzpositionen, Sattelkontakt, freie Sicht durch die zurückgesetzten Frontfenster, Schnittumschaltung sowie das Geometriebudget mit und ohne neuen Schattenpass. |
| `tests/water.test.mjs` | Prüft Beschleunigung, Bremsung, beide Kurvenrichtungen, Abklingen im Stand und begrenzte Wasserhöhe sowie Füllung am Turm bei Halt und Ausrichtung. Vermisst Tankkanten, Flusstiefe und beide Weichen im geraden Streckenabschnitt. |
| `tests/landscape.test.mjs` | Misst Gelände und Vegetationshöhe, offenen Brückenquerschnitt, Schienen- und Schwellenauflage, abzweigendes Gleis und Lichtumschaltung an der erzeugten Geometrie. Ein Kameratest wechselt zwischen den Sichtfeldern von Hauptkamera und Spiegelung und prüft die Instanzmatrizen nach dem Neusetzen eines Geländestreifens. |
| `tests/route.test.mjs`, `tests/settings.test.mjs`, `tests/ao.test.mjs` | Stetigkeit und Radweg, Menü/Persistenz/FPS, AO-Ebenen, Schatten- und AA-Schalter, Renderziele und Freigabe der GPU-Ressourcen. Die Geometrietests prüfen zusätzlich Federbügel, Zugstangenbolzen, Kohlequerschnitt und ortsfeste Schwellen und Felsen beim Abschnittswechsel. |
| `tests/shadows.test.mjs` / `tests/version.test.mjs` | Prüfen die Schattenteilnahme im erzeugten Szenengraphen, Kameranachführung, Sichtfeld der Instanzen und den Aufruf des Änderungsdialogs. |

## Fahrwerk und Sichtmodi

Der Tenderkörper folgt der Tangente an der mittleren seiner fünf hinteren Achsen. Kleine Querbewegungen der Achsen gleichen die Krümmung aus. Das zweiachsige Vorderdrehgestell richtet sich separat an seiner Gleisstation aus. Übergangsblech, Zugstange, Förderschaft und Schläuche verbinden die Endpunkte an Lok und Tender auch während des Einschwenkens. Die Winkeländerung der Tenderräder ergibt sich aus dem vorzeichenbehafteten Fahrweg geteilt durch den Laufradius.

Im Rauchkammerschnitt führen die fünf U-Elemente von der Nassdampfkammer durch die Rohrwand und wieder zur Heißdampfkammer zurück. Unter dem hinteren Schlot ist die dünne Querleitung des Bläsers zwischen der Wanddurchführung und dem Düsenring zu erkennen. Die beiden Blasrohrmündungen bleiben zum Schlot hin offen.

Die Außenansicht teilt Geometrien der beiden Triebwerke und fasst Gleichteile nach Material zusammen. Der Kesselschnitt entfernt die rechte Hülle, die lokale Schnittebene des Tenders dreht sich mit seinem Körper. Im X-Ray-Modus stehen die Außenmaterialien für die Rückkehr zur Außenansicht bereit. Das Wasser im Tender erscheint im Kesselschnitt. Seine freie Oberfläche folgt der Beschleunigung am Tank und der örtlichen Gleiskrümmung. `window.__BIG_BOY__.pipeSurvey()` liefert die Mittelpunkte der modellierten Rohrenden, Anschlussringe und Spindelsitze in Weltkoordinaten, jeweils mit Bauteilkennung und Sichtbarkeit. Die aktuelle Zahl der Zeichenaufrufe und Dreiecke pro Bild liefert `window.__BIG_BOY__.renderStats`.

Die Kurven ergeben sich aus der Strecke. Die Stationen zum Gelenkfahrwerk und zu den Kugelgelenkrohren versetzen die Lok in einen Bogen. Der frühere Kurven-Umschalter entfällt. Alle Sichtmodi benutzen denselben Fahrweg. Pro Simulationsschritt kommen `speedMs × simDt` Meter hinzu, beim Fahren mit `simDt = dt × timeScale`. Auch bei langen sichtbaren Frames zählt die tatsächliche Zeit zwischen den Bildern. Nach einem Tabwechsel beginnt das Zeitintervall neu. Das entspricht dem Winkelweg der hinteren Treibräder. Das separat simulierte Schleudern des Vordertriebwerks im 8-Schlag-Modus bleibt sichtbar. Ein Einzelschritt führt genau 0,035 Simulationssekunden aus. In Pause und bei 0 km/h ruhen Strecke und beide Förderschnecken. Auf dem Prüfstand folgen die Rollen den Achsen. Zwischen den äußeren Treibachsen öffnet sich die Grube im Gleisbett, die Landschaft hält ihre aktuelle Position.

Der Zug bleibt im lokalen Koordinatensystem des Hintertriebwerks. Schwellen, Schienen, Sandmaserung und Pflanzen besitzen feste Stationen bzw. Weltkoordinaten. Der Austausch entfernter Abschnitte erfolgt auch bei Rückwärtsfahrt auf ganzen Schwellen- bzw. Landschaftsabschnitten. Der Gleisanker wird direkt an seiner vermessenen Station ausgewertet. Periodennummer und lokale Station verwenden denselben gerundeten Rest, damit das Gleis an Meter 0 durchläuft. Die Schnittfläche der Kohle folgt der örtlichen Tenderhälfte. Im Führerhaus öffnen sich im Kesselschnitt zugleich die Seitenwand und die zugehörige Dachhälfte.

Mit **💡 Licht** wechselt die Außenansicht im hellen Design zur Abenddämmerung und im dunklen Design zur Nacht. Loklaternen, Nummernkästen, Führerhaus und Aschkasten leuchten. Der 49 m lange Kegel sitzt auf der starren Rauchkammertür. Seine Achse neigt sich um 8,3° und trifft das Gleis rund 21 m vor der Lampe. Schwellen und Schotter nehmen warmes Streulicht auf, die Schienenköpfe einen helleren Reflex. Im hellen Design liegt die Sonnenscheibe knapp über dem Horizont unter einem blauvioletten Himmel. Kühles Streulicht erhält die Zeichnung im Sand. Gelände und Himmel werden nach der opaken Lok gezeichnet. Der Tiefenpuffer spart die Berechnung verdeckter Bildpunkte. Die Lichthöfe teilen sich auch mobil einen Zeichenaufruf. Der Shader berechnet die sichtbare Weglänge des Blickstrahls im Kegel. Die gerichteten Studioleuchten liefern das warme Gegenlicht. Im Kessel- und Zylinderschnitt, in X-Ray und in der Thermodynamik gelten die normalen Analysefarben. Beim Schließen der Schnittansicht kehrt die gespeicherte Beleuchtung zurück.

Für reproduzierbare Ansichten versetzt `window.__BIG_BOY__.setRouteStation(m)` den Streckenbezugspunkt am Hintertriebwerk zum angegebenen Meter. Vorzeichen und vollständige Perioden bleiben erhalten. Die Führerhaussteuerung und die Stellung der Räder bleiben beim Stationssprung erhalten. `window.__BIG_BOY__.reflectionStats` zählt tatsächliche Spiegelbilder und die Aufrufe und Dreiecke des letzten Spiegelpasses.

### Stoker und Feuerbüchse

Vom Tenderboden bis zum Verteiltisch bilden die beiden Tröge, die Kugelsitze und der Elevator einen durchgehenden Förderweg. Der Boden besitzt Durchführungen für Steigrohr und Dampfleitung. Die Gelenke folgen der Tendermatrix. Das senkrechte Steigrohr endet unter der Feuerlochschwelle. Sein offener Stutzen mündet von unten in den ausgesparten Verteiltisch. Drei Düsen werfen die Kohle durch die Tür auf den Rost. Der Führerhausrundgang zeigt den vollständigen Förderweg von schräg oben. Die Detailauswahl nutzt nur die betreffenden Indexbereiche des laufenden Modells und blendet den Unterbau aus. Beim Verlassen stellt sie die ursprünglichen Indexpuffer wieder her.

Die geschlossene Feuertür verdeckt den Feuerraum in der Außenansicht. Die Türstellung schaltet Glutbett und Volumenfeuer auch jenseits der Führerhaus-Nahzone frei. Eine gewölbte Abschlusswand mit ausgespartem Feuerloch und die vom Führerstand aus sichtbaren Seitenbleche schirmen den Wassermantel hinter den Frontfenstern ab. Durch die offene Feuertür, im Kesselschnitt, im Röntgenbild und im Unfallfilm sieht man dieselben Bauteile. Wasserschenkel reichen bis zum unteren Rahmen der Feuerbüchse. Im Schnitt bleibt ein 69 cm langer Querabschnitt der nahen Seite stehen. Er zeigt die Wölbung, die Stehbolzen und den Weg des Wassers hinunter zum Rost. Über der Decke folgt die Füllung dem Wasserstand und dem äußeren Kesselmantel. Beim Trockenfallen verschwinden trockene Wasserquerschnitte ganz. Nur trockene Bereiche des Stahls beginnen im Film zu glühen. Die Schamotte steht auf vier Wasserrohren und hat seitlich Dehnraum. Der Schmelzpfropfen in Station 2 erklärt ein historisches Sicherungsprinzip. Seine konkrete Ausführung und Position an der kohlegefeuerten 4014 sind hier schematisch. [NTSB-Untersuchung zur Gettysburg Railroad](https://www.ntsb.gov/safety/safety-studies/Documents/SIR9605.pdf).

## Explosionsansicht und Unfallsequenz

**04 Explosionsansicht** startet ein 51-sekündiges Lehrbeispiel bei Red Butte. Die Fahrt pausiert. Das Führerhausglas zeigt einen irreführenden Pegel, während im Schnitt das Wasser sinkt. Trockenes Deckenblech verliert schon unter normalem Betriebsdruck Festigkeit. Beim Bruch verdampft ein Teil des heißen Wassers sofort. Die Größenordnung 1.600 Liter pro Kilogramm gilt für Dampf bei 100 °C. Die Szene ist fiktiv. [NTSB-Untersuchung zur Gettysburg Railroad](https://www.ntsb.gov/safety/safety-studies/Documents/SIR9605.pdf) · [FRA, Anforderungen an Speisung und Kesselarmaturen](https://railroads.dot.gov/sites/fra.dot.gov/files/fra_net/1884/1999%2011%2017%20-%20Steam%20Locomotives%20Final.pdf) · [Union Pacific, Kesseldaten der 4014](https://www.up.com/about-us/history/steam/big-boy-4014) · [NIST/IAPWS, Dampftafel bei 100 °C](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=906704#page=5).

| Filmzeit | Bild und Ton |
| --- | --- |
| 0–12 s | Wasserlinie, vermeintlich beruhigendes Glas, ausgefallene Speisung |
| 12–25 s | Trockene Feuerbüchsdecke, schmelzender Zinnkern mit Dampfstrahl, zitternder Kesselzeiger, abblasende Ventile und Pfeifenakkord bei eingeschaltetem Ton |
| 25–33 s | Bruch in kurzer Zeitlupe, Lichtblitz, Feuer, Dampf, radiale Verzerrung, Trümmerflug und Kesselaufprall |
| 33–44 s | Beschädigte Triebwerke rollen unter konstanter Verzögerung aus. Ein einzelnes Rad läuft in den Sand und kippt auf die Seite. |
| 44–51 s und danach | Langsame Schlussaufnahme vor Red Butte. Depot, Saloon und Laden brennen. Ab „Das Inferno“ übernimmt der freie Orbit, vier Sicherheitshinweise und ein aufklappbarer historischer Vergleich bleiben lesbar. |

Bei keiner der 25 Big Boys aus den Baujahren 1941 und 1944 kam es zu einem solchen Kesselunglück. Die Karte nennt zwei dokumentierte Unfälle anderer Lokomotiven. Bei Louviers in Colorado explodierte am 19. Oktober 1952 bei 15 mph der Kessel der D&RGW 3703 nach Überhitzung der Feuerbüchsdecke durch Wassermangel. Vier Menschen im Führerhaus starben. Bei Gardners in Pennsylvania versagte am 16. Juni 1995 die Decke der Ausflugslok 1278. Bergauf war die Speisepumpe rund zehn Minuten abgeschaltet. Drei Männer wurden schwer verbrüht, die 310 Fahrgäste blieben unverletzt. [ICC-Bericht Nr. 3489 vom 2. Dezember 1952](https://www.drgw.net/info/ICC3489) · [NTSB Special Investigation Report SIR-96/05](https://www.ntsb.gov/safety/safety-studies/Pages/SIR9605.aspx).

Die großen Teile folgen ballistischen Flugphasen mit 9,81 m/s², einem Rückprall und einem begrenzten Gleitweg. Der Kessel trifft nach 2,64 **Effektsekunden** auf. Jedes abgerissene Rohr und jede lose Verschraubung prüft die eigenen gedrehten Vertices gegen die Auflagefläche. Im Gleisbett können einzelne Vertices auf einer Schwelle oder einem Schienenkopf aufsetzen, auf dem Hang legen sich die langen Teile entlang der Böschung. Die Glocke behält einen eigenen Auflagepunkt einschließlich Klöppel. Die originalen Radinstanzen folgen dem rollenden Rahmen. Das zweite Rad der beschädigten Achse bleibt samt Achsstummel zurück. Das Modell berechnet keine gegenseitigen Trümmerkollisionen und keine Spannungen im Stahl.

Im Innenbild bleibt das Objektiv unter der Decke und innerhalb der Seitenbleche. Während der Kamerafahrten dreht Ziehen den Blick, Umschalt-Ziehen bzw. die rechte Taste verschiebt ihn. Zwei Finger verschieben und zoomen, das Mausrad zoomt. Nach dem Loslassen federt der Versatz zurück. Die Gesten betreffen nur das gerenderte Bild. Vor dem nächsten Kameraschritt stehen wieder die unveränderten Filmkoordinaten bereit.

Das Feuer integriert Emission und Absorption zwischen Eintritt und Austritt des Strahls im Objektraum. Eine separate Tiefentextur enthält die Tiefe der bereits gezeichneten Bauteile. An Dach, Rost und Boden endet die Integration weich. Vier vorab berechnete Rauschoktaven und zwei versetzte Strömungskoordinaten formen die aufsteigenden Flammen. Heiße Bereiche leuchten gelbweiß, kühlere gehen über Rot in Ruß über. Das Feuerfeld unter dem Gewölbe folgt dem tatsächlichen Bogenprofil. Ein gemeinsamer Instanzpuffer zeichnet die Brandherde. Stokerstrahlen und Zinnpfropfendampf haben auslaufende Ränder. Die aufsteigenden Rußballen bilden räumliche Dichtefelder mit vier beziehungsweise sechs Abtastungen je Strahl. Heller Dampf, Staub und Funken verwenden Partikel. Das ist eine optische Darstellung ohne Verbrennungs- oder Strömungssolver.

**Musik und Lizenz.** Akkordfolge, Schlussmelodie und Synthese sind für diesen Film komponiert, die Musik ist unter CC0 1.0 freigegeben. Zwei leicht verstimmte Saiten und ein abklingendes Obertonspektrum erzeugen jeden Anschlag direkt mit Web Audio. Die Abstände zwischen den Akkorden werden bis zum Bruch kürzer. Mit dem Knall verstummen sie. Ab Sekunde 51 spielt eine leise Mollmelodie im 21-Sekunden-Umlauf. Der Tonschalter steuert auch das Klavier. Abbruch und Wiederherstellung trennen laufende Stimmen. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.de).

**Zum Ende springen** erreicht das brennende Wrack, **Nochmal** startet denselben Ablauf. **Abbrechen**, **Lok wiederherstellen** und Esc stellen Streckenmeter, Ansichtsmodi, Kamera und Licht aus dem Einstieg wieder her. Die Fahrphysik läuft anschließend im vorherigen Zustand weiter. Der Film verwendet eigene Instrumentenwerte. Partikel und Ersatzgeometrien bleiben für eine Wiederholung im Pool. Beim ersten Einstieg durchläuft der echte Composer die Kamera-, Material-, Schatten- und Lichtzustände in einem 96 × 64 px großen Offscreen-Ziel. Eine GPU-Fence trennt die Vorbereitung von der Filmzeit. Die Einstellung für reduzierte Bewegung unterdrückt den Vollbildblitz, die Bildverzerrung und das Kamerabeben. Zur Bildprüfung kann `window.__BIG_BOY__.seekAccident(sekunden, true)` ein Filmbild halten.

### Bildzeiten der Unfallsequenz in R9c

Gemessen in Chrome mit SwiftShader, aktiven Schatten, FXAA, ohne GTAO, an Streckenmeter 318 im Stand. Vorher ist der Median aus zehn Bildabständen der Außenansicht. Die Spitze umfasst die ersten 2,4 Effektsekunden mit Feuer, Dampf und Trümmern. Danach misst der Lauf von 7,8 bis 10 Effektsekunden am Wrack. Die Zeiten sind Software-Renderwerte und erlauben keine Aussage über die Bildrate auf einem realen Handy.

| Grafikprofil und Canvas | Vorher (ms) | Spitze, Median / Maximum (ms) | Danach (ms) | Median der Zeichenaufrufe vorher / Spitze / danach |
| :--- | ---: | ---: | ---: | ---: |
| Niedrig, 1280 × 745 | 150 | 217 / 617 | 167 | 273 / 570 / 294 |
| Mittel, 1280 × 745 | 267 | 317 / 1.000 | 250 | 273 / 618 / 302 |
| Mobil niedrig, 390 × 748 | 133 | 183 / 550 | 125 | 200 / 554 / 251 |

Die Anzahl der Shaderprogramme blieb zwischen dem letzten Bild vor der Detonation und der Spitze in allen drei Läufen konstant. Die Rohwerte liegen zusammen mit den Screenshots in `r9/codex/R9c.jsonl`.

### Bildzeiten der Unfallsequenz in R9d

SwiftShader, Schatten an, FXAA, GTAO aus, Streckenmeter 318. Vorher ist der Median der stehenden Lok aus zehn Bildabständen. Die Explosion umfasst die ersten 4,2 Effektsekunden mit Zeitlupe, Kameraflug und Aufprall. Danach misst der Lauf von 8,7 bis 11 Effektsekunden am stillstehenden Wrack. Die Messung im mobilen Browserformat ersetzt keine Messung auf einem echten Mobilgerät.

| Grafikprofil und Canvas | Vorher (ms) | Explosion, Median / Maximum (ms) | Danach (ms) | Zeichenaufrufe, Median vorher / Explosion / danach |
| :--- | ---: | ---: | ---: | ---: |
| Niedrig, 1280 × 745 | 183 | 167 / 817 | 117 | 273 / 579 / 296 |
| Mittel, 1280 × 745 | 283 | 233 / 683 | 167 | 273 / 579 / 296 |
| Mobil niedrig, 390 × 748 | 92 | 117 / 583 | 67 | 181 / 568 / 284 |

Nach der Offscreen-Probe kamen in allen drei Läufen während der Explosion keine Shaderprogramme hinzu. `r9/codex/R9d.jsonl` enthält die Messwerte und Stichprobengrößen.

### Bildzeiten des Unfallfilms in R10

Chrome mit ANGLE/SwiftShader, DPR 1, Schatten an, FXAA, GTAO aus. Gemessen sind Browser-Bildabstände einschließlich Kamerafahrten und Effekten. Die Außenansicht bei Streckenmeter 318 liefert je zehn Bilder vor und nach dem Film, der weiterbrennende Schauplatz neun Bilder nach Sekunde 51. Der Filmmedian umfasst diesmal den **gesamten Film nach dem Vorladen**. Die R9d-Spalte „Explosion“ oben erfasste nur das kurze Zeitfenster um den Kesselbruch.

| Profil und Canvas | Vorher (ms) | Filmmedian (ms) | Langsamstes Filmbild (ms) | Brennendes Wrack (ms) | Nach Reset (ms) | Zeichenaufrufe vor / Film / Wrack / Reset |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| Niedrig, 1280 × 745 | 209 | 183 | 667 | 150 | 167 | 273 / 311 / 313 / 273 |
| Mittel, 1280 × 745 | 350 | 250 | 1.200 | 183 | 309 | 273 / 351 / 313 / 273 |
| Mobil niedrig, 390 × 748 | 67 | 83 | 417 | 67 | 75 | 274 / 211 / 217 / 274 |

Während der drei Filme blieb die Zahl der Shaderprogramme bei 126 / 133 / 121 (niedrig / mittel / mobil). Drei separate mobile Durchläufe samt Abbruch und Wiederholung endeten jeweils mit 432 Geometrien, 41 Texturen und 121 Shaderprogrammen. Der erste Einstieg baut die Effektpuffer auf und wärmt die Shader vor. Auf SwiftShader dauerte das beim niedrigen Desktopprofil 7,7 s und im Mobilformat 6,1 s. Das Profil bleibt für Wiederholungen im Speicher.

Der separate AA-Vergleich verwendet dieselbe pausierte Außenansicht, offene Seitenleiste, Canvas 906 × 725, mittleres Profil und neun Messbilder je Stufe. Die Mediane in ms/Bild betragen **217 / 250 / 733 / 367 / 567** für Aus / FXAA / MSAA 4× / TAA / Supersampling 4×. Die Softwaremessung ersetzt keine Bildzeitmessung auf einem Mobilgerät. Einzelbilder, 2×-Ausschnitte und die Rohmessungen liegen in `r10/codex/`, Datei `R10.json`.

### Bildzeiten mit Feuerbüchsen- und Stadtbrand in R11

Chrome mit ANGLE/SwiftShader, DPR 1, FXAA, Schatten an, AO aus. Die pausierte Außenansicht bei Meter 318 wurde auf beiden Code-Ständen mit identischer Kamera gemessen. Desktopcanvas 1280 × 745 px, Mobilcanvas 390 × 748 px. Angegeben sind die Abstände zwischen Browserbildern in Millisekunden. Außen zwölf Bilder, Schnitt zehn Bilder mit formatfüllender Feuerbüchse, Film bis Sekunde 51 nach der Offscreen-Probe, Inferno zwölf weitere Bilder. Die Schrift bleibt in voller Auflösung.

| Profil | Außen R10 | Außen R11 → R11b | Schnitt R11 → R11b | Filmmedian R11 → R11b | Filmspitze R11 → R11b | Inferno R11 → R11b | Zeichenaufrufe R11b außen / Schnitt / Film / Inferno, Median |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| Desktop niedrig | 217 | 191,5 → 167 | 517 → 483 | 200 → 233 | 1067 → 617 | 158,5 → 200 | 273/156/310/323 |
| Desktop mittel | 317 | 283 → 275 | 891,5 → 833 | 400 → 383 | 1550 → 2233 | 341,5 → 317 | 273/171/407/323 |
| Mobil niedrig, 390 px | 83 | 83 → 83 | 167 → 167 | 83 → 83 | 450 → 533 | 58,5 → 67 | 274/108/261/269 |

Bei geschlossener Feuerbüchse entfällt das Raymarching im Kessel. Im Nahschnitt vergrößern die transparente Wasserfüllung und der große Bildschirmanteil der Flammen die Renderkosten. Die Filmspitze bezeichnet das langsamste Einzelbild im gesamten Ablauf. Auf Mittel fiel sie bei Filmsekunde 14,2 in die Nahaufnahme der trockengefallenen Decke. Die Zahl der Shaderprogramme blieb nach dem Vorwärmen im Film bei 166 / 171 / 151 (niedrig / mittel / mobil). Drei mobile Rückbauten endeten mit jeweils 442 Geometrien, 43 Texturen und 151 Shaderprogramme. Der GPU-Test verschob eine opake Wand bei gleichbleibendem Feuer vor, in und hinter das Volumen. Mit und ohne MSAA nahm die gemessene Lichtmenge von null bis zur freien Sicht zu. FXAA, MSAA und Kontaktschatten ließen sich im Kesselschnitt ohne WebGL-Fehler wechseln. Rohdaten und 35 Kontrollbilder liegen in `r11/codex/` (`R11.json`, `R11b.json`). Die Mobilwerte stammen vom Software-Renderer.

### Bildzeiten in R12

Chrome mit SwiftShader und FXAA, Schatten an, Kontaktschatten aus. Desktop 1280 × 820, Mobilprofil 390 × 844. Die ruhenden Ansichten enthalten zehn bis zwölf Bildintervalle, der Film lief nach dem Vorwärmen vollständig durch. Angaben in ms/Bild, Median je Ansicht und zusätzlich das langsamste Filmbild. Im Führerstand steht die Feuertür offen.

| Profil | Außen | Führerstand | Schnitt | Filmmedian | Filmspitze | Inferno | Zeichenaufrufe außen / Führerstand / Schnitt / Film / Inferno, Median |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| Desktop niedrig | 167 | 750 | 467 | 200 | 867 | 183 | 273 / 289 / 157 / 320 / 324 |
| Desktop mittel | 275 | 1367 | 900 | 367 | 2217 | 317 | 273 / 289 / 170 / 425 / 324 |
| Mobil niedrig, 390 px | 67 | 259 | 150 | 83 | 433 | 59 | 274 / 294 / 107 / 258 / 262 |

Die Filmspitze auf Mittel lag bei Filmsekunde 24,7. Der Führerstand mit offener Tür bleibt auf dem Software-Renderer teuer. Die Zahl der Shaderprogramme blieb im vollständigen Film auf jedem Profil konstant. Kontrollbilder und Rohwerte liegen unter `/workspace/shot/bigboy-hd-2026-12-02/r12/codex/` (`R12.json`).

## Grafikmenü und Echtzeitschatten

**Echtzeitschatten** schaltet die gerichtete Schattenkarte und GTAO gemeinsam. Die zuletzt gewählte GTAO-Stufe bleibt gespeichert und kehrt beim Einschalten zurück. Der Hauptschalter greift auch bei per URL vorgegebenem GTAO. Die Farbshader und ein zuvor aktivierter GTAO-Pass bleiben geladen. Bei ausgeschalteten Schatten setzt Three.js pro Zeichenaufruf den Empfang aus, und die Schattenkarte bleibt stehen. Red Butte verwendet ausschließlich die laufende Schattenberechnung für seine Gebäude und Höfe.

Die Sonnenrichtung bleibt in Streckenkoordinaten stabil. Die orthografische Kamera folgt dem Blickziel, wächst stufenweise mit dem Orbit und rastet im Lichtkoordinatensystem auf Texel ein. Die opaken Baugruppen der Lok, Gleise, Brücke, Stadt, Felsen und der Bewuchs werfen Schatten. Boden und Schotter empfangen sie. Glas, Beschriftungen, Wasser, Himmel, Partikel und Leuchteffekte bleiben als Schattenwerfer ausgenommen. Der Fluss empfängt Brücken- und Uferschatten auf der Wasserfarbe. In der Pause bleibt die Karte bei unveränderter Ansicht erhalten. **Kantenglättung** bietet Aus, FXAA, MSAA 4×, TAA und Supersampling 4×. Der WebGL2-Treiber muss vier Samples für das verwendete RGBA16F-Format melden, damit MSAA wählbar ist. Beide HDR-Ziele des Composers erhalten vier Samples. TAA sammelt bis zu 16 Halton-Projektionen (Basen 2 und 3) und klemmt die Verlaufsfarbe an das Minimum und Maximum einer 3 × 3-Pixel-Nachbarschaft. Bei Kamerawechsel, Fahrt und Film wird nur das aktuelle Bild räumlich geglättet. So hinterlassen Rauch und Funken keine alten Silhouetten. Supersampling mittelt vier HDR-Abtastungen vor der ACES/sRGB-Ausgabe. Grenzen und Geräte-Voreinstellungen stehen in den Stellschrauben.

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

R3 rendert die Außenansicht bei DPR 1 intern mit 1400 × 785 Pixeln (hoch) oder 1260 × 707 (niedrig). Holz, Schotter, Wüstenboden und Pflanzen verwenden diffuse Materialien. Die Schattenkarte bleibt im vermessenen Streckenabschnitt während der Fahrt zwischengespeichert. Automatisches AO war bei der gemessenen SwiftShader-Bildrate aus. Während der R3-Fahrmessung wurde jeder Bildweg gegen Geschwindigkeit und realen Bildabstand geprüft. Die größte Abweichung lag unter 0,001 mm. Eine manuelle AO-Stufe fügt Normalen-, Tiefen- und Filterdurchläufe hinzu.

Der frühere Abnahmelauf auf hoher Stufe ergab für Pause / Fahrt 283,3 / 283,3 ms auf dem Ausgangsstand und 650,0 / 750,0 ms auf R1. Die Tabelle zeigt die Wiederholungsmessung.

In R3 speichert das Richtungslicht den Schatten von Kessel, Fahrwerk und rotationssymmetrischen Radreifen. Ein Wechsel der Schnittansicht oder eine Winkeländerung von mehr als 0,001 rad am Vordertriebwerk oder Tender aktualisiert die Karte. Kuppelstangen und einzelne Speichen werfen in R3 keinen mitdrehenden Schatten. Die Schwellen empfangen den Schatten der Lok. (Später ersetzt: R8 verwendet alle opaken Laufwerksteile und die sichtbare Szenerie.)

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

Für den direkten Vergleich wurde der vor dem Review gesicherte R4-Zwischenstand mit derselben Messroutine erneut gerendert. Kamera, Streckenmeter −40, Auflösung und Stichprobengröße entsprechen der R4-Messung. Millisekunden pro Bild, Zeichenaufrufe und Dreiecke sind je Zelle in dieser Reihenfolge angegeben.

| Stufe und Zustand | R4 aus | R4b aus | R4 an | R4b an |
| :--- | ---: | ---: | ---: | ---: |
| Hoch, Pause | 283,3 / 261 / 394.099 | 283,3 / 261 / 396.295 | 283,3 / 264 / 394.273 | 283,3 / 264 / 396.483 |
| Hoch, Fahrt 0,65× | 283,4 / 261 / 394.237 | 283,3 / 261 / 396.433 | 283,3 / 264 / 394.409 | 283,4 / 264 / 396.621 |
| Niedrig, Pause | 200,1 / 261 / 340.300 | 200,0 / 261 / 342.462 | 200,0 / 264 / 340.474 | 200,0 / 264 / 342.650 |
| Niedrig, Fahrt 0,65× | 200,0 / 261 / 340.456 | 200,0 / 261 / 342.658 | 200,1 / 264 / 340.634 | 200,1 / 264 / 342.848 |

### Vergleich R4 und R5

Das Vergleichsprotokoll verwendet Chrome mit SwiftShader. R5b wurde nach Abschluss des Rohrreviews gemessen. Die R4-Referenz ist `05ed2c7` (Modell `5be1904`). Niedrig und Mittel stammen aus dem R5-Vergleich. Für Hoch wurde R4 unmittelbar nach R5b aus Git erneut geladen und in allen acht Zuständen gemessen. Dunkle Außenansicht, DPR 1, Canvas 1400 × 785, gleiche interne Auflösung wie R4. Pro Zustand drei Läufe mit jeweils 14 Aufwärmbildern und 20 gemessenen Bildabständen. Angegeben ist der Median der drei Mediane in **ms je Bild / Zeichenaufrufen / Dreiecken**. „Mittel“ entspricht der hohen Geometrie mit ausgeschaltetem AO und Schatten. Das automatische AO blieb auf SwiftShader auch auf der hohen Stufe aus. Pause und Fahrt nutzen die R4-Kamera an Meter −40. Die ruhende Flusskamera an Meter 504 blickt von `[12, 2.4, 16]` auf `[-6, -3.4, 0]`, die Stadtkamera an Meter 1224 von `[21, 9, -14]` auf `[-4, 3, 18]`.

| Stufe · Szene | R4 aus | R5 inkl. R5b aus | R4 an | R5 inkl. R5b an |
| :--- | ---: | ---: | ---: | ---: |
| Niedrig · Pause | 233,4 / 261 / 342.478 | 183,3 / 260 / 339.614 | 216,7 / 264 / 342.666 | 183,3 / 263 / 339.802 |
| Niedrig · Fahrt 0,65× | 216,7 / 261 / 342.660 | 183,3 / 260 / 339.754 | 233,3 / 264 / 342.848 | 199,9 / 263 / 339.798 |
| Niedrig · Fluss | 300,0 / 242 / 336.554 | 266,7 / 234 / 342.657 | 316,6 / 244 / 336.614 | 266,7 / 236 / 342.717 |
| Niedrig · Stadt | 300,0 / 266 / 352.020 | 233,3 / 263 / 351.459 | 283,4 / 269 / 352.208 | 233,4 / 267 / 351.667 |
| Mittel · Pause | 250,0 / 261 / 396.291 | 266,7 / 260 / 407.690 | 250,1 / 264 / 396.479 | 266,7 / 263 / 407.878 |
| Mittel · Fahrt 0,65× | 266,7 / 261 / 396.439 | 266,7 / 260 / 410.817 | 266,7 / 264 / 396.637 | 300,1 / 263 / 410.012 |
| Mittel · Fluss | 383,3 / 242 / 387.303 | 416,6 / 234 / 418.857 | 366,6 / 244 / 387.363 | 400,0 / 236 / 418.917 |
| Mittel · Stadt | 333,3 / 266 / 403.965 | 350,0 / 263 / 414.245 | 333,3 / 269 / 404.153 | 350,0 / 267 / 414.453 |
| Hoch · Pause | 300,0 / 261 / 396.295 | 291,7 / 260 / 407.696 | 283,4 / 264 / 396.483 | 300,0 / 263 / 407.884 |
| Hoch · Fahrt 0,65× | 299,9 / 261 / 396.427 | 316,6 / 260 / 409.910 | 299,9 / 264 / 396.617 | 300,0 / 263 / 410.151 |
| Hoch · Fluss | 416,7 / 242 / 387.281 | 450,0 / 234 / 418.849 | 424,9 / 244 / 387.341 | 466,6 / 236 / 418.909 |
| Hoch · Stadt | 366,6 / 266 / 403.943 | 399,9 / 263 / 414.237 | 383,2 / 269 / 404.131 | 416,7 / 267 / 414.445 |


Niedrig ist in allen acht Zuständen schneller als R4. In der Außenansicht sinkt der Zähler von 261 auf 260 Aufrufe, mit Loklicht von 264 auf 263. Auf hoher Stufe kostet die Fahrt ohne Licht rund 6 % mehr Zeit, mit Licht liegen beide Stände bei 300 ms. Am Fluss und in der Stadt liegt der Mehraufwand bei 8–10 %. Der größte relative Anstieg der gesamten Reihe tritt bei mittlerer Stufe in Fahrt mit Licht auf (266,7 auf 300,1 ms).

Im R5b-Stand werden außerhalb des aktuellen Kamerabilds liegende Felsen, Kiesel, Schwellen und Gleisbefestigungen vor der Übergabe an die Grafikkarte ausgesondert. Die Flusswerte enthalten die Darstellung der Wasseroberfläche mit gespeicherter Spiegelung. Ein separater Test des Spiegelpasses beim R5-Zwischenstand versetzte den Zug bei fester Kamera mit jedem Bild abwechselnd auf Meter 501 und 507. Mit eingefrorenem Spiegelbild ergaben sich 450 ms, mit Aktualisierung 500 ms. Der zusätzliche Spiegelpass zeichnete 183.343 Dreiecke in 43 Aufrufen. Im normalen Betrieb prüft die Kamera acht benetzte Flussabschnitte. Bei ruhender Ansicht reicht ein Spiegelbild, bei langsamer Bewegung können zwei Zwischenbilder die gespeicherte Projektion benutzen. Die niedrige Stufe rendert das Himmelsbild ohne zusätzlichen Durchlauf. Die Zeiten sind Software-Renderzeiten und erlauben keine direkte Umrechnung in Handy-FPS.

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

## Bildzeiten mit Bremse und Führerstand

Die Tabelle vergleicht R5b (`17d0f06`) und R6 auf demselben SwiftShader-Renderer bei DPR 1 und 1400 × 785 Canvaspixeln. Beide Stände starten bei Meter −40 im Preset Anfahrt und fahren mit 0,65×. Außenkamera und Qualitätsstufen entsprechen R5. Die Führerstandkamera blickt von `[-13.55, 3.55, 0.18]` nach `[-10.9, 3.23, 0]` bei geöffnetem Kesselschnitt. So sind auch die Kosten des Sichtmodus vergleichbar. Die neue Tour benutzt den geschlossenen Führerstand. In Schnittansichten blendet das Spiel die äußeren Betriebslichter aus.

Jede Zelle enthält **ms pro Bild / Zeichenaufrufe / Dreiecke**, jeweils den Median aus drei Durchläufen mit 14 Aufwärmbildern und 20 Messbildern. Mittel verwendet hohe Geometrie bei deaktiviertem AO und Schatten. Rohdaten für beide Stände liegen neben den Screenshots in `r6/codex/R5.jsonl` und `R6.jsonl`.

| Stufe · Kamera | R5 Licht aus | R6 Licht aus | R5 Licht an | R6 Licht an |
| :--- | ---: | ---: | ---: | ---: |
| Niedrig · Fahrt | 183,4 / 260 / 339.710 | 183,3 / 263 / 358.373 | 200,0 / 263 / 339.881 | 183,3 / 266 / 358.557 |
| Niedrig · Führerstand | 650,0 / 257 / 321.164 | 583,2 / 273 / 350.287 | 650,0 / 309 / 417.144 | 575,0 / 273 / 350.883 |
| Mittel · Fahrt | 275,0 / 260 / 410.819 | 266,6 / 263 / 444.716 | 283,3 / 263 / 410.704 | 266,7 / 266 / 444.786 |
| Mittel · Führerstand | 1083,3 / 269 / 391.776 | 966,6 / 286 / 437.388 | 1041,7 / 270 / 390.143 | 958,3 / 286 / 438.317 |
| Hoch · Fahrt | 316,7 / 260 / 409.613 | 300,0 / 263 / 444.404 | 316,7 / 263 / 409.655 | 300,0 / 266 / 444.496 |
| Hoch · Führerstand | 1250,0 / 297 / 574.239 | 1066,6 / 315 / 623.506 | 1224,9 / 335 / 597.105 | 1050,0 / 315 / 623.773 |

In der Außenfahrt erhöht das zusätzliche Fahrwerk die Zahl der Zeichenaufrufe um drei. Im Führerstand zeichnet der Renderer die beweglichen Griffe und Zeiger gemeinsam. Die undurchsichtige Stehkesselrückwand füllt im Führerstand früh den Tiefenpuffer, sodass der Renderer verdeckte Teile des Kessels günstiger zeichnen kann. Druckanzeigen aktualisieren ihren DOM-Wert erst bei einer Änderung um ein Hundertstel bar. Die niedrige Stufe wurde nach dieser Optimierung vollständig wiederholt. Eine Vormessung der Außenfahrt ohne Licht lag bei 208,3 ms, der Schlusslauf bei 183,3 ms.

Bei 390 × 844 ergab ein ergänzender Kurzlauf im Führerstand ohne Kesselschnitt auf niedriger Stufe 266,6 ms/228 Aufrufe für R5 und 200,0 ms/248 Aufrufe für R6 (14 Aufwärmbilder, 20 Messbilder, jeweils das Sichtfeld des betreffenden Stands). Die Werte stammen vom Software-Renderer.

## Bildzeiten der zwölfteiligen Tour

Die Vergleichskameras zeigen die Außenfahrt und den Führerstand mit geöffnetem Kesselschnitt. Beide laufen ab Streckenmeter −40 bei 0,65×, mit eingeklapptem Pult, 1400 × 860 px Fenstergröße und 1400 × 785 px Canvas. Chrome rendert mit SwiftShader. Jede Zelle enthält ms/Bild, Zeichenaufrufe und Dreiecke als Median aus drei Durchgängen mit je 14 Aufwärm- und 20 Messbildern. Mittel verwendet die hohe Modellauflösung mit ausgeschaltetem AO und ausgeschalteten Schatten. Der Kesselschnitt im Führerstand behält bei beiden Lampenschalterstellungen seine Arbeitsbeleuchtung. Die Rohdaten der einzelnen Läufe stehen in `r6/codex/R6.jsonl` und `r7/codex/R7.jsonl`.

| Stufe · Kamera | R6 Licht aus | R7 Licht aus | R6 Licht an | R7 Licht an |
| :--- | ---: | ---: | ---: | ---: |
| Niedrig · Fahrt | 183,3 / 263 / 358.373 | 199,9 / 263 / 370.333 | 183,3 / 266 / 358.557 | 200,0 / 266 / 370.665 |
| Niedrig · Führerstand | 583,2 / 273 / 350.287 | 600,0 / 276 / 362.440 | 575,0 / 273 / 350.883 | 583,3 / 276 / 362.401 |
| Mittel · Fahrt | 266,6 / 263 / 444.716 | 283,4 / 263 / 465.821 | 266,7 / 266 / 444.786 | 291,6 / 266 / 465.904 |
| Mittel · Führerstand | 966,6 / 286 / 437.388 | 1049,9 / 289 / 460.486 | 958,3 / 286 / 438.317 | 1049,9 / 288 / 461.362 |
| Hoch · Fahrt | 300,0 / 263 / 444.404 | 316,6 / 263 / 464.434 | 300,0 / 266 / 444.496 | 316,6 / 266 / 464.464 |
| Hoch · Führerstand | 1066,6 / 315 / 623.506 | 1150,0 / 357 / 676.168 | 1050,0 / 315 / 623.773 | 1116,6 / 316 / 664.045 |

In der Außenfahrt zeichnen die beiden Stände je 263 Aufrufe ohne Licht und 266 mit Licht. Turbine, Ölpumpen und Conduit sind nach Material zusammengefasst. Die Leitungstransparenz in den Lehransichten belegt zwei zusätzliche Aufrufe für instanzierte Striche und wandernde Punkte. Bei Pause bleiben die Pfadpuffer erhalten. Die Zeitmessung schließt die Wegstrecke der Fahrt ein. Im Kesselschnitt auf hoher Stufe variiert die Zahl der mitgemessenen Schattenbilder mit dem erreichten Kurvenabschnitt. Die Rohdaten führen deshalb alle drei Durchgänge einzeln auf.

Der Kontrolllauf bei 390 × 844 px nutzte die niedrige Stufe, die Führerstandkamera bei ausgeschaltetem Licht und geschlossener Kesselhülle. R6 lag bei 200,0 ms und 248 Aufrufen, R7 bei 200,0 ms und 250 Aufrufen. Die 20 Messbilder nach 14 Aufwärmbildern stammen vom Software-Renderer.

## Bildzeiten mit Echtzeitschatten und AA

Chrome mit SwiftShader, dunkle Außenfahrt ab Streckenmeter −40 im Preset Anfahrt, 0,65×, Betriebslicht aus, kein GTAO, Fenster 1400 × 860 px und DPR 1. Die Werte sind Mediane aus drei Durchläufen mit jeweils 14 Aufwärmbildern und 20 gemessenen Bildabständen. Jede R8-Zelle enthält **ms/Bild / Zeichenaufrufe / Dreiecke**. Die R7-Spalte gibt die oben dokumentierten Vergleichswerte wieder (263/266 Zeichenaufrufe).

| Profil | Schatten aus, AA aus | Schatten aus, AA an | Schatten an, AA aus | Schatten an, AA an | R7-Fahrt, Licht aus/an (ms) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Niedrig | 216,7 / 267 / 372.263 | 216,7 / 267 / 372.305 | 266,7 / 511 / 725.039 | 266,7 / 511 / 724.693 | 199,9 / 200,0 |
| Mittel | 350 / 266,5 / 464.397,5 | 366,5 / 266 / 464.237 | 449,9 / 510 / 906.858 | 450 / 510 / 907.051 | 283,4 / 291,6 |
| Hoch | 400 / 266 / 464.233,5 | 416,7 / 266 / 464.212,5 | 483,3 / 510 / 906.414 | 491,7 / 510 / 906.588 | 316,6 / 316,6 |

Ein Kontrolllauf des R7-Quellstands mit derselben Chrome-Konfiguration lag bei 266,6 / 400,0 / 450,1 ms für Niedrig / Mittel / Hoch. Entsprechend dem ursprünglichen R7-Profil war der Schattenpass für Mittel ausgeschaltet. Gegen diesen Kontrolllauf liegt R8 bei Niedrig mit Schatten und AA ungefähr gleichauf, bei Mittel ohne Schatten und mit AA rund 8 % darunter und bei Hoch mit Schatten und AA rund 9 % darüber.

Der Schattenpass zeichnet beim Fahren auch die bewegten Laufwerksteile und die sichtbare Szenerie. Die niedrige Stufe hält Schattenkarte und Szenenauflösung kleiner. Die Zeitwerte stammen vom Software-Renderer. Für R8 steht ein Test auf einem echten Mobilgerät aus. Die Rohwerte liegen bei den Screenshots in `r8/codex/R8.jsonl`.

## Bildzeiten mit Supersampling

R9 verwendet dieselbe Außenfahrt wie R8 mit eingeschalteten Schatten und einer Canvas von 1400 × 785 px. Pro Einstellung laufen zwei Durchgänge mit je sieben Aufwärmbildern und zwölf gemessenen Bildabständen. Die Tabelle zeigt den Median der beiden Durchgangsmediane in **ms/Bild**, gerundet auf ganze Millisekunden.

| Profil | Aus | FXAA | Supersampling | R8 mit AA an |
| :--- | ---: | ---: | ---: | ---: |
| Niedrig | 250 | 275 | 525 | 267 |
| Mittel | 442 | 433 | 754 | 450 |
| Hoch | 458 | 458 | 729 | 492 |

Die Außenfahrt zeichnet je Bild 510–511 Aufrufe. Die längeren Bildzeiten mit Supersampling fallen bei praktisch gleicher Zahl an Zeichenaufrufen an. Am Führerbremsventil (Führerhaus-Tour, Station 3) benötigt Hoch mit Supersampling im Stand **2.225 ms/Bild** bei 233 Zeichenaufrufen. Die Mobilansicht wurde bei 390 px in Chrome geprüft. Die GPU-Leistung auf einem echten Mobilgerät bleibt offen. Die Rohwerte liegen bei den Screenshots in `r9/codex/R9.jsonl`.

## Druckluftbremse und Führerstand

Das Führerbremsventil regelt den Druck der durchgehenden Hauptleitung. Eine Drucksenkung lässt die beiden Steuerventile Luft aus ihren Hilfsbehältern in die Zylinder abgeben. Die Leitung am Tender folgt mit Verzögerung. Beim Lösen laden Leitung und Hilfsbehälter nach, die Zylinder entlüften. Die Zusatzbremse beaufschlagt ausschließlich die Lok. An der Lok wirkt jeweils der größere der beiden Zylinderdrücke. Die Pumpe füllt den Hauptbehälter zwischen 7,7 und 8,4 bar. Das Anschlussverzeichnis umfasst einschließlich Generator, Öl- und Wasserleitungen 173 Rohrläufe und 346 Enden. In fünf Streckenposen und bei maximaler Artikulation beträgt der größte Endversatz rund 1,001 mm bei 5 mm Toleranz.

Für die Klotzkraft verwendet das Lehrmodell 56 % des Fahrzeuggewichts bei 3,6 bar. Der Reibwert fällt nach `0,135 + 0,155 / (1 + |v| / 7,5)` mit der Geschwindigkeit in m/s. Lok und Tender wiegen zusammen 548 t. Zugkraft und Reibung wirken gleichzeitig. Beim Ausrollen kann die Bremse das Tempo bis auf null senken. Der Wegzähler integriert denselben Radweg wie das Gleis und hält den letzten Bremsweg nach dem Anhalten fest. Im Test mit geschlossenem Regler und Vollbremsung aus 60 mph hält die Maschine nach **353,5 m in 23,9 s**. Die Koeffizienten dienen der Anschauung und sind keine vermessene Bremskennlinie von 4014.

Station 10 zeigt zunächst den türkisen freien Klotz und den sichtbaren Spalt. Nach zwei Simulationssekunden leitet sie die Vollbremsung ein. Der Klotz schließt am Rad rotgold, die Markierungen auf der Kolbenstange zeigen den Hub. Bei Sekunde elf wechselt die Ansicht zum Führerbremsventil. Station 9 führt ins Führerhaus. Die eigenständige Führerhaus-Tour wird dort und in der Bremsstation angeboten. Die gewählte Armatur trägt eine Markierung mit Namen. Hebel, Handräder und Zeiger erhalten zusätzlich einen warmen Glanz direkt auf der Geometrie. Griffe lassen sich antippen, die Auswahlliste erreicht auch eng benachbarte Hähne. Regler, Umsteuerung und beide Bremsventile teilen ihren Zustand mit dem Pult. Die Manometer zeigen Kesseldruck, modellierten Stokerzweigdruck, Hauptbehälterdruck und beide Bremsdrücke. Die zwei Wasserstände reagieren auf Verbrauch, Injektor und Speisepumpe. Stoker und Verteildüsen beeinflussen das Feuer, der Bläser den Saugzug.

## Geführter Rundgang im Führerhaus

Der Rundgang beginnt in Station 9 oder 10 der Technik-Tour, am Pultknopf **In den Führerstand** oder über **Tour** im Armaturen-Picker. Jede Armatur hat einen festen Bildausschnitt, eine projizierte Markierung, einen Mess- oder Zustandswert und zwei bis vier Sätze zur technischen Funktion, zu ihren Folgen im Betrieb oder zur Geschichte der Lok. Die Vorführaktionen stehen unter dem Text. Zurück, Weiter, Stationspunkte und Pfeiltasten wechseln das Motiv. Esc kehrt in die vorherige Ansicht zurück. Auf Mobil bleibt die Karte einklappbar.

Das Modell orientiert sich an der Aufgabenteilung mit Lokführer rechts und Heizer links. Die Bremsventile und die Kraftumsteuerung sitzen beim Lokführer. Wasserstand und Stoker liegen beim Heizer. Der Frischdampfinjektor der 4014 saß rechts, der Elesco-Abdampfinjektor mit vorgeschalteter Kreiselpumpe links. Die vereinfachte Speisepumpe mit Vorwärmer bleibt im Modell und ist in der Erklärung als solche gekennzeichnet. Bauform und Anordnung orientieren sich an Fotografien erhaltener Kohlemaschinen. Der Sichtöler und der 32-V-Schaltkasten sind Anschauungsmodelle. [Führerhaus der UP 4005 im Forney Transportation Museum](https://commons.wikimedia.org/wiki/File:Union_Pacific_4005-g.jpg) · [Heizerseite der UP 4018](https://commons.wikimedia.org/wiki/File:Union_Pacific_Big_Boy_4-8-8-4_-4018_09.2006_4.jpg) · [Railway Age, zeitgenössischer Bericht zur Baureihe, Oktober 1941](https://www.railwayage.com/wp-content/uploads/2022/07/RA-Reprint-Big-Boy-1941.pdf#page=8).

Die Quellen des Betreibers belegen Kohlezeit, Öl-Umrüstung und die gelenkige Umsteuerwelle aus Station 9 und dem Führerhaus-Hotspot. Die Rostfläche von rund 14 m² entspricht den 150 Quadratfuß im Datenblatt. [Union Pacific, Daten der 4014](https://www.up.com/about-us/history/steam/big-boy-4014) · [Union Pacific, Ausbau des Stokers bei der Öl-Umrüstung](https://www.up.com/news/heritage/august-steam-8-11-2016) · [Union Pacific, Arbeiten an der gelenkigen 4014](https://www.up.com/news/heritage/steam-update-08-25-2017).

Für die Arbeitsweise der Armaturen stützen sich die Texte auf Betriebs- und Herstellerunterlagen. Stoker und Verteildüsen dosieren getrennt Fördermenge und Verteilung. Für die automatischen Zugbremsen gilt das Westinghouse-Prinzip. Glocke und Pfeife folgen den US-Signalregeln. [Charles F. Lockhart, Lehrbuch für Lokführer und Heizer](https://upload.wikimedia.org/wikipedia/commons/5/5e/Practical_instructor_and_reference_book_for_locomotive_firemen_and_engineers-_a_practical_treatise_.._%28IA_practicalinstru00lock%29.pdf) · [Stoker-Lehrunterlage mit MB-Verteiler](https://sfrhms.org/wp-content/uploads/2019/08/SteamLoco-5.pdf#page=9) · [Westinghouse, US-Patent 288388](https://patents.google.com/patent/US288388A/en) · [Pyle-National, Betriebsunterlage zum 32-V-Turbogenerator](https://www.thebackshed.com/forum/uploads/Chopperp/2025-04-21_123702_Pyle-National%20Steam%20Locomotive%20Lighting%20Equipment.pdf#page=14) · [Union Pacific, Betriebsregeln 5.8.1 und 5.8.2](https://www.up.com/content/dam/upcom/supply/documents/gcor.pdf#page=62).

Die Feuertür erklärt den Blick auf Rost und Gewölbe, dosierte Zweitluft und die Folgen kalter Zugluft. Die Bläserstation greift den möglichen Flammenrückschlag im Tunnel auf. Wasserstand und Probierhähne erklären den Schutz der Feuerbüchsdecke und nennen Schmelzpfropfen als allgemeine Bauform. [Railway Educational Association, Heizer-Ausbildung von 1927](https://www.rgusrail.com/manual/baker_fpi_2/baker_fpi_2.pdf) · [RAIB, Flammenrückschlag im Wood Green Tunnel](https://www.gov.uk/raib-reports/blowback-of-a-locomotive-fire-at-wood-green-tunnel-london-on-27-may-2012) · [NTSB, Feuerbüchsdeckenbruch und Schmelzpfropfen](https://www.ntsb.gov/safety/safety-studies/Documents/SIR9605.pdf).

Bedienbare Vorführungen laufen auf der bestehenden Physik am festgehaltenen Streckenpunkt. Beim Bremsversuch bewegt sich das Doppelmanometer. Die Vorführung am Regler zeigt den Schieberkastendruck. Beim Speisen steigt der Kesselwasserstand, beim Lichtversuch schaltet das Modell den Generator und die Lampen. Der Rundgang wechselt dazu vorübergehend in den Stand und stellt beim Schließen den gespeicherten Zustand von Physik, Bremse, Vorräten, Ansichtsmodi und Kamera wieder her. Die Lichtwahl der Vorführung wird währenddessen aus dem gespeicherten Spielerprofil herausgehalten.

## Technik-Tour und Tenderverbrauch

Die Stationen führen vom Drehzapfen über Feuerbüchse, Überhitzer, Dampfverteilung, Kolbenschieber und Walschaerts-Steuerung zu Blasrohr und 8-Schlag. Es folgen Führerstand, Bremse, Stromversorgung und Tender. Station 1 beginnt im Bogen mit dem tatsächlichen Ausschwenkwinkel. Nach neun Simulationssekunden folgt die Gesamtansicht. Die drei Ansichten sind auch direkt wählbar. Bis 660 px Fensterbreite lässt sich die Tourkarte auf Titel, Messwert und Navigation einklappen. Ihre geöffnete Höhe ist begrenzt. Die Projektion hält die Nahansicht oberhalb der Karte. Im Gelenkdetail von Station 4 unterscheiden sich Kugelsitze und Außenhülse farblich vom Schieberohr. `window.__BIG_BOY__.cameraSettled` meldet das Ende des Kameraflugs.

In Station 11 öffnet sich die vordere Hälfte des Generatorgehäuses. Hilfsdampf erscheint blau, die 32-V-Leitungen erscheinen gold. Der Dynamo liegt links auf der Heizerseite. Für die Vorführung schaltet die Tour die Betriebsbeleuchtung ein. Beim Weitergehen oder Beenden stellt sie den vorherigen Schaltzustand wieder her. Die Einstellung im lokalen Speicher bleibt die des manuellen Schalters. Das Modell zeigt einen Generator in der Anordnung ab 1946.

Die letzte Station zählt Liter Wasser und Kilogramm Kohle in Simulationszeit. Der größere Anteil aus Dampfbedarf und indizierter Leistung bestimmt die Auslastung, begrenzt auf 100 %. Wagenkörper, Leitungen, Schüttung und Schnittfläche bleiben beim Einschwenken im selben Koordinatensystem. Die Haufenhöhe folgt dem Vorrat in Schritten von 0,2 % bis hinunter zu den Schrägblechen. Kohle im Trog rückt je Schneckenumdrehung um eine Ganghöhe vor. Die Reserven veranschaulichen den Verbrauch. Bei einem ausgerichteten Halt am Wasserturm schwenkt der Ausleger über die Füllluke. Der sichtbare Strahl füllt den Tank bis zur Kapazität, die Vorratsanzeige und der Kesselschnitt folgen dem tatsächlichen Füllstand. Bei Weiterfahrt versiegt der Strahl sofort. Eine Betriebsunterbrechung bei leerem Tender ist offen.

Die Tenderangaben verwenden US-Flüssiggallonen und amerikanische short tons. Das Modell bildet den Kohlebetrieb ab. Die restaurierte 4014 fährt seit der Rückkehr im Mai 2019 mit No. 5 Heizöl. [Union Pacific, Big Boy No. 4014](https://www.up.com/about-us/history/steam/big-boy-4014) · [Big Boy Information Center, Leistungsangaben](https://www.trainweb.us/jlsrr/bigboy/information/dimensions/dimensions.htm) · [Tender](https://www.trainweb.us/jlsrr/bigboy/information/tender/tender.htm).

## Stellschrauben und Kennwerte

| Parameter | Wert | Bedeutung |
| :--- | :--- | :--- |
| `bb-stoker.js` | Förderachse 1,59 m über Schiene, 0,32 m seitlicher Versatz | Kugelschalen bleiben samt Hülse unter beiden Fahrzeugböden. |
| `bb-crown.js` | Scheitel 3,92 m, Stahl 38 mm, Referenzspiegel 4,36 m | Die Höhe der Stahlunterseite fällt bis zum Seitenblech um 0,51 m. |
| `bb-volume-fire.js` | 64³ RGBA-Werte, 16 / 26 / 36 Schritte je Strahl | Niedrig / Mittel / Hoch. Feuerball aus 4 oder 6 überlappenden Volumen, Brand danach aus höchstens 17 oder 28 Instanzen. Für die dunklen Rauchfahnen genügen 4 oder 6 Schritte je Strahl, am Boden liegen 84 oder 168 Schlackestücke. |
| `bb-wreck-ground.js` | Stützflächen bis ±80 m, Suchraster 2 m | Höhen aus baryzentrischer Interpolation auf den verformten Dreiecken am Unfallort. |
| `bb-film-camera.js` | Horizontal ±0,41 rad, vertikal ±0,20 rad, Verschieben je Achse ±12 % des Zielabstands, Zoomfaktor 0,77–1,30 | Rückfederung mit Rate 1,7/s bis zum frei erkundbaren Schlussbild. |
| `bb-air-brake.js` | Fahrt/Lösen 5 bar, Betrieb 4,35 bar, Vollbremsung 3,55 bar | Ziel-Hauptleitungsdruck. Der Zylinderdruck ist auf 3,6 bar begrenzt. |
| `bb-brake-rig.js` | 67 mm Löseweg, Anlage ab 1,05 bar | Für die Nahansicht vergrößerter Leerhub. Weitere Drucksteigerung erhöht die Klotzkraft. |
| `bb-crew-desk.js` / `bb-cab-tour.js` | 23 Stationen, Sichtfeld 36° / 61° in der Führung, Vorführfenster 7 Simulationssekunden | Der freie Nahorbit im Führerstand reicht bis 0,35 m. Die freie Mobilansicht nutzt 76°. |
| `wheels.driverDiameter` | `1,727 m` (68") | Kompakte Güterzug-Boxpok-Treibräder (16 Stück) |
| `cylinder.bore × stroke` | `0,603 × 0,813 m` | 4 identische Frischdampfzylinder (23¾" × 32") |
| `cylinder.valveBore` | `0,305 m` (12") | Innen einströmender Kolbenschieber (max. ~190 mm Hub) |
| `layout.hingeX` | `-0,70 m` | Drehzapfen zwischen starrem Hinter- und schwenkbarem Vordergestell |
| `track.demoCurveRadius` | `87,3 m` (20°) | Vorbildgerechter Mindestkurvenradius mit sichtbarem Kessel-Überhang |
| `thermo.ratedPressureBar` | `20,7 bar` (300 psi) | Betriebsdruck (Sattdampf ~216 °C, Elesco-Heißdampf ~395 °C) |
| `identity.maxTractiveEffortKN` | `602,2 kN` | Anfahrzugkraft (135.375 lbf) |
| `identity.maxIndicatedPowerPS` | `6.390 PS` (4.700 kW) | Bezugsleistung für den lastabhängigen Tenderverbrauch |
| `layout.tender` | Länge 14,8 m, Breite 3,22 m, Seitenwand bis 4,28 m | Kohletender mit 94,6 m³ Wasser und 25,4 t Kohle. Achsabstände sind ab Tendervorderkante nach hinten angegeben. |
| `TENDER_SUPPLY` | 25.000 US-gal, 28 short tons, späterer Aufsatz 32 short tons | 1 US-gal = 3,785411784 l, 1 short ton = 907,18474 kg. Volllastgrenzen 12.500 gal/h und 22 short tons/h, entsprechend 47,32 m³/h und 19,96 t/h. |
| `generatorAxis` | x −8,65 m, y 4,68 m, z −0,42 m | Wellenmitte vor dem Führerhaus. Rotor im Lehrschnitt mit 6,4 rad/s verlangsamt dargestellt. |
| `layout.tender.wheelRadius` | 0,457 m | Zwei Achsen im Drehgestell und fünf unter dem hinteren Tank. |
| `bb-route.js` | 2016 m, Seed 4014, Radien 302 / 370 m | Zwei Paare gegenläufiger Bögen. Übergänge von 24 und 36 m mit stetiger Krümmung. Tangentenintegration alle 2 m. Einstieg der Gelenktour bei Meter 78. |
| `bb-track.js` | 1024 oder 2304 Schwellenabstände à 0,56 m | Der Gleisausschnitt misst 573,44 m mit 288 Bandsegmenten. Für den Überblick über beide Weichen ab 210 m Kameradistanz wächst er auf 1290,24 m mit 648 Segmenten. Wechsel alle 32 Schwellen, Befestigungen an den inneren 128 Schwellen. An beiden Brückensitzen endet das Schotterprofil exakt auf dem Widerlager. |
| `bb-terrain.js` | Neun Streifen à 192 m, Nahgitter 4 m / 8 m, Ferngitter 32 m, Querraster bis ±740 m | Durchgehend ebene Schienen. Beidseits des Planums wechseln aufgeschüttete Böschungen, Einschnitte und Dünen. Die Kanten benachbarter Streifen teilen Höhen, Beleuchtungsnormalen und die Phase der 3,5 m breiten Kies- und Grustextur (256², niedrig 128²). |
| `bb-desert.js` | 13 Felder à 48 m, fünf Vegetations- und Felsgruppen sowie drei 48-m-Kiesfelder in einem zusätzlichen Instanzsatz | Geschichtete Mesas und Sandsteinbänke, Felsnadeln, Kakteen, Salbeibüsche und loses Geröll. Die niedrige Stufe setzt weniger Exemplare. |
| `RIVER`, `BRIDGE_HALF` | Meter 504, Fachwerk zwischen 476 und 532 m | Zwei Stahlüberbauten à 28 m. Sechs 36 cm hohe Stahllager übertragen die Last der Untergurtknoten über Schuh, Kippbolzen und Fußplatte in die steinernen Auflager. Der Wasserspiegel liegt 6,15 m unter Schienenoberkante. Uferpflanzen stehen an der örtlichen Schnittlinie zwischen Tal und Wasser. |
| `TURNOUT`, `SIDING_LENGTH`, `TOWN` | Weichenspitzen bei 1008 und 1736 m, Wasserturm 1193 m, Red Butte 1224 m | Von den 728 m Gesamtlänge liegen 632 m mit 4,40 m Achsabstand parallel. Die beiden 48-m-Weichen verbinden das Nebengleis mit dem Hauptgleis. An jedem Herzstück ersetzt ein Gussprofil mit 44 mm breiter Spurkranzrille den betroffenen Hauptschienenkopf. |
| `bb-water-tower.js` | Ausrichtung ±1,2 m längs, unter 0,025 m/s, 1,35 s Schwenkzeit, 0,28 m³/s | Wassernehmen im Stand in Simulationszeit. Der Ausleger folgt der vorderen Tenderluke. |
| `tankMotion` | Wasserstand 3,04 m unter dem Dach bei 3,79 m, Eigenkreisfrequenzen 3,1 / 4,0 rad/s, Dämpfung 1,65/s | Zielsteigungen −a/g und v²κ/g in den beiden Tenderachsen. Grenzen der Steigungen ±0,115 und ±0,185, zwei überlagerte Wellenformen mit Amplitude bis 43 mm. Im Leerlauf beruhigt sich das Wasser, Pause hält den Simulationszeitpunkt fest. |
| `buildRiver` | 96²-Normalenfeld, Spiegeltextur auf hoher Stufe mit halber Kantenlänge | Die Spiegelkamera erfasst Fachwerk, Ufer, Landschaft und große Lokflächen oberhalb des Wassers. Eine unveränderte Ansicht verwendet das letzte Bild erneut. Kleine Kamerabewegungen aktualisieren spätestens beim dritten Bild. Niedrig nutzt nur die Himmelsreflexion. |
| `bb-pipes.js` | Prüftoleranz 5 mm | Anschlusskoordinaten liegen auf der Dichtfläche. Die Tangente zeigt aus dem Aggregat ins Rohr. Die Zahl der Bogenringe richtet sich nach Winkel und Qualitätsstufe. |
| `bb-firebox.js` | Gewölbeweite 2,25 m, Stich 0,67 m, Längsneigung 16 % | Kreisbogengewölbe mit getrennten rußigen Oberseiten und glühenden Unterseiten. Sieben gemauerte Reihen mit versetzten Keilsteinen, 225 mm Steinhöhe und vier tragenden Rohren mit 140 mm Außendurchmesser. |
| `big_boy_settings` | `lights` standardmäßig aus, `shadows` an, `antialias` auf Desktop Mittel/Hoch MSAA 4× bei Unterstützung, sonst FXAA, `aoLevel` automatisch oder 0–3 | GTAO Aus/Niedrig/Mittel/Stark, Radien 0,38/0,52/0,66 m. Berechnung in halber Auflösung, Tiefe ab Mittel in voller Szenenauflösung. Niedrige Hardware startet ohne AO, hohe schaltet bei über 48 FPS automatisch auf Niedrig und bei unter 32 FPS aus (Messfenster 2 s). R8-Werte für AA werden von Wahr/Falsch auf FXAA/Aus übertragen, `ssaa` aus R9 auf `ssaa4`. Die gewählten Stufen und das Betriebslicht bleiben gespeichert. |
| `bb-studio.js` / `bb-camera.js` | 40° Grundsichtfeld, Außenorbit 2,6–950 m, Tour ab 0,42 m | Start und Reset rahmen Lok und Tender ein. Detailflüge verwenden die Stationskoordinaten. Unter dem Rahmen legt die kameranahe Schnittebene Zapfen, Gleitfläche, Kugelsitz und Schieberohr frei. |
| `bb-quality.js` | Niedrig bis 4 CPU-Threads oder 4 GB Gerätespeicher. Mittel bei 5–8 CPU-Threads auf Geräten oberhalb der niedrigen Stufe. | Profilsegmente 32/56/56, Schattenkarten 768²/1536²/2048², Pixeldichte höchstens 1,25/1,5/2, Szenenpuffer 80/93/100 % je Achse. Niedrig spart die Klarlackschicht und das submillimetergroße Relief von Lack und Stahl ein. Supersampling nutzt 2× der Canvas-Kantenlänge. Niedrig, Breiten bis 660 px und Höhen bis 480 px verwenden 1,25×. Menü und Ausgabe behalten die volle Auflösung. |
| `bb-shadows.js` | Halbe Kartenbreite 28–256 m in 4-m-Schritten | Blickziel in Lichtkoordinaten auf Texel gerundet. Niedrig nutzt bei kurzen Bildabständen und kleinem Versatz eine Zwischenbild-Wiederverwendung. |

**Version/Release-Eintrag geprüft (shared/releases.js, Regel 10)**. Release von R8–R12 als Feature v0.3.0 samt Arcade-Patch 0.9.1 für Vorschaubild und Kacheltext (Michi · Astra 6.2).

## Changelog

- **2026-11-27** (`main`, `913f4a3`) – Erstversion `v0.1.0`: Vollständige interaktive 3D-Simulation & Technik-Visualisierung der Union Pacific Big Boy 4014 (4-8-8-4 Simple Articulated) mit prozeduralen PBR-Texturen, Kessel- & Zylinderschnitt, exakter Walschaerts-Steuerung an beiden Triebwerken, 20°-Kurvenfahrt-Artikulation, Kugelgelenk-Dampfrohren, Live-p-V-Diagramm, Thermodynamik-Overlay, Web-Audio und 8-Stationen-Tour.

- **2026-12-02** (`codex/bigboy-hd`, `be160b7`) – Vollständiger Centipede-Tender, neu geformte Front und Kabine, Kesselarmaturen, Radreifen und Steuerung. Versenkte Frontscheiben und gerichtete Reflexe, Kantenglättung im Ausgabepass und wiederverwendete Fahrschatten. Geometrietests prüfen Kontakt, Gelenkschluss, Fenster und Zeichenbudget.

- **2026-12-02 · R3** (`codex/bigboy-hd`, `3154353`) – Federung, beweglicher Tenderübergang, Kohleschnitt, Feuergewölbe und Führerhaus überarbeitet. Endlose Wüstenstrecke mit radwegsynchroner Bewegung und automatischen Kurven, Grafikmenü mit GTAO, Schatten und FPS.

- **2026-12-03 · R4** (`codex/bigboy-hd`, `5be1904`) – Schamottegewölbe und wandgebundene Stehbolzen. Wüstenrelief über 2016 m mit Flussbrücke, Weiche und Wasserturm sowie schaltbare Lokbeleuchtung bei Dämmerung und Nacht. R4b verfeinert Lichtkegel und Lichtflecken, legt den gemauerten Bogen im Seitenschnitt frei und zeigt die Fachwerklager.

- **2026-12-03 · R5** (`codex/bigboy-hd`, `1216654`) – Gemauerter Gewölbeabschluss, Brückenpfeiler mit Vorkopf, Kiesboden, bewegtes Tenderwasser und Flussspiegelung. Zwei Weichen erschließen Red Butte. **R5b Rohrleitungen** verbindet Dom, Überhitzer, Zylinder, Hilfsbetriebe und Tender an vermessenen Anschlüssen. Geländeprofile, Pfeiler und Tankspanten sind verfeinert.

- **2026-12-03 · R6** (`codex/bigboy-hd`, `aec9868`) – Druckluftbremse mit Lok- und Tenderbremsen, bedienbarer Führerstand und zwei neue Tourstationen. Kiesverteilung und Sockel des Brückenpfeilers verfeinert.

- **2026-12-03 · R7** (`codex/bigboy-hd`, `5ed1d08`) – Zwölf Tourstationen mit Gelenk-Nahansicht, 32-V-Turbogenerator, Tenderverbrauch und Wartungswegen. Einklappbare Mobilkarte, farbige Leitungspfade und druckabhängig markierte Bremssohlen.

- **2026-12-03 · v0.2.0** (`codex/bigboy-hd`, `bcbd32a`) – Release von R1–R7 als Feature v0.2.0 (fünf Stichpunkte, Michi · Astra 6.2). Release-Katalog geprüft (Regel 10).

- **2026-12-03 · R8** (`codex/bigboy-021`, `51c501c`) – Schaltbare Echtzeitschatten und Kantenglättung, Schatten im ganzen Nahbereich, Versionsdialog und neues Vorschaubild. Klarere Gelenk- und Bremsansichten, mobiler Bildausschnitt, Pfeiler, Manometer-Siphons und Wasserfassen am Turm.

- **2026-12-03 · R9** (`codex/bigboy-021`, `8c42701`) – Führerhaus-Tour mit 22 quellengeprüften Technikerklärungen, Baugruppen-Explosionsansicht und sieben Stationen zum Kesselbruch mit abhebendem Kessel, Zeitlupe und Wrackansicht (später ersetzt durch den Film in R10). Drei AA-Stufen, Brückenvorschau mit Spiegelung, Kacheltext, angeschlossene Manometer und Detailkorrekturen an Wasser und Gelände.
- **2026-12-03 · R10 (`codex/bigboy-021`, `9528c7f`)** – Fünf AA-Stufen und direkt startender Unfallfilm mit Druckwelle, ausrollendem Wrack, Schäden am Gleis und brennendem Wrack vor Red Butte.
- **2026-12-03 · R11 (`codex/bigboy-021`, `f8bb802`)** – Unterflurstoker und gemeinsame Feuerbüchse für Schnitt, Röntgen und Film. Feuer mit Szenentiefe, Wasserschenkel im Querschnitt und freie Sicht auf den Förderweg (R11b). Der Film verbindet den abschmelzenden Pfropfen mit beweglicher Kamera und eigener Klaviermusik.

- **2026-12-03 · R12 (`codex/bigboy-021`, `c8cd6c7`)** – Frontfenster, Stokerauslauf, sichtbares Feuer und Armaturenabstände korrigiert. Das Inferno prüft die Auflage einzelner Trümmer und ordnet die Szene anhand der Berichte von Louviers und Gardners ein.

- **2026-12-03 · v0.3.0** (`codex/bigboy-021`, `6c84d3b`) – Release von R8–R12 als Feature v0.3.0 (fünf Stichpunkte, Michi · Astra 6.2) mit Arcade-Patch 0.9.1 für die neue Kachel. Release-Katalog geprüft (Regel 10).
