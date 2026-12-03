import * as T from 'three';
import { blastFloor, looseWheelPose, rollout } from './bb-blast-motion.js';
import { createBoxpokWheel } from './bb-model-wheels.js';
import { BIG_BOY_SPECS } from './specs.js';
import { rupture } from './bb-explosion-data.js';

// One batch per optical layer. View-facing flame sheets have an eroded,
// time-dependent contour; smoke darkens towards the base of the column.
function sheets(root, count, smoke) {
  const g = new T.PlaneGeometry(1, 1);
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { clock: { value: 0 } },
    blending: T.NormalBlending,
    vertexShader: `varying vec2 p;varying float seed;void main(){
      p=uv; seed=float(gl_InstanceID)*5.743;
      vec4 mv=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
      mv.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader: `uniform float clock;varying vec2 p;varying float seed;
      float hash(vec2 i){return fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453);}
      float n(vec2 v){vec2 i=floor(v),f=fract(v); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){
        vec2 q=vec2(2.*p.x-1.,p.y); vec2 u=q*vec2(3.2,3.8)+vec2(seed,-clock*2.);
        float f=.62*n(u)+.27*n(u*2.08)+.11*n(u*4.18);
        ${
          smoke
            ? `float r=length(vec2(q.x,2.*q.y-1.));
        float a=smoothstep(.03,.52,1.-r+(f-.5)*.8);
        gl_FragColor=vec4(mix(vec3(.016,.012,.014),vec3(.13,.105,.106),f),a*.82);`
            : `float edge=(1.-abs(q.x))*(1.-q.y*.77)+(f-.51)*.88-q.y*.41;
        float a=smoothstep(.12,.48,edge)*smoothstep(0.,.16,q.y)*(1.-smoothstep(.80,1.,q.y));
        vec3 col=mix(vec3(.70,.035,.005),vec3(3.3,1.24,.104),smoothstep(.23,.82,edge));
        gl_FragColor=vec4(col,a*.86);`
        }
      }`
  });
  const mesh = new T.InstancedMesh(g, m, count);
  mesh.frustumCulled = false;
  mesh.renderOrder = smoke ? 7 : 9;
  root.add(mesh);
  return mesh;
}
export function burningWreck(parent, low, materials) {
  const root = new T.Group();
  parent.add(root);
  root.visible = false;
  const fire = sheets(root, low ? 30 : 60, false),
    smoke = sheets(root, low ? 28 : 46, true);
  const steel = new T.MeshStandardMaterial({ color: 0x432d24, metalness: 0.65, roughness: 0.65 });
  const wheel = createBoxpokWheel(BIG_BOY_SPECS.wheels.driverRadius, false, -1, materials);
  const remaining = createBoxpokWheel(BIG_BOY_SPECS.wheels.driverRadius, false, 1, materials);
  const axle = new T.Mesh(new T.CylinderGeometry(0.145, 0.145, 1.56, 12), steel);
  axle.rotation.x = Math.PI / 2;
  root.add(wheel, remaining, axle);
  const rods = new T.InstancedMesh(new T.BoxGeometry(1, 0.105, 0.13), steel, 4);
  const embers = new T.InstancedMesh(
    new T.IcosahedronGeometry(0.16, 0),
    new T.MeshBasicMaterial({ color: 0xff621c }),
    low ? 34 : 66
  );
  const sparks = new T.InstancedMesh(
    new T.BoxGeometry(0.19, 0.026, 0.027),
    new T.MeshBasicMaterial({ color: 0xffcf63 }),
    low ? 16 : 30
  );
  for (const node of [rods, embers, sparks]) {
    node.frustumCulled = false;
    root.add(node);
  }
  const crater = new T.Mesh(
    new T.RingGeometry(0.015, 1, 39, 7),
    new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  );
  crater.geometry.rotateX(-Math.PI / 2);
  const a = crater.geometry.attributes.position,
    colors = [];
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i),
      z = a.getZ(i),
      r = Math.hypot(x, z),
      k = 1 + 0.09 * Math.sin(Math.atan2(z, x) * 7);
    a.setXYZ(i, x * 5.4 * k, -0.5 - 0.62 * (1 - r) ** 2 + 0.75 * Math.exp(-((r - 0.78) ** 2) / 0.024), z * 3.9 * k);
    const v = 0.024 + 0.18 * r * r + 0.06 * Math.sin(i * 3.1) ** 2;
    colors.push(v, v * 0.62, v * 0.38);
  }
  crater.geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  crater.geometry.computeVertexNormals();
  root.add(crater);
  const dummy = new T.Object3D();
  const pin = new T.Vector3(),
    axis = new T.Vector3(),
    forward = new T.Vector3(1, 0, 0);
  const tips = Array.from({ length: 4 }, () => new T.Vector3());
  const { wheels, cylinder, zPlanes, track, layout } = BIG_BOY_SPECS;
  function write(mesh, i, x, y, z, w, h, d = 1, angle = 0) {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, 0, angle);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  const original = [];
  root.traverse((o) =>
    original.push({
      o,
      p: o.position.clone(),
      q: o.quaternion.clone(),
      s: o.scale.clone(),
      v: o.visible,
      m: o.isInstancedMesh ? o.instanceMatrix.array.slice() : null
    })
  );
  function update(t, station, phases, stones) {
    root.visible = t > 0;
    if (!root.visible) return;
    const run = rollout(t, 3.8, 8.4),
      loose = looseWheelPose(t, station);
    remaining.position.set(
      BIG_BOY_SPECS.layout.frontEngine.driverXs[3] + run,
      BIG_BOY_SPECS.wheels.driverRadius,
      BIG_BOY_SPECS.zPlanes.wheelCenter
    );
    remaining.rotation.z = -phases.front - run / wheels.driverRadius;
    axle.position.copy(remaining.position);
    axle.position.z = 0;
    wheel.position.set(loose.x, loose.y, loose.z);
    wheel.rotation.set(loose.lean, 0.37, loose.angle, 'YXZ');
    crater.position.set(rupture[0], 0, -1.5);
    for (let i = 0; i < tips.length; i++) {
      const side = i < 2 ? -1 : 1,
        front = i % 2 === 1;
      const engine = front ? layout.frontEngine : layout.rearEngine;
      const angle = (front ? phases.front : phases.rear) + run / wheels.driverRadius + (side < 0 ? Math.PI / 2 : 0);
      pin.set(
        run + engine.driverXs[1] + cylinder.crankRadius * Math.cos(angle),
        wheels.driverRadius - cylinder.crankRadius * Math.sin(angle),
        side * zPlanes.couplingRod
      );
      const tip = tips[i].set(pin.x, 0.054, side * track.railCenterHalf);
      tip.x -= Math.sqrt(2.6 ** 2 - (pin.y - tip.y) ** 2 - (pin.z - tip.z) ** 2);
      dummy.position.lerpVectors(tip, pin, 0.5);
      dummy.quaternion.setFromUnitVectors(forward, axis.subVectors(pin, tip).normalize());
      dummy.scale.set(2.6, 1, 1);
      dummy.updateMatrix();
      rods.setMatrixAt(i, dummy.matrix);
    }
    sparks.visible = t < 8.4;
    for (let i = 0; i < sparks.count; i++) {
      const u = (i * 0.618 + t * 3) % 1;
      const tip = tips[i % 4];
      write(sparks, i, tip.x - u * 1.5, 0.1 + Math.sin(u * Math.PI) * 0.44, tip.z + u * 0.36, 1 - u, 1, 1, 0.6 - u);
    }
    for (let i = 0; i < embers.count; i++) {
      const stone = stones[i % stones.length];
      const p = stone.position,
        scatter = stone.resting ? 0.33 : 0.06;
      write(embers, i, p.x + Math.sin(i * 2.39) * scatter, p.y + 0.08, p.z + Math.cos(i * 2.39) * scatter, 0.7, 0.42, 0.55);
    }
    const burst = Math.exp(-((t - 0.52) ** 2) / 0.68);
    for (let i = 0; i < fire.count; i++) {
      const s = i * 2.399,
        island = i % 4;
      let x = [run - 4, -28, rupture[0], 25][island] + Math.sin(s) * 5.8;
      let z = (island === 3 ? 17 : 0) + Math.cos(s) * 1.6;
      let h = (2.1 + (i % 5) * 0.62) * (1 + 0.12 * Math.sin(t * 7 + s));
      let y = blastFloor(station, x, z) + h * 0.49 + (island === 0 ? 0.85 : 0);
      if (t > 2.5 && i % 5 === 0) {
        const p = stones[i % stones.length].position;
        h *= 0.34;
        x = p.x;
        z = p.z;
        y = p.y + h * 0.47;
      }
      if (t < 1.9) {
        x = rupture[0] + Math.sin(s) * (2 + t * 3);
        z = Math.cos(s) * (2 + t * 3);
        y = 3 + t * 4 + Math.sin(s * 3);
      }
      write(fire, i, x, y, z, h * (0.78 + burst * 2.8), h * (1.12 + burst * 2.9));
    }
    for (let i = 0; i < smoke.count; i++) {
      const u = (i * 0.618034 + t * 0.085) % 1,
        s = i * 2.4,
        base = [run - 4, -28, rupture[0], 25][i % 4];
      const size = (2.1 + u * 7.4) * Math.min(1, t / 2);
      write(
        smoke,
        i,
        base + u * u * 7 + Math.sin(s + u * 4) * 1.5,
        1.14 + u * [11, 18, 8, 15][i % 4],
        (i % 4 === 3 ? 17 : 0) + Math.cos(s) * 1.3,
        size,
        size * 0.94
      );
    }
    for (const node of [fire, smoke]) node.material.uniforms.clock.value = t;
    for (const node of [fire, smoke, embers, rods, sparks]) node.instanceMatrix.needsUpdate = true;
  }
  return {
    root,
    update,
    reset() {
      for (const { o, p, q, s, v, m } of original) {
        o.position.copy(p);
        o.quaternion.copy(q);
        o.scale.copy(s);
        o.visible = v;
        if (m) {
          o.instanceMatrix.array.set(m);
          o.instanceMatrix.needsUpdate = true;
        }
      }
      fire.material.uniforms.clock.value = smoke.material.uniforms.clock.value = 0;
    }
  };
}
