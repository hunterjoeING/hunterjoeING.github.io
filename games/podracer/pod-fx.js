import * as THREE from 'three';
import { QUALITY } from './pod-settings.js?v=0.2.0';

import { SparkShower } from './pod-sparks.js?v=0.2.0';

const CAP = QUALITY.at(-1).cloudParticles;
const dummy = new THREE.Object3D(), ink = new THREE.Color();
const colors = { dust: 0xdba56f, smoke: 0x91837a, soot: 0x5c4b41, debris: 0x945c42 };

export class Trail {
  constructor(scene) {
    this.pool = Array.from({ length: CAP }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, total: 1, size: 1, kind: 'dust' }));
    this.sparks = new SparkShower(scene);
    const geo = new THREE.PlaneGeometry(1, 1);
    this.opacity = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 2), 2).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('particleOpacity', this.opacity);
    const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
    mat.onBeforeCompile = shader => {
      shader.vertexShader = 'attribute vec2 particleOpacity; varying vec2 cloudStyle; varying vec2 dustUv;\n' +
        shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n dustUv=uv; cloudStyle=particleOpacity;');
      shader.fragmentShader = 'varying vec2 cloudStyle, dustUv;\n' +
        shader.fragmentShader.replace('#include <alphamap_fragment>', `
          #include <alphamap_fragment>
          vec2 uv = dustUv * 2. - 1.;
          float curls = sin(uv.x*9.+uv.y*4.)*sin(uv.y*7.-uv.x*3.);
          float lumps = sin(uv.x*15.-uv.y*6.)*sin(uv.y*13.+uv.x*2.);
          float cloud = (1.-dot(uv,uv))* (.87 + .17*curls + .08*lumps);
          float lowerFade = mix(1.,smoothstep(-.83,-.08,uv.y),cloudStyle.y);
          diffuseColor.a *= cloudStyle.x * lowerFade * pow(max(0.,cloud),1.8);
        `);
    };
    this.mesh = new THREE.InstancedMesh(geo, mat, CAP);
    this.shards = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1), new THREE.MeshStandardMaterial({ color: 0x84543a, roughness: .97 }), CAP);
    this.shards.count = this.mesh.count = 0;
    this.shards.frustumCulled = this.mesh.frustumCulled = false;
    // Exhaust is a transparent overlay, never an occluder in the shadow or AO pass.
    this.mesh.castShadow = this.mesh.receiveShadow = false;
    this.mesh.renderOrder = 4;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, ink.setHex(0xffffff));
    scene.add(this.mesh, this.shards);
    this.cursor = 0;
    this.cap = CAP;
  }

  clear() {
    for (const p of this.pool) p.life = 0;
    this.sparks.clear();
  }
  clearSmoke() { for (const p of this.pool) if (p.kind === 'smoke' || p.kind === 'soot') p.life = 0; }
  clearDust() { for (const p of this.pool) if (p.kind === 'dust') p.life = 0; }
  setCap(value) {
    for (let i = value; i < this.cap; i++) this.pool[i].life = 0;
    this.cap = value;
    this.cursor %= value;
  }

  spawn(frame, pos, side, kind, strength = 1, carry = 0, age = 0) {
    const p = this.pool[this.cursor];
    this.cursor = (this.cursor + 1) % this.cap;
    const dust = kind === 'dust', smoke = kind === 'smoke' || kind === 'soot';
    p.kind = kind;
    p.p.copy(pos).addScaledVector(frame.right, side);
    const wakeSpeed = dust ? carry * .91 - 1.8 : smoke ? carry * .94 - 2.1 : carry * .30 - 4;
    p.v.copy(frame.tangent).multiplyScalar(wakeSpeed);
    p.v.addScaledVector(frame.right, side * (dust ? 7.7 : .38) +
      (Math.random() - .5) * (dust ? 5.6 : smoke ? 2.2 : 16));
    p.v.y += dust ? .21 + Math.random() * .71 : smoke ? 1.55 + Math.random() * 1.62 : 3 + Math.random() * 7;
    p.size = (dust ? 1.22 + Math.random() * .95 : smoke ? .65 + Math.random() * .53 : .67) * strength;
    p.total = dust ? .90 + Math.random() * .63 : smoke ? 1.09 + Math.random() * .44 : .27 + Math.random() * .37;
    p.life = p.total * (1 - age);
    p.color = colors[kind];
  }

  burst(frame, pos, side, sparks, speed) {
    if (sparks) {
      this.sparks.scatter(frame, pos, speed, .75);
      return;
    }
    for (let i = 0; i < 20; i++)
      this.spawn(frame, pos, side, i % 3 ? 'debris' : 'dust', 1, speed * .52);
  }

  advance(dt) {
    for (let i = 0; i < this.cap; i++) {
      const p = this.pool[i];
      if (p.life <= 0) continue;
      p.life -= dt;
      p.p.addScaledVector(p.v, dt);
      if (p.kind === 'debris') p.v.y -= 18 * dt;
      else p.v.multiplyScalar(Math.exp(-dt * (p.kind === 'dust' ? .86 : .76)));
    }
    this.sparks.update(dt);
  }

  draw(camera) {
    let active = 0, shards = 0;
    for (let i = 0; i < this.cap; i++) {
      const p = this.pool[i];
      if (p.life <= 0) continue;
      const t = p.life / p.total;
      dummy.position.copy(p.p);
      const dust = p.kind === 'dust';
      const size = p.size * (p.kind === 'debris' ? Math.sqrt(t) : .72 + (1 - t) * (dust ? 2.14 : 1.95));
      if (p.kind === 'debris') {
        dummy.rotation.set(i + t*5, i*.53 + t*4, 0);
        dummy.scale.set(size*.76, size*.35, size*.54);
        dummy.updateMatrix();
        this.shards.setMatrixAt(shards++, dummy.matrix);
        continue;
      }
      dummy.quaternion.copy(camera.quaternion);
      dummy.rotateZ(dust ? i * 2.399 + t * .24 : .26 * Math.sin(i * 2.399));
      dummy.scale.set(size * (dust ? 1.32 : .88), size, 1);
      dummy.updateMatrix();
      this.mesh.setMatrixAt(active, dummy.matrix);
      this.mesh.setColorAt(active, ink.setHex(p.color));
      const fade = Math.min(1, (1 - t) * (dust ? 32 : 20)) * Math.pow(t, .45);
      const peak = dust ? .67 : p.kind === 'soot' ? .58 : .43;
      this.opacity.setXY(active++, fade * peak, dust ? 0 : 1);
    }
    this.shards.count = shards;
    this.shards.instanceMatrix.needsUpdate = true;
    this.mesh.count = active;
    this.mesh.instanceMatrix.needsUpdate = this.mesh.instanceColor.needsUpdate = this.opacity.needsUpdate = true;
    this.sparks.draw(camera);
  }
}
