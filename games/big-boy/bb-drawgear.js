import { markConveyor } from './bb-stoker-view.js';
import { bakePaint } from './bb-scenery-batch.js';
import * as T from 'three';
import { bar, box, mesh, sides, weld } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { bindHoses } from './bb-service-flex.js';
import { cabWiring, tenderWiring } from './bb-generator.js';
import { engineLines, tenderLines } from './bb-trainline.js';
import { BIG_BOY_SPECS } from './specs.js';
const { cabRearX, tenderFrontX } = BIG_BOY_SPECS.layout.boiler;
import { feedY, feedZ, stokerEngine } from './bb-stoker.js';

// Pins are children of their own vehicle. Each moving span is modelled on
// the +X axis from zero to one and placed between those two physical seats.
export function buildDrawgear(root, body, fixed, m) {
  const loco = new T.Group();
  root.add(loco);
  const pin = (parent, x) => bar(parent, m.polishedSteel, [x, 1.16, 0], [x, 1.52, 0], 0.08, 20);
  const a = cabRearX + 0.27,
    b = -0.48;
  for (const [g, x, dir] of [
    [loco, a, 1],
    [fixed, b, -1]
  ]) {
    box(g, m.castSteelDark, x + dir * 0.34, 1.48, 0, 1.04, 0.23, 1.18);
    box(g, m.castSteel, x, 1.21, 0, 0.49, 0.085, 0.48);
    box(g, m.castSteel, x, 1.44, 0, 0.49, 0.075, 0.48);
    for (const [left,right] of [[-.845,feedZ-.25],[feedZ+.25,.845]])
      box(g,m.castSteelDark,x-dir*.17,1.64,(left+right)/2,.17,.27,right-left);
    for (const z of [-0.62, 0.62]) {
      box(g, m.castSteel, x - dir * 0.28, 1.67, z, 0.21, 0.23, 0.31);
      bar(g, m.castSteel, [x, 1.48, z], [x, 1.81, z], 0.05);
    }
    box(g, m.castSteel, x, 1.98, 0, 0.64, 0.12, 2.38);
    bar(g, m.rodFluteDark, [x, 2.04, -1.15], [x, 2.04, 1.15], 0.043);
  }
  const locoPin = new T.Object3D(),
    tenderPin = new T.Object3D();
  pin(fixed,b);tenderPin.position.set(b,1.34,0);
  const spans = [],
    start = new T.Vector3(),
    end = new T.Vector3(),
    delta = new T.Vector3();
  function span(group, fx, fy, fz, tx, ty, tz) {
    spans.push({ group, fx, fy, fz, tx, ty, tz });
    root.add(group);
    return group;
  }
  const link = new T.Group();
  box(link, m.castSteel, 0.5, 0, 0, 1, 0.124, 0.255);
  for (const x of [0, 1]) bar(link, m.castSteel, [x, -0.062, 0], [x, 0.062, 0], 0.147, 20);
  const drawbar = span(weld(link), a, 1.34, 0, b, 1.34, 0);
  const apron = new T.Group();
  box(apron, m.castSteelDark, 0.5, 0, 0, 1, 0.064, 2.15);
  for (let i = 1; i < 8; i++) box(apron, m.castSteel, i / 8, 0.035, 0, 0.025, 0.014, 2.06);
  span(bakePaint(apron,new T.MeshStandardMaterial({vertexColors:true,roughness:.64,metalness:.45})), a + 0.12, 2.075, 0, b - 0.14, 2.035, 0);
  const feed = new T.Group();
  pipeRun(feed,m.castSteelDark,'stoker-slip',
    {id:'stoker-engine-ball',at:[0,0,0],axis:[1,0,0]},
    {id:'stoker-tender-ball',at:[1,0,0],axis:[-1,0,0]},[],.195);
  for (const x of [0.06, 0.78]) bar(feed, m.castSteelDark, [x, 0, 0], [x + 0.13, 0, 0], 0.222, 24);
  const ball = new T.SphereGeometry(0.218, 16, 10);
  for (const [housing, x, direction] of [
    [loco, cabRearX, 1],
    [fixed, -0.04, -1]
  ]) {
    const first = housing.children.length;
    mesh(housing, m.castSteel, ball, x, feedY, feedZ);
    pipePort(housing,m.castSteel,direction>0?'stoker-engine-ball':'stoker-tender-ball',
      [x-direction*.145,feedY,feedZ],[-direction,0,0],.17,'socket');
    bar(
      housing,
      m.castSteelDark,
      [x + direction * 0.1, feedY, feedZ],
      [x + direction * 0.18, feedY, feedZ],
      0.23,
      20
    );
    housing.children.slice(first).forEach(markConveyor);
  }
  span(markConveyor(weld(feed)), cabRearX-.145, feedY, feedZ, -.04+.145, feedY, feedZ);
  const hoses=new T.Group(), hardEngine={}, hardTender={};
  root.add(hoses);
  for(const [name,y,z,r] of [['brake',1.60,.79,.036],['heat',1.60,-.79,.044],['wire',1.81,-.97,.020],
    ...sides.map(s=>['water-'+s,1.70,s*1.07,.064])]) {
    const [xa,xb]=[a+.05,b-.05];
    // Double-ended angle cock castings bolt to angle irons on the rear sill
    // and the tender's front platform. The free ends point into the gap.
    function seat(g,nameplate,x,dir) {
      const prefix=name.startsWith('water')?'water':name;
      const side=name.startsWith('water')?'-'+Math.sign(z):'';
      const center=x-dir*.085;
      box(g,m.castSteel,center,y+.106,z,.085,.185,.092);
      box(g,m.castSteel,center,y+.17,z*.72,.11,.050,Math.abs(z)*.70);
      bar(g,m.castSteel,[x,y,z],[x-dir*.14,y,z],r*1.30,12);
      const hard=pipePort(g,m.castSteel,prefix+'-'+nameplate+'-hard'+side,[x-dir*.15,y,z],[-dir,0,0],r);
      const soft=pipePort(g,m.castSteel,prefix+'-'+nameplate+'-rubber'+side,[x+dir*.018,y,z],[dir,0,0],r,'flange');
      return {hard,soft};
    }
    const engine=seat(loco,'engine',xa,-1), tender=seat(fixed,'tender',xb,1);
    hardEngine[name]=engine.hard; hardTender[name]=tender.hard;
    const start=engine.soft, end={...tender.soft,at:[tenderFrontX+tender.soft.at[0],y,z]};
    const length=start.at[0]-end.at[0], dir=Math.sign(z);
    const via=[[.17,.06,.025],[.32,.27,.055],[.51,.34,.075],[.66,.35,.075],[.83,.18,.036]]
      .map(([u,sag,bow])=>[start.at[0]-length*u,y-sag,z+dir*bow]);
    pipeRun(hoses,m.castSteelDark,name+'-jumper',start,end,via,r,.081);
  }
  stokerEngine(loco,fixed,hoses,m);
  cabWiring(loco,m,hardEngine.wire);
  tenderWiring(fixed,m,hardTender.wire);
  engineLines(loco,m,hardEngine);
  tenderLines(fixed,m,hardTender);
  const poseHoses=bindHoses(hoses,tenderFrontX);
  // Survey pivots stay accessible after welding the pins into their respective frames.
  locoPin.position.set(a,1.34,0);root.add(locoPin);
  bar(loco,m.castSteel,[a,1.16,0],[a,1.52,0],.08,20);
  body.add(tenderPin);
  weld(loco);
  function update() {
    poseHoses(body.rotation.y,body.position.x-tenderFrontX,body.position.z);
    for (const v of spans) {
      start.set(v.fx, v.fy, v.fz);
      end.set(v.tx, v.ty, v.tz).applyMatrix4(body.matrix);
      delta.subVectors(end, start);
      v.group.position.copy(start);
      v.group.scale.x = delta.length();
      // Yaw first, then pitch the deck about its transverse hinge. This keeps
      // the running surface upright on either side of the straight-ahead pose.
      v.group.rotation.set(
        0,
        Math.atan2(-delta.z, delta.x),
        Math.atan2(delta.y, Math.hypot(delta.x, delta.z)),
        'YZX'
      );
    }
  }
  return { update, drawbar, locoPin, tenderPin };
}
