import * as Phaser from 'phaser';
import type { ChargerStation } from '../types';
import type { ChargingBay } from '../sim/ChargingBay';
import {
  CAR_FOOTPRINT, CAR_SIZE, CHARGER_FOOTPRINT, CHARGER_SIZE,
  TRUCK_FOOTPRINT, TRUCK_SIZE, WHEEL_STOP_SIZE, spriteFootprint
} from './CityCollision';
import { applyVehicleScale } from './VehicleSprites';
import { leisureWalks, planDriverVisits } from './AutohofPeople';
import { autohofTraffic } from './AutohofRoads';
import { courtAsphalt, paintAmenities } from './AutohofAmenities';
import { paintFuel, paintLandmark } from './AutohofLandmarks';
import { autohofLook, type Rect } from './PlaceStyles';
import { boundsOf, layoutAutohof } from './AutohofLayout';
import { paintCanopy, paintPylon, paintRect, paintWC, pixelLabel } from './AutohofBuildings';
import { autohofGroundColor, paintAutohofLandscape, paintWornSurface } from './AutohofScenery';
import { CHARGER_COLORS } from './ChargerBadges';
import type { NeonMark, PlacePaint } from './PlacePainter';

export interface PaintedChargingBay extends ChargingBay {
  parkedCar: boolean;
  occupied: boolean;
  marker: Phaser.GameObjects.Rectangle;
}

export function setBayOccupied(bay: PaintedChargingBay, occupied: boolean): void {
  bay.occupied = occupied;
  const color = occupied ? 0xf87171 : 0x22c55e;
  bay.marker.setFillStyle(color, occupied ? 0.14 : 0.24).setStrokeStyle(2, color, 0.95);
}

const carTextures = ['npc_sedan_blue', 'npc_compact_green', 'npc_van_white', 'npc_fast_red', 'npc_fast_black'];

export function paintAutohof(scene: Phaser.Scene, station: ChargerStation, mobile: boolean): PlacePaint {
  const look = autohofLook(station);
  const layout = layoutAutohof(station, look, mobile);
  const { worldW, worldH, roads, apron, building, pylon, wc, truckArea, carPark, rows } = layout;
  const ground = scene.add.graphics().setDepth(0);
  const props = scene.add.graphics().setDepth(4);
  const buildings = paintAutohofLandscape(ground, layout, look, mobile);
  const { motorway, circle } = roads;
  const asphalt: Rect[] = [...courtAsphalt(apron, layout.lawns), motorway, ...roads.paving];
  const parkedVehicles: Rect[] = [];
  const chargingBays: PaintedChargingBay[] = [];
  const spinners: PlacePaint['spinners'] = [];
  const lamps = [
    { x: apron.x + 107, y: apron.y + 28 },
    { x: pylon.x + 5, y: pylon.y + 48 },
    { x: building.x + 15, y: building.y + 9 }
  ];
  const { accent } = CHARGER_COLORS[station.network];
  const neons: NeonMark[] = [{
    x: pylon.x + 80, y: pylon.y + 5, roadX: pylon.x - 20, roadY: pylon.y + 50, color: accent, phase: 0.4
  }];

  const paving = look.building === 'wornAire' ? 0x797668 : look.country === 'FR' ? 0x666b62 :
    look.country === 'IT' ? 0x706b63 : look.snow ? 0x626c71 : 0x596268;
  // The static portrait overview can see past the ends of the playable world.
  const horizon = 1280;
  paintRect(ground, motorway.x - (roads.vertical ? 0 : horizon), motorway.y - (roads.vertical ? horizon : 0),
    motorway.w + (roads.vertical ? 0 : 2 * horizon), motorway.h + (roads.vertical ? 2 * horizon : 0), 0x39434b);
  for (const r of roads.paving) paintRect(ground, r.x, r.y, r.w, r.h, 0x39434b);
  paintRect(ground, apron.x, apron.y, apron.w, apron.h, paving);
  const stripe = (s: number, d: number, length: number, width: number, color: number) => {
    const a = roads.at(s, d), b = roads.at(s + length, d + width);
    paintRect(ground, Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(a.x - b.x), Math.abs(a.y - b.y), color);
  };
  for (let t = -horizon; t < roads.length + horizon; t += 40) {
    stripe(t, -61, 40, 2, 0xd0d3c9);
    const aux = (t >= 34 && t <= roads.off.nose) || (t >= roads.on.nose - 40 && t <= roads.length - 34);
    stripe(t, 60, aux ? 12 : 40, 2, 0xd0d3c9);
    stripe(t, -4, 40, 2, 0xbfc2b4);
    stripe(t, 2, 40, 2, 0xbfc2b4);
    for (const d of [-34, 34]) stripe(t, d, 17, 2, 0xb9bfbb);
  }
  const arrow = (x: number, y: number, dx: number, dy: number, size: number) => {
    ground.fillStyle(0xe0dfcb, 0.92).fillTriangle(x + size * dx, y + size * dy,
      x - size * dy, y + size * dx, x + size * dy, y - size * dx);
    ground.lineStyle(3, 0xe0dfcb, 0.92).lineBetween(x, y, x - size * dx, y - size * dy);
  };
  for (const { left, right } of roads.strips) {
    for (const edge of [left, right]) edge.slice(1).forEach((b, i) => {
      const a = edge[i];
      const halfRoad = (roads.vertical ? motorway.w : motorway.h) / 2;
      const distance = Math.abs((roads.vertical ? b.x - motorway.x : b.y - motorway.y) - halfRoad);
      if (distance > halfRoad) ground.lineStyle(2, 0xd1d0bf, 0.94).lineBetween(a.x, a.y, b.x, b.y);
    });
  }
  for (const { path, gore, hatches } of [roads.off, roads.on]) {
    buildings.push(...gore);
    for (const r of gore) paintRect(ground, r.x, r.y, r.w, r.h, autohofGroundColor(look));
    for (const [a, b] of hatches) ground.lineStyle(3, 0xd9dbc9, 0.94).lineBetween(a.x, a.y, b.x, b.y);
    const a = path[Math.floor(path.length / 2)], b = path[Math.floor(path.length / 2) + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    arrow((a.x + b.x) / 2, (a.y + b.y) / 2, (b.x - a.x) / len, (b.y - a.y) / len, 7);
  }
  if (circle) {
    for (const r of roads.island) {
      paintRect(ground, r.x, r.y, r.w, r.h, 0xb7b29a);
      if (r.w > 10) paintRect(ground, r.x + 4, r.y, r.w - 8, r.h, 0x768d58);
    }
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4;
      paintRect(ground, circle.x + Math.cos(a) * 16, circle.y + Math.sin(a) * 14, 5, 4, 0xa5ad67);
    }
    for (const i of [2, 10, 18, 26]) {
      const p = roads.ring[i], next = roads.ring[i + 1];
      const a = Math.atan2(next.y - p.y, next.x - p.x);
      const dx = Math.cos(a), dy = Math.sin(a);
      ground.fillStyle(0xe0dfcb, 0.9).fillTriangle(p.x + 7 * dx, p.y + 7 * dy,
        p.x - 5 * dx - 4 * dy, p.y - 5 * dy + 4 * dx, p.x - 5 * dx + 4 * dy, p.y - 5 * dy - 4 * dx);
    }
    buildings.push(...roads.island);
  }
  for (const { aisle, dx } of rows) {
    const length = dx ? aisle.h : aisle.w;
    for (let u = 30; u + 20 < length; u += 62) {
      paintRect(ground, aisle.x + (dx ? aisle.w / 2 : u), aisle.y + (dx ? u : aisle.h / 2),
        dx ? 2 : 20, dx ? 20 : 2, 0xc3c9c6, look.building === 'wornAire' ? 0.24 : 0.5);
    }
  }
  if (look.building === 'wornAire') paintWornSurface(ground, apron, look.seed);
  // Pavers meet the entrance at its foot. The cross aisles keep one asphalt surface.
  const terrace = layout.bridgeLanding ?? { x: building.x - 9, y: building.y + building.h - 3, w: building.w + 18, h: 19 };
  // At Affi the footway crosses a ramp above traffic. Pedestrians walk on the
  // ground-level landing at the apron end, clear of the carriageway below.
  const overpass = layout.bridgeLanding && circle;
  const landingW = 56;
  const courtOnLeft = look.motorwaySide === 'east';
  const footpath = overpass ? { ...terrace, x: terrace.x + (courtOnLeft ? 0 : terrace.w - landingW), w: landingW } : terrace;
  paintRect(ground, footpath.x, footpath.y, footpath.w, footpath.h, look.snow ? 0xbec9c8 : 0xb6ac97);
  for (let dx = 4; dx < footpath.w - 3; dx += 12) {
    paintRect(ground, footpath.x + dx, footpath.y + 2, 1, footpath.h - 4, 0x96968a);
  }
  if (overpass) {
    const walkway = scene.add.graphics().setDepth(11.3);
    const x = courtOnLeft ? terrace.x + landingW : terrace.x;
    const w = terrace.w - landingW;
    paintRect(walkway, x, terrace.y, w, terrace.h, 0xb6ac97);
    for (const y of [terrace.y, terrace.y + terrace.h - 4]) {
      paintRect(walkway, x, y, w, 4, 0x435659);
      paintRect(walkway, x, y, w, 1, 0xd5d9cc);
    }
  }
  if (layout.fuel) buildings.push(...paintFuel(scene, props, layout.fuel, look.building === 'wornAire'));
  buildings.push(...paintLandmark(scene, props, building, look, station), pylon);
  paintPylon(scene, props, pylon, station);
  if (wc) {
    paintWC(scene, props, wc);
    buildings.push(wc);
  }
  buildings.push(...paintAmenities(scene, props, layout, look));

  if (station.id === 'chg_aachener_land_ionity') {
    for (let i = 0; i < (mobile ? 2 : 3); i++) {
      const x = 40 + i * 39;
      const y = 580 + i * 96;
      if (asphalt.some(r => x + 30 > r.x && x - 30 < r.x + r.w && y + 74 > r.y && y - 30 < r.y + r.h)) continue;
      paintRect(ground, x, y, 6, 74, 0xdce4e2);
      spinners.push(scene.add.image(x + 3, y, 'turbine_blades').setDepth(4));
      buildings.push({ x, y: y + 63, w: 6, h: 11 });
    }
  }

  const stallCanopy = look.canopy === 'truck' ? 'flat' : look.canopy;
  for (const { bays, dx, dy } of rows) {
    if (stallCanopy !== 'none') {
      // A roof may join adjacent head-in stands, leaving both ends of each through lane open.
      const maxSpan = dx ? 1 : look.layout === 'staggered' ? 2 : bays.length;
      for (let start = 0; start < bays.length;) {
        const first = bays[start++];
        if (first.driveThrough) continue;
        const group = [first.bounds];
        while (start < bays.length && !bays[start].driveThrough && group.length < maxSpan) {
          group.push(bays[start++].bounds);
        }
        const b = boundsOf(group);
        const height = stallCanopy === 'flat' ? 36 : 41;
        const roof = dx ? { x: first.pillar.x - dx * 13 - 13, y: first.pillar.y - height, w: 26, h: height }
          : { x: b.x - 4, y: (dy > 0 ? b.y : b.y + b.h) - height - 4, w: b.w + 8, h: height };
        buildings.push(...paintCanopy(props, roof, stallCanopy, station));
        neons.push({ x: roof.x + roof.w / 2, y: roof.y + roof.h - 5,
          roadX: roof.x + roof.w / 2, roadY: roof.y + roof.h + 28, color: accent, phase: 1.2 });
      }
    }
    for (const { bounds: b, pillar, driveThrough, parkedCar, index } of bays) {
      const marker = scene.add.rectangle(b.x + b.w / 2, b.y + b.h / 2, b.w, b.h).setDepth(3);
      const bay = { bounds: b, pillar, driveThrough, parkedCar, occupied: parkedCar, marker };
      chargingBays.push(bay);
      setBayOccupied(bay, parkedCar);
      const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      if (driveThrough) {
        for (const sign of [-1, 1]) arrow(cx + dx * 45 * sign, cy + dy * 45 * sign, -dx * sign, -dy * sign, 6);
        paintRect(ground, pillar.x - (dx ? 17 : 9), pillar.y - (dx ? 9 : 17), dx ? 34 : 18, dx ? 18 : 34, 0x96a29a);
      } else {
        arrow(cx + dx * 45, cy + dy * 45, -dx, -dy, 6);
        const x = pillar.x + 4 * dx, y = pillar.y + 4 * dy;
        const w = dx ? WHEEL_STOP_SIZE.h : WHEEL_STOP_SIZE.w, h = dx ? WHEEL_STOP_SIZE.w : WHEEL_STOP_SIZE.h;
        scene.add.image(x, y, 'wheel_stop').setRotation(dx ? Math.PI / 2 : 0).setDepth(4);
        buildings.push({ x: x - w / 2, y: y - h / 2, w, h });
      }
      scene.add.image(pillar.x, pillar.y, `charger_${station.network}`).setScale(1.12).setDepth(5);
      scene.add.image(pillar.x, pillar.y - 10, `stall_badge_${station.network}`).setDepth(5.1);
      buildings.push(spriteFootprint(pillar.x, pillar.y, CHARGER_SIZE, CHARGER_FOOTPRINT, 1.12));
      if (parkedCar) {
        const x = cx + 5 * dx, y = cy + 5 * dy;
        applyVehicleScale(
          scene.add.image(x, y, carTextures[index % carTextures.length]).setRotation(Math.atan2(dx, -dy)).setDepth(5),
          0.78
        );
        const w = (dx ? CAR_FOOTPRINT.h : CAR_FOOTPRINT.w) * 0.78;
        const h = (dx ? CAR_FOOTPRINT.w : CAR_FOOTPRINT.h) * 0.78;
        parkedVehicles.push({ x: x - w / 2, y: y - h / 2, w, h });
      }
    }
  }

  for (const lot of [carPark, layout.extraCarPark]) {
    if (!lot) continue;
    paintRect(ground, lot.x, lot.y, lot.w, lot.h, 0x515b60);
    for (let i = 0; i < Math.floor(lot.w / 42); i++) {
      const x = lot.x + i * 42;
      const y = lot.y + 27;
      paintRect(ground, x, lot.y + 3, 2, 50, 0xbdc7bf);
      if (((look.seed >>> i) % 4) === 0) continue;
      applyVehicleScale(scene.add.image(x + 21, y, carTextures[(i + look.seed) % carTextures.length]).setDepth(5), 0.82);
      parkedVehicles.push(spriteFootprint(x + 21, y, CAR_SIZE, CAR_FOOTPRINT, 0.82));
    }
  }
  if (truckArea) {
    const { x, y, w, h } = truckArea;
    const large = look.courtSize === 'large';
    paintRect(ground, x, y, w, h, 0x4e575d);
    if (large) {
      for (let u = 20; u < w - 16; u += 60) paintRect(ground, x + u, layout.serviceY, 22, 2, 0xb8b9a9);
      for (const sign of [-1, 1]) arrow(x + w / 2 + sign * 54, layout.serviceY + sign * 16, sign, 0, 7);
    }
    for (const [i, { x: tx, y: ty, upper, parked }] of layout.truckStalls.entries()) {
      const half = layout.truckPitch / 2 - 2;
      for (const side of [-1, 1]) paintRect(ground, tx + side * half, ty - 44, 2, 88, 0xd5bf8c);
      paintRect(ground, tx - half, ty + (upper ? -45 : 43), 2 * half, 2, 0xd5bf8c);
      if (!parked) {
        pixelLabel(scene, tx, ty + (upper ? -24 : 24), 'LKW', 10, 2);
        continue;
      }
      applyVehicleScale(
        scene.add.image(tx, ty, 'npc_truck').setRotation(upper ? Math.PI : 0).setDepth(5)
          .setTint([0xe6dfc8, 0xf1c3a7, 0xd1e8e9, 0xb3c7dc][(look.seed + i) % 4]),
        0.92
      );
      parkedVehicles.push(spriteFootprint(tx, ty, TRUCK_SIZE, TRUCK_FOOTPRINT, 0.92));
    }
    if (look.canopy === 'truck' && large) {
      buildings.push(...paintCanopy(props, { x: x + 5, y: y - 18, w: w - 10, h: 18 }, 'truck', station));
    }
  }

  // Match the base of the shared 16 × 16 lamp sprite.
  buildings.push(...lamps.map(({ x, y }) => ({ x: x - 1, y: y + 3, w: 2, h: 4 })));

  const traffic = autohofTraffic(layout, look);
  const solids = [...buildings, ...parkedVehicles];
  planDriverVisits(layout, look, traffic.traffic, solids);
  const walkY = footpath.y + footpath.h / 2;
  const bayBounds = boundsOf(chargingBays.map(bay => bay.bounds));
  return {
    worldW, worldH, autohof: true, cityId: station.id, backgroundColor: autohofGroundColor(look),
    grass: [{ x: 0, y: 0, w: worldW, h: worldH }],
    asphalt, buildings, trees: [], lamps, neons, zebras: [],
    targetZone: new Phaser.Geom.Rectangle(bayBounds.x, bayBounds.y, bayBounds.w, bayBounds.h),
    passThrough: false, chargingBays, parkedVehicles,
    spawn: roads.spawn, previewPoint: roads.previewPoint, spinners, ...traffic,
    leisureWalks: leisureWalks(layout, look, solids),
    litePeds: [{
      tex: 'ped_adult_0', speed: 26,
      wps: [{ x: footpath.x + 6, y: walkY }, { x: footpath.x + footpath.w - 6, y: walkY }]
    }],
    previewBounds: boundsOf([apron, motorway, ...roads.paving, { x: pylon.x, y: pylon.y - 12, w: 192, h: 112 }, { ...bayBounds, y: bayBounds.y - 40, h: bayBounds.h + 82 },
      { ...building, y: building.y - 38, h: building.h + 76 },
      ...(layout.fuel ? [layout.fuel] : []),
      ...(circle ? [{ x: circle.x - 90, y: circle.y - 90, w: 180, h: 180 }] : [])])
  };
}
