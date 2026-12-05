import * as Phaser from 'phaser';
import { generateAllPixelTextures } from './PixelArtGenerator';
import { ERoadtripBridge } from './GameBridge';
import { configureVehicleTextureFilters, preloadVehicleSprites } from './VehicleSprites';

export class BootScene extends Phaser.Scene {
  private bridge!: ERoadtripBridge;

  constructor() {
    super({ key: 'BootScene' });
  }

  init(data: { bridge: ERoadtripBridge }): void {
    this.bridge = data.bridge;
  }

  preload(): void {
    preloadVehicleSprites(this);
  }

  create(): void {
    generateAllPixelTextures(this);
    configureVehicleTextureFilters(this);
    this.bridge.onBootReady();
    this.scene.stop();
  }
}
