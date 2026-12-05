import type { VehicleSpec } from '../types';
import { paintShowroom, pixelEllipse } from './ShowroomArt';
import { createShowroomCar } from './ShowroomCar';
import { SHOWROOM_DENSITY, SHOWROOM_HEIGHT, SHOWROOM_WIDTH, showroomDeck, showroomProfile, showroomProjection, wheelContacts } from './ShowroomGeometry';
import { ShowroomRaster } from './ShowroomRaster';
import { showroom3D } from './Showroom3D';

const MIRROR_DENSITY = .5;
// Crop the empty room above and below the compact turntable without changing its camera.
const CARD_TOP = 228;
const CARD_HEIGHT = 504;

function layer(density = 1): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas');
  canvas.width = SHOWROOM_WIDTH * density;
  canvas.height = SHOWROOM_HEIGHT * density;
  return canvas.getContext('2d')!;
}

export class ShowroomView {
  private readonly art = layer();
  private readonly car = layer();
  private readonly mirror = layer(MIRROR_DENSITY);
  private readonly raster = new ShowroomRaster(this.car);
  private readonly mirrorRaster = new ShowroomRaster(this.mirror, MIRROR_DENSITY);
  private readonly models = new Map<VehicleSpec, ReturnType<typeof createShowroomCar>>();
  private vehicle!: VehicleSpec;
  private mesh!: ReturnType<typeof createShowroomCar>;
  private contacts!: ReturnType<typeof wheelContacts>;
  private poseMesh?: ReturnType<typeof createShowroomCar>;
  private poseYaw?: number;
  private artZoom?: number;
  private light?: boolean;
  private modelDirty = false;
  private rendered3D = false;
  private unsub3D?: () => void;

  constructor(vehicle: VehicleSpec, private readonly compact = false, onModelReady?: () => void) {
    if (onModelReady) {
      this.unsub3D = showroom3D.onReady(() => {
        this.modelDirty = true;
        onModelReady();
      });
    }
    this.setVehicle(vehicle);
  }

  setVehicle(vehicle: VehicleSpec): void {
    this.vehicle = vehicle;
    showroom3D.preload(vehicle.id);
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
    this.modelDirty = true;
    this.rendered3D = false;
  }

  fitCanvas(canvas: HTMLCanvasElement): void {
    canvas.width = SHOWROOM_WIDTH;
    canvas.height = this.compact ? CARD_HEIGHT : SHOWROOM_HEIGHT;
  }

  draw(ctx: CanvasRenderingContext2D, light: boolean, yaw: number, zoom: number): boolean {
    const zoomChanged = this.artZoom !== zoom;
    const artChanged = zoomChanged || this.light !== light;
    const poseChanged = zoomChanged || this.poseMesh !== this.mesh || this.poseYaw !== yaw;
    const upgradeTo3D = !this.rendered3D && showroom3D.hasModel(this.vehicle.id);
    if (!artChanged && !poseChanged && !this.modelDirty && !upgradeTo3D) return false;
    this.modelDirty = false;

    if (artChanged) {
      if (this.compact) this.art.clearRect(0, 0, SHOWROOM_WIDTH, SHOWROOM_HEIGHT);
      paintShowroom(this.art, light, zoom, !this.compact);
      this.light = light;
      this.artZoom = zoom;
    }

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (this.compact) {
      ctx.clearRect(0, 0, SHOWROOM_WIDTH, CARD_HEIGHT);
      ctx.translate(0, -CARD_TOP);
    }
    ctx.drawImage(this.art.canvas, 0, 0);

    // Prefer real-time Three.js PBR GLB rendering in the browser; fall back to software raster while loading or in headless tests.
    if (showroom3D.render(ctx, this.vehicle, light, yaw, zoom)) {
      this.poseMesh = this.mesh;
      this.poseYaw = yaw;
      this.rendered3D = true;
      ctx.restore();
      return true;
    }
    this.rendered3D = false;

    if (poseChanged) {
      this.mirrorRaster.draw(this.mirror, this.mesh, yaw, true, zoom);
      this.raster.draw(this.car, this.mesh, yaw, false, zoom);
      this.poseMesh = this.mesh;
      this.poseYaw = yaw;
    }

    const { x, y, rx, ry } = showroomDeck(zoom);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, rx - 4 * SHOWROOM_DENSITY, ry - 3 * SHOWROOM_DENSITY, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = light ? .10 : .085;
    ctx.drawImage(this.mirror.canvas, 0, 0, SHOWROOM_WIDTH, SHOWROOM_HEIGHT);
    ctx.restore();

    const project = showroomProjection(yaw, 1, zoom);
    // The underbody shades the ground between the tire patches.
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
    const shadowScale = SHOWROOM_DENSITY * zoom;
    for (const contact of this.contacts) {
      const point = project(contact);
      pixelEllipse(ctx, point.x, point.y + shadowScale, 11 * shadowScale, 4 * shadowScale, '#18263077');
      pixelEllipse(ctx, point.x, point.y, 7 * shadowScale, 2 * shadowScale, '#182630bf');
    }
    ctx.drawImage(this.car.canvas, 0, 0);
    ctx.restore();
    return true;
  }

  dispose(): void {
    this.unsub3D?.();
    this.unsub3D = undefined;
    for (const { canvas } of [this.art, this.car, this.mirror]) canvas.width = canvas.height = 0;
    this.models.clear();
  }
}
