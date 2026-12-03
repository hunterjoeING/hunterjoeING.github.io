# Grumman F-14D Super Tomcat – 3D-Technik-Explainer (`games/f14-tomcat/`)

## Überblick

Interaktive, physikalisch und konstruktiv gekoppelte Three.js-3D-Simulation eines **Grumman F-14D Super Tomcat** Kampfjets für HunterJoe Arcade. Visualisiert den elektronenstrahlgeschweißten Ti-6Al-4V-Titan-Zentralkasten mit synchronisierten Hydraulik-Spindelantrieben (20°–68° Flugpfeilung / 75° Träger-Oversweep), die variablen Überschall-Lufteinläufe (AIC mit 3 gelenkig verbundenen Rampen und schrägen Verdichtungsstößen), zwei General Electric **F110-GE-400** Nachbrenner-Mantelstromtriebwerke im technischen Längsschnitt (konzentrische N1-/N2-Wellen, 3-Stufen-Fan, Bypass, 6-Stufen-Hochdruckverdichter, Ringbrennkammer, HPT/LPT, Flammenhalter, 16-Lamellen-Schubdüse) sowie eine durchgehende, kanalbegrenzte thermodynamische Gasströmung mit pulsierenden Mach-Diamanten.

## Modulübersicht

| Datei | Aufgabe |
| :--- | :--- |
| `index.html` | Einstiegsseite, lokales Three.js-r170-Importmap, CSP, Topbar, 3D-Viewport, Schnitt-/Ansichtsdock, Thermodynamik-Legende, einklappbare Ingenieurs-Infokarte, 5 Kamera-Presets und Steuerungspult (Desktop-Sidebar / Mobile-Drawer) |
| `styles.css` | Responsives Engineering-Studio-Layout, Dark-/Light-Theme-Unterstützung (`html[data-theme="dark"]`), 3D-Hotspot-Pins, einklappbares Vollbild-Pult und Mobile-Drawer |
| `f14-specs.js` | Zentrale Maß- & Ankerpunkttabelle (`F14_SPECS`, 1 Einheit = 1 m, `+X` Nase, `+Y` oben, `+Z` Steuerbord) sowie analytische Kinematik-Löser (`computeWingKinematics`, `computeIntakeRampKinematics`, `intakeCeilingYAt`, `computeNozzleKinematics`, `engineChannelBoundsAt`) |
| `f14-physics.js` | CADC-Schwenkflügel-Kennlinie (`computeAutoSweepDeg`), schräge Stoßwinkel-Näherung (`computeObliqueShockAngleRad`), gekoppelte F110-GE-400-Telemetrie (`computeTomcatTelemetry`), 5 Flugzustand-Presets (`FLIGHT_PRESETS`), 5 Kamera-Fokus-Presets mit Infokarten (`CAMERA_PRESETS`) und 10 3D-Hotspots (`HOTSPOT_SPECS`) |
| `f14-materials.js` | Prozedurale Canvas-PBR-Texturen (US Navy Low-Vis Tactical Ghost Grey mit Panel-Lines & Nieten, CNC-gefrästes Roh-Titan, hitzeangelassenes Inconel/Titan an den Düsenlamellen, Gummi-Dichtkissen, getöntes Cockpit-Acryl, X-Ray-Hülle, Schnittkanten-Rot, HDR-Glühshader) |
| `f14-wingbox.js` | Ti-6Al-4V-Titan-Zentralkasten mit Verrippung, zentralem Synchronisier-Hydraulikgetriebe, massiven Drehlagergabeln (Ø 34 cm Bolzen), exakt vektor-gekoppelten Teleskop-Spindelantrieben (`quaternion.setFromUnitVectors`), komprimierbaren Inflatable Seal Bags sowie NACA-64A209-Schwenkflügeln mit ausfahrenden Vorflügeln (Slats) und Fowler-Klappen |
| `f14-intakes.js` | Schräg abgeschnittene rechteckige Überschall-Einläufe mit rechteck-zu-rund-Diffusoren, 3 gelenkig verbundenen Titan-Kompressionsrampen (`H0 → H1 → H2 → H3`), gekoppelten Hydraulik-Stellstangen, oberen Bleed-Klappen und ab Mach > 1,0 sichtbaren schrägen & geraden Verdichtungsstößen |
| `f14-engine.js` | Zwei General Electric F110-GE-400 Triebwerke mit vollständigem Längsschnitt: Spinner, 3-Stufen-Fan, Bypass-Mantelstromkanal, 6-Stufen-Hochdruckverdichter (Rotor/Stator), Ringbrennkammer mit 12 Einspritzdüsen & volumetrischem Flammen-Shader, HPT + 2-Stufen-LPT auf konzentrischen Wellen (innere N1-Welle in hohler, geschlitzter N2-Welle), Nachbrennerrohr mit 3 Sprühringen & V-Flammenhaltern sowie 16-Lamellen-Schubdüse („Turkey Feathers“) |
| `f14-airframe.js` | Schlanke Nase mit Radom, Pitot-Rohr, schwenkbarer AN/APG-71-Planar-Radarantenne, AN/AAS-42-Kinn-Sensorpod, Tandem-Cockpit (2 NACES-Schleudersitze, grünes HUD, RIO-MFD, gerahmte Glaskanzel), breiter „Pancake“-Mittelrumpf mit abnehmbarer Wing-Box-Klappe, Flügelhandschuhe (Wing Gloves), zwei um 5,5° nach außen geneigte Seitenleitwerke mit Seitenrudern, Bauchfinnen, Pendel-Höhenruder (Tailerons), Beaver-Tail-Luftbremsen und Fanghaken |
| `f14-flow.js` | Kanalbegrenztes Partikel-Strömungssystem (`evaluateFlowParticle`, 1 Draw Call, 3.200 Desktop / 1.800 Mobil) mit thermodynamischer Farbrampe (Cyan → Türkis Bypass / Grün-Gelb Verdichter → Orange-Rot Brennkammer → Weiß-Gold/Violett Nachbrenner) sowie volumetrische GLSL-Abgasstrahlen und pulsierende Mach-Diamanten |
| `f14-studio.js` | Three.js-WebGLRenderer mit RoomEnvironment-PMREM, 3-Punkt-Hangarlicht, selektivem `UnrealBloomPass` (hohe Schwelle > 1,06 nur für HDR-Flammen & Mach-Diamanten), `OutputPass`, Dark-/Light-Theme-Synchronisierung und gedämpften Kameraflügen |
| `f14-audio.js` | Optionaler prozeduraler WebAudio-Synthesizer für N1-/N2-Turbinenpfeifen, Strahlrauschen und tiefes Nachbrenner-Grollen (standardmäßig stumm) |
| `f14-main.js` | Hauptsteuerung für Ansichtsmodi (`exterior`, `cutaway`, `xray`, `skeleton`), Einzel-/Doppel-Triebwerksschnitt, Flug- & Kamera-Presets, Regler, Zeitlupe (`0 / 0,1× / 0,25× / 1×`), Tastenkürzel und 60-FPS-Animationsschleife |
| `tests/importmap.mjs`, `tests/index.js`, `tests/f14-geometry.test.mjs` | WebGL-freie Node.js-Geometrie-, Kinematik- und Strömungstests gegen Zero-Floating-Parts-Invarianten über alle Extremzustände (20°–75°, Mach 0–2,34, 0–150 % Schub) |

## Stellschrauben & Kennwerte

| Parameter / Eigentümer | Wert | Bedeutung |
| :--- | :--- | :--- |
| Gesamtlänge & Spannweite (`f14-specs.js`) | Länge `19,10 m`, Spannweite `19,55 m` (20°) / `11,65 m` (68°) / `10,15 m` (75°) | Realmaßstab 1 Einheit = 1 m; Nase bei `x = +9,85`, Düsenende bei `x = -8,95` |
| Titan-Zentralkasten (`wingBox`) | `x ∈ [-0,36, +1,48]`, `y ∈ [+0,38, +0,86]`, Hauptdrehlager `(0,55, 0,62, ±2,05)` | Liegt mit `4 cm` Spant-Abstand sauber oberhalb der Triebwerks-/Einlaufdecke (`y = +0,34`) |
| Hydraulik-Spindelantriebe (`computeWingKinematics`) | Festlager `(1,18, 0,62, ±0,18)`, Flügel-Schwenkhebel lokal `(+0,52, 0, ∓0,48)`, Zylinder `1,46 m`, Spindel `1,38 m` | Exakte Vektor-Kopplung über `20°–75°`: freie Spindellänge `≥ 0,13 m`, Eingriffstiefe im Zylinder `≥ 0,55 m` bei jedem Winkel |
| Überschall-Lufteinläufe (`intake`) | Gondel-Mitte `z = ±1,42`, `y = -0,22`, Kanal `1,00 × 1,04 m`, 3 Rampen ab `x = +3,72` bis `+0,72` | Rampen 1/2 senken sich ab Mach > 1,0 bis `12° / 18°`, Querschnittsverengung bis ~50 %, Rampe 3 überbrückt exakt `H2 → H3` |
| GE F110-GE-400 (`engine`) | `x = -2,20` (Fan) bis `-8,95` (Düse), Bypass `0,76:1`, Druckverhältnis `30,7:1`, Schub `2 × 73,9 kN` trocken / `2 × 120,5 kN` NB Zone 5 | Innere LP-Welle N1 (`r = 0,052 m`, Fan ↔ LPT) dreht sichtbar in geschlitzter HP-Hohlwelle N2 (`r = 0,095 m`, HPC ↔ HPT) |
| Variable Schubdüse (`computeNozzleKinematics`) | `16` Außen- + `16` Innenlamellen, Scharnier `x = -7,85, R = 0,51 m`, Austrittsradius `0,345 m` (Mil) bis `0,495 m` (NB 5) | Synchrone Schwenkung der „Turkey Feathers“ bündig am Triebwerksheck |
| Gasströmung (`f14-flow.js`) | `3.200` Partikel (Desktop) / `1.800` (Mobil) + 2 volumetrische GLSL-Abgasstrahlen mit 6 Mach-Diamant-Knoten | Partikel nutzen exakt `intakeCeilingYAt()` und `engineChannelBoundsAt()` (0 % Ausbruch aus Kanälen) |
| Selektiver Bloom (`f14-studio.js`) | Schwelle `1,06` (Dark) / `1,16` (Light), Stärke `0,36 / 0,22` | Nur HDR-Brennkammer, Nachbrenner und Mach-Diamanten glühen; US-Navy-Grau bleibt matt und scharf |

## Verifikation & offene Punkte

- `node --test games/f14-tomcat/tests/` prüft ohne WebGL die exakte Spindelantriebs-Kopplung über alle `56` Winkel (`20°..75°`), Flügelfreigang über Gondeln und Seitenleitwerken bei `75°`, Scharnierstetigkeit der 3 Einlauframpen (`Mach 0..2,34`), Lamellen-Anschluss der 16-teiligen Schubdüse sowie 100-%ige Kanalbegrenzung aller Strömungspartikel.
- Visuelle Browserprüfung in Headless Chrome über alle 4 Ansichtsmodi, alle 5 Kamera-Presets, Extremwinkel (`20°`, `68°`, `75°`), Mach `2,34` mit Nachbrenner Zone 5 sowie Hell-/Dunkelmodus und Mobilansicht (`390 × 844`).
- Release-Eintrag in `shared/releases.js` gemäß Regel 10 geprüft.

## Changelog

- **2026-12-03** (`feat/f14-tomcat-3d`, SHA: (folgt)) – Erstversion `v0.1.0`: Vollständiger 3D-Technik-Explainer der Grumman F-14D Super Tomcat mit Titan-Zentralkasten, vektor-gekoppelten Schwenkflügel-Spindelantrieben (20°–75°), variablen Überschall-Lufteinläufen mit Verdichtungsstößen, zwei GE F110-GE-400 Nachbrenner-Triebwerken im Längsschnitt und thermodynamischer Gasströmung mit Mach-Diamanten.
