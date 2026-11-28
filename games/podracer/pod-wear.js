import * as THREE from 'three';
import { smooth } from './pod-course.js?v=0.2.0';
import { DAMAGE } from './pod-damage.js?v=0.2.0';

export class PodWear {
  constructor(materials) {
    this.rootInverse = { value: new THREE.Matrix4() };
    this.amount = { value: new THREE.Vector3() };
    for (const material of materials) {
      material.onBeforeCompile = shader => {
        shader.uniforms.hullInverse = this.rootInverse;
        shader.uniforms.hullWear = this.amount;
        shader.vertexShader = 'uniform mat4 hullInverse; varying vec3 podMetal;\n' + shader.vertexShader.replace('#include <project_vertex>', `
          #include <project_vertex>
          podMetal = (hullInverse * modelMatrix * vec4(transformed,1.)).xyz;
        `);
        shader.fragmentShader = `
          uniform vec3 hullWear;
          varying vec3 podMetal;
          float gritAt(vec3 cell) {
            vec3 h=fract(cell*vec3(.1031,.1087,.0973));
            h+=dot(h,h.yzx+33.33);
            return fract((h.x+h.y)*h.z);
          }
          float wearNoise(vec3 p) {
            vec3 i=floor(p), f=smoothstep(vec3(0.),vec3(1.),fract(p));
            float rear=mix(mix(gritAt(i),gritAt(i+vec3(1.,0.,0.)),f.x),
                           mix(gritAt(i+vec3(0.,1.,0.)),gritAt(i+vec3(1.,1.,0.)),f.x),f.y);
            float front=mix(mix(gritAt(i+vec3(0.,0.,1.)),gritAt(i+vec3(1.,0.,1.)),f.x),
                            mix(gritAt(i+vec3(0.,1.,1.)),gritAt(i+1.),f.x),f.y);
            return mix(rear,front,f.z);
          }
          float nick(vec2 p) {
            vec2 cell=floor(p);
            float seed=fract(sin(dot(cell,vec2(13.1,87.5)))*5258.3);
            vec2 r=fract(sin((seed+.21)*vec2(51.9,92.2))*3456.1);
            vec2 d=fract(p)-(.30+.40*r);
            vec2 axis=normalize(vec2(.75,seed*.96-.46));
            float span=.064+.12*r.x;
            d-=axis*clamp(dot(d,axis),-span,span);
            return (1.-smoothstep(.010,.029+fwidth(p.x),length(d)))*smoothstep(.58,.84,seed);
          }
        ` + shader.fragmentShader.replace('#include <color_fragment>', `
          #include <color_fragment>
          vec3 p = podMetal;
          vec3 curl=vec3(sin(p.z*2.5+p.y*2.),sin(p.x*3.2-p.z*1.4),sin(p.y*3.1+p.x*1.8))*.19;
          vec3 stainPoint=p+curl;
          float flank = mix(hullWear.y,hullWear.z,smoothstep(-.25,.25,p.x));
          float wear = smoothstep(.015,.85,max(hullWear.x*.25,flank));
          float damage = smoothstep(.017,.29,max(flank,hullWear.x*.28));
          float broad = wearNoise(stainPoint*vec3(2.8,3.7,2.1)+7.);
          float mottled = wearNoise(stainPoint*vec3(8.,9.,5.));
          float stain = .77*broad+.23*mottled;
          float soot = smoothstep(.62-wear*.18,.87-wear*.21,stain)*damage;
          float critical = smoothstep(.61,.84,max(flank,hullWear.x*.82));
          float nacelle = smoothstep(.70,1.08,abs(p.x)) *
            smoothstep(-2.7,-.72,p.z+(broad-.5)*.67);
          float tail = (1.-smoothstep(.39,.78,abs(p.x))) *
            smoothstep(.17,.98,p.z+(broad-.5)*.62);
          float scorch = max(soot*.79,max(nacelle,tail)*critical*(.69+.30*stain));
          vec3 charred = mix(vec3(.054,.024,.012),vec3(.018,.018,.021),smoothstep(.04,.90,scorch));
          diffuseColor.rgb = mix(diffuseColor.rgb,charred,scorch);
          diffuseColor.rgb *= 1.-.17*critical*stain;
          vec2 plane = vec2(p.x+.57*p.y,p.z+.11*p.y)*vec2(2.5,2.1)+.37;
          float scratch = nick(plane)*smoothstep(.43,.68,broad)*damage;
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.56,.49,.40),scratch*.73);
        `).replace('#include <roughnessmap_fragment>', `
          #include <roughnessmap_fragment>
          roughnessFactor = mix(roughnessFactor,.96,scorch);
        `).replace('#include <metalnessmap_fragment>', `
          #include <metalnessmap_fragment>
          metalnessFactor *= 1.-.76*scorch;
        `);
      };
    }
  }

  update(root, driver) {
    this.rootInverse.value.copy(root.matrixWorld).invert();
    this.amount.value.set(driver.hull ?? 0, driver.hullLeft ?? 0, driver.hullRight ?? 0);
  }
}

export function hingedPlate(material, side) {
  const geo = new THREE.CylinderGeometry(.53, .49, 1.25, 16, 1, true,
    Math.PI - .87 - side * .28, 1.74);
  geo.rotateX(Math.PI / 2);
  geo.translate(side * .10, -.39, .48);
  const torn = geo.clone(), edge = torn.attributes.position;
  for (let i = 0; i < edge.count; i++) {
    const x = edge.getX(i), y = edge.getY(i), z = edge.getZ(i);
    const trailing = smooth(.12, 1.08, z);
    const notch = Math.max(0, 1 - Math.abs(x - .12 * side) / .25);
    const kink = .11 + .12 * Math.sin(x * 24 + y * 11);
    edge.setXYZ(i, x + side * trailing * .24, y - trailing * (.27 + notch * .31),
      z - trailing * (notch * .54 + kink));
  }
  torn.computeVertexNormals();
  geo.morphAttributes.position = [edge];
  geo.morphAttributes.normal = [torn.attributes.normal];
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = mesh.receiveShadow = true;
  bendPlate(mesh, 0, side, 0);
  return mesh;
}

export function dentedShell(geometry, side) {
  const creased = geometry.clone();
  const p = creased.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const crease = y * .78 + side * x * .49;
    const dent = smooth(-.065, .34, crease) * (.43 + .57 * Math.exp(-((z - .27) ** 2) * 2.9));
    p.setXYZ(i, x - side * dent * .125, y - dent * .30, z + dent * .12);
  }
  creased.computeVertexNormals();
  geometry.morphAttributes.position = [p];
  geometry.morphAttributes.normal = [creased.attributes.normal];
}

export function bendPlate(panel, amount, side, time) {
  const bend = amount < DAMAGE.bent ? 0 : .29 + .71 * smooth(DAMAGE.bent, .88, amount);
  const torn = smooth(DAMAGE.critical, .84, amount);
  panel.rotation.set(bend * (-.49 + .67 * torn + .052 * Math.sin(time * 43)),
    side * bend * (-.33 + .57 * torn), side * bend * (.81 - 1.98 * torn));
  panel.position.set(side * (-.10 + bend * .16 + torn * .38), .39 + bend * .14 - torn * .36,
    -.48 + torn * .35);
  panel.morphTargetInfluences[0] = torn;
}

export function ignitionAt(amount, side, time) {
  if (amount < DAMAGE.critical) return 1;
  const cycle = Math.sin(time * (side > 0 ? 36 : 29)) + .56 * Math.sin(time * 73 + side * 2.4) +
    .42 * Math.sin(time * 11.2 + side) - .22;
  return .035 + .965 * smooth(-.54, .69, cycle);
}
