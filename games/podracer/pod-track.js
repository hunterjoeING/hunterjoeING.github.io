import * as THREE from 'three';
import { LENGTH, elevation, deckHeight, wrap } from './pod-course.js?v=0.2.0';
import { buildCanyon } from './pod-canyon-geo.js?v=0.2.0';
import { sandstone } from './pod-sandstone.js?v=0.2.0';
import { buildProps, fracturedBlock } from './pod-props.js?v=0.2.0';
import { fallHeight } from './pod-layout.js?v=0.2.0';
import { getPodTextures } from './pod-textures.js?v=0.2.0';
export const frame = () => ({ pos: new THREE.Vector3(), tangent: new THREE.Vector3(), right: new THREE.Vector3(), up: new THREE.Vector3() });
const temp = frame(), axis = new THREE.Vector3(), matrix = new THREE.Matrix4();
const up = new THREE.Vector3(0, 1, 0);
const SAMPLES = 1320;
export class CanyonTrack {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    const points = [];
    for (let i = 0; i < 36; i++) {
      const a = i * 2 * Math.PI / 36;
      const r = 490 + 92 * Math.sin(2 * a) + 64 * Math.cos(3 * a) - 37 * Math.sin(5 * a) + 21 * Math.cos(7 * a);
      points.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    curve.arcLengthDivisions = 3000;
    const scale = LENGTH / curve.getLength();
    this.samples = [];
    for (let i = 0; i < SAMPLES; i++) {
      const f = { pos: new THREE.Vector3(), tangent: new THREE.Vector3() }, s = LENGTH * i / SAMPLES;
      curve.getPointAt(i / SAMPLES, f.pos).multiplyScalar(scale);
      f.pos.y = elevation(s) + deckHeight(s);
      this.samples.push(f);
    }
    for (let i = 0; i < SAMPLES; i++) {
      const f = this.samples[i];
      f.tangent.subVectors(this.samples[(i + 1) % SAMPLES].pos, this.samples[(i + SAMPLES - 1) % SAMPLES].pos).normalize();
    }
    const tex = getPodTextures(), rock = sandstone();
    buildCanyon(this, rock, tex);
    this.setDensity = buildProps(this, rock);
    const make = (geo, mat, max, shadow = false) => {
      const m = new THREE.InstancedMesh(geo, mat, max);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.frustumCulled = false;
      m.count = 0;
      m.castShadow = shadow;
      m.receiveShadow = true;
      this.group.add(m);
      return m;
    };
    this.blocks = make(fracturedBlock(82), rock, 80, true);
    const pad = new THREE.PlaneGeometry(4.3, 9);
    pad.rotateX(-Math.PI / 2);
    this.pads = make(pad, new THREE.MeshStandardMaterial({ map: tex.boostPadTex, emissiveMap: tex.boostPadTex,
      emissive: 0xa2e9fc, emissiveIntensity: .65, roughness: .7 }), 16);
    this.crystals = make(new THREE.OctahedronGeometry(1), new THREE.MeshStandardMaterial({ color: 0x84f6eb,
      emissive: 0x28c8c2, emissiveIntensity: 1.35, metalness: .24, roughness: .3 }), 36);
    const decal = new THREE.CircleGeometry(1, 18);
    decal.rotateX(-Math.PI / 2);
    this.warnings = make(decal, new THREE.MeshBasicMaterial({ color: 0x582e20, transparent: true, opacity: .54, depthWrite: false }), 24);
    this.dummy = new THREE.Object3D();
  }

  sampleAt(s, out) {
    const f = wrap(s) / LENGTH * SAMPLES, i = Math.floor(f), t = f - i;
    const a = this.samples[i % SAMPLES], b = this.samples[(i + 1) % SAMPLES];
    out.pos.lerpVectors(a.pos, b.pos, t);
    out.tangent.lerpVectors(a.tangent, b.tangent, t).normalize();
    out.right.crossVectors(out.tangent, up).normalize();
    out.up.crossVectors(out.right, out.tangent).normalize();
    return out;
  }

  trackToWorld(s, u, y, pos, quat) {
    this.sampleAt(s, temp);
    pos.copy(temp.pos).addScaledVector(temp.right, u).addScaledVector(temp.up, y);
    if (quat)
      quat.setFromRotationMatrix(matrix.makeBasis(temp.right, temp.up, axis.copy(temp.tangent).negate()));
  }

  place(mesh, i, item, y, xScale, yScale, zScale, turn = 0) {
    const obj = this.dummy;
    this.trackToWorld(item.s, item.u, y, obj.position, obj.quaternion);
    obj.rotateY(turn);
    obj.scale.set(xScale, yScale, zScale);
    obj.updateMatrix();
    mesh.setMatrixAt(i, obj.matrix);
  }

  setLayout(layout) {
    this.layout = layout;
    this.pads.count = layout.pads.length;
    for (let i = 0; i < layout.pads.length; i++)
      this.place(this.pads, i, layout.pads[i], .14, 1, 1, 1);
    this.pads.instanceMatrix.needsUpdate = true;
    this.blocks.count = layout.rocks.length;
    for (let i = 0; i < layout.rocks.length; i++) {
      const b = layout.rocks[i];
      this.place(this.blocks, i, b, b.height * .48, b.radius, b.height, b.radius, (i * 2.4));
    }
    this.blocks.instanceMatrix.needsUpdate = true;
  }

  animateEntities(time, s) {
    let warnings = 0, crystals = 0;
    for (let i = 0; i < this.layout.rocks.length; i++) {
      const b = this.layout.rocks[i];
      if (b.kind !== 'fall')
        continue;
      const ahead = wrap(b.s - s + LENGTH / 2) - LENGTH / 2;
      if (ahead >= 125) {
        this.place(this.blocks, i, b, 22, 0, 0, 0);
        continue;
      }
      const y = fallHeight(ahead);
      this.place(this.blocks, i, b, y + b.height * .48, b.radius, b.height, b.radius, i * 2.4 + y * .045);
      if (ahead > 0 && ahead < 125) {
        const pulse = 1 + .15 * Math.sin(time * 12);
        this.place(this.warnings, warnings++, b, .17, b.radius * pulse, 1, b.radius * pulse);
      }
    }
    this.warnings.count = warnings;
    this.warnings.instanceMatrix.needsUpdate = this.blocks.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.layout.pickups.length; i++) {
      const p = this.layout.pickups[i];
      if (p.used)
        continue;
      this.place(this.crystals, crystals++, p, 1.7 + .22 * Math.sin(time * 3 + i), .65, 1, .65, time * 1.9 + i);
    }
    this.crystals.count = crystals;
    this.crystals.instanceMatrix.needsUpdate = true;
  }
}
