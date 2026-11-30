import type Phaser from 'phaser';
import type { AutohofLayout } from './AutohofLayout';
import { paintRect } from './AutohofBuildings';
import type { AutohofLook, Rect } from './PlaceStyles';

type Graphics = Phaser.GameObjects.Graphics;

export function paintRoadsideTree(g: Graphics, x: number, y: number, country: string, snow: boolean, variant: number): Rect {
  const tail = country === 'IT' || country === 'FR' && variant % 2 === 0;
  const birch = country === 'DE' && variant % 2 === 0;
  const w = tail ? 16 : 30;
  const h = tail ? country === 'IT' ? 54 : 46 : 32;
  const leaf = snow ? 0x617d73 : country === 'IT' ? 0x35533e : 0x4a6d3f;
  const light = snow ? 0xb5cbd0 : country === 'FR' ? 0x9a9f59 : 0x7d984e;
  paintRect(g, x - 3, y - 17, 6, 20, birch ? 0xe2e2cd : 0x685449);
  if (snow) {
    for (let level = 0; level < 3; level++) {
      const tip = y - 53 + level * 11;
      const half = 9 + level * 4;
      g.fillStyle(0x516e67).fillTriangle(x - half, tip + 23, x, tip, x + half, tip + 23);
      g.fillStyle(0xdce6e2).fillTriangle(x - half + 2, tip + 15, x, tip, x + half - 4, tip + 17);
    }
    return { x: x - 4, y: y - 9, w: 8, h: 12 };
  }
  if (birch) paintRect(g, x, y - 5, 3, 2, 0x414949);
  paintRect(g, x - w / 2 + 4, y - h, w - 8, 6, light);
  paintRect(g, x - w / 2, y - h + 6, w, h - 18, leaf);
  paintRect(g, x - w / 2 + 4, y - h + 9, w / 2, h - 25, light);
  paintRect(g, x - w / 2 + 4, y - 12, w - 8, 4, leaf);
  return { x: x - 4, y: y - 9, w: 8, h: 12 };
}

export function autohofGroundColor(look: AutohofLook): number {
  return look.snow ? 0xb2c3c7 : look.country === 'IT' ? 0x7b8557 : look.country === 'FR' ? 0x84905a : 0x5e7850;
}

export function paintAutohofLandscape(
  g: Graphics, layout: AutohofLayout, look: AutohofLook, mobile: boolean
): Rect[] {
  const { apron, worldW, worldH } = layout;
  const { seed, landscape, snow, country } = look;
  const field = snow ? 0xd3dddd : country === 'IT' ? 0x94935e : country === 'FR' ? 0x9b9c65 : 0x768c53;
  paintRect(g, 0, 0, worldW, worldH, autohofGroundColor(look));
  for (let i = 0; i < 7; i++) {
    paintRect(g, 0, 28 + i * 143 + seed % 38, worldW, 24 + ((seed >>> i) % 24), field, 0.48);
  }
  for (let i = 0; i < (mobile ? 90 : 210); i++) {
    const x = ((seed >>> (i % 23)) + i * 227) % worldW;
    const y = ((seed >>> (i % 17)) + i * 97) % worldH;
    paintRect(g, x, y, 3 + i % 9, 2, i % 2 ? field : 0x465d42, 0.3);
  }

  const edgeX = apron.x + apron.w;
  const footprints: Rect[] = [];
  const reserved = [apron, layout.roads.motorway, ...layout.roads.paving, layout.building, layout.pylon,
    ...(layout.bridgeLanding ? [layout.bridgeLanding] : [])];
  const clear = (x: number, y: number, w: number, h: number) => x >= 0 && y >= 0 &&
    x + w <= worldW && y + h <= worldH && !reserved.some(r =>
      x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + h > r.y);
  // Keep the regional backdrop on the far side of the forecourt, clear of the access road.
  if (landscape === 'alpine' || landscape === 'ruhr' || landscape === 'city') {
    for (let i = 0; i < 12; i++) {
      const x = worldW - 48 - i * 77;
      const baseY = apron.y > 150 ? apron.y - 55 - (i % 2) * 12 : apron.y + apron.h + 90;
      if (!clear(x - 68, baseY - 56, 154, 58)) continue;
      const height = 25 + ((seed >>> i) % 22);
      if (landscape === 'alpine') {
        g.fillStyle(i % 2 ? 0x697f83 : 0x526c72, 1)
          .fillTriangle(x - 68, baseY, x + 4, baseY - height, x + 86, baseY);
        g.fillStyle(0xe3ebeb, 1)
          .fillTriangle(x - 21, baseY - height * 0.65, x + 4, baseY - height, x + 31, baseY - height * 0.67);
      } else {
        const roofY = baseY - height / 2;
        paintRect(g, x, roofY, 43, height / 2, i % 2 ? 0x52696a : 0x52615f);
        footprints.push({ x, y: roofY, w: 43, h: height / 2 });
        paintRect(g, x + 7, roofY + 4, 31, 3, 0x87978a);
        if (landscape === 'ruhr') {
          paintRect(g, x + 10, roofY - 18, 7, 18, 0x5f5550);
          paintRect(g, x + 7, roofY - 19, 13, 3, 0x6d5a4f);
        } else {
          paintRect(g, x + 23, roofY - 16, 19, 16, 0x697a78);
        }
      }
    }
  }
  if (landscape === 'vineyard') {
    for (let i = 0; i < 6; i++) {
      const fieldX = apron.x - 111 + i * 16;
      if (!clear(fieldX - 2, apron.y + 33, 13, 340)) continue;
      paintRect(g, fieldX - 2, apron.y + 33, 12, 339, 0x938759);
      for (let j = 0; j < 15; j++) {
        const x = fieldX + (j % 2) * 3;
        const y = apron.y + 38 + j * 22;
        paintRect(g, x, y, 8, 17, 0x5f6942);
        paintRect(g, x, y + 2, 5, 9, 0x73914d);
      }
    }
  }

  for (let i = 0; i < (mobile ? 9 : 15); i++) {
    if (landscape === 'vineyard' && i % 2 === 0) continue;
    const x = i % 2 ? edgeX + 19 + ((seed >>> i) % 25) : apron.x - 25 - ((seed >>> i) % 45);
    const y = apron.y + 52 + (i >> 1) * 67 + (seed >>> (i + 1)) % 22;
    if (!clear(x - 17, y - 55, 34, 59)) continue;
    footprints.push(paintRoadsideTree(g, x, y, country, snow, i >> 1));
  }
  if (country === 'DE' && landscape === 'fields') {
    for (let i = 0; i < 8; i++) {
      const x = apron.x + 358 + i * 64;
      if (!clear(x, apron.y - 29, 54, 11)) continue;
      paintRect(g, x, apron.y - 27, 54, 9, 0x49633f);
      paintRect(g, x + 1, apron.y - 29, 47, 6, 0x738453);
      footprints.push({ x, y: apron.y - 29, w: 54, h: 11 });
    }
  }
  return footprints;
}

export function paintWornSurface(g: Graphics, apron: Rect, seed: number): void {
  for (let i = 0; i < 54; i++) {
    const x = apron.x + 9 + ((seed >>> (i % 19)) + i * 137) % (apron.w - 70);
    const y = apron.y + 6 + ((seed >>> (i % 13)) + i * 193) % (apron.h - 35);
    const w = 8 + i % 22;
    paintRect(g, x + 3, y - 2, w, 7, 0x514f48, 0.36);
    paintRect(g, x, y, w + 8, 4, 0x4c4b43, 0.36);
    if (i % 5 === 0) {
      for (let j = 0; j < 5; j++) {
        paintRect(g, x + j * 7, y + j * 2, 8, 2, 0x47483e, 0.64);
        paintRect(g, x + j * 7, y + 13 + j * 2, 8, 2, 0x47483e, 0.64);
      }
    }
    const edgeY = i % 2 ? apron.y + 2 : apron.y + apron.h - 7;
    paintRect(g, x, edgeY, w, 4, 0x6e7950);
    paintRect(g, x + 4, edgeY - 3, 3, 5, 0x88925d);
  }
}
