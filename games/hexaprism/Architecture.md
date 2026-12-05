# HexaPrism – Architecture & AI Handoff Documentation

> **Purpose:** Concise architecture reference for `games/hexaprism/` (`id: 'hexaprism'`).

---

## 1. Overview & Tech Stack

- **Game:** HexaPrism (`id: 'hexaprism'`)
- **Location:** `games/hexaprism/`
- **Architecture:** Pure hexagonal puzzle engine [`hex-engine.js`](hex-engine.js) (UMD: browser + Node tests) + SVG/DOM UI shell [`index.html`](index.html).
- **Rendering:** Responsive inline SVG pointy-top 19-cell honeycomb (`radius = 2`) + 2D particle burst `<canvas>`.
- **Arcade Shell Integration:** `../../shared/arcade.css`, `../../shared/arcade.js`, `../../shared/burger-menu.js`.

---

## 2. Core Gameplay Loop

- **Board:** 19 hexagonal cells in axial coordinates `(q, r)` with `max(|q|, |r|, |q+r|) <= 2`.
- **Pieces:** Single hexes or rotatable 2-hex dominoes carrying numbered prisms (`1..6`, scaling up as board progress increases).
- **Controls:**
  - Desktop & Mobile **Tap/Click-to-Place** directly on the honeycomb with live ghost preview.
  - **Pointer Drag-and-Drop** from the active dock slot with finger-offset magnetic hex snapping.
  - **Rotate** via short tap on active piece, Rotate button, or `R` / `Space`.
  - **Reserve (Hold)** slot (`H` or tap) usable once per turn.
- **Merge-3 & Cascades:** Any connected cluster of `>= 3` identical adjacent hexes collapses into the anchor cell and increments (`val -> val + 1`), immediately re-evaluating for chain reactions (`×2`, `×3`, `×4`).
- **7★ Supernova:** Merging `>= 3` tiles of tier `7★` clears the cluster plus all 6 surrounding neighbor hexes for a massive bonus (`500 + 40 * cleared`) × chain.

---

## 3. Scoring & Persistence

- Dedicated Game ID `hexaprism` with local + global leaderboard (`ArcadeScores.record('hexaprism', ...)` and Cloudflare Worker `GAMES_META.hexaprism`, bounds `0..5000000`).

---

## 4. Changelog

- **2026-12-05** (`feat/2048-prism-trilogy`): Initial release (`v0.1.0`) with `hex-engine.js`, 19-cell SVG honeycomb, Merge-3 chain cascades, 7★ Supernova, Reserve/Hold slot, Drag-and-Drop + Tap-to-Place mobile & desktop controls, Dark/Light theme and `hexaprism` leaderboard.
