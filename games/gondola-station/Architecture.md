# Architecture.md – 2-Etagen-Funitel-Gondelstation (Galzigbahn-Prinzip · 4 Riesenräder & Doppelseil 3D)

Interaktive, komplett prozedurale Three.js-0.170.0-3D-Simulation einer hochmodernen **2-Etagen-Funitel-Talstation** nach dem echten Vorbild der **Galzigbahn St. Anton** (Doppelmayr Doppelseil-Funitel mit **4 Vertikal-Riesenrädern**, 24er-Kabinen, 4 Federklemmen pro Kabine, DirectDrive & AURO-Prüfstrecke).

## 1. Modulübersicht (`games/gondola-station/`)

| Datei | Aufgabe |
| :--- | :--- |
| `specs.js` | Single Source of Truth für alle Funitel-Stationsmaße (EG `0,0 m`, OG `+7,0 m`, Breite `14,2 m`, 4 Vertikal-Riesenräder Ø `8,56 m` bei `Z = ±2,62 m / ±5,18 m`, Funitel-Doppelseil-Spur `1,90 m` bei `Z = ±2,95 m / ±4,85 m`, koaxiale Doppel-Antriebsscheibe Ø `5,90 m`, Stütze 1 mit `4×12 = 48` & Stütze 2 mit `4×8 = 32` Tragrollen) und Leistungsdaten (`4× 28 kN = 112 kN`, `1.350 kW / 540 kNm`, `640 kN`). |
| `gs-kinematics.js` | Durchgehender $C^1$-stetiger Master-Kinematik-Solver (`GondolaKinematics`): baut den geschlossenen 10-Kabinen-Funitel-Kreislauf (`Z = ±3,90 m`) inkl. 3-Feld-Kettenlinie (`Talstation → Stütze 1 → Stütze 2 → Bergstation`), löst $X_{\text{top}}$ auf exakten Phasen-Gleichlauf mit allen 4 Vertikal-Riesenrädern (`T_cycle = 10 × ΔT_arm`), berechnet 80 Reifenförderer-Stufen (`ω_i = v(s_i)/r`), EG-Türöffnung sowie die 4-Klemmen-Kuppelrampen-Kinematik (`evalGripCouplingState`). |
| `gs-physics.js` | Echtzeit-Antriebs-, Hydraulik- und Sicherheits-Engine (`GondolaPhysics`): Sanftanlauf/-stopp (`0–7,0 m/s`), Funitel-DirectDrive-Leistungsbilanz (`1.350 kW`), Feder-Masse-Dämpfer-Modell des hydraulischen Spannwagens (`640 kN / 175 bar`), gedämpftes Kabinenpendeln sowie interaktive Klemmfehler-Sicherheitsdemo (Doppel-Prüfstrecke + Bullwheel-Scheibenbremse). |
| `gs-textures.js` | Prozeduraler Offscreen-Canvas-PBR-Textur- & Materialgenerator (`createStationMaterials`): UV-scrollendes 54-mm-6×36-Stahlseil, Sichtbeton, Tiroler Lärchenholz, Alpen-Naturstein, Granit-Vorplatzpflaster, gelb-schwarze Sicherheitsstreifen, Gitterroste, Reifenprofil, Kupfer-Statorwicklungen, N/S-Permanentmagnet-Rotor, kobaltblaue `GALZIGBAHN · FUNITEL 24`-Livery, beleuchtete Kabinennummern `01–10`, Bergstations- & Pisten-Schilder, Anti-Plastik-PBR-Stahl/Lack und hochreflektierendes Architekturglas. |
| `gs-alpine-world.js` | Nahtlose hochaufgelöste Alpen-Welt (`buildSeamlessAlpineWorld`, `evalTerrainY`, `evalPisteCenterZ`): `380×320 m` Terrain mit Height-&-Slope-GLSL-Shader (Mikro-Glitzer-Schnee, steiler Alpenfels, präparierte Skipiste in Corduroy-Optik), 360°-Gipfelpanorama aus 23 gezackten Massiven, ~168 mehrstufige Gebirgsfichten per `InstancedMesh` sowie Pistenmarkierungsstangen und orangefarbene Fangnetze. |
| `gs-model-bergstation.js` | Moderne Tiroler Bergstation (`buildBergstation`, `2.185 m`) im Stahl-Glas-Lärchenholz-Mix mit tief eingebettetem Naturstein-Fundament, sichtbarer oberer Doppel-Umlenkscheibe, Einfahrts-Reifenförderern, Panoramaterrasse, Pisten-Wegweisern & warmer Innenbeleuchtung sowie gemeinsamer Detail-Builder (`buildFunitelTower`) für Stütze 1 (`01`, 48 Rollen) und Stütze 2 (`02`, 32 Rollen) mit Schneesporn, Wartungspodest, Rückenschutz-Leiter und Windmesser. |
| `gs-model-station.js` | 3D-Architektur- & Streckenbuilder (`buildAlpineEnvironment`, `buildStationArchitecture`): Talstations-Vorplatz mit Granitpflaster, RFID-Drehkreuzen & Außenpollern, 2-Etagen-Glas-Stahl-Station (`shellGroup`) mit Attika & Schneefang, EG Level Walk-In mit synchronisierten Glasschranken, OG-Maschinenhalle, Stützen 1 & 2, 4 parallele Förderseile (2 kontinuierliche Schleifen inkl. Ablenkscheiben) und Zonen-Overlay `v(s)`. |
| `gs-model-machinery.js` | 3D-Maschinenbau-Builder (`buildFerrisWheels`, `buildBullwheelDirectDrive`, `buildTireConveyors`, `buildCouplingZones`, `buildAllCabins`): **4 gigantische Vertikal-Riesenräder** (2 koaxiale Zwillingspaare mit 16 parallel geführten Mitnehmer-Gabeln), koaxiale Doppel-Antriebsscheibe Ø `5,90 m` mit DirectDrive-X-Ray, Scheibenbremsen und Hydraulikzylindern, 80 gestufte Reifenförderer, 4 parallele Kuppelrampen + Doppel-Prüfportal sowie 10 abgerundete kobaltblaue 24er-Funitel-Kabinen mit Dachlüftern, Doppelgehänge und je 4 aufschneidbaren Federklemmen. |
| `gs-diagnostics.js` | 3-Tab-Live-SVG-Diagnostik (`GondolaDiagnostics`): `v(s)`-Stationsprofil, Klemmkraft-Monitor (`24–32 kN` Toleranzkorridor & `Δv`) und Funitel-DirectDrive-Leistungsbilanz (`1.350 kW / 640 kN`). |
| `gs-audio.js` | Prozedurales Web-Audio-Klangbild (`GondolaAudio`, standardmäßig stumm). |
| `gs-data.js` | Geführte 8-Stationen-Funitel-Technik-Tour (`GONDOLA_TOUR_STEPS`) sowie 10 klickbare 3D-Hotspots (`GONDOLA_HOTSPOTS`). |
| `gs-main.js` | Three.js-0.170.0-Orchestrierung: duale prozedurale Alpen-PMREM-Umgebungen (Blaue Stunde vs. Alpiner Tag), atmosphärischer Sky-Dome, `ACESFilmicToneMapping`, `PCFSoftShadowMap`, selektiver `UnrealBloomPass`, Schnitt-/X-Ray-Steuerung, Gondel-Folgekamera (`#01`), Super-Zeitlupe (`0,02×`) & Einzelschritt, Dark/Light-Theme und Responsive-Drawer. |
| `index.html`, `styles.css` | UI-Shell mit lokalem Three.js-Importmap, CSP und Einbindung von `shared/arcade.js`, `shared/releases.js`, `shared/update-banner.js` und `shared/burger-menu.js`. |
| `tests/gondola-station.test.mjs` | Automatisierte Node.js-Testsuite (8 Tests) inkl. Funitel-4-Riesenrad-Freigang, Doppelseil-Symmetrie und `4× 28 kN = 112 kN` Klemmkraft. |

## 2. Stellschrauben & Koordinatensystem

| Parameter | Wert | Bedeutung |
| :--- | :--- | :--- |
| `floors.egRailY` / `ogRailY` | `3,10 m` / `10,10 m` | Exakte 7,00-m-Etagendifferenz; EG-Kabinenboden barrierefrei bei `+0,16 m`. |
| `wheels.totalWheelCount` / `outerRimRadius` | `4` / `4,28 m` | 4 Vertikal-Riesenräder Ø `8,56 m` (2 Zwillingspaare bei `Z = ±2,62 m` und `±5,18 m`, 16 parallel geführte Mitnehmer-Gabeln). |
| `track.innerRopeZ` / `outerRopeZ` | `±2,95 m` / `±4,85 m` | 4 parallele 54-mm-Funitel-Förderseile (`1,90 m` Doppelseil-Spurweite pro Fahrbahn). |
| `bullwheel.diameter` / `centerY` / `upperCenterY` | `5,90 m` / `10,10 m` / `10,68 m` | Koaxiale Doppel-Antriebsscheibe auf gemeinsamer DirectDrive-Welle (`1.350 kW / 540 kNm / 640 kN`). |
| `cabin.capacityPersons` / `gripsPerCabin` | `24` / `4` | 24er-Galzigbahn-Funitel-Kabinen mit Doppelgehänge und `4× 28 kN = 112 kN` Federklemmen. |
| `track.tower1X` / `tower1RollersPerRope` | `36,0 m` / `12` (`48` gesamt) | 4 gewippte 12er-Rollenbatterien auf breitem Funitel-Querhaupt an Stütze 1 (`01`). |
| `track.tower2X` / `tower2RollersPerRope` | `53,5 m` / `8` (`32` gesamt) | 4 gewippte 8er-Rollenbatterien an Stütze 2 (`02`) vor der Bergstations-Einfahrt (`X_top ≈ 69,0 m`, `26,8 m`). |

## 3. Offene Punkte & Changelog

- **Offen:** Praxis-Performance- und Bedientest auf echtem Mobilgerät sowie ggf. Feinschliff nach erstem Live-Feedback.
- **2026-11-27 (`feat/gondola-station-3d`, `b29e4e8`, v0.1.0):** Erstveröffentlichung als Einseil-2-Etagen-Gondelstation mit 2 Riesenrädern *(später in v0.2.0 auf authentisches Galzigbahn-Funitel mit Doppelseil & 4 Riesenrädern korrigiert)*.
- **2026-11-27 (`feat/gondola-funitel-v0.2`, `4e7d03e`, v0.2.0):** Umbau auf technisch authentisches Galzigbahn-Funitel: 4 parallele Förderseile, koaxiale Doppel-Antriebsscheibe mit Ablenkscheiben, 4 gigantische Vertikal-Riesenräder (2 Zwillingspaare), kobaltblaue 24er-Kabinen mit Doppelgehänge & 4 Federklemmen (`112 kN`), 80 Reifenförderer und 48-Rollen-Stütze 1 (8/8 Tests + 7-stufige WebGL-Sichtprüfung, 0 Fehler).
- **2026-12-05 (`main`, v0.3.0):** Umfassendes Alpen-Realismus-Upgrade: moderne Tiroler Bergstation (`gs-model-bergstation.js`, 2.185 m, Naturstein-Fundament, Panoramaterrasse, Umlenkscheibe), Stütze 2 (`4×8` Rollen) mit 3-Feld-Catenary, nahtloses GLSL-Alpen-Terrain mit Corduroy-Skipiste, 360°-Gipfelpanorama & instanzierten Gebirgsfichten (`gs-alpine-world.js`), aufgewerteter Talstations-Vorplatz & Dach-Attika/Schneefang, duale Alpen-PMREM-Umgebungen sowie abgerundete 24er-Funitel-Kabinen mit Dachlüftern (8/8 Tests + 6-Winkel-Playwright-Sichtprüfung, 0 Fehler).
