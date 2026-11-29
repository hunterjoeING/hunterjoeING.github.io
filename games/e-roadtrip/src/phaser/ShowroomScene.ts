import * as Phaser from 'phaser';
import type { VehicleSpec } from '../types';
import { createShowroomCar } from './ShowroomCar';
import { paintShowroom, pixelEllipse } from './ShowroomArt';
import { showroomDeck, SHOWROOM_DENSITY, SHOWROOM_HEIGHT, SHOWROOM_WIDTH, showroomProfile, showroomProjection, wheelContacts } from './ShowroomGeometry';
import { ShowroomRaster } from './ShowroomRaster';

const TEXTURE = 'er-showroom';
const MIRROR_DENSITY = .5;
const ANGLE = .62;
const MOTION_STEP_MS = 48;

export class ShowroomScene extends Phaser.Scene {
  private art!: HTMLCanvasElement;
  private carLayer!: HTMLCanvasElement;
  private mirrorLayer!: HTMLCanvasElement;
  private mirrorRaster?: ShowroomRaster;
  private raster?: ShowroomRaster;
  private texture!: Phaser.Textures.CanvasTexture;
  private sceneImage!: Phaser.GameObjects.Image;
  private mesh!: ReturnType<typeof createShowroomCar>;
  private readonly models = new Map<VehicleSpec, ReturnType<typeof createShowroomCar>>();
  private poseMesh?: ReturnType<typeof createShowroomCar>;
  private poseYaw?: number;
  private vehicle!: VehicleSpec;
  private contacts!: ReturnType<typeof wheelContacts>;
  private isLight!: () => boolean;
  private light = false;
  private yaw = ANGLE;
  private fixedYaw?: number;
  private dirty = true;
  private nextDraw = 0;
  private reduceMotion = false;

  constructor() {
    super({ key: 'ShowroomScene' });
  }

  init(data: { vehicle: VehicleSpec; isLight: () => boolean; fixedYaw?: number }): void {
    this.vehicle = data.vehicle;
    this.isLight = data.isLight;
    this.fixedYaw = data.fixedYaw;
    this.yaw = this.fixedYaw ?? ANGLE;
    this.dirty = true;
    this.nextDraw = 0;
  }

  create(): void {
    this.reduceMotion = this.fixedYaw !== undefined || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.art = this.createLayer();
    this.carLayer = this.createLayer();
    this.mirrorLayer = this.createLayer(MIRROR_DENSITY);
    this.mirrorRaster = new ShowroomRaster(this.mirrorLayer.getContext('2d')!, MIRROR_DENSITY);
    this.raster = new ShowroomRaster(this.carLayer.getContext('2d')!);
    this.light = this.isLight();
    paintShowroom(this.art.getContext('2d')!, this.light);
    this.texture = this.textures.createCanvas(TEXTURE, SHOWROOM_WIDTH, SHOWROOM_HEIGHT)!;
    this.texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
    this.setVehicle(this.vehicle);
    this.sceneImage = this.add.image(0, 0, TEXTURE);
    this.fitStage();
    this.draw();

    this.scale.on('resize', this.fitStage, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.fitStage, this);
      this.raster = this.mirrorRaster = undefined;
      for (const layer of [this.art, this.carLayer, this.mirrorLayer]) layer.width = layer.height = 0;
      this.models.clear();
      this.poseMesh = undefined;
      this.sceneImage.destroy();
      this.textures.remove(TEXTURE);
    });
  }

  setVehicle(vehicle: VehicleSpec): void {
    this.vehicle = vehicle;
    let mesh = this.models.get(vehicle);
    if (!mesh) {
      mesh = createShowroomCar(vehicle);
      const oldest = this.models.keys().next().value;
      if (this.models.size >= 3 && oldest) this.models.delete(oldest);
    }
    this.models.delete(vehicle);
    this.models.set(vehicle, mesh);
    this.mesh = mesh;
    this.contacts = wheelContacts(showroomProfile(vehicle));
    this.yaw = this.fixedYaw ?? ANGLE;
    this.dirty = true;
  }

  update(time: number, delta: number): void {
    const light = this.isLight();
    if (this.light !== light) {
      this.light = light;
      paintShowroom(this.art.getContext('2d')!, light);
      this.dirty = true;
    }
    if (!this.reduceMotion) this.yaw += Math.min(delta, 100) * .00027;
    if (this.dirty || (!this.reduceMotion && time >= this.nextDraw)) {
      this.draw();
      this.nextDraw = time + MOTION_STEP_MS;
    }
  }

  private createLayer(density = 1): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = SHOWROOM_WIDTH * density;
    canvas.height = SHOWROOM_HEIGHT * density;
    return canvas;
  }

  private fitStage(): void {
    const { width, height } = this.scale;
    const scale = Math.max(width / SHOWROOM_WIDTH, height / SHOWROOM_HEIGHT);
    const centerY = Math.max(height / 2, (SHOWROOM_HEIGHT / 2 - 8 * SHOWROOM_DENSITY) * scale);
    this.sceneImage.setPosition(width / 2, centerY).setScale(scale);
  }

  private draw(): void {
    this.dirty = false;
    const ctx = this.texture.context;
    const car = this.carLayer.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.art, 0, 0);

    const { x, y, rx, ry } = showroomDeck();
    if (this.poseMesh !== this.mesh || this.poseYaw !== this.yaw) {
      this.mirrorRaster!.draw(this.mirrorLayer.getContext('2d')!, this.mesh, this.yaw, true);
      this.raster!.draw(car, this.mesh, this.yaw);
      this.poseMesh = this.mesh;
      this.poseYaw = this.yaw;
    }
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, rx - 4 * SHOWROOM_DENSITY, ry - 3 * SHOWROOM_DENSITY, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = this.light ? .10 : .085;
    ctx.drawImage(this.mirrorLayer, 0, 0, SHOWROOM_WIDTH, SHOWROOM_HEIGHT);
    ctx.restore();

    const project = showroomProjection(this.yaw);
    // The underbody shades the ground between the tire patches.
    // Contacts are ordered rear/front on each side of the car.
    ctx.beginPath();
    for (const [i, n] of [0, 1, 3, 2].entries()) {
      const [w, , z] = this.contacts[n];
      const point = project([w * 1.04, 0, z * 1.18]);
      if (i === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    }
    ctx.closePath();
    ctx.fillStyle = '#15263053';
    ctx.fill();
    for (const contact of this.contacts) {
      const point = project(contact);
      pixelEllipse(ctx, point.x, point.y + SHOWROOM_DENSITY, 11 * SHOWROOM_DENSITY, 4 * SHOWROOM_DENSITY, '#18263077');
      pixelEllipse(ctx, point.x, point.y, 7 * SHOWROOM_DENSITY, 2 * SHOWROOM_DENSITY, '#182630bf');
    }
    ctx.drawImage(this.carLayer, 0, 0);
    this.texture.refresh();
  }
}
