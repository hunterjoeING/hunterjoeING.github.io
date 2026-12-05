import * as Phaser from 'phaser';
import { CAR_SIZE, TRUCK_SIZE } from './CityCollision';

const SPRITE_BASE = './assets/sprites/cars/';

export const VERIFIED_PLAYER_SPRITE_IDS = [
  'mg4_standard',
  'tesla_model_s_2015',
  'vw_id3_pro',
  'tesla_model_3_highland',
  'tesla_model_y_lr',
  'porsche_taycan'
] as const;

export const NPC_VEHICLE_KEYS = [
  'npc_sedan_blue',
  'npc_compact_green',
  'npc_van_white',
  'npc_police',
  'npc_fast_red',
  'npc_fast_black',
  'npc_truck'
] as const;

export function allVehicleSpriteKeys(): string[] {
  return [...VERIFIED_PLAYER_SPRITE_IDS.map(id => `car_${id}`), ...NPC_VEHICLE_KEYS];
}

/**
 * Queues all 3D-rendered high-resolution top-down vehicle sprites in Phaser's loader.
 * Safe no-op in headless Node unit tests where the Phaser scene stub has no loader.
 */
export function preloadVehicleSprites(scene: Phaser.Scene): void {
  const loader = (scene as unknown as { load?: { image?: (k: string, url: string) => void } }).load;
  if (!loader || typeof loader.image !== 'function') return;
  for (const key of allVehicleSpriteKeys()) {
    if (!scene.textures.exists(key)) {
      loader.image(key, `${SPRITE_BASE}${key}.webp`);
    }
  }
}

/**
 * Scales a vehicle image so high-resolution 4x top-down sprites match the exact logical
 * CAR_SIZE (32x52) or TRUCK_SIZE (36x92) collision footprint without distorting hitboxes.
 * Automatically falls back to 1x when procedural fallback textures are active (e.g. unit tests).
 */
export function applyVehicleScale(
  image: Phaser.GameObjects.Image,
  multX = 1,
  multY = multX
): Phaser.GameObjects.Image {
  const key = image.texture?.key ?? '';
  const target = key === 'npc_truck' ? TRUCK_SIZE : CAR_SIZE;
  const srcW = image.width || target.w;
  const baseScale = target.w / srcW;
  return image.setScale(baseScale * multX, baseScale * multY);
}

/**
 * Enables smooth linear filtering on loaded HiDPI 3D vehicle sprites while leaving
 * low-res fallback pixel sprites crisp with nearest-neighbor filtering.
 */
export function configureVehicleTextureFilters(scene: Phaser.Scene): void {
  for (const key of allVehicleSpriteKeys()) {
    const tex = scene.textures.get(key);
    if (!tex || tex.key === '__MISSING') continue;
    const frame = tex.get();
    const target = key === 'npc_truck' ? TRUCK_SIZE : CAR_SIZE;
    const isHiRes = frame && frame.width > target.w;
    tex.setFilter(isHiRes ? Phaser.Textures.FilterMode.LINEAR : Phaser.Textures.FilterMode.NEAREST);
  }
}
