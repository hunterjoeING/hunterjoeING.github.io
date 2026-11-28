// Cables are drawn in the neutral yaw frame. The upper end follows the
// generator, the lower end is fixed. Only the free loop distributes the twist.
import * as T from 'three';
import { BASE_Y } from './wt-tower.js?v=0.2.0';
import { TURBINE_SPECS } from './wt-data.js?v=0.2.0';
import { sleeve } from './wt-gears.js?v=0.2.0';

const RADIUS = .028, BONES = 13, BOX_X = .936;
const OUTLET_Z = .61;
const cabinetTop = BASE_Y + 1.515;
function mesh(parent, name, geometry, material, x, y, z) {
  const m = new T.Mesh(geometry, material); m.name = name; m.position.set(x, y, z); parent.add(m);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function fittings(gen, mats) {
  // The saddle follows the actual polygonal surface of the split stator shell.
  const profile = new T.Shape(), span = 2 * Math.PI / 28;
  profile.moveTo(.86 * Math.cos(span), -.86 * Math.sin(span));
  for (let j = -1; j <= 2; j++) profile.lineTo(.86 * Math.cos(j * Math.PI / 28), .86 * Math.sin(j * Math.PI / 28));
  profile.lineTo(.997, .86 * Math.sin(span)); profile.lineTo(.997, -.86 * Math.sin(span)); profile.closePath();
  mesh(gen, 'Generator-Klemmenkasten', new T.ExtrudeGeometry(profile, { depth: .44, bevelEnabled: false }),
    mats.steelDark, 0, 0, .08);
  const nut = new T.CylinderGeometry(.049, .049, .046, 6).rotateX(Math.PI / 2);
  const neck = sleeve(.038, RADIUS, .044);
  for (let lane = -1; lane <= 1; lane++) {
    mesh(gen, 'Klemmenverschraubung', nut, mats.gearGold, BOX_X, lane * .112, .543);
    mesh(gen, 'Kabeltülle', neck, mats.steelDark, BOX_X, lane * .112, .588);
  }
}

function controlPoints(lane, generator) {
  const q = lane * .112, b = lane * .080, x = lane * .16, floor = cabinetTop;
  return [
    [BOX_X, generator.y + q, generator.z + OUTLET_Z], [BOX_X, generator.y + q, -1.675], [.924, .19 + q, -1.44],
    [.694, -.05 + q * .89, -1.25 + q * .20], [.36 + b * .44, -.294 + q * .64, -1.06 + q * .25],
    [.13 + b * .8, -.387 + q * .39, -.79 + q * .14], [.025 + b, -.423 + q * .21, -.55],
    [b, -.455, -.38], [b, -.523, -.23], [b, -.635, -.150], [b + .007, -.79, -.117],
    [b + .027, -.92, -.104], [b + .080, -1.12, -.084], [b + .114, -1.32, -.010],
    [b + .105, -1.52, .087], [b + .073, -1.71, .165], [b + .028, -1.91, .210],
    [x * .84 - .021, -2.12, .223], [x, -2.40, .22], [x, -2.64, .22],
    [x, BASE_Y + 2.80, .22], [x - .019, BASE_Y + 2.62, .217],
    [x - .094, BASE_Y + 2.46, .199], [x * .89 - .42, BASE_Y + 2.20, .095],
    [x * .75 - .77, BASE_Y + 1.98, -.054], [x * .75 - .88, BASE_Y + 1.80, -.095],
    [x * .75 - .89, floor + .11, -.10], [x * .75 - .89, floor + .066, -.10]
  ].map(p => new T.Vector3(...p));
}

function makeJacket(uniforms) {
  const mat = new T.MeshStandardMaterial({ color: 0x28313c, metalness: .12, roughness: .64 });
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = 'attribute float cableDistance; varying float vCableDistance;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n vCableDistance=cableDistance;');
    shader.fragmentShader = 'uniform float cablePhase,cableLight; varying float vCableDistance;\n' + shader.fragmentShader
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float crest=.5+.5*cos(6.2831853*(vCableDistance/1.55-cablePhase));
        totalEmissiveRadiance+=vec3(.009,.13,.37)*cableLight*(.12+.88*crest*crest);`);
  };
  return mat;
}

function cableGeometry(lane, generator) {
  // Join the midpoints of consecutive spans with tangent-continuous arcs.
  // The straight terminal runs enter the glands normal to their sealing faces.
  const guides = controlPoints(lane, generator);
  const samples = [guides[0], guides[0].clone().lerp(guides[1], .2)];
  for (let i = 1; i < guides.length - 1; i++) {
    const start = i === 1 ? samples[1] : guides[i - 1].clone().lerp(guides[i], .5);
    const end = i === guides.length - 2 ? guides[i].clone().lerp(guides[i + 1], .7) : guides[i].clone().lerp(guides[i + 1], .5);
    const arc = new T.QuadraticBezierCurve3(start, guides[i], end);
    for (let j = 1; j <= 12; j++) samples.push(arc.getPoint(j / 12));
  }
  samples.push(guides.at(-1));
  const sides = 8, pos = [], normal = [], lengths = [], bones = [], weights = [], indices = [];
  const tangent = new T.Vector3(), side = new T.Vector3(1, 0, 0), up = new T.Vector3(), radial = new T.Vector3();
  let distance = 0;
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i], prev = samples[Math.max(0, i - 1)];
    distance += p.distanceTo(prev);
    tangent.subVectors(samples[Math.min(i + 1, samples.length - 1)], prev).normalize();
    side.addScaledVector(tangent, -side.dot(tangent)).normalize();
    up.crossVectors(tangent, side);
    const mix = T.MathUtils.smoothstep(p.y, -1.72, -.86) * (BONES - 1);
    const a = Math.floor(mix), f = mix - a;
    for (let k = 0; k < sides; k++) {
      const az = 2 * Math.PI * k / sides;
      radial.copy(side).multiplyScalar(Math.cos(az)).addScaledVector(up, Math.sin(az));
      pos.push(p.x + radial.x * RADIUS, p.y + radial.y * RADIUS, p.z + radial.z * RADIUS);
      normal.push(radial.x, radial.y, radial.z); lengths.push(distance);
      bones.push(a, Math.min(BONES - 1, a + 1), 0, 0); weights.push(1 - f, f, 0, 0);
      if (i) {
        const left = (i - 1) * sides + k, next = (i - 1) * sides + (k + 1) % sides;
        indices.push(left, next, left + sides, next, next + sides, left + sides);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new T.Float32BufferAttribute(normal, 3));
  geo.setAttribute('cableDistance', new T.Float32BufferAttribute(lengths, 1));
  geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(bones, 4));
  geo.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4));
  return geo;
}

export function cableWaveSpeed(powerMW) {
  const load = T.MathUtils.clamp(powerMW / TURBINE_SPECS.ratedPowerMW, 0, 1);
  return powerMW * 1000 >= .5 ? .22 + 1.06 * load : 0;
}

export function createPowerCables(root, generator, mats) {
  fittings(generator, mats);
  const loom = new T.Group(); loom.name = 'Leistungskabel'; root.add(loom);
  const joints = Array.from({ length: BONES }, () => new T.Bone());
  loom.add(...joints);
  const rig = new T.Skeleton(joints);
  const uniforms = { cablePhase: { value: 0 }, cableLight: { value: 0 } };
  const jacket = makeJacket(uniforms);
  const cabinet = mesh(loom, 'Umrichter', new T.BoxGeometry(.55, .70, .40), mats.substation, -.89, cabinetTop - .35, -.10);
  cabinet.userData.partId = 'transformer';
  const gland = sleeve(.046, RADIUS, .066); gland.rotateX(-Math.PI / 2);
  for (let lane = -1; lane <= 1; lane++) {
    const foot = mesh(loom, 'Umrichtereinführung', gland, mats.gearGold, -.89 + lane * .12, cabinetTop + .033, -.10);
    foot.userData.partId = 'transformer';
    const cable = new T.SkinnedMesh(cableGeometry(lane, generator.position), jacket);
    cable.name = 'Phasenkabel'; cable.userData.partId = 'tower';
    cable.castShadow = cable.receiveShadow = true;
    cable.frustumCulled = false; loom.add(cable); cable.bind(rig);
    cable.computeBoundingSphere(); cable.boundingSphere.radius += 3;
  }
  let previousHeading = 0;
  function update(dt, powerMW, heading, enabled, inspection) {
    if (heading !== previousHeading) {
      for (let i = 1; i < BONES; i++) joints[i].rotation.y = heading * i / (BONES - 1);
      previousHeading = heading;
    }
    const speed = cableWaveSpeed(powerMW);
    uniforms.cablePhase.value = (uniforms.cablePhase.value + dt * speed) % 1;
    uniforms.cableLight.value = enabled && speed > 0 ? (.15 + .58 * powerMW / TURBINE_SPECS.ratedPowerMW) * (inspection ? 1 : .72) : 0;
  }
  return { loom, update };
}
