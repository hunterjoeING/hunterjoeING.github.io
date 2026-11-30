import { cityTravelLaneSpans } from '../sim/MappedCity';
import type { Point } from './CityCollision';
import { trafficRoute } from './CityLanes';
import type { AutohofLayout } from './AutohofLayout';
import { MOTORWAY_TRUCK_OFFSET } from './AutohofRamps';
import type { AutohofLook } from './PlaceStyles';

type Row = AutohofLayout['rows'][number];

// Each lane wraps beyond the world edges at its own cruising speed. Equal spacing
// within a lane survives subsequent laps, including when the camera follows a ramp.
function motorwayTraffic({ at, length }: AutohofLayout['roads'], seed: number) {
  const cars = ['npc_fast_red', 'npc_sedan_blue', 'npc_fast_black', 'npc_compact_green', 'npc_van_white'];
  const span = length + 160;
  return [-1, 1].flatMap(direction => [false, true].flatMap(trucks => {
    const count = Math.ceil(span / (trucks ? 850 : 340));
    const distance = direction * (trucks ? MOTORWAY_TRUCK_OFFSET : 15);
    const point = (s: number) => at(direction === 1 ? s : length - s, distance);
    const phase = ((seed >>> (direction === 1 ? 8 : 12)) % 60 + (trucks ? 25 : 0)) / 100;
    return Array.from({ length: count }, (_, i) => trafficRoute(trucks ? 'npc_truck' : cars[(seed + i) % cars.length],
      trucks ? 146 : 208, [point(-80), { ...point(-80 + span * (i + phase + 0.05) / count), spawn: true }, point(length + 80)]));
  }));
}

function serviceTraffic(layout: AutohofLayout, seed: number) {
  const { roads, westX, eastX, northY, serviceY } = layout;
  const stops = [
    ...layout.fuelStops.map((p, i) => ({ p, aisleY: northY, truck: false, atStand: i === seed % 2,
      texture: i ? 'npc_van_white' : 'npc_compact_green', hold: 12 + (seed >>> (2 + i)) % 9 })),
    ...layout.truckStops.map((p, i) => ({ p, aisleY: serviceY, truck: true, atStand: i === 1,
      texture: 'npc_truck', hold: 30 + (seed >>> (4 + i)) % 25 }))
  ];
  return stops.map(({ p, aisleY, truck, atStand, texture, hold }, i) => {
    // Each gate connects to a clear perimeter aisle, even when the entire
    // freight apron lies between the motorway and the charging circuit.
    const access = (gate: Point) => {
      const x = Math.abs(gate.x - westX) < Math.abs(gate.x - eastX) ? westX : eastX;
      return [gate, { x, y: gate.y }, { x, y: aisleY }, { x: p.x, y: aisleY }]
        .filter((v, j, a) => !j || v.x !== a[j - 1].x || v.y !== a[j - 1].y);
    };
    const entry = access(roads.off.gate), exit = access(roads.on.gate).reverse();
    const staging = -240 - i * 200 - seed % 83;
    return trafficRoute(texture, truck ? 58 : 70, [
      { ...roads.at(staging, MOTORWAY_TRUCK_OFFSET), spawn: !atStand }, ...roads.inbound, ...entry.slice(1),
      { ...p, park: true, reverse: true, spawn: atStand }, ...exit.slice(0, -1), ...roads.outbound,
      roads.at(roads.length + 100, MOTORWAY_TRUCK_OFFSET)
    ], { holdSec: hold });
  });
}

// Enter from the perimeter cross aisle nearest the gate. Both ends of a through bay
// connect to circulation, so a visitor can leave forwards after stopping at the post.
export function bayAccess(layout: AutohofLayout, row: Row, bay: Row['bays'][number], gate: Point, farEnd = false) {
  const { westX, eastX, northY, southY } = layout;
  const { bounds } = bay;
  const center = { x: bounds.x + bounds.w / 2, y: bounds.y + bounds.h / 2 };
  const sideX = Math.abs(gate.x - westX) < Math.abs(gate.x - eastX) ? westX : eastX;
  const sideY = Math.abs(gate.y - northY) < Math.abs(gate.y - southY) ? northY : southY;
  const { aisle } = row;
  const aisleX = aisle.x + aisle.w / 2 - (farEnd ? row.dx * 182 : 0);
  const aisleY = aisle.y + aisle.h / 2 - (farEnd ? row.dy * 182 : 0);
  const path = [gate, { x: sideX, y: gate.y }];
  if (row.dx) {
    path.push({ x: sideX, y: sideY }, { x: aisleX, y: sideY }, { x: aisleX, y: center.y });
  } else {
    path.push({ x: sideX, y: aisleY }, { x: center.x, y: aisleY });
  }
  return [...path, center].filter((p, i, points) => !i || p.x !== points[i - 1].x || p.y !== points[i - 1].y);
}

export function autohofTraffic(layout: AutohofLayout, look: AutohofLook) {
  const { roads, rows, westX, eastX, northY, southY } = layout;
  const { at, length, off, on } = roads;
  const courtLanes = [
    ...[westX, eastX].map(x => [{ x, y: layout.apron.y }, { x, y: layout.apron.y + layout.apron.h }]),
    ...[northY, southY].map(y => [{ x: layout.apron.x, y }, { x: layout.apron.x + layout.apron.w, y }]),
    ...rows.map(({ aisle, dx }) => dx
      ? [{ x: aisle.x + aisle.w / 2, y: northY }, { x: aisle.x + aisle.w / 2, y: southY }]
      : [{ x: westX, y: aisle.y + aisle.h / 2 }, { x: eastX, y: aisle.y + aisle.h / 2 }])
  ];
  const travelLanes = [...roads.lanes, ...cityTravelLaneSpans(courtLanes.map(points => ({ points, laneOffset: 24 })),
    look.country === 'UK')];
  const bays = rows.flatMap(row => row.bays);
  const bay = bays.find(b => !b.parkedCar && !b.driveThrough) ?? bays.find(b => !b.parkedCar)!;
  const row = rows.find(r => r.bays.includes(bay))!;
  const arrival = bayAccess(layout, row, bay, off.gate);
  const departure = bayAccess(layout, row, bay, on.gate, bay.driveThrough).reverse();
  const park = { ...arrival[arrival.length - 1], park: true, reverse: !bay.driveThrough };
  const visitor = trafficRoute('npc_sedan_blue', 64, [
    at(-100, MOTORWAY_TRUCK_OFFSET), { ...at(18, MOTORWAY_TRUCK_OFFSET), spawn: true }, ...roads.inbound,
    ...arrival.slice(1, -1), park, ...departure.slice(1, -1), ...roads.outbound, at(length + 90, MOTORWAY_TRUCK_OFFSET)
  ], { holdSec: 8 });
  const trafficJunctions = [off.gate, on.gate, park].map(p => ({ x: p.x - 36, y: p.y - 36, w: 72, h: 72 }));
  return { travelLanes, trafficJunctions, traffic: [visitor, ...motorwayTraffic(roads, look.seed), ...serviceTraffic(layout, look.seed)] };
}
