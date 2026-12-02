import * as THREE from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bar, box, pipe, weld } from './bb-geometry.js';
const { cylinder, zPlanes } = BIG_BOY_SPECS;
export function buildCylinderAssembly(cylX, sideSign, mats, isCutawayTarget, engineId) {
  const group = new THREE.Group();
  group.position.set(cylX, 0, 0);
  group.userData.partId = engineId === 'front' ? 'cylinders_front' : 'cylinders_rear';

  const zCyl = sideSign * zPlanes.cylinderCenter;
  const zVal = sideSign * zPlanes.steamChestCenter;
  const rOut = cylinder.boreRadius + 0.095;
  const rIn = cylinder.boreRadius;
  const len = cylinder.barrelLength;
  const innerLen = cylinder.innerLength;

  // Saddle connection from track centerline out to cylinder
  const saddle = new THREE.Mesh(
    new THREE.BoxGeometry(len * 0.92, 1.05, Math.abs(zCyl) * 0.95),
    mats.castSteel
  );
  saddle.position.set(0, cylinder.centerY + 0.28, sideSign * Math.abs(zCyl) * 0.45);
  saddle.castShadow = true;
  group.add(saddle);

  // ---- OUTER SOLID SHELL (hidden when cylinder cutaway is active on right side!) ----
  const outerShellGroup = new THREE.Group();

  const mainShellGeo = new THREE.CylinderGeometry(rOut, rOut, len, 28);
  mainShellGeo.rotateZ(Math.PI / 2);
  const mainShell = new THREE.Mesh(mainShellGeo, mats.boilerBlack);
  mainShell.position.set(0, cylinder.centerY, zCyl);
  mainShell.castShadow = true;
  mainShell.receiveShadow = true;
  outerShellGroup.add(mainShell);

  // Cylinder front & rear end covers with bolt ring
  for (const endSign of [1, -1]) {
    const capGeo = new THREE.CylinderGeometry(rOut * 0.96, rOut * 1.01, 0.075, 24);
    capGeo.rotateZ(Math.PI / 2);
    const cap = new THREE.Mesh(capGeo, mats.smokeboxGraphite);
    cap.position.set(endSign * (len * 0.5 + 0.02), cylinder.centerY, zCyl);
    outerShellGroup.add(cap);
  }

  // Upper piston-valve steam chest outer casing
  const vOut = cylinder.valveRadius + 0.068;
  const vShellGeo = new THREE.CylinderGeometry(vOut, vOut, cylinder.valveChestLength, 24);
  vShellGeo.rotateZ(Math.PI / 2);
  const vShell = new THREE.Mesh(vShellGeo, mats.boilerBlack);
  vShell.position.set(0, cylinder.steamChestY, zVal);
  vShell.castShadow = true;
  outerShellGroup.add(vShell);

  for (const endSign of [1, -1]) {
    const vCapGeo = new THREE.CylinderGeometry(vOut * 0.94, vOut * 0.98, 0.06, 20);
    vCapGeo.rotateZ(Math.PI / 2);
    const vCap = new THREE.Mesh(vCapGeo, mats.smokeboxGraphite);
    vCap.position.set(endSign * (cylinder.valveChestLength * 0.5 + 0.02), cylinder.steamChestY, zVal);
    outerShellGroup.add(vCap);
  }

  // Steam passage web connecting steam chest to main cylinder
  const neck = new THREE.Mesh(
    new THREE.BoxGeometry(len * 0.84, cylinder.steamChestY - cylinder.centerY, vOut * 1.55),
    mats.castSteel
  );
  neck.position.set(0, (cylinder.centerY + cylinder.steamChestY) * 0.5, (zCyl + zVal) * 0.5);
  outerShellGroup.add(neck);

  // Cylinder cocks (underneath)
  const cockGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.14, 10);
  for (const ex of [-0.32, 0.32]) {
    const cock = new THREE.Mesh(cockGeo, mats.brass);
    cock.position.set(ex, cylinder.centerY - rOut - 0.05, zCyl);
    group.add(cock);
  }

  // Split cast cylinder saddle with a common inlet and exhaust manifold.
  const casting = new THREE.Group();
  casting.add(saddle);
  for (const [cy, cz, r, endX, count] of [
    [cylinder.centerY, zCyl, rOut, len / 2 + .058, 14],
    [cylinder.steamChestY, zVal, vOut, cylinder.valveChestLength / 2 + .05, 10]
  ]) {
    for (const direction of [-1, 1]) {
      const x = endX * direction;
      for (let i = 0; i < count; i++) {
        const a = i * 2 * Math.PI / count;
        const yy = cy + Math.sin(a) * r * .84, zz = cz + Math.cos(a) * r * .84;
        bar(outerShellGroup, mats.rodFluteDark, [x - direction * .009, yy, zz], [x + direction * .019, yy, zz], r * .068, 6);
      }
    }
    bar(outerShellGroup, mats.castSteel, [-endX + .02, cy, cz], [-endX - .093, cy, cz], r * .44, 28);
    bar(outerShellGroup, mats.rodFluteDark, [-endX - .092, cy, cz], [-endX - .132, cy, cz], r * .32, 12);
  }
  const front = engineId === 'front';
  const inletDx = front ? -.48 : .43;
  pipe(casting, mats.castSteel, [[inletDx, front ? 1.56 : 1.85, 0], [inletDx, 1.77, sideSign * .49], [.15, 1.80, sideSign * .79], [.05, 1.66, zVal], [.05, cylinder.steamChestY, zVal]], .119);
  pipe(casting, mats.castSteelDark, [[front ? -.05 : .12, 1.98, 0], [0, 1.94, sideSign * .51], [.22, 1.66, sideSign * .74], [.23, 1.30, zCyl]], .147);
  // Raised bearing reaches the curved boiler belly even at full front swing.
  box(casting, mats.castSteel, 0, 1.73, sideSign * .31, .92, .44, .68);
  box(casting, mats.castSteelDark, 0, 1.965, sideSign * .25, .95, .20, .53);
  // Insulated elbow on the cylinder block, tucked below the running board.
  pipe(casting, mats.boilerBlack, [[.05, 1.52, zVal], [.05, 1.76, sideSign * 1.13], [.30, 1.91, sideSign * 1.04], [.30, 2.01, sideSign * .73], [.30, 2.01, sideSign * .23]], .147, .17);
  for (const ex of [-.14, .28]) {
    bar(casting, mats.castSteel, [ex - .03, 1.265, zCyl], [ex + .03, 1.265, zCyl], .16, 28);
  }
  group.add(weld(casting));
  weld(outerShellGroup);
  group.add(outerShellGroup);

  // ---- CUTAWAY INTERIOR (Only built in high detail on Right +Z side!) ----
  let cutawayRefs = null;
  if (isCutawayTarget) {
    const cutGroup = new THREE.Group();
    cutGroup.visible = false;

    // Half-cylinder outer casing (rear half, z < zCyl, open facing +Z camera!)
    // CylinderGeometry around Y, then rotateZ(PI/2): local +Y -> -X, local +X -> +Y, local +Z -> +Z
    // thetaStart = PI/2, thetaLength = PI covers -Z hemisphere!
    const halfMainGeo = new THREE.CylinderGeometry(rOut, rOut, len, 28, 1, false, Math.PI * 0.5, Math.PI);
    halfMainGeo.rotateZ(Math.PI / 2);
    const halfMain = new THREE.Mesh(halfMainGeo, mats.boilerBlack);
    halfMain.position.set(0, cylinder.centerY, zCyl);
    cutGroup.add(halfMain);

    // Honed cylinder liner (half-cylinder)
    const halfLinerGeo = new THREE.CylinderGeometry(rIn, rIn, innerLen, 28, 1, true, Math.PI * 0.5, Math.PI);
    halfLinerGeo.rotateZ(Math.PI / 2);
    const halfLiner = new THREE.Mesh(halfLinerGeo, mats.cylinderLiner);
    halfLiner.position.set(0, cylinder.centerY, zCyl);
    cutGroup.add(halfLiner);

    // Distinct red machined cut-section walls (top & bottom longitudinal cut bars + end walls)
    const wallT = rOut - rIn;
    const topWall = new THREE.Mesh(new THREE.BoxGeometry(len, wallT, 0.014), mats.cutSectionRed);
    topWall.position.set(0, cylinder.centerY + rIn + wallT * 0.5, zCyl + 0.002);
    const botWall = new THREE.Mesh(new THREE.BoxGeometry(len, wallT, 0.014), mats.cutSectionRed);
    botWall.position.set(0, cylinder.centerY - rIn - wallT * 0.5, zCyl + 0.002);
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry((len - innerLen) * 0.5, rOut * 2, 0.014), mats.cutSectionRed);
    frontWall.position.set((len + innerLen) * 0.25, cylinder.centerY, zCyl + 0.002);
    const rearWall = new THREE.Mesh(new THREE.BoxGeometry((len - innerLen) * 0.5, rOut * 2, 0.014), mats.cutSectionRed);
    rearWall.position.set(-(len + innerLen) * 0.25, cylinder.centerY, zCyl + 0.002);
    cutGroup.add(topWall, botWall, frontWall, rearWall);

    // Upper steam chest cutaway (half-cylinder)
    const halfValveOuterGeo = new THREE.CylinderGeometry(vOut, vOut, cylinder.valveChestLength, 24, 1, false, Math.PI * 0.5, Math.PI);
    halfValveOuterGeo.rotateZ(Math.PI / 2);
    const halfValveOuter = new THREE.Mesh(halfValveOuterGeo, mats.boilerBlack);
    halfValveOuter.position.set(0, cylinder.steamChestY, zVal);
    cutGroup.add(halfValveOuter);

    const halfValveLinerGeo = new THREE.CylinderGeometry(cylinder.valveRadius, cylinder.valveRadius, cylinder.valveChestLength - 0.14, 24, 1, true, Math.PI * 0.5, Math.PI);
    halfValveLinerGeo.rotateZ(Math.PI / 2);
    const halfValveLiner = new THREE.Mesh(halfValveLinerGeo, mats.cylinderLiner);
    halfValveLiner.position.set(0, cylinder.steamChestY, zVal);
    cutGroup.add(halfValveLiner);

    const vWallT = vOut - cylinder.valveRadius;
    const vTopWall = new THREE.Mesh(new THREE.BoxGeometry(cylinder.valveChestLength, vWallT, 0.012), mats.cutSectionRed);
    vTopWall.position.set(0, cylinder.steamChestY + cylinder.valveRadius + vWallT * 0.5, zVal + 0.002);
    const vBotWall = new THREE.Mesh(new THREE.BoxGeometry(cylinder.valveChestLength, vWallT, 0.012), mats.cutSectionRed);
    vBotWall.position.set(0, cylinder.steamChestY - cylinder.valveRadius - vWallT * 0.5, zVal + 0.002);
    cutGroup.add(vTopWall, vBotWall);

    // Live-steam center chamber glow inside steam chest (between the two spools!)
    const centerLiveMat = mats.liveSteamGlow.clone();
    const centerLiveMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(cylinder.valveRadius * 0.88, cylinder.valveRadius * 0.88, 0.34, 16, 1, false, Math.PI * 0.5, Math.PI),
      centerLiveMat
    );
    centerLiveMesh.rotation.z = Math.PI / 2;
    centerLiveMesh.position.set(0, cylinder.steamChestY, zVal - 0.01);
    cutGroup.add(centerLiveMesh);

    // Front (+X) & Rear (-X) steam transfer ports connecting steam chest to cylinder ends!
    const frontPortMat = mats.liveSteamGlow.clone();
    const rearPortMat = mats.exhaustSteamGlow.clone();
    const portH = cylinder.steamChestY - cylinder.centerY - rIn - cylinder.valveRadius + 0.12;
    const portY = (cylinder.centerY + rIn + cylinder.steamChestY - cylinder.valveRadius) * 0.5;

    const frontPortMesh = new THREE.Mesh(new THREE.BoxGeometry(0.085, portH, 0.10), frontPortMat);
    frontPortMesh.position.set(cylinder.portHalfSpacing, portY, (zCyl + zVal) * 0.5);
    const rearPortMesh = new THREE.Mesh(new THREE.BoxGeometry(0.085, portH, 0.10), rearPortMat);
    rearPortMesh.position.set(-cylinder.portHalfSpacing, portY, (zCyl + zVal) * 0.5);
    cutGroup.add(frontPortMesh, rearPortMesh);

    // ---- ANIMATED 603 mm PISTON + 3 BRASS PISTON RINGS ----
    const pistonGroup = new THREE.Group();
    const pBodyGeo = new THREE.CylinderGeometry(rIn * 0.96, rIn * 0.96, cylinder.pistonThickness, 24);
    pBodyGeo.rotateZ(Math.PI / 2);
    const pBody = new THREE.Mesh(pBodyGeo, mats.pistonSteel);
    pistonGroup.add(pBody);
    for (const rx of [-0.042, 0, 0.042]) {
      const ringGeo = new THREE.TorusGeometry(rIn * 0.965, 0.0085, 8, 28);
      ringGeo.rotateY(Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, mats.pistonRingBrass);
      ring.position.x = rx;
      pistonGroup.add(ring);
    }
    pistonGroup.position.set(0, cylinder.centerY, zCyl);
    cutGroup.add(pistonGroup);

    // Dynamic front & rear working-steam volumes inside cylinder (colored live by pressure!)
    const frontChamberMat = mats.liveSteamGlow.clone();
    const rearChamberMat = mats.exhaustSteamGlow.clone();
    const chamberGeo = new THREE.CylinderGeometry(rIn * 0.92, rIn * 0.92, 1.0, 20);
    chamberGeo.rotateZ(Math.PI / 2);
    const frontChamber = new THREE.Mesh(chamberGeo, frontChamberMat);
    frontChamber.position.set(0.2, cylinder.centerY, zCyl - 0.02);
    const rearChamber = new THREE.Mesh(chamberGeo, rearChamberMat);
    rearChamber.position.set(-0.2, cylinder.centerY, zCyl - 0.02);
    cutGroup.add(frontChamber, rearChamber);

    // ---- ANIMATED INSIDE-ADMISSION PISTON VALVE (DUAL SPOOLS) ----
    const valveGroup = new THREE.Group();
    const vStemGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.72, 12);
    vStemGeo.rotateZ(Math.PI / 2);
    valveGroup.add(new THREE.Mesh(vStemGeo, mats.polishedSteel));

    const spoolGeo = new THREE.CylinderGeometry(cylinder.valveRadius * 0.94, cylinder.valveRadius * 0.94, cylinder.valveSpoolWidth, 20);
    spoolGeo.rotateZ(Math.PI / 2);
    for (const sx of [-cylinder.valveSpoolCenterHalf, cylinder.valveSpoolCenterHalf]) {
      const sp = new THREE.Mesh(spoolGeo, mats.pistonSteel);
      sp.position.x = sx;
      valveGroup.add(sp);
      for (const ro of [-0.055, 0.055]) {
        const vr = new THREE.Mesh(new THREE.TorusGeometry(cylinder.valveRadius * 0.945, 0.006, 8, 22), mats.pistonRingBrass);
        vr.rotation.y = Math.PI / 2;
        vr.position.x = sx + ro;
        valveGroup.add(vr);
      }
    }
    valveGroup.position.set(0, cylinder.steamChestY, zVal);
    cutGroup.add(valveGroup);

    group.add(cutGroup);
    cutawayRefs = {
      outerShellGroup,
      cutGroup,
      pistonGroup,
      valveGroup,
      frontChamber,
      rearChamber,
      frontChamberMat,
      rearChamberMat,
      frontPortMat,
      rearPortMat,
      centerLiveMat,
      innerHalfLen: innerLen * 0.5,
      pistonHalfThick: cylinder.pistonThickness * 0.5
    };
  }

  return { group, outerShellGroup, cutawayRefs, saddle: casting };
}
