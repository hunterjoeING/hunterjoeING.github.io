import * as THREE from 'three';
import { smooth } from './pod-course.js?v=0.2.0';
import { QUALITY } from './pod-settings.js?v=0.2.0';
import { SparkShower } from './pod-sparks.js?v=0.2.0';

const CAP = QUALITY.at(-1).cloudParticles;
export const SAND_WAKE = { carry: .96, drag: .66, life: 1.18, lifeSpread: .62, peakOpacity: .83 };
const dummy = new THREE.Object3D(), ink = new THREE.Color();
const colors = { dust: 0xe4ba8f, smoke: 0x9a958e, soot: 0x929da8, debris: 0x945c42 };

function cloudMesh(smoke) {
  const geometry = new THREE.PlaneGeometry(1, 1);
  const opacity = new THREE.InstancedBufferAttribute(new Float32Array(CAP), 1).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('particleOpacity', opacity);
  const material = new THREE.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    blending: smoke ? THREE.AdditiveBlending : THREE.NormalBlending
  });
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute float particleOpacity; varying float cloudOpacity; varying vec2 cloudUv;\n' +
      shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n cloudUv=uv; cloudOpacity=particleOpacity;');
    shader.fragmentShader = 'varying float cloudOpacity; varying vec2 cloudUv;\n' +
      shader.fragmentShader.replace('#include <alphamap_fragment>', `
        #include <alphamap_fragment>
        vec2 p=cloudUv*2.-1.;
        float curls=sin(p.x*8.+p.y*4.)*sin(p.y*7.-p.x*3.);
        float lumps=sin(p.x*13.-p.y*5.)*sin(p.y*11.+p.x*2.);
        float shape=(1.-dot(p,p))*(.78+.23*curls+.11*lumps);
        float bottom=smoothstep(-.94,-.12,p.y);
        diffuseColor.a*=cloudOpacity*pow(max(0.,shape),1.52)*bottom;
        diffuseColor.rgb *= .88+.16*p.y+.10*curls;
      `);
  };
  const mesh = new THREE.InstancedMesh(geometry, material, CAP);
  mesh.count = 0;
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = false;
  mesh.renderOrder = smoke ? 5 : 4;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.setColorAt(0, ink.setHex(0xffffff));
  return { mesh, opacity };
}

export class Trail {
  constructor(scene) {
    this.pool = Array.from({ length: CAP }, () => ({
      p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, total: 1, size: 1, shade: 1, kind: 'dust'
    }));
    this.sparks = new SparkShower(scene);
    const dust = cloudMesh(false), smoke = cloudMesh(true);
    this.mesh = dust.mesh;
    this.opacity = dust.opacity;
    this.smokeMesh = smoke.mesh;
    this.smokeOpacity = smoke.opacity;
    this.shards = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1),
      new THREE.MeshStandardMaterial({ color: 0x84543a, roughness: .97 }), CAP);
    this.shards.count = 0;
    this.shards.frustumCulled = false;
    scene.add(this.mesh, this.smokeMesh, this.shards);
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
    const wakeSpeed = dust ? carry * SAND_WAKE.carry - .6 : smoke ? carry * .91 - 2.1 : carry * .30 - 4;
    p.v.copy(frame.tangent).multiplyScalar(wakeSpeed);
    p.v.addScaledVector(frame.right, side * (dust ? 10.2 : .38) +
      (Math.random() - .5) * (dust ? 3.2 : smoke ? 1.65 : 16));
    p.v.y += dust ? .12 + Math.random() * .52 : smoke ? 2.1 + Math.random() * 1.78 : 3 + Math.random() * 7;
    p.size = (dust ? 1.47 + Math.random() * .88 : smoke ? .70 + Math.random() * .49 : .67) * strength;
    p.total = dust ? SAND_WAKE.life + Math.random() * SAND_WAKE.lifeSpread : smoke ? 1.05 + Math.random() * .43 : .27 + Math.random() * .37;
    p.life = p.total * (1 - age);
    p.shade = .77 + Math.random() * .26;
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
    const sandDrag = Math.exp(-dt * SAND_WAKE.drag), smokeDrag = Math.exp(-dt * .73);
    for (let i = 0; i < this.cap; i++) {
      const p = this.pool[i];
      if (p.life <= 0) continue;
      p.life -= dt;
      p.p.addScaledVector(p.v, dt);
      if (p.kind === 'debris') p.v.y -= 18 * dt;
      else p.v.multiplyScalar(p.kind === 'dust' ? sandDrag : smokeDrag);
    }
    this.sparks.update(dt);
  }

  draw(camera) {
    let sand = 0, smoke = 0, shards = 0;
    const view = camera.matrixWorldInverse.elements;
    for (let i = 0; i < this.cap; i++) {
      const p = this.pool[i];
      if (p.life <= 0) continue;
      const life = p.life / p.total, age = 1 - life, dust = p.kind === 'dust';
      dummy.position.copy(p.p);
      if (p.kind === 'debris') {
        const size = p.size * Math.sqrt(life);
        dummy.rotation.set(i + life * 5, i * .53 + life * 4, 0);
        dummy.scale.set(size * .76, size * .35, size * .54);
        dummy.updateMatrix();
        this.shards.setMatrixAt(shards++, dummy.matrix);
        continue;
      }
      const size = p.size * (.71 + age * (dust ? 1.77 : 1.95));
      dummy.quaternion.copy(camera.quaternion);
      dummy.rotateZ(dust ? .30 * Math.sin(i * 2.399) : .20 * Math.sin(i * 2.399));
      dummy.scale.set(size * (dust ? 1.18 : .87), size, 1);
      dummy.updateMatrix();
      // Large billboards fade out before crossing the near plane of a low chase camera.
      const depth = -(p.p.x * view[2] + p.p.y * view[6] + p.p.z * view[10] + view[14]);
      const nearFade = smooth(.65, 2.65, depth);
      if (nearFade <= 0) continue;
      const target = dust ? this.mesh : this.smokeMesh;
      const opacity = dust ? this.opacity : this.smokeOpacity;
      const index = dust ? sand++ : smoke++;
      const fade = Math.min(1, age * (dust ? 55 : 21)) * Math.pow(life, .52);
      const peak = dust ? SAND_WAKE.peakOpacity : p.kind === 'soot' ? .23 : .16;
      target.setMatrixAt(index, dummy.matrix);
      target.setColorAt(index, ink.setHex(colors[p.kind]).multiplyScalar(p.shade));
      opacity.setX(index, fade * peak * nearFade);
    }
    this.mesh.count = sand;
    this.smokeMesh.count = smoke;
    this.shards.count = shards;
    this.mesh.instanceMatrix.needsUpdate = this.mesh.instanceColor.needsUpdate = this.opacity.needsUpdate = true;
    this.smokeMesh.instanceMatrix.needsUpdate = this.smokeMesh.instanceColor.needsUpdate = this.smokeOpacity.needsUpdate = true;
    this.shards.instanceMatrix.needsUpdate = true;
    this.sparks.draw(camera);
  }
}
