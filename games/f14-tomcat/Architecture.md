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
| `f14-airframe.js` | Internes AN/APG-71-Planar-Radar mit Schwenk-Gimbal, Tandem-Cockpit (2 NACES-Schleudersitze, grünes HUD, RIO-MFD), durchgehendes Titan-Rumpf-Rückgrat sowie prozedurale Außenhülle als Fallback (`setExternalHullActive`) |
| `f14-glb-airframe.js` | Lädt das lokale, normalisierte & geriggte `.glb`-Außenmodell (`assets/models/f14_tomcat.glb`) über vendoriertes Three.js-r170-`GLTFLoader`, koppelt Schwenkflügel (`WingPivot_Left/Right`, 20°–75°), Tailerons, geneigte Seitenruder, Beaver-Tail-Luftbremsen & Fanghaken und steuert Normal-PBR, Fresnel-Röntgen-Shader sowie echtes Three.js-Local-Clipping (`localClippingEnabled`) im Technik-Schnitt |
| `assets/models/f14_tomcat.glb` | Lokal optimiertes, geriggtes Grumman-F-14B-Außenmodell (`1,72 MB`, `13.143` Dreiecke, eingebettete 1K-VF-103-Jolly-Rogers-Texturen), konvertiert aus FlightGear FGAddon (`f-14b.ac`, GNU GPLv2+) |
| `f14-flow.js` | Kanalbegrenztes Partikel-Strömungssystem (`evaluateFlowParticle`, 1 Draw Call, 3.200 Desktop / 1.800 Mobil) mit thermodynamischer Farbrampe (Cyan → Türkis Bypass / Grün-Gelb Verdichter → Orange-Rot Brennkammer → Weiß-Gold/Violett Nachbrenner) sowie volumetrische GLSL-Abgasstrahlen und pulsierende Mach-Diamanten |
| `f14-studio.js` | Three.js-WebGLRenderer mit `localClippingEnabled = true`, RoomEnvironment-PMREM, 3-Punkt-Hangarlicht, selektivem `UnrealBloomPass` (hohe Schwelle `1,22 / 1,32` nur für HDR-Flammen & Mach-Diamanten), `OutputPass`, Dark-/Light-Theme-Synchronisierung und gedämpften Kameraflügen |
| `f14-audio.js` | Optionaler prozeduraler WebAudio-Synthesizer für N1-/N2-Turbinenpfeifen, Strahlrauschen und tiefes Nachbrenner-Grollen (standardmäßig stumm) |
| `f14-main.js` | Hauptsteuerung für Ansichtsmodi (`exterior`, `cutaway`, `xray`, `skeleton`), GLB-Handoff (`setExternalHullActive`), Einzel-/Doppel-Triebwerksschnitt, Flug- & Kamera-Presets, Regler, Zeitlupe (`0 / 0,1× / 0,25× / 1×`), Tastenkürzel und 60-FPS-Animationsschleife |
| `tests/importmap.mjs`, `tests/index.js`, `tests/f14-geometry.test.mjs` | WebGL-freie Node.js-Geometrie-, Kinematik-, Strömungs- und GLB-Struktur-/Pivot-Tests gegen Zero-Floating-Parts-Invarianten über alle Extremzustände (20°–75°, Mach 0–2,34, 0–150 % Schub) |

## Stellschrauben & Kennwerte

| Parameter / Eigentümer | Wert | Bedeutung |
| :--- | :--- | :--- |
| Gesamtlänge & Spannweite (`f14-specs.js`, `f14_tomcat.glb`) | Länge `19,10 m`, Spannweite `19,55 m` (20°) / `11,65 m` (68°) / `10,15 m` (75°) | Realmaßstab 1 Einheit = 1 m; Nase bei `x = +9,96`, Düsenende bei `x = -8,75` |
| Titan-Zentralkasten (`wingBox`) | `x ∈ [-2,05, -0,35]`, `y ∈ [+0,30, +0,68]`, Hauptdrehlager `(-1,247, 0,49, ±2,615)` | Exakt auf die GLB-Flügeldrehpunkte (`WingPivot_Left/Right`) kalibriert; liegt sauber über dem Triebwerksgehäuse (`y ≤ +0,24`) und unter dem GLB-Rumpfrücken |
| Hydraulik-Spindelantriebe (`computeWingKinematics`) | Festlager `(-0,58, 0,49, ±0,24)`, Flügel-Schwenkhebel lokal `(+0,54, 0, ∓0,52)`, Zylinder `1,72 m`, Spindel `1,65 m` | Exakte Vektor-Kopplung über `20°–75°`: freie Spindellänge `≥ 0,35 m`, Eingriffstiefe im Zylinder `≥ 0,60 m` bei jedem Winkel |
| Überschall-Lufteinläufe (`intake`) | Gondel-Mitte `z = ±1,44`, `y = -0,19`, Kanal `0,74 × 0,80 m`, 3 Rampen ab `x = +2,88` bis `+0,08` | Rampen 1/2 senken sich ab Mach > 1,0 bis `10,5° / 15°`, Rampen 1–3 & Stoßwellen sitzen exakt im GLB-Einlauf |
| GE F110-GE-400 (`engine`) | `x = -2,35` (Fan) bis `-8,75` (Düse), `z = ±1,44`, `y = -0,24`, Bypass `0,76:1`, Druckverhältnis `30,7:1`, Schub `2 × 73,9 kN` trocken / `2 × 120,5 kN` NB Zone 5 | Schließt bei `x = -7,75` bündig an den hinteren GLB-Gondelring an; innere N1-Welle (`r = 0,046 m`) dreht in geschlitzter N2-Hohlwelle (`r = 0,084 m`) |
| Variable Schubdüse (`computeNozzleKinematics`) | `16` Außen- + `16` Innenlamellen, Scharnier `x = -7,75, R = 0,47 m`, Austrittsradius `0,32 m` (Mil) bis `0,46 m` (NB 5) | Synchrone Schwenkung der „Turkey Feathers“ bündig am Triebwerksheck |
| Lokales Cutaway-Clipping (`f14-glb-airframe.js`) | Einzel-Schnitt: `z > -0,22 ∧ x < +3,22 ∧ y > -0,68` + Radom `z > +0,02`; Doppel-Schnitt: `x < +3,22 ∧ y > -0,28` | Schneidet gezielt nur die GLB-Außenhaut (`clipIntersection: true`), sodass Titan-Box, AIC-Rampen, F110-Triebwerke und APG-71-Radar ungeschnitten sichtbar bleiben |
| Gasströmung (`f14-flow.js`) | `3.200` Partikel (Desktop) / `1.800` (Mobil) + 2 volumetrische GLSL-Abgasstrahlen mit 6 Mach-Diamant-Knoten | Partikel nutzen exakt `intakeCeilingYAt()` und `engineChannelBoundsAt()` (0 % Ausbruch aus Kanälen) |
| Selektiver Bloom (`f14-studio.js`) | Schwelle `1,22` (Dark) / `1,32` (Light), Stärke `0,34 / 0,20` | Nur HDR-Brennkammer, Nachbrenner und Mach-Diamanten glühen; US-Navy-Tarnlack bleibt matt und kontrastreich |

## 3D-Modell-Quelle & Lizenz

- **Außenmodell:** Grumman F-14B Tomcat (VF-103 Jolly Rogers Lackierung) aus dem offiziellen Open-Source-Flugsimulator **FlightGear FGAddon** (`Zaretto/fg-aircraft`, `aircraft/f-14b`).
- **Urheber:** Alexis Bory, Enrique Laso, Richard Harrison, Nikolai V. Chr.
- **Lizenz:** **GNU General Public License v2 oder neuer (GNU GPLv2+)**.
- **Aufbereitung:** Konvertiert aus `f-14b.ac` in ein normalisiertes, geriggtes, lokal gespeichertes glTF-2.0-Binary (`assets/models/f14_tomcat.glb`, `1,72 MB`, 1024×1024-Texturen, keine externen CDN-Links).

## Verifikation & offene Punkte

- `node --test games/f14-tomcat/tests/` prüft ohne WebGL die exakte Spindelantriebs-Kopplung über alle `56` Winkel (`20°..75°`), Flügelfreigang über Gondeln und Seitenleitwerken bei `75°`, Scharnierstetigkeit der 3 Einlauframpen (`Mach 0..2,34`), Lamellen-Anschluss der 16-teiligen Schubdüse, 100-%ige Kanalbegrenzung aller Strömungspartikel sowie Integrität, Mobil-Dateigröße (`< 5 MB`) und exakte Flügel-Pivot-Ausrichtung von `assets/models/f14_tomcat.glb`.
- Visuelle Browserprüfung in Headless Chrome (Desktop `1360 × 820` Dark/Light & Mobil `390 × 844`) über Außenansicht (20° vs. 68°), Einzel- und Doppel-Technik-Schnitt (lokales Clipping), Fresnel-Röntgen-Modus, Nahaufnahmen von Titan-Zentralkasten und F110-Triebwerk sowie alle 10 3D-Hotspots.
- Release-Eintrag in `shared/releases.js` gemäß Regel 10 geprüft.

## Changelog

- **2026-12-05** (`feat/f14-tomcat-glb`, `63dd1f1`, PR #43) – Release `v0.2.0`: Realistisch proportioniertes, geriggtes `.glb`-Außenmodell der Grumman F-14 Tomcat (VF-103 Jolly Rogers, FlightGear FGAddon, GNU GPLv2+) über lokales Three.js-`GLTFLoader` integriert; Schwenkflügel (20°–75°), Tailerons, geneigte Seitenruder, Luftbremsen und Fanghaken vollständig gekoppelt; Titan-Zentralkasten, APG-71-Radar, Tandem-Cockpit, AIC-Rampen, F110-Triebwerke, Kameras und Hotspots millimetergenau auf das neue Rumpfvolumen kalibriert; echtes Three.js-Local-Clipping für Einzel-/Doppel-Cutaway, Fresnel-Röntgen-Shader und neues 16:9-Vorschaubild.
- **2026-12-03** (`feat/f14-tomcat-3d`, `9450685`) – Erstversion `v0.1.0`: Vollständiger 3D-Technik-Explainer der Grumman F-14D Super Tomcat mit Titan-Zentralkasten, vektor-gekoppelten Schwenkflügel-Spindelantrieben (20°–75°), variablen Überschall-Lufteinläufen mit Verdichtungsstößen, zwei GE F110-GE-400 Nachbrenner-Triebwerken im Längsschnitt und thermodynamischer Gasströmung mit Mach-Diamanten (prozedurale Außenhülle in `v0.2.0` durch `.glb`-Modell ersetzt).
