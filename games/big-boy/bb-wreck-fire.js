import * as T from 'three';
import { blastFloor, looseWheelPose, rollout } from './bb-blast-motion.js';
import { createBoxpokWheel } from './bb-model-wheels.js';
import { BIG_BOY_SPECS } from './specs.js';
import { clinkerBed } from './bb-clinker.js';
import { volumeFire } from './bb-volume-fire.js';
import { rupture } from './bb-explosion-data.js';

export function burningWreck(parent, low, materials, support=blastFloor) {
  const root = new T.Group();
  parent.add(root);
  root.visible = false;
  const fire=volumeFire(low?17:28,false,low);
  const fuel = clinkerBed(low,support);
  root.add(fire, fuel.mesh);
  fuel.mesh.name = 'spilled-clinker';
  const smoke = volumeFire(low ? 28 : 46, false, low, true);
  root.add(smoke);
  const steel = new T.MeshStandardMaterial({ color: 0x432d24, metalness: 0.65, roughness: 0.65 });
  const wheel = createBoxpokWheel(BIG_BOY_SPECS.wheels.driverRadius, false, -1, materials);
  wheel.name='loose-driver';
  const rim=[], contact=new T.Vector3(), orientation=new T.Quaternion(), finalSpin=new T.Euler();
  wheel.updateWorldMatrix(true,true);
  wheel.traverse(o=>{
    if(!o.isMesh)return;
    const pos=o.geometry.attributes.position;
    for(let i=0;i<pos.count;i++)rim.push(new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld));
  });
  let wheelStation, wheelHeight;
  const remaining = createBoxpokWheel(BIG_BOY_SPECS.wheels.driverRadius, false, 1, materials);
  const axle = new T.Mesh(new T.CylinderGeometry(0.145, 0.145, 1.56, 12), steel);
  axle.rotation.x = Math.PI / 2;
  root.add(wheel, remaining, axle);
  const rods = new T.InstancedMesh(new T.BoxGeometry(1, 0.105, 0.13, 1, 1, 4), steel, 4);
  rods.name = 'broken-coupling-rods';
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
  function update(t, station, phases, stones, town) {
    root.visible = t > 0;
    if (!root.visible) return;
    const run = rollout(t, 3.8, 8.4),
      loose = looseWheelPose(t, station);
    fuel.mesh.visible = t > 1.9;
    if (fuel.mesh.visible) fuel.place(station);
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
    if(t>12){
      const rest=looseWheelPose(20,station);
      if(wheelStation!==station){
        wheelStation=station;wheelHeight=-Infinity;
        orientation.setFromEuler(finalSpin.set(rest.lean,.37,rest.angle,'YXZ'));
        for(const v of rim){
          contact.copy(v).applyQuaternion(orientation);
          wheelHeight=Math.max(wheelHeight,support(station,rest.x+contact.x,rest.z+contact.z)-contact.y);
        }
      }
      wheel.position.y+=(wheelHeight-rest.y)*T.MathUtils.smoothstep(t,12,16);
    }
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
      tip.y=support(station,tip.x,tip.z)+.052;
      tip.x=pin.x-Math.sqrt(Math.max(0,2.6**2-(pin.y-tip.y)**2-(pin.z-tip.z)**2));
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
      const x = p.x + Math.sin(i * 2.39) * scatter, z = p.z + Math.cos(i * 2.39) * scatter;
      write(embers, i, x, stone.resting ? support(station,x,z)+.055 : p.y, z, .7, .42, .55);
    }
    const burst = Math.exp(-((t - 0.52) ** 2) / 0.68);
    fire.count = t < 1.9 ? (low ? 4 : 6) : fire.instanceMatrix.count;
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
      if(t>2 && town?.length && i%4===2){
        const seat=town[Math.floor(i/4)%town.length];
        const rise=T.MathUtils.smoothstep(t,2,7);
        h=(4.8+1.8*Math.sin(s))*rise;
        x=seat.x+Math.sin(s)*1.3;z=seat.z+Math.cos(s)*1.2;y=seat.y+h*.35;
      }
      const w=h*(1.03+.23*Math.sin(s*3.7)+burst*1.6);
      write(fire,i,x,y,z,w,h*(1.22+burst*2.2),w*.88);
    }
    for (let i = 0; i < smoke.count; i++) {
      const u = (i * 0.618034 + t * 0.085) % 1,
        s = i * 2.4,
        base = [run - 4, -28, rupture[0], 25][i % 4];
      const size = (2.1 + u * 7.4) * Math.min(1, t / 2);
      const site=t>2 && i%4===2 && town?.length ? town[Math.floor(i/4)%town.length] : null;
      write(
        smoke,
        i,
        (site?.x ?? base) + u * u * 7 + Math.sin(s + u * 4) * 1.5,
        (site?.y ?? 1.14) + u * [11, 18, 8, 15][i % 4],
        (site?.z ?? (i % 4 === 3 ? 17 : 0)) + Math.cos(s) * 1.3,
        size,
        size * 0.94,
        size * 0.88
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
      fuel.reset();
      fire.count = fire.instanceMatrix.count;
      fire.material.uniforms.clock.value = smoke.material.uniforms.clock.value = 0;
    }
  };
}
