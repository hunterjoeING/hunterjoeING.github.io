import type Phaser from 'phaser';
import { capsuleOverlapsRect, type Point } from './CityCollision';
import type { AutohofLayout } from './AutohofLayout';
import type { CityLightingProfile, TrafficCarAgent } from './CityTraffic';
import type { TrafficRoute } from './CityLanes';
import type { AutohofLook, Rect } from './PlaceStyles';

interface Walk {
  points: Point[];
  length: number;
  speed: number;
}

export interface LeisureWalk extends Walk {
  tex: string;
  phase: number;
}

export interface DriverWalk extends Walk {
  tex: string;
}

const DOOR_SEC = 1.15;
const distance = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y);

function walk(points: Point[], speed: number): Walk {
  const length = points.slice(1).reduce((sum, p, i) => sum + distance(p, points[i]), 0);
  return { points, speed, length };
}

function showWalker(sprite: Phaser.GameObjects.Image, path: Walk, along: number, returning: boolean): void {
  const { points } = path;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    const length = distance(a, b);
    if (along <= length || i === points.length - 1) {
      const t = length ? Math.max(0, Math.min(1, along / length)) : 0;
      sprite.setPosition(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)
        .setRotation(Math.atan2(b.x - a.x, a.y - b.y) + (returning ? Math.PI : 0)).setVisible(true);
      return;
    }
    along -= length;
  }
}

export function leisureWalks(layout: AutohofLayout, look: AutohofLook, solids: Rect[]): LeisureWalk[] {
  const result: LeisureWalk[] = [];
  const { playground, garden, picnic } = layout;
  const { seed } = look;
  if (playground) {
    const p = (dx: number, dy: number) => ({ x: playground.x + dx, y: playground.y + dy });
    // Climb the ladder, cross the platform, slide down and run back to the foot.
    const slide = walk([p(24, 66), p(24, 42), p(47, 42), p(75, 68), p(57, 73), p(24, 66)], 24);
    result.push({ ...slide, tex: 'ped_child', phase: seed % 91 });
    if (look.courtSize === 'large' || seed % 2 === 0) {
      const seat = walk([p(135, 48), p(135, 62), p(135, 48)], 12);
      result.push({ ...seat, tex: 'ped_child', phase: seed % 23 });
    }
  }

  const lawn = garden ?? picnic;
  const frequency = look.courtSize === 'large' ? 2 : look.courtSize === 'standard' ? 3 : 5;
  if (lawn && (seed >>> 12) % frequency === 0) {
    const y = lawn.y + (garden ? lawn.h * 0.78 + 6 : lawn.h / 2);
    // The planted wing has a path. On small picnic lawns use the gap between table rows.
    const width = garden ? 142 : 110;
    for (let x = lawn.x + 18; x + width + 20 < lawn.x + lawn.w; x += 28) {
      const a = { x, y }, b = { x: x + width, y };
      const dogA = { x: x + 12, y: y + 3 }, dogB = { x: b.x + 12, y: y + 3 };
      if (solids.some(r => capsuleOverlapsRect({ a, b, radius: 6 }, r) ||
        capsuleOverlapsRect({ a: dogA, b: dogB, radius: 6 }, r))) continue;
      const phase = (seed >>> 5) % width;
      result.push({ ...walk([a, b, a], 24), tex: 'ped_adult_1', phase },
        { ...walk([dogA, dogB, dogA], 24), tex: 'autohof_dog', phase });
      break;
    }
  }
  return result;
}

export function renderLeisure(sprite: Phaser.GameObjects.Image, path: LeisureWalk, elapsed: number,
  weather: Pick<CityLightingProfile, 'isRain' | 'isStorm'>): void {
  if (path.tex === 'ped_child' && (weather.isRain || weather.isStorm)) {
    sprite.setVisible(false);
    return;
  }
  showWalker(sprite, path, (path.phase + elapsed * path.speed) % path.length, false);
}

// Find a clear crossing via the site's existing aisles. All candidate bends are
// inside the court, so even the bridge sites keep walkers off the slips and motorway.
function driverPath(start: Point, end: Point, l: AutohofLayout, solids: Rect[]): Point[] | undefined {
  let shortest = Infinity;
  let best: Point[] | undefined;
  const consider = (bends: Point[]) => {
    const path = [start, ...bends, end].filter((p, i, a) => !i || distance(p, a[i - 1]) > 0.01);
    const length = walk(path, 1).length;
    if (length >= shortest || path.slice(1).some((b, i) =>
      solids.some(r => capsuleOverlapsRect({ a: path[i], b, radius: 5 }, r)))) return;
    shortest = length;
    best = path;
  };
  consider([]);
  if (best) return best;
  const ys = [l.northY, l.southY, l.serviceY, start.y, end.y];
  const xs = [l.westX, l.eastX, start.x, end.x];
  for (const y of ys) {
    consider([{ x: start.x, y }, { x: end.x, y }]);
    for (const x of xs) {
      consider([{ x: start.x, y }, { x, y }, { x, y: end.y }]);
      consider([{ x, y: start.y }, { x, y }, { x: end.x, y }]);
    }
  }
  return best;
}

function entrances(l: AutohofLayout, look: AutohofLook): Point[] {
  const front = (r: Rect, dx = r.w / 2) => ({ x: r.x + dx, y: r.y + r.h + 6 });
  const main = front(l.building, look.building === 'aire' || look.building === 'wornAire' ? 52 : l.building.w / 2);
  if (l.bridgeLanding) {
    // Ground-level forecourt entrance to the elevated walkway.
    main.x = look.motorwaySide === 'east' ? l.apron.x + l.apron.w - 5 : l.apron.x + 5;
    main.y = l.bridgeLanding.y + l.bridgeLanding.h / 2;
  }
  const doors = [main];
  if (l.wc) doors.push(front(l.wc));
  if (l.chapel) doors.push({ x: l.chapel.x + 31, y: l.chapel.y + 106 });
  if (look.casino && l.freightBuilding) doors.push(front(l.freightBuilding));
  return doors;
}

export function planDriverVisits(l: AutohofLayout, look: AutohofLook, routes: TrafficRoute[], props: Rect[]): void {
  const stops = routes.flatMap(route => {
    const i = route.path.findIndex(p => p.park);
    if (i < 0) return [];
    const p = route.path[i], next = route.path[i + 1];
    const dx = Math.sign(next.x - p.x), dy = Math.sign(next.y - p.y);
    const truck = route.tex === 'npc_truck';
    const w = truck ? 32 : dx ? 44 : 28, h = truck ? 84 : dx ? 28 : 44;
    return [{ route, p, dx, dy, truck, bounds: { x: p.x - w / 2, y: p.y - h / 2, w, h } }];
  });
  const doors = entrances(l, look);
  for (const [i, { route, p, dx, dy, truck }] of stops.entries()) {
    // On fuel courts the charging visitor keeps its short charging-only stop.
    if (i === 0 && l.fuel) continue;
    if (l.fuel && !truck && look.courtSize !== 'large' && !route.path[route.startIndex].park) continue;
    const solids = [...props, ...stops.map(s => s.bounds),
      ...l.rows.flatMap(r => r.bays.map(b => b.bounds)).filter(b =>
        !(p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h))];
    const forward = truck ? 29 : 5, side = truck ? 23 : 21;
    for (const sign of [1, -1]) {
      const start = { x: p.x + forward * dx + sign * dy * side, y: p.y + forward * dy - sign * dx * side };
      // Prefer nearby doors, with a repeatable bias so neighbours can visit different facilities.
      const preferred = (look.seed + i) % doors.length;
      const rank = (door: Point) => distance(start, door) - (door === doors[preferred] ? 160 : 0);
      const targets = [...doors].sort((a, b) => rank(a) - rank(b));
      for (const end of targets) {
        const points = driverPath(start, end, l, solids);
        if (!points) continue;
        const path = walk(points, truck ? 49 : 46);
        const roundTripSec = 2 * (path.length / path.speed + DOOR_SEC);
        const insideSec = Math.max(3 + ((look.seed >>> i) % 4), (route.holdSec ?? 0) - roundTripSec);
        route.driver = { ...path, tex: truck ? 'ped_driver' : 'ped_adult_0' };
        route.holdSec = roundTripSec + insideSec;
        break;
      }
      if (route.driver) break;
    }
  }
}

// A visit is sampled from the vehicle's own remaining stop time, including when
// traffic delayed its arrival. It cannot resume its route before boarding ends.
export function initialDriverHold(path: DriverWalk): number {
  return 2 + path.length / path.speed + DOOR_SEC;
}

export function renderDriver(sprite: Phaser.GameObjects.Image, car: TrafficCarAgent): void {
  const path = car.route.driver!;
  const remaining = car.holdLeft;
  const walkSec = path.length / path.speed;
  const elapsed = car.route.holdSec! - remaining;
  if (remaining <= 0 || (elapsed >= DOOR_SEC + walkSec && remaining > DOOR_SEC + walkSec)) {
    sprite.setVisible(false);
  } else {
    const returning = remaining <= DOOR_SEC + walkSec;
    const walking = (returning ? remaining : elapsed) - DOOR_SEC;
    showWalker(sprite, path, Math.max(0, walking) * path.speed, returning);
    // Step across the sill, then linger beside the cab. Reverse that step on boarding.
    const atDoor = returning ? remaining : elapsed;
    if (atDoor < 0.4) {
      const t = (1 - atDoor / 0.4) * 0.38;
      sprite.setPosition(sprite.x + (car.sprite.x - sprite.x) * t, sprite.y + (car.sprite.y - sprite.y) * t);
    }
  }
}
