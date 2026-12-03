import * as T from 'three';
import { SoftPuffPool } from './bb-puffs.js';
import { burningWreck } from './bb-wreck-fire.js';
import { rupture } from './bb-explosion-data.js';
import { quality } from './bb-quality.js';
import { blastFloor, blastPose, bodyPose, boilerImpact } from './bb-blast-motion.js';
import { createBlastDebris } from './bb-blast-debris.js';
import { BIG_BOY_SPECS } from './specs.js';

const { lerp } = T.MathUtils;
const boiler = BIG_BOY_SPECS.layout.boiler;
export const blastBudget = (low) => low
  ? { clouds: 31, dust: 19, sparks: 42 }
  : { clouds: 52, dust: 34, sparks: 92 };
const smooth = (v) => { const t = T.MathUtils.clamp(v, 0, 1); return t * t * (3 - 2 * t); };

function seededRandom() {
  let seed = 4014;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function steamTexture() {
  const size = 96, pixels = new Uint8Array(size * size * 4);
  const hash = (x, y) => ((Math.imul(x, 1597334677) ^ Math.imul(y, 3812015801)) >>> 17) / 32767;
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), u = smooth(x - ix), v = smooth(y - iy);
    return lerp(hash(ix, iy), hash(ix + 1, iy), u) * (1 - v) +
      lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u) * v;
  }
  for (let row = 0; row < size; row++) for (let column = 0; column < size; column++) {
    const x = (column + .5) / size, y = (row + .5) / size;
    const cloud = .57 * noise(x * 13 + 19, y * 13 + 23) + .29 * noise(x * 28 + 41, y * 28 + 39) +
      .14 * noise(x * 50 + 77, y * 50 + 59);
    const distance = Math.hypot(2 * x - 1, 2 * y - 1);
    const edge = smooth((.94 - distance + (cloud - .5) * .32) / .56);
    const shade = Math.round(158 + 79 * cloud + 14 * y);
    const k = 4 * (row * size + column);
    pixels[k] = pixels[k + 1] = pixels[k + 2] = shade;
    pixels[k + 3] = Math.round(255 * edge * (.60 + .4 * cloud));
  }
  const texture = new T.DataTexture(pixels, size, size);
  texture.colorSpace = T.SRGBColorSpace;
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function tornPlate(length, width, thickness, seed) {
  const shape = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const angle = i * Math.PI / 5;
    const edge = .75 + .23 * Math.sin(i * 5.2 + seed) ** 2;
    const x = Math.cos(angle) * length * edge;
    const y = Math.sin(angle) * width * edge;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geometry = new T.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  const a = geometry.attributes.position;
  for (let i = 0; i < a.count; i++) a.setZ(i, a.getZ(i) + a.getY(i) ** 2 / (width * 5) + a.getX(i) * .17);
  geometry.computeVertexNormals();
  return geometry;
}

export function createBlastEffects(parent, materials, low = quality.low) {
  const budget = blastBudget(low), root = new T.Group();
  parent.add(root);
  const aftermath=burningWreck(root,low,materials.wheel);
  const texture = steamTexture();
  const clouds = new SoftPuffPool(root, texture, budget.clouds);
  const dust = new SoftPuffPool(root, texture, budget.dust);
  const flame = new SoftPuffPool(root, materials.spark, budget.sparks, true);
  clouds.mesh.renderOrder = 8;
  dust.mesh.renderOrder = 7;
  flame.mesh.renderOrder = 9;

  const crownMat = new T.MeshBasicMaterial({ color: 0x7d4237, vertexColors: true, side: T.DoubleSide });
  const crownGeo = new T.BoxGeometry(4.44, .092, 1.84, 18, 1, 8);
  const crownColors = [];
  const crownPositions = crownGeo.attributes.position;
  for (let i = 0; i < crownPositions.count; i++) {
    const x = crownPositions.getX(i), z = crownPositions.getZ(i);
    const heat = .82 + .13 * Math.sin(x * 4.7 + z * 2.2) + .1 * Math.cos(x * 1.3 - z * 6.7);
    crownColors.push(heat, heat, heat * .84);
  }
  crownGeo.setAttribute('color', new T.Float32BufferAttribute(crownColors, 3));
  const crown = new T.Mesh(crownGeo, crownMat);
  crown.position.set(rupture[0], rupture[1], -.35);
  const study = new T.Group();
  study.add(crown);
  root.add(study);
  const plug = new T.Group();
  plug.position.set(rupture[0] + .30, rupture[1], .23);
  const brass = new T.MeshBasicMaterial({ color: 0xc89255 });
  const scale = new T.MeshBasicMaterial({ color: 0xe9d9c2 });
  const sleeve = new T.Mesh(new T.CylinderGeometry(.13, .182, .23, 8), brass);
  const cap = new T.Mesh(new T.CylinderGeometry(.125, .095, .045, 12), scale);
  cap.position.y = .123;
  plug.add(sleeve, cap);
  study.add(plug);

  const wet = new T.Group();
  const wetMat = new T.MeshBasicMaterial({ color: 0x329bb4, transparent: true, opacity: .31,
    depthWrite: false, side: T.DoubleSide });
  const lineMat = new T.MeshBasicMaterial({ color: 0x79dff2, transparent: true, opacity: .88, depthWrite: false });
  const face = new T.Mesh(new T.PlaneGeometry(5.2, 1), wetMat);
  const line = new T.Mesh(new T.BoxGeometry(5.22, .029, .027), lineMat);
  face.position.z = line.position.z = .032;
  wet.position.x = rupture[0];
  wet.add(face, line);
  study.add(wet);

  const wreck = new T.Group();
  const darkSteel = materials.metal;
  const edgeMat = new T.MeshBasicMaterial({ color: 0x6a4838 });
  const shellGeometries = Array.from({ length: 5 }, (_, i) =>
    tornPlate(.62 + i * .29, .41 + (i % 3) * .22, i < 2 ? .067 : .11, i));
  const slabs = [
    { x: -9.93, y: 2.94, z: -1.05, rot: [.3, -.33, .45] },
    { x: -6.41, y: 3.14, z: -.76, rot: [.67, -.32, -.3] },
    { x: -8.13, y: 2.05, z: .12, rot: [-.88, 0, -.09] },
    { x: -6.31, y: 3.13, z: .98, rot: [-.31, -.62, 1.02] },
    { x: -10.17, y: 2.63, z: .84, rot: [.3, .64, -.42] }
  ];
  for (const [i, { x, y, z, rot }] of slabs.entries()) {
    const panel = new T.Mesh(shellGeometries[3 + i % 2], [darkSteel, edgeMat]);
    panel.position.set(x, y, z);
    panel.rotation.set(...rot);
    panel.castShadow = true;
    wreck.add(panel);
  }
  root.add(wreck);

  const debris = createBlastDebris(root, materials, low, shellGeometries);
  const vessel = bodyPose();
  const tornEnd = new T.Group(), end = new T.Vector3(boiler.barrelRearX - .14, boiler.centerY, 0);
  const lipGeo = new T.RingGeometry(.85, 1.33, 36);
  const lipPts = lipGeo.attributes.position;
  for (let i = 0; i < lipPts.count; i++) {
    const radius = Math.hypot(lipPts.getX(i), lipPts.getY(i));
    const angle = Math.atan2(lipPts.getY(i), lipPts.getX(i));
    const factor = 1 + .045 * Math.sin(17 * angle);
    lipPts.setXYZ(i, lipPts.getX(i) * factor, lipPts.getY(i) * factor,
      (radius > 1 ? .13 : .26) * Math.sin(7 * angle) + .17);
  }
  const lip = new T.Mesh(lipGeo, new T.MeshBasicMaterial({ color: 0xa5816c, side: T.DoubleSide }));
  const lining = new T.Mesh(new T.CircleGeometry(1.13, 30),
    new T.MeshBasicMaterial({ color: 0x241512, side: T.DoubleSide }));
  lining.position.z = -.095;
  const opening = new T.Group();
  opening.rotation.y = -Math.PI / 2;
  opening.add(lining, lip);
  tornEnd.add(opening);
  tornEnd.position.copy(end);
  root.add(tornEnd);

  const haloMat = new T.ShaderMaterial({ uniforms: { opacity: { value: 0 } }, transparent: true,
    depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
    vertexShader: 'varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
      uniform float opacity;
      varying vec2 p;
      void main(){
        float radius=length(p);
        float angle=atan(p.y,p.x);
        float ripples=sin(angle*13.+radius*23.)*.025+sin(angle*31.)*.014;
        float crest=clamp(1.-abs(radius-.92+ripples)/.065,0.,1.);
        gl_FragColor=vec4(0.92,0.68,0.41,opacity*crest*crest);
      }
    ` });
  const halo = new T.Mesh(new T.RingGeometry(.81, 1, 72), haloMat);
  halo.rotation.x = -Math.PI / 2;
  halo.renderOrder = 10;
  root.add(halo);

  const air = new T.Mesh(new T.SphereGeometry(1, low ? 24 : 36, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new T.ShaderMaterial({
      uniforms: { opacity: { value: 0 }, time: { value: 0 } }, transparent: true, depthWrite: false,
      blending: T.AdditiveBlending, side: T.FrontSide,
      vertexShader: `
        varying vec3 normalView;
        varying vec3 direction;
        varying vec3 surface;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          normalView=normalize(normalMatrix*normal);
          direction=-mv.xyz;
          surface=position;
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader: `
        uniform float opacity,time;
        varying vec3 normalView,direction,surface;
        void main(){
          float tangent=max(0.,dot(normalize(normalView),normalize(direction)));
          float ripples=sin(tangent*52. + sin(surface.x*24.+surface.z*22.)*.88 - time*13.);
          float rim=exp(-19.*abs(tangent-.11))*(.43+.57*ripples*ripples);
          gl_FragColor=vec4(.76,.88,1.,rim*opacity*smoothstep(0.,.16,surface.y));
        }`
    }));
  air.renderOrder = 8;
  root.add(air);

  const coreMat = new T.SpriteMaterial({ map: materials.spark, color: 0xffffff,
    transparent: true, depthWrite: false, blending: T.AdditiveBlending });
  const core = new T.Sprite(coreMat);
  core.position.fromArray(rupture);
  core.position.y += .35;
  core.renderOrder = 11;
  root.add(core);
  const streaks = Array.from({ length: low ? 24 : 51 }, () => ({ origin: new T.Vector3(), speed: new T.Vector3(), life: 0 }));
  const lines = new T.BufferGeometry();
  const trails = new T.BufferAttribute(new Float32Array(streaks.length * 6), 3).setUsage(T.DynamicDrawUsage);
  const trailColors = [];
  for (let i = 0; i < streaks.length; i++) trailColors.push(.15, .043, .011, 3.2, i % 2 ? .74 : 1.5, .15);
  lines.setAttribute('position', trails);
  lines.setAttribute('color', new T.Float32BufferAttribute(trailColors, 3));
  const trailMat = new T.LineBasicMaterial({ vertexColors: true, transparent: true,
    depthWrite: false, blending: T.AdditiveBlending });
  const sparks = new T.LineSegments(lines, trailMat);
  sparks.frustumCulled = false;
  sparks.renderOrder = 10;
  root.add(sparks);
  let station = 0, clock = 0, playing = false, nextPuff = 0, plumePulse = 0, coalPulse = 0, random = seededRandom();
  const ground = (x, z) => blastFloor(station, x, z) + .11;

  function reset() {
    clock = nextPuff = plumePulse = coalPulse = 0;
    playing = false;
    study.visible = wreck.visible = tornEnd.visible = halo.visible = air.visible = core.visible = sparks.visible = false;
    debris.reset();
    aftermath.reset();
    wreck.position.set(0,0,0);
    clouds.reset();
    dust.reset();
    flame.reset();
    haloMat.uniforms.opacity.value = coreMat.opacity = 0;
    trailMat.opacity = 0;
    lines.setDrawRange(0, 0);
    halo.position.set(0, 0, 0);
    halo.scale.setScalar(1);
    core.scale.setScalar(1);
    air.position.set(0, 0, 0);
    air.scale.setScalar(1);
    air.material.uniforms.opacity.value = air.material.uniforms.time.value = 0;
    tornEnd.position.copy(end);
    tornEnd.quaternion.identity();
    face.position.y = line.position.y = 0;
    face.scale.y = 1;
    crownMat.color.setHex(0x7d4237);
    plug.visible = wet.visible = true;

  }

  function showStudy(id, waterY, time) {
    study.visible = ['feed', 'crown', 'plug'].includes(id);
    if (!study.visible) return;
    plug.visible = id === 'plug';
    wet.visible = id !== 'plug';
    const hot = id === 'feed' ? .06 : .87 + Math.sin(time * 5) * .07;
    crownMat.color.setRGB(.22 + hot * 1.25, .085 + hot * .046, .085 - hot * .067);
    line.position.y = waterY;
    face.scale.y = .26;
    face.position.y = waterY - face.scale.y / 2;
  }

  function puff(pool, color, x, y, z, vx, vy, vz, size, life, alpha) {
    pool.spawn({ x, y, z, vx, vy, vz, color, startScale: size * .37,
      endScale: size, life, opacity: alpha, drag: pool === clouds ? .989 : .994 });
  }

  let phases={front:0,rear:0};
  function ignite(at, initialPhases=phases) {
    phases=initialPhases;
    reset();
    station = at;
    random = seededRandom();
    playing = wreck.visible = tornEnd.visible = true;
    debris.ignite(random, station);
    const blastClouds = Math.round(budget.clouds * .77);
    for (let i = 0; i < blastClouds; i++) {
      const angle = i * 2.39996, speed = 1.65 + random() * 6.7;
      const cold = i % 8 > 0;
      puff(clouds, cold ? [0xffffff, 0xf3f9ff, 0xe7eeed][i % 3] : 0x79564a,
        rupture[0] + (random() - .5) * 4.7, rupture[1] + random() * 2.7,
        (random() - .5) * 3.6, Math.cos(angle) * speed, 6.8 + random() * 8.8,
        Math.sin(angle) * speed, 7.5 + random() * 12.7, 5.8 + random() * 4.6, .97);
    }

    for (let i = 0; i < budget.sparks; i++) {
      const large = i < (low ? 8 : 13), spread = large ? 2.8 : 13;
      flame.spawn({
        x: rupture[0] + (random() - .5) * 3.7, y: rupture[1] + random() * .8, z: (random() - .5) * 2.1,
        vx: (random() - .5) * spread * 2, vy: 2.8 + random() * (large ? 5 : 12), vz: (random() - .35) * spread * 1.6,
        startScale: large ? 5.0 : .19, endScale: large ? 9.0 : .075,
        life: large ? .5 + random() * .78 : .8 + random() * 1.55,
        opacity: large ? .29 : .91, color: i % 4 === 0 ? 0xffd982 : 0xffa43e, drag: .988
      });
    }
    for (const streak of streaks) {
      streak.origin.set(rupture[0] + (random() - .5) * 3.4, rupture[1] + random(), (random() - .5) * 1.4);
      streak.speed.set((random() - .5) * 33, random() * 15 + 2, (random() - .4) * 24);
      streak.life = .39 + random() * .91;
    }
  }

  function traceSparks(t) {
    sparks.visible = t < 1.3;
    if (!sparks.visible) return;
    let vertex = 0;
    for (const { origin, speed, life } of streaks) {
      if (t > life) continue;
      for (const time of [Math.max(0, t - .055), t]) {
        trails.setXYZ(vertex++, origin.x + speed.x * time, origin.y + time * (speed.y - 5.8 * time), origin.z + speed.z * time);
      }
    }
    lines.setDrawRange(0, vertex);
    trails.needsUpdate = true;
    trailMat.opacity = 1 - smooth((t - .31) / .99);
  }

  function advance(dt) {
    if (!playing) return;
    const previous = clock;
    clock += dt;

    const roll=Math.min(clock,8.4);
    wreck.position.set(3.8*roll*(1-roll/16.8),-1.08*Math.min(1,clock),0);
    blastPose('vessel', clock, station, vessel);
    tornEnd.position.copy(end).sub(vessel.pivot).applyQuaternion(vessel.rotation).add(vessel.position);
    tornEnd.quaternion.copy(vessel.rotation);

    core.visible = clock < .51;
    coreMat.opacity = .64 * (1 - smooth(clock / .51));
    core.scale.setScalar(13 + clock * 22);
    halo.visible = clock < 1.62;
    haloMat.uniforms.opacity.value = .77 * (1 - smooth(clock / 1.62));
    halo.position.set(rupture[0], ground(rupture[0], 0) + .28, 0);
    halo.scale.setScalar(.85 + clock * 22);
    air.visible = clock < 1.33;
    air.material.uniforms.opacity.value = .52 * (1 - smooth(clock / 1.33));
    air.material.uniforms.time.value = clock;
    air.position.copy(halo.position);
    air.scale.set(.85 + clock * 16, 1.8 + clock * 14, .85 + clock * 16);

    if (clock < 1.45 && clock >= nextPuff) {
      nextPuff = clock + .14;
      for (let arm = 0; arm < (low ? 3 : 5); arm++) {
        const angle = 2.4 * arm + clock * 3, range = 1.4 + clock * 15;
        const x = rupture[0] + Math.cos(angle) * range, z = Math.sin(angle) * range;
        puff(dust, 0xb39479, x, ground(x, z) + .5, z, Math.cos(angle) * 2.5, .61, Math.sin(angle) * 2.5, 6.8, 3.65, .71);
      }
    }
    if (previous < boilerImpact && clock >= boilerImpact) {
      for (let i = 0; i < (low ? 8 : 13); i++) {
        const angle = 2.4 * i;
        const x = vessel.position.x + Math.cos(angle) * 4.7, z = vessel.position.z + Math.sin(angle) * 3.2;
        puff(dust, 0xc69b75, x, ground(x, z) + .54, z, Math.cos(angle) * 6.4, 1.7 + random() * 2.2,
          Math.sin(angle) * 6.4, 7.9 + random() * 4, 4.5, .81);
      }
    }
    if (clock > .45 && clock < 11.6 && clock >= plumePulse) {
      plumePulse = clock + (clock < 1.95 ? .15 : .43);
      const older = clock > boilerImpact;
      const x = rupture[0] + random() * 1.6;
      puff(clouds, older ? 0xd4d8d8 : 0xfffffb, x, rupture[1] - .8,
        random() * 1.1, -.25, older ? 2.15 : 6.9 + random() * 3.1, .32,
        older ? 4.6 : 8.1, older ? 3.9 : 5.8, older ? .55 : .86);
      if (older) puff(clouds, 0xb0a096, vessel.position.x - 3.8, vessel.position.y + .49, vessel.position.z,
        -.6, 2.68, .23, 6.3, 4.1, .74);
    }
    if (clock < 6.8 && clock >= coalPulse) {
      coalPulse = clock + .24;
      const skip = low ? 4 : 5;
      for (let i = Math.floor(clock * 10) % skip; i < debris.stones.length; i += skip) {
        const { position: p } = debris.stones[i];
        puff(dust, 0x584844, p.x, p.y + .22, p.z, -.42, .65, .15, 2.15, 1.85, .55);
        if (clock < 3.7) flame.spawn({ x: p.x, y: p.y, z: p.z, vy: .44, startScale: .51,
          endScale: .16, opacity: .82, life: .54, color: 0xff9a45 });
      }
    }
    for (let remaining = dt; remaining > 1e-6;) {
      const interval = Math.min(1 / 60, remaining);
      debris.simulate(interval);
      remaining -= interval;
    }
    debris.render();
    aftermath.update(clock,station,phases,debris.stones);
    clouds.update(dt, -1.6);
    dust.update(dt, -1.2);
    flame.update(dt, -.4);
    traceSparks(clock);

  }

  reset();
  return { root, debris:debris.bodies, showStudy, ignite, advance, reset, get clock() { return clock; } };
}
