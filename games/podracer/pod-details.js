import * as THREE from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';
import { inGap, wrap } from './pod-course.js?v=0.2.0';
const up = new THREE.Vector3(0, 1, 0);
export class CableHarness {
  constructor(craft) {
    this.craft = craft;
    this.inv = new THREE.Matrix4();
    this.a = new THREE.Vector3();
    this.b = new THREE.Vector3();
    this.last = new THREE.Vector3();
    this.next = new THREE.Vector3();
    this.dir = new THREE.Vector3();
    this.obj = new THREE.Object3D();
    this.mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(.031, .031, 1, 6), new THREE.MeshStandardMaterial({ color: 0x40382e, roughness: .66, metalness: .34 }), 16);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    craft.root.add(this.mesh);
  }

  update(time) {
    const c = this.craft;
    c.root.updateMatrixWorld(true);
    this.inv.copy(c.root.matrixWorld).invert();
    for (let k = 0; k < 2; k++) {
      c.turbineAnchors[k].getWorldPosition(this.a).applyMatrix4(this.inv);
      c.cockpitAnchors[k].getWorldPosition(this.b).applyMatrix4(this.inv);
      this.last.copy(this.a);
      for (let i = 1; i <= 8; i++) {
        const t = i / 8;
        this.next.lerpVectors(this.a, this.b, t);
        this.next.y -= Math.sin(Math.PI * t) * (.145 + .018 * Math.sin(38 * time + t * 9 + k));
        this.dir.subVectors(this.next, this.last);
        this.obj.position.lerpVectors(this.last, this.next, .5);
        this.obj.scale.set(1, this.dir.length() + .007, 1);
        this.obj.quaternion.setFromUnitVectors(up, this.dir.normalize());
        this.obj.updateMatrix();
        this.mesh.setMatrixAt(k * 8 + i - 1, this.obj.matrix);
        this.last.copy(this.next);
      }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export function tailFairing(craft) {
  const profiles = [[.48, .50, .37], [.94, .56, .32], [1.30, .45, .24], [1.52, .29, .14]];
  const pos = [], idx = [];
  for (let j = 0; j < profiles.length; j++) {
    const [z, w, h] = profiles[j];
    for (let i = 0; i < 8; i++) {
      const a = (i + .5) * Math.PI / 4;
      pos.push(Math.cos(a) * w, Math.sin(a) * h - .035, z);
      if (j) {
        const p = j * 8 + i, q = j * 8 + (i + 1) % 8;
        idx.push(p - 8, q - 8, p, p, q - 8, q);
      }
    }
  }
  for (let i = 1; i < 7; i++)
    idx.push(24, 24 + i, 25 + i);
  const g = new THREE.BufferGeometry();
  g.setIndex(idx);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  const tail = new THREE.Mesh(g, craft.accentMat);
  tail.castShadow = true;
  craft.cockpitGroup.add(tail);
  for (let i = 0; i < 3; i++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(.31 - i * .045, .03, .03), craft.darkMetalMat);
    vent.position.set(0, -.02 - i * .057, 1.53);
    craft.cockpitGroup.add(vent);
  }
}

export function plasmaSkin(core) {
  // Axial falloff leaves a hot throat and a translucent, irregular tip.
  return new THREE.ShaderMaterial({ uniforms: { boost: { value: 0 }, clock: { value: 0 }, wear: { value: 0 }, ignition: { value: 1 } }, transparent: true,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false,
    vertexShader: `varying vec2 coord;
   void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 coord; uniform float boost,clock,wear,ignition;
   void main(){
    float tail=clamp(coord.y,0.,1.);
    float ripple=.75+.25*sin(17.*tail-26.*clock+3.*sin(6.283*coord.x));
    vec3 rgb=mix(vec3(.12,.50,1.55),vec3(.82,.45,1.40),boost*tail);
    rgb=mix(rgb,vec3(1.65,.35,.12),wear*(1.-ignition)*.88);
    gl_FragColor=vec4(rgb*${core ? '2.4' : '1.25'},pow(1.-tail,.7)*ripple*ignition*(.43+.32*boost));
   }` });
}
// Soft contact under the hoverjets gives a height reference in the slot's indirect light.
export class GroundContacts {
  constructor(scene) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d'), grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(38,22,17,.55)');
    grad.addColorStop(.52, 'rgba(45,24,21,.29)');
    grad.addColorStop(1, 'rgba(45,24,21,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2);
    const contactMap = canvasToSafeDataTexture(THREE, c, { colorSpace: THREE.SRGBColorSpace });
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: contactMap,
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 }), 12);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.obj = new THREE.Object3D();
    scene.add(this.mesh);
  }

  place(track, i, s, u, y) {
    for (let j = 0; j < 3; j++) {
      const side = j - 1, off = side ? 2 : -1.2;
      track.trackToWorld(s + off, u + side * 1.32, .09, this.obj.position, this.obj.quaternion);
      const size = inGap(wrap(s + off)) ? 0 : Math.max(0, 1 - y * .20);
      this.obj.scale.set((side ? 1.85 : 2.3) * size, 1, (side ? 4.2 : 3.5) * size);
      this.obj.updateMatrix();
      this.mesh.setMatrixAt(i * 3 + j, this.obj.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
// Bake rigid siblings into one draw per material, retaining groups that animate independently.
export function batchRigidParts(group, nested = false) {
  const buckets = new Map();
  function collect(node) {
    if (!node.isMesh || node.material.transparent)
      return;
    if (!buckets.has(node.material))
      buckets.set(node.material, []);
    buckets.get(node.material).push(node);
  }
  if (nested)
    group.traverse(collect);
  else
    group.children.forEach(collect);
  group.updateWorldMatrix(true, true);
  const inverse = group.matrixWorld.clone().invert(), transform = new THREE.Matrix4();
  for (const [material, nodes] of buckets) {
    if (nodes.length < 2)
      continue;
    const positions = [], normals = [], uvs = [];
    for (const node of nodes) {
      const part = node.geometry.index ? node.geometry.toNonIndexed() : node.geometry.clone();
      part.applyMatrix4(transform.multiplyMatrices(inverse, node.matrixWorld));
      positions.push(...part.attributes.position.array);
      normals.push(...part.attributes.normal.array);
      if (part.attributes.uv)
        uvs.push(...part.attributes.uv.array);
      else
        for (let i = 0; i < part.attributes.position.count; i++)
          uvs.push(0, 0);
      node.removeFromParent();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.computeBoundingSphere();
    const batch = new THREE.Mesh(g, material);
    batch.castShadow = nodes.some(n => n.castShadow);
    batch.receiveShadow = true;
    group.add(batch);
  }
}
