# USS Nimitz (CVN-68) – 3D Engineering Explainer & Carrier Ops Architecture

## Overview
Interactive 1:1 scale 3D technical explainer and playable carrier landing/takeoff simulation for the **USS Nimitz (CVN-68)** nuclear-powered aircraft carrier (332.8 m) paired with the rigged **Grumman F-14D Super Tomcat** (`../f14-tomcat/assets/models/f14_tomcat.glb`).

## Coordinate System (1 unit = 1 meter, right-handed)
- `+X`: Forward / Bow (`+166.4 m`), `-X`: Aft / Stern (`-166.4 m`)
- `+Y`: Up (Waterline `0 m`, Hangar `10.5 m`, Gallery/Machinery `15.6–18.2 m`, Flight Deck `20.0 m`)
- `+Z`: Starboard / Right (Island superstructure), `-Z`: Port / Left (`9°` angled landing deck)
- Matches `f14_tomcat.glb` (`+X` nose, `+Y` up, `+Z` starboard) directly without axis remapping.

## Module Structure (`games/nimitz-carrier/`)
| File | Responsibility |
| :--- | :--- |
| `nz-data.js` | Single Source of Truth for CVN-68 dimensions, 9° angled deck transform (`angledToWorld`, `worldToAngled`), catapult tracks, 4 arresting wires, IFLOLS, weather presets, 6 camera presets, and 6 hotspots. |
| `nz-ocean.js` | Custom GLSL ocean (`ShaderMaterial`, 4-layer Gerstner swells + 4-octave FBM ripples + Schlick Fresnel + dual-lobe sun glitter + integrated bow wave, hull waterline foam collar & 1.15 km stern wake) + seamless Rayleigh/Mie sky-dome & distance fog. |
| `nz-carrier.js` | Procedural 332.8 m hull, crisp `2048×1024` flight deck CanvasTexture with X-Ray transparency (`0–100%`), island with rotating SPS-48E/49 radars, 4 deck-edge elevators, glowing IFLOLS Meatball, foldable JBDs, dynamic 3-point V-deflection arresting wires, and under-deck C-13 steam cylinders & Mk 7 hydraulic arresting engines. |
| `nz-aircraft.js` | Loads `../f14-tomcat/assets/models/f14_tomcat.glb` at 1:1 scale, adds retractable carrier landing gear, animates wing sweep / tailhook / stabilators, twin HDR afterburner plumes, and instanced catapult steam plume particles. |
| `nz-physics.js` | Pure, Three.js-free deterministic engine for the 12s `catapult` and `arresting` explainer sequences and the playable flight/deck simulator (`createFlightSim`, `evaluateDeckContact` for Wire 1–4, LSO grading, Bolter & Catapult Launch). |
| `nz-audio.js` | Procedural Web Audio synthesizer (muted by default) for F110 jet/afterburner roar and C-13 steam catapult hiss. |
| `nz-main.js` | Main 60 FPS WebGL orchestrator (`ACESFilmic`, selective `UnrealBloomPass`), OrbitControls, chase camera, 3D hotspot projections, Carrier HUD (IFLOLS Meatball + Centerline), desktop keyboard & mobile touch controls. |
| `index.html` & `styles.css` | Responsive HunterJoe Arcade layout supporting Light & Dark Mode, collapsible right panel, Carrier HUD, and mobile touch overlay. |
| `tests/nz-physics.test.mjs` | Node.js unit tests verifying coordinate transforms, catapult/arresting sequences, wire capture & LSO grading, and playable flight transitions. |

## Changelog
- **2026-12-05** (`feat/nimitz-carrier-3d`): Initial v0.1.0 implementation of USS Nimitz (CVN-68) 3D explainer with custom GLSL ocean/wake, X-Ray under-deck C-13 & Mk 7 machinery, rigged F-14D GLB integration, and playable carrier landing & catapult launch mode.
