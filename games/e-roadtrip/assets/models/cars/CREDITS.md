# 3D Vehicle Model Credits & Licenses (e-Roadtrip: Pixel Europe)

All 3D vehicle models (`.glb`) and derived top-down vehicle sprites (`.webp`) in `games/e-roadtrip/assets/` are sourced from **Mint Free 3D Models** (`https://mint.gg/free-3d-models/category/cars`), dedicated to the public domain under **CC0 1.0 Universal** (`https://creativecommons.org/publicdomain/zero/1.0/`).

All models are generic, unbranded vehicle designs without manufacturer emblems or trademarks. Geometry was locally normalized to real-world metric dimensions (`Y = 0` ground plane, centered `X/Z`, front along `+Z`), textures were compressed for fast mobile loading, and select models received automotive paint color adjustments to match the in-game catalog.

## Player Vehicles (`assets/models/cars/*.glb` & `assets/sprites/cars/car_*.webp`)

| Game Vehicle ID | Display Name | Source Model (CC0 1.0) | Source URL |
| :--- | :--- | :--- | :--- |
| `mg4_standard` | MG4 Electric Standard | Orange Electric Hatchback | https://mint.gg/free-3d-models/orange-electric-hatchback |
| `tesla_model_s_2015` | Tesla Model S 85 (2015) | Four-Door Fastback Sedan | https://mint.gg/free-3d-models/four-door-fastback-sedan |
| `vw_id3_pro` | VW ID. Polo (52 kWh) | Blue Electric Hatchback | https://mint.gg/free-3d-models/blue-electric-hatchback |
| `tesla_model_3_highland` | Tesla Model 3 Highland SR (LFP) | Red Sedan Car | https://mint.gg/free-3d-models/red-sedan-car |
| `tesla_model_y_lr` | Tesla Model Y Long Range AWD (Juniper) | White Electric SUV | https://mint.gg/free-3d-models/white-electric-suv |
| `xpeng_g6_lr` | XPeng G6 Long Range (800V) | Blue Electric SUV | https://mint.gg/free-3d-models/blue-electric-suv |
| `kia_ev6_gtline` | Kia EV6 800V RWD | Green Electric SUV | https://mint.gg/free-3d-models/green-electric-suv |
| `vw_id7_tourer` | VW ID.7 Tourer GTX | Electric Station Wagon | https://mint.gg/free-3d-models/electric-station-wagon |
| `porsche_taycan` | Porsche Taycan Turbo (2020) | Yellow Sports Car | https://mint.gg/free-3d-models/yellow-sports-car |

## Traffic / NPC Vehicles (`assets/sprites/cars/npc_*.webp`, rendered from CC0 1.0 GLBs)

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
