// Grumman F-14D Super Tomcat – Variable Supersonic Air Intakes (AIC)
// Rectangular raked supersonic inlets, 3 hinged compression ramps, coupled hydraulic struts,
// upper bleed doors, rectangular-to-round subsonic diffusers, and Mach > 1.0 oblique shockwaves.

import * as THREE from 'three';
import { F14_SPECS, DEG2RAD } from './f14-specs.js';

const Y_AXIS = new THREE.Vector3(0, 1, 0);

/**
 * Builds a smooth rectangular-to-round lofted diffuser duct from x = diffuserStartX to diffuserEndX (fan face).
 * When openOuterWall is true, omits the outward-facing side wall for clean cutaway visibility.
 */
function createDiffuserGeometry(side, openOuterWall) {
  const inc = F14_SPECS.intake;
  const eng = F14_SPECS.engine;
  const segsX = 14;
  const ringPts = 28;
  const halfW = inc.ductWidth * 0.5;
  const halfH = inc.ductHeight * 0.5;
  const rFan = eng.fanTipRadius + 0.025;

  const positions = [];
  const uvs = [];
  const indices = [];

  // Angle theta around X axis: theta = 0 is +Z (outboard on starboard), PI/2 is +Y, PI is -Z, 3PI/2 is -Y
  const thetaStart = openOuterWall
    ? (side > 0 ? Math.PI * 0.42 : -Math.PI * 0.58)
    : 0;
  const thetaSpan = openOuterWall ? Math.PI * 1.16 : Math.PI * 2;
  const stride = ringPts + 1;

  for (let ix = 0; ix <= segsX; ix++) {
    const f = ix / segsX; // 0 = rectangular ramp exit, 1 = circular fan face
    const x = inc.diffuserStartX + (inc.diffuserEndX - inc.diffuserStartX) * f;
    // Smooth cubic blend from rounded rectangle to circle
    const blend = f * f * (3 - 2 * f);

    for (let ip = 0; ip < stride; ip++) {
      const u = ip / ringPts;
      const th = thetaStart + u * thetaSpan;
      const cz = Math.cos(th);
      const sy = Math.sin(th);

      // Superellipse projection for rectangular end
      const scaleRect = 1 / Math.max(Math.abs(cz) / halfW, Math.abs(sy) / halfH, 1e-4);
      const rectZ = cz * scaleRect;
      const rectY = sy * scaleRect;

      const circZ = cz * rFan;
      const circY = sy * rFan;

      const z = rectZ + (circZ - rectZ) * blend;
      const y = rectY + (circY - rectY) * blend;

      positions.push(x, inc.centerY + y, z);
      uvs.push(f * 2.0, u * 2.0);
    }
  }

  for (let ix = 0; ix < segsX; ix++) {
    for (let ip = 0; ip < ringPts; ip++) {
      const a = ix * stride + ip;
      const b = a + 1;
      const c = (ix + 1) * stride + ip;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a raked rectangular intake duct wall (ceiling, floor, inner wall, or removable outer wall).
 */
function createRakedWallGeometry(xTopFront, xBotFront, xRear, yTop, yBot, zPos, thickness) {
  const shape = new THREE.Shape();
  shape.moveTo(xRear, yBot);
  shape.lineTo(xBotFront, yBot);
  shape.lineTo(xTopFront, yTop);
  shape.lineTo(xRear, yTop);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
  geo.translate(0, 0, zPos - thickness * 0.5);
  return geo;
}

// Exact upper intake roof cutout stations extracted from f14_tomcat.glb (starboard world coords; mirrored for port).
// The GLB roof spans z in [0.994, 1.566] with a ~10.1° outboard upward roll across the 4 upper ramp/bleed bays.
const GLB_ROOF_Z_IN = 0.994;
const GLB_ROOF_Z_OUT = 1.566;
const GLB_ROOF_KNOTS = [
  { x: 3.615, yIn: 0.494, yOut: 0.598 },
  { x: 3.293, yIn: 0.532, yOut: 0.635 },
  { x: 2.907, yIn: 0.564, yOut: 0.666 },
  { x: 2.827, yIn: 0.569, yOut: 0.672 },
  { x: 2.732, yIn: 0.576, yOut: 0.679 },
  { x: 2.115, yIn: 0.615, yOut: 0.717 },
  { x: 2.017, yIn: 0.621, yOut: 0.723 },
  { x: 1.862, yIn: 0.630, yOut: 0.732 },
  { x: 1.695, yIn: 0.636, yOut: 0.737 },
  { x: 1.626, yIn: 0.638, yOut: 0.740 },
  { x: 1.085, yIn: 0.659, yOut: 0.759 },
  { x: 0.917, yIn: 0.661, yOut: 0.761 }
];

function evalGlbIntakeRoofY(x, zMag) {
  const zFrac = (zMag - GLB_ROOF_Z_IN) / (GLB_ROOF_Z_OUT - GLB_ROOF_Z_IN);
  let yIn;
  let yOut;
  if (x >= GLB_ROOF_KNOTS[0].x) {
    yIn = GLB_ROOF_KNOTS[0].yIn;
    yOut = GLB_ROOF_KNOTS[0].yOut;
  } else if (x <= GLB_ROOF_KNOTS[GLB_ROOF_KNOTS.length - 1].x) {
    const last = GLB_ROOF_KNOTS[GLB_ROOF_KNOTS.length - 1];
    yIn = last.yIn;
    yOut = last.yOut;
  } else {
    for (let i = 0; i < GLB_ROOF_KNOTS.length - 1; i++) {
      const a = GLB_ROOF_KNOTS[i];
      const b = GLB_ROOF_KNOTS[i + 1];
      if (x <= a.x && x >= b.x) {
        const t = (a.x - x) / Math.max(1e-6, a.x - b.x);
        yIn = a.yIn + (b.yIn - a.yIn) * t;
        yOut = a.yOut + (b.yOut - a.yOut) * t;
        break;
      }
    }
  }
  return yIn + (yOut - yIn) * zFrac;
}

/**
 * Builds a single-sided upward-facing surface strip from front-to-rear stations
 * { x, yIn, zIn, yOut, zOut } in starboard world coords, mirrored into ductGroup local space.
 */
function createRoofStripGeometry(stations, side, nacelleZ) {
  const positions = [];
  const indices = [];
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];
    positions.push(
      s.x, s.yIn, side * (s.zIn - nacelleZ),
      s.x, s.yOut, side * (s.zOut - nacelleZ)
    );
  }
  for (let i = 0; i < stations.length - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    if (side > 0) {
      indices.push(a, c, b, b, c, d);
    } else {
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a flat fan-triangulated 3D polygon from ordered vertices [x, y, zMag]
 * (starboard world coords), mirrored into ductGroup local space.
 */
function createPolygonGeometry(pts, side, nacelleZ) {
  const positions = [];
  const indices = [];
  for (const [x, y, zMag] of pts) {
    positions.push(x, y, side * (zMag - nacelleZ));
  }
  for (let i = 1; i < pts.length - 1; i++) {
    indices.push(0, i, i + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a flush white/light-grey roof panel over x stations [x0, x1, ...] for z in [zIn, zOut].
 */
function buildRoofPanelMesh(xStations, zIn, zOut, side, nacelleZ, mat, yOffset = 0) {
  const stations = xStations.map((x) => ({
    x,
    yIn: evalGlbIntakeRoofY(x, zIn) + yOffset,
    zIn,
    yOut: evalGlbIntakeRoofY(x, zOut) + yOffset,
    zOut
  }));
  const mesh = new THREE.Mesh(createRoofStripGeometry(stations, side, nacelleZ), mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds a flush white/light-grey bypass louver bay with narrow dark transverse bleed slits.
 */
function buildBypassLouverBay(group, xFront, xRear, slotCount, side, nacelleZ, skinMat) {
  const borderZ = 0.036;
  const innerZIn = GLB_ROOF_Z_IN + borderZ;
  const innerZOut = GLB_ROOF_Z_OUT - borderZ;
  const spanX = xFront - xRear;

  // Solid side border rails flush with GLB roof edges
  group.add(buildRoofPanelMesh([xFront, xRear], GLB_ROOF_Z_IN, innerZIn, side, nacelleZ, skinMat));
  group.add(buildRoofPanelMesh([xFront, xRear], innerZOut, GLB_ROOF_Z_OUT, side, nacelleZ, skinMat));

  // Alternating flush white slats and crisp fine dark bleed-air louver slits (~0.016 m each)
  const slotWidth = Math.min(0.016, (spanX / (slotCount * 3.4)));
  const slatWidth = (spanX - slotCount * slotWidth) / (slotCount + 1);
  let cursorX = xFront;
  for (let i = 0; i <= slotCount; i++) {
    const nextX = i === slotCount ? xRear : cursorX - slatWidth;
    group.add(buildRoofPanelMesh([cursorX, nextX], innerZIn, innerZOut, side, nacelleZ, skinMat));
    cursorX = nextX - slotWidth;
  }
}

/**
 * Builds both supersonic Air Inlet Control (AIC) ducts with 3 articulated ramps,
 * coupled hydraulic struts, bleed doors, and oblique shockwave visualizers.
 */
export function buildIntakesAssembly(mats) {
  const root = new THREE.Group();
  root.name = 'intakesAssembly';

  const inc = F14_SPECS.intake;
  const halfW = inc.ductWidth * 0.5;
  const wt = inc.wallThickness;

  const shockMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uIntensity: { value: 0.0 },
      uTime: { value: 0.0 },
      uColor: { value: new THREE.Color(0x38bdf8) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uIntensity;
      uniform float uTime;
      uniform vec3 uColor;
      void main() {
        // Sharp glowing shock front along leading edge, soft Mach-cone falloff
        float edge = exp(-6.5 * abs(vUv.x - 0.08));
        float body = smoothstep(1.0, 0.0, vUv.x) * 0.42;
        float shimmer = 0.88 + 0.12 * sin(vUv.y * 24.0 - uTime * 14.0);
        float sideFade = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        float alpha = (edge * 0.85 + body) * sideFade * shimmer * uIntensity;
        vec3 col = mix(uColor, vec3(0.88, 0.98, 1.0), edge * 0.7);
        gl_FragColor = vec4(col * 1.45, alpha);
      }`
  });

  const normalShockMat = shockMat.clone();
  normalShockMat.uniforms = {
    uIntensity: { value: 0.0 },
    uTime: { value: 0.0 },
    uColor: { value: new THREE.Color(0x67e8f9) }
  };

  const ducts = {};
  const exteriorWallMeshes = [];

  for (const side of [-1, 1]) {
    const key = side > 0 ? 'right' : 'left';
    const ductGroup = new THREE.Group();
    ductGroup.name = `intakeDuct_${key}`;
    ductGroup.userData.partId = 'intake';
    ductGroup.position.set(0, 0, side * inc.nacelleZ);
    root.add(ductGroup);

    const bayLen = inc.lipTopX - inc.rampEndX;
    const bayMidX = (inc.lipTopX + inc.rampEndX) * 0.5;
    const floorLen = inc.lipBotX - inc.rampEndX;
    const floorMidX = (inc.lipBotX + inc.rampEndX) * 0.5;

    // Ceiling slab
    const ceiling = new THREE.Mesh(
      new THREE.BoxGeometry(bayLen, wt, inc.ductWidth + wt * 2),
      mats.intakeInterior
    );
    ceiling.position.set(bayMidX, inc.ceilingY + wt * 0.5, 0);
    ductGroup.add(ceiling);

    // Floor slab (raked back to lipBotX)
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(floorLen, wt, inc.ductWidth + wt * 2),
      mats.intakeInterior
    );
    floor.position.set(floorMidX, inc.floorY - wt * 0.5, 0);
    ductGroup.add(floor);

    // Sharp metallic lower intake lip bevel
    const lowerLip = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.055, inc.ductWidth + wt * 2),
      mats.titaniumDark
    );
    lowerLip.position.set(inc.lipBotX, inc.floorY - 0.018, 0);
    ductGroup.add(lowerLip);

    // Inner fuselage-facing duct wall (always solid)
    const innerWall = new THREE.Mesh(
      createRakedWallGeometry(inc.lipTopX, inc.lipBotX, inc.rampEndX, inc.ceilingY + wt, inc.floorY - wt, -side * (halfW + wt * 0.5), wt),
      mats.intakeInterior
    );
    ductGroup.add(innerWall);

    // Outer duct wall (toggled off in Cutaway mode on starboard side!)
    const outerWall = new THREE.Mesh(
      createRakedWallGeometry(inc.lipTopX, inc.lipBotX, inc.rampEndX, inc.ceilingY + wt, inc.floorY - wt, side * (halfW + wt * 0.5), wt),
      mats.navyGreyUpper
    );
    outerWall.castShadow = true;
    outerWall.receiveShadow = true;
    ductGroup.add(outerWall);
    exteriorWallMeshes.push({ mesh: outerWall, side });

    // Cutaway section rim along open starboard outer wall edge
    const cutRim = new THREE.Group();
    const topRim = new THREE.Mesh(
      new THREE.BoxGeometry(bayLen, 0.032, 0.035),
      mats.cutawayRim
    );
    topRim.position.set(bayMidX, inc.ceilingY + wt, side * (halfW + wt * 0.5));
    const botRim = new THREE.Mesh(
      new THREE.BoxGeometry(floorLen, 0.032, 0.035),
      mats.cutawayRim
    );
    botRim.position.set(floorMidX, inc.floorY - wt, side * (halfW + wt * 0.5));
    cutRim.add(topRim, botRim);
    ductGroup.add(cutRim);

    // Subsonic Diffuser (both closed and cutaway variants for clean switching)
    const darkLinerMat = mats.intakeDarkLiner || mats.intakeInterior;
    const fanDiscMat = mats.intakeFanDisc || mats.titaniumDark;
    const diffuserClosed = new THREE.Mesh(createDiffuserGeometry(side, false), darkLinerMat);
    const diffuserOpen = new THREE.Mesh(createDiffuserGeometry(side, true), mats.intakeInterior);
    ductGroup.add(diffuserClosed, diffuserOpen);

    // Flush exterior upper intake roof closure + strictly inset light-tight dark interior tunnel for GLB exterior mode.
    // All dark backing/liner geometry stays strictly inside the white GLB cowling (>= 0.05 m clearance to outer skin & front lip)
    // so there is zero clipping, zero Z-fighting, and zero sky bleed from any camera angle.
    const exteriorLiner = new THREE.Group();
    exteriorLiner.name = `intakeExteriorLiner_${key}`;
    const topSkinMat = mats.intakeTopSkin || mats.navyGreyUpper;

    // 1. Flush white/light-grey exterior roof closures across the 4 GLB upper ramp/bleed bays (z in [0.994, 1.566])
    //    Bays 1 & 2 are smooth flush panels; Bays 3 & 4 feature authentic fine recessed dark bypass louver slats.
    const topCoverGroup = new THREE.Group();
    topCoverGroup.name = `intakeTopCover_${key}`;
    topCoverGroup.add(buildRoofPanelMesh([3.615, 3.293, 2.907], GLB_ROOF_Z_IN, GLB_ROOF_Z_OUT, side, inc.nacelleZ, topSkinMat));
    topCoverGroup.add(buildRoofPanelMesh([2.827, 2.732, 2.115], GLB_ROOF_Z_IN, GLB_ROOF_Z_OUT, side, inc.nacelleZ, topSkinMat));
    buildBypassLouverBay(topCoverGroup, 2.017, 1.695, 4, side, inc.nacelleZ, topSkinMat);
    buildBypassLouverBay(topCoverGroup, 1.626, 1.240, 5, side, inc.nacelleZ, topSkinMat);
    topCoverGroup.add(buildRoofPanelMesh([1.240, 1.085, 0.917], GLB_ROOF_Z_IN, GLB_ROOF_Z_OUT, side, inc.nacelleZ, topSkinMat));
    exteriorLiner.add(topCoverGroup);

    // 2. Strictly recessed dark-anthracite upper plenum ceiling (0.065 m below GLB top skin, >= 0.05 m inside side walls)
    //    Backs all fine bypass louver slits and forms the continuous shadowed roof of the inner intake duct.
    const plenumOffsetY = -0.065;
    const upperBackingStations = [
      { x: 3.03, yIn: 0.435, zIn: 1.01, yOut: 0.545, zOut: 1.55 },
      { x: 2.90, yIn: evalGlbIntakeRoofY(2.90, 1.01) + plenumOffsetY, zIn: 1.01, yOut: evalGlbIntakeRoofY(2.90, 1.55) + plenumOffsetY, zOut: 1.55 },
      { x: 2.00, yIn: evalGlbIntakeRoofY(2.00, 1.01) + plenumOffsetY, zIn: 1.01, yOut: evalGlbIntakeRoofY(2.00, 1.55) + plenumOffsetY, zOut: 1.55 },
      { x: 0.90, yIn: evalGlbIntakeRoofY(0.90, 1.01) + plenumOffsetY, zIn: 1.01, yOut: evalGlbIntakeRoofY(0.90, 1.55) + plenumOffsetY, zOut: 1.55 },
      { x: 0.04, yIn: 0.595, zIn: 1.07, yOut: 0.690, zOut: 1.72 }
    ];
    const upperPlenumBox = new THREE.Mesh(
      createRoofStripGeometry(upperBackingStations, side, inc.nacelleZ),
      darkLinerMat
    );
    upperPlenumBox.name = `intakeUpperPlenum_${key}`;
    exteriorLiner.add(upperPlenumBox);

    // 3. Strictly inset dark raked interior intake tunnel (stays >= 0.06 m behind GLB raked mouth & >= 0.05 m inside walls)
    const tunnelFloorStations = [
      { x: 1.05, yIn: -0.49, zIn: 1.16, yOut: -0.40, zOut: 1.70 },
      { x: 0.04, yIn: -0.57, zIn: 1.10, yOut: -0.56, zOut: 1.76 }
    ];
    const linerFloor = new THREE.Mesh(
      createRoofStripGeometry(tunnelFloorStations, side, inc.nacelleZ),
      darkLinerMat
    );

    const linerInnerWall = new THREE.Mesh(
      createPolygonGeometry([
        [3.03, 0.435, 1.01],
        [1.12, -0.30, 1.13],
        [1.05, -0.49, 1.16],
        [0.04, -0.57, 1.10],
        [0.04, 0.595, 1.07],
        [0.90, evalGlbIntakeRoofY(0.90, 1.01) + plenumOffsetY, 1.01],
        [2.90, evalGlbIntakeRoofY(2.90, 1.01) + plenumOffsetY, 1.01]
      ], side, inc.nacelleZ),
      darkLinerMat
    );

    const linerOuterWall = new THREE.Mesh(
      createPolygonGeometry([
        [3.03, 0.545, 1.55],
        [1.12, -0.18, 1.71],
        [1.05, -0.40, 1.70],
        [0.04, -0.56, 1.76],
        [0.04, 0.690, 1.72],
        [0.90, evalGlbIntakeRoofY(0.90, 1.55) + plenumOffsetY, 1.55],
        [2.90, evalGlbIntakeRoofY(2.90, 1.55) + plenumOffsetY, 1.55]
      ], side, inc.nacelleZ),
      darkLinerMat
    );

    // Rear upper transition bulkhead at x = 0.05 closing the space above diffuserClosed (y = 0.21) up to tunnel ceiling
    const rearUpperBulkhead = new THREE.Mesh(
      createPolygonGeometry([
        [0.05, 0.19, 1.07],
        [0.05, 0.19, 1.76],
        [0.05, 0.690, 1.72],
        [0.05, 0.595, 1.07]
      ], side, inc.nacelleZ),
      darkLinerMat
    );

    exteriorLiner.add(linerFloor, linerInnerWall, linerOuterWall, rearUpperBulkhead);
    ductGroup.add(exteriorLiner);

    // Dark slightly metallic F110 Compressor / Fan Face optical backing disc at rear end of intake duct
    const fanFaceGroup = new THREE.Group();
    fanFaceGroup.name = `intakeFanFace_${key}`;
    fanFaceGroup.position.set(inc.diffuserEndX + 0.04, inc.centerY - 0.04, 0);
    const fanRadius = F14_SPECS.engine.fanTipRadius + 0.02;
    const fanBacking = new THREE.Mesh(
      new THREE.CircleGeometry(fanRadius, 24),
      fanDiscMat
    );
    fanBacking.rotation.y = Math.PI / 2;
    fanFaceGroup.add(fanBacking);
    // Subtle radial fan blades & central spinner cone for realistic F110 look inside the shadowed duct
    const spinnerCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.24, 14),
      mats.titaniumDark
    );
    spinnerCone.rotation.z = -Math.PI / 2;
    spinnerCone.position.x = 0.11;
    fanFaceGroup.add(spinnerCone);
    const bladeGeo = new THREE.BoxGeometry(0.02, fanRadius * 0.86, 0.045);
    for (let b = 0; b < 16; b++) {
      const blade = new THREE.Mesh(bladeGeo, mats.titaniumDark);
      const ang = (b / 16) * Math.PI * 2;
      blade.position.set(0.018, Math.sin(ang) * fanRadius * 0.48, Math.cos(ang) * fanRadius * 0.48);
      blade.rotation.x = ang;
      blade.rotation.y = 0.28;
      fanFaceGroup.add(blade);
    }
    ductGroup.add(fanFaceGroup);

    // --- 3 Articulated Supersonic Compression Ramps (Exact Hinge Chain H0 -> H1 -> H2 -> H3) ---
    const makeRampPanel = (len, colorMat) => {
      const g = new THREE.Group();
      const panelGeo = new THREE.BoxGeometry(len, inc.rampThickness, inc.rampWidth);
      // Pivot at front hinge (x = 0), extending aft along -X, bottom thickness below hinge
      panelGeo.translate(-len * 0.5, -inc.rampThickness * 0.5, 0);
      const panel = new THREE.Mesh(panelGeo, colorMat);
      panel.castShadow = true;
      g.add(panel);

      // Hinge barrel pin at x = 0
      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, inc.rampWidth + 0.04, 14),
        mats.bronzeBearing
      );
      pin.rotation.x = Math.PI / 2;
      g.add(pin);
      return g;
    };

    const ramp1 = makeRampPanel(inc.ramp1Len, mats.intakeRamp);
    const ramp2 = makeRampPanel(inc.ramp2Len, mats.intakeRamp);
    // Ramp 3 scales dynamically along X so it always bridges H2 -> H3 with zero gap!
    const ramp3 = new THREE.Group();
    const r3Geo = new THREE.BoxGeometry(1.0, inc.rampThickness, inc.rampWidth);
    r3Geo.translate(-0.5, -inc.rampThickness * 0.5, 0);
    const r3Mesh = new THREE.Mesh(r3Geo, mats.intakeRamp);
    ramp3.add(r3Mesh);
    const r3Pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, inc.rampWidth + 0.04, 14),
      mats.bronzeBearing
    );
    r3Pin.rotation.x = Math.PI / 2;
    ramp3.add(r3Pin);

    ductGroup.add(ramp1, ramp2, ramp3);

    // Hydraulic Actuator Struts above Ramps 1 & 2 (built along -Y, strictly inside ceiling-to-ramp gap)
    const makeActuatorStrut = () => {
      const g = new THREE.Group();
      const rodGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.0, 10);
      rodGeo.translate(0, -0.5, 0);
      const rodL = new THREE.Mesh(rodGeo, mats.chromeRod);
      rodL.position.z = -0.26;
      const rodR = new THREE.Mesh(rodGeo, mats.chromeRod);
      rodR.position.z = 0.26;
      const cylGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.0, 12);
      cylGeo.translate(0, -0.5, 0);
      const cylL = new THREE.Mesh(cylGeo, mats.hydraulicHousing);
      cylL.position.z = -0.26;
      const cylR = new THREE.Mesh(cylGeo, mats.hydraulicHousing);
      cylR.position.z = 0.26;
      g.add(rodL, rodR, cylL, cylR);
      return { group: g, rods: [rodL, rodR], cyls: [cylL, cylR] };
    };
    const act1 = makeActuatorStrut();
    const act2 = makeActuatorStrut();
    ductGroup.add(act1.group, act2.group);

    // Upper Bypass / Bleed Door on top of intake with closed dark recess shaft underneath (never a see-through hole)
    const bleedShaft = new THREE.Mesh(
      new THREE.BoxGeometry(inc.bleedDoorLen * 1.04, 0.06, inc.rampWidth * 0.90),
      darkLinerMat
    );
    bleedShaft.position.set(inc.bleedDoorX - inc.bleedDoorLen * 0.5, inc.ceilingY + wt - 0.015, 0);
    ductGroup.add(bleedShaft);

    const bleedDoor = new THREE.Group();
    bleedDoor.position.set(inc.bleedDoorX, inc.ceilingY + wt + 0.01, 0);
    const bleedGeo = new THREE.BoxGeometry(inc.bleedDoorLen, 0.032, inc.rampWidth * 0.84);
    bleedGeo.translate(-inc.bleedDoorLen * 0.5, 0.016, 0);
    bleedDoor.add(new THREE.Mesh(bleedGeo, mats.titaniumDark));
    ductGroup.add(bleedDoor);

    // --- Supersonic Oblique Shockwaves (Mach > 1.0) ---
    const shockGroup = new THREE.Group();
    shockGroup.name = `shockwaves_${key}`;
    const makeShockPlane = (mat) => {
      const pGeo = new THREE.PlaneGeometry(1.0, inc.rampWidth * 0.96);
      // Plane extends along +X (length) and Z (width)
      pGeo.rotateX(Math.PI / 2);
      pGeo.translate(0.5, 0, 0);
      return new THREE.Mesh(pGeo, mat);
    };

    const shock1 = makeShockPlane(shockMat);
    const shock2 = makeShockPlane(shockMat);
    const normalShock = new THREE.Mesh(
      new THREE.PlaneGeometry(inc.rampWidth * 0.94, 0.60),
      normalShockMat
    );
    normalShock.rotation.y = Math.PI / 2;
    shockGroup.add(shock1, shock2, normalShock);
    ductGroup.add(shockGroup);

    ducts[key] = {
      side,
      ductGroup,
      ductFrame: [ceiling, floor, lowerLip, innerWall],
      exteriorLiner,
      fanFaceGroup,
      bleedShaft,
      outerWall,
      cutRim,
      diffuserClosed,
      diffuserOpen,
      ramp1,
      ramp2,
      ramp3,
      r3Mesh,
      act1,
      act2,
      bleedDoor,
      shockGroup,
      shock1,
      shock2,
      normalShock
    };
  }

  const NEG_Y_AXIS = new THREE.Vector3(0, -1, 0);
  const tmpVec = new THREE.Vector3();

  function applyActuator(act, topPt, botPt, allowVisible = true) {
    const startY = Math.min(topPt.y, inc.ceilingY);
    tmpVec.set(botPt.x - topPt.x, botPt.y - startY, 0);
    const len = tmpVec.length();
    act.group.visible = allowVisible && len > 0.02;
    if (!act.group.visible) return;
    tmpVec.divideScalar(len);
    act.group.position.set(topPt.x, startY, 0);
    act.group.quaternion.setFromUnitVectors(NEG_Y_AXIS, tmpVec);
    const cylLen = Math.min(0.16, len * 0.56);
    for (const r of act.rods) r.scale.y = len;
    for (const c of act.cyls) c.scale.y = cylLen;
  }

  function isClosedGlbDuct(d) {
    if (!externalHullActive) return false;
    if (lastViewMode === 'exterior') return true;
    if (lastViewMode === 'cutaway' && !(d.side > 0 || lastDualCutaway)) return true;
    return false;
  }

  function update(telemetry, elapsedTime) {
    const r = telemetry.ramps;
    const supersonic = telemetry.mach > 1.01;
    const shockStrength = supersonic
      ? Math.min(1.0, (telemetry.mach - 1.0) / 0.55)
      : 0.0;

    shockMat.uniforms.uIntensity.value = shockStrength * 0.75;
    shockMat.uniforms.uTime.value = elapsedTime;
    normalShockMat.uniforms.uIntensity.value = shockStrength * 0.62;
    normalShockMat.uniforms.uTime.value = elapsedTime;

    for (const d of [ducts.right, ducts.left]) {
      const hideInteriorForExterior = isClosedGlbDuct(d);

      // Ramp 1 anchored at H0, pitched downward by +angle1Rad (since extending along -X, +Z rot pitches -X down!)
      d.ramp1.position.set(r.h0.x, r.h0.y, 0);
      d.ramp1.rotation.z = r.angle1Rad;

      // Ramp 2 anchored at H1, pitched downward by +angle2Rad
      d.ramp2.position.set(r.h1.x, r.h1.y, 0);
      d.ramp2.rotation.z = r.angle2Rad;

      // Ramp 3 anchored at H2, pitched UPWARD (-angle3Rad) to meet H3 seamlessly
      d.ramp3.position.set(r.h2.x, r.h2.y, 0);
      d.ramp3.rotation.z = -r.angle3Rad;
      d.r3Mesh.scale.x = r.ramp3Len;

      // Coupled hydraulic struts (kept hidden inside closed GLB exterior intakes)
      applyActuator(d.act1, r.act1Top, r.act1Bot, !hideInteriorForExterior);
      applyActuator(d.act2, r.act2Top, r.act2Bot, !hideInteriorForExterior);

      // Upper bleed door opens upward when supersonic
      d.bleedDoor.rotation.z = -r.bleedDoorAngleRad;

      // Oblique shockwaves anchored at H0 and H1, reaching exactly to the intake floor!
      // Hidden in closed GLB exterior mode so nothing pokes through the sealed intake tunnel.
      d.shockGroup.visible = !hideInteriorForExterior && shockStrength > 0.01;
      if (d.shockGroup.visible) {
        const beta1 = telemetry.shockAngle1Rad;
        const dy1 = r.h0.y - inc.floorY;
        const len1 = Math.min(1.65, dy1 / Math.sin(beta1));
        d.shock1.position.set(r.h0.x, r.h0.y - 0.02, 0);
        // Plane extends along +X: rotate around Z by -(PI - beta1) so it points aft (-X) and down (-Y) at angle beta1!
        d.shock1.rotation.z = -(Math.PI - beta1);
        d.shock1.scale.x = len1;

        const beta2 = telemetry.shockAngle2Rad;
        const dy2 = r.h1.y - inc.floorY;
        const len2 = Math.min(1.45, dy2 / Math.sin(beta2));
        d.shock2.position.set(r.h1.x, r.h1.y - 0.03, 0);
        d.shock2.rotation.z = -(Math.PI - beta2);
        d.shock2.scale.x = len2;

        // Terminal normal shock standing across the throat below H2
        const throatH = Math.max(0.25, r.throatHeight - 0.04);
        d.normalShock.position.set(r.h2.x, inc.floorY + throatH * 0.5, 0);
        d.normalShock.scale.y = throatH / 0.60;
      }
    }
  }

  let externalHullActive = false;
  let lastViewMode = 'exterior';
  let lastDualCutaway = false;

  function setViewMode(mode, dualCutaway) {
    lastViewMode = mode;
    lastDualCutaway = Boolean(dualCutaway);

    for (const d of [ducts.right, ducts.left]) {
      const isCut = (mode === 'cutaway') && (d.side > 0 || dualCutaway);
      const isSkeleton = mode === 'skeleton';
      const isXray = mode === 'xray';

      if (isClosedGlbDuct(d)) {
        // GLB cowling forms the exterior scoop; seal upper bays flush in matching white/light-grey paint
        // with fine dark bypass louvers & strictly inset dark inner tunnel + F110 fan face disc.
        for (const w of d.ductFrame) w.visible = false;
        d.outerWall.visible = false;
        d.cutRim.visible = false;
        d.diffuserClosed.visible = true;
        d.diffuserOpen.visible = false;
        d.exteriorLiner.visible = true;
        d.fanFaceGroup.visible = true;
        d.bleedShaft.visible = false;
        d.ramp1.visible = false;
        d.ramp2.visible = false;
        d.ramp3.visible = false;
        d.act1.group.visible = false;
        d.act2.group.visible = false;
        d.bleedDoor.visible = false;
        d.shockGroup.visible = false;
        continue;
      }

      d.ramp1.visible = true;
      d.ramp2.visible = true;
      d.ramp3.visible = true;
      d.act1.group.visible = true;
      d.act2.group.visible = true;
      d.bleedDoor.visible = true;

      const isUncutClosed = !isCut && !isSkeleton && !isXray;
      for (const w of d.ductFrame) w.visible = !isUncutClosed || !externalHullActive;
      d.exteriorLiner.visible = externalHullActive && isUncutClosed;
      d.fanFaceGroup.visible = isUncutClosed;
      d.bleedShaft.visible = !isSkeleton && !isXray;
      d.outerWall.visible = !isCut && !isSkeleton && !(externalHullActive && isXray) && !(externalHullActive && isUncutClosed);
      d.cutRim.visible = isCut;
      d.diffuserClosed.visible = !isCut && !isSkeleton && !(externalHullActive && isXray);
      d.diffuserOpen.visible = isCut || isSkeleton || (externalHullActive && isXray);

      if (isXray) {
        d.outerWall.material = mats.xrayShell;
      } else {
        d.outerWall.material = mats.navyGreyUpper;
      }
    }
  }

  function setExternalHullActive(active) {
    externalHullActive = Boolean(active);
    setViewMode(lastViewMode, lastDualCutaway);
  }

  return {
    group: root,
    ducts,
    exteriorWallMeshes,
    update,
    setViewMode,
    setExternalHullActive
  };
}
