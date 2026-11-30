import type { Scene } from 'phaser';
import type { ChargerNetwork } from '../types';

export const CHARGER_COLORS: Record<ChargerNetwork, { body: number; accent: number }> = {
  tesla: { body: 0xf8fafc, accent: 0xdc2626 },
  enbw: { body: 0x1d4ed8, accent: 0xf97316 },
  ewego: { body: 0x15803d, accent: 0xfacc15 },
  electra: { body: 0x5b21b6, accent: 0x22d3ee },
  ionity: { body: 0x0f172a, accent: 0xec4899 },
  ac_village: { body: 0x334155, accent: 0x4ade80 },
  fastned: { body: 0x111827, accent: 0xf5c400 },
  totalenergies: { body: 0x1e3a8a, accent: 0xe10600 },
  ac_dorfladen: { body: 0x78350f, accent: 0xfbbf24 },
  atlante: { body: 0x0f766e, accent: 0x5eead4 },
  vianeo: { body: 0x0c4a6e, accent: 0x38bdf8 },
  a22: { body: 0x134d50, accent: 0x56d2d6 },
  neogy: { body: 0x3d5219, accent: 0xabda59 }
};

const initials: Record<ChargerNetwork, string> = {
  tesla: 'TS', enbw: 'EN', ewego: 'EW', electra: 'EL', ionity: 'IO', ac_village: 'AC',
  fastned: 'FN', totalenergies: 'TE', ac_dorfladen: 'DL', atlante: 'AT', vianeo: 'VI', a22: 'A2', neogy: 'NE'
};

// Each digit encodes one three-pixel row of a five-row letter.
const glyphs: Record<string, string> = {
  2: '61247', A: '25755', C: '34443', D: '65556', E: '74647', F: '74644', I: '72227',
  L: '44447', N: '55755', O: '25552', S: '34216', T: '72222', V: '55552', W: '55775'
};

export function drawChargerBadge(scene: Scene, network: ChargerNetwork, accent: string): void {
  const key = `stall_badge_${network}`;
  if (scene.textures.exists(key)) return;
  const texture = scene.textures.createCanvas(key, 20, 14);
  if (!texture) return;
  const ctx = texture.getContext();
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 20, 14);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 20, 1);
  ctx.fillRect(0, 13, 20, 1);
  ctx.fillStyle = '#f8fafc';
  [...initials[network]].forEach((letter, index) => {
    [...glyphs[letter]].forEach((row, y) => {
      for (let x = 0; x < 3; x++) {
        if (Number(row) & (4 >> x)) ctx.fillRect(3 + index * 8 + x * 2, 2 + y * 2, 2, 2);
      }
    });
  });
  texture.refresh();
}
