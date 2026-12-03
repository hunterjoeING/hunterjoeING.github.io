import * as T from 'three';
import { buildBackhead, firingSheet } from './bb-backhead.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, lathe, mesh, pipe, plate, sides, weld } from './bb-geometry.js';

// Air from both main reservoirs and the brake delivery pipe cross the crew deck.
export function cabDeck(shell, m, mid) {
  const shape = new T.Shape();
  shape.moveTo(-1.31,-1.56);
  shape.lineTo(1.31,-1.56);
  shape.lineTo(1.31,1.56);
  shape.lineTo(-1.31,1.56);
  shape.closePath();
  const x = BIG_BOY_SPECS.layout.boiler.cabFrontX - .56;
  for (const [z,r,dx=0] of [[-1.22,.043],[1.22,.043],[1.11,.033],[1.18,.022,-.24]]) {
    const radius = r * 1.16;
    const hole = new T.Path();
    hole.absarc(x+dx-mid,-z,radius,0,Math.PI*2,true);
    shape.holes.push(hole);
    // Opposed shoulders capture the deck plate around its bored hole.
    const flange = radius * 1.28;
    lathe(shell,m.castSteel,x+dx,1.905,z,[
      [r*.82,-.012],[flange,-.012],[flange,0],[radius,0],[radius,.17],
      [flange,.17],[flange,.182],[r*.82,.182],[r*.82,-.012]
    ],16);
  }
  for(const [cx,z,r] of [[x-.10,-.255,.217],[x+.16,-.60,.045]]){
    const hole=new T.Path();hole.absarc(cx-mid,-z,r,0,Math.PI*2,true);shape.holes.push(hole);
  }
  const geo = new T.ExtrudeGeometry(shape,{depth:.17,bevelEnabled:false,curveSegments:8});
  return mesh(shell,m.castSteelDark,geo.rotateX(-Math.PI/2),mid,1.905,0);
}

export function buildCab(m, removable, xray, detached = false) {
  const B = BIG_BOY_SPECS.layout.boiler, mid = (B.cabFrontX + B.cabRearX) / 2;
  const g = new T.Group(), shell = new T.Group();
  g.userData.partId = 'cab_controls';
  const roof = [];
  for (let i = 0; i <= 24; i++) {
    const z = (i / 12 - 1) * 1.66;
    roof.push([z, B.cabTopY - .235 * (z / 1.66) ** 2]);
  }
  // Split at the roof ridge so the near eave opens with the side in section.
  for (const [s, arc] of [[-1, roof.slice(0, 13)], [1, roof.slice(12)]]) {
    const cap = new T.Group();
    if (detached) cap.userData.assembly = 'roof';
    const contour = [...arc, ...arc.slice().reverse().map(([z, y]) => [z, y - .083])];
    const panel = plate(cap, m.boilerBlack, contour, 2.96, mid - .08, 0, 0, 0);
    panel.rotation.y = -Math.PI / 2;
    const gutter = plate(cap, m.castSteelDark, [[s*1.61,4.55],[s*1.64,4.49],
      [s*1.70,4.49],[s*1.72,4.55],[s*1.70,4.55],[s*1.685,4.508],
      [s*1.655,4.508],[s*1.63,4.55]], 2.96, mid-.08, 0, 0, 0);
    gutter.rotation.y = -Math.PI / 2;
    const drain = 'cab-eave-' + s;
    const spoutX = mid - 1.16, spoutZ = s * 1.594;
    const inlet = pipePort(cap,m.castSteelDark,drain+'-cup',[mid-1.41,4.466,s*1.67],[0,-1,0],.024,'socket');
    const shoe = pipePort(cap,m.castSteelDark,drain+'-shoe',[spoutX,2.24,spoutZ],[0,1,0],.024,'socket');
    const tip = new T.CylinderGeometry(.036,.030,.106,12,1,true);
    mesh(cap,m.castSteelDark,tip,spoutX,2.168,spoutZ).rotation.x=-s*.18;
    pipeRun(cap,m.castSteelDark,drain,inlet,shoe,[
      [mid-1.41,4.41,s*1.67],[spoutX,4.33,spoutZ]
    ],.024,.055);
    // Stand-offs on the rear jamb carry the downpipe clear of the cab lettering.
    for(const y of [2.28,3.32,4.30]){
      bar(cap,m.castSteelDark,[spoutX,y,s*1.492],[spoutX,y,spoutZ],.028,10);
      bar(cap,m.castSteel,[spoutX,y-.015,spoutZ],[spoutX,y+.015,spoutZ],.031,12);
    }
    g.add(weld(cap));
    if (s > 0) removable.push(cap);
    xray.push(...cap.children.filter(o => o.material === m.boilerBlack));
  }
  box(shell, m.boilerBlack, mid + .16, B.cabTopY + .035, 0, .85, .085, .88);
  box(shell, m.castSteel, mid + .16, B.cabTopY + .097, .015, .92, .043, .94).rotation.x = .045;
  cabDeck(shell, m, mid);
  for(const z of [-.72,.42])box(shell,m.castSteelDark,mid,1.64,z,2.83,.56,.27);
  // The boiler backhead occupies the centre. Leave a real opening above
  // each outboard sill, with daylight between the glass and the driver's seat.
  firingSheet(shell,m.boilerBlack,[[-1.38,2.02],[-1.38,3.62],[1.38,3.62],[1.38,2.02]],.112,B.cabFrontX);
  box(shell, m.boilerBlack, B.cabFrontX, 3.98, 0, .112, .72, 1.87);
  // The radial wrapper terminates behind the front windows. Its back plate
  // stays steel when the cut removes the longitudinal half of the jacket.
  const radius = B.fireboxWidth / 2;
  const rearSection = [[-radius, B.centerY - 1.48], [-radius, B.centerY]];
  for (let i = 1; i <= 32; i++) {
    const angle = Math.PI * i / 32;
    rearSection.push([-radius * Math.cos(angle), B.centerY + radius * Math.sin(angle)]);
  }
  rearSection.push([radius, B.centerY - 1.48]);
  firingSheet(shell, m.smokeboxGraphite, rearSection, .038, B.cabFrontX + .026);
  // The arched front lintel and rear header follow the underside of the roof.
  for (const x of [B.cabFrontX, B.cabRearX]) {
    const header = plate(shell, m.boilerBlack, [...roof.slice(1, -1).map(([z, y]) => [z, y - .055]), [1.52, 4.32], [-1.52, 4.32]], .10, x);
    header.rotation.y = Math.PI / 2;
  }
  for (const s of sides) {
    const side = new T.Group(), z = s * 1.514;
    if (detached) side.userData.assembly = s < 0 ? 'left' : 'right';
    box(shell, m.boilerBlack, B.cabFrontX, 3.2, s * 1.445, .13, 2.31, .14);
    const front = new T.Group();
    front.position.set(B.cabFrontX, 3.975, s * 1.17);
    if (detached) {
      front.userData.assembly = 'windows';
      g.add(weld(front));
    } else shell.add(front);
    for (const y of [-.35, .35]) box(front, m.castSteel, .013, y, 0, .142, .060, .53);
    for (const zz of [-.233, .233]) box(front, m.castSteel, .012, 0, zz, .14, .68, .055);
    box(front, m.cabWindowGlass, -.019, 0, 0, .012, .65, .423);
    for (const y of [-.31, .31]) box(front, m.rodFluteDark, .004, y, 0, .043, .020, .425);
    plate(side, m.boilerBlack, [[-1.21, 2.03], [1.22, 2.03], [1.22, 3.39], [-1.21, 3.39]], .085, mid, 0, z);
    box(side, m.boilerBlack, mid, 4.413, z, 2.45, .30, .087);
    for (const [x, w] of [[-1.10, .22], [1.06, .31], [-.02, .089]]) box(side, m.boilerBlack, mid + x, 3.82, z, w, .92, .09);
    for (const [dx, w] of [[-.54, .90], [.45, .83]]) {
      const x = mid + dx;
      const sill = 3.38, top = 4.285;
      for (const yy of [sill, top]) box(side, m.castSteel, x, yy, z + s * .034, w + .062, .066, .122);
      for (const off of [-w / 2, w / 2]) {
        box(side, m.castSteel, x + off, 3.835, z + s * .034, .054, .90, .12);
        box(side, m.rodFluteDark, x + off * .925, 3.835, z + s * .008, .016, .84, .034);
      }
      if (dx > 0) {
        box(side, m.cabWindowGlass, x, 3.835, z, w - .027, .85, .017);
        box(side, m.castSteel, x, 3.835, z + s * .04, .028, .88, .039);
      } else {
        box(side, m.cabWindowGlass, x - .29, 3.835, z - s * .028, .29, .85, .017);
        box(side, m.castSteel, x - .145, 3.835, z, .035, .87, .045);
      }
    }
    box(side, m.castSteelDark, mid, 3.365, z + s * .054, 2.16, .093, .132);
    const shield = box(side, m.cabWindowGlass, mid + .88, 3.83, z + s * .143, .043, .75, .286);
    shield.rotation.y = -s * .24;
    for (const yy of [3.44, 4.21]) bar(side, m.castSteel, [mid + .92, yy, z], [mid + .85, yy, z + s * .285], .016);
    const number = mesh(side, m.cabDecal, new T.PlaneGeometry(1.77, .84), mid, 2.74, z + s * .060);
    if (s < 0) number.rotation.y = Math.PI;
    pipe(side, m.castSteel, [[B.cabRearX, 2.21, z], [B.cabRearX - .10, 2.21, z + s * .09], [B.cabRearX - .10, 3.37, z + s * .09], [B.cabRearX, 3.37, z]], .023);
    // Lowered arm pad and the pull on the rear sliding sash.
    box(side,m.rodFluteDark,mid-.49,3.419,z+s*.068,.81,.046,.16);
    pipe(side,m.castSteel,[[mid-.145,3.72,z],[mid-.145,3.72,z+s*.077],
      [mid-.145,3.87,z+s*.077],[mid-.145,3.87,z]],.013,.028);
    for (const dz of [1.17, 1.48]) bar(shell, m.castSteel, [mid - .86, .69, s * dz], [mid - 1.18, 2.02, s * dz], .036);
    for (let i = 0; i < 5; i++) box(shell, m.castSteel, mid - .87 - i * .072, .72 + i * .31, s * 1.33, .35, .046, .37);
    // Rear jambs frame the open passage. Seats, fire door, gauges and valves
    // are visible through both the rear opening and the sliding windows.
    box(shell, m.boilerBlack, B.cabRearX, 3.26, s * 1.28, .09, 2.51, .44);
    box(shell, m.castSteelDark, mid - .36, 2.39, s * 1.08, .34, .65, .30);
    box(shell, m.castSteel, mid - .35, 2.75, s * 1.08, .58, .13, .55);
    box(shell, m.castSteelDark, mid - .64, 2.94, s * 1.08, .09, .43, .55);
    g.add(weld(side));
    if (s > 0) removable.push(side);
    xray.push(...side.children.filter(o => o.material === m.boilerBlack));
  }
  if (!detached) {
    buildBackhead(shell, m);
    g.add(weld(shell));
    xray.push(...shell.children.filter(o => o.material === m.boilerBlack));
  }
  return g;
}
