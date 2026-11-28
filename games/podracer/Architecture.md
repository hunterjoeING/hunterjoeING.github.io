# Canyon Podracer 3D – Architecture & AI Handoff Documentation

## 1. Overview & Tech Stack

Canyon Podracer 3D is a static arcade game with ID `podracer`. The browser loads native ES modules through the import map in `index.html`. Three.js r170, RoomEnvironment and the composer passes come from `../../shared/vendor/three-0.170.0/`. An exact import-map entry selects the game's licensed r170 GTAOPass and its relative dependencies. The Arcade shell provides theme, sound preferences, account, leaderboards and the release dialog. The page loads the shared Arcade stylesheet locally and omits its optional remote font import. Terrain, textures, vehicles and audio are generated locally.

## 2. Module Map

| File | Responsibility |
| --- | --- |
| `index.html`, `styles.css` | Import map, Arcade topbar and version button, canvas below the topbar, overlay instruments, settings, touch boost and score dialog. |
| `pod-game.js` | Menu, countdown, racing and game over, simulation ticks, race events, persistence and opt-in inspection API. |
| `pod-input.js`, `pod-hud.js`, `pod-board.js` | Keyboard and independent drag/boost pointers, instruments and graphics controls, pilot name and backwards-compatible local score table. |
| `pod-course.js` | Closed distance coordinate, sector profiles, elevation, jump deck, island bounds, branch racing lines and seeded terrain noise. |
| `pod-layout.js` | Seeded rock rows, pillars, rockfalls, chevron pads and crystal lines. Reserves clearance on both racing lines. |
| `pod-drive.js` | Pure player simulation, steering, swept collisions, boost, shield, combos, slipstream, passing and per-lap layout changes. |
| `pod-race.js` | Interpolated checkpoint clock, best splits, ballistic flight, missed-jump recovery, time formatting and ArcadeScores adapter. |
| `pod-rivals.js`, `pod-ghost.js` | Pure rival pace, look-ahead and rank, fixed-rate local replay recording, validation and interpolation. |
| `pod-track.js` | Arc-length spline lookup, orthonormal chase frame and instanced race objects. Converts race coordinates to world space. |
| `pod-canyon-geo.js` | Indexed sand, cliff and cave strips in 60 m chunks, terraced fork island, ragged jump banks and ravine bed. The rubble samples the same bed height. |
| `pod-sandstone.js` | Mipmapped procedural grit, triplanar normals, vertical joints and orientation-dependent colour beds shared by the cliffs, arches and instanced rocks. |
| `pod-props.js` | Six deep rock bridges, mesas, needles, dry brush, tunnel crystals, light shafts, jump chevrons and guideposts, checkpoint signs and finish gantry. |
| `pod-textures.js` | Cached sand ripple/bump, brushed alloy and luminous pad-chevron canvas maps. |
| `pod-craft.js`, `pod-details.js`, `pod-grid.js` | Player turbines, fan blades, binder arcs and cockpit, cable harness, plasma and hover contact shadows, rigid-mesh batching, rival and ghost models. |
| `pod-fx.js`, `pod-audio.js` | Pooled dust, airborne sediment, scrape sparks and impact debris. Procedural engine, countdown, pickups, checkpoint, landing and impact cues respect Arcade mute. |
| `pod-scene.js`, `pod-sky.js` | Chase camera, environment reflections, moving solar shadow frustum, sky gradient/sun/halo, altitude-dependent distance haze, cave bounce light and local cockpit lighting. |
| `pod-ao.js`, `pod-settings.js` | Opaque GTAO, transparent overlay, bloom and output passes, hardware and frame-rate policy, validated graphics preferences. |
| `vendor/three-0.170.0-addons/` | Orchestrator-provided `LICENSE`, `postprocessing/{GTAOPass,Pass}.js`, `shaders/{CopyShader,GTAOShader,PoissonDenoiseShader}.js` and `math/SimplexNoise.js`. |
| `tests/index.js` | Node directory entry point for `course.test.js`, `race.test.js`, `settings.test.js` and `geometry.test.js`. Geometry tests raycast the actual r170 meshes without WebGL. Score tests inject a mock service. |

## 3. State & Persistence

A race starts on the timing line after the countdown. Each active frame advances the simulation in steps of at most 1/60 s. A hidden tab, open settings panel or Arcade modal suspends racing. Signed `u` measures lateral displacement to the driver's right, `s` measures progress within the lap and `distance` includes completed laps. The ghost stores height above the local deck. Ranking uses total progress, including when drivers straddle the finish line.

The timing clock interpolates gate crossings inside a tick. It displays the last sector duration and compares cumulative time at that gate with the matching split of the local best lap. The finish saves the full split set and matching replay. The reader checks the replay's duration against the best, so a partially successful storage write cannot show another lap's ghost. A personal best remains valid when its replay exceeds the storage budget.

The existing score and pilot-name keys retain older rows. New top speeds use metres per second × 3.6. Historical entries retain their original display scale. Game over displays score, lap reached, best lap, rank and measured top speed. A scored run obtains `ArcadeScores.newRunId('podracer')` and submits once via `ArcadeScores.record('podracer', points, label, false, { runId, meta: { laps, topSpeed } })`. The label includes lap and position. Distance earnings, pads and crystal combos remain the main repeatable rewards. Near misses, overtakes and finishing position supplement them.

## 4. Course, racing and rendering

The nominal lap measures **3,960 m** along the horizontal centreline, about 1.69 times the previous course. Sector dimensions are listed below. Width, cliff height and overhang blend over the last 80 m before each boundary. The closed elevated spline supplies crests and dips. Both fork routes use the same gate coordinate. Steering chooses a side at the nose of the island and the collision boundary follows that side until the merge. Right-hand progress advances faster over the island's tapered length. The driving surface, rock placement and AI share the same envelope.

Falling rocks cast a warning before dropping into their reserved row. The player can graze a boulder once for a bonus, scrape a wall with sparks, or lose shield to a direct hit. The ramp carries launch speed through flight, limits steering and produces a landing impulse. An underspeed launch respawns beyond the far lip with surviving shield. Other lethal impacts end the run. New laps heal some shield, raise cruise speed and increase rock and rockfall density.

Rivals approach a protected racing line near each rock, vary their lines between rows and choose different fork routes. The closest rival in the drafting envelope supplies the boost and two short tapered wakes. A debug teleport clears that selection until the next racing tick. Contact pushes sideways and briefly reduces both speeds. The optional best-lap ghost interpolates timed poses and has no collisions.

Cliffs combine seeded relief, eroded vertical joints and exposed shelves. Sandstone grain is sampled on three world-space planes at the same scale. Broad, low-contrast colour beds fade with face angle so ceilings and overhangs retain a granular surface. Both sides of the fork island have recessed joints and undercut shelves. Sand carries ripples, gravel, exposed slabs and wear along the racing line.

On the approach to the jump, chevrons and paired guideposts mark both lips. The sand joins the broken shoulders at shared rim vertices. A brief downward camera tilt reveals the dark rubble bed and both terraced faces in flight. Outside the gap the chase camera tracks the pod with lateral damping, boost FOV and impact shake. The sky and directional sun switch between day and golden hour. Inside the cave, filtered daylight, reflected light and a short-range light ahead of the pod keep the racing line visible.

Opaque geometry writes depth before GTAO. The overlay pass retains that depth for plasma, dust, beams and the transparent ghost. Subtle bloom precedes the ACES/sRGB output pass. Without float render-target support the renderer uses direct lighting and direct output. Repeated viewport notifications preserve the current drawing buffer. Geometry chunks use frustum culling, rigid craft parts share draws by material, and scenery and effects use instanced meshes.

## 5. Tuning reference

| Control | Value / source |
| --- | --- |
| Sector ranges in metres and nominal half-widths | `pod-course.js` · Offener Canyon 0–720 / 19 m, Nadelklamm 720–1320 / 8 m, Bogen-Allee 1320–1920 / 15 m, Bernsteinhöhle 1920–2460 / 12 m, Adlersprung 2460–3000 / 16 m, Geteilter Tafelberg 3000–3660 / 24 m, Zielgerade 3660–3960 / 18 m. |
| Fork | `pod-course.js` · island 3050–3610 m, full width 16 m with centre 3.2 m right of the course centreline. Gross clear widths 19.2 m left and 12.8 m right at full split. Right-hand progress bonus reaches 6.5%. |
| Envelopes | Player half-width 1.9 m. Rock placement reserves its radius plus the pod half-width and a further 1.45 m on each protected line. |
| Jump | `JUMP` · lip at 2700 m, far bank at 2766 m, minimum 66 m/s (238 km/h rounded), vertical launch 11 m/s, gravity 22 m/s², 1 s flight, apex 2.75 m above deck. Air steering target 18%. Missing costs 25 shield down to a minimum of 1 and respawns at 2769 m. |
| Rock and cave lighting | `pod-sandstone.js` · 128² grain map with mipmaps and a 3.125 m tile on all axes. At full cave depth, hemisphere intensity blends from 0.97 on widths ≤480 CSS px to 0.65 at ≥790 px. Local light reaches 28 m at 89–52 cd over the same range. |
| Race clock | Three-second countdown. Gates at 720, 1920, 3000 and 3960 m. Green delta means ahead of or level with the local best, red means behind. |
| Pace | `pod-rivals.js` · base 74 m/s, +5 m/s per lap up to 110 m/s. Rival multipliers 0.966 / 1.008 / 1.045. Rubber band adds 0.035 m/s per metre of separation, bounded to ±7 m/s. |
| Rewards and shield | `pod-drive.js` · slipstream +5 m/s behind the nearest rival 3–29 m ahead, within 2.65 m laterally and 2 m vertically. Wakes extend 3.4 m. Overtake +55, near miss +45 × combo, lap bonus 700 × completed lap number + 65 × (5 − rank). Rocks cost 29 shield, scrapes cost 8, entering a new lap heals 16. |
| Quality presets | Low / medium / high cap device pixel ratio at 1 / 1.5 / 2, the shared effect pool at 48 / 96 / 160 slots and optional scenery density at 40 / 70 / 100%. |
| GTAO presets | Off, or radius / thickness / intensity: low 0.38 / 0.16 / 0.35, medium 0.52 / 0.22 / 0.72, strong 0.66 / 0.28 / 0.95. |
| Automatic quality | Start low / AO off when width ≤768 CSS px and at least one reported hardware limit applies (≤4 logical cores or ≤4 GB memory). Other devices start high / AO medium. Two successive one-second windows below 40 FPS drop automatic levels one step, down to low / off. Manual selections persist. |
| Storage | `podracer_settings` · quality, AO, shadows, FPS, ghost. `podracer_best_lap_v2` · duration and cumulative splits. `podracer_ghost_v2` · 10 Hz triples with 0.2 m distance and 0.1 m lateral/height resolution, at most 1800 samples and 32 KiB of ASCII JSON. `podracer_leaderboard_v1` and `podracer_pilot_name_v1` · original board and name. |
| URL overrides | `?ao=0` forces off, `?ao=1` selects medium if supported. `?seed=23` repeats placement across runs. `?debug=1` enables the inspection API. |

## 6. Inspection & verification

Open `index.html?debug=1&seed=23` through the static site's normal origin. `window.__pod.sections()` returns the seven name/type/start/end records. `teleport(s,u)` enters racing, positions the camera immediately and stages the rivals ahead. `pause(true)` holds the shot. `autopilot(true)` drives a protected line when unpaused. `state()` returns `s, u, lap, position, section, fps`. Teleport invalidates the current lap for timing. Debug runs keep results in memory and skip leaderboard submission and persistent records.

Run `node --test games/podracer/tests/` from the repository root. The suite covers multiple seeds through lap eight, three-lap rival and player simulations, both branches, actual terrain clearances, both ravine faces and the recessed bed, undercut island ledges, six shadow-casting arch spans, draft selection, repeated viewport notifications and jump recovery, split interpolation, storage corruption, settings precedence and the public release contract. Device GPU performance, touch feel and long-session thermal behaviour still need an on-device drive.

## 7. Changelog

- 2026-11-27 · `main` · `bcd6deb` · 0.1.1 fixed high-speed collision checks, underglow placement, mute and input focus.
- 2026-11-27 · `main` · `231d7c3` · 0.1.2 moved Three.js to the local vendor tree and added CSP and referrer protection.
- 2026-11-28 · `codex/podracer-v0.2.0` · SHA: (folgt) · 0.2.0 introduces the sector race, rivals, checkpoint timing and ghost, grain-shaded canyon and cave, six rock bridges, a marked terraced chasm, day/dusk lighting and adjustable rendering.
