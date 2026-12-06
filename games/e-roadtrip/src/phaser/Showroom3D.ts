import type { VehicleSpec } from '../types';
import { SHOWROOM_CAMERA, SHOWROOM_HEIGHT, SHOWROOM_WIDTH, showroomDeck } from './ShowroomGeometry';

/* Minimal local typing for window.ERoadtripThree (loaded by ./vendor/three-bridge.js) */
interface ThreeBridge {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  THREE: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  GLTFLoader: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  RoomEnvironment: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  canvasToSafeDataTexture?: (THREE: any, canvas: HTMLCanvasElement, options?: Record<string, unknown>) => any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  attachWebGLRecovery?: (options: Record<string, unknown>) => any;
}

declare global {
  interface Window {
    ERoadtripThree?: ThreeBridge;
  }
}

interface LoadedCar {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  root: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  frontGlows: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  rearGlows: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  shadowMesh: any;
  halfWidth: number;
  halfLength: number;
  height: number;
}

const MODEL_BASE_PATH = './assets/models/cars/';

/**
 * Vehicle IDs that currently have visually verified, identity-accurate local .glb files
 * in assets/models/cars/. Vehicles not in this set cleanly use the model-specific
 * software showroom fallback with zero 404 requests until a verified .glb is dropped in.
 */
const VERIFIED_GLB_MODELS = new Set<string>([
  'mg4_standard',
  'tesla_model_s_2015',
  'vw_id3_pro',
  'tesla_model_3_highland',
  'tesla_model_y_lr',
  'porsche_taycan'
]);

/**
 * Shared singleton offscreen Three.js WebGL renderer for the Autohaus showroom
 * and the "Auto & Abo" owned-vehicle card. Using a single WebGL context avoids
 * mobile browser context limits while delivering real-time PBR clearcoat cars.
 */
class Showroom3DHost {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private renderer: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private scene: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private camera: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private loader: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private pivot: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private hemi: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private keyLight: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private fillLight: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private rimLight: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private glowTex: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private shadowTex: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private envRT: any = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private webglRecovery: any = null;

  private readonly cache = new Map<string, LoadedCar>();
  private readonly loading = new Set<string>();
  private readonly pendingPreloads = new Set<string>();
  private readonly failed = new Set<string>();
  private readonly listeners = new Set<() => void>();
  private activeId?: string;
  private initialized = false;
  private initFailed = false;
  private bridgeListenerBound = false;

  onReady(cb: () => void): () => void {
    this.listeners.add(cb);
    this.bindBridgeListener();
    return () => {
      this.listeners.delete(cb);
    };
  }

  private bindBridgeListener(): void {
    if (this.bridgeListenerBound || typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    this.bridgeListenerBound = true;
    window.addEventListener('eroadtrip:three-ready', () => {
      if (this.ensureInit()) {
        const queued = [...this.pendingPreloads];
        this.pendingPreloads.clear();
        for (const id of queued) this.preload(id);
        this.notify();
      }
    });
  }

  private notify(): void {
    for (const cb of this.listeners) {
      try { cb(); } catch { /* ignore listener errors */ }
    }
  }

  private rebuildEnvironment(): void {
    const bridge = window.ERoadtripThree;
    if (!bridge?.THREE || !bridge.RoomEnvironment || !this.renderer || !this.scene) return;
    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
    }
    const pmrem = new bridge.THREE.PMREMGenerator(this.renderer);
    const room = new bridge.RoomEnvironment();
    this.envRT = pmrem.fromScene(room, 0.04);
    this.scene.environment = this.envRT.texture;
    room.dispose?.();
    pmrem.dispose();
  }

  private ensureInit(): boolean {
    if (this.initialized) return true;
    if (this.initFailed || typeof window === 'undefined' || typeof document === 'undefined') return false;
    this.bindBridgeListener();
    const bridge = window.ERoadtripThree;
    if (!bridge?.THREE || !bridge.GLTFLoader) return false;
    const { THREE, GLTFLoader } = bridge;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = SHOWROOM_WIDTH;
      canvas.height = SHOWROOM_HEIGHT;
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true
      });
      this.renderer.setPixelRatio(1);
      this.renderer.setSize(SHOWROOM_WIDTH, SHOWROOM_HEIGHT, false);
      this.renderer.setClearColor(0x000000, 0);
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 0.96;

      this.scene = new THREE.Scene();
      this.rebuildEnvironment();

      this.hemi = new THREE.HemisphereLight(0xf0f7ff, 0x2c3e50, 0.80);
      this.scene.add(this.hemi);

      this.keyLight = new THREE.DirectionalLight(0xfffaf0, 1.80);
      this.keyLight.position.set(5.5, 8.2, 6.2);
      this.scene.add(this.keyLight);

      this.fillLight = new THREE.DirectionalLight(0xc8e0ff, 0.85);
      this.fillLight.position.set(-5.8, 5.0, -3.5);
      this.scene.add(this.fillLight);

      this.rimLight = new THREE.DirectionalLight(0xffffff, 0.72);
      this.rimLight.position.set(0.5, 4.2, -7.2);
      this.scene.add(this.rimLight);

      this.pivot = new THREE.Group();
      this.scene.add(this.pivot);

      // Camera matches SHOWROOM_CAMERA vertical offset & pitch so car tires rest squarely inside the turntable ellipse.
      this.camera = new THREE.PerspectiveCamera(29, SHOWROOM_WIDTH / SHOWROOM_HEIGHT, 0.2, 60);
      this.loader = new GLTFLoader();
      this.glowTex = this.createRadialTexture(THREE, 64, [
        [0, 'rgba(255,255,255,1)'],
        [0.24, 'rgba(255,255,255,0.68)'],
        [0.60, 'rgba(255,255,255,0.14)'],
        [1, 'rgba(255,255,255,0)']
      ]);
      this.shadowTex = this.createRadialTexture(THREE, 128, [
        [0, 'rgba(10,18,28,0.72)'],
        [0.52, 'rgba(10,18,28,0.46)'],
        [0.82, 'rgba(10,18,28,0.14)'],
        [1, 'rgba(10,18,28,0)']
      ]);

      if (typeof bridge.attachWebGLRecovery === 'function') {
        this.webglRecovery = bridge.attachWebGLRecovery({
          renderer: this.renderer,
          scene: this.scene,
          camera: this.camera,
          getSize: () => ({ width: SHOWROOM_WIDTH, height: SHOWROOM_HEIGHT, updateStyle: false }),
          getPixelRatio: () => 1,
          onRebuildEnvironment: () => this.rebuildEnvironment(),
          onAfterRestore: () => this.notify()
        });
      }

      this.initialized = true;
      window.addEventListener('pagehide', () => {
        try {
          this.webglRecovery?.dispose?.();
          this.envRT?.dispose?.();
          this.renderer?.dispose?.();
        } catch { /* ignore */ }
      }, { once: true });
      return true;
    } catch {
      this.initFailed = true;
      return false;
    }
  }

  hasModel(vehicleId: string): boolean {
    return this.cache.has(vehicleId);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private createRadialTexture(THREE: any, size: number, stops: Array<[number, string]>): any {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    if (ctx) {
      const half = size / 2;
      const g = ctx.createRadialGradient(half, half, 0, half, half, half);
      for (const [offset, color] of stops) g.addColorStop(offset, color);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
    const helper = window.ERoadtripThree?.canvasToSafeDataTexture;
    if (typeof helper === 'function') {
      return helper(THREE, c, { colorSpace: THREE.SRGBColorSpace });
    }
    const img = ctx?.getImageData(0, 0, size, size);
    const pixels = img
      ? new Uint8Array(img.data.buffer.slice(img.data.byteOffset, img.data.byteOffset + img.data.byteLength))
      : new Uint8Array([255, 255, 255, 255]);
    const tex = new THREE.DataTexture(pixels, img ? size : 1, img ? size : 1, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.flipY = true;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.userData = { __safeDataTexture: true };
    tex.needsUpdate = true;
    return tex;
  }

  preload(vehicleId: string): void {
    if (!VERIFIED_GLB_MODELS.has(vehicleId)) return;
    if (!this.ensureInit()) {
      this.pendingPreloads.add(vehicleId);
      return;
    }
    if (this.cache.has(vehicleId) || this.loading.has(vehicleId) || this.failed.has(vehicleId)) return;
    this.loading.add(vehicleId);
    const url = `${MODEL_BASE_PATH}${vehicleId}.glb`;
    this.loader.load(
      url,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (gltf: any) => {
        this.loading.delete(vehicleId);
        const entry = this.prepareCar(gltf.scene);
        this.cache.set(vehicleId, entry);
        this.notify();
      },
      undefined,
      () => {
        this.loading.delete(vehicleId);
        this.failed.add(vehicleId);
      }
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private prepareCar(sceneGroup: any): LoadedCar {
    const { THREE } = window.ERoadtripThree!;
    const root = new THREE.Group();
    root.add(sceneGroup);

    // Upgrade StandardMaterials to PhysicalMaterials while faithfully preserving per-part PBR roles
    // (clearcoat automotive paint, dark glossy glass, matte rubber tires, metallic rims, glowing LEDs).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sceneGroup.traverse((obj: any) => {
      if (!obj.isMesh || !obj.material) return;
      const old = obj.material;
      const name = String(old.name || '').toLowerCase();
      const isPaint = name.includes('paint') || name.includes('roof_gloss');
      const isAtlas = name.includes('atlas');
      const isGlass = name.includes('glass');
      const isTire = name.includes('tire') || name.includes('rubber');
      const isLed = name.includes('led') || name.includes('headlight') || name.includes('taillight');

      const baseRough = typeof old.roughness === 'number' ? old.roughness : 0.45;
      const baseMetal = typeof old.metalness === 'number' ? old.metalness : 0.25;

      obj.material = new THREE.MeshPhysicalMaterial({
        name: old.name || '',
        color: old.color ? old.color.clone() : new THREE.Color(0xffffff),
        map: old.map || null,
        normalMap: old.normalMap || null,
        roughnessMap: old.roughnessMap || null,
        metalnessMap: old.metalnessMap || null,
        emissive: old.emissive ? old.emissive.clone() : new THREE.Color(0x000000),
        emissiveIntensity: isLed ? 1.35 : (typeof old.emissiveIntensity === 'number' ? old.emissiveIntensity : 1.0),
        transparent: Boolean(old.transparent),
        opacity: typeof old.opacity === 'number' ? old.opacity : 1.0,
        roughness: isTire ? 0.88 : isGlass ? 0.05 : isPaint ? 0.18 : isAtlas ? 0.34 : baseRough,
        metalness: isTire ? 0.02 : isGlass ? 0.14 : isAtlas ? 0.24 : baseMetal,
        clearcoat: isPaint ? 0.92 : isGlass ? 1.0 : isAtlas ? 0.65 : 0.0,
        clearcoatRoughness: isGlass ? 0.04 : isPaint ? 0.09 : 0.14,
        envMapIntensity: isGlass ? 1.45 : isPaint ? 1.15 : isTire ? 0.45 : 1.0
      });
    });

    const box = new THREE.Box3().setFromObject(sceneGroup);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Guarantee centered X/Z and wheels flush at Y = 0
    sceneGroup.position.set(-center.x, -box.min.y, -center.z);
    const halfWidth = size.x * 0.5;
    const halfLength = size.z * 0.5;
    const height = size.y;

    // Grounded soft ambient occlusion shadow under the tires & chassis
    const shadowGeo = new THREE.PlaneGeometry(size.x * 1.22, size.z * 1.15);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.84
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = 0.008;
    root.add(shadowMesh);

    // Subtle glowing LED headlight & taillight sprites mounted cleanly at lamp corners
    const makeGlow = (color: number, x: number, y: number, z: number, scale: number) => {
      const mat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.35
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(x, y, z);
      sp.scale.set(scale, scale * 0.58, 1);
      root.add(sp);
      return sp;
    };

    const lampX = halfWidth * 0.62;
    const frontY = Math.min(height * 0.46, 0.72);
    const rearY = Math.min(height * 0.52, 0.84);
    const frontGlows = [
      makeGlow(0xe8f6ff, -lampX, frontY, halfLength + 0.02, 0.34),
      makeGlow(0xe8f6ff, lampX, frontY, halfLength + 0.02, 0.34)
    ];
    const rearGlows = [
      makeGlow(0xff3344, -lampX, rearY, -halfLength - 0.02, 0.34),
      makeGlow(0xff3344, lampX, rearY, -halfLength - 0.02, 0.34)
    ];

    return { root, frontGlows, rearGlows, shadowMesh, halfWidth, halfLength, height };
  }

  /**
   * Renders the requested vehicle's 3D GLB onto a transparent WebGL buffer and blits it
   * cleanly onto the target 2D canvas. Returns false while the model is still loading or
   * if WebGL / Three.js is unavailable (triggering the software fallback).
   */
  render(
    ctx: CanvasRenderingContext2D,
    vehicle: VehicleSpec,
    light: boolean,
    yaw: number,
    zoom: number
  ): boolean {
    if (!VERIFIED_GLB_MODELS.has(vehicle.id)) return false;
    if (!this.ensureInit()) {
      this.pendingPreloads.add(vehicle.id);
      return false;
    }
    if (this.webglRecovery?.isContextLost?.()) return false;
    const car = this.cache.get(vehicle.id);
    if (!car) {
      this.preload(vehicle.id);
      return false;
    }

    if (this.activeId !== vehicle.id) {
      while (this.pivot.children.length > 0) this.pivot.remove(this.pivot.children[0]);
      this.pivot.add(car.root);
      this.activeId = vehicle.id;
    }

    // Lighting rig adapts smoothly to Daylight (light) vs Evening Showroom (dark)
    this.scene.environmentIntensity = light ? 0.88 : 0.76;
    this.hemi.color.setHex(light ? 0xf2f8ff : 0x9cc2ec);
    this.hemi.groundColor.setHex(light ? 0x3b4e5c : 0x1a2636);
    this.hemi.intensity = light ? 0.80 : 0.64;
    this.keyLight.color.setHex(light ? 0xfffaf0 : 0xffddb0);
    this.keyLight.intensity = light ? 1.82 : 1.72;
    this.fillLight.color.setHex(light ? 0xc8e0ff : 0x7aa4db);
    this.fillLight.intensity = light ? 0.85 : 0.78;
    this.rimLight.intensity = light ? 0.68 : 0.92;
    this.renderer.toneMappingExposure = light ? 0.98 : 0.94;

    // Subtle LED glow in Daylight, crisp illuminated headlights/taillights in Dusk/Dark mode
    const headAlpha = light ? 0.16 : 0.52;
    const tailAlpha = light ? 0.18 : 0.58;
    for (const sp of car.frontGlows) sp.material.opacity = headAlpha;
    for (const sp of car.rearGlows) sp.material.opacity = tailAlpha;
    car.shadowMesh.material.opacity = light ? 0.74 : 0.88;

    // Match showroom deck projection center & camera pitch so every vehicle sits squarely inside the turntable
    const deck = showroomDeck(zoom);
    const pitch = SHOWROOM_CAMERA.pitch;
    const baseDist = 10.65 / zoom;
    const camY = Math.sin(pitch) * baseDist + 0.52;
    const camZ = Math.cos(pitch) * baseDist;
    this.camera.position.set(0, camY, camZ);
    this.camera.lookAt(0, 0.52, 0);

    // Align the camera optical center vertically with the turntable center so tires rest firmly inside the deck
    const offsetY = (SHOWROOM_HEIGHT * 0.5 - (deck.y - 44)) / SHOWROOM_HEIGHT;
    this.camera.setViewOffset(
      SHOWROOM_WIDTH,
      SHOWROOM_HEIGHT,
      0,
      Math.round(offsetY * SHOWROOM_HEIGHT),
      SHOWROOM_WIDTH,
      SHOWROOM_HEIGHT
    );
    this.camera.updateProjectionMatrix();

    // 1) Subtle mirrored floor reflection pass clipped to the turntable deck ellipse
    this.pivot.rotation.set(0, yaw, 0);
    this.pivot.scale.set(1, -1, 1);
    this.pivot.position.set(0, 0.02, 0);
    car.shadowMesh.visible = false;
    this.renderer.render(this.scene, this.camera);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(deck.x, deck.y, deck.rx - 12, deck.ry - 9, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = light ? 0.14 : 0.16;
    ctx.drawImage(this.renderer.domElement, 0, 0, SHOWROOM_WIDTH, SHOWROOM_HEIGHT);
    ctx.restore();

    // 2) Main upright PBR car pass
    this.pivot.scale.set(1, 1, 1);
    this.pivot.position.set(0, 0, 0);
    car.shadowMesh.visible = true;
    this.renderer.render(this.scene, this.camera);

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.renderer.domElement, 0, 0, SHOWROOM_WIDTH, SHOWROOM_HEIGHT);
    ctx.restore();
    return true;
  }
}

export const showroom3D = new Showroom3DHost();
