import { bar, box, plate, sides } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { valveBonnet } from './bb-service-pipes.js';
import { BIG_BOY_SPECS } from './specs.js';
export function buildBackhead(g, m) {
  const { cabFrontX: x, cabRearX: rear } = BIG_BOY_SPECS.layout.boiler;
  const head = plate(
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
  for (let z = -1.42; z < 1.46; z += 0.2)
    box(g, m.sleeperWood, (x + rear) / 2, 2.086, z, x - rear - 0.065, 0.04, 0.192);
  const face = x - 0.29;
  const dial = (y, z, r) => {
    bar(g, m.brass, [face + 0.027, y, z], [face - 0.074, y, z], r, 32);
    bar(g, m.wheelWhitewall, [face - 0.074, y, z], [face - 0.085, y, z], r * 0.85, 32);
  };
  dial(3.77, -0.32, 0.16);
  dial(3.74, 0.06, 0.122);
  dial(3.72, 0.38, 0.108);
  const fireDoor = plate(
    g,
    m.castSteelDark,
    [
      [-0.43, 2.4],
      [-0.43, 2.7],
      [-0.31, 2.86],
      [0, 2.92],
      [0.31, 2.86],
      [0.43, 2.7],
      [0.43, 2.4]
    ],
    0.095,
    face - 0.042
  );
  fireDoor.rotation.y = Math.PI / 2;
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
  }
  for(const [i,[y,z,r]] of [[3.77,-.32,.16],[3.74,.06,.122],[3.72,.38,.108]].entries()) {
    const stem=face-.057, bottom=y-r-.151, bend=.044;
    const wall=pipePort(g,m.brass,'gauge-'+i+'-tap',[face-.017,bottom,z-2*bend],[-1,0,0],.009);
    const gauge=pipePort(g,m.brass,'gauge-'+i+'-socket',[stem,y-r-.006,z],[0,-1,0],.009);
    const turns=[];
    for (let k=0;k<=8;k++) {
      const angle=Math.PI*k/8;
      turns.push([stem,bottom-bend*Math.sin(angle),z-bend*(1+Math.cos(angle))]);
    }
    pipeRun(g,m.brass,'gauge-'+i+'-siphon',wall,gauge,turns,.009,.012);
    bar(g,m.brass,[stem,y-r-.079,z],[stem,y-r-.059,z],.019,8);
    bar(g,m.brass,[stem,y-r-.069,z],[stem-.031,y-r-.069,z],.010);
    bar(g,m.castSteel,[stem-.033,y-r-.069,z-.023],[stem-.033,y-r-.069,z+.023],.007);
    bar(g,m.brass,[stem,y-r-.018,z],[stem,y-r+.002,z],.021,6);
  }
  // Regulator on the boiler face, reverser quadrant and automatic brake valve
  // at the engineer's right hand, with their own supports down to the deck.
  bar(g, m.brass, [face, 3.36, 0.1], [face - 0.15, 3.36, 0.1], 0.085, 20);
  box(g, m.castSteelDark, x - 0.61, 2.35, 0.9, 0.49, 0.5, 0.14);
  bar(g, m.castSteel, [x - 0.56, 2.08, 1.22], [x - 0.56, 2.91, 1.22], 0.061);
  bar(g, m.brass, [x - 0.56, 2.85, 1.22], [x - 0.56, 3.0, 1.22], 0.097);
  const floor=pipePort(g,m.brass,'brake-delivery-gland',[x-.56,2.117,1.11],[0,1,0],.033);
  const valve=pipePort(g,m.brass,'brake-delivery-valve',[x-.56,2.87,1.118],[0,0,-1],.033);
  pipeRun(g,m.castSteel,'brake-cab-stand',valve,floor,[[x-.56,2.87,1.053],[x-.56,2.62,1.053],[x-.56,2.39,1.11]],.033);
  const gaugeFloor=pipePort(g,m.brass,'air-stand-riser',[x-.56,2.176,-1.22],[0,1,0],.035);
  bar(g,m.castSteel,[x-.56,2.08,-1.22],[x-.56,2.16,-1.22],.065);
  const stand=[x-.56,3.11,-1.22];
  bar(g,m.brass,[stand[0]-.091,stand[1],stand[2]],[stand[0]+.091,stand[1],stand[2]],.071,16);
  valveBonnet(g,m,'cab-air-shutoff',[stand[0],3.169,stand[2]],.063);
  const inlet=pipePort(g,m.brass,'air-cock-in',[stand[0],3.035,stand[2]],[0,-1,0],.035);
  pipeRun(g,m.castSteel,'air-riser',gaugeFloor,inlet,[],.035);
  const outlet=pipePort(g,m.brass,'air-cock-out',[stand[0]+.103,stand[1],stand[2]],[1,0,0],.025);
  const brakeGauge=pipePort(g,m.brass,'cab-air-gauge-fitting',[face-.046,3.34,-.83],[0,-1,0],.025);
  bar(g,m.brass,[face+.02,3.43,-.83],[face-.074,3.43,-.83],.092,16);
  bar(g,m.wheelWhitewall,[face-.073,3.43,-.83],[face-.08,3.43,-.83],.073,18);
  pipeRun(g,m.brass,'brake-air-gauge',outlet,brakeGauge,[[face-.05,stand[1],stand[2]],[face-.046,3.19,-.83]],.025);
}