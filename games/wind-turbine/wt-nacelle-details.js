// Prozedurale GFK-Gondeltextur (Color, Bump, Roughness) und 3D-Außendetails:
// Ringspalt Spinner↔Gondel, Seiten-/Heck-Lüftungsgitter, Dachgeländer,
// Wartungs-/Kranluke, Kühler-Aufsatz und Sensor-/Warnfeuer-Montagebasen.
import * as T from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';
import { nacelleProfile } from './wt-nacelle.js?v=0.3.0';

function makeCanvas(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return { canvas, ctx: canvas.getContext('2d'), size };
}

/**
 * Erzeugt aufeinander abgestimmte Color-, Bump- und Roughness-Texturen für die
 * RAL-7035-GFK-Gondelhülle mit Panel-Lines, Wartungsklappen, dezenter Kanten-AO
 * und einem schmalen anthrazitgrauen Kontur-/Lufteinlass-Akzent an der Flanke.
 * Nutzt ausschließlich fillRect & createLinearGradient (kompatibel mit Tests).
 */
export function createNacelleTextures() {
  const W = 512;
  const vy = v => Math.round((1 - v) * W);

  const col = makeCanvas(W);
  const bmp = makeCanvas(W);
  const rgh = makeCanvas(W);

  // 1) Grundfarbe: RAL 7035 Lichtgrau mit sanftem Vertikal-Verlauf (Dach heller, Bauch kühler/dunkler)
  const baseGrad = col.ctx.createLinearGradient(0, 0, 0, W);
  baseGrad.addColorStop(0.0, '#bcc5cf');   // Bauch (v=1 -> y=0)
  baseGrad.addColorStop(0.28, '#cbd3dc');  // untere Flanke
  baseGrad.addColorStop(0.58, '#d6dce2');  // mittlere Flanke (RAL 7035)
  baseGrad.addColorStop(0.84, '#dde2e7');  // Schulter
  baseGrad.addColorStop(1.0, '#d7dde3');   // Dachscheitel
  col.ctx.fillStyle = baseGrad;
  col.ctx.fillRect(0, 0, W, W);

  // Neutrales Bump-Mittelgrau & GFK-Roughness (~0.36 -> 92/255 = #5c5c5c)
  bmp.ctx.fillStyle = '#808080';
  bmp.ctx.fillRect(0, 0, W, W);
  rgh.ctx.fillStyle = '#5c5c5c';
  rgh.ctx.fillRect(0, 0, W, W);

  // Leicht rauere Unterseite / Bauchbereich
  const bellyRgh = rgh.ctx.createLinearGradient(0, 0, 0, Math.round(W * 0.32));
  bellyRgh.addColorStop(0, '#787878');
  bellyRgh.addColorStop(1, '#5c5c5c');
  rgh.ctx.fillStyle = bellyRgh;
  rgh.ctx.fillRect(0, 0, W, Math.round(W * 0.32));

  // Hilfsfunktionen für Fugen & Kanten-AO
  const drawVSeam = (u, vStart = 0.02, vEnd = 0.98, strength = 0.42) => {
    const x = Math.round(u * W);
    const y0 = vy(vEnd), y1 = vy(vStart);
    const h = Math.max(1, y1 - y0);
    // Dezente AO-Abdunklung beidseits der Fuge
    const aoL = col.ctx.createLinearGradient(x - 8, 0, x, 0);
    aoL.addColorStop(0, 'rgba(30, 41, 59, 0)');
    aoL.addColorStop(1, `rgba(30, 41, 59, ${strength * 0.22})`);
    col.ctx.fillStyle = aoL;
    col.ctx.fillRect(x - 8, y0, 8, h);
    const aoR = col.ctx.createLinearGradient(x, 0, x + 8, 0);
    aoR.addColorStop(0, `rgba(30, 41, 59, ${strength * 0.22})`);
    aoR.addColorStop(1, 'rgba(30, 41, 59, 0)');
    col.ctx.fillStyle = aoR;
    col.ctx.fillRect(x, y0, 8, h);

    // Scharfe Trennfuge + dezente Lichtkante
    col.ctx.fillStyle = `rgba(34, 42, 52, ${strength})`;
    col.ctx.fillRect(x - 1, y0, 2, h);
    col.ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    col.ctx.fillRect(x + 1, y0, 1, h);

    bmp.ctx.fillStyle = '#282828';
    bmp.ctx.fillRect(x - 1, y0, 2, h);
    rgh.ctx.fillStyle = '#9a9a9a';
    rgh.ctx.fillRect(x - 1, y0, 3, h);
  };

  const drawHSeam = (v, uStart = 0.04, uEnd = 0.96, strength = 0.38) => {
    const y = vy(v);
    const x0 = Math.round(uStart * W), w = Math.round((uEnd - uStart) * W);
    col.ctx.fillStyle = `rgba(34, 42, 52, ${strength})`;
    col.ctx.fillRect(x0, y - 1, w, 2);
    col.ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    col.ctx.fillRect(x0, y + 1, w, 1);

    bmp.ctx.fillStyle = '#2c2c2c';
    bmp.ctx.fillRect(x0, y - 1, w, 2);
    rgh.ctx.fillStyle = '#969696';
    rgh.ctx.fillRect(x0, y - 1, w, 3);
  };

  // 2) Quersegmente (GFK-Schalenfugen entlang der Gondel-Länge)
  for (const u of [0.16, 0.38, 0.62, 0.84]) {
    drawVSeam(u, 0.03, 0.95, 0.42);
  }
  // Längs-Schalenfugen (Dachschulter & untere Flankenkante)
  drawHSeam(0.24, 0.08, 0.95, 0.36);
  drawHSeam(0.68, 0.12, 0.94, 0.34);

  // 3) Vorderer & hinterer Rand-Schatten (Spinner-Übergang u~1, Heck u~0)
  const frontAO = col.ctx.createLinearGradient(W - 22, 0, W, 0);
  frontAO.addColorStop(0, 'rgba(20, 28, 38, 0)');
  frontAO.addColorStop(1, 'rgba(20, 28, 38, 0.32)');
  col.ctx.fillStyle = frontAO;
  col.ctx.fillRect(W - 22, 0, 22, W);

  const rearAO = col.ctx.createLinearGradient(0, 0, 26, 0);
  rearAO.addColorStop(0, 'rgba(20, 28, 38, 0.28)');
  rearAO.addColorStop(1, 'rgba(20, 28, 38, 0)');
  col.ctx.fillStyle = rearAO;
  col.ctx.fillRect(0, 0, 26, W);

  // 4) Schmale anthrazitgraue Seitenblende / Kontur-Akzent entlang der oberen Flanke
  const bandX0 = Math.round(0.14 * W), bandW = Math.round(0.68 * W);
  const bandY = vy(0.41), bandH = Math.round(0.055 * W);
  col.ctx.fillStyle = '#3b444f';
  col.ctx.fillRect(bandX0, bandY, bandW, bandH);
  // Dezente Vertiefung & schmaler oberer Lichtreflex
  col.ctx.fillStyle = '#232a33';
  col.ctx.fillRect(bandX0, bandY, bandW, 3);
  col.ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
  col.ctx.fillRect(bandX0, bandY + bandH, bandW, 2);
  // Feine Lamellen-Andeutung im hinteren Teil der Blende
  for (let i = 0; i < 16; i++) {
    col.ctx.fillStyle = '#1c222a';
    col.ctx.fillRect(bandX0 + 10 + i * 7, bandY + 5, 3, bandH - 10);
  }
  bmp.ctx.fillStyle = '#484848';
  bmp.ctx.fillRect(bandX0, bandY, bandW, bandH);
  rgh.ctx.fillStyle = '#aaabab';
  rgh.ctx.fillRect(bandX0, bandY, bandW, bandH);

  // 5) Angedeutete Wartungsklappen mit feinem Rahmen & Verschlüssen
  const drawHatch = (u0, u1, v0, v1) => {
    const x = Math.round(u0 * W), w = Math.round((u1 - u0) * W);
    const y = vy(v1), h = Math.round((v1 - v0) * W);
    col.ctx.fillStyle = 'rgba(30, 38, 48, 0.05)';
    col.ctx.fillRect(x, y, w, h);
    col.ctx.fillStyle = 'rgba(34, 42, 52, 0.45)';
    col.ctx.fillRect(x, y, w, 2);
    col.ctx.fillRect(x, y + h - 2, w, 2);
    col.ctx.fillRect(x, y, 2, h);
    col.ctx.fillRect(x + w - 2, y, 2, h);
    // Zwei kleine Verschluss-Punkte
    col.ctx.fillStyle = '#475569';
    col.ctx.fillRect(x + w - 8, y + Math.round(h * 0.3), 4, 4);
    col.ctx.fillRect(x + w - 8, y + Math.round(h * 0.65), 4, 4);

    bmp.ctx.fillStyle = '#363636';
    bmp.ctx.fillRect(x, y, w, 2);
    bmp.ctx.fillRect(x, y + h - 2, w, 2);
    bmp.ctx.fillRect(x, y, 2, h);
    bmp.ctx.fillRect(x + w - 2, y, 2, h);
  };
  drawHatch(0.42, 0.57, 0.48, 0.64);
  drawHatch(0.66, 0.80, 0.48, 0.64);

  const map = canvasToSafeDataTexture(T, col.canvas, {
    colorSpace: T.SRGBColorSpace,
    anisotropy: 4
  });

  const bumpMap = canvasToSafeDataTexture(T, bmp.canvas, {
    isDataMap: true,
    anisotropy: 4
  });

  const roughnessMap = canvasToSafeDataTexture(T, rgh.canvas, {
    isDataMap: true,
    anisotropy: 4
  });

  return { map, bumpMap, roughnessMap };
}

/**
 * Ergänzt mechanische Trennfugen (Spinner↔Gondel Ringspalt) und 3D-Außendetails
 * an der Gondel (Lüftungsgitter, Kühler-Aufsatz, Dachgeländer, Wartungsluke,
 * Montagebasen) sauber integriert in Normal, Cutaway, X-Ray und Explosion.
 */
export function addNacelleDetails(nacelleGroup, cooler, mats, registerXray, cutawayCovers) {
  const darkTrimMat = new T.MeshStandardMaterial({
    color: 0x262d36,
    roughness: 0.62,
    metalness: 0.38
  });
  const louverSlatMat = new T.MeshStandardMaterial({
    color: 0x3b444f,
    roughness: 0.54,
    metalness: 0.52
  });
  const railMat = new T.MeshStandardMaterial({
    color: 0x4b5563,
    roughness: 0.45,
    metalness: 0.68
  });
  const hatchLidMat = new T.MeshStandardMaterial({
    color: 0xcad2da,
    roughness: 0.40,
    metalness: 0.08
  });

  function addDetail(parent, mesh, isRightHalf) {
    parent.add(mesh);
    registerXray(mesh);
    if (isRightHalf) cutawayCovers.push(mesh);
    return mesh;
  }

  // -------------------------------------------------------------------------
  // 1. RINGSPALT SPINNER ↔ GONDEL (dunkle, leicht vertiefte Schattenfuge)
  // -------------------------------------------------------------------------
  for (const side of [-1, 1]) {
    const startAngle = side > 0 ? 0 : Math.PI;
    // Äußerer dunkler Spaltkragen an der Gondel-Stirnseite (local z = 3.49 -> world z = 3.19)
    const collarGeo = new T.CylinderGeometry(1.168, 1.168, 0.085, 28, 1, true, startAngle, Math.PI);
    collarGeo.rotateX(Math.PI / 2);
    const collar = new T.Mesh(collarGeo, darkTrimMat.clone());
    collar.material.side = T.DoubleSide;
    collar.name = side > 0 ? 'Spinnerringspalt rechts' : 'Spinnerringspalt links';
    collar.position.set(0, 0, 3.49);
    addDetail(nacelleGroup, collar, side > 0);

    // Vertiefte dunkle Stirnblende im Ringspalt
    const lipGeo = new T.RingGeometry(1.04, 1.168, 28, 1, side > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI);
    const lip = new T.Mesh(lipGeo, darkTrimMat.clone());
    lip.material.side = T.DoubleSide;
    lip.name = side > 0 ? 'Spinnerringspalt-Blende rechts' : 'Spinnerringspalt-Blende links';
    lip.position.set(0, 0, 3.515);
    addDetail(nacelleGroup, lip, side > 0);
  }

  // -------------------------------------------------------------------------
  // 2. SEITLICHE & HECK-LÜFTUNGSGITTER / KÜHLLAMELLEN
  // -------------------------------------------------------------------------
  for (const side of [-1, 1]) {
    for (const zBay of [-2.35, -1.25]) {
      const p = nacelleProfile(zBay, side, Math.PI * 0.44);
      const frame = new T.Mesh(new T.BoxGeometry(0.055, 0.42, 0.72), darkTrimMat.clone());
      frame.name = side > 0 ? 'Seitenlüfter rechts' : 'Seitenlüfter links';
      frame.position.set(p.x - side * 0.01, p.y, p.z);
      addDetail(nacelleGroup, frame, side > 0);

      for (let s = 0; s < 5; s++) {
        const slat = new T.Mesh(new T.BoxGeometry(0.045, 0.032, 0.64), louverSlatMat.clone());
        slat.position.set(p.x + side * 0.022, p.y - 0.14 + s * 0.07, p.z);
        slat.rotation.z = side * 0.32;
        addDetail(nacelleGroup, slat, side > 0);
      }
    }
  }

  // Heck-Abluftgitter am Gondelende
  const rearGrille = new T.Mesh(new T.BoxGeometry(0.92, 0.46, 0.07), darkTrimMat.clone());
  rearGrille.name = 'Hecklüfter';
  rearGrille.position.set(0, 0.12, -3.35);
  addDetail(nacelleGroup, rearGrille, false);
  for (let s = 0; s < 5; s++) {
    const slat = new T.Mesh(new T.BoxGeometry(0.82, 0.032, 0.055), louverSlatMat.clone());
    slat.position.set(0, -0.04 + s * 0.08, -3.38);
    slat.rotation.x = -0.3;
    addDetail(nacelleGroup, slat, false);
  }

  // -------------------------------------------------------------------------
  // 3. AUFGEWERTETER KÜHLER-/WÄRMETAUSCHER-AUFSATZ (auf Dachkühler)
  //    (cooler.children[0] bleibt das 11er-InstancedMesh 'fins' für Tests!)
  // -------------------------------------------------------------------------
  if (cooler) {
    for (const sx of [-0.50, 0.50]) {
      const sideCowl = new T.Mesh(new T.BoxGeometry(0.06, 0.26, 0.92), louverSlatMat.clone());
      sideCowl.name = 'Kühler-Seitenblende';
      sideCowl.position.set(sx, 0.07, 0);
      addDetail(cooler, sideCowl, false);
    }
    const frontCowl = new T.Mesh(new T.BoxGeometry(1.06, 0.24, 0.06), louverSlatMat.clone());
    frontCowl.position.set(0, 0.06, 0.44);
    addDetail(cooler, frontCowl, false);

    // Zwei kompakte Abluft-Lüfterkragen auf dem Wärmetauscher-Aufsatz
    for (const fx of [-0.24, 0.24]) {
      const shroud = new T.Mesh(new T.CylinderGeometry(0.18, 0.20, 0.09, 18, 1, true), darkTrimMat.clone());
      shroud.material.side = T.DoubleSide;
      shroud.name = 'Wärmetauscher-Lüfter';
      shroud.position.set(fx, 0.22, -0.02);
      addDetail(cooler, shroud, false);
    }
  }

  // -------------------------------------------------------------------------
  // 4. UMLAUFENDES DACHGELÄNDER (Safety Railing, konturfolgend)
  // -------------------------------------------------------------------------
  const railZ = [-2.75, -1.75, -0.75, 0.30, 1.35, 2.25];
  const railTheta = 0.34;
  const railH = 0.30;
  for (const side of [-1, 1]) {
    const topPts = [];
    const midPts = [];
    for (const z of railZ) {
      const base = nacelleProfile(z, side, railTheta);
      const post = new T.Mesh(new T.CylinderGeometry(0.015, 0.015, railH, 8), railMat.clone());
      post.name = side > 0 ? 'Dachgeländer-Pfosten rechts' : 'Dachgeländer-Pfosten links';
      post.position.set(base.x, base.y + railH * 0.5 - 0.02, base.z);
      addDetail(nacelleGroup, post, side > 0);
      topPts.push(new T.Vector3(base.x, base.y + railH - 0.02, base.z));
      midPts.push(new T.Vector3(base.x, base.y + railH * 0.52 - 0.02, base.z));
    }
    for (const [idx, pts] of [topPts, midPts].entries()) {
      const path = new T.CurvePath();
      for (let i = 1; i < pts.length; i++) path.add(new T.LineCurve3(pts[i - 1], pts[i]));
      const rail = new T.Mesh(new T.TubeGeometry(path, 24, idx === 0 ? 0.017 : 0.012, 6, false), railMat.clone());
      rail.name = side > 0 ? 'Dachgeländer rechts' : 'Dachgeländer links';
      addDetail(nacelleGroup, rail, side > 0);
    }
  }
  // Querstange vorn am Dachgeländer (nur linksseitig übergehend, rechtsseitig im Cutaway ausblendbar)
  const frontL = nacelleProfile(railZ[railZ.length - 1], -1, railTheta);
  const frontMid = nacelleProfile(railZ[railZ.length - 1], 0, 0);
  const frontR = nacelleProfile(railZ[railZ.length - 1], 1, railTheta);
  for (const [pA, pB, isRight] of [[frontL, frontMid, false], [frontMid, frontR, true]]) {
    const p1 = new T.Vector3(pA.x, pA.y + railH - 0.02, pA.z);
    const p2 = new T.Vector3(pB.x, pB.y + railH - 0.02, pB.z);
    const seg = new T.Mesh(new T.TubeGeometry(new T.LineCurve3(p1, p2), 6, 0.015, 6, false), railMat.clone());
    seg.name = isRight ? 'Dachgeländer vorn rechts' : 'Dachgeländer vorn links';
    addDetail(nacelleGroup, seg, isRight);
  }

  // -------------------------------------------------------------------------
  // 5. WARTUNGS- / KRANLUKE AUF DEM GONDELDACH
  // -------------------------------------------------------------------------
  const hatchRoof = nacelleProfile(0.45, -1, 0.08);
  const hatchRim = new T.Mesh(new T.BoxGeometry(0.68, 0.065, 0.82), darkTrimMat.clone());
  hatchRim.name = 'Wartungsluke';
  hatchRim.position.set(-0.08, hatchRoof.y + 0.01, hatchRoof.z);
  addDetail(nacelleGroup, hatchRim, false);

  const hatchLid = new T.Mesh(new T.BoxGeometry(0.62, 0.042, 0.76), hatchLidMat.clone());
  hatchLid.position.set(-0.08, hatchRoof.y + 0.055, hatchRoof.z);
  addDetail(nacelleGroup, hatchLid, false);

  const hatchHandle = new T.Mesh(new T.BoxGeometry(0.18, 0.028, 0.035), railMat.clone());
  hatchHandle.position.set(-0.08, hatchRoof.y + 0.088, hatchRoof.z + 0.28);
  addDetail(nacelleGroup, hatchHandle, false);

  // -------------------------------------------------------------------------
  // 6. MONTAGEBASEN FÜR HINDERNISBEFEUERUNG & MESSMAST
  // -------------------------------------------------------------------------
  const beaconBase = new T.Mesh(new T.CylinderGeometry(0.10, 0.13, 0.08, 14), darkTrimMat.clone());
  beaconBase.name = 'Warnfeuer-Sockel';
  beaconBase.position.set(-0.54, 1.05, -2.7);
  addDetail(nacelleGroup, beaconBase, false);

  const beaconGuard = new T.Mesh(new T.TorusGeometry(0.145, 0.014, 8, 18), railMat.clone());
  beaconGuard.rotation.x = Math.PI / 2;
  beaconGuard.position.set(-0.54, 1.44, -2.7);
  addDetail(nacelleGroup, beaconGuard, false);

  // Montageplatte unter dem Anemometer-Mastfuß (anemoGroup bei world 0.10, 1.32, -3.17 -> local 0.10, 1.07, -2.87)
  const sensorPlate = new T.Mesh(new T.BoxGeometry(0.32, 0.05, 0.32), darkTrimMat.clone());
  sensorPlate.name = 'Sensormast-Montagebasis';
  sensorPlate.position.set(0.10, 1.045, -2.87);
  addDetail(nacelleGroup, sensorPlate, false);
}
