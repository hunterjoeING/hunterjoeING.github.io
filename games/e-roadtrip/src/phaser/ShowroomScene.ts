import * as Phaser from 'phaser';
import type { VehicleSpec } from '../types';
import { SHOWROOM_DENSITY, SHOWROOM_HEIGHT, SHOWROOM_WIDTH } from './ShowroomGeometry';
import { ShowroomOrbit } from './ShowroomOrbit';
import { ShowroomView } from './ShowroomView';

const TEXTURE = 'er-showroom';
const MOTION_STEP_MS = 48;

export class ShowroomScene extends Phaser.Scene {
  private view?: ShowroomView;
  private orbit!: ShowroomOrbit;
  private texture!: Phaser.Textures.CanvasTexture;
  private sceneImage!: Phaser.GameObjects.Image;
  private vehicle!: VehicleSpec;
  private isLight!: () => boolean;
  private motionPreference!: MediaQueryList;
  private light = false;
  private dirty = true;
  private nextDraw = 0;

  constructor() {
    super({ key: 'ShowroomScene' });
  }

  init(data: { vehicle: VehicleSpec; isLight: () => boolean; fixedYaw?: number }): void {
    this.vehicle = data.vehicle;
    this.isLight = data.isLight;
    this.orbit = new ShowroomOrbit(data.fixedYaw);
    this.dirty = true;
    this.nextDraw = 0;
  }

  create(): void {
    this.motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.view = new ShowroomView(this.vehicle, false, () => { this.dirty = true; });
    this.light = this.isLight();
    this.texture = this.textures.createCanvas(TEXTURE, SHOWROOM_WIDTH, SHOWROOM_HEIGHT)!;
    this.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
    this.sceneImage = this.add.image(0, 0, TEXTURE);
    this.fitStage();
    this.draw();

    const unbind = this.orbit.bind(this.game.canvas, () => { this.dirty = true; });
    this.scale.on('resize', this.fitStage, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      unbind?.();
      this.scale.off('resize', this.fitStage, this);
      this.view?.dispose();
      this.view = undefined;
      this.sceneImage.destroy();
      this.textures.remove(TEXTURE);
    });
  }

  setVehicle(vehicle: VehicleSpec): void {
    if (vehicle === this.vehicle) return;
    this.vehicle = vehicle;
    this.orbit.reset();
    this.view?.setVehicle(vehicle);
    this.dirty = true;
  }

  update(time: number, delta: number): void {
    const light = this.isLight();
    const spinning = this.orbit.advance(delta, this.motionPreference.matches);
    if (this.dirty || this.light !== light || (spinning && time >= this.nextDraw)) {
      this.light = light;
      this.draw();
      this.nextDraw = time + MOTION_STEP_MS;
    }
  }

  private fitStage(): void {
    const { width, height } = this.scale;
    const scale = Math.max(width / SHOWROOM_WIDTH, height / SHOWROOM_HEIGHT);
    const centerY = Math.max(height / 2, (SHOWROOM_HEIGHT / 2 - 8 * SHOWROOM_DENSITY) * scale);
    this.sceneImage.setPosition(width / 2, centerY).setScale(scale);
  }

  private draw(): void {
    this.dirty = false;
    if (this.view?.draw(this.texture.context, this.light, this.orbit.yaw, this.orbit.zoom)) this.texture.refresh();
  }
}
