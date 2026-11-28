# Canyon Podracer 3D – Architecture & AI Handoff Documentation

## 1. Overview & Tech Stack

Canyon Podracer 3D is a static arcade game with ID `podracer`. The browser loads native ES modules through the import map in `index.html`. Three.js r170, RoomEnvironment and the composer passes come from `../../shared/vendor/three-0.170.0/`. An exact import-map entry selects the game's licensed r170 GTAOPass and its relative dependencies. The Arcade shell provides theme, sound preferences, account, leaderboards and the release dialog. The page loads the shared Arcade stylesheet locally and omits its optional remote font import. Terrain, textures, vehicles and audio are generated locally. Changed local modules and their importers use the round 6 cache revision alongside the release version.

## 2. Module Map

| File | Responsibility |
| --- | --- |
| `index.html`, `styles.css` | Import map, Arcade topbar and version button, canvas below the topbar, overlay instruments, settings, touch boost and race results. |
| `pod-game.js` | Menu, countdown, racing, rollout and results, simulation ticks, race events and persistence. |
| `pod-input.js`, `pod-hud.js`, `pod-board.js` | Keyboard and independent drag/boost pointers, instruments, hull warning and graphics controls, four-driver results, pilot name and backwards-compatible local score table. |
| `pod-course.js` | Closed distance coordinate, sector profiles, elevation, jump deck, island bounds, branch racing lines, sand height and seeded terrain noise. |
| `pod-layout.js` | Seeded rock rows, pillars, rockfalls, chevron pads and crystal lines. Reserves clearance on both racing lines. |
| `pod-drive.js` | Player simulation, steering, boost, shield, slipstream, scoring, lap transitions, finish and rollout. The exponential braking integral preserves coast distance across frame rates. |
| `pod-collide.js`, `pod-damage.js` | Continuous relative-motion sweep, contact response, pair cooldown, retirement, persistent hull wear and damage stages. |
| `pod-race.js` | Interpolated checkpoint clock, best splits, ballistic flight, missed-jump recovery and time formatting. |
| `pod-rivals.js`, `pod-ghost.js` | Rival pace, traffic avoidance and progress, fixed-rate local replay recording, validation and interpolation. |
| `pod-results.js` | Race length and rollout limit, driver identities, interpolated finish times, result ordering, extrapolation and one-shot ArcadeScores adapter. |
| `pod-track.js` | Arc-length spline lookup, orthonormal chase frame and instanced race objects. Converts race coordinates to world space. |
| `pod-canyon-geo.js` | Indexed sand, cliff and cave strips in 60 m chunks, terraced fork island, ragged jump banks and ravine bed. The rubble samples the same bed height. |
| `pod-sandstone.js` | Mipmapped procedural grit, triplanar normals, vertical joints and orientation-dependent colour beds shared by the cliffs, arches and instanced rocks. |
| `pod-props.js` | Six deep rock bridges, mesas, needles, dry brush, tunnel crystals, light shafts, jump chevrons and guideposts, checkpoint signs and a separately switchable start/finish gantry. |
| `pod-textures.js` | Cached sand ripple/bump, brushed alloy and luminous pad-chevron canvas maps. |
| `pod-craft.js`, `pod-details.js`, `pod-grid.js` | Player turbines, fan blades, binder arcs and cockpit, cable harness, plasma and hover contact shadows, rigid-mesh batching, rival and ghost models. |
| `pod-dust.js`, `pod-fx.js`, `pod-audio.js` | Twin ground emitters, landing dust, separate additive exhaust smoke and debris in a bounded particle pool. Procedural engine, countdown, pickups, checkpoints, landing and metallic impact cues respect Arcade mute. |
| `pod-sparks.js` | Independent additive streaks and brief contact flashes, with velocity inherited from the colliding pods. |
| `pod-wear.js` | Directional matte scorching, sparse scuffs, hanging fairings with torn-edge morph targets, shell dents and irregular jet ignition. |
| `pod-scene.js`, `pod-sky.js` | Chase camera, environment reflections, rollout framing with lens shift, sky rays from the inverse camera projection, moving solar shadows, photospheres and coronae, primary and companion lighting, altitude-dependent haze, cave bounce and cockpit lighting. |
| `pod-planet.js` | Fixed celestial directions and angular sizes, isotropic body-centred projection, opaque gas bands, filtered radial ring bands, depth ordering and soft mutual shadows. |
| `pod-glare.js` | Projects solar directions and samples their HDR brightness for screen-space lens ghosts. |
| `pod-debug.js` | Opt-in inspection controls for the course, race, cockpit damage, contact, dust and sky. |
| `pod-ao.js`, `pod-settings.js` | Opaque GTAO, transparent overlay, bloom and output passes, hardware and frame-rate policy, validated graphics preferences. |
| `vendor/three-0.170.0-addons/` | Orchestrator-provided `LICENSE`, `postprocessing/{GTAOPass,Pass}.js`, `shaders/{CopyShader,GTAOShader,PoissonDenoiseShader}.js` and `math/SimplexNoise.js`. |
| `tests/index.js` | Node directory entry point for `course.test.js`, `race.test.js`, `contact.test.js`, `settings.test.js` and `geometry.test.js`. Geometry tests raycast the actual r170 meshes without WebGL. Score tests inject a mock service. |

## 3. State & Persistence

Four drivers start on one timing line after the countdown. An active frame advances in steps of at most 1/60 s. A hidden tab, open settings panel or Arcade modal suspends racing. Signed `u` measures displacement to the driver's right, `s` is progress within one lap and `distance` is total race progress. The HUD shows the current lap, its time and live rank.

The timing clock interpolates crossings inside a tick and compares cumulative lap splits with the corresponding splits of the local best. Each new best saves the splits and timed ghost poses, including height above the deck. The reader validates the ghost duration against the best lap. A personal best remains valid when its replay exceeds the storage budget.

On the final lap, the race clock records the crossing time and the pilot coasts while rivals can still finish. The start/finish gantry hides at the crossing. The chase camera lifts as the pilot brakes, turns toward the planet and shifts the lens vertically so the ring sits above the results panel. Results sort actual finishes by time, then estimates for active rivals based on remaining distance and current speed with a speed floor. Drivers with zero shield retire and rank after the finishers by distance at retirement. A player retirement opens the table immediately. Race results include elapsed time, the fastest lap in that race, new-record status, points and top speed.

`ScoreRun` obtains one `ArcadeScores.newRunId('podracer')` and calls `ArcadeScores.record('podracer', points, label, false, { runId, meta })` once on classification. Labels identify finishing place or the lap of a DNF. The existing local score table retains older rows and stores classification, total elapsed time and DNF status in new entries. Top speeds use metres per second × 3.6. An optional name applies to the current local entry.

## 4. Course, racing and rendering

The nominal lap measures **3,960 m** along the horizontal centreline, about 1.69 times the previous course. Sector dimensions are listed below. Width, cliff height and overhang blend over the last 80 m before each boundary. The closed elevated spline supplies crests and dips. Both fork routes use the same gate coordinate. Steering chooses a side at the nose of the island and the collision boundary follows that side until the merge. Right-hand progress advances faster over the island's tapered length. The driving surface, rock placement and AI share the same envelope.

Falling rocks cast a warning before dropping into their reserved row. The player can graze a boulder once for a bonus, scrape a wall with sparks, or lose shield to a direct hit. The ramp carries launch speed through flight, limits steering and produces a landing impulse. An underspeed launch respawns beyond the far lip with surviving shield. Other lethal impacts retire the pod. The second and third laps heal some shield, raise cruise speed and increase rock and rockfall density. All crystal and lap repairs apply to the shield. Hull wear accumulates across the race and resets with a new grid.

Rivals look ahead for traffic, brake before a closing gap and try a nearby lane if the visible rocks allow it. They vary their lines between rows and choose different fork routes. The closest active rival in the drafting envelope supplies a speed benefit and two short tapered wakes. The optional best-lap ghost interpolates poses independently of contact physics.

Contacts sweep each driver's motion in course space relative to the other driver. The elongated ellipsoid uses total distance so the seam needs no special case. Impact speed sets the opposite lateral impulses and braking, with a larger loss for the faster pod hitting from behind. An event creates an additive metal flash and hot streaks that inherit the pods’ speed. It triggers metallic audio and a damped chase-camera kick when the pilot is involved. Contact impulses bank both racers. A retired rival decelerates toward the shoulder with smoke. The player’s materials retain directional soot and isolated scratches. The hit side’s upper fairing folds on its hinge and the nacelle creases. Severe damage makes nacelles and the cockpit tail visibly matte and charred, bends the torn trailing edge of the fairing below its hinge and cuts individual engines intermittently. The exhaust emits rising smoke and sparks, and the binder arcs destabilise.

Cliffs combine seeded relief, eroded vertical joints and exposed shelves. Sandstone grain is sampled on three world-space planes at the same scale. Broad, low-contrast colour beds fade with face angle so ceilings and overhangs retain a granular surface. Both sides of the fork island have recessed joints and undercut shelves. Sand carries ripples, gravel, exposed slabs and wear along the racing line.

On the approach to the jump, chevrons and paired guideposts mark both lips. The sand joins the broken shoulders at shared rim vertices. A brief downward camera tilt reveals the dark rubble bed and both terraced faces in flight. Outside the gap the chase camera tracks the pod with lateral damping, boost FOV and impact shake. The sky switches between desert day and sunset. The primary sun casts shadows and the blue companion adds rim light. A fullscreen shader reconstructs world-space rays per fragment from the camera rotation and inverse projection. The background stays at far depth. The planet's centre is projected as a direction at infinity, and its surface and ring are traced on a body-centred tangent plane with equal screen-pixel scales. This retains the angular radius while avoiding the stretching of off-axis silhouettes in rectilinear projection, including with the rollout lens shift. The opaque sphere has broad latitude bands and receives warm primary light and cool companion fill. The near and far ring arcs are composited against the sphere intersection. Fine radial bands are filtered against the pixel footprint, and the ring casts a broad partial shadow with soft shoulders. The chase camera opens up gently toward the planet on wide stretches. A small HDR pass adds lens ghosts when a projected solar disc remains bright and inside the frame. Inside the cave, reflected light and a short-range light ahead of the pod keep the racing line visible.

The emitters sample the shared sand height beneath both exhausts. Speed, boost and remaining clearance determine the spawn rate. Airborne craft and exhausts above the chasm skip sand emission. Landing releases a separate pulse. New clouds move briefly with the exhaust, then slow and expand into trails behind both nacelles. Warm dust billboards taper and fade near the chase near plane. Rising smoke uses a separate additive draw with a soft lower edge, so it scatters light without darkening the sand. Both effects share the quality-dependent pool with debris, and both billboard draws are excluded from shadow casting, shadow receiving and opaque ambient occlusion. Sparks use a separate pool.

Opaque geometry writes depth before GTAO. The overlay pass retains that depth for plasma, dust, beams and the transparent ghost. Subtle bloom precedes the ACES/sRGB output pass. Without float render-target support the renderer uses direct lighting and direct output. Repeated viewport notifications preserve the current drawing buffer. Geometry chunks use frustum culling, rigid craft parts share draws by material, and scenery and effects use instanced meshes.

## 5. Tuning reference

| Control | Value / source |
| --- | --- |
| Sector ranges in metres and nominal half-widths | `pod-course.js` · Offener Canyon 0–720 / 19 m, Nadelklamm 720–1320 / 8 m, Bogen-Allee 1320–1920 / 15 m, Bernsteinhöhle 1920–2460 / 12 m, Adlersprung 2460–3000 / 16 m, Geteilter Tafelberg 3000–3660 / 24 m, Zielgerade 3660–3960 / 18 m. |
| Fork | `pod-course.js` · island 3050–3610 m, full width 16 m with centre 3.2 m right of the course centreline. Gross clear widths 19.2 m left and 12.8 m right at full split. Right-hand progress bonus reaches 6.5%. |
| Envelopes | Player half-width 1.9 m. Rock placement reserves its radius plus the pod half-width and a further 1.45 m on each protected line. |
| Jump | `JUMP` · lip at 2700 m, far bank at 2766 m, minimum 66 m/s (238 km/h rounded), vertical launch 11 m/s, gravity 22 m/s², 1 s flight, apex 2.75 m above deck. Air steering target 18%. Missing costs 25 shield down to a minimum of 1 and respawns at 2769 m. |
| Rock and cave lighting | `pod-sandstone.js` · 128² grain map with mipmaps and a 3.125 m tile on all axes. At full cave depth, hemisphere intensity blends from 0.97 on widths ≤480 CSS px to 0.65 at ≥790 px. Local light reaches 28 m at 89–52 cd over the same range. |
| Race clock | Three laps of 3,960 m (11,880 m). Three-second countdown. Gates at 720, 1920, 3000 and 3960 m. Green delta means ahead of or level with the local best. Red means behind. The 3.6 s rollout decelerates at 1.35 s⁻¹ and the camera rises by up to 2.6 m and shifts the lens by 8% of viewport height on desktop or 15% in portrait. Rivals still racing after that use a 45 m/s speed floor for estimates. |
| Pace | `pod-rivals.js` · 74 / 83 / 92 m/s. Rival multipliers 0.978 / 1.008 / 1.027. Rubber band adds 0.025 m/s per metre of separation, bounded to ±5 m/s. Traffic avoidance overrides it within 37 m. |
| Rewards and shield | Slipstream +5 m/s at 3–29 m ahead with up to 2.65 m lateral and 2 m vertical separation. Wakes extend 3.4 m. Overtake +55, near miss +45 × combo, first new record +500. Finish bonuses P1–P4 are 3000 / 2000 / 1200 / 600. Distance earns 0.40 points/m before combo and boost. Rocks cost 29 shield, scrapes cost 8, lap transitions heal 16. |
| Contact | `pod-collide.js` · relative contact extent 5.4 m along the course, 3.65 m across and 1.65 m vertically. Pair cooldown 0.62 s plus separation before a second hit. Impulse 4–14 m/s laterally per pod. Speed loss is up to 36% for a rear-ender and 15% otherwise. Shield loss is 1.75 plus up to 24 (rear) or 16 (other) per impact. The shower emits 40–80 streaks according to impact strength before the quality cap, plus a 0.19 s flash. |
| Hull | `pod-damage.js` · scars at 2.5%, hinged plates, shell dents and grey smoke at 30%, matte scorch, torn hanging fairings, rising smoke and near-cutoffs from 62%. Each hit adds 1.1% hull wear per shield point with a 2.9% minimum. |
| Sky | `pod-planet.js` · primary azimuth 133°, elevation 20° day / 13° dusk, apparent radius 2.4°. Companion azimuth 96°, elevation 17° / 10°, radius 1.3°. Planet azimuth 78°, elevation 19° / 17°, radius 8.4°. Ring spans 1.28–2.18 planetary radii, with a division at 1.77. Its shadow reduces direct sunlight on the sphere by up to 26%. |
| Dust | `pod-dust.js` · emissions fall to zero at 2.45 m ground clearance. Boost increases the rate by up to 2.15×. New sand clouds start 0.96 m behind the player centre and 0.25 m above the sand. They inherit 96% of forward speed with a small backward offset, live 1.18–1.80 s and peak at 0.83 opacity before soft edge and camera distance fades. Rival exhausts emit at roughly one fifth of the pilot’s rate at equal speed and clearance. |
| Quality presets | Low / medium / high cap device pixel ratio at 1 / 1.5 / 2, cloud and debris pool at 80 / 180 / 320 combined, active spark pool at 48 / 80 / 80 plus flashes and optional scenery density at 40 / 70 / 100%. |
| GTAO presets | Off, or radius / thickness / intensity: low 0.38 / 0.16 / 0.35, medium 0.52 / 0.22 / 0.72, strong 0.66 / 0.28 / 0.95. |
| Automatic quality | Start low / AO off when width ≤768 CSS px and at least one reported hardware limit applies (≤4 logical cores or ≤4 GB memory). Other devices start high / AO medium. Two successive one-second windows below 40 FPS drop automatic levels one step, down to low / off. Manual selections persist. |
| Storage | `podracer_settings` · quality, AO, shadows, FPS, ghost. `podracer_best_lap_v2` · duration and cumulative splits. `podracer_ghost_v2` · 10 Hz triples with 0.2 m distance and 0.1 m lateral/height resolution, at most 1800 samples and 32 KiB of ASCII JSON. `podracer_leaderboard_v1` and `podracer_pilot_name_v1` · compatible standings and name. |
| URL overrides | `?ao=0` forces off, `?ao=1` selects medium if supported. `?seed=23` repeats placement across runs. `?debug=1` enables the inspection API. |

## 6. Inspection & verification

Open `index.html?debug=1&seed=23` through the static site's normal origin. `window.__pod` exposes:

- `sections()` lists the seven course sectors. `teleport(s,u)` places the pilot and stages the rivals, and invalidates timing for the current lap.
- `pause(bool)` holds the simulation and `autopilot(bool)` follows a protected line and brakes for traffic. `setLap(n)` changes the lap and its obstacle layout.
- `setDamage(0..1)` sets hull wear on both sides and seeds the visible smoke trail, including when paused. Pausing or teleporting with critical damage holds two different ignition levels so the cutoff is visible in a still frame. The next racing tick restores animated ignition. `collide()` or `collide({freeze:true})` stages a swept contact, advances physics and effects for 0.30 s and pauses with both pods in frame. Pass `{freeze:false}` to keep the live setup.
- `finish(place)` runs the rollout with sample times and opens the results behind the gantry. `lookAtSky()` or `camera('sky')` frames the three celestial bodies. `camera('chase')` restores the driving view and `dust(bool)` controls sand emission.
- `state()` reports course progress, lap, position, shield, wear, time, screen mode and the latest result.

Debug races keep settings and results in memory and skip Podracer leaderboard submissions and records. Run `node --test games/podracer/tests/` from the repository root. Tests cover the full race and DNF, result order and projected times, single mock score submission, high-speed contact, retirement, persistent hull wear, paused smoke, bent panels and jet cuts, airborne sparks and dust limits, celestial alignment, glare projection, circular planet silhouettes under tilt, lens shift and short clipping distances, near/far ring depth, additive smoke and wake origins at three race locations, both fork routes, jump recovery, terrain, split interpolation, storage and the release contract. Physical mobile GPU performance, touch feel and audio balance still need on-device play.

## 7. Changelog

- 2026-11-27 · `main` · `bcd6deb` · 0.1.1 fixed high-speed collision checks, underglow placement, mute and input focus.
- 2026-11-27 · `main` · `231d7c3` · 0.1.2 moved Three.js to the local vendor tree and added CSP and referrer protection.
- 2026-11-28 · `codex/podracer-v0.2.0` · `caf0e99`, rounds 3–5 `1bfee10`, round 6 `407d9e5` (rebased onto `d0fa0d4`) · 0.2.0 adds the three-lap sector race, result standings, rival collisions and hull wear, checkpoints and ghost, sandstone canyon, marked jump, twin suns with lens ghosts, a round opaque ringed planet at infinity, stronger jet-driven dust, additive exhaust smoke and a reframed finish view.
  Rounds 1–2 used **Codex CLI · gpt-6.2-astra xhigh**. Rounds 3–6 used **Codex CLI · gpt-6.2-sol xhigh**. The public release credits Michi · Sol 6.2.
