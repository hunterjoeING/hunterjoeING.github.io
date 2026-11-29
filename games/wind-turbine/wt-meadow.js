import * as T from 'three';
import { terrainHeight, beachFraction, SEA_Y } from './wt-terrain.js?v=0.2.0';

export const GRASS_FULL = 10000, GRASS_NARROW = 8800, GRASS_LOW = 2400;
export function grassSite(x,z) {
  if (Math.hypot(x,z) < 3.35 || (x > 3 && x < 7.3 && Math.abs(z) < 2) ||
      (Math.abs(x)<.72 && z>1 && z<8) || (x>=0 && x<6 && z>1 && z<2.5)) return false;
  return terrainHeight(x,z) > SEA_Y + 1.25 + .28*beachFraction(x,z);
}

function randomSequence() {
  let seed = 316491;
  return () => { seed = (Math.imul(1664525,seed)+1013904223)>>>0; return seed/4294967296; };
}

export function createMeadow(uniforms) {
  const geo = new T.BufferGeometry(), vertices = [];
  for (let i = 0; i < 6; i++) {
    const a = i*2.40, c = Math.cos(a), s = Math.sin(a);
    const x = .16*c, z = .16*s, w = .048, h = .28+.055*(i%3);
    vertices.push(x-s*w,0,z+c*w, x+s*w,0,z-c*w, x+.10*c,h,z+.10*s);
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  const mat = new T.ShaderMaterial({ uniforms, side:T.DoubleSide, vertexShader: `
    uniform float uTime,uSpeed,uInspect; uniform vec2 uDirection;
    varying float bladeLight;
    void main(){
      vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
      float phase=dot(p.xz,uDirection)*.58-uTime*(1.2+.09*uSpeed);
      float t=position.y/.4, gust=.62+.28*sin(phase)+.10*sin(2.3*phase+p.x*.21);
      p.xz+=uDirection*(.013+.011*uSpeed)*gust*t*t;
      p.y-=t*t*.0024*uSpeed*gust;
      bladeLight=(.48+.45*t+.09*sin(instanceMatrix[3].x*2.1))*(1.-.26*uInspect);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`, fragmentShader: `
    uniform vec3 uGrass; varying float bladeLight;
    void main(){
      gl_FragColor=vec4(uGrass*bladeLight,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const grass = new T.InstancedMesh(geo,mat,GRASS_FULL);
  grass.name='Strandwiese'; grass.userData.aoOverlay=true;
  const random = randomSequence(), obj = new T.Object3D();
  for (let i=0; i<GRASS_FULL;) {
    const a = random()*Math.PI*2, r = 2.8+Math.pow(random(),.9)*48;
    const x = r*Math.cos(a), z = r*Math.sin(a);
    if (!grassSite(x,z)) continue;
    obj.position.set(x,terrainHeight(x,z)-.025,z);
    obj.rotation.y = random()*Math.PI*2; obj.scale.setScalar(.72+.7*random()); obj.updateMatrix();
    grass.setMatrixAt(i++,obj.matrix);
  }
  grass.computeBoundingSphere();
  return grass;
}

export function createRockShore() {
  const random = randomSequence(), obj = new T.Object3D();
  const stone = new T.IcosahedronGeometry(1,0);
  const rocks = new T.InstancedMesh(stone,new T.MeshStandardMaterial({roughness:.97,flatShading:true}),240);
  rocks.name='Felsufer'; rocks.receiveShadow=true;
  const tint = new T.Color();
  let n=0;
  for (let i=0; i<360 && n<240; i++) {
    const a = (i+random()*.65)*Math.PI/180, x = Math.cos(a), z = Math.sin(a);
    let lo=0,hi=94;
    for (let k=0;k<11;k++) {
      const mid=(lo+hi)/2;
      if (terrainHeight(mid*x,mid*z)>SEA_Y) lo=mid;
      else hi=mid;
    }
    const r=(lo+hi)/2+(random()-.42)*2.4, px=r*x,pz=r*z;
    if (beachFraction(px,pz)>.20) continue;
    obj.position.set(px,terrainHeight(px,pz)-.15,pz);
    obj.rotation.set(.27*random(),a+random(),.33*random());
    obj.scale.set(.7+1.1*random(),.55+random(),.6+random()); obj.updateMatrix();
    rocks.setMatrixAt(n,obj.matrix);
    tint.setHex(0x786e60).multiplyScalar(.66+.52*random()); rocks.setColorAt(n++,tint);
  }
  rocks.count=n; return rocks;
}
