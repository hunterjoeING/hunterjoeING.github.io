import * as THREE from 'three';
import { CONTACT_RADIUS, MAX_PARTICLES, REDUCED_PARTICLES, sampleDisplayField, setOperatingPoint, excludeSolids, createAirflow, particleCount, windBudget } from './wt-airflow.js?v=0.2.0';
import { INLET_RADIUS } from './wt-streams.js?v=0.2.0';
import { createTipWake, vortexCount } from './wt-wake.js?v=0.2.0';
import { orientWind } from './wt-yaw.js?v=0.2.0';
import { contactFrame, orientFrame, slidePastBlades } from './wt-blade-contact.js?v=0.2.0';
import { ROTOR, RADIUS } from './wt-rotor.js?v=0.2.0';

const contactLength = CONTACT_RADIUS * .89;
const clamp = value => Math.max(0, Math.min(1, value));

// Local +Z is the leading end. The pointed, shaded tail and rounded, bright
// head carry a direction cue even when a projected streak is nearly horizontal.
function streakGeometry() {
  const profile = [[.01, -1], [.57, -.70], [1, .54], [.78, .86], [.02, 1]];
  const geo = new THREE.LatheGeometry(profile.map(([r, z]) => new THREE.Vector2(r, z)), 6);
  const p = geo.attributes.position, rgb = new Float32Array(3 * p.count);
  for (let i = 0; i < p.count; i++) {
    const light = .22 + .78 * (p.getY(i) + 1) / 2;
    rgb.fill(light, i * 3, i * 3 + 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(rgb, 3));
  return geo.rotateX(Math.PI / 2);
}

// Fade the whole glyph consistently using its centre. Inspection also softens
// streaks between the eye and the open nacelle, including the tip filaments.
function streakMaterial(nearRange) {
  const material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, transparent: true });
  material.onBeforeCompile = shader => {
    shader.uniforms.nearRange = nearRange;
    shader.vertexShader = 'uniform vec2 nearRange; varying float vWindAlpha;\n' + shader.vertexShader
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec3 centre=(modelViewMatrix*instanceMatrix[3]).xyz;
        vWindAlpha=smoothstep(nearRange.x,nearRange.y,length(centre));`);
    shader.fragmentShader = 'varying float vWindAlpha;\n' + shader.fragmentShader
      .replace('#include <alphatest_fragment>', `diffuseColor.a*=vWindAlpha;
        if(diffuseColor.a<.003) discard;
        #include <alphatest_fragment>`);
  };
  return material;
}

export function createWindParticles(win) {
  let budget = windBudget(win.navigator), density = 100;
  const wake = createTipWake(), op = {}, local = {}, tip = {}, ahead = {}, solid = {};
  const bladeFrame = contactFrame(), localEye = new THREE.Vector3();
  const field = createAirflow(MAX_PARTICLES);
  const nearRange = { value: new THREE.Vector2(1, 2.75) };
  const material = streakMaterial(nearRange);
  let viewportHeight = win.innerHeight || 740;
  const mesh = new THREE.InstancedMesh(streakGeometry(), material, MAX_PARTICLES);
  mesh.name = 'Wind';
  mesh.userData.windParticle = true;
  mesh.frustumCulled = false;
  mesh.count = 0;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const slow = new THREE.Color(0x073fbe), fast = new THREE.Color(0x37cfee), flash = new THREE.Color(0xe0ffff);
  mesh.setColorAt(0, fast);
  mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  const head = new THREE.Color();
  const matrices = mesh.instanceMatrix.array, colors = mesh.instanceColor.array;
  const matrixRange = { start: 0, count: 0 }, colorRange = { start: 0, count: 0 };
  function applyTheme(dark) {
    slow.setHex(dark ? 0xb697ff : 0x975fe9);
    fast.setHex(dark ? 0x9cf5ff : 0x23c9e8);
  }
  applyTheme(false);
  function writeMatrix(count,x,y,z,vx,vy,vz,width,length) {
    const xz = Math.sqrt(vx * vx + vz * vz);
    const inv = 1 / (Math.sqrt(xz * xz + vy * vy) || 1);
    const ux = vx * inv, uy = vy * inv, uz = vz * inv;
    const ax = xz ? -vz / xz : 1, az = xz ? vx / xz : 0;
    const m = count * 16;
    matrices[m] = ax * width; matrices[m + 2] = az * width;
    matrices[m + 4] = uy * az * width; matrices[m + 5] = (uz * ax - ux * az) * width;
    matrices[m + 6] = -uy * ax * width;
    matrices[m + 8] = ux * length; matrices[m + 9] = uy * length; matrices[m + 10] = uz * length;
    matrices[m + 12] = x; matrices[m + 13] = y; matrices[m + 14] = z;
  }
  function resize(low = false, height = viewportHeight) {
    budget = low ? REDUCED_PARTICLES : windBudget(win.navigator);
    viewportHeight = Math.max(1, height);
  }
  function update(dt, telemetry, pose, camera, visible, inspection = false) {
    const total = visible ? particleCount(telemetry.windSpeed, density, budget) : 0;
    const vortex = vortexCount(total, telemetry), heads = total - vortex;
    const wind = telemetry.windAngle || 0, heading = telemetry.heading || 0;
    orientWind(mesh,wind,heading,ROTOR.z);
    mesh.updateMatrixWorld();
    localEye.copy(camera.position);
    mesh.worldToLocal(localEye);
    const sn = Math.sin(pose.skew || 0), cs = Math.cos(pose.skew || 0);
    field.update(dt, telemetry, pose, heads);
    setOperatingPoint(op,telemetry);
    sampleDisplayField(local,0,0,4*RADIUS,op);
    wake.initialise(pose, -local.z, vortex ? telemetry.rotorRpm : 0);
    wake.advance(Math.max(0, Math.min(.05,dt)),pose,-local.z,vortex > 0);
    let count = 0;
    const pos = field.positions, v = field.velocities, eye = localEye;
    const pixelAngle = 2 / (viewportHeight * camera.projectionMatrix.elements[5]);
    nearRange.value.set(inspection ? 2.5 : 1, inspection ? 8 : 2.75);
    material.opacity = inspection ? .14 : 1;
    material.depthWrite = !inspection;
    const freeLength = .32 + .016 * telemetry.windSpeed;
    for (let i = 0; i < heads; i++) {
      const k = 3 * i, x = pos[k], y = pos[k + 1], z = pos[k + 2];
      const s = pose.bladeZ - z, xi = s / RADIUS;
      const fade = clamp((xi < 0 ? 2.15 + xi : 2.35 - xi) / .34);
      if (!fade) continue;
      const dy = y - ROTOR.y, r = Math.sqrt(x * x + dy * dy), limit = INLET_RADIUS - r;
      if (limit <= .01) continue;
      const edge = clamp((r / field.tube[i] - .93) / .18);
      const taper = (1 - .55 * edge) * clamp(limit / (.08 * RADIUS)) * fade;
      const dx = x - eye.x, ey = y - eye.y, dz = z - eye.z;
      const distanceSq = dx*dx + ey*ey + dz*dz, distance = Math.sqrt(distanceSq);
      const speed = field.speedRatio[i], vx = v[k], vy = v[k + 1], vz = v[k + 2];
      let halfWidth = Math.min(.037, .0017 * distance), halfLength = freeLength * speed;
      if (xi > 0 && speed < .85) {
        const wakeWeight = clamp(xi / .48) * clamp((.85 - speed) / .4);
        const pixel = pixelAngle * distance;
        // Angular foreshortening of a velocity-aligned segment. The cap keeps
        // a nearly end-on stroke compact and the collision limits below win.
        const along = vx*dx + vy*ey + vz*dz;
        const velSq = vx*vx + vy*vy + vz*vz;
        const sideOn = Math.sqrt(Math.max(.12, 1 - along*along / Math.max(1e-6, distanceSq*velSq)));
        halfLength += wakeWeight * Math.max(.045, Math.min(.60*freeLength, 2.85*pixel/sideOn) - halfLength);
        halfWidth += wakeWeight * Math.max(0, Math.min(.072, .98*pixel) - halfWidth);
      }
      const width = Math.min(halfWidth, limit) * taper;
      let length = halfLength * taper;
      // Near a solid, fit the complete glyph into the collision clearance.
      const bx = sn ? cs*x + sn*(z-ROTOR.z) : x;
      const bz = sn ? -sn*x + cs*(z-ROTOR.z)+ROTOR.z : z;
      const gap = Math.abs(pose.bladeZ-bz);
      if (gap < 1.6) length = Math.min(length, Math.max(contactLength, gap - .65));
      if (Math.abs(bx) < 1.95 && Math.abs(bz) < 5.55 &&
        (Math.abs(dy) < 2.3 || y < -1.2 && Math.abs(bz) < 2)) length = Math.min(length, contactLength);
      writeMatrix(count, x,y,z,vx,vy,vz,width,length);
      const blend = clamp((speed - .23) / .80);
      const incoming = .76 * clamp((.25 - xi) / .58) * clamp((.94 - speed) / .26);
      head.lerpColors(slow, fast, incoming + (1-incoming)*blend*blend).lerp(flash, .9 * field.contact[i]);
      head.toArray(colors, 3 * count++);
    }
    if (vortex) {
      orientFrame(bladeFrame,pose.angle,pose.pitch,pose.bladeZ);
      const spacing = wake.reach/(vortex/3), offset = wake.distance % spacing;
      const cycle = Math.floor(wake.distance/spacing);
      for (let j = 0; j < vortex/3; j++) {
        const d = j*spacing + offset;
        if (d+.08 > wake.distance || d+.08 >= wake.reach) break;
        for (let arm = 0; arm < 3; arm++) {
          const coil = ((j-cycle) % 3)*2.0944;
          wake.sample(tip,arm,d,coil,op.a);
          wake.sample(ahead,arm,d+.08,coil,op.a);
          const bx = cs*tip.x+sn*(tip.z-ROTOR.z), bz = -sn*tip.x+cs*(tip.z-ROTOR.z)+ROTOR.z;
          if (Math.abs(bz-ROTOR.z)<2 || (Math.abs(bx)<3 && Math.abs(bz)<6)) {
            solid.x = bx; solid.y = tip.y; solid.z = bz;
            excludeSolids(solid,pose,.13);
            if (solid.x !== bx || solid.y !== tip.y || solid.z !== bz ||
                slidePastBlades(solid,bx,tip.y,bz,bladeFrame,bladeFrame,.13,0)) continue;
          }
          const vx = ahead.x-tip.x, vy = ahead.y-tip.y, vz = ahead.z-tip.z;
          const nearRotor = Math.abs(bz-ROTOR.z)<2 || (Math.abs(bx)<3 && Math.abs(bz)<6);
          // Adjacent marks almost meet along the filament, including at a low budget.
          const length = nearRotor ? .12 : Math.min(inspection ? .38 : 1.15, .46*spacing*Math.hypot(vx,vy,vz)/.08);
          writeMatrix(count,tip.x,tip.y,tip.z,vx,vy,vz,(inspection ? .034 : .068)*tip.fade,length*tip.fade);
          head.lerpColors(fast,slow,.16+.50*d/wake.reach).lerp(flash,inspection ? .05 : .20).toArray(colors,3*count++);
        }
      }
    }
    mesh.count = count;
    mesh.visible = count > 0;
    if (!count) return;
    matrixRange.count = count * 16;
    colorRange.count = count * 3;
    mesh.instanceMatrix.updateRanges[0] = matrixRange;
    mesh.instanceColor.updateRanges[0] = colorRange;
    mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
  }
  return { mesh, update, resize, applyTheme, setDensity(value) { density = value; } };
}
