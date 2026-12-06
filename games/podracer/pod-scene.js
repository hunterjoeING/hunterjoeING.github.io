import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { attachWebGLRecovery } from '../../shared/webgl-recovery.js';
import { CanyonTrack, frame } from './pod-track.js?v=0.2.0';
import { PodracerModel } from './pod-craft.js?v=0.2.0&r=6';
import { CanyonRenderer } from './pod-ao.js?v=0.2.0';
import { DesertSky } from './pod-sky.js?v=0.2.0&r=6';
import { GroundContacts } from './pod-details.js?v=0.2.0';
import { DustEmitters } from './pod-dust.js?v=0.2.0&r=6';
import { DAMAGE } from './pod-damage.js?v=0.2.0';
import { DRIVERS } from './pod-results.js?v=0.2.0';
import { Trail } from './pod-fx.js?v=0.2.0&r=6';
import { gridPod } from './pod-grid.js?v=0.2.0';
import { QUALITY, GraphicsPolicy } from './pod-settings.js?v=0.2.0';
import { JUMP, LENGTH, caveShade, halfWidth, smooth, wrap } from './pod-course.js?v=0.2.0';
export class PodScene {
  constructor(canvas, stage, settings) {
    this.stage = stage;
    this.settings = settings;
    this.time = 0;
    const scene = this.scene = new THREE.Scene();
    const renderer = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const capable = renderer.extensions.has('EXT_color_buffer_float');
    this._envRT = null;
    this._rebuildEnvironment = () => {
      if (!capable) return;
      if (this._envRT) {
        this._envRT.dispose();
        this._envRT = null;
      }
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      this._envRT = pmrem.fromScene(room, .04);
      scene.environment = this._envRT.texture;
      scene.environmentIntensity = .32;
      pmrem.dispose();
      room.dispose();
    };
    this._rebuildEnvironment();
    this.camera = new THREE.PerspectiveCamera(54, 1, .22, 780);
    this.sky = new DesertSky(scene);
    this.sky.bindCamera(this.camera);
    this.caveLight = new THREE.PointLight(0xffddb1, 0, 28);
    scene.add(this.caveLight);
    this.track = new CanyonTrack(scene);
    this.craft = new PodracerModel();
    scene.add(this.craft.root);
    this.grid = DRIVERS.slice(1).map(r => gridPod(r.color));
    this.ghost = gridPod(0xb4f6ef, true);
    for (const pod of [...this.grid, this.ghost])
      scene.add(pod.root);
    this.fx = new Trail(scene);
    this.dust = new DustEmitters();
    this.contacts = new GroundContacts(scene);
    this.policy = new GraphicsPolicy(settings, window.innerWidth, navigator, new URLSearchParams(location.search).get('ao'), capable);
    this.pipe = new CanyonRenderer(renderer, scene, this.camera, this.policy.capable);
    this.f = frame();
    this.camTarget = new THREE.Vector3();
    this.camPos = new THREE.Vector3();
    this.resultAim = new THREE.Vector3();
    this.smoothU = 0;
    this.contactView = null;
    this.snap = true;
    this.applySettings();
    this.applyTheme(document.documentElement.dataset.theme === 'light');
    new ResizeObserver(() => this.resize()).observe(stage);

    this.webglRecovery = attachWebGLRecovery({
      renderer,
      scene,
      camera: this.camera,
      getSize: () => ({
        width: Math.max(1, this.stage.clientWidth || window.innerWidth),
        height: Math.max(1, this.stage.clientHeight || window.innerHeight),
        updateStyle: false
      }),
      getPixelRatio: () => Math.min(window.devicePixelRatio || 1, QUALITY[this.policy.quality].dpr),
      onRebuildEnvironment: () => this._rebuildEnvironment(),
      onRebuildComposer: () => {
        const level = this.pipe.level;
        this.pipe.level = -1;
        this.pipe.configure(level);
        this.resize();
      },
      onAfterRestore: () => {
        this.policy.resetMeter();
      }
    });
  }

  isPaused() { return Boolean(this.webglRecovery?.isPaused()); }
  isInGracePeriod() { return Boolean(this.webglRecovery?.isInGracePeriod()); }
  clampDelta(dt) { return this.webglRecovery ? this.webglRecovery.clampDelta(dt) : Math.min(0.05, Math.max(0, dt)); }

  applyTheme(day) { this.sky.theme(day); }
  applySettings() {
    const q = QUALITY[this.policy.quality];
    this.contacts.mesh.visible = this.settings.shadows;
    this.track.setDensity(q.scenery);
    this.fx.setCap(q.cloudParticles);
    this.fx.sparks.setCap(q.particles);
    this.renderer.shadowMap.enabled = this.sky.sun.castShadow = this.settings.shadows;
    this.pipe.configure(this.policy.ao);
    this.resize();
  }

  resize() {
    const w = Math.max(1, this.stage.clientWidth), h = Math.max(1, this.stage.clientHeight);
    this.viewWidth = w;
    this.viewHeight = h;
    this.mobileFill = 1 - smooth(480, 790, w);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.pipe.resize(w, h, Math.min(window.devicePixelRatio || 1, QUALITY[this.policy.quality].dpr));
  }

  burst(s, u, side, sparks, speed) {
    this.track.sampleAt(s, this.f);
    this.track.trackToWorld(s, sparks ? u + side : u, .5, this.camTarget);
    this.fx.burst(this.f, this.camTarget, side, sparks, speed);
  }

  impact(s, u, height, energy, carry) {
    this.track.sampleAt(s, this.f);
    this.track.trackToWorld(s, u, height + 1.1, this.camTarget);
    this.fx.sparks.scatter(this.f, this.camTarget, carry, energy, true);
  }

  land(state) { this.dust.land(this.track, this.f, this.fx, state); }

  previewDamage(state) { this.dust.previewSmoke(this.track, this.f, this.fx, state); }

  advanceEffects(dt, state) {
    if (!dt) return;
    this.fx.advance(dt);
    const cruising = state.isPlaying || state.finishTime !== null && !state.result;
    if (cruising || state.result)
      this.dust.emit(dt, this.track, this.f, this.fx, state, 0);
    if (cruising) {
      for (let i = 0; i < state.rivals.length; i++) {
        const rival = state.rivals[i];
        const distance = Math.abs(wrap(rival.distance + rival.coastDistance) - state.s);
        if (distance < 140 || distance > LENGTH - 140)
          this.dust.emit(dt, this.track, this.f, this.fx, rival, i + 1);
      }
    }
  }

  renderFrame(dt, state) {
    this.time += dt;
    const { s, u, y, boostLevel, rivals } = state, camera = this.camera, track = this.track;
    const pod = this.craft.root;
    track.trackToWorld(s, u, .42 + y, pod.position, pod.quaternion);
    this.craft.updateVisuals(dt, this.time, state);
    this.contacts.place(track, 0, s, u, y);
    for (let i = 0; i < rivals.length; i++) {
      const r = rivals[i], model = this.grid[i];
      const rivalS = wrap(r.distance + r.coastDistance);
      track.trackToWorld(rivalS, r.u, .4 + r.y, model.root.position, model.root.quaternion);
      const recoil = Math.tanh(r.lateralVel / 11);
      model.root.rotateZ(r.retired ? .16 * Math.sign(r.u) : -.39 * recoil);
      model.root.rotateY(-.16 * recoil);
      this.contacts.place(track, i + 1, rivalS, r.u, r.y);
      const critical = r.hull >= DAMAGE.critical;
      for (let j = 0; j < model.flames.length; j++) {
        const flame = model.flames[j];
        flame.visible = !r.retired;
        flame.scale.z = critical ? .68 + .29*Math.sin(this.time*(29+j*19) + i) : 1;
      }
      model.wake.visible = state.isPlaying && state.draftRival === r;
    }
    this.ghost.root.visible = state.showGhost;
    if (state.showGhost) {
      const g = state.ghostPose;
      track.trackToWorld(g.s, g.u, .44 + g.y, this.ghost.root.position, this.ghost.root.quaternion);
    }
    const finished = state.finishTime !== null;
    const resultView = finished ? smooth(0, 2.5, state.rollTime) : 0;
    track.finishGate.visible = !finished && !(state.result && (s < 23 || s > LENGTH - 14));
    this.smoothU = this.snap ? u : this.smoothU + (u - this.smoothU) * (1 - Math.exp(-dt * 14));
    const contact = this.contactView;
    const inspectionShift = contact ? (contact.u - u) * .5 : 0;
    const back = (camera.aspect < .8 ? 9.1 : 8.2) + (contact ? (camera.aspect < .8 ? 4.4 : 2.5) : 0) + resultView * 6.6;
    const overlook = smooth(JUMP.lip - 26, JUMP.lip + 3, s) * (1 - smooth(JUMP.end - 7, JUMP.end + 22, s));
    const lift = overlook * 1.65 + resultView * 2.6;
    track.trackToWorld(s - back, this.smoothU * .98 + inspectionShift, 3.9 + y * .7 + lift, this.camPos);
    track.trackToWorld(s + 12 + resultView * 10, u * .88 + inspectionShift,
      1.55 + y * .32 - overlook * 1.7 + resultView * 6.7, this.camTarget);
    const viewX = this.camTarget.x - this.camPos.x, viewZ = this.camTarget.z - this.camPos.z;
    const viewLength = Math.hypot(viewX, viewZ);
    const planet = this.sky.uniforms.planetDir.value;
    const planetLength = Math.hypot(planet.x, planet.z);
    const alignment = (viewX * planet.x + viewZ * planet.z) / (viewLength * planetLength);
    const panorama = smooth(.31, .88, alignment) * smooth(9, 15, halfWidth(s)) * (1 - caveShade(s)) * (1 - overlook);
    const pan = contact ? 0 : panorama * (camera.aspect < .8 ? .18 : .13);
    this.camTarget.x += (viewLength * planet.x / planetLength - viewX) * pan;
    this.camTarget.z += (viewLength * planet.z / planetLength - viewZ) * pan;
    this.camTarget.y += panorama * 1.25;
    if (resultView > 0) {
      // Keep the planet away from the highly stretched edge rays of a portrait view.
      const heading = Math.atan2(planet.z, planet.x) + (camera.aspect < .8 ? .087 : .182);
      const pitch = Math.asin(planet.y) - .294;
      this.resultAim.set(Math.cos(heading), Math.tan(pitch), Math.sin(heading));
      this.resultAim.multiplyScalar(viewLength).add(this.camPos);
      this.camTarget.lerp(this.resultAim, resultView);
    }
    camera.position.copy(this.camPos);
    camera.position.y += Math.sin(this.time * 63) * state.shakeAmount * .25;
    camera.position.x += Math.cos(this.time * 46) * state.shakeAmount * .17;
    camera.lookAt(this.camTarget);
    if (this.skyView) {
      camera.position.y += 190;
      this.camTarget.copy(planet).add(this.sky.uniforms.sunDir.value).normalize().multiplyScalar(90).add(camera.position);
      camera.lookAt(this.camTarget);
    }
    const fov = this.skyView ? (camera.aspect < .8 ? 116 : 65) :
      (camera.aspect < .8 ? 63 : 54) + boostLevel * 5 + panorama * 10 + (contact ? 8 : 0) + resultView * 5;
    const fovChanged = Math.abs(camera.fov - fov) > .025;
    if (fovChanged)
      camera.fov = this.snap ? fov : camera.fov + (fov - camera.fov) * Math.min(1, dt * 7);
    if (!this.skyView && resultView > 0) {
      // A lens shift holds the ring above the results panel without pitching farther off-axis.
      const lift = this.viewHeight * resultView * (camera.aspect < .8 ? .15 : .08);
      camera.setViewOffset(this.viewWidth, this.viewHeight, 0, lift, this.viewWidth, this.viewHeight);
    } else if (camera.view?.enabled) {
      camera.clearViewOffset();
    } else if (fovChanged) {
      camera.updateProjectionMatrix();
    }
    this.snap = false;
    const shade = this.skyView ? 0 : caveShade(s);
    this.sky.update(pod.position, shade, this.mobileFill);
    this.scene.environmentIntensity = .32 - (.13 - .06 * this.mobileFill) * shade;
    this.caveLight.intensity = shade * (52 + 37 * this.mobileFill);
    if (shade > 0)
      track.trackToWorld(s + 5, u, 3.6 + y, this.caveLight.position);
    track.animateEntities(this.time, s);
    this.advanceEffects(dt, state);
    camera.updateMatrixWorld();
    this.sky.projectPlanet(camera);
    this.fx.draw(camera);
    this.pipe.glare?.update(camera, this.sky.uniforms.sunDir.value, this.sky.uniforms.companionDir.value);
    this.pipe.render(dt);
  }
}
