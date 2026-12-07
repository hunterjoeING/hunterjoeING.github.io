# Bastion Tower Defense 3D – Architecture & AI Handoff Documentation

> **Purpose:** Concise architecture reference for `games/tower/`. Keep this file in English and update it in the same PR whenever structure, controls, simulation rules, or design decisions change (AGENTS.md Rule 9).

---

## 1. Overview & Tech Stack

- **Game:** Bastion Tower Defense (`id: 'tower'`)
- **Location:** `games/tower/`
- **Architecture:** Modular **ES Modules** (`<script type="module">`) with `<script type="importmap">` (zero build step)
- **3D Engine:** Locally vendored **Three.js `0.170.0`** (`../../shared/vendor/three-0.170.0/`) + Post-Processing (`EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`). CSP strictly forbids external JS CDNs.
- **Arcade Shell Integration:** `../../shared/arcade.css`, `../../shared/arcade.js`, `../../shared/burger-menu.js`

---

## 2. Module Map

```text
games/tower/
├── index.html          # Local Three.js importmap, HUD + live wave interest pill, 4-button active abilities dock (visible only during a running wave), combo ticker, 3-card tactical bonus modal, perks strip, ⚙ graphics settings popover, wave preview, branching inspector, boss overlays, victory/endless overlay
├── td-data.js          # Pure game data: 4 biome maps (incl. forked Zwillings-Tor + gate), 4 tower types, 8 branching L3 paths, 3 synergies, flying/stealth/armored enemy profiles, 4 active abilities, capped interest & 6 tactical bonus cards, boss profiles, wave builder & preview
├── td-sim.js           # Pure headless simulation engine (TowerSim): multi-lane routing, closable gate, branching combat, 3 synergies, flying/stealth/armor rules, EMP/Plasma-Mine/Bastion-Beam/Overdrive, capped wave interest, bonus card offers, boss phases, campaign victory & endless postgame
├── td-settings.js      # Persisted ⚙ graphics settings (localStorage 'bastion_td_settings'): Low/Medium/High quality, shadows, bloom, contact AO, live FPS readout
├── td-game.js          # DOM/HUD/input controller wiring TowerSim, TDScene, TDAudio, settings menu, 4-ability dock (hidden in the build phase and on end overlays), mine targeting mode, combo pill, bonus card modal, active perks strip, mode-separated local bests & ArcadeScores
├── td-scene.js         # Three.js renderer, graphics profile application (direct render when Bloom is off), multi-lane dashes, plasma mine visuals & path targeting preview, stealth cloak/reveal swap, mark/stun rings, boss intro nudge, directional shake, overdrive/EMP surge
├── td-diorama.js       # 2.5D Citadel Diorama builder: 4 biome worlds (Citadel, Glacier, Foundry, Canyon), sky dome + stars, battlements, hero Spawn Gatehouse, Bastion Keep, 3D Energietor
├── td-models.js        # Distinct PBR tower pedestals & silhouettes, branching L3 assemblies (Branch A/B), contact AO discs, enemy models incl. elevated flying drones, translucent/revealed stealth phantoms, armored titans, boss phase cores & 3D plasma mines
├── td-effects.js       # Zero-alloc pooled 3D VFX: altitude-aware projectiles, Bastion-Beam & railgun beams, chain lightning arcs, muzzle flashes, craters & burn zones, tumbling 3D debris, colored overdrive/EMP arena waves, sparks, float texts
├── td-textures.js      # Procedural canvas PBR textures: 4 biome tile/path/moat sets (Dark & Light), masonry, contact AO decal, scorch & napalm burn craters, sky dome gradients
├── td-audio.js         # Procedural WebAudio SFX (pulse, frost, mortar, rail, chain lightning, shield break, gate close/open, EMP, mine plant/blast, bastion beam, synergy chime, bonus card pick, boss phase, overdrive, victory)
└── tests/
    └── tower.test.mjs  # Node test suite (28 tests) covering maps, fork/gate routing, wave previews, all 8 branching paths, 3 synergies, flying/stealth/armored counter-checks, EMP/Mine/Bastion-Beam, abilities-dock visibility, wave-only cooldowns, capped wave interest & bonus cards, boss phases, campaign victory/endless & settings
```

---

## 3. Gameplay Systems & Tuning Table

| Parameter / System | Current Value / Rule | Location |
| :--- | :--- | :--- |
| Grid dimensions | `14 × 9` (`COLS = 14`, `ROWS = 9`) | `td-data.js` |
| Campaign target | `20` waves (`CAMPAIGN_WAVES = 20`); Victory screen with `lives * 50` clear bonus + seamless Endless postgame (`Wave 21+`) | `td-data.js`, `td-sim.js` |
| Starting economy | `165` Gold, `10` Base Energy (`STARTING_ENERGY = 10`), `20` Lives (`MAX_LIVES = 25`); early-wave bonus `12 + wave * 3`; sell refund `75%` of total spent | `td-data.js` |
| Turret Rotation & Fire-Gate | Physical shortest-arc `±180°` angular tracking (`normalizeAngleDiff`), fire-gate within `aimToleranceDeg`, and target-sticky hysteresis (`+1.2` tiles / `1.25×` HP / `1.20×` speed for slow turrets): **Pulse** `240°/s` (`265` L2, `290/280` L3, tol `14°`) · **Frost** `360°` omnidirectional (exempt) · **Mortar** `95°/s` (`107` L2, `120/117` L3, tol `12°`) · **Railgun** `75°/s` (`85` L2, `95/100` L3, tol `8°`). Overdrive boosts turn rate `+25%` | `td-data.js`, `td-sim.js` |
| Energy Grid & Generator | **Generator** (`60g`, upgrades `75g` → L2, `120g` → L3) occupies standard tower build tiles and produces `+10 / +20 / +34 ⚡`. Weapon consumption (L1/L2/L3): **Pulse** `3/4/5 ⚡`, **Frost** `3/4/5 ⚡`, **Mortar** `5/7/9 ⚡`, **Railgun** `7/10/13 ⚡`. Build/upgrade blocked (`no_energy`) with Generator UI highlight; selling a Generator is blocked (`energy_in_use`) if remaining capacity `< used` | `td-data.js`, `td-sim.js`, `td-models.js`, `td-game.js` |
| Wave Interest (capped) | `6%` on unspent gold at wave clear, strictly capped at `45` Gold/wave (`INTEREST_BASE_RATE = 0.06`, `INTEREST_BASE_CAP = 45`); upgraded by *Zins-Tresor* card to `10%` capped at `65` Gold/wave (`INTEREST_UPGRADED_RATE = 0.10`, `INTEREST_UPGRADED_CAP = 65`) | `td-data.js`, `td-sim.js` |
| Tactical Bonus Cards | 3-choice one-time draft after milestone waves `4, 8, 12, 16` (`CARD_OFFER_WAVES`); 6 unique cards (`optics` +10% range, `vault` +35g & 10%/65g interest, `ordnance` +30g & -25% EMP/Mine CD, `synergy_amp` +20% synergy bonus, `capacitor` -25% Overdrive/Beam CD, `fortify` +5 lives up to 25); pauses `autoWave` while open | `td-data.js`, `td-sim.js`, `td-game.js` |
| Maps & Biomes (4) | `0` Cyber-Serpentinen (`citadel`), `1` Doppel-Schleife (`glacier`), `2` Spiral-Bastion (`foundry`), `3` Zwillings-Tor (`canyon`, 2 lanes + North Energy Gate at `(6, 1)`) | `td-data.js`, `td-diorama.js` |
| Energy Gate (Map 3) | Costs `45` Gold to seal North shortcut for `2` waves (`GATE_CLOSE_COST = 45`, `GATE_CLOSE_WAVES = 2`), funneling all waves into the longer South Canyon; free manual reopen | `td-data.js`, `td-sim.js` |
| Branching Upgrades (L2 → L3) | **Puls:** Kettenblitz (3 bounces) vs. Schildbrecher (`2.3×` shield + `+25%` rend + armor crack) · **Frost:** Tiefen-Wurzel (root every 2nd pulse) vs. Kryo-Aura (`+0.70` range, DoT, slows Thermo) · **Mörser:** Streu-Salve (3 bomblets) vs. Napalm-Brand (`3.8s` burn crater) · **Railgun:** Durchschlag (pierce 4) vs. Präzision (`+1.05` range, `2.15×` crit, `40%` shield bypass) | `td-data.js`, `td-sim.js`, `td-models.js` |
| Visible Synergies (3) | **Kältebruch** (Frost slow/root → Mortar `+45%`), **Ziel-Lock** (Pulse mark → Railgun `+40%`, consumes mark), **Hitzeschock** (Mortar burn → Pulse `+30%`); each boosted by `+20%` with *Kombo-Verstärker* card; shown in live `#tdComboPill` + floating callouts | `td-data.js`, `td-sim.js`, `td-game.js` |
| Special Enemy Counter-Checks | **Luft-Drohne (`flying`, W7+):** Mortar cannot target/hit air; Pulse gets `+25%` Anti-Air bonus, Railgun targets air · **Phantom (`stealth`, W8+):** Untargetable by L1 Pulse/Mortar/Rail until revealed by Frost-Prisma, L2+ Pulse, or EMP · **Titan-Panzer (`armored`, W9+):** `68%` armor vs standard fire; bypassed 100% by Railgun/Abilities, cracked to `20%` by Schildbrecher rend | `td-data.js`, `td-sim.js`, `td-models.js` |
| Boss Phases | W5/W15 Miniboss (2 phases at `50%` HP); W10 Midboss *Aegis-Kolloss* (2 phases at `50%` HP: shield surge + 4 fast escorts); W20 Endboss *Bastion-Zerstörer Ω* (3 phases at `66%`/`33%`: shield + escorts → crimson enrage) | `td-data.js`, `td-sim.js` |
| Active Abilities (4) | **Overdrive** (`4.5s` dur / `18s` CD, `+65%` rate & `+20%` dmg) · **EMP-Stoß** (`22s` CD, `1.6s` stun / boss slow, `-35%` shields, `6s` stealth reveal) · **Plasma-Mine** (`16s` CD, max `3` on path, ignores armor, ground-only trigger) · **Bastion-Strahl** (`26s` CD, targets Boss > Armored > furthest, armor-ignoring blast + reveals stealth). Combat rules unchanged | `td-data.js`, `td-sim.js`, `td-scene.js` |
| Abilities dock visibility | Shown only while `abilitiesDockVisible()` is true: `isWaveOngoing()` (spawn queue or enemies left, including endless) and not `gameOver` / `victory`. Hidden in the build phase (before wave 1 and between waves) and on the victory/game-over overlays. `#td-abilities` uses `display: none` (no empty column gap). Mine-placement mode is cleared when the dock hides. The four ability cooldowns tick only while `isWaveOngoing()`. A wave started from the build phase sets them and `overdriveTimer` to 0. An early call while combat is still running does not. Placed mines stay. Beam without a target still reads “waiting for a target”, which is not a cooldown | `td-sim.js` `abilitiesDockVisible()` / `sendNextWave()` / `step()`, `td-game.js`, `index.html` |
| Graphics Profiles (`⚙`) | `low` (DPR ≤ `1.25`, no shadows/bloom/AO, `0.45×` particles), `medium` (DPR ≤ `1.65`, `1024` shadows, bloom/AO optional), `high` (DPR ≤ `2.0`, `2048` desktop / `1024` mobile shadows, bloom/AO) | `td-settings.js`, `td-scene.js` |

---

## 4. State & Integration

- **Theme Reactivity:** Listens to `window.addEventListener('arcade:theme-changed', ...)` and calls `tdScene.applyTheme(...)` (updating sky dome, biome fog, tiles, walls, and lighting).
- **Highscores & Mode Bests:** Uses `ArcadeScores.newRunId('tower')`, `ArcadeScores.getBest('tower')`, and `ArcadeScores.record('tower', score, `${score} Pkt (${modeLabel} W${wave})`, false, { runId })`. Local per-mode bests (`campaign` vs `endless`) are stored under `bastion_td_mode_bests` in `localStorage`.
- **Map Dropdown Sync:** `resetTD(idx, mode)` explicitly syncs `#map-sel` and `#mode-sel` values even on programmatic calls.

---

## 5. Design Decisions ("Why")

- **Pure `td-data.js` + `td-sim.js` decoupled from DOM/Three.js:** Enables fast, deterministic Node unit tests (`node --test games/tower/tests/tower.test.mjs`) for waves, branching combat, synergies, counter-checks, active abilities, capped interest/cards, fork/gate routing, boss phases, and campaign victory without browser mocking.
- **Direct renderer bypass when Bloom is OFF:** Avoids full-screen `EffectComposer` ping-pong passes on Quality `Niedrig`, preserving smooth frame rates on mobile and older GPUs.
- **Procedural Contact AO Decals instead of SSAO:** Provides crisp grounding shadows under towers, battlements, and keep structures with negligible GPU cost and zero external shader dependencies, cleanly disabled on Quality `Niedrig`.
- **Non-blocking Boss Intro & Synergy Ticker:** Camera nudge, title card, and `#tdComboPill` use `pointer-events: none` and short durations so they never block tower building or ability triggers.
- **Strictly Capped Interest (`45g` / `65g`):** Creates a genuine save-vs-build economic tradeoff without allowing late-game exponential gold runaway to break the 20-wave Campaign.
- **Abilities dock only during a running wave:** The four special actions are a combat tool, so `#td-abilities` stays out of the build phase and off the end overlays. `display: none` drops the bar from the column instead of leaving a blank slot on desktop or the mobile 2×2 grid. Mine placement is a mode of that dock, so it ends with the wave. Cooldown clocks stay on the existing `step()` timer. (später ersetzt: cooldowns advance only while a wave is running, and a wave started from the build phase readies all four actions)
- **Ability cooldowns follow the fight:** `overdriveCooldown`, `empCooldown`, `mineCooldown` and `beamCooldown` advance in `step()` only while `isWaveOngoing()`. Starting the next wave from the build phase zeroes those four clocks and `overdriveTimer`, so a long build is not a head start and a leftover Overdrive does not buff the new wave. Early-calling the next wave while combat is still running leaves the clocks and the active Overdrive alone. Mines already on the path stay. `spawnCooldown` and `earlyWaveLockTimer` are unchanged.

---

## 6. Known Limitations & Open Points

- Check JS syntax with `node --check games/tower/*.js` and run `node --test games/tower/tests/tower.test.mjs` before committing.
- Never send test scores to the live `hunterjoe-scores.hunterjoeing.workers.dev` endpoint during automated or local testing.
- Real-device mobile frame-rate & touch-ergonomics check on iPhone / Android hardware remains open after live deploy.

---

## 7. Changelog

- **2026-11-28 (`feat/tower-v0.2.0`, PR #21, `3557a85`)** – Bastion TD `v0.2.0` (Milestone A): 2.5D Citadel Diorama across 4 biome maps, new forked map *Zwillings-Tor* with closable Energy Gate, ⚙ graphics settings menu (quality/shadows/bloom/AO/FPS), distinct tower/enemy models with muzzle flashes and cleaner rings, 8 branching L3 tower upgrades, collapsible wave preview, 20-wave Campaign with multi-phase Midboss/Endboss, Victory screen & Endless postgame, kill debris/chain lightning/crater VFX, Overdrive field surge, `resetTD(idx)` dropdown sync fix, and `tests/tower.test.mjs`.
- **2026-11-28 (`feat/tower-v0.3.0`, PR #22, `33e69df`, closes #19)** – Bastion TD `v0.3.0` (Milestone B): 3 visible tower synergies (*Kältebruch*, *Ziel-Lock*, *Hitzeschock*) with live combo pill; 3 new special enemy counter-checks (*Luft-Drohne* flying W7+, *Phantom* stealth W8+, *Titan-Panzer* heavy armor W9+); 4-button tactile active abilities dock (*Overdrive*, *EMP-Stoß*, path-placed *Plasma-Mine*, armor-piercing *Bastion-Strahl*); strictly capped wave interest (`6%` cap `45g`, upgraded `10%` cap `65g`) + 3-choice Tactical Bonus Cards after waves 4/8/12/16; HiDPI `composer.setPixelRatio(dpr)` & mobile camera/modal polish; expanded `tests/tower.test.mjs` to 22 passing unit tests.
- **2026-11-29 (`cursor/tower-hide-abilities-build`, `8b12f7f`, [Upstream-PR #23](https://github.com/hunterjoeING/hunterjoeING.github.io/pull/23), Merge `6ee3774`)** – Bastion TD `v0.3.1`: the abilities dock is visible only while a wave is running (including endless) and is removed from layout during the build phase and on victory/game-over. Mine-placement mode ends with the wave. Cooldowns still tick in `step()`. (später ersetzt: cooldowns tick only during a running wave and reset when the next wave starts from the build phase)
- **2026-11-29 (`cursor/tower-hide-abilities-build`, `9a3391d`, [Upstream-PR #23](https://github.com/hunterjoeING/hunterjoeING.github.io/pull/23), Merge `6ee3774`)** – Same `v0.3.1`: Overdrive, EMP, Plasma-Mine and Bastion-Strahl cooldowns advance only while `isWaveOngoing()`. Starting a wave from the build phase (campaign or endless) sets those four clocks and `overdriveTimer` to 0. Early-calling the next wave during combat leaves them running. Placed mines are kept. Spawn timing is unchanged.
- **2026-12-05 (`feat/prism-live-lb-and-tower-upgrades`)** – Bastion TD `v0.4.0`: Added physical turret angular velocity (`Pulse 240°/s`, `Mortar 95°/s`, `Railgun 75°/s`, `Frost 360°` exempt) with `±180°` shortest-arc tracking, aim-tolerance fire gate, and target-sticky hysteresis; introduced the 3-tier **Energie-Generator** (`+10/+20/+34 ⚡`) competing for standard tower build tiles, weapon energy consumption (`3–13 ⚡`), live energy HUD, shortage highlight, and generator sell-protection; expanded `tests/tower.test.mjs` to 33 passing tests.
- **2026-12-07 (`main`)** – Bastion TD `v0.4.2`: Fixed a `TypeError` freeze on the first Pulse/Mortar shot by defining `TowerSim.getTowerMuzzlePos(tw)` in `td-sim.js` and reusing it in `addMuzzleFlash()`; added a Pulse/Mortar firing regression test (`tests/tower.test.mjs`, 34/34 passing).
