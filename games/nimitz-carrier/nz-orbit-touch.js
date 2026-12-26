// USS Nimitz (CVN-68) – Robust Android / Multi-Touch OrbitControls Hardening & Hotspot Drag Handoff
// Fixes:
//  1. Three.js r170 OrbitControls NotFoundError on releasePointerCapture when lifting finger 1 before finger 2
//     or receiving pointercancel/lostpointercapture on Android Chrome & Safari.
//  2. Stale pointer IDs stuck in controls._pointers breaking 1-finger orbit after pinch-zoom or OS gestures.
//  3. Touching/dragging on 3D hotspot pills (.nz-label-pin) blocking 1-finger camera rotation.
//  4. Dynamic ocean-floor maxPolarAngle & orbit target clamping so vertical tilt works smoothly across all views.

const STATE_NONE = -1;

export const DEFAULT_TARGET_BOUNDS = Object.freeze({
  minX: -240,
  maxX: 240,
  minY: 2.0,
  maxY: 85.0,
  minZ: -180,
  maxZ: 180
});

/**
 * Computes a dynamic maxPolarAngle that keeps the orbit camera cleanly above ocean waves
 * (camera.y >= minCamY) while allowing smooth vertical tilt down/up near the carrier
 * (instead of hitting an early artificial wall at 87.3° when target.y is high).
 */
export function computeSafeMaxPolarAngle(
  targetY,
  distance,
  minCamY = 3.2,
  maxAllowedPolar = Math.PI * 0.62
) {
  const safeDist = Math.max(0.5, Number.isFinite(distance) ? distance : 1);
  const safeTargetY = Number.isFinite(targetY) ? targetY : 20;
  const cosLimit = Math.max(-0.98, Math.min(0.98, (minCamY - safeTargetY) / safeDist));
  const safeMaxPolar = Math.acos(cosLimit);
  return Math.max(0.25, Math.min(maxAllowedPolar, safeMaxPolar));
}

/**
 * Keeps the OrbitControls pivot within sensible carrier bounds so stray 2-finger pans
 * cannot lose the ship or push the pivot below the ocean floor.
 */
export function clampOrbitTarget(target, bounds = DEFAULT_TARGET_BOUNDS) {
  if (!target) return target;
  target.x = Math.max(bounds.minX, Math.min(bounds.maxX, target.x));
  target.y = Math.max(bounds.minY, Math.min(bounds.maxY, target.y));
  target.z = Math.max(bounds.minZ, Math.min(bounds.maxZ, target.z));
  return target;
}

function getSafePointerEventCtor(win) {
  if (win && typeof win.PointerEvent === 'function') return win.PointerEvent;
  if (typeof PointerEvent === 'function') return PointerEvent;
  return null;
}

function createForwardedPointerEvent(type, clientX, clientY, sourceEvt, meta, win) {
  const Ctor = getSafePointerEventCtor(win);
  const scrollX = (win && typeof win.scrollX === 'number') ? win.scrollX : 0;
  const scrollY = (win && typeof win.scrollY === 'number') ? win.scrollY : 0;
  const pageX = clientX + scrollX;
  const pageY = clientY + scrollY;

  const init = {
    bubbles: false,
    cancelable: true,
    pointerId: meta.pointerId,
    pointerType: meta.pointerType || sourceEvt?.pointerType || 'touch',
    isPrimary: meta.isPrimary !== undefined ? meta.isPrimary : Boolean(sourceEvt?.isPrimary),
    button: type === 'pointermove' ? -1 : (meta.button ?? 0),
    buttons: (type === 'pointerup' || type === 'pointercancel') ? 0 : (meta.buttons || 1),
    clientX,
    clientY,
    screenX: sourceEvt?.screenX ?? clientX,
    screenY: sourceEvt?.screenY ?? clientY,
    ctrlKey: Boolean(sourceEvt?.ctrlKey),
    shiftKey: Boolean(sourceEvt?.shiftKey),
    altKey: Boolean(sourceEvt?.altKey),
    metaKey: Boolean(sourceEvt?.metaKey)
  };

  let evt;
  if (Ctor) {
    evt = new Ctor(type, init);
    // Guard for synthetic environments where pageX/pageY may remain 0 despite clientX/clientY
    if (evt.pageX === 0 && pageX !== 0) {
      try {
        Object.defineProperty(evt, 'pageX', { value: pageX, configurable: true });
      } catch (_) {}
    }
    if (evt.pageY === 0 && pageY !== 0) {
      try {
        Object.defineProperty(evt, 'pageY', { value: pageY, configurable: true });
      } catch (_) {}
    }
  } else {
    evt = Object.assign({ type, pageX, pageY, preventDefault() {}, stopPropagation() {} }, init);
  }
  return evt;
}

/**
 * Hardens a Three.js OrbitControls instance against Android/mobile multi-touch pointer bugs:
 *  - Wraps setPointerCapture / releasePointerCapture safely on canvas so OrbitControls never throws
 *    NotFoundError when lifting fingers out of order or on pointercancel.
 *  - Captures every active touch pointer (including 2nd pinch finger) so lifting finger 1 first
 *    never leaves finger 2 uncaptured.
 *  - Purges stale ghost pointers in controls._pointers on fresh primary pointerdown, window
 *    pointerup/pointercancel, lostpointercapture, blur, and visibilitychange.
 */
export function hardenOrbitControls(controls, canvas, env = {}) {
  if (!controls || !canvas) {
    return { resetPointers() {}, dispose() {} };
  }

  const win = env.win || (typeof window !== 'undefined' ? window : null);
  const doc = env.doc || (typeof document !== 'undefined' ? document : null);

  const origSetCapture = typeof canvas.setPointerCapture === 'function'
    ? canvas.setPointerCapture.bind(canvas)
    : null;
  const origReleaseCapture = typeof canvas.releasePointerCapture === 'function'
    ? canvas.releasePointerCapture.bind(canvas)
    : null;
  const origHasCapture = typeof canvas.hasPointerCapture === 'function'
    ? canvas.hasPointerCapture.bind(canvas)
    : null;

  if (origSetCapture) {
    canvas.setPointerCapture = (pointerId) => {
      try {
        origSetCapture(pointerId);
      } catch (_) {}
    };
  }

  if (origReleaseCapture) {
    canvas.releasePointerCapture = (pointerId) => {
      try {
        if (origHasCapture && !origHasCapture(pointerId)) return;
        origReleaseCapture(pointerId);
      } catch (_) {}
    };
  }

  function hasTrackedPointer(pointerId) {
    return Array.isArray(controls._pointers) && controls._pointers.includes(pointerId);
  }

  function resetPointers() {
    const ids = Array.isArray(controls._pointers) ? controls._pointers.slice() : [];
    for (const id of ids) {
      try {
        if (origReleaseCapture && (!origHasCapture || origHasCapture(id))) {
          origReleaseCapture(id);
        }
      } catch (_) {}
    }
    if (Array.isArray(controls._pointers)) {
      controls._pointers.length = 0;
    }
    if (controls._pointerPositions && typeof controls._pointerPositions === 'object') {
      for (const key of Object.keys(controls._pointerPositions)) {
        delete controls._pointerPositions[key];
      }
    }
    if (typeof controls._onPointerMove === 'function') {
      canvas.removeEventListener('pointermove', controls._onPointerMove);
    }
    if (typeof controls._onPointerUp === 'function') {
      canvas.removeEventListener('pointerup', controls._onPointerUp);
    }
    if (typeof controls.state === 'number') {
      controls.state = STATE_NONE;
    }
  }

  function safelyEndTrackedPointer(e) {
    if (!hasTrackedPointer(e.pointerId)) return;
    // Guard against Three.js r170 onPointerUp case 1 crashing if the remaining pointer lacks a recorded position
    if (Array.isArray(controls._pointers) && controls._pointers.length === 2 && controls._pointerPositions) {
      const otherId = controls._pointers[0] === e.pointerId ? controls._pointers[1] : controls._pointers[0];
      if (!controls._pointerPositions[otherId]) {
        resetPointers();
        return;
      }
    }
    try {
      if (typeof controls._onPointerUp === 'function') {
        controls._onPointerUp(e);
      } else {
        resetPointers();
      }
    } catch (_) {
      resetPointers();
    }
  }

  // Capture phase runs BEFORE OrbitControls._onPointerDown (bubble phase)
  const onCanvasPointerDownCapture = (e) => {
    if (!controls.enabled) return;
    // Per W3C Pointer Events §9.1, a primary pointerdown only occurs when no prior touch pointers are active.
    // Any remaining entry in controls._pointers is therefore a stale ghost pointer and must be purged.
    if (
      e.isPrimary &&
      Array.isArray(controls._pointers) &&
      controls._pointers.length > 0 &&
      !controls._pointers.includes(e.pointerId)
    ) {
      resetPointers();
    }
    // Capture secondary touch pointers too so lifting finger 1 before finger 2 keeps finger 2 tracked cleanly.
    if (e.pointerType === 'touch' && origSetCapture && Array.isArray(controls._pointers) && controls._pointers.length > 0) {
      try {
        origSetCapture(e.pointerId);
      } catch (_) {}
    }
  };

  const onCanvasLostPointerCapture = (e) => {
    safelyEndTrackedPointer(e);
  };

  const onWindowPointerEnd = (e) => {
    safelyEndTrackedPointer(e);
  };

  const onWindowBlur = () => {
    resetPointers();
  };

  const onVisibilityChange = () => {
    if (doc && doc.hidden) {
      resetPointers();
    }
  };

  canvas.addEventListener('pointerdown', onCanvasPointerDownCapture, true);
  canvas.addEventListener('lostpointercapture', onCanvasLostPointerCapture);
  win?.addEventListener('pointerup', onWindowPointerEnd);
  win?.addEventListener('pointercancel', onWindowPointerEnd);
  win?.addEventListener('blur', onWindowBlur);
  doc?.addEventListener('visibilitychange', onVisibilityChange);

  function dispose() {
    resetPointers();
    canvas.removeEventListener('pointerdown', onCanvasPointerDownCapture, true);
    canvas.removeEventListener('lostpointercapture', onCanvasLostPointerCapture);
    win?.removeEventListener('pointerup', onWindowPointerEnd);
    win?.removeEventListener('pointercancel', onWindowPointerEnd);
    win?.removeEventListener('blur', onWindowBlur);
    doc?.removeEventListener('visibilitychange', onVisibilityChange);
    if (origSetCapture) canvas.setPointerCapture = origSetCapture;
    if (origReleaseCapture) canvas.releasePointerCapture = origReleaseCapture;
  }

  return { resetPointers, dispose };
}

/**
 * Allows 3D hotspot pill buttons (.nz-label-pin) to stay tappable for focusing a subsystem
 * while seamlessly handing off drag gestures (>= dragThresholdPx) to the 3D canvas / OrbitControls.
 * Prevents dead spots over the carrier when rotating with one finger on mobile or desktop.
 */
export function attachHotspotDragHandoff(pinEl, canvas, controls, options = {}) {
  if (!pinEl || !canvas || !controls) return () => {};

  const win = options.win || (typeof window !== 'undefined' ? window : null);
  const threshold = Number.isFinite(options.dragThresholdPx) ? options.dragThresholdPx : 6;
  const nowFn = options.now || (() => (typeof performance !== 'undefined' ? performance.now() : Date.now()));

  let pending = null;
  let suppressClickUntil = 0;

  function cleanupWindowListeners() {
    if (!win) return;
    win.removeEventListener('pointermove', onWindowPointerMove);
    win.removeEventListener('pointerup', onWindowPointerEnd);
    win.removeEventListener('pointercancel', onWindowPointerEnd);
  }

  function handOffToCanvas(curEvt) {
    if (!pending) return;
    const meta = pending;
    meta.handedOff = true;
    suppressClickUntil = nowFn() + 450;

    const downEvt = createForwardedPointerEvent('pointerdown', meta.startX, meta.startY, curEvt, meta, win);
    canvas.dispatchEvent(downEvt);

    if (curEvt && (curEvt.clientX !== meta.startX || curEvt.clientY !== meta.startY)) {
      const moveEvt = createForwardedPointerEvent('pointermove', curEvt.clientX, curEvt.clientY, curEvt, meta, win);
      canvas.dispatchEvent(moveEvt);
    }

    const captured = typeof canvas.hasPointerCapture === 'function'
      ? (() => { try { return canvas.hasPointerCapture(meta.pointerId); } catch (_) { return false; } })()
      : false;

    if (captured) {
      // Native browser pointer capture is now routing all further moves/up directly to canvas
      pending = null;
      cleanupWindowListeners();
    } else {
      // Keep forwarding from window until pointerup/pointercancel in environments where capture was not granted
      meta.manualForward = true;
    }
  }

  function onWindowPointerMove(e) {
    if (!pending || e.pointerId !== pending.pointerId) return;
    if (pending.manualForward) {
      const moveEvt = createForwardedPointerEvent('pointermove', e.clientX, e.clientY, e, pending, win);
      canvas.dispatchEvent(moveEvt);
      return;
    }
    const dist = Math.hypot(e.clientX - pending.startX, e.clientY - pending.startY);
    if (dist >= threshold) {
      handOffToCanvas(e);
    }
  }

  function onWindowPointerEnd(e) {
    if (!pending || e.pointerId !== pending.pointerId) return;
    if (pending.manualForward) {
      const endType = e.type === 'pointercancel' ? 'pointercancel' : 'pointerup';
      const endEvt = createForwardedPointerEvent(endType, e.clientX, e.clientY, e, pending, win);
      canvas.dispatchEvent(endEvt);
      suppressClickUntil = nowFn() + 450;
    }
    pending = null;
    cleanupWindowListeners();
  }

  function onPinPointerDown(e) {
    if (!controls.enabled) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const meta = {
      pointerId: e.pointerId,
      pointerType: e.pointerType || 'touch',
      isPrimary: Boolean(e.isPrimary),
      button: e.button ?? 0,
      buttons: e.buttons || 1,
      startX: e.clientX,
      startY: e.clientY,
      handedOff: false,
      manualForward: false
    };

    // If a finger is already orbiting on canvas, immediately hand off a 2nd finger landing on a pin for pinch-zoom
    if (Array.isArray(controls._pointers) && controls._pointers.length > 0) {
      pending = meta;
      if (win) {
        win.addEventListener('pointermove', onWindowPointerMove);
        win.addEventListener('pointerup', onWindowPointerEnd);
        win.addEventListener('pointercancel', onWindowPointerEnd);
      }
      handOffToCanvas(e);
      return;
    }

    pending = meta;
    if (win) {
      win.addEventListener('pointermove', onWindowPointerMove);
      win.addEventListener('pointerup', onWindowPointerEnd);
      win.addEventListener('pointercancel', onWindowPointerEnd);
    }
  }

  function onPinClickCapture(e) {
    if (nowFn() < suppressClickUntil) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }

  pinEl.addEventListener('pointerdown', onPinPointerDown);
  pinEl.addEventListener('click', onPinClickCapture, true);

  return function detach() {
    pending = null;
    cleanupWindowListeners();
    pinEl.removeEventListener('pointerdown', onPinPointerDown);
    pinEl.removeEventListener('click', onPinClickCapture, true);
  };
}
