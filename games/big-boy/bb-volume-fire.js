import * as T from 'three';
import { quality } from './bb-quality.js';
import { bindFireDepth } from './bb-fire-depth.js';
import { combustionNoise } from './bb-fire-field.js';

// The far plume only needs single scattering and extinction. Integrate its
// ellipsoidal density along the same depth-limited rays as the luminous gas.
const sootSample = `
          vec3 sampleAt=q*1.12+vec3(seed,-clock*.105,seed*.417);
          vec3 eddy=texture(field,sampleAt).rgb;
          float r=length(q+vec3(eddy.g-.5,0.,eddy.b-.5)*.11)*2.;
          float column=(1.-smoothstep(.40,1.,r))*smoothstep(.27,.64,eddy.r);
          float alpha=1.-exp(-column*ds*3.2);
          float skyLight=clamp(.24+h*.38+.49*eddy.r,0.,1.);
          vec3 soot=mix(vec3(.016,.012,.014),vec3(.135,.11,.105),skyLight);
          light+=transmission*alpha*soot;
          transmission*=1.-alpha;`;

export function volumeFire(count, hearth = false, low = quality.low, sootOnly = false) {
  const steps = sootOnly ? (low ? 4 : 6) : low ? 16 : quality.sceneScale < 1 ? 26 : 36;
  const material = new T.ShaderMaterial({
    glslVersion: T.GLSL3,
    transparent: true,
    depthWrite: false,
    side: T.BackSide,
    depthTest: false,
    uniforms: {
      field: { value: combustionNoise() },
      sceneDepth: { value: null }, clipRange: { value: new T.Vector2() },
      clock: { value: 0 },
      ...(hearth
        ? {
            bed: { value: new T.Vector4() },
            vault: { value: new T.Vector4() },
            springY: { value: 0 },
            vaultDepth: { value: 0 }
          }
        : {})
    },
    vertexShader: `
      out vec4 surfaceClip;
      out vec3 pos;
      flat out vec3 eye;
      flat out float seed;
      void main(){
        mat4 body=modelMatrix*instanceMatrix;
        eye=(inverse(body)*vec4(cameraPosition,1.)).xyz;
        pos=position;
        seed=float(gl_InstanceID)*1.721;
        surfaceClip=projectionMatrix*viewMatrix*body*vec4(pos,1.);gl_Position=surfaceClip;
      }`,
    fragmentShader: `
      uniform sampler3D field;
      uniform float clock;
      ${hearth ? 'uniform vec4 bed, vault; uniform float springY, vaultDepth;' : ''}
      in vec4 surfaceClip;
      uniform mat4 projectionMatrix;
      in vec3 pos;
      flat in vec3 eye;
      flat in float seed;
      out vec4 colour;
      uniform sampler2D sceneDepth;
      uniform vec2 clipRange;
      void main(){
        vec3 dir=normalize(pos-eye);
        vec3 inv=1./mix(vec3(.000001),dir,greaterThan(abs(dir),vec3(.000001)));
        vec3 a=(-.5-eye)*inv,b=(.5-eye)*inv;
        float begin=max(0.,max(max(min(a.x,b.x),min(a.y,b.y)),min(a.z,b.z)));
        float end=min(min(max(a.x,b.x),max(a.y,b.y)),max(a.z,b.z));
        float depth=texelFetch(sceneDepth,ivec2(gl_FragCoord.xy),0).r;
        float wall=clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,depth);
        float rate=surfaceClip.w/max(.000001,length(pos-eye));
        end=min(end,wall/rate);
        if(end<=begin)discard;
        float ds=(end-begin)/float(${steps});
        float offset=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
        vec3 light=vec3(0.);
        float transmission=1.;
        for(int i=0;i<${steps};i++){
          float t=begin+(float(i)+.12+.76*offset)*ds;
          vec3 q=eye+dir*t;
          float h=q.y+.5;
          ${sootOnly ? sootSample : `
          vec3 uv=q*vec3(${hearth ? '3.35,.76,1.63' : '1.46,.79,1.46'})+vec3(seed,-clock*.25,seed*.39);
          vec3 warp=texture(field,uv*.43+vec3(.18,-clock*.04,.3)).rgb-.5;
          uv.xz+=warp.gb*(.32+h*.40);
          uv.xz+=h*vec2(sin(uv.y*4.+seed+warp.g*4.),cos(uv.y*3.+seed))*.13;
          vec4 eddy=texture(field,uv);
          float billow=eddy.r+(eddy.a-.5)*.16;
          ${hearth ? `
          float x=mix(bed.x,bed.y,q.x+.5), z=q.z*2.*vault.x, y=bed.z+q.y*bed.w;
          float soffit=springY+(bed.y+.05-x)*vault.z+vault.y-vault.w+sqrt(max(0.,vault.w*vault.w-z*z));
          float edge=1.-smoothstep(.40,.49,abs(q.x));
          edge*=1.-smoothstep(.32,.49,abs(q.z));
          edge*=1.-smoothstep(soffit-.16,soffit-.015,y)*smoothstep(vaultDepth-.15,vaultDepth,x);
          float headroom=mix(.92,.56,smoothstep(-.19,.43,q.x));
          float fuel=.64+.18*sin(16.*q.x+9.*q.z)+.13*cos(19.*q.z-2.1*q.x);
          float heat=.15+fuel*.66-h/headroom+(billow-.50)*1.62;
          ` : `
          // A bed of small sources feeds a narrowing, drifting convective plume.
          vec2 bend=warp.gb*(.22+.26*h)+vec2(.095*h*h,.024*h);
          float r=length((q.xz-bend)*vec2(2.07,2.13));
          float edge=(1.-smoothstep(.36,.495,max(abs(q.x),abs(q.z))));
          float foot=smoothstep(.02,.24,h+.12*(billow-.5));
          float core=1.-smoothstep(.04,.96,r*(1.+.84*h)) ;
          float heat=.04+core*(.46+.47*foot)-.88*h+(billow-.5)*1.80;
          ` }
          // Thin hot mixing fronts break up the luminous core; cool pockets
          // remain translucent, allowing parallax through several depths.
          float fold=abs(eddy.g-eddy.b+.19*sin(uv.y*8.+warp.g*5.));
          heat+=.10-.34*smoothstep(.04,.44,fold);
          float contact=smoothstep(0.,${hearth ? '.055' : '.46'},wall-t*rate);
          float hull=smoothstep(.008,.20,h+(billow-.5)*.11)*(1.-smoothstep(.73,.995,h));
          float fill=smoothstep(-.06,.51,heat)*edge*hull*contact;
          float soot=smoothstep(.24,.69,h)*(1.-smoothstep(-.10,.24,heat));
          float ash=soot*smoothstep(-.21,.08,heat)*edge*hull*contact*.88;
          float alpha=1.-exp(-(fill*6.8+ash*3.)*ds);
          vec3 emission=mix(vec3(.21,.009,.001),vec3(1.43,.104,.007),smoothstep(.02,.29,heat));
          emission=mix(emission,vec3(3.35,.96,.095),smoothstep(.28,.61,heat));
          emission=mix(emission,vec3(4.5,2.98,1.24),smoothstep(.57,.89,heat));
          vec3 source=mix(emission,vec3(.071,.058,.053),ash/max(.0001,ash+fill));
          light+=transmission*alpha*source;
          transmission*=1.-alpha;
          `}
          if(transmission<.018)break;
        }
        float opacity=1.-transmission;if(opacity<.003)discard;
        colour=vec4(light/opacity,opacity);
      }`
  });
  material.forceSinglePass = true;
  const mesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), material, count);
  mesh.frustumCulled = false;
  mesh.onBeforeRender = bindFireDepth;
  mesh.renderOrder = sootOnly ? 7 : 5;
  return mesh;
}

// Transparent jet parcels have a dense centre and fade to air at grazing angles.
export function steamJetMaterial(opacity) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { opacity: { value: opacity } },
    vertexShader: `varying vec3 localNormal, sight;
      void main(){vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
        localNormal=transpose(inverse(mat3(modelMatrix*instanceMatrix)))*normal;
        sight=cameraPosition-world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,
    fragmentShader: `uniform float opacity;varying vec3 localNormal,sight;
      void main(){float v=abs(dot(normalize(localNormal),normalize(sight)));
        gl_FragColor=vec4(.85,.89,.92,opacity*smoothstep(.04,.91,v));}`
  });
}
