import * as T from 'three';
import { bar, box, plate, sides } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { valveBonnet } from './bb-service-pipes.js';
import { BIG_BOY_SPECS, CAB_GAUGES } from './specs.js';
// Rotate the extruded Y/Z sheet about Y, matching the original plate axes.
export function firingSheet(g,mat,outline,depth,x){
  const shape=new T.Shape(outline.map(([z,y])=>new T.Vector2(z,y)));
  const mouth=new T.Path();
  mouth.moveTo(-.34,2.275);mouth.lineTo(-.34,2.62);mouth.quadraticCurveTo(0,2.96,.34,2.62);
  mouth.lineTo(.34,2.275);mouth.closePath();shape.holes.push(mouth);
  const geom=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:12});
  geom.translate(0,0,-depth/2);
  const sheet=new T.Mesh(geom,mat);sheet.position.x=x;sheet.rotation.y=Math.PI/2;g.add(sheet);return sheet;
}

export function buildBackhead(g, m, survey) {
  let first = g.children.length;
  const mark = id => {
    if (survey) survey(id,g.children.slice(first));
    first = g.children.length;
  };
  const { cabFrontX: x, cabRearX: rear } = BIG_BOY_SPECS.layout.boiler;
  const head = firingSheet(
    g,
    m.smokeboxGraphite,
    [
      [-0.97, 2.06],
      [-0.97, 3.52],
      [-0.88, 3.81],
      [-0.64, 4.01],
      [-0.3, 4.12],
      [0.3, 4.12],
      [0.64, 4.01],
      [0.88, 3.81],
      [0.97, 3.52],
      [0.97, 2.06]
    ],
    0.23,
    x - 0.16
  );
  head.rotation.y = Math.PI / 2;
  // The bored steel deck remains exposed around the elevator and pipe glands.
  // Stop every overlapping floorboard short of these removable service panels.
  for (let z = -1.42; z < 1.46; z += .2) {
    const servicePanel = Math.abs(z + .205) < .30 || Math.abs(z + .60) < .15 || Math.abs(Math.abs(z) - 1.2) < .20;
    const spans = servicePanel ? [[rear+.032,x-.90],[x-.26,x-.032]] : [[rear+.032,x-.032]];
    for (const [a,b] of spans) box(g,m.sleeperWood,(a+b)/2,2.086,z,b-a,.04,.192);
  }
  mark('structure');
  const face = x - 0.29;
  const dial = (y, z, r) => {
    bar(g, m.brass, [face + 0.027, y, z], [face - 0.074, y, z], r, 32);
    bar(g, m.wheelWhitewall, [face - 0.074, y, z], [face - 0.085, y, z], r * 0.85, 32);
  };
  for (const {id,y,z,radius} of CAB_GAUGES) { dial(y,z,radius); mark(id); }
  const fireDoor = firingSheet(
    g,
    m.castSteelDark,
    [
      [-0.43, 2.235],
      [-0.43, 2.7],
      [-0.31, 2.86],
      [0, 2.92],
      [0.31, 2.86],
      [0.43, 2.7],
      [0.43, 2.235]
    ],
    0.095,
    face - 0.042
  );
  fireDoor.rotation.y = Math.PI / 2;
  mark('door');
  for (const s of sides) {
    const z = s * 0.7;
    for(const [suffix,y,glassY,d] of [['top',3.51,3.43,1],['bottom',2.94,3.03,-1]]) {
      const fx=face-.135;
      const wall=pipePort(g,m.brass,'glass-'+suffix+'-wall-'+s,[face-.015,y,z],[-1,0,0],.024);
      bar(g,m.brass,[fx,y-.030,z],[fx,y+.030,z],.043,14);
      const seat=pipePort(g,m.brass,'glass-'+suffix+'-cock-'+s,[fx+.030,y,z],[1,0,0],.024);
      pipeRun(g,m.brass,'glass-'+suffix+'-feed-'+s,wall,seat,[],.024);
      const gland=pipePort(g,m.brass,'glass-'+suffix+'-gland-'+s,[fx,y-d*.036,z],[0,-d,0],.019);
      const ferrule=pipePort(g,m.brass,'glass-'+suffix+'-sleeve-'+s,[fx,glassY,z],[0,d,0],.019);
      pipeRun(g,m.brass,'glass-'+suffix+'-return-'+s,gland,ferrule,[],.019);
      bar(g,m.brass,[fx-.031,y,z],[fx-.086,y,z],.032,8);
      bar(g,m.castSteel,[fx-.089,y-.035,z],[fx-.089,y+.035,z],.012,8);
    }
    bar(g, m.polishedSteel, [face-.135,3.03,z], [face-.135,3.43,z], .014,16);
    for(const dz of [-.034,.034]) bar(g,m.brass,[face-.135,3.025,z+dz],[face-.135,3.44,z+dz],.005,8);
    mark('glass'+s);
  }
  for (const [i, { y, z, radius: r }] of CAB_GAUGES.slice(0, 2).entries()) {
    const stem = face - .069, shoulder = y - r, bottom = shoulder - .135, bend = .035, tube = .006;
    const tapY = bottom + .066, tapZ = z - 2 * bend;
    const takeoffX = face - .034;
    // The branch union threads into a visible boss through the backhead.
    bar(g, m.castSteel, [face + .036, tapY, tapZ], [face - .007, tapY, tapZ], .026, 12);
    bar(g, m.brass, [face - .003, tapY, tapZ], [takeoffX + .005, tapY, tapZ], .018, 6);
    const wall = pipePort(g, m.brass, 'gauge-'+i+'-tap', [takeoffX, tapY, tapZ], [-1,0,0], tube);
    const gauge = pipePort(g, m.brass, 'gauge-'+i+'-socket', [stem, shoulder-.004, z], [0,-1,0], tube);
    const turns = [[stem, tapY, tapZ]];
    for (let k = 0; k <= 12; k++) {
      const angle = Math.PI * k / 12;
      turns.push([stem,bottom-bend*Math.sin(angle),z-bend*(1+Math.cos(angle))]);
    }
    pipeRun(g,m.brass,'gauge-'+i+'-siphon',wall,gauge,turns,tube,.013);
    bar(g, m.brass, [stem, shoulder-.081, z], [stem, shoulder-.053, z], .013, 8);
    bar(g, m.brass, [stem, shoulder-.067, z], [stem-.026, shoulder-.067, z], .008);
    bar(g, m.castSteel, [stem-.028, shoulder-.067, z-.019], [stem-.028, shoulder-.067, z+.019], .0045);
    bar(g, m.brass, [stem, shoulder-.016, z], [stem, shoulder+.002, z], .0135, 6);
    mark(CAB_GAUGES[i].id);
  }
  const air = CAB_GAUGES[2];
  const terminal = [face - .039, air.y - air.radius - .205, air.z - .09];
  box(g, m.castSteel, terminal[0] + .025, terminal[1], terminal[2], .095, .071, .105);
  for (const [i, dz] of [-.027, .027].entries()) {
    const radius = .008;
    const lineZ = air.z + dz, blockZ = terminal[2] + dz;
    const source = pipePort(g, m.brass, 'dual-air-' + i + '-distributor',
      [terminal[0], terminal[1] + .035, blockZ], [0, 1, 0], radius);
    const dialY = air.y - Math.sqrt(air.radius ** 2 - dz ** 2);
    const sink = pipePort(g, m.brass, 'dual-air-' + i + '-dial',
      [face - .057, dialY, lineZ], [0, -1, 0], radius);
    pipeRun(g, m.brass, 'dual-air-' + i, source, sink, [
      [terminal[0], terminal[1] + .10 + dz, blockZ],
      [face - .057, terminal[1] + .10 + dz, lineZ]
    ], radius, .022);
  }
  mark('air');
  // Regulator on the boiler face, reverser quadrant and automatic brake valve
  // at the engineer's right hand, with their own supports down to the deck.
  bar(g, m.brass, [face, 3.36, 0.1], [face - 0.15, 3.36, 0.1], 0.085, 20);
  mark('throttle');
  box(g, m.castSteelDark, x - 0.61, 2.35, 0.9, 0.49, 0.5, 0.14);
  mark('reverser');
  bar(g, m.castSteel, [x - 0.56, 2.08, 1.22], [x - 0.56, 2.91, 1.22], 0.061);
  bar(g, m.brass, [x - 0.56, 2.85, 1.22], [x - 0.56, 3.0, 1.22], 0.097);
  const floor=pipePort(g,m.brass,'brake-delivery-gland',[x-.56,2.117,1.11],[0,1,0],.033);
  const valve=pipePort(g,m.brass,'brake-delivery-valve',[x-.56,2.87,1.118],[0,0,-1],.033);
  pipeRun(g,m.castSteel,'brake-cab-stand',valve,floor,[[x-.56,2.87,1.053],[x-.56,2.62,1.053],[x-.56,2.39,1.11]],.033);
  mark('brakes');
  const gaugeFloor=pipePort(g,m.brass,'air-stand-riser',[x-.56,2.176,-1.22],[0,1,0],.035);
  bar(g,m.castSteel,[x-.56,2.08,-1.22],[x-.56,2.16,-1.22],.065);
  const stand=[x-.56,3.11,-1.22];
  bar(g,m.brass,[stand[0]-.091,stand[1],stand[2]],[stand[0]+.091,stand[1],stand[2]],.071,16);
  valveBonnet(g,m,'cab-air-shutoff',[stand[0],3.169,stand[2]],.063);
  const inlet=pipePort(g,m.brass,'air-cock-in',[stand[0],3.035,stand[2]],[0,-1,0],.035);
  pipeRun(g,m.castSteel,'air-riser',gaugeFloor,inlet,[],.035);
  const outlet=pipePort(g,m.brass,'air-cock-out',[stand[0]+.103,stand[1],stand[2]],[1,0,0],.025);
  const { y, z, radius } = CAB_GAUGES.at(-1);
  const fittingY = y - radius;
  const brakeGauge=pipePort(g,m.brass,'cab-air-gauge-fitting',[face-.046,fittingY,z],[0,-1,0],.025);
  pipeRun(g,m.brass,'brake-air-gauge',outlet,brakeGauge,[[face-.05,stand[1],stand[2]],[face-.046,fittingY-.095,-1.06],[face-.046,fittingY-.095,z]],.025);
  mark('reservoir');
}
