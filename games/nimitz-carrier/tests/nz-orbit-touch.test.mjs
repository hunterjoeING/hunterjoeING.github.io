import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { CAMERA_PRESETS } from '../nz-data.js';
import {
  attachHotspotDragHandoff,
  clampOrbitTarget,
  computeSafeMaxPolarAngle,
  hardenOrbitControls
} from '../nz-orbit-touch.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

class MiniEventTarget {
  constructor() {
    this._listeners = new Map();
    this._captured = new Set();
  }
  addEventListener(type, fn, capture = false) {
    const key = `${type}:${capture ? 'c' : 'b'}`;
    if (!this._listeners.has(key)) this._listeners.set(key, []);
    const arr = this._listeners.get(key);
    if (!arr.includes(fn)) arr.push(fn);
  }
  removeEventListener(type, fn, capture = false) {
    const key = `${type}:${capture ? 'c' : 'b'}`;
    const arr = this._listeners.get(key);
    if (!arr) return;
    const idx = arr.indexOf(fn);
    if (idx !== -1) arr.splice(idx, 1);
  }
  dispatchEvent(evt) {
    const cList = (this._listeners.get(`${evt.type}:c`) || []).slice();
    const bList = (this._listeners.get(`${evt.type}:b`) || []).slice();
    let stoppedImmediate = false;
    evt.preventDefault = evt.preventDefault || (() => { evt.defaultPrevented = true; });
    evt.stopImmediatePropagation = () => { stoppedImmediate = true; };
    for (const fn of cList) {
      fn(evt);
      if (stoppedImmediate) return !evt.defaultPrevented;
    }
    for (const fn of bList) {
      fn(evt);
      if (stoppedImmediate) return !evt.defaultPrevented;
    }
    return !evt.defaultPrevented;
  }
  setPointerCapture(id) {
    this._captured.add(id);
  }
  hasPointerCapture(id) {
    return this._captured.has(id);
  }
  releasePointerCapture(id) {
    // Match real Chrome/Android behavior: throws NotFoundError if pointer is not captured!
    if (!this._captured.has(id)) {
      const err = new Error(`No active pointer with id ${id}`);
      err.name = 'NotFoundError';
      throw err;
    }
    this._captured.delete(id);
  }
}

/**
 * Minimal faithful reproduction of Three.js r170 OrbitControls pointer tracking
 * (including the unguarded releasePointerCapture bug when fingers lift out of order).
 */
function createMockOrbitControls(canvas) {
  const controls = {
    enabled: true,
    state: -1, // NONE
    _pointers: [],
    _pointerPositions: {},
    moveEvents: 0,
    rotateEvents: 0,
    _onPointerDown(e) {
      if (!controls.enabled) return;
      if (controls._pointers.length === 0) {
        canvas.setPointerCapture(e.pointerId);
        canvas.addEventListener('pointermove', controls._onPointerMove);
        canvas.addEventListener('pointerup', controls._onPointerUp);
      }
      if (controls._pointers.includes(e.pointerId)) return;
      controls._pointers.push(e.pointerId);
      if (e.pointerType === 'touch') {
        controls._pointerPositions[e.pointerId] = { x: e.pageX, y: e.pageY };
        if (controls._pointers.length === 1) controls.state = 3; // TOUCH_ROTATE
        else if (controls._pointers.length === 2) controls.state = 5; // TOUCH_DOLLY_PAN
        else controls.state = -1;
      } else {
        controls.state = 0; // ROTATE
      }
    },
    _onPointerMove(e) {
      if (!controls.enabled) return;
      controls.moveEvents++;
      if (controls.state === 3 || controls.state === 0) {
        controls.rotateEvents++;
      }
    },
    _onPointerUp(e) {
      delete controls._pointerPositions[e.pointerId];
      const idx = controls._pointers.indexOf(e.pointerId);
      if (idx !== -1) controls._pointers.splice(idx, 1);
      if (controls._pointers.length === 0) {
        // Deliberately unguarded just like Three.js r170 OrbitControls!
        canvas.releasePointerCapture(e.pointerId);
        canvas.removeEventListener('pointermove', controls._onPointerMove);
        canvas.removeEventListener('pointerup', controls._onPointerUp);
        controls.state = -1;
      } else if (controls._pointers.length === 1) {
        const remId = controls._pointers[0];
        const pos = controls._pointerPositions[remId];
        // Deliberately dereferences pos.x just like Three.js r170 OrbitControls!
        if (typeof pos.x !== 'number') throw new TypeError('Missing pointer position');
        controls.state = 3;
      }
    }
  };
  canvas.addEventListener('pointerdown', controls._onPointerDown);
  canvas.addEventListener('pointercancel', controls._onPointerUp);
  return controls;
}

test('computeSafeMaxPolarAngle allows low-angle tilt while keeping camera above ocean waves for all 9 presets', () => {
  for (const p of CAMERA_PRESETS) {
    const dx = p.position[0] - p.target[0];
    const dy = p.position[1] - p.target[1];
    const dz = p.position[2] - p.target[2];
    const dist = Math.hypot(dx, dy, dz);
    const maxPolar = computeSafeMaxPolarAngle(p.target[1], dist, 3.2, Math.PI * 0.60);

    assert.ok(dist >= 5.5, `Preset ${p.id} distance (${dist.toFixed(2)} m) must exceed Explainer minDistance 5.5 m`);
    const lowestCamY = p.target[1] + dist * Math.cos(maxPolar);
    assert.ok(
      lowestCamY >= 3.19,
      `Preset ${p.id} lowestCamY (${lowestCamY.toFixed(2)} m) must remain cleanly above waves`
    );
    // Presets with target well above sea level (e.g. hangar, meatball, island, ciws) must allow tilting past 90°
    if (p.target[1] >= 15) {
      assert.ok(
        maxPolar > Math.PI * 0.5,
        `Preset ${p.id} should permit horizontal/upward tilt beyond 90° (got ${(maxPolar * 180 / Math.PI).toFixed(1)}°)`
      );
    }
  }
});

test('clampOrbitTarget keeps panned target inside carrier bounds', () => {
  const t = clampOrbitTarget({ x: 999, y: -50, z: -400 });
  assert.deepEqual(t, { x: 240, y: 2.0, z: -180 });
});

test('hardenOrbitControls prevents NotFoundError when lifting finger 1 before finger 2 after pinch-zoom', () => {
  const canvas = new MiniEventTarget();
  const win = new MiniEventTarget();
  const doc = new MiniEventTarget();
  doc.hidden = false;

  const controls = createMockOrbitControls(canvas);
  const guard = hardenOrbitControls(controls, canvas, { win, doc });

  // Finger 1 down
  canvas.dispatchEvent({ type: 'pointerdown', pointerId: 10, pointerType: 'touch', isPrimary: true, pageX: 100, pageY: 200 });
  // Finger 2 down (pinch)
  canvas.dispatchEvent({ type: 'pointerdown', pointerId: 11, pointerType: 'touch', isPrimary: false, pageX: 220, pageY: 240 });
  assert.equal(controls._pointers.length, 2);
  assert.equal(controls.state, 5); // TOUCH_DOLLY_PAN
  // Both fingers should be captured so lifting finger 1 keeps finger 2 tracked
  assert.equal(canvas.hasPointerCapture(10), true);
  assert.equal(canvas.hasPointerCapture(11), true);

  // Lift finger 1 FIRST, then finger 2 SECOND (triggers NotFoundError in unhardened Three.js r170!)
  assert.doesNotThrow(() => {
    canvas.dispatchEvent({ type: 'pointerup', pointerId: 10, pointerType: 'touch', pageX: 100, pageY: 200 });
    canvas.dispatchEvent({ type: 'pointerup', pointerId: 11, pointerType: 'touch', pageX: 220, pageY: 240 });
  });
  assert.deepEqual(controls._pointers, []);
  assert.equal(controls.state, -1);

  // Subsequent 1-finger drag must immediately enter TOUCH_ROTATE
  canvas.dispatchEvent({ type: 'pointerdown', pointerId: 12, pointerType: 'touch', isPrimary: true, pageX: 150, pageY: 300 });
  assert.equal(controls.state, 3);
  guard.dispose();
});

test('hardenOrbitControls purges stale ghost pointers on fresh primary touch, window pointerup, lostpointercapture, blur & hidden', () => {
  const canvas = new MiniEventTarget();
  const win = new MiniEventTarget();
  const doc = new MiniEventTarget();
  doc.hidden = false;

  const controls = createMockOrbitControls(canvas);
  const guard = hardenOrbitControls(controls, canvas, { win, doc });

  // Inject a stale ghost pointer left over from a dropped OS gesture
  controls._pointers.push(99);
  controls._pointerPositions[99] = { x: 50, y: 50 };
  controls.state = 3;

  // Fresh 1-finger touch (isPrimary: true) must purge stale [99] BEFORE OrbitControls runs
  canvas.dispatchEvent({ type: 'pointerdown', pointerId: 100, pointerType: 'touch', isPrimary: true, pageX: 180, pageY: 280 });
  assert.deepEqual(controls._pointers, [100]);
  assert.equal(controls.state, 3); // TOUCH_ROTATE, NOT 2-finger TOUCH_DOLLY_PAN!

  // Pointer ends off-canvas -> caught by window pointerup
  win.dispatchEvent({ type: 'pointerup', pointerId: 100, pointerType: 'touch', pageX: 180, pageY: 280 });
  assert.deepEqual(controls._pointers, []);
  assert.equal(controls.state, -1);

  // Lost pointer capture without pointerup -> cleaned up
  canvas.dispatchEvent({ type: 'pointerdown', pointerId: 101, pointerType: 'touch', isPrimary: true, pageX: 180, pageY: 280 });
  canvas._captured.delete(101);
  canvas.dispatchEvent({ type: 'lostpointercapture', pointerId: 101, pointerType: 'touch' });
  assert.deepEqual(controls._pointers, []);
  assert.equal(controls.state, -1);

  // Visibility hidden (Android tab/app switch) -> cleaned up
  canvas.dispatchEvent({ type: 'pointerdown', pointerId: 102, pointerType: 'touch', isPrimary: true, pageX: 180, pageY: 280 });
  doc.hidden = true;
  doc.dispatchEvent({ type: 'visibilitychange' });
  assert.deepEqual(controls._pointers, []);
  assert.equal(controls.state, -1);

  guard.dispose();
});

test('attachHotspotDragHandoff preserves short tap click while handing off >=6px drag cleanly to OrbitControls', () => {
  const canvas = new MiniEventTarget();
  const win = new MiniEventTarget();
  const pin = new MiniEventTarget();
  const controls = createMockOrbitControls(canvas);
  hardenOrbitControls(controls, canvas, { win });

  let clicks = 0;
  let now = 1000;
  const detach = attachHotspotDragHandoff(pin, canvas, controls, { win, dragThresholdPx: 6, now: () => now });
  pin.addEventListener('click', () => { clicks++; });

  // 1. Short tap (3px jitter): must NOT trigger OrbitControls, must allow click!
  pin.dispatchEvent({ type: 'pointerdown', pointerId: 20, pointerType: 'touch', isPrimary: true, clientX: 100, clientY: 200 });
  win.dispatchEvent({ type: 'pointermove', pointerId: 20, pointerType: 'touch', clientX: 102, clientY: 202 });
  win.dispatchEvent({ type: 'pointerup', pointerId: 20, pointerType: 'touch', clientX: 102, clientY: 202 });
  pin.dispatchEvent({ type: 'click' });
  assert.equal(clicks, 1);
  assert.equal(controls.rotateEvents, 0);

  // 2. Drag (>= 6px): must hand off to canvas, rotate camera, and suppress click on release!
  now = 2000;
  pin.dispatchEvent({ type: 'pointerdown', pointerId: 21, pointerType: 'touch', isPrimary: true, clientX: 100, clientY: 200 });
  win.dispatchEvent({ type: 'pointermove', pointerId: 21, pointerType: 'touch', clientX: 125, clientY: 210 });
  assert.equal(controls.state, 3); // TOUCH_ROTATE engaged!
  assert.ok(controls.rotateEvents >= 1, 'OrbitControls must receive drag movement');

  // Release pointer (captured by canvas -> arrives on canvas) and fire browser click on pin
  canvas.dispatchEvent({ type: 'pointerup', pointerId: 21, pointerType: 'touch', pageX: 125, pageY: 210 });
  now = 2050;
  pin.dispatchEvent({ type: 'click' });
  assert.equal(clicks, 1, 'Click must be suppressed after drag handoff');
  assert.equal(controls.state, -1);

  detach();
});

test('styles.css eliminates invisible hotspot dead zones, prevents pull-to-refresh overscroll, and protects CIWS banner', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'styles.css'), 'utf8');
  assert.match(css, /\.nz-label-layer:not\(\.is-visible\)\s+\.nz-label-pin\s*\{\s*pointer-events:\s*none;/);
  assert.match(css, /\.nz-label-pin\s*\{[\s\S]*touch-action:\s*none;[\s\S]*user-select:\s*none;/);
  assert.match(css, /overscroll-behavior:\s*none;/);
  assert.match(css, /\.nz-ciws-banner\s*\{[\s\S]*pointer-events:\s*none;/);
  assert.match(css, /\.nz-ciws-banner\.is-interactive\s*\{\s*pointer-events:\s*auto;/);
});
