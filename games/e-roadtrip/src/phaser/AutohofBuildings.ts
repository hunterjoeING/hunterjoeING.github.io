import type Phaser from 'phaser';
import type { ChargerStation } from '../types';
import { NETWORK_LABELS } from '../ui/TripDisplay';
import { CHARGER_COLORS } from './ChargerBadges';
import type { AutohofLook, Canopy, Rect, ServiceBuilding } from './PlaceStyles';

type Graphics = Phaser.GameObjects.Graphics;
type StandardBuilding = Exclude<ServiceBuilding, 'bridge' | 'chalet' | 'tankRast' | 'marche' | 'wornAire' | 'aire'>;
type Label = { x: number; y: number; text: string };

export function paintRect(g: Graphics, x: number, y: number, w: number, h: number, color: number, alpha = 1): void {
  g.fillStyle(color, alpha).fillRect(x, y, w, h);
}

export function pixelLabel(scene: Phaser.Scene, x: number, y: number, text: string, size: number, depth = 5) {
  return scene.add.text(x, y, text, {
    fontFamily: 'monospace', fontSize: `${size}px`, fontStyle: 'bold', align: 'center', color: '#f8fafc'
  }).setOrigin(0.5).setDepth(depth);
}

const names: Record<StandardBuilding, string> = {
  restaurant: 'RASTSTÄTTE', mcd: 'McDonald’s', shop: 'DORFLADEN', inn: 'GASTHOF', glass: 'LADE-HUB',
  lounge: 'TESLA LOUNGE', pavilion: 'RASTPAVILLON'
};

export function paintServiceBuilding(
  scene: Phaser.Scene, g: Graphics, b: Rect, look: AutohofLook, station: ChargerStation, building: StandardBuilding
): void {
  const { x, y, w, h } = b;
  const { body, accent } = CHARGER_COLORS[station.network];
  const front = y + h - 26;
  const box = (dx: number, dy: number, width: number, height: number, color: number) =>
    paintRect(g, x + dx, y + dy, width, height, color);
  const windows = (dx: number, dy: number, n: number, pitch: number, width: number, height: number) => {
    for (let i = 0; i < n; i++) {
      box(dx + i * pitch, dy, width, height, 0x18323b);
      box(dx + i * pitch + 2, dy + 2, width - 4, 4, 0x96d5d0);
      box(dx + i * pitch + 3, dy + height - 5, width - 6, 3, 0xe7bb73);
    }
  };
  const ridgedRoof = (tile: number, shade: number, ridge: number) => {
    box(0, 0, w, ridge, tile);
    box(0, ridge, w, h - ridge - 27, shade);
    box(0, ridge - 2, w, 4, tile);
    for (let dx = 9; dx < w - 5; dx += 12) {
      box(dx, 5, 2, ridge - 9, shade);
      box(dx + 3, ridge + 5, 2, h - ridge - 38, tile);
    }
    if (look.snow) box(3, 2, w - 6, ridge - 4, 0xc6dce3);
  };

  paintRect(g, x + 5, y + 7, w + 5, h + 5, 0x101827, 0.38);
  box(0, 0, w, h, 0x29333a);
  let label: Label = { x: x + w / 2, y: front - 9, text: names[building] };

  switch (building) {
    case 'mcd':
      box(0, 0, w, h - 27, 0x7c3735);
      box(9, 9, w - 18, h - 51, 0xa95244);
      box(15, 14, w - 30, h - 59, 0xb56655);
      box(18, 20, 48, 34, 0x712d2a);
      box(25, 27, 7, 20, 0xfacc15);
      box(39, 27, 7, 20, 0xfacc15);
      box(53, 27, 7, 20, 0xfacc15);
      box(30, 23, 12, 7, 0xfacc15);
      box(44, 23, 12, 7, 0xfacc15);
      box(0, h - 32, w, 6, 0xfacc15);
      windows(8, h - 21, 7, 24, 19, 16);
      label = { ...label, x: x + 118, y: y + 39 };
      break;
    case 'glass':
      box(0, 0, w, h - 12, 0x36565c);
      box(5, 5, w - 10, h - 23, 0x7dabb0);
      for (let dx = 8; dx < w - 26; dx += 28) {
        box(dx, 8, 23, h - 41, 0x346c7d);
        box(dx + 3, 12, 4, h - 52, 0x9bd4d0);
        box(dx + 10, 31, 10, 3, 0xa8d9dc);
      }
      box(0, h - 34, w, 17, body);
      box(0, h - 36, w, 4, accent);
      break;
    case 'lounge':
      box(0, 0, w, h - 28, 0x909fa6);
      box(5, 5, w - 10, h - 39, 0xdce5e3);
      box(11, 11, 84, 39, 0xbbc7cb);
      box(w - 70, 13, 56, 34, 0x7a8d98);
      box(w - 65, 18, 46, 24, 0x385a6c);
      box(0, h - 38, w, 17, 0x232b36);
      box(0, h - 39, w, 4, accent);
      windows(10, h - 19, 6, 34, 28, 15);
      label.y = front - 3;
      break;
    case 'shop':
    case 'inn': {
      const shop = look.building === 'shop';
      ridgedRoof(look.country === 'UK' ? 0x66717a : 0xa95942, look.country === 'UK' ? 0x48525d : 0x814034, 29);
      box(0, h - 27, w, 27, 0xd9b88e);
      windows(9, h - 22, shop ? 4 : 5, 28, 20, 16);
      box(9, h - 28, w - 18, 4, shop ? 0x4e7561 : 0x963e32);
      box(w - 25, 9, 9, 13, 0xe7b592);
      break;
    }
    case 'pavilion':
      g.fillStyle(0xedc893, 1).fillTriangle(x, y + 40, x + w / 2, y, x + w, y + 40);
      box(0, 40, w, 15, 0xbd713f);
      box(0, 55, w, h - 55, 0x79543f);
      windows(9, h - 26, 6, 29, 24, 20);
      label.y = y + 47;
      break;
    default: {
      ridgedRoof(0x70918c, 0x4f6e6d, 32);
      box(0, h - 27, w, 27, 0xa69680);
      windows(8, h - 24, 7, 27, 24, 18);
      box(w - 31, 8, 17, 17, 0xc6c8bf);
      break;
    }
  }
  paintRect(g, label.x - Math.min(w - 12, label.text.length * 9 + 14) / 2,
    label.y - 10, Math.min(w - 12, label.text.length * 9 + 14), 20, 0x192832);
  pixelLabel(scene, label.x, label.y, label.text, 14);
}

export function paintPylon(scene: Phaser.Scene, g: Graphics, base: Rect, station: ChargerStation): void {
  const { x, y, w, h } = base;
  const { body, accent } = CHARGER_COLORS[station.network];
  const width = 170;
  const longestWord = Math.max(...station.name.split(/\s+/).map(word => word.length));
  const fontSize = Math.max(13, Math.min(20, Math.floor((width - 18) / (0.62 * longestWord))));
  const sign = scene.add.text(x + 16, y + 15, station.name, {
    fontFamily: 'monospace', fontSize: `${fontSize}px`, fontStyle: 'bold', color: '#ffffff',
    wordWrap: { width: width - 18, useAdvancedWrap: true },
    padding: { x: 8, y: 6 }, backgroundColor: '#17242e'
  }).setFixedSize(width, 0).setDepth(12.1);
  paintRect(g, x, y + h - 11, w, 11, 0x475569);
  paintRect(g, x + 3, y, w - 6, h - 10, body);
  paintRect(g, x + 6, y, 4, h - 11, accent);
  const fascia = scene.add.graphics().setDepth(12.05);
  paintRect(fascia, x + 12, y - 10, width + 8, sign.height + 29, body);
  paintRect(fascia, x + 12, y - 10, width + 8, 3, accent);
  paintRect(fascia, x + 16, y - 4, width, 17, 0x17242e);
  pixelLabel(scene, x + 16 + width / 2, y + 4, NETWORK_LABELS[station.network], 11, 12.1);
}

export function paintCanopy(
  g: Graphics, roof: Rect, kind: Exclude<Canopy, 'none'>, station: ChargerStation
): Rect[] {
  const { x, y, w, h } = roof;
  const { body, accent } = CHARGER_COLORS[station.network];
  const timber = kind === 'timber';
  const posts = [x + 5, x + w - 13].map(px => ({ x: px, y: y + h, w: 8, h: 8 }));
  paintRect(g, x + 3, y + 8, w + 4, h + 9, 0x101827, 0.30);
  for (const post of posts) {
    paintRect(g, post.x, post.y, post.w, post.h, body);
    paintRect(g, post.x, post.y, 3, post.h, accent);
  }
  paintRect(g, x, y, w, h, timber ? 0x95613f : kind === 'flat' ? 0xbac6c7 : 0x677d88);
  if (kind === 'sawtooth') {
    for (let dx = 0; dx < w; dx += 26) {
      const end = Math.min(w, dx + 26);
      g.fillStyle(0xc5d9d6, 1).fillTriangle(x + dx, y + h - 9, x + end, y + 1, x + end, y + h - 9);
      paintRect(g, x + end - 4, y + 1, 4, h - 10, 0x3a6874);
    }
  }
  if (kind === 'solar') {
    for (let dx = 4; dx < w - 5; dx += 21) {
      const width = Math.min(18, w - dx - 4);
      paintRect(g, x + dx, y + 3, width, h - 13, 0x163755);
      paintRect(g, x + dx, y + 7, width, 2, 0x578eaf);
      paintRect(g, x + dx, y + (h >> 1), width, 2, 0x426789);
    }
  }
  if (timber || kind === 'truck') {
    for (let dx = 3; dx < w - 4; dx += timber ? 11 : 20) {
      paintRect(g, x + dx, y + 2, 2, h - 10, timber ? 0xb68759 : 0x97a7a9);
    }
  }
  paintRect(g, x, y + h - 9, w, 9, body);
  paintRect(g, x, y + h - 4, w, 4, accent);
  return posts;
}

export function paintWC(scene: Phaser.Scene, g: Graphics, b: Rect): void {
  const { x, y, w, h } = b;
  paintRect(g, x + 4, y + 4, w + 3, h + 4, 0x101827, 0.35);
  paintRect(g, x, y, w, h, 0x48706f);
  paintRect(g, x + 4, y + 4, w - 8, 21, 0xa5b5aa);
  paintRect(g, x + 6, y + 42, w - 12, 14, 0x314e55);
  pixelLabel(scene, x + w / 2, y + 33, 'WC', 16);
}

export function paintPicnic(g: Graphics, { x, y, w, h }: Rect, seed: number): Rect[] {
  paintRect(g, x, y, w, h, 0x7c8b60);
  paintRect(g, x + 4, y + 4, w - 8, h - 8, 0xa0a978);
  const columns = Math.floor((w - 40) / 54);
  const tables = Array.from({ length: columns * 2 }, (_, index) => {
    const dx = x + 12 + index % columns * 54;
    const dy = y + 9 + Math.floor(index / columns) * (h / 2) + ((seed >>> index) % 5);
    for (const leg of [6, 27]) paintRect(g, dx + leg, dy + 1, 4, 24, 0x654835);
    for (const bench of [0, 21]) {
      paintRect(g, dx, dy + bench, 36, 4, 0x8e6342);
      paintRect(g, dx, dy + bench, 36, 2, 0xd9ae78);
    }
    paintRect(g, dx + 1, dy + 7, 34, 11, 0x976b47);
    for (const plank of [7, 12]) paintRect(g, dx + 1, dy + plank, 34, 4, 0xc99b63);
    return { x: dx, y: dy, w: 36, h: 25 };
  });
  for (const ty of [y + 32, y + h - 13]) {
    const tx = x + w - 22;
    paintRect(g, tx - 3, ty - 9, 6, 16, 0x634b39);
    paintRect(g, tx - 15, ty - 24, 30, 16, 0x486e42);
    paintRect(g, tx - 10, ty - 30, 19, 11, 0x719249);
    tables.push({ x: tx - 3, y: ty - 4, w: 6, h: 11 });
  }
  return tables;
}
