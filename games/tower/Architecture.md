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
├── index.html          # Local Three.js importmap, HUD, ⚙ graphics settings popover, wave preview, branching inspector, boss overlays, victory/endless overlay
├── td-data.js          # Pure game data: 4 biome maps (incl. forked Zwillings-Tor + gate), 4 tower types, 8 branching L3 paths, boss profiles, wave builder & preview
├── td-sim.js           # Pure headless simulation engine (TowerSim): multi-lane routing, closable gate, branching combat, boss phases, campaign victory, endless postgame, VFX events
├── td-settings.js      # Persisted ⚙ graphics settings (localStorage 'bastion_td_settings'): Low/Medium/High quality, shadows, bloom, contact AO, live FPS readout
├── td-game.js          # DOM/HUD/input controller wiring TowerSim, TDScene, TDAudio, settings menu, mode-separated local bests & ArcadeScores
├── td-scene.js         # Three.js renderer, graphics profile application (direct render when Bloom is off), multi-lane dashes, boss intro nudge, directional shake, overdrive surge
├── td-diorama.js       # 2.5D Citadel Diorama builder: 4 biome worlds (Citadel, Glacier, Foundry, Canyon), sky dome + stars, battlements, hero Spawn Gatehouse, Bastion Keep, 3D Energietor
├── td-models.js        # Distinct PBR tower pedestals & silhouettes, branching L3 assemblies (Branch A/B), contact AO discs, clearer enemy models & boss phase cores
├── td-effects.js       # Zero-alloc pooled 3D VFX: projectiles, beams, chain lightning arcs, muzzle flashes, craters & burn zones, tumbling 3D debris, overdrive arena wave, sparks, float texts
├── td-textures.js      # Procedural canvas PBR textures: 4 biome tile/path/moat sets (Dark & Light), masonry, contact AO decal, scorch & napalm burn craters, sky dome gradients
├── td-audio.js         # Procedural WebAudio SFX (pulse, frost, mortar, rail, chain lightning, shield break, gate close/open, boss phase, overdrive, victory)
└── tests/
    └── tower.test.mjs  # Node test suite covering maps, fork/gate routing, wave previews, all 8 branching paths, boss phases, campaign victory/endless, economy & settings
```

---

## 3. Gameplay Systems & Tuning Table

| Parameter / System | Current Value / Rule | Location |
| :--- | :--- | :--- |
| Grid dimensions | `14 × 9` (`COLS = 14`, `ROWS = 9`) | `td-data.js` |
| Campaign target | `20` waves (`CAMPAIGN_WAVES = 20`); Victory screen with `lives * 50` clear bonus + seamless Endless postgame (`Wave 21+`) | `td-data.js`, `td-sim.js` |
| Starting economy | `165` Gold, `20` Lives; early-wave bonus `12 + wave * 3`; sell refund `75%` of total spent | `td-data.js` |
| Maps & Biomes (4) | `0` Cyber-Serpentinen (`citadel`), `1` Doppel-Schleife (`glacier`), `2` Spiral-Bastion (`foundry`), `3` Zwillings-Tor (`canyon`, 2 lanes + North Energy Gate at `(6, 1)`) | `td-data.js`, `td-diorama.js` |
| Energy Gate (Map 3) | Costs `45` Gold to seal North shortcut for `2` waves (`GATE_CLOSE_COST = 45`, `GATE_CLOSE_WAVES = 2`), funneling all waves into the longer South Canyon; free manual reopen | `td-data.js`, `td-sim.js` |
| Branching Upgrades (L2 → L3) | **Puls:** Kettenblitz (3 bounces) vs. Schildbrecher (`2.3×` shield + `+25%` rend) · **Frost:** Tiefen-Wurzel (root every 2nd pulse) vs. Kryo-Aura (`+0.70` range, DoT, slows Thermo) · **Mörser:** Streu-Salve (3 bomblets) vs. Napalm-Brand (`3.8s` burn crater) · **Railgun:** Durchschlag (pierce 4) vs. Präzision (`+1.05` range, `2.15×` crit, `40%` shield bypass) | `td-data.js`, `td-sim.js`, `td-models.js` |
| Boss Phases | W5/W15 Miniboss (2 phases at `50%` HP); W10 Midboss *Aegis-Kolloss* (2 phases at `50%` HP: shield surge + 4 fast escorts); W20 Endboss *Bastion-Zerstörer Ω* (3 phases at `66%`/`33%`: shield + escorts → crimson enrage) | `td-data.js`, `td-sim.js` |
| Overdrive | Duration `4.5s`, Cooldown `18.0s`, `+65%` fire rate & `+20%` damage, golden arena shockwave & lighting surge | `td-data.js`, `td-sim.js`, `td-scene.js` |
| Graphics Profiles (`⚙`) | `low` (DPR ≤ `1.25`, no shadows/bloom/AO, `0.45×` particles), `medium` (DPR ≤ `1.65`, `1024` shadows, bloom/AO optional), `high` (DPR ≤ `2.0`, `2048` desktop / `1024` mobile shadows, bloom/AO) | `td-settings.js`, `td-scene.js` |

---

## 4. State & Integration

- **Theme Reactivity:** Listens to `window.addEventListener('arcade:theme-changed', ...)` and calls `tdScene.applyTheme(...)` (updating sky dome, biome fog, tiles, walls, and lighting).
- **Highscores & Mode Bests:** Uses `ArcadeScores.newRunId('tower')`, `ArcadeScores.getBest('tower')`, and `ArcadeScores.record('tower', score, `${score} Pkt (${modeLabel} W${wave})`, false, { runId })`. Local per-mode bests (`campaign` vs `endless`) are stored under `bastion_td_mode_bests` in `localStorage`.
- **Map Dropdown Sync:** `resetTD(idx, mode)` explicitly syncs `#map-sel` and `#mode-sel` values even on programmatic calls.

---

## 5. Design Decisions ("Why")

- **Pure `td-data.js` + `td-sim.js` decoupled from DOM/Three.js:** Enables fast, deterministic Node unit tests (`node --test games/tower/tests/tower.test.mjs`) for waves, branching combat, fork/gate routing, boss phases, and campaign victory without browser mocking.
- **Direct renderer bypass when Bloom is OFF:** Avoids full-screen `EffectComposer` ping-pong passes on Quality `Niedrig`, preserving smooth frame rates on mobile and older GPUs.
- **Procedural Contact AO Decals instead of SSAO:** Provides crisp grounding shadows under towers, battlements, and keep structures with negligible GPU cost and zero external shader dependencies, cleanly disabled on Quality `Niedrig`.
- **Non-blocking Boss Intro:** Camera nudge and title card last ~1.2–1.75s, keep `pointer-events: none`, and immediately yield if the user pans or orbits.

---

## 6. Known Limitations & Open Points

- Check JS syntax with `node --check games/tower/*.js` and run `node --test games/tower/tests/tower.test.mjs` before committing.
- Never send test scores to the live `hunterjoe-scores.hunterjoeing.workers.dev` endpoint during automated or local testing.
- Milestone B (`v0.3.0`, separate future PR): visible tower synergies, flying/stealthed/armored enemy counter checks, 2–3 additional active abilities alongside Overdrive, and economic decisions (interest / between-wave bonus cards).

---

## 7. Changelog

- **2026-11-28 (`feat/tower-v0.2.0`, PR #21, `3557a85`)** – Bastion TD `v0.2.0` (Milestone A): 2.5D Citadel Diorama across 4 biome maps, new forked map *Zwillings-Tor* with closable Energy Gate, ⚙ graphics settings menu (quality/shadows/bloom/AO/FPS), distinct tower/enemy models with muzzle flashes and cleaner rings, 8 branching L3 tower upgrades, collapsible wave preview, 20-wave Campaign with multi-phase Midboss/Endboss, Victory screen & Endless postgame, kill debris/chain lightning/crater VFX, Overdrive field surge, `resetTD(idx)` dropdown sync fix, and `tests/tower.test.mjs`.
