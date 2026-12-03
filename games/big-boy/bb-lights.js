import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';

const B = BIG_BOY_SPECS.layout.boiler;
const lampX = B.smokeboxFrontX + 0.638,
  lampY = B.headlightY - 0.18;

// Shared optical axis for the scattering volume and the beam hitting the track.
const beamPitch = 0.145;
const beamSpread = 0.135;

// Paint irradiance onto the receivers themselves, including the individual
// ties and both slopes. There is no floating plane across the river or pit.
export function lightReceiver(material, polished = false) {
  // Large terrain triangles can extend across the whole pool. Interpolate
  // position there; on closely spaced ties and rail ribbons interpolate flux.
  const terrain = material.vertexColors;
  const varying = terrain ? 'varying vec3 vSurface;' : 'varying vec2 vFlux;';
  const footprint = `vec2 railLampFlux(vec3 p) {
    vec2 flux = vec2(0.);
    float ahead = p.x - ${lampX.toFixed(3)};
    if (ahead > 0. && ahead < 48. && abs(p.z) < 9.) {
      float width = .20 + ahead*${beamSpread};
      vec2 offset = vec2(p.z,p.y-${lampY.toFixed(3)}+ahead*${Math.tan(beamPitch).toFixed(4)})/width;
      float r2 = dot(offset,offset);
      flux.x = (exp(-1.5*r2) + .68*exp(-5.*r2)) *
        smoothstep(0.,5.,ahead)*(1.-smoothstep(20.,48.,ahead));
    }
    vec2 hearth = vec2((p.x+8.)/3.15,p.z/2.45);
    float d2 = dot(hearth,hearth);
    if (d2 < 7.) flux.y = exp(-d2)*(1.-smoothstep(.5,1.8,p.y));
    return flux;
  }`;
  function compile(shader) {
    shader.uniforms.uRailGlint = { value: polished ? 1 : 0 };
    shader.vertexShader = varying + (terrain ? '' : footprint) + '\n' +
      shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 receiver = vec4(transformed,1.);
      #ifdef USE_INSTANCING
        receiver = instanceMatrix * receiver;
      #endif
      vec3 p = (modelMatrix * receiver).xyz;
      ${terrain ? 'vSurface = p;' : 'vFlux = railLampFlux(p);'}`);
    shader.fragmentShader = varying + (terrain ? footprint : '') + '\nuniform float uRailGlint;\n' +
      shader.fragmentShader.replace('#include <opaque_fragment>', `
        vec2 flux = ${terrain ? 'railLampFlux(vSurface)' : 'vFlux'};
        vec3 pool = flux.x * vec3(2.4,1.58,.78);
        vec3 embers = flux.y * vec3(4.4,.84,.105);
        outgoingLight += (.13 + diffuseColor.rgb) * (pool + embers)
          + uRailGlint * (pool * .91 + embers * .27);
        #include <opaque_fragment>`);
  }
  const original = material.onBeforeCompile;
  let active = false;
  return (on) => {
    if (active === on) return;
    active = on;
    material.onBeforeCompile = on ? compile : original;
    material.needsUpdate = true;
  };
}

function headlightBeam() {
  const length = 49,
    r0 = 0.188,
    spread = beamSpread;
  const geo = new T.CylinderGeometry(r0 + length * spread, r0, length, 32, 1, false);
  geo.rotateZ(-Math.PI / 2);
  geo.translate(length / 2, 0, 0);
  // Integrate an analytic conical envelope between the ray's entrance and
  // exit. Quadratic side intersections and two axial caps also cover head-on views.
  const mat = new T.ShaderMaterial({
    transparent: true,
    side: T.BackSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `varying vec3 localPos, eye;
      void main(){localPos=position; eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 localPos,eye;
      void main(){
        const float k=${beamSpread}, r=.188, len=49.;
        vec3 ray=normalize(localPos-eye);
        float exitT=length(localPos-eye), entry=0.;
        float startR=r+k*eye.x;
        float a=dot(ray.yz,ray.yz)-k*k*ray.x*ray.x;
        float b=dot(eye.yz,ray.yz)-startR*k*ray.x;
        float c=dot(eye.yz,eye.yz)-startR*startR;
        float h=sqrt(max(0.,b*b-a*c));
        if(abs(a)>.000001){
          float t1=(-b-h)/a,t2=(-b+h)/a;
          if(t1>0. && t1<exitT-.007)entry=max(entry,t1);
          if(t2>0. && t2<exitT-.007)entry=max(entry,t2);
        }
        if(abs(ray.x)>.00001)entry=max(entry,min(-eye.x/ray.x,(len-eye.x)/ray.x));
        vec3 p=eye+ray*(entry+exitT)*.5;
        float x=clamp(p.x,0.,len);
        float radial=length(p.yz)/(r+k*x);
        float r2=radial*radial;
        float falloff=exp(-x*.095)*(1.-smoothstep(22.,len,x));
        float thickness=max(exitT-entry,0.)*falloff;
        float veil=1.-exp(-thickness*.18*exp(-3.4*r2));
        float core=1.-exp(-thickness*.40*exp(-15.*r2));
        gl_FragColor=vec4(vec3(.96,.61,.27)*veil+vec3(1.,.88,.62)*core,1.);
      }`
  });
  const cone = new T.Mesh(geo, mat);
  cone.position.set(lampX, lampY, 0);
  cone.rotation.z = -beamPitch;
  return cone;
}

// Air slots in the two ashpan doors. Their warm lower lips sit directly on
// the casting. The unlit shader also keeps this glow out of the shadow map.
function ashpanSlots() {
  const pos = [],
    colors = [],
    idx = [];
  const midX = (B.fireboxRearX + B.fireboxFrontX) / 2;
  for (const side of [-1, 1])
    for (let i = 0; i < 11; i++) {
      const x = midX + (i - 5) * 0.352,
        y = B.fireboxGrateY - 0.4,
        z = side * 0.776;
      const a = pos.length / 3;
      pos.push(x - 0.115, y, z, x + 0.115, y, z, x + 0.136, y + 0.058, z, x - 0.136, y + 0.058, z);
      colors.push(1.7, 0.37, 0.025, 1.7, 0.37, 0.025, 0.42, 0.045, 0.009, 0.42, 0.045, 0.009);
      idx.push(a, a + 1, a + 2, a, a + 2, a + 3);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geo.setIndex(idx);
  const slots = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }));
  slots.userData.shadowSurface = 'overlay';
  return slots;
}

// A single batch of camera-facing quads gives individual lamps a local glow.
// The three tail lamps use the same live body transform as the tender lenses.
function lampHalos(tender) {
  const pos = [], corner = [], colors = [], tail = [], idx = [];
  function source(x, y, z, diameter, color, onTender = false) {
    const start = pos.length / 3;
    for (const [u, v] of [[-1,-1], [1,-1], [1,1], [-1,1]]) {
      pos.push(x, y, z);
      corner.push(u, v, diameter / 2);
      colors.push(...color);
      tail.push(Number(onTender));
    }
    idx.push(start, start+1, start+2, start, start+2, start+3);
  }
  source(lampX + .04, lampY, 0, 2.85, [2.4, 1.53, .58]);
  const cabMid = (B.cabFrontX + B.cabRearX) / 2;
  for (const sign of [-1, 1]) {
    source(B.smokeboxFrontX + .21, B.centerY + .62, sign * .99, .75, [.68, 1.1, .84]);
    source(cabMid + .45, 3.84, sign * 1.55, 1.32, [.32, .12, .026]);
    source(.385 - BIG_BOY_SPECS.layout.tender.length, 2.99, sign * 1.31, .87, [2.1, .055, .018], true);
  }
  source(-14.475, 3.37, 0, 1.24, [1.42, 1.10, .64], true);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('corner', new T.Float32BufferAttribute(corner, 3));
  geo.setAttribute('radiance', new T.Float32BufferAttribute(colors, 3));
  geo.setAttribute('tail', new T.Float32BufferAttribute(tail, 1));
  geo.setIndex(idx);
  const material = new T.ShaderMaterial({
    uniforms: { tenderWorld: { value: tender.matrixWorld } },
    vertexShader: `attribute vec3 corner, radiance;
      attribute float tail;
      uniform mat4 tenderWorld;
      varying vec2 uvDisk; varying vec3 tint;
      void main(){
        vec4 centre = mix(modelMatrix*vec4(position,1.), tenderWorld*vec4(position,1.), tail);
        vec4 p = viewMatrix*centre;
        p.xy += corner.xy*corner.z; p.z += .035;
        gl_Position=projectionMatrix*p; uvDisk=corner.xy; tint=radiance;
      }`,
    fragmentShader: `varying vec2 uvDisk; varying vec3 tint;
      void main(){
        float r2=dot(uvDisk,uvDisk), edge=max(0.,1.-r2);
        gl_FragColor=vec4(tint*(edge*edge/(1.+22.*r2)),1.);
      }`,
    blending: T.AdditiveBlending, transparent: true, depthWrite: false
  });
  const halos = new T.Mesh(geo, material);
  halos.frustumCulled = false;
  return halos;
}
export function buildLamps(root, m, tender) {
  const effects = new T.Group();
  effects.add(headlightBeam(), lampHalos(tender), ashpanSlots());
  root.add(effects);
  effects.visible = false;
  const receivers = [m.ballast, m.sleeperWood, m.railWebRust, m.railHeadSteel].map(mat => lightReceiver(mat, mat === m.railHeadSteel));
  let active = false;
  return (on) => {
    if (active === on) return;
    active = effects.visible = on;
    m.headlightGlass.emissiveIntensity = on ? 4.8 : 0.37;
    m.numberboard.emissiveIntensity = on ? 3.2 : 0.18;
    m.cabWindowGlass.emissive.setHex(on ? 0xffb05e : 0);
    m.cabWindowGlass.emissiveIntensity = on ? 1.65 : 0;
    m.markerGlass.emissiveIntensity = on ? 3.5 : 0;
    m.ruby.emissive.setHex(on ? 0xff2212 : 0x46100b);
    m.ruby.emissiveIntensity = on ? 2.7 : 1;
    for (const apply of receivers) apply(on);
  };
}
