import type Phaser from 'phaser';
import { paintPicnic, paintRect, pixelLabel } from './AutohofBuildings';
import { paintRoadsideTree } from './AutohofScenery';
import type { AutohofLayout } from './AutohofLayout';
import type { AutohofLook, Rect } from './PlaceStyles';

type Graphics = Phaser.GameObjects.Graphics;

// Cut the walkable planting beds out of the driving surface. Props within them
// have their own smaller solid footprints, so gaps between trees remain grass.
export function courtAsphalt(apron: Rect, lawns: Rect[]): Rect[] {
  return lawns.reduce((pieces, bed) => pieces.flatMap(r => {
    const x = Math.max(r.x, bed.x), y = Math.max(r.y, bed.y);
    const right = Math.min(r.x + r.w, bed.x + bed.w), bottom = Math.min(r.y + r.h, bed.y + bed.h);
    if (right <= x || bottom <= y) return [r];
    return [
      { ...r, h: y - r.y }, { ...r, y: bottom, h: r.y + r.h - bottom },
      { x: r.x, y, w: x - r.x, h: bottom - y }, { x: right, y, w: r.x + r.w - right, h: bottom - y }
    ].filter(p => p.w > 0 && p.h > 0);
  }), [apron]);
}

function grove(g: Graphics, r: Rect, reserved: Rect[], look: AutohofLook): Rect[] {
  const ground = look.snow ? 0xc7d4cc : 0x889c6a;
  paintRect(g, r.x, r.y, r.w, r.h, 0xc4bea5);
  paintRect(g, r.x + 4, r.y + 4, r.w - 8, r.h - 8, ground);
  const pathY = r.y + r.h * 0.78;
  paintRect(g, r.x, pathY, r.w, 12, 0xc7b99a);
  paintRect(g, r.x + r.w * 0.49, r.y, 12, r.h, 0xc7b99a);
  const trunks: Rect[] = [];
  let variation = 0;
  for (let v = 28; v < r.h - 3; v += 60) {
    for (let u = 26; u < r.w - 28; u += 76) {
      variation++;
      const shift = (variation * 5) % 23;
      const x = r.x + u + ((look.seed >>> shift) % 24);
      const y = r.y + v + ((look.seed >>> (shift + 2)) % 13);
      if (Math.abs(y - pathY - 6) < 17 || reserved.some(b =>
        x + 20 > b.x && x - 20 < b.x + b.w && y + 10 > b.y && y - 35 < b.y + b.h)) continue;
      if (variation % 3 === 0) {
        paintRect(g, x - 13, y - 7, 26, 10, 0x62804e);
        for (let j = 0; j < 5; j++) paintRect(g, x - 10 + j * 4, y - 5 + (j % 2) * 3, 3, 2, 0xe3c891);
      } else {
        paintRect(g, x - 9, y - 2, 29, 8, 0x364b39, 0.26);
        trunks.push(paintRoadsideTree(g, x, y, look.country, look.snow, variation));
      }
    }
  }
  return trunks;
}

function chapel(scene: Phaser.Scene, g: Graphics, r: Rect): Rect[] {
  const { x, y } = r;
  paintRect(g, x, y + 74, r.w, 44, 0xbfb6a2);
  for (let u = 8; u < r.w; u += 14) paintRect(g, x + u, y + 101, 2, 16, 0xa59d8d);
  paintRect(g, x + 24, y + 52, 108, 46, 0xf0dfb5);
  g.fillStyle(0xa95336).fillTriangle(x + 13, y + 55, x + 67, y + 21, x + 140, y + 55);
  paintRect(g, x + 14, y + 54, 126, 5, 0x743f32);
  paintRect(g, x + 16, y + 34, 30, 65, 0xd6c7a4);
  g.fillStyle(0x455359).fillTriangle(x + 10, y + 37, x + 31, y + 7, x + 52, y + 37);
  paintRect(g, x + 29, y, 4, 15, 0x554c40);
  paintRect(g, x + 24, y + 4, 14, 3, 0x554c40);
  paintRect(g, x + 25, y + 45, 11, 14, 0x514d42);
  paintRect(g, x + 24, y + 80, 14, 19, 0x6b5040);
  for (const u of [60, 85, 111]) {
    g.fillStyle(0x66574a).fillTriangle(x + u - 6, y + 71, x + u, y + 62, x + u + 6, y + 71);
    paintRect(g, x + u - 6, y + 71, 12, 12, 0x668899);
    paintRect(g, x + u - 1, y + 69, 2, 14, 0xe2d4ad);
  }
  paintRect(g, x + 33, y + 99, 109, 16, 0x4e665b);
  pixelLabel(scene, x + 88, y + 107, 'AUTOBAHNKIRCHE', 12);
  return [{ x: x + 16, y: y + 38, w: 30, h: 62 }, { x: x + 46, y: y + 56, w: 86, h: 43 }];
}

function playground(scene: Phaser.Scene, g: Graphics, r: Rect): Rect[] {
  const { x, y, w, h } = r;
  paintRect(g, x, y, w, h, 0xb1986a);
  paintRect(g, x + 4, y + 4, w - 8, h - 8, 0xe3c992);
  for (const v of [3, h - 8]) {
    paintRect(g, x, y + v, w, 3, 0x956e4e);
    for (let u = 0; u < w; u += 17) paintRect(g, x + u, y + v - 3, 4, 9, 0x765e4b);
  }
  // Raised red-roofed platform, ladder rungs and a two-tone slide.
  for (const u of [19, 43]) paintRect(g, x + u, y + 27, 4, 39, 0x806044);
  g.fillStyle(0xb94f37).fillTriangle(x + 12, y + 28, x + 33, y + 11, x + 54, y + 28);
  paintRect(g, x + 17, y + 42, 33, 5, 0x966139);
  for (const v of [49, 55, 61]) paintRect(g, x + 20, y + v, 13, 3, 0xafa291);
  g.lineStyle(9, 0x498f9e).lineBetween(x + 49, y + 43, x + 75, y + 69);
  g.lineStyle(3, 0x8ed1cc).lineBetween(x + 49, y + 40, x + 75, y + 66);
  for (const u of [96, 149]) {
    g.lineStyle(4, 0x53716e).lineBetween(x + u, y + 25, x + u - 9, y + 66);
    g.lineStyle(4, 0x37595c).lineBetween(x + u, y + 25, x + u + 7, y + 66);
  }
  paintRect(g, x + 94, y + 23, 58, 5, 0xc78047);
  for (const u of [105, 119, 128, 142]) paintRect(g, x + u, y + 28, 2, 27, 0x5d6661);
  for (const u of [104, 127]) paintRect(g, x + u, y + 54, 18, 4, 0xaa563c);
  pixelLabel(scene, x + w / 2, y + h - 15, 'SPIELPLATZ', 11);
  return [r];
}

function freightHall(scene: Phaser.Scene, g: Graphics, r: Rect, wash: boolean): Rect[] {
  const { x, y, w, h } = r;
  if (!wash) {
    paintRect(g, x, y + 10, w, h - 10, 0x40394b);
    paintRect(g, x + 6, y + 2, w - 12, 24, 0x645263);
    paintRect(g, x + 6, y + 22, w - 12, 4, 0xde8d51);
    paintRect(g, x + 16, y + 29, w - 32, 25, 0x2e293b);
    pixelLabel(scene, x + w / 2, y + 41, '★ TRUCKER-CASINO ★', 16);
    for (let u = 10; u < w - 6; u += 11) paintRect(g, x + u, y + 52, 4, 3, 0xffbe62);
    for (const u of [24, 57, 158, 191]) {
      paintRect(g, x + u, y + 60, 25, 16, 0x805071);
      paintRect(g, x + u + 3, y + 62, 19, 3, 0xf4969b);
    }
    paintRect(g, x + w / 2 - 18, y + 57, 36, 27, 0x93bab6);
    paintRect(g, x + w / 2 - 2, y + 58, 4, 26, 0x3f5059);
    return [r];
  }
  // Crosswise wash lane, open at both ends. The gantries span the lane above vehicles.
  paintRect(g, x - 32, y + 12, w + 64, h - 24, 0x52686c);
  for (const u of [-22, w + 12]) {
    paintRect(g, x + u, y + 18, 10, h - 36, 0x354653);
    for (let v = 20; v < h - 18; v += 6) paintRect(g, x + u + 1, y + v, 8, 2, 0x8ba6ad);
  }
  for (const v of [16, h - 21]) paintRect(g, x - 24, y + v, w + 48, 3, 0xc4b370);
  for (let i = 0; i < 24; i++) {
    const u = 31 + i * 31 % (w - 64), v = 27 + i * 13 % (h - 52);
    paintRect(g, x + u, y + v, 8 + i % 9, 3, 0x8cbac4);
    paintRect(g, x + u + 2, y + v - 2, 5, 3, 0xd3e3de);
  }
  const overhead = scene.add.graphics().setDepth(11.2);
  for (const u of [14, w - 38]) {
    paintRect(overhead, x + u, y + 4, 24, h - 8, 0x76b7be);
    paintRect(overhead, x + u + 3, y + 6, 7, h - 12, 0xc0e2d8);
    const brush = u < w / 2 ? u + 25 : u - 18;
    for (const v of [16, h - 39]) {
      for (let j = 0; j < 7; j++) paintRect(g, x + brush + (j % 2) * 2, y + v + j * 3, 16, 3,
        j % 2 ? 0x3287a4 : 0x75cad0);
      g.lineStyle(2, 0xa9e0e4, 0.84).lineBetween(x + brush + 7, y + v + 10, x + brush + 22, y + h / 2);
    }
  }
  for (const v of [0, h - 13]) paintRect(g, x, y + v, w, 13, 0x426a78);
  for (const u of [0, w - 16]) for (let j = 0; j < 3; j++) {
    paintRect(g, x + u + j * 5, y + h - 13, 3, 13, 0xe5bd59);
  }
  paintRect(g, x + 36, y - 5, w - 72, 24, 0x365768);
  pixelLabel(scene, x + w / 2, y + 6, 'LKW-WÄSCHE', 14);
  return [0, h - 13].map(v => ({ x, y: y + v, w, h: 13 }));
}

export function paintAmenities(scene: Phaser.Scene, g: Graphics, layout: AutohofLayout, look: AutohofLook): Rect[] {
  const solids: Rect[] = [];
  const reserved = [layout.chapel, layout.playground, layout.picnic].filter((r): r is Rect => !!r);
  for (const r of [layout.garden, layout.upperGreen, layout.freightGreen]) {
    if (r) solids.push(...grove(g, r, reserved, look));
  }
  if (layout.chapel) solids.push(...chapel(scene, g, layout.chapel));
  if (layout.playground) solids.push(...playground(scene, g, layout.playground));
  if (layout.picnic) solids.push(...paintPicnic(g, layout.picnic, look.seed));
  if (layout.freightBuilding) solids.push(...freightHall(scene, g, layout.freightBuilding, look.truckWash));
  return solids;
}
