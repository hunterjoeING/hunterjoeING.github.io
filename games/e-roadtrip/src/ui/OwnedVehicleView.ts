import type { VehicleSpec } from '../types';
import { ShowroomOrbit } from '../phaser/ShowroomOrbit';
import { ShowroomView } from '../phaser/ShowroomView';

export class OwnedVehicleView {
  private readonly canvas = document.createElement('canvas');
  private readonly ctx = this.canvas.getContext('2d')!;
  private readonly orbit = new ShowroomOrbit();
  private readonly view: ShowroomView;
  private readonly listeners = new AbortController();
  private readonly unbind: (() => void) | undefined;
  private frame?: number;

  constructor(private vehicle: VehicleSpec) {
    this.view = new ShowroomView(vehicle, true, this.requestDraw);
    this.view.fitCanvas(this.canvas);
    this.unbind = this.orbit.bind(this.canvas, this.requestDraw);
    window.addEventListener('arcade:theme-changed', this.requestDraw, { signal: this.listeners.signal });
  }

  mount(slot: HTMLElement, vehicle: VehicleSpec): void {
    if (vehicle !== this.vehicle) {
      this.vehicle = vehicle;
      this.orbit.reset();
      this.view.setVehicle(vehicle);
    }
    this.canvas.setAttribute('aria-label', `3D-Ansicht: ${vehicle.name}`);
    slot.append(this.canvas);
    this.draw();
  }

  detach(): void {
    this.orbit.cancelGesture(this.canvas);
    this.canvas.remove();
    if (this.frame !== undefined) window.cancelAnimationFrame(this.frame);
    this.frame = undefined;
  }

  dispose(): void {
    this.detach();
    this.unbind?.();
    this.listeners.abort();
    this.view.dispose();
  }

  private readonly requestDraw = (): void => {
    if (this.frame !== undefined || !this.canvas.getClientRects().length) return;
    this.frame = window.requestAnimationFrame(() => {
      this.frame = undefined;
      this.draw();
    });
  };

  private draw(): void {
    const light = document.documentElement.getAttribute('data-theme') !== 'dark';
    this.view.draw(this.ctx, light, this.orbit.yaw, this.orbit.zoom);
  }
}
