import { layoutAccessRoad } from './AutohofRamps';
import type { ChargerStation } from '../types';
import { classifyAutohof, hashString, type AutohofLook, type Rect, type ServiceBuilding } from './PlaceStyles';

const BAY_W = 46;
const BAY_H = 68;
const BAY_PITCH = 58;
const DRIVE_THROUGH_STALLS = 12;
const AISLE_H = 100;

const footprints: Record<ServiceBuilding, [number, number]> = {
  restaurant: [220, 104], mcd: [180, 108], shop: [128, 86], inn: [156, 100], glass: [252, 110],
  lounge: [216, 100], aire: [188, 90], bridge: [232, 105], pavilion: [188, 96], chalet: [174, 132],
  tankRast: [224, 98], wornAire: [156, 82], marche: [195, 105]
};

export function layoutAutohof(station: ChargerStation, look: AutohofLook, mobile: boolean) {
  // The legacy classes still determine the number of usable bays.
  const size = classifyAutohof(station);
  const capacity = size === 'rural' ? 4 : size === 'urban' && !mobile ? 8 : 6;
  const count = Math.min(station.stalls, capacity);
  const indices = Array.from({ length: count }, (_, i) => i);
  const freeCount = Math.max(Math.min(2, count), Math.round(count * (1 - station.occupancyRisk)));
  const occupied = new Set(indices
    .map(index => ({ index, order: hashString(`${station.id}:stall:${index}`) }))
    .sort((a, b) => a.order - b.order)
    .slice(0, count - freeCount)
    .map(({ index }) => index));

  const village = station.isAcOnly || station.network === 'ac_dorfladen' || station.network === 'ac_village';
  const { motorwaySide: side, seed } = look;
  const vertical = side === 'west' || side === 'east';
  const entry = look.bayEntry;
  const sideways = entry === 'east' || entry === 'west';
  const split = (look.layout === 'double' || sideways && count > 4) && count > 1;
  const firstCount = Math.ceil(count / 2);
  const rowCounts = split ? [firstCount, count - firstCount] : [count];
  const pitch = station.stalls >= DRIVE_THROUGH_STALLS ? 78 : BAY_PITCH;
  const bridge = look.building === 'bridge';
  const baseW = village || (bridge && count <= 4) ? 832 : size === 'urban' ? 1140 : 1032;
  const baseH = sideways ? 452 + (rowCounts[0] - 1) * pitch : split ? 728 : 520;
  const large = look.courtSize === 'large';
  const aw = baseW + (large ? 560 : 0);
  const ah = baseH + (large ? Math.max(300, Math.round(baseH * 0.48)) : 0);
  const worldW = aw + 750 + (large && !vertical ? 160 : 0), worldH = ah + 810 + (large && vertical ? 160 : 0);
  const left = side === 'west' ? 514 : side === 'east' ? worldW - 514 - aw : (worldW - aw) / 2;
  const top = side === 'north' ? 514 : side === 'south' ? worldH - 514 - ah : (worldH - ah) / 2;
  const apron = { x: left, y: top, w: aw, h: ah };
  const westX = left + 64, eastX = left + baseW - 64;
  const northY = top + 174, southY = top + baseH - 134 + (large ? 64 : 0);
  const gates = vertical
    ? [northY, southY].map(y => ({ x: side === 'west' ? left : left + aw, y }))
    : [westX, eastX].map(x => ({ x, y: side === 'north' ? top : top + ah }));
  const roads = layoutAccessRoad(look, worldW, worldH, gates);

  // Facilities occupy the long edges. Both short edges stay open as cross aisles.
  const mirror = bridge ? side === 'east' : !!(seed & 4);
  const slot = (u: number, v: number, w: number, h: number): Rect =>
    ({ x: left + (mirror ? baseW - u - w : u), y: top + v, w, h });
  const [w, h] = footprints[look.building];
  const building = bridge
    ? { x: roads.motorway.x + (roads.motorway.w - w) / 2, y: (northY + southY - h) / 2 + (look.roundabout ? 68 : 0), w, h }
    : slot(128, 12, w, h);
  const bridgeLanding = !bridge ? undefined : {
    x: side === 'west' ? building.x + w : left + aw,
    y: building.y + h - 49, w: side === 'west' ? left - building.x - w : building.x - left - aw, h: 44
  };
  const fuel = look.fuel ? slot(bridge ? 130 : 398, 24, 194, 92) : undefined;
  const fuelStops = fuel ? [71, fuel.w - 66].map(dx => ({ x: fuel.x + dx, y: fuel.y + 68 })) : [];
  const wc = station.hasRestroom ? slot(baseW - (village ? 342 : 414), 40, 54, 56) : undefined;
  const carPark = slot(baseW - (village ? 276 : 340), 35, village ? 126 : 210, 56);
  // The large site keeps a compact charging circuit. A garden separates its cross aisles
  // from the pedestrian wing, while the freight apron uses the space below the circuit.
  const wingX = left + baseW;
  const garden = large ? { x: wingX, y: northY + 40, w: aw - baseW - 52, h: southY - northY - 80 } : undefined;
  const chapel = look.chapel && garden ? { x: wingX + 28, y: garden.y + 8, w: 144, h: 118 } : undefined;
  const playground = !look.playground ? undefined : garden
    ? { x: wingX + 270, y: garden.y + 12, w: 186, h: 98 }
    : slot(112 + (look.picnic ? 202 : 0), ah - 103, 172, 94);
  const picnic = !look.picnic ? undefined : large
    ? { x: wingX + 42, y: top + 20, w: 274, h: 112 } : slot(112, ah - 101, 196, 94);
  const serviceY = large ? (southY + top + ah) / 2 : southY;
  const columns = large ? look.truckCapacity / 2 : look.truckCapacity;
  const truckPitch = large ? 68 : 46;
  const truckWidth = columns * truckPitch + 12;
  const truckArea = !columns ? undefined : large
    ? slot((baseW - truckWidth) / 2, serviceY - top - 149, truckWidth, 298)
    : slot(baseW - 112 - truckWidth, ah - 99, truckWidth, 96);
  const truckStalls = Array.from({ length: look.truckCapacity }, (_, i) => {
    const upper = large && i < columns;
    return { x: truckArea!.x + 6 + (i % columns + 0.5) * truckPitch,
      y: large ? serviceY + (upper ? -96 : 96) : truckArea!.y + 48, upper, parked: false };
  });
  // Reserve distinct spaces for arriving trucks and leave spare capacity after they park.
  const truckStops = (large ? [true, false] : [false]).flatMap(upper => {
    const ranked = truckStalls.filter(stall => stall.upper === upper).map((stall, i) =>
      ({ stall, order: hashString(`${i}/${upper}/lorry/${station.id}`) })).sort((a, b) => a.order - b.order);
    const busy = Math.ceil(ranked.length * 0.48);
    for (const { stall } of ranked.slice(0, busy)) stall.parked = true;
    return ranked.slice(busy, busy + 1).map(({ stall }) => stall);
  });
  const freightBuilding = look.truckWash || look.casino
    ? { x: wingX + 116, y: serviceY + 48, w: look.truckWash ? 194 : 242, h: look.truckWash ? 104 : 84 } : undefined;
  const upperGreen = large ? { x: wingX, y: top + 8, w: 508, h: picnic ? 126 : 44 } : undefined;
  const extraCarPark = large && !picnic ? { x: wingX + 40, y: top + 64, w: 420, h: 60 } : undefined;
  const freightGreen = large ? { x: wingX + (freightBuilding ? 24 : 138), y: southY + 42,
    w: freightBuilding ? 360 : 352, h: freightBuilding ? serviceY - southY - 94 : top + ah - southY - 66 } : undefined;
  const lawns = [garden, upperGreen, freightGreen, ...(!large ? [picnic, playground] : [])]
    .filter((r): r is Rect => !!r);
  const pylon = { x: left + (mirror ? aw - 252 : 124), y: side === 'north' ? top + ah + 12 : top - 91, w: 22, h: 41 };
  const freeIndices = indices.filter(i => !occupied.has(i));
  const through = new Set(station.stalls < DRIVE_THROUGH_STALLS ? [] :
    [...freeIndices.filter((_, i) => i % 2 === 0), ...indices.filter(i => occupied.has(i) && i % 2 === 0)]);
  let index = 0;
  const rows = rowCounts.map((rowCount, rowIndex) => {
    // A second bank faces the other way. Both sides stay paved for through bays.
    const direction = rowIndex ? ({ east: 'west', west: 'east', north: 'south', south: 'north' } as const)[entry] : entry;
    const dx = direction === 'east' ? 1 : direction === 'west' ? -1 : 0;
    const dy = direction === 'south' ? 1 : direction === 'north' ? -1 : 0;
    const span = (rowCount - 1) * pitch;
    const room = baseW - 316 - span;
    const shift = look.layout === 'east' ? 0.88 : 0.22 + ((seed >>> 16) % 5) / 10;
    const cx = sideways ? left + baseW * (split ? (rowIndex ? 0.67 : 0.33) : 0.5) : left + 158 + room * shift;
    const cy = sideways ? (northY + southY - span) / 2 : top + 274 + rowIndex * 208;
    const aisle = sideways
      ? { x: cx + dx * 91 - AISLE_H / 2, y: northY, w: AISLE_H, h: southY - northY }
      : { x: westX, y: cy + dy * 91 - AISLE_H / 2, w: eastX - westX, h: AISLE_H };
    const bays = Array.from({ length: rowCount }, (_, column) => {
      const step = look.layout === 'staggered' ? column * 3 : 0;
      const x = cx + (sideways ? -dx * step : column * pitch);
      const y = cy + (sideways ? column * pitch : -dy * step);
      const w = sideways ? BAY_H : BAY_W, h = sideways ? BAY_W : BAY_H;
      const bounds = { x: x - w / 2, y: y - h / 2, w, h };
      const driveThrough = through.has(index);
      const pillar = driveThrough ? { x: x - dy * 33, y: y + dx * 33 }
        : { x: x - dx * 32, y: y - dy * 32 };
      return { bounds, pillar, parkedCar: occupied.has(index), driveThrough, index: index++ };
    });
    return { direction, dx, dy, aisle, bays };
  });
  return { worldW, worldH, apron, roads, westX, eastX, northY, southY, pylon, building, bridgeLanding, fuel,
    wc, garden, picnic, playground, chapel, truckArea, truckPitch, truckStalls, truckStops, serviceY,
    freightBuilding, upperGreen, freightGreen, lawns, fuelStops, carPark, extraCarPark, rows };
}

export type AutohofLayout = ReturnType<typeof layoutAutohof>;

export function boundsOf(rects: Rect[]): Rect {
  const x = Math.min(...rects.map(rect => rect.x));
  const y = Math.min(...rects.map(rect => rect.y));
  return {
    x, y,
    w: Math.max(...rects.map(rect => rect.x + rect.w)) - x,
    h: Math.max(...rects.map(rect => rect.y + rect.h)) - y
  };
}
