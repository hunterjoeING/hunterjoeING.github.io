import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CanyonTrack, frame } from './pod-track.js?v=0.2.0';
import { PodracerModel } from './pod-craft.js?v=0.2.0';
import { CanyonRenderer } from './pod-ao.js?v=0.2.0';
import { DesertSky } from './pod-sky.js?v=0.2.0';
import { GroundContacts } from './pod-details.js?v=0.2.0';
import { Trail } from './pod-fx.js?v=0.2.0';
import { gridPod } from './pod-grid.js?v=0.2.0';
import { QUALITY, GraphicsPolicy } from './pod-settings.js?v=0.2.0';
import { JUMP, caveShade, smooth, wrap } from './pod-course.js?v=0.2.0';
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
    if (capable) {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      scene.environment = pmrem.fromScene(room, .04).texture;
      scene.environmentIntensity = .32;
      pmrem.dispose();
      room.dispose();
    }
    this.camera = new THREE.PerspectiveCamera(54, 1, .22, 780);
    this.sky = new DesertSky(scene);
    this.caveLight = new THREE.PointLight(0xffddb1, 0, 28);
    scene.add(this.caveLight);
    this.track = new CanyonTrack(scene);
    this.craft = new PodracerModel();
    scene.add(this.craft.root);
    this.grid = [0xffaa29, 0x23c1b7, 0xcc536d].map(color => gridPod(color));
    this.ghost = gridPod(0xb4f6ef, true);
    for (const pod of [...this.grid, this.ghost])
      scene.add(pod.root);
    this.fx = new Trail(scene);
    this.contacts = new GroundContacts(scene);
    this.policy = new GraphicsPolicy(settings, window.innerWidth, navigator, new URLSearchParams(location.search).get('ao'), capable);
    this.pipe = new CanyonRenderer(renderer, scene, this.camera, this.policy.capable);
    this.f = frame();
    this.camTarget = new THREE.Vector3();
    this.camPos = new THREE.Vector3();
    this.smoothU = 0;
    this.snap = true;
    this.applySettings();
    this.applyTheme(document.documentElement.dataset.theme === 'light');
    new ResizeObserver(() => this.resize()).observe(stage);
  }

  applyTheme(day) { this.sky.theme(day); }
  applySettings() {
    const q = QUALITY[this.policy.quality];
    this.contacts.mesh.visible = this.settings.shadows;
    this.track.setDensity(q.scenery);
    this.fx.cap = q.particles;
    this.renderer.shadowMap.enabled = this.sky.sun.castShadow = this.settings.shadows;
    this.pipe.configure(this.policy.ao);
    this.resize();
  }

  resize() {
    const w = Math.max(1, this.stage.clientWidth), h = Math.max(1, this.stage.clientHeight);
    this.mobileFill = 1 - smooth(480, 790, w);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.pipe.resize(w, h, Math.min(window.devicePixelRatio || 1, QUALITY[this.policy.quality].dpr));
  }

  burst(s, u, side, sparks) {
    this.track.sampleAt(s, this.f);
    this.track.trackToWorld(s, u, .5, this.camTarget);
    this.fx.burst(this.f, this.camTarget, side, sparks);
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
      track.trackToWorld(wrap(r.distance), r.u, .4 + r.y, model.root.position, model.root.quaternion);
      this.contacts.place(track, i + 1, r.distance, r.u, r.y);
      model.wake.visible = state.isPlaying && state.draftRival === r;
    }
    this.ghost.root.visible = state.showGhost;
    if (state.showGhost) {
      const g = state.ghostPose;
      track.trackToWorld(g.s, g.u, .44 + g.y, this.ghost.root.position, this.ghost.root.quaternion);
    }
    this.smoothU = this.snap ? u : this.smoothU + (u - this.smoothU) * (1 - Math.exp(-dt * 14));
    const back = camera.aspect < .8 ? 9.1 : 8.2;
    const overlook = smooth(JUMP.lip - 26, JUMP.lip + 3, s) * (1 - smooth(JUMP.end - 7, JUMP.end + 22, s));
    track.trackToWorld(s - back, this.smoothU * .98, 3.9 + y * .7 + overlook * 1.65, this.camPos);
    track.trackToWorld(s + 12, u * .88, 1.55 + y * .32 - overlook * 1.7, this.camTarget);
    camera.position.copy(this.camPos);
    camera.position.y += Math.sin(this.time * 68) * state.shakeAmount * .22;
    camera.lookAt(this.camTarget);
    const fov = (camera.aspect < .8 ? 63 : 54) + boostLevel * 5;
    if (Math.abs(camera.fov - fov) > .025) {
      camera.fov = this.snap ? fov : camera.fov + (fov - camera.fov) * Math.min(1, dt * 7);
      camera.updateProjectionMatrix();
    }
    this.snap = false;
    const shade = caveShade(s);
    this.sky.update(pod.position, camera.position, shade, this.mobileFill);
    this.scene.environmentIntensity = .32 - (.13 - .06 * this.mobileFill) * shade;
    this.caveLight.intensity = shade * (52 + 37 * this.mobileFill);
    if (shade > 0)
      track.trackToWorld(s + 5, u, 3.6 + y, this.caveLight.position);
    track.animateEntities(this.time, s);
    track.sampleAt(s, this.f);
    this.fx.update(dt, this.f, pod.position, camera, state);
    this.pipe.render(dt);
  }
}
