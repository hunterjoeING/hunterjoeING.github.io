# 3D Vehicle Model Credits & Licenses (e-Roadtrip: Pixel Europe)

This file documents the exact sources, authors, and open licenses of all local 3D vehicle models (`assets/models/cars/*.glb`) and derived 4× HiDPI top-down vehicle sprites (`assets/sprites/cars/*.webp`) shipped in `games/e-roadtrip/`.

All `.glb` models are stored **100% locally** in this repository (no external CDNs or hotlinking). Each player vehicle `.glb` was normalized locally to real-world metric dimensions (`Y = 0` ground plane, centered `X/Z`, front facing `+Z`), stripped of unused interior geometry, and tuned for clearcoat PBR automotive materials in `src/phaser/Showroom3D.ts`.

## Verified Authentic Player Vehicles (`assets/models/cars/*.glb` & `assets/sprites/cars/car_*.webp`)

| Game Vehicle ID | In-Game Vehicle | 3D Source Model | Author | License | Source URL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `mg4_standard` | MG4 Electric Standard | 2025 MG4 Electric (Fizzy Orange) | MattDoesBlender | CC BY-NC-SA 4.0 | https://github.com/jamakr4/MG4-360-Camera-App (v0.9.6 release asset) |
| `tesla_model_s_2015` | Tesla Model S 85 (2015) | 2015 Tesla Model S (pre-facelift nosecone) | David_Holiday | CC-BY 4.0 | https://huggingface.co/datasets/allenai/objaverse (`565ff2a0b1b64637bfafb7f6ef1a4085`) |
| `vw_id3_pro` | VW ID. Polo (52 kWh) | 2021 Volkswagen Polo Plus (5-door hatchback, ID. Polo Blue paint & gloss black roof) | Ddiaz Design | CC BY-NC-SA 4.0 | https://github.com/thiagoaqno/viladotabba (`vw_polo.glb`) |
| `tesla_model_3_highland` | Tesla Model 3 Highland SR (LFP) | 2024/2025 Tesla Model 3 Highland (Ultra Red) | RBLXSupercars / brandonleong28 | CC-BY 4.0 | https://github.com/erictfree/Carbon-Footprint-AI-Visualizer (`tesla_model_3.glb`) |
| `tesla_model_y_lr` | Tesla Model Y Long Range AWD (Juniper) | 2025 Tesla Model Y Juniper (Pearl White, front & rear lightbars) | BloxBloger | CC BY-NC 4.0 | https://github.com/aditano/tesla-studio (`model_y.glb`) |
| `porsche_taycan` | Porsche Taycan Turbo (2020) | 2020 Porsche Taycan Turbo (4-door, Racing Yellow, normal-repaired) | martin002 | CC-BY 4.0 | https://huggingface.co/datasets/allenai/objaverse (`8118595df0e34479b65c3a8d8df0871c`) |

## Vehicles Awaiting Manual `.glb` Drop-In (Clean Model-Specific Fallback, Zero 404s)

Per the strict vehicle-identity rule, generic or mismatched third-party cars are never substituted under another real model's name. The three vehicles below currently use their model-specific software showroom (`src/phaser/ShowroomCar.ts` / `ShowroomTrim.ts`) and procedural top-down sprites until an authentic `.glb` is downloaded manually (requires a free Sketchfab login) and placed in `games/e-roadtrip/assets/models/cars/<vehicleId>.glb` (plus adding the ID to `VERIFIED_GLB_MODELS` in `src/phaser/Showroom3D.ts`):

- **`kia_ev6_gtline` (Kia EV6 800V RWD):**
  - Recommended CC-BY 4.0 download: https://sketchfab.com/3d-models/kia-ev6-49eff30492bb4f8e875f378b41589c26 (by `@MattDoesBlender`)
  - Alternative CC-BY 4.0 download: https://sketchfab.com/3d-models/2022-kia-ev6-44d11e83ef40492bb4bc3d9fbc41e5e0 (by `@tonielpro520`)
- **`vw_id7_tourer` (VW ID.7 Tourer GTX):**
  - Closest free CC-BY 4.0 download (VW ID.7 Fastback/Limousine; no free Tourer estate model is currently published under an open license): https://sketchfab.com/3d-models/volkswagen-id7-2024-a1356d1767e94341845367e78260537a (by `@niev`)
- **`xpeng_g6_lr` (XPeng G6 Long Range 800V):**
  - Currently no free CC0/CC-BY PBR `.glb` or `.gltf` exists on Sketchfab, Objaverse, or GitHub (only commercial paid models or untextured 3D-print STL meshes such as https://makerworld.com/en/models/2756208-xpeng-g6-model-car).

## Traffic / NPC Vehicles (`assets/sprites/cars/npc_*.webp`)

All seven generic NPC traffic sprites are rendered from unbranded **Mint Free 3D Models** (`https://mint.gg/free-3d-models/category/cars`), dedicated to the public domain under **CC0 1.0 Universal** (`https://creativecommons.org/publicdomain/zero/1.0/`):

| Sprite Key | Role | Source Model (CC0 1.0) | Source URL |
| :--- | :--- | :--- | :--- |
| `npc_sedan_blue` | Highway & City Sedan | Blue Sedan Car | https://mint.gg/free-3d-models/blue-sedan-car |
| `npc_compact_green` | Compact Traffic Car | Green Electric Hatchback | https://mint.gg/free-3d-models/green-electric-hatchback |
| `npc_van_white` | Delivery Van | White Delivery Van | https://mint.gg/free-3d-models/white-delivery-van |
| `npc_police` | European Police Patrol | European Police Car | https://mint.gg/free-3d-models/european-police-car |
| `npc_fast_red` | Fast Lane Coupe (Red) | Red Sports Car | https://mint.gg/free-3d-models/red-sports-car |
| `npc_fast_black` | Fast Lane Coupe (Black) | Black Sports Car | https://mint.gg/free-3d-models/black-sports-car |
| `npc_truck` | Semi Truck & Trailer | Container Truck | https://mint.gg/free-3d-models/container-truck |

## 3D Runtime Libraries (`vendor/`)

- **Three.js `GLTFLoader.js`, `BufferGeometryUtils.js`, `RoomEnvironment.js`** (v0.170.0) — MIT License (`../../../shared/vendor/three-0.170.0/LICENSE`).
