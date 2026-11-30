import type Phaser from 'phaser';
import type { ChargerStation } from '../types';
import type { AutohofLook, Rect } from './PlaceStyles';
import { paintRect, paintServiceBuilding, pixelLabel } from './AutohofBuildings';

type Graphics = Phaser.GameObjects.Graphics;

export function paintLandmark(
  scene: Phaser.Scene, props: Graphics, b: Rect, look: AutohofLook, station: ChargerStation
): Rect[] {
  const { x, y, w, h } = b;
  const deck = look.building === 'bridge';
  const g = deck ? scene.add.graphics().setDepth(11.5) : props;
  const solids: Rect[] = [];
  const box = (u: number, v: number, width: number, height: number, color: number) =>
    paintRect(g, x + u, y + v, width, height, color);
  const solid = (u: number, v: number, width: number, height: number, color: number) => {
    box(u, v, width, height, color);
    solids.push({ x: x + u, y: y + v, w: width, h: height });
  };
  const glass = (u: number, v: number, n: number, pitch: number, height: number) => {
    box(u - 2, v - 2, n * pitch + 1, height + 4, 0x253c42);
    for (let i = 0; i < n; i++) {
      box(u + i * pitch, v, pitch - 3, height, 0x487680);
      box(u + i * pitch, v, pitch - 5, 4, 0xb8dfda);
      box(u + i * pitch + 4, v + 6, 3, height - 9, 0x75a4a5);
    }
  };
  const label = (u: number, v: number, text: string, size: number) =>
    pixelLabel(scene, x + u, y + v, text, size, deck ? 11.6 : 5);
  switch (look.building) {
    case 'bridge':
      // The hall is overhead. Only its two stair towers touch the ground.
      for (const u of [0, w - 50]) {
        solid(u, 0, 50, h, 0x8e4834);
        box(u + 4, 4, 42, h - 12, 0xc3794f);
        for (let v = 8; v < h - 4; v += 9) box(u + 6, v, 38, 3, 0xe1bd8b);
      }
      for (const u of [0, w - 50]) {
        glass(u + 6, 70, 2, 18, 24);
        box(u + 8, h - 8, 35, 4, 0xebd3a3);
      }
      paintRect(props, x + 47, y + 16, w - 94, 66, 0x141d25, 0.42);
      box(0, 5, w, 54, 0xd6ceb2);
      box(0, 5, w, 5, 0xf5ecd6);
      box(0, 19, w, 9, 0xbb382a);
      glass(7, 31, 12, 18, 24);
      box(0, 57, w, 8, 0x8a332a);
      box(9, 65, w - 18, 5, 0xdcb786);
      for (const u of [38, w - 61]) {
        g.fillStyle(0xbc8e69).fillTriangle(x + u, y + 70, x + u + 23, y + 70, x + u + 10, y + 83);
      }
      box(w / 2 - 63, 0, 126, 25, 0xa33124);
      label(w / 2, 12, 'AUTOGRILL', 20);
      break;
    case 'chalet': {
      // Offset ridge and stepped eaves give the roof a visible side plane and a front gable.
      solid(18, 68, w - 36, h - 68, 0x724a33);
      for (let v = 71; v < h; v += 7) box(18, v, w - 36, 2, 0xb38254);
      solid(114, 13, 11, 42, 0x836b60);
      box(112, 10, 15, 5, 0xb2abad);
      for (let v = 0; v < 76; v += 4) {
        const left = 67 - Math.floor(v * 0.89);
        const face = 5 + Math.floor(v * 1.69);
        solid(left, v, face + 38, 4, look.snow ? 0xcedddc : 0x88533c);
        box(left + face, v, 38, 4, look.snow ? 0x9bafb5 : 0x663f33);
        if (v > 9) box(left + 6, v, face - 12, 4, v % 8 ? 0xb38754 : 0x976b43);
        box(left, v, 5, 4, look.snow ? 0xf2f4e9 : 0xcb9159);
      }
      box(65, 36, 5, 39, 0x69462f);
      for (const u of [35, 77, 119]) {
        box(u - 6, 83, 5, 18, 0x364e49);
        box(u + 17, 83, 5, 18, 0x364e49);
        glass(u, 83, 1, 16, 17);
      }
      solid(12, 108, w - 24, 12, 0x563c2d);
      for (let u = 15; u < w - 13; u += 8) box(u, 99, 3, 16, 0xd2a36b);
      box(10, 97, w - 20, 4, 0xdabb8b);
      box(48, 121, 72, 11, 0x523e31);
      label(84, 127, 'Alpengasthof', 9);
      break;
    }
    case 'tankRast':
      solid(0, 19, w - 37, h - 28, 0xb8ab87);
      solid(35, 40, w - 35, h - 40, 0xe4d4a8);
      solid(0, 7, 43, h - 7, 0xb08958);
      box(5, 11, 31, 77, 0xd7b977);
      box(8, 23, 25, 22, 0x204575);
      label(20, 34, 'P', 15);
      for (let i = 0; i < 6; i++) box(42 + i * 22, 11 + i * 2, 22, 26, 0x78868a);
      solid(35, 37, w - 35, 22, 0x214f77);
      box(35, 57, w - 35, 5, 0xf2b83e);
      glass(42, 68, 8, 21, 21);
      label(125, 47, 'TANK UND RAST', 18);
      break;
    case 'marche':
      solid(0, 8, w - 55, h - 12, 0xc89666);
      solid(96, 36, w - 96, h - 36, 0xe3be89);
      for (let u = 0; u < w - 55; u += 8) box(u, 8, 5, 29, 0xb56746);
      box(5, 36, 125, 24, 0x365b50);
      label(67, 48, 'MARCHÉ', 21);
      glass(9, 66, 4, 22, 21);
      for (let i = 0; i < 9; i++) {
        const color = i % 2 ? 0xf3ddae : 0xbd4f44;
        box(96 + i * 11, 40, 11, 29, color);
        box(97 + i * 11, 69, 9, 6, color);
      }
      for (let i = 0; i < 4; i++) {
        box(99 + i * 23, 81, 21, 17, 0x90613f);
        box(102 + i * 23, 84, 15, 9, [0xa75637, 0x859a45, 0xdda148, 0x885646][i]);
      }
      break;
    case 'aire':
      solid(12, 20, 77, h - 20, 0xe2c5a1);
      box(16, 40, 69, 15, 0x587159);
      label(50, 47, 'RASTPLATZ', 11);
      glass(21, h - 26, 3, 19, 19);
      for (const u of [102, 170]) solid(u, 39, 6, h - 39, 0x9c7854);
      for (let i = 0; i < 6; i++) {
        const inset = (5 - i) * 5;
        box(inset, 6 + i * 5, w - 2 * inset, 5, i % 2 ? 0xc67e52 : 0xd99660);
      }
      box(0, 36, w, 6, 0x8e583c);
      break;
    case 'wornAire':
      solid(0, 8, 88, h - 8, 0xb2a17c);
      box(0, 8, 88, 20, 0x77786a);
      glass(8, 48, 3, 23, 22);
      box(5, 29, 78, 16, 0x657465);
      label(44, 37, 'RASTPLATZ', 12);
      for (const u of [93, 146]) solid(u, 55, 5, 24, 0x6d6554);
      for (let i = 0; i < 9; i++) {
        box(82 + i * 8, 28 + (i >> 2) * 3, 8, 29, i % 2 ? 0x939383 : 0xa9a38b);
        box(82 + i * 8, 57 + (i >> 2) * 3, 8, 4, i % 3 ? 0x83725d : 0x945d45);
      }
      break;
    default:
      paintServiceBuilding(scene, props, b, look, station, look.building);
      return [b];
  }
  return solids;
}

export function paintFuel(scene: Phaser.Scene, g: Graphics, b: Rect, worn: boolean): Rect[] {
  const solids: Rect[] = [];
  const { x, y, w } = b;
  const red = worn ? 0x986c55 : 0xb24c38;
  for (const u of [0, w / 2 - 15, w - 24]) {
    for (let j = 0; j < 4; j++) paintRect(g, x + u + j * 4, y + 86 - j * 2, 5, 2, 0xc8bf91);
  }
  const roof = scene.add.graphics().setDepth(11.25);
  paintRect(g, x + 4, y + 14, w, 51, 0x283134, 0.33);
  for (const u of [28, w - 40]) {
    paintRect(g, x + u, y + 15, 6, 36, 0x5d6866);
    solids.push({ x: x + u, y: y + 39, w: 6, h: 12 });
    paintRect(g, x + u - 8, y + 56, 29, 27, 0xc9bda7);
    paintRect(g, x + u - 4, y + 53, 19, 26, red);
    paintRect(g, x + u - 2, y + 53, 15, 10, 0xefe4cb);
    paintRect(g, x + u, y + 55, 11, 5, 0x344747);
    paintRect(g, x + u + 15, y + 57, 5, 4, 0x25343a);
    paintRect(g, x + u + 19, y + 59, 3, 14, 0x25343a);
    paintRect(g, x + u + 16, y + 72, 6, 3, 0x25343a);
    paintRect(g, x + u + 15, y + 65, 2, 9, 0x25343a);
    solids.push({ x: x + u - 8, y: y + 53, w: 29, h: 30 });
  }
  paintRect(roof, x, y, w, 35, worn ? 0xa19b85 : 0xe6dfc5);
  paintRect(roof, x + 4, y + 4, w - 8, 14, worn ? 0x898878 : 0xc3c3ae);
  paintRect(roof, x, y + 2, w, 3, 0xf6e9cd);
  paintRect(roof, x, y + 22, w, 16, red);
  paintRect(roof, x, y + 37, w, 3, 0xe2ba64);
  pixelLabel(scene, x + w / 2, y + 29, 'TANKSTELLE', 14, 11.3);
  return solids;
}
