export const SHOWROOM_MIN_ZOOM = .86;
export const SHOWROOM_MAX_ZOOM = 1.14;
export const SHOWROOM_DEFAULT_ZOOM = 1;
const START_YAW = .62;
const DRAG_RADIANS_PER_PX = .012;
const ROTATION_RADIANS_PER_MS = .00027;
const PINCH_RESPONSE = .65;

export function clampShowroomZoom(zoom: number): number {
  return Math.min(SHOWROOM_MAX_ZOOM, Math.max(SHOWROOM_MIN_ZOOM, zoom));
}

/** Shared turntable pose and Pointer Events for the dealer and owned-car canvases. */
export class ShowroomOrbit {
  yaw: number;
  zoom = SHOWROOM_DEFAULT_ZOOM;
  private readonly pointers = new Map<number, PointerEvent>();

  constructor(private readonly fixedYaw?: number) {
    this.yaw = fixedYaw ?? START_YAW;
  }

  reset(): void {
    this.yaw = this.fixedYaw ?? START_YAW;
    this.zoom = SHOWROOM_DEFAULT_ZOOM;
  }

  advance(delta: number, reduceMotion: boolean): boolean {
    if (this.fixedYaw !== undefined || reduceMotion || this.pointers.size || delta <= 0) return false;
    this.yaw = (this.yaw + Math.min(delta, 100) * ROTATION_RADIANS_PER_MS) % (Math.PI * 2);
    return true;
  }

  bind(canvas: HTMLCanvasElement, onChange: () => void): (() => void) | undefined {
    if (this.fixedYaw !== undefined) return;
    const listeners = new AbortController();
    const { signal } = listeners;
    canvas.classList.add('showroom-orbit');

    canvas.addEventListener('pointerdown', event => {
      if (event.button !== 0 || this.pointers.size >= 2) return;
      canvas.setPointerCapture(event.pointerId);
      this.pointers.set(event.pointerId, event);
    }, { signal });
    canvas.addEventListener('pointermove', event => {
      const previous = this.pointers.get(event.pointerId);
      if (!previous) return;
      const before = this.pinchSpan();
      this.pointers.set(event.pointerId, event);
      if (before !== undefined) {
        this.zoomBy((this.pinchSpan()! / before) ** PINCH_RESPONSE, onChange);
      } else if (event.clientX !== previous.clientX) {
        this.yaw = (this.yaw + (event.clientX - previous.clientX) * DRAG_RADIANS_PER_PX) % (Math.PI * 2);
        onChange();
      }
    }, { signal });
    const release = (event: PointerEvent) => { this.pointers.delete(event.pointerId); };
    canvas.addEventListener('pointerup', release, { signal });
    canvas.addEventListener('pointercancel', release, { signal });
    canvas.addEventListener('lostpointercapture', release, { signal });
    canvas.addEventListener('wheel', event => {
      event.preventDefault();
      const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? canvas.clientHeight : 1);
      this.zoomBy(Math.exp(-pixels * .0009), onChange);
    }, { signal, passive: false });

    return () => {
      listeners.abort();
      canvas.classList.remove('showroom-orbit');
      this.cancelGesture(canvas);
    };
  }

  cancelGesture(canvas: HTMLCanvasElement): void {
    for (const id of this.pointers.keys()) {
      if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    }
    this.pointers.clear();
  }

  private pinchSpan(): number | undefined {
    if (this.pointers.size !== 2) return;
    const [a, b] = this.pointers.values();
    return Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY));
  }

  private zoomBy(factor: number, onChange: () => void): void {
    const zoom = clampShowroomZoom(this.zoom * factor);
    if (zoom === this.zoom) return;
    this.zoom = zoom;
    onChange();
  }
}
