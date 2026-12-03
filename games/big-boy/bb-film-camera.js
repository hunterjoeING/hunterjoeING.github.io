import { MathUtils, Spherical, Vector3 } from 'three';

export const filmLimits = { yaw: 0.41, pitch: 0.2, pan: 0.12, logZoom: 0.26 };
export function constrainFilmOffset(offset) {
  for (const [key, limit] of Object.entries(filmLimits)) {
    const axes = key === 'pan' ? ['panX', 'panY'] : [key];
    for (const axis of axes) offset[axis] = MathUtils.clamp(offset[axis], -limit, limit);
  }
  return offset;
}

// Apply the visitor's gesture only for the render exposure. The authored rail
// and its next interpolation always see their original eye and target.
export function filmCamera(canvas, camera, controls) {
  const offset = {},
    pointers = new Map(),
    polar = new Spherical();
  const originalEye = new Vector3(),
    originalAim = new Vector3(),
    delta = new Vector3(),
    pan = new Vector3();
  let active = false,
    applied = false;
  function reset() {
    for (const key of ['yaw', 'pitch', 'panX', 'panY', 'logZoom']) offset[key] = 0;
    for (const id of pointers.keys()) if (canvas.hasPointerCapture?.(id)) canvas.releasePointerCapture(id);
    pointers.clear();
  }
  reset();
  function gesture() {
    const [a, b] = pointers.values();
    return b ? [0.5 * (a.x + b.x), 0.5 * (a.y + b.y), Math.hypot(a.x - b.x, a.y - b.y)] : [a.x, a.y, 0];
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!active) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!active || !pointers.has(e.pointerId)) return;
    const before = gesture();
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const after = gesture();
    const dx = (after[0] - before[0]) / Math.max(1, canvas.clientWidth),
      dy = (after[1] - before[1]) / Math.max(1, canvas.clientHeight);
    if (pointers.size > 1 || e.buttons === 2 || e.shiftKey) {
      offset.panX -= dx;
      offset.panY += dy;
      if (before[2] > 1 && after[2] > 1) offset.logZoom += Math.log(before[2] / after[2]);
    } else {
      offset.yaw -= dx * 2.7;
      offset.pitch -= dy * 1.7;
    }
    constrainFilmOffset(offset);
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(event, (e) => pointers.delete(e.pointerId));
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!active) return;
      e.preventDefault();
      offset.logZoom += e.deltaY * 0.0012;
      constrainFilmOffset(offset);
    },
    { passive: false }
  );
  return {
    set(on) {
      active = on;
      reset();
    },
    get offset() {
      return { ...offset };
    },
    apply(dt, constrainEye) {
      if (!active) return;
      originalEye.copy(camera.position);
      originalAim.copy(controls.target);
      applied = true;
      delta.subVectors(camera.position, controls.target);
      polar.setFromVector3(delta);
      pan.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(offset.panX * polar.radius);
      pan.addScaledVector(delta.setFromMatrixColumn(camera.matrixWorld, 1), offset.panY * polar.radius);
      polar.theta += offset.yaw;
      polar.phi = MathUtils.clamp(polar.phi + offset.pitch, 0.08, Math.PI * 0.78);
      polar.radius *= Math.exp(offset.logZoom);
      controls.target.add(pan);
      camera.position.copy(controls.target).add(delta.setFromSpherical(polar));
      constrainEye?.(camera.position);
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
      if (!pointers.size) for (const k of Object.keys(offset)) offset[k] *= Math.exp(-dt * 1.7);
    },
    finish() {
      if (!applied) return;
      applied = false;
      camera.position.copy(originalEye);
      controls.target.copy(originalAim);
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }
  };
}
