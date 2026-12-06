// Shared Android / Mobile Chrome WebGL Recovery & Safe CPU-Backed DataTexture Utility
// Prevents black surfaces & detail loss after tab/app switching on Android Chrome where Skia
// evicts offscreen 2D <canvas> backing stores and silently invalidates WebGLRenderTargets.

export function isMobileViewport() {
  if (typeof window === 'undefined') return false;
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (window.innerWidth <= 960 && ('ontouchstart' in window || (navigator?.maxTouchPoints || 0) > 0));
}

function downscaleCanvasIfNeeded(canvas, maxDim) {
  if (!canvas || !maxDim || maxDim <= 0) return canvas;
  const w = canvas.width || 0;
  const h = canvas.height || 0;
  if (w <= maxDim && h <= maxDim) return canvas;
  if (typeof document === 'undefined') return canvas;
  const scale = maxDim / Math.max(w, h);
  const nw = Math.max(1, Math.round(w * scale));
  const nh = Math.max(1, Math.round(h * scale));
  const out = document.createElement('canvas');
  out.width = nw;
  out.height = nh;
  const octx = out.getContext('2d');
  if (!octx) return canvas;
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(canvas, 0, 0, nw, nh);
  return out;
}

/**
 * Converts a drawn 2D <canvas> immediately into a CPU-heap-backed THREE.DataTexture (Uint8Array),
 * making procedural textures 100% immune to Android Chrome Skia 2D canvas eviction.
 *
 * CRITICAL: Defaults flipY = true (matching CanvasTexture!) and SRGBColorSpace for color maps
 * (use isDataMap: true or colorSpace: THREE.NoColorSpace for bump/roughness/normal maps).
 */
export function canvasToSafeDataTexture(THREE, canvas, options = {}) {
  const mobile = isMobileViewport();
  const maxDim = options.maxSize || (mobile ? (options.maxMobileSize || 1024) : (options.maxDesktopSize || 2048));
  const srcCanvas = downscaleCanvasIfNeeded(canvas, maxDim);

  const w = Math.max(1, Math.floor(srcCanvas?.width || 1));
  const h = Math.max(1, Math.floor(srcCanvas?.height || 1));

  let pixels = null;
  try {
    const ctx = srcCanvas && typeof srcCanvas.getContext === 'function'
      ? srcCanvas.getContext('2d', { willReadFrequently: true }) || srcCanvas.getContext('2d')
      : null;
    if (ctx && typeof ctx.getImageData === 'function') {
      const imgData = ctx.getImageData(0, 0, w, h);
      if (imgData && imgData.data && imgData.data.length === w * h * 4) {
        // Explicit copy into a standalone Uint8Array on the JS CPU heap
        pixels = new Uint8Array(imgData.data.buffer.slice(imgData.data.byteOffset, imgData.data.byteOffset + imgData.data.byteLength));
      }
    }
  } catch {
    pixels = null;
  }

  let tex;
  if (pixels && typeof THREE.DataTexture === 'function') {
    tex = new THREE.DataTexture(pixels, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  } else if (typeof THREE.DataTexture === 'function') {
    // Headless Node unit-test fallback (mocked canvas without getImageData)
    tex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
  } else {
    tex = new THREE.CanvasTexture(srcCanvas);
  }

  // Match CanvasTexture vertical orientation by default so markings, numbers & labels are never upside down!
  tex.flipY = options.flipY !== undefined ? options.flipY : true;

  if (THREE.SRGBColorSpace !== undefined || 'colorSpace' in tex) {
    if (options.colorSpace !== undefined) {
      tex.colorSpace = options.colorSpace;
    } else if (options.isDataMap) {
      tex.colorSpace = THREE.NoColorSpace;
    } else {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
  } else if (options.encoding !== undefined) {
    tex.encoding = options.encoding;
  }

  tex.wrapS = options.wrapS !== undefined ? options.wrapS : THREE.ClampToEdgeWrapping;
  tex.wrapT = options.wrapT !== undefined ? options.wrapT : THREE.ClampToEdgeWrapping;
  if (options.repeat && tex.repeat && typeof tex.repeat.set === 'function') {
    tex.repeat.set(options.repeat[0], options.repeat[1]);
  }
  if (options.offset && tex.offset && typeof tex.offset.set === 'function') {
    tex.offset.set(options.offset[0], options.offset[1]);
  }

  const genMipmaps = options.generateMipmaps !== undefined ? options.generateMipmaps : true;
  tex.generateMipmaps = genMipmaps;
  tex.minFilter = options.minFilter !== undefined
    ? options.minFilter
    : (genMipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter);
  tex.magFilter = options.magFilter !== undefined ? options.magFilter : THREE.LinearFilter;
  if (options.anisotropy !== undefined) {
    tex.anisotropy = options.anisotropy;
  }
  tex.unpackAlignment = 4;
  tex.userData = Object.assign(tex.userData || {}, { __safeDataTexture: true });
  tex.needsUpdate = true;
  return tex;
}

const MATERIAL_TEX_KEYS = [
  'map', 'bumpMap', 'normalMap', 'roughnessMap', 'metalnessMap',
  'emissiveMap', 'alphaMap', 'aoMap', 'displacementMap', 'lightMap',
  'specularMap', 'clearcoatMap', 'clearcoatRoughnessMap', 'clearcoatNormalMap'
];

function markTextureForReupload(tex, reason, seen) {
  if (!tex || seen.has(tex)) return;
  seen.add(tex);

  // Safe CPU-heap-backed DataTextures can ALWAYS be re-uploaded cleanly!
  if (tex.isDataTexture || tex.userData?.__safeDataTexture) {
    tex.needsUpdate = true;
    return;
  }

  // Dynamic CanvasTextures MUST be redrawn first if they registered a redraw hook;
  // NEVER blindly set needsUpdate = true on a potentially evicted Android 2D canvas!
  if (tex.isCanvasTexture) {
    if (typeof tex.userData?.__redrawOnResume === 'function') {
      try {
        tex.userData.__redrawOnResume(tex);
        tex.needsUpdate = true;
      } catch {
        // Ignore redraw error during transitional state
      }
    }
    return;
  }

  // Image/GLB textures: re-upload on full WebGL context restoration if image source is intact
  if (reason === 'contextrestored' && tex.image) {
    const img = tex.image;
    const intact = (typeof HTMLImageElement !== 'undefined' && img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0)
      || (typeof ImageBitmap !== 'undefined' && img instanceof ImageBitmap && img.width > 0)
      || (img && img.data && img.width > 0 && img.height > 0);
    if (intact) {
      tex.needsUpdate = true;
    }
  }
}

/**
 * Re-uploads safe CPU-backed DataTextures, reallocates shadow maps, and marks materials dirty.
 * Safe to invoke on both visibilitychange resume (even without context loss) and webglcontextrestored.
 */
export function refreshSceneWebGLResources(scene, reason = 'visibility') {
  if (!scene || typeof scene.traverse !== 'function') return;
  const seenTex = new Set();
  const seenMat = new Set();

  const processMaterial = (mat) => {
    if (!mat || seenMat.has(mat)) return;
    seenMat.add(mat);

    for (const key of MATERIAL_TEX_KEYS) {
      if (mat[key]) markTextureForReupload(mat[key], reason, seenTex);
    }

    if (mat.uniforms) {
      for (const u of Object.values(mat.uniforms)) {
        if (u && u.value && u.value.isTexture) {
          markTextureForReupload(u.value, reason, seenTex);
        }
      }
    }

    if (reason === 'contextrestored' || mat.isShaderMaterial) {
      mat.needsUpdate = true;
    }
  };

  scene.traverse((obj) => {
    if (obj.isLight && obj.shadow) {
      if (obj.shadow.map) {
        obj.shadow.map.dispose();
        obj.shadow.map = null;
      }
      if (obj.shadow.mapPass) {
        obj.shadow.mapPass.dispose();
        obj.shadow.mapPass = null;
      }
      obj.shadow.needsUpdate = true;
    }

    if (obj.material) {
      if (Array.isArray(obj.material)) {
        for (const m of obj.material) processMaterial(m);
      } else {
        processMaterial(obj.material);
      }
    }
  });
}

/**
 * Attaches full Android / Mobile Chrome lifecycle & WebGL context recovery to a Three.js renderer.
 * Handles:
 *  - visibilitychange (hidden -> pause; visible -> wait 2 rAF ticks -> rebuild shadows/PMREM/DataTextures -> render)
 *  - pageshow (bfcache / Android task switcher resume)
 *  - webglcontextlost (preventDefault + pause) & webglcontextrestored (full rebuild + resume)
 *  - 3-second grace period protecting adaptive FPS/DPR quality controllers from background spikes
 */
export function attachWebGLRecovery({
  renderer,
  scene,
  camera,
  getSize,
  getPixelRatio,
  onRebuildEnvironment,
  onRebuildComposer,
  onAfterRestore,
  onPause,
  onResume,
  renderFrame,
  gracePeriodSec = 3.0
}) {
  if (!renderer || !renderer.domElement || typeof window === 'undefined') {
    return {
      isPaused: () => false,
      isContextLost: () => false,
      isHidden: () => false,
      isInGracePeriod: () => false,
      clampDelta: (dt) => Math.min(Math.max(0, dt || 0), 0.05),
      recoverNow: () => {},
      dispose: () => {}
    };
  }

  let hidden = typeof document !== 'undefined' ? Boolean(document.hidden) : false;
  let contextLost = false;
  let graceUntil = 0;
  let pendingRaf1 = 0;
  let pendingRaf2 = 0;

  function armGracePeriod() {
    graceUntil = performance.now() + gracePeriodSec * 1000;
  }

  function cancelPendingRecovery() {
    if (pendingRaf1) { cancelAnimationFrame(pendingRaf1); pendingRaf1 = 0; }
    if (pendingRaf2) { cancelAnimationFrame(pendingRaf2); pendingRaf2 = 0; }
  }

  function executeRecovery(reason) {
    if (contextLost || hidden) return;
    armGracePeriod();

    // 1. Sync DPR & canvas/renderer dimensions cleanly
    try {
      if (typeof getPixelRatio === 'function') {
        const dpr = getPixelRatio();
        if (dpr > 0) renderer.setPixelRatio(dpr);
      } else {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      }

      if (typeof getSize === 'function') {
        const sz = getSize();
        if (sz && sz.width > 0 && sz.height > 0) {
          renderer.setSize(sz.width, sz.height, Boolean(sz.updateStyle));
        }
      } else {
        const parent = renderer.domElement.parentElement;
        const w = parent ? parent.clientWidth : renderer.domElement.clientWidth;
        const h = parent ? parent.clientHeight : renderer.domElement.clientHeight;
        if (w > 0 && h > 0) renderer.setSize(w, h, false);
      }
    } catch {
      // Ignore transient resize errors
    }

    // 2. Rebuild PMREM environment map (caller should dispose old RenderTarget)
    try {
      onRebuildEnvironment?.(reason);
    } catch (err) {
      console.warn('[WebGLRecovery] Environment rebuild warning:', err);
    }

    // 3. Reallocate shadow maps & re-upload CPU-backed DataTextures (+ materials/shaders)
    try {
      if (renderer.shadowMap) {
        renderer.shadowMap.needsUpdate = true;
      }
      refreshSceneWebGLResources(scene, reason);
    } catch (err) {
      console.warn('[WebGLRecovery] Scene refresh warning:', err);
    }

    // 4. Rebuild post-processing EffectComposer render targets if used
    try {
      onRebuildComposer?.(reason);
    } catch (err) {
      console.warn('[WebGLRecovery] Composer rebuild warning:', err);
    }

    // 5. Custom scene hook (e.g., shader pixel-ratio uniforms, custom render targets)
    try {
      onAfterRestore?.(reason);
    } catch (err) {
      console.warn('[WebGLRecovery] onAfterRestore warning:', err);
    }

    // 6. Trigger an immediate clean render pass
    try {
      if (typeof renderFrame === 'function') {
        renderFrame();
      } else if (scene && camera) {
        renderer.render(scene, camera);
      }
    } catch {
      // Ignore render errors if context lost again mid-frame
    }
  }

  function scheduleRecovery(reason) {
    cancelPendingRecovery();
    // Wait 2 rAF ticks so Android Chrome finishes reconstructing the EGL surface before re-uploading
    pendingRaf1 = requestAnimationFrame(() => {
      pendingRaf1 = 0;
      pendingRaf2 = requestAnimationFrame(() => {
        pendingRaf2 = 0;
        executeRecovery(reason);
      });
    });
  }

  const onVisibilityChange = () => {
    const nowHidden = typeof document !== 'undefined' ? Boolean(document.hidden) : false;
    if (nowHidden) {
      hidden = true;
      cancelPendingRecovery();
      onPause?.('hidden');
      return;
    }
    const wasHidden = hidden;
    hidden = false;
    armGracePeriod();
    onResume?.('visibility');
    if (wasHidden && !contextLost) {
      scheduleRecovery('visibility');
    }
  };

  const onPageShow = (event) => {
    if (event.persisted || (typeof document !== 'undefined' && !document.hidden)) {
      hidden = false;
      armGracePeriod();
      onResume?.('pageshow');
      if (!contextLost) {
        scheduleRecovery('pageshow');
      }
    }
  };

  const onContextLost = (event) => {
    event.preventDefault();
    contextLost = true;
    cancelPendingRecovery();
    onPause?.('contextlost');
  };

  const onContextRestored = () => {
    contextLost = false;
    armGracePeriod();
    onResume?.('contextrestored');
    scheduleRecovery('contextrestored');
  };

  const canvas = renderer.domElement;
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange);
  }
  window.addEventListener('pageshow', onPageShow);
  canvas.addEventListener('webglcontextlost', onContextLost, false);
  canvas.addEventListener('webglcontextrestored', onContextRestored, false);

  return {
    isPaused: () => hidden || contextLost,
    isContextLost: () => contextLost,
    isHidden: () => hidden,
    isInGracePeriod: () => performance.now() < graceUntil,
    clampDelta: (dt) => Math.min(Math.max(0, dt || 0), 0.05),
    recoverNow: (reason = 'manual') => executeRecovery(reason),
    dispose: () => {
      cancelPendingRecovery();
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
      window.removeEventListener('pageshow', onPageShow);
      canvas.removeEventListener('webglcontextlost', onContextLost, false);
      canvas.removeEventListener('webglcontextrestored', onContextRestored, false);
    }
  };
}

if (typeof window !== 'undefined') {
  window.ArcadeWebGLRecovery = {
    isMobileViewport,
    canvasToSafeDataTexture,
    refreshSceneWebGLResources,
    attachWebGLRecovery
  };
}
