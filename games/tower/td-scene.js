// Three.js 3D Scene, Biome Lighting, Graphics Profile (Shadows/Bloom/AO), Diorama & Camera Controls
// Strictly decoupled from game rules; syncs state via syncAndRender().

import * as THREE from 'three';
import { EffectComposer } from 'EffectComposer';
import { RenderPass } from 'RenderPass';
import { UnrealBloomPass } from 'UnrealBloomPass';
import { OutputPass } from 'OutputPass';
import { attachWebGLRecovery } from '../../shared/webgl-recovery.js';
import { COLS, ROWS } from './td-data.js';
import { getTDTextures } from './td-textures.js';
import { TDDiorama } from './td-diorama.js';
import {
  createTowerMesh,
  updateTowerVisualLevel,
  createEnemyMesh,
  createMineMesh,
  getSharedModelAssets
} from './td-models.js';
import { TDEffectsPool } from './td-effects.js';

const bx = (x) => x - COLS * 0.5;
const bz = (y) => y - ROWS * 0.5;

export class TDScene {
  constructor(canvas, stageEl, callbacks = {}) {
    this.canvas = canvas;
    this.stageEl = stageEl;
    this.onTileTap = callbacks.onTileTap || (() => {});
    this.onTileHover = callbacks.onTileHover || (() => {});

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 14 / 9, 0.5, 110);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;

    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(800, 500), 0.24, 0.35, 0.86);
    this.outputPass = new OutputPass();
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.outputPass);

    this.gfx = {
      quality: 'high',
      dprCap: 2.0,
      shadows: true,
      shadowMapSize: 2048,
      bloom: true,
      ao: true,
      particleScale: 1.0
    };
    this.isLight = window.ArcadeTheme ? window.ArcadeTheme.isLight() : true;
    this.biome = 'citadel';
    this.baseBloomStrength = 0.22;
    this.baseRimHex = 0x93c5fd;
    this.baseRimIntensity = 0.55;

    // Camera state (smoothly damped)
    this.cam = {
      targetX: 0, targetZ: 0.25,
      curTargetX: 0, curTargetZ: 0.25,
      yaw: 0, curYaw: 0,
      pitch: 0.94, curPitch: 0.94,
      dist: 13.8, curDist: 13.8
    };
    this._userDragging = false;
    this._bossNudgeCancel = false;
    this._lastBossIntroObj = null;

    this.diorama = new TDDiorama(this.scene);
    this.mapGroup = new THREE.Group();
    this.dynamicGroup = new THREE.Group();
    this.scene.add(this.mapGroup, this.dynamicGroup);

    this.effects = new TDEffectsPool(this.dynamicGroup);
    this.towerVisuals = new Map();
    this.enemyVisuals = new Map();
    this.mineVisuals = new Map();
    this.laneDashes = [];
    this.lanes = [];

    this._raycaster = new THREE.Raycaster();
    this._ndc = new THREE.Vector2();
    this._boardPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.09);
    this._hitPt = new THREE.Vector3();

    this._setupLightsAndMaterials();
    this._setupOverlaysAndPreviews();
    this._setupInput();
    this.applyTheme(this.isLight);
    this.resize();

    this.webglRecovery = attachWebGLRecovery({
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      getSize: () => ({
        width: Math.max(1, this.stageEl?.clientWidth || window.innerWidth),
        height: Math.max(1, this.stageEl?.clientHeight || window.innerHeight),
        updateStyle: false
      }),
      getPixelRatio: () => Math.min(window.devicePixelRatio || 1, this.gfx.dprCap || 2),
      onRebuildComposer: () => {
        if (this.composer) {
          this.composer.readBuffer.dispose();
          this.composer.writeBuffer.dispose();
        }
        this.resize();
      }
    });
  }

  isPaused() { return Boolean(this.webglRecovery?.isPaused()); }
  clampDelta(dt) { return this.webglRecovery ? this.webglRecovery.clampDelta(dt) : Math.min(0.05, Math.max(0, dt)); }

  _setupLightsAndMaterials() {
    const tex = getTDTextures();
    const bTex = tex.biomes.citadel;

    this.hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x64748b, 0.88);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff8ed, 1.88);
    this.sunLight.position.set(9.0, 16.0, 8.0);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.left = -12.5;
    this.sunLight.shadow.camera.right = 12.5;
    this.sunLight.shadow.camera.top = 10.5;
    this.sunLight.shadow.camera.bottom = -10.5;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 42;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    this.rimLight.position.set(-10, 8, -9);
    this.scene.add(this.rimLight);

    this.tileEvenMat = new THREE.MeshStandardMaterial({
      map: bTex.tileLightEven,
      bumpMap: tex.tileBump,
      bumpScale: 0.02,
      roughness: 0.72,
      metalness: 0.14
    });
    this.tileOddMat = new THREE.MeshStandardMaterial({
      map: bTex.tileLightOdd,
      bumpMap: tex.tileBump,
      bumpScale: 0.02,
      roughness: 0.72,
      metalness: 0.14
    });
    this.pathMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: bTex.pathAlbedo,
      bumpMap: tex.pathBump,
      bumpScale: 0.035,
      roughness: 0.84,
      metalness: 0.14
    });
    this.dashMatMain = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
      toneMapped: false
    });
    this.dashMatAlt = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
      toneMapped: false
    });
  }

  _setupOverlaysAndPreviews() {
    // Refined thin range ring + subtle translucent fill (no longer obscures the board!)
    const ringGeo = new THREE.RingGeometry(0.982, 1.0, 64);
    this.rangeMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.rangeRing = new THREE.Mesh(ringGeo, this.rangeMat);
    this.rangeRing.rotation.x = -Math.PI * 0.5;
    this.rangeRing.position.y = 0.105;
    this.rangeRing.visible = false;
    this.scene.add(this.rangeRing);

    const fillGeo = new THREE.CircleGeometry(1.0, 64);
    this.rangeFillMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.045,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.rangeFill = new THREE.Mesh(fillGeo, this.rangeFillMat);
    this.rangeFill.rotation.x = -Math.PI * 0.5;
    this.rangeFill.position.y = 0.102;
    this.rangeFill.visible = false;
    this.scene.add(this.rangeFill);

    const hlGeo = new THREE.RingGeometry(0.46, 0.50, 4);
    this.tileHighlightMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.tileHighlight = new THREE.Mesh(hlGeo, this.tileHighlightMat);
    this.tileHighlight.rotation.set(-Math.PI * 0.5, 0, Math.PI * 0.25);
    this.tileHighlight.scale.setScalar(1.36);
    this.tileHighlight.position.y = 0.108;
    this.tileHighlight.visible = false;
    this.scene.add(this.tileHighlight);

    this.previewMeshes = {};
    for (const id of ['pulse', 'frost', 'mortar', 'rail', 'generator']) {
      const vis = createTowerMesh(id, true);
      vis.root.visible = false;
      this.scene.add(vis.root);
      this.previewMeshes[id] = vis.root;
    }
  }

  applyGraphicsProfile(profile) {
    if (!profile) return;
    this.gfx = { ...this.gfx, ...profile };
    this.renderer.shadowMap.enabled = !!this.gfx.shadows;
    this.sunLight.castShadow = !!this.gfx.shadows;
    if (this.sunLight.shadow.mapSize.width !== this.gfx.shadowMapSize) {
      this.sunLight.shadow.mapSize.set(this.gfx.shadowMapSize, this.gfx.shadowMapSize);
      if (this.sunLight.shadow.map) {
        this.sunLight.shadow.map.dispose();
        this.sunLight.shadow.map = null;
      }
    }
    this.diorama.setAoEnabled(this.gfx.ao);
    this.effects.setParticleScale(this.gfx.particleScale);
    this.resize();
  }

  applyTheme(isLight) {
    this.isLight = !!isLight;
    const tex = getTDTextures();
    const bTex = tex.biomes[this.biome] || tex.biomes.citadel;
    const pal = this.diorama.applyThemeAndBiome(this.biome, this.isLight);

    this.tileEvenMat.map = this.isLight ? bTex.tileLightEven : bTex.tileDarkEven;
    this.tileOddMat.map = this.isLight ? bTex.tileLightOdd : bTex.tileDarkOdd;
    this.pathMat.map = bTex.pathAlbedo;
    this.pathMat.color.setHex(this.isLight ? 0xeef3fa : 0xa5b4cc);

    this.hemiLight.color.setHex(pal.hemiTop);
    this.hemiLight.groundColor.setHex(pal.hemiBot);
    this.hemiLight.intensity = pal.hemiInt;
    this.sunLight.color.setHex(pal.sun);
    this.sunLight.intensity = pal.sunInt;

    this.baseRimHex = pal.accent;
    this.baseRimIntensity = this.isLight ? 0.45 : 0.62;
    this.rimLight.color.setHex(this.baseRimHex);
    this.rimLight.intensity = this.baseRimIntensity;

    this.baseBloomStrength = this.isLight ? 0.20 : 0.34;
    this.bloomPass.strength = this.baseBloomStrength;
    this.bloomPass.threshold = this.isLight ? 0.88 : 0.80;

    this.tileEvenMat.needsUpdate = true;
    this.tileOddMat.needsUpdate = true;
    this.pathMat.needsUpdate = true;
  }

  rebuildMap(mapConfig, pathCells, lanes) {
    this.biome = mapConfig?.biome || 'citadel';
    this.lanes = lanes;

    const sharedMats = new Set([this.tileEvenMat, this.tileOddMat, this.pathMat, this.dashMatMain, this.dashMatAlt]);
    while (this.mapGroup.children.length > 0) {
      const ch = this.mapGroup.children[0];
      this.mapGroup.remove(ch);
      ch.traverse(obj => {
        if (obj.geometry && !obj.userData?.sharedGeo && typeof obj.geometry.dispose === 'function') {
          obj.geometry.dispose();
        }
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => {
            if (m && !sharedMats.has(m) && !m.userData?.sharedMat && typeof m.dispose === 'function') {
              m.dispose();
            }
          });
        }
      });
    }
    this.laneDashes = [];

    if (!this._mapGeos) {
      this._mapGeos = {
        build: new THREE.BoxGeometry(0.95, 0.10, 0.95),
        path: new THREE.BoxGeometry(1.0, 0.04, 1.0),
        dash: new THREE.BoxGeometry(0.24, 0.015, 0.075)
      };
    }

    // Build 2.5D Citadel Diorama for this map's biome
    this.diorama.build(mapConfig, lanes);
    this.applyTheme(this.isLight);

    // Tactical grid tiles
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const isPath = pathCells.has(`${col},${row}`);
        const mesh = new THREE.Mesh(
          isPath ? this._mapGeos.path : this._mapGeos.build,
          isPath ? this.pathMat : ((col + row) % 2 === 0 ? this.tileEvenMat : this.tileOddMat)
        );
        mesh.userData.sharedGeo = true;
        mesh.position.set(bx(col + 0.5), isPath ? -0.01 : 0.04, bz(row + 0.5));
        mesh.receiveShadow = true;
        if (!isPath) mesh.castShadow = true;
        this.mapGroup.add(mesh);
      }
    }

    // Animated path flow dashes for each lane
    lanes.forEach((lane, laneIdx) => {
      const wps = lane.waypoints;
      let totalLen = 0;
      const segs = [];
      for (let i = 0; i < wps.length - 1; i++) {
        const a = wps[i];
        const b = wps[i + 1];
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        segs.push({ a, b, len, ang: Math.atan2(b.y - a.y, b.x - a.x), startD: totalLen });
        totalLen += len;
      }
      const dashCount = Math.max(8, Math.floor(totalLen * 1.05));
      const dashes = [];
      const mat = laneIdx === 0 ? this.dashMatMain : this.dashMatAlt;
      for (let i = 0; i < dashCount; i++) {
        const d = new THREE.Mesh(this._mapGeos.dash, mat);
        d.userData.sharedGeo = true;
        d.position.y = 0.022;
        this.mapGroup.add(d);
        dashes.push({ mesh: d, offset: i / dashCount });
      }
      this.laneDashes.push({ laneIdx, segs, totalLen, dashes, mat });
    });
  }

  _setupInput() {
    const pointers = new Map();
    let mode = 'idle';
    let startPinchDist = 0;
    let startCamDist = this.cam.dist;
    let prevMid = null;
    let downPointerType = 'mouse';

    const getTileAtClient = (cx, cy) => {
      const rect = this.canvas.getBoundingClientRect();
      this._ndc.x = ((cx - rect.left) / rect.width) * 2 - 1;
      this._ndc.y = -((cy - rect.top) / rect.height) * 2 + 1;
      this._raycaster.setFromCamera(this._ndc, this.camera);

      // Check existing tower hitboxes first
      const towerRoots = [];
      for (const vis of this.towerVisuals.values()) towerRoots.push(vis.root);
      if (towerRoots.length > 0) {
        const hits = this._raycaster.intersectObjects(towerRoots, true);
        if (hits.length > 0) {
          let obj = hits[0].object;
          while (obj && obj.userData.tdCol === undefined) obj = obj.parent;
          if (obj && obj.userData.tdCol !== undefined) {
            return { col: obj.userData.tdCol, row: obj.userData.tdRow };
          }
        }
      }

      if (this._raycaster.ray.intersectPlane(this._boardPlane, this._hitPt)) {
        const col = Math.floor(this._hitPt.x + COLS * 0.5);
        const row = Math.floor(this._hitPt.z + ROWS * 0.5);
        if (col >= 0 && col < COLS && row >= 0 && row < ROWS) {
          return { col, row };
        }
      }
      return null;
    };

    const clampCam = () => {
      this.cam.targetX = Math.max(-5.5, Math.min(5.5, this.cam.targetX));
      this.cam.targetZ = Math.max(-3.5, Math.min(3.5, this.cam.targetZ));
      this.cam.pitch = Math.max(0.50, Math.min(1.32, this.cam.pitch));
      this.cam.dist = Math.max(7.2, Math.min(23.5, this.cam.dist));
    };

    const panByScreenDelta = (dx, dy) => {
      const scale = this.cam.dist * 0.0018;
      const sy = Math.sin(this.cam.curYaw);
      const cy = Math.cos(this.cam.curYaw);
      this.cam.targetX -= (dx * cy + dy * sy) * scale;
      this.cam.targetZ -= (dy * cy - dx * sy) * scale;
      clampCam();
    };

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.canvas.addEventListener('pointerdown', (e) => {
      downPointerType = e.pointerType || 'mouse';
      try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      pointers.set(e.pointerId, {
        x: e.clientX, y: e.clientY,
        startX: e.clientX, startY: e.clientY,
        btn: e.button
      });
      if (pointers.size === 1) {
        mode = (e.button === 2 || e.button === 1 || e.shiftKey) ? 'orbit' : 'down';
        if (mode === 'orbit') {
          this._userDragging = true;
          this._bossNudgeCancel = true;
        }
      } else if (pointers.size === 2) {
        mode = 'pinch';
        this._userDragging = true;
        this._bossNudgeCancel = true;
        const pts = Array.from(pointers.values());
        startPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        startCamDist = this.cam.dist;
        prevMid = { x: (pts[0].x + pts[1].x) * 0.5, y: (pts[0].y + pts[1].y) * 0.5 };
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const p = pointers.get(e.pointerId);
      if (!p) {
        if (e.pointerType && e.pointerType !== 'touch') {
          this.onTileHover(getTileAtClient(e.clientX, e.clientY));
        }
        return;
      }
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;

      if (pointers.size === 2 && mode === 'pinch') {
        const pts = Array.from(pointers.values());
        const d = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const mid = { x: (pts[0].x + pts[1].x) * 0.5, y: (pts[0].y + pts[1].y) * 0.5 };
        this.cam.dist = startCamDist * (startPinchDist / d);
        if (prevMid) panByScreenDelta(mid.x - prevMid.x, mid.y - prevMid.y);
        prevMid = mid;
        clampCam();
        return;
      }

      if (mode === 'orbit') {
        this.cam.yaw -= dx * 0.0065;
        this.cam.pitch -= dy * 0.0055;
        clampCam();
      } else if (mode === 'down') {
        if (Math.hypot(p.x - p.startX, p.y - p.startY) > 9) {
          mode = 'pan';
          this._userDragging = true;
          this._bossNudgeCancel = true;
          panByScreenDelta(dx, dy);
        }
      } else if (mode === 'pan') {
        panByScreenDelta(dx, dy);
      }
    });

    const onUp = (e) => {
      const p = pointers.get(e.pointerId);
      const wasTap = e.type !== 'pointercancel' && p && mode === 'down' && Math.hypot(p.x - p.startX, p.y - p.startY) <= 9 && p.btn === 0;
      pointers.delete(e.pointerId);
      if (pointers.size === 0) {
        if (wasTap) {
          const tile = getTileAtClient(e.clientX, e.clientY);
          if (tile) this.onTileTap(tile.col, tile.row, downPointerType);
        }
        mode = 'idle';
        this._userDragging = false;
        prevMid = null;
      } else if (pointers.size === 1) {
        mode = 'pan';
      }
    };

    this.canvas.addEventListener('pointerup', onUp);
    this.canvas.addEventListener('pointercancel', onUp);
    this.canvas.addEventListener('pointerleave', () => this.onTileHover(null));

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.cam.dist += e.deltaY * 0.009;
      clampCam();
    }, { passive: false });
  }

  zoomBy(delta) {
    this.cam.dist = Math.max(7.2, Math.min(23.5, this.cam.dist + delta));
  }

  toggleTilt() {
    this.cam.pitch = this.cam.pitch < 0.85 ? 1.08 : 0.72;
  }

  resetCamera() {
    const w = this.stageEl.clientWidth || 800;
    const h = this.stageEl.clientHeight || 500;
    const aspect = w / Math.max(1, h);
    this.cam.targetX = 0;
    this.cam.targetZ = -0.15;
    this.cam.yaw = 0;
    this.cam.pitch = 0.76;
    this.cam.dist = aspect < 1.4 ? 16.4 : 14.6;
  }

  resize() {
    const r = this.stageEl.getBoundingClientRect();
    const w = Math.max(320, Math.floor(r.width));
    const h = Math.max(200, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, this.gfx.dprCap || 2);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w * dpr, h * dpr);
    if (this.cam.dist === 13.8) this.resetCamera();
  }

  clearDynamic() {
    for (const vis of this.towerVisuals.values()) this.dynamicGroup.remove(vis.root);
    for (const vis of this.enemyVisuals.values()) this.dynamicGroup.remove(vis.root);
    for (const vis of this.mineVisuals.values()) this.dynamicGroup.remove(vis.root);
    this.towerVisuals.clear();
    this.enemyVisuals.clear();
    this.mineVisuals.clear();
    this.effects.clear();
  }

  syncAndRender(rawDt, state) {
    const nowSec = performance.now() * 0.001;
    const {
      towers, enemies, mines = [], selectedTower, pendingBuildTile, hoverTile, selectedType,
      towerDefs, pathCells, gold, overdriveTimer, shakeTime, shakeMag,
      shakeDirX = 0, shakeDirY = 0, gateClosed = false, bossIntro = null, mineMode = false
    } = state;
    const overdriveActive = overdriveTimer > 0;

    // 1. Animate Diorama, Spawn Gatehouse, Bastion Keep & Energy Gate
    this.diorama.animate(nowSec, overdriveActive, gateClosed);

    // Overdrive Arena Surge Lighting (makes Overdrive unmistakable without reading HUD!)
    if (overdriveActive) {
      const pulse = 0.5 + 0.5 * Math.sin(nowSec * 9);
      this.rimLight.color.setHex(0xfde047);
      this.rimLight.intensity = this.baseRimIntensity + 0.55 + pulse * 0.35;
      this.bloomPass.strength = this.baseBloomStrength + 0.16 + pulse * 0.08;
    } else {
      this.rimLight.color.setHex(this.baseRimHex);
      this.rimLight.intensity = this.baseRimIntensity;
      this.bloomPass.strength = this.baseBloomStrength;
    }

    // 2. Multi-lane Path Flow Dashes
    const flowSpd = overdriveActive ? 0.15 : 0.085;
    const biomeDashHex = this.biome === 'foundry' ? 0xfb923c
      : (this.biome === 'canyon' ? 0xfbbf24
      : (this.biome === 'glacier' ? 0x67e8f9 : 0x38bdf8));

    for (const ld of this.laneDashes) {
      const isBlockedLane = ld.laneIdx === 0 && gateClosed && this.lanes.length > 1;
      ld.mat.color.setHex(overdriveActive ? 0xfacc15 : (isBlockedLane ? 0xf43f5e : biomeDashHex));
      ld.mat.opacity = isBlockedLane ? 0.25 : 0.72;
      const spd = isBlockedLane ? 0.015 : flowSpd;
      for (const d of ld.dashes) {
        const t = ((d.offset + nowSec * spd) % 1) * ld.totalLen;
        for (let s = 0; s < ld.segs.length; s++) {
          const seg = ld.segs[s];
          if (t <= seg.startD + seg.len || s === ld.segs.length - 1) {
            const f = Math.max(0, Math.min(1, (t - seg.startD) / Math.max(0.001, seg.len)));
            d.mesh.position.x = bx(seg.a.x + (seg.b.x - seg.a.x) * f);
            d.mesh.position.z = bz(seg.a.y + (seg.b.y - seg.a.y) * f);
            d.mesh.rotation.y = -seg.ang;
            break;
          }
        }
      }
    }

    // 3. Sync Towers
    const activeTowers = new Set(towers);
    for (const [tw, vis] of this.towerVisuals.entries()) {
      if (!activeTowers.has(tw)) {
        this.dynamicGroup.remove(vis.root);
        this.towerVisuals.delete(tw);
      }
    }
    for (const tw of towers) {
      let vis = this.towerVisuals.get(tw);
      if (!vis) {
        vis = createTowerMesh(tw.def.id, false);
        vis.root.position.set(bx(tw.x), 0.09, bz(tw.y));
        vis.root.userData.tdCol = tw.col;
        vis.root.userData.tdRow = tw.row;
        this.dynamicGroup.add(vis.root);
        this.towerVisuals.set(tw, vis);
      }
      if (tw.def.id === 'frost' && vis.spinGroup) {
        const spd = tw.branch === 'aura' ? 3.2 : 2.0;
        vis.spinGroup.rotation.y = nowSec * spd;
        vis.spinGroup.rotation.x = Math.sin(nowSec * 1.4) * 0.2;
      } else if (tw.def.isGenerator && vis.spinGroup) {
        const spd = 1.6 + (tw.lvl - 1) * 0.9;
        vis.spinGroup.rotation.y = nowSec * spd;
        vis.spinGroup.rotation.z = Math.sin(nowSec * 1.8) * 0.16;
      } else {
        vis.headGroup.rotation.y = -tw.angle;
        vis.recoilGroup.position.x = -(tw.recoil || 0) * 0.14;
      }
      updateTowerVisualLevel(vis, tw, overdriveActive, this.gfx.ao);
    }

    // 4. Sync Preview / Selection Range Ring / Mine Targeting
    for (const id of Object.keys(this.previewMeshes)) {
      this.previewMeshes[id].visible = false;
    }
    const previewTile = pendingBuildTile || hoverTile;
    const canPreview = previewTile &&
      !pathCells.has(`${previewTile.col},${previewTile.row}`) &&
      !towers.find(t => t.col === previewTile.col && t.row === previewTile.row);

    if (mineMode && previewTile) {
      const validMineTile = pathCells.has(`${previewTile.col},${previewTile.row}`) &&
        !mines.some(m => m.col === previewTile.col && m.row === previewTile.row);
      const px = bx(previewTile.col + 0.5);
      const pz = bz(previewTile.row + 0.5);
      const colHex = validMineTile ? 0xf97316 : 0xf43f5e;
      this.rangeRing.position.set(px, 0.105, pz);
      this.rangeRing.scale.setScalar(1.75);
      this.rangeMat.color.setHex(colHex);
      this.rangeRing.visible = true;

      this.rangeFill.position.set(px, 0.102, pz);
      this.rangeFill.scale.setScalar(1.75);
      this.rangeFillMat.color.setHex(colHex);
      this.rangeFill.visible = true;

      this.tileHighlight.position.set(px, 0.108, pz);
      this.tileHighlightMat.color.setHex(colHex);
      this.tileHighlight.visible = true;
    } else if (selectedTower) {
      const isMax = selectedTower.lvl >= 3;
      const colHex = selectedTower.def.isGenerator ? 0x10b981 : (isMax ? 0x22c55e : 0x0284c7);
      const hasRange = !selectedTower.def.isGenerator && selectedTower.range > 0;
      if (hasRange) {
        this.rangeRing.position.set(bx(selectedTower.x), 0.105, bz(selectedTower.y));
        this.rangeRing.scale.setScalar(selectedTower.range);
        this.rangeMat.color.setHex(colHex);
        this.rangeRing.visible = true;

        this.rangeFill.position.set(bx(selectedTower.x), 0.102, bz(selectedTower.y));
        this.rangeFill.scale.setScalar(selectedTower.range);
        this.rangeFillMat.color.setHex(colHex);
        this.rangeFill.visible = true;
      } else {
        this.rangeRing.visible = false;
        this.rangeFill.visible = false;
      }

      this.tileHighlight.position.set(bx(selectedTower.x), 0.108, bz(selectedTower.y));
      this.tileHighlightMat.color.setHex(colHex);
      this.tileHighlight.visible = true;
    } else if (!mineMode && canPreview) {
      const def = towerDefs.find(t => t.id === selectedType);
      const eNeed = def && !def.isGenerator && Array.isArray(def.energyCost) ? (def.energyCost[0] || 0) : 0;
      const energyOk = state.energyFree === undefined ? true : state.energyFree >= eNeed;
      const canAff = def && gold >= def.cost && energyOk;
      const px = bx(previewTile.col + 0.5);
      const pz = bz(previewTile.row + 0.5);
      const colHex = canAff ? (def?.isGenerator ? 0x10b981 : 0x38bdf8) : 0xf43f5e;
      const ghost = this.previewMeshes[selectedType];
      if (ghost) {
        const { m } = getSharedModelAssets();
        const gMat = canAff ? m.previewValid : m.previewInvalid;
        ghost.traverse((o) => { if (o.isMesh) o.material = gMat; });
        ghost.position.set(px, 0.09, pz);
        ghost.visible = true;
      }
      const hasRange = def && !def.isGenerator && def.range > 0;
      if (hasRange) {
        this.rangeRing.position.set(px, 0.105, pz);
        this.rangeRing.scale.setScalar(def.range);
        this.rangeMat.color.setHex(colHex);
        this.rangeRing.visible = true;

        this.rangeFill.position.set(px, 0.102, pz);
        this.rangeFill.scale.setScalar(def.range);
        this.rangeFillMat.color.setHex(colHex);
        this.rangeFill.visible = true;
      } else {
        this.rangeRing.visible = false;
        this.rangeFill.visible = false;
      }

      this.tileHighlight.position.set(px, 0.108, pz);
      this.tileHighlightMat.color.setHex(colHex);
      this.tileHighlight.visible = true;
    } else {
      this.rangeRing.visible = false;
      this.rangeFill.visible = false;
      this.tileHighlight.visible = false;
    }

    // 5. Sync Enemies
    const { m: sharedM } = getSharedModelAssets();
    const activeEnemies = new Set(enemies);
    for (const [en, vis] of this.enemyVisuals.entries()) {
      if (!activeEnemies.has(en)) {
        this.dynamicGroup.remove(vis.root);
        this.enemyVisuals.delete(en);
      }
    }
    for (const en of enemies) {
      let vis = this.enemyVisuals.get(en);
      if (!vis) {
        vis = createEnemyMesh(en.kind, en.bossProfile?.role || null);
        this.dynamicGroup.add(vis.root);
        this.enemyVisuals.set(en, vis);
      }
      const lane = this.lanes[en.lane || 0] || this.lanes[0];
      const wps = lane.waypoints;
      const tgt = wps[en.wp] || wps[wps.length - 1];
      const ang = tgt ? Math.atan2(tgt.y - en.y, tgt.x - en.x) : 0;

      vis.root.position.set(bx(en.x), 0.02, bz(en.y));
      vis.bodyGroup.rotation.y = -ang;

      if (vis.stealthParts) {
        const isRev = en.revealedTimer > 0;
        if (isRev !== vis.wasRevealed) {
          vis.wasRevealed = isRev;
          const mat = isRev ? sharedM.enStealthRevealed : sharedM.enStealthCloaked;
          for (const part of vis.stealthParts) part.material = mat;
        }
      }

      if (vis.spinPart) vis.spinPart.rotation.y = nowSec * (en.enraged ? 6.0 : 3.2);
      if (vis.bossCoreMesh) {
        vis.bossCoreMesh.material = en.enraged
          ? sharedM.bossEnrageCore
          : (en.phase >= 2 ? sharedM.bossPhase2Core : sharedM.bossCore);
      }
      if (vis.flamePart) {
        const flk = 0.85 + 0.35 * Math.sin(nowSec * 36 + en.progress * 4);
        const r = en.kind === 'thermo' ? 0.11 : (en.kind === 'flying' ? 0.07 : 0.08);
        const h = en.kind === 'thermo' ? 0.30 : (en.kind === 'flying' ? 0.22 : 0.24);
        vis.flamePart.scale.set(r, h * flk, r);
      }

      vis.shieldMesh.visible = en.shield > 0;
      if (en.shield > 0) vis.shieldMesh.rotation.y = nowSec * 1.4;
      vis.rootMesh.visible = en.rootTimer > 0;
      vis.thawRing.visible = en.thawTimer > 0;
      vis.frostRing.visible = en.thawTimer <= 0 && en.slowTimer > 0 && en.rootTimer <= 0;
      vis.rendRing.visible = en.rendTimer > 0;
      vis.markRing.visible = en.markTimer > 0;
      vis.stunRing.visible = en.stunTimer > 0;

      // Billboard HP & Shield Bar
      vis.hpGroup.quaternion.copy(this.camera.quaternion);
      const hpFrac = Math.max(0, Math.min(1, en.hp / en.maxHp));
      vis.hpFill.scale.x = Math.max(0.001, vis.barWidth * hpFrac);
      vis.hpFill.position.x = -vis.barWidth * (1 - hpFrac) * 0.5;

      const hasSh = en.maxShield > 0 && en.shield > 0;
      vis.shBg.visible = hasSh;
      vis.shFill.visible = hasSh;
      if (hasSh) {
        const shFrac = Math.max(0, Math.min(1, en.shield / en.maxShield));
        vis.shFill.scale.x = Math.max(0.001, vis.barWidth * shFrac);
        vis.shFill.position.x = -vis.barWidth * (1 - shFrac) * 0.5;
      }
    }

    // 5b. Sync Plasma Mines
    const activeMines = new Set(mines);
    for (const [m, vis] of this.mineVisuals.entries()) {
      if (!activeMines.has(m)) {
        this.dynamicGroup.remove(vis.root);
        this.mineVisuals.delete(m);
      }
    }
    for (const m of mines) {
      let vis = this.mineVisuals.get(m);
      if (!vis) {
        vis = createMineMesh();
        vis.root.position.set(bx(m.x), 0.02, bz(m.y));
        this.dynamicGroup.add(vis.root);
        this.mineVisuals.set(m, vis);
      }
      const pulse = 1 + 0.16 * Math.sin(nowSec * 6.5 + m.id);
      vis.core.scale.set(0.14 * pulse, 0.09 * pulse, 0.14 * pulse);
      vis.ring.scale.set(1.35 * (0.94 + 0.09 * pulse), 1.35 * (0.94 + 0.09 * pulse), 1);
    }

    // 6. Sync Pooled Effects
    this.effects.sync(state, nowSec);

    // 7. Smooth Camera Damping + Short Non-Blocking Boss Intro Nudge + Directional Shake
    if (bossIntro !== this._lastBossIntroObj) {
      this._lastBossIntroObj = bossIntro;
      if (bossIntro) this._bossNudgeCancel = false;
    }

    let desiredX = this.cam.targetX;
    let desiredZ = this.cam.targetZ;
    let desiredDist = this.cam.dist;
    if (bossIntro && !this._userDragging && !this._bossNudgeCancel) {
      const f = Math.sin(Math.min(1, Math.max(0, bossIntro.timer / (bossIntro.maxTimer || 1.7))) * Math.PI);
      const sx = bx(bossIntro.spawnX);
      const sz = bz(bossIntro.spawnY);
      desiredX = this.cam.targetX + (sx - this.cam.targetX) * 0.24 * f;
      desiredZ = this.cam.targetZ + (sz - this.cam.targetZ) * 0.24 * f;
      desiredDist = Math.max(8.5, this.cam.dist - 1.15 * f);
    }

    const damp = 1 - Math.exp(-10 * Math.min(0.05, rawDt));
    this.cam.curTargetX += (desiredX - this.cam.curTargetX) * damp;
    this.cam.curTargetZ += (desiredZ - this.cam.curTargetZ) * damp;
    this.cam.curYaw += (this.cam.yaw - this.cam.curYaw) * damp;
    this.cam.curPitch += (this.cam.pitch - this.cam.curPitch) * damp;
    this.cam.curDist += (desiredDist - this.cam.curDist) * damp;

    let sx = 0;
    let sz = 0;
    if (shakeTime > 0 && shakeMag > 0) {
      const qScale = this.gfx.quality === 'low' ? 0.45 : 0.72;
      const amp = shakeMag * 0.028 * qScale;
      const dirKick = Math.sin(nowSec * 52) * amp;
      sx = (shakeDirX ? shakeDirX * dirKick : 0) + (Math.random() * 2 - 1) * amp * 0.55;
      sz = (shakeDirY ? shakeDirY * dirKick : 0) + (Math.random() * 2 - 1) * amp * 0.55;
    }

    const horiz = Math.cos(this.cam.curPitch) * this.cam.curDist;
    const camY = Math.sin(this.cam.curPitch) * this.cam.curDist;
    const camX = this.cam.curTargetX + Math.sin(this.cam.curYaw) * horiz + sx;
    const camZ = this.cam.curTargetZ + Math.cos(this.cam.curYaw) * horiz + sz;

    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(this.cam.curTargetX, 0.12, this.cam.curTargetZ);

    if (this.gfx.bloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
