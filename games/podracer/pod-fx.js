import * as THREE from 'three';
import { inGap } from './pod-course.js?v=0.2.0';
import { QUALITY } from './pod-settings.js?v=0.2.0';
const CAP = QUALITY.at(-1).particles;
const dummy = new THREE.Object3D(), ink = new THREE.Color();
export class Trail {
  constructor(scene) {
    this.pool = Array.from({ length: CAP }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, total: 1, size: 1, kind: 'dust' }));
    const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, vertexColors: false });
    mat.onBeforeCompile = shader => {
      shader.vertexShader = 'varying vec2 dustUv;\n' + shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n dustUv=uv;');
      shader.fragmentShader = 'varying vec2 dustUv;\n' + shader.fragmentShader.replace('#include <alphamap_fragment>', '#include <alphamap_fragment>\n float r=length(dustUv-.5)*2.; diffuseColor.a*=.48*pow(max(0.,1.-r*r),2.);');
    };
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, CAP);
    this.shards = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1), new THREE.MeshStandardMaterial({ color: 0x84543a, roughness: .97 }), CAP);
    this.shards.count = 0;
    this.shards.frustumCulled = false;
    scene.add(this.shards);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(this.mesh);
    this.cursor = 0;
    this.cap = CAP;
    this.emission = 0;
  }

  spawn(frame, pos, side, kind) {
    const p = this.pool[this.cursor++ % this.cap];
    const dust = kind === 'dust', sparks = kind === 'spark', wisp = kind === 'wisp';
    p.kind = kind;
    p.p.copy(pos).addScaledVector(frame.right, side).addScaledVector(frame.tangent, dust ? -2 : 0);
    p.v.copy(frame.tangent).multiplyScalar(dust ? -7 : -3).addScaledVector(frame.right, (Math.random() - .5) * (dust ? 4 : 12));
    p.v.y += dust ? 1.15 : 2 + Math.random() * 8;
    if (wisp) {
      p.p.addScaledVector(frame.tangent, 16 + Math.random() * 25);
      p.p.y += .3 + Math.random() * .9;
      p.v.multiplyScalar(.09);
    }
    p.size = dust ? 1.2 + Math.random() * .9 : sparks ? .26 : .66;
    p.total = p.life = wisp ? .52 : dust ? .65 + Math.random() * .35 : .32 + Math.random() * .43;
    p.color = wisp ? 0xe7ba87 : dust ? 0xc79770 : sparks ? 0xffcf6b : 0x945c42;
  }

  burst(frame, pos, side, sparks) {
    for (let i = 0; i < (sparks ? 13 : 28); i++)
      this.spawn(frame, pos, side, sparks ? 'spark' : i % 3 ? 'debris' : 'dust');
  }

  update(dt, frame, pos, camera, state) {
    this.emission += state.speedRatio * dt * (this.cap * .56) * (1 + state.boostLevel);
    while (this.emission >= 1) {
      this.emission--;
      if (state.isPlaying && state.y < 1.3 && !inGap(state.s)) {
        if (this.cursor % 4 === 0)
          this.spawn(frame, pos, (this.cursor % 8 ? 1 : -1) * (3 + Math.random() * 5), 'wisp');
        else
          this.spawn(frame, pos, (Math.random() - .5) * 2.4, 'dust');
      }
    }
    let active = 0, shards = 0;
    for (let i = 0; i < this.cap; i++) {
      const p = this.pool[i];
      if (p.life <= 0)
        continue;
      p.life = Math.max(0, p.life - dt);
      const t = p.life / p.total;
      p.p.addScaledVector(p.v, dt);
      if (p.kind === 'spark' || p.kind === 'debris')
        p.v.y -= 18 * dt;
      dummy.position.copy(p.p);
      dummy.quaternion.copy(camera.quaternion);
      const size = p.size * (p.kind === 'dust' ? (1.8 - t) * Math.sqrt(t) : t);
      if (p.kind === 'debris') {
        dummy.rotation.set(i + t * 5, i * .53 + t * 4, 0);
        dummy.scale.set(size * .76, size * .35, size * .54);
        dummy.updateMatrix();
        this.shards.setMatrixAt(shards++, dummy.matrix);
        continue;
      }
      if (p.kind === 'wisp') {
        dummy.lookAt(dummy.position.x + frame.up.x, dummy.position.y + frame.up.y, dummy.position.z + frame.up.z);
        dummy.rotateZ(Math.atan2(frame.tangent.x, frame.tangent.z));
        dummy.scale.set(.22, 2.8 * Math.sqrt(t), 1);
      }
      else
        dummy.scale.set(size * (p.kind === 'dust' ? 1.65 : .55), size, 1);
      dummy.updateMatrix();
      this.mesh.setMatrixAt(active, dummy.matrix);
      this.mesh.setColorAt(active++, ink.setHex(p.color));
    }
    this.shards.count = shards;
    this.shards.instanceMatrix.needsUpdate = true;
    this.mesh.count = active;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor)
      this.mesh.instanceColor.needsUpdate = true;
  }
}
