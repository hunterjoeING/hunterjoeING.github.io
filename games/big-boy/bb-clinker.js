import { IcosahedronGeometry, InstancedMesh, MeshStandardMaterial, Object3D, Vector3 } from 'three';
import { blastFloor } from './bb-blast-motion.js';

// Ash crust with narrow luminous fault lines, attached to individual pieces
// of fuel. The bed stays on the terrain, even when seen from ground level.
export function clinkerBed(low, floor=blastFloor) {
  const mesh = new InstancedMesh(new IcosahedronGeometry(1, 0), new MeshStandardMaterial({
    roughness: .97, color: 0x29211c, emissive: 0xff4309
  }), low ? 84 : 168);
  mesh.frustumCulled = false;
  mesh.material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 fuelPoint;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nfuelPoint=position+vec3(float(gl_InstanceID)*1.37,0.,0.);');
    shader.fragmentShader = 'varying vec3 fuelPoint;\n' + shader.fragmentShader.replace(
      '#include <emissivemap_fragment>', `#include <emissivemap_fragment>
       vec3 p=fuelPoint;
       float fissure=abs(sin(p.x*3.1+p.y*2.+sin(p.z*6.))+sin(p.z*4.3-p.y));
       totalEmissiveRadiance*=.045+2.35*(1.-smoothstep(.035,.23,fissure));`);
  };
  const stamp = new Object3D(), point=new Vector3(), vertices=mesh.geometry.attributes.position;
  let lastStation;
  function place(station) {
    if (station === lastStation) return;
    lastStation = station;
    for (let i=0; i<mesh.count; i++) {
      const area=i%3, angle=i*2.39996, radius=Math.sqrt((i*.618034+.07)%1);
      const x=[2.5,-28,25][area]+Math.cos(angle)*radius*(area===0?10.3:6.7);
      const z=(area===2?17:0)+Math.sin(angle)*radius*2.15;
      const size=.09+.17*(.5+.5*Math.sin(i*4.13))**2;
      stamp.position.set(x,0,z);
      stamp.rotation.set(i*.3,angle,i*.19);
      stamp.scale.set(size*1.41,size*.56,size*.88);
      stamp.updateMatrix();
      let top=-Infinity;
      for(let j=0;j<vertices.count;j++){
        point.fromBufferAttribute(vertices,j).applyMatrix4(stamp.matrix);
        top=Math.max(top,floor(station,point.x,point.z)-point.y);
      }
      stamp.position.y=top;stamp.updateMatrix(); mesh.setMatrixAt(i,stamp.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return {mesh, place, reset() { lastStation = undefined; }};
}
