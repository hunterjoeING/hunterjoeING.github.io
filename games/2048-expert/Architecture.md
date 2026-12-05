# 2048 Prism Expert – Architecture & AI Handoff Documentation

> **Purpose:** Concise architecture reference for `games/2048-expert/` (`id: 'p2048_expert'`).

---

## 1. Overview & Tech Stack

- **Game:** 2048 Prism Expert (`id: 'p2048_expert'`)
- **Location:** `games/2048-expert/`
- **Architecture:** Two-file modular setup — pure deterministic engine [`expert-engine.js`](expert-engine.js) (UMD: browser + Node tests) and UI shell [`index.html`](index.html).
- **Rendering:** DOM + CSS Grid/transitions + lightweight 2D particle burst `<canvas>`.
- **Arcade Shell Integration:** `../../shared/arcade.css`, `../../shared/arcade.js`, `../../shared/burger-menu.js`.

---

## 2. Tactical Mechanics (Why it is harder than 2048 Prism)

- **Fixed `4×4` Grid, Zero Undo:** Removes the 5×5 easy mode and the 35-step undo stack.
- **Obsidian Blockers (`kind: 'blocker'`):**
  - *Obsidian Mode (1 Kern, `×1.0`)*: 1 immovable inner blocker breaks the classic corner-snake exploit.
  - *Shatter Mode (2 Kerne, `×1.3`)*: 2 diagonal inner blockers + faster frost cycle (every 6 moves).
- **Frost Anchors (`frozen > 0`):** Every 8 moves (6 in Shatter), one non-highest tile freezes for 2 turns. Frozen tiles do not slide, but an incoming matching tile merges into them, shattering the ice immediately for a **+25 % Eisbrecher-Bonus**.
- **Next-Spawn Preview:** Displays the upcoming spawn (`2`, `4`, or `8` once `maxTile >= 128`) so difficulty comes from strategic planning, not blind RNG.
- **Combo Multiplier:** Consecutive merge turns scale points from `×1.0` up to `×2.0`.

---

## 3. Scoring & Persistence

- Dedicated Game ID `p2048_expert` completely isolated from `p2048`.
- Local + global leaderboard via `ArcadeScores.record('p2048_expert', ...)` and Cloudflare Worker `GAMES_META.p2048_expert` (bounds `0..5000000`).

---

## 4. Changelog

- **2026-12-05** (`feat/2048-prism-trilogy`): Initial release (`v0.1.0`) with `expert-engine.js`, Obsidian & Shatter modes, Frost-Anchor shatter mechanic, Next-Tile preview, Combo multiplier, Dark/Light theme, mobile swipe + D-Pad and dedicated `p2048_expert` leaderboard.
- **2026-12-05** (`feat/prism-live-lb-and-tower-upgrades`): Integrated shared responsive Live-Leaderboard (`../../shared/live-leaderboard.js` & `.css`, `gameId: 'p2048_expert'`, crimson accent) with desktop side panel, expandable mobile bar, FLIP overtake animation, and unit tests in `tests/live-leaderboard.test.mjs`.
