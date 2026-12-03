// Grumman F-14D Super Tomcat – Single Source of Truth for Dimensions, Anchors & Kinematics
// Coordinate system: 1 unit = 1 meter (right-handed).
//   +X = Forward (nose / radar / pitot)
//   -X = Aft (F110 engines / turkey-feather nozzles / beaver tail)
//   +Y = Up (dorsal spine / canopy / twin vertical stabilizers)
//   +Z = Starboard / Right (default cutaway open side, faces default 3/4 camera)
//   -Z = Port / Left (intact exterior side in Cutaway mode)

export const DEG2RAD = Math.PI / 180;
export const RAD2DEG = 180 / Math.PI;

export const F14_SPECS = Object.freeze({
  identity: {
    designation: 'Grumman F-14D Super Tomcat',
    engineModel: '2× General Electric F110-GE-400',
    lengthM: 19.10,
    spanUnsweptM: 19.55,
    spanSweptM: 11.65,
    spanOversweepM: 10.15,
    maxMach: 2.34,
    dryThrustPerEngineKN: 73.9,
    abThrustPerEngineKN: 120.5,
    bypassRatio: 0.76,
    overallPressureRatio: 30.7
  },

  // Main longitudinal fuselage stations (meters)
  fuselage: {
    pitotTipX: 10.45,
    noseTipX: 9.85,
    radomeBulkheadX: 7.75,
    radarDishX: 8.15,
    cockpitFrontX: 6.75,
    cockpitRearX: 2.85,
    pilotSeatX: 5.45,
    rioSeatX: 4.05,
    gloveFrontX: 3.65,
    gloveRearX: -2.25,
    pancakeHalfWidth: 0.88,
    pancakeTopY: 0.36,
    pancakeBotY: -0.44,
    beaverTailTipX: -8.55,
    airbrakeHingeX: -7.15,
    airbrakeLength: 1.28,
    arrestorHookHingeX: -6.95,
    arrestorHookHingeY: -0.34,
    arrestorHookLength: 2.15
  },

  // Ti-6Al-4V Electron-Beam-Welded Carry-Through Titanium Wing Box
  wingBox: {
    xFront: 1.48,
    xRear: -0.36,
    yBottom: 0.38,     // Sits cleanly above engine/intake ceiling (y = +0.34)
    yTop: 0.86,
    yCenter: 0.62,     // Exact wing-pivot & screw-jack horizontal plane
    halfSpan: 2.05,    // Pivot pin centerline z = ±2.05 m
    clevisInnerZ: 1.76,
    clevisOuterZ: 2.26,
    pivotX: 0.55,
    pivotPinRadius: 0.17,
    pivotPinHeight: 0.52,
    // Fixed fuselage anchor for hydraulic screw jacks (inside front titanium bay)
    jackAnchorX: 1.18,
    jackAnchorY: 0.62,
    jackAnchorZ: 0.18, // ±0.18 m from central synchronizer gearbox
    // Moving crank-horn attachment in WING LOCAL coordinates (relative to pivot)
    // Wing local +Z is outboard on starboard (+1), -Z is outboard on port (-1).
    hornLocalX: 0.52,
    hornLocalInboardZ: 0.48, // Subtracted toward fuselage centerline: zLocal = -side * 0.48
    jackBarrelLength: 1.46,  // Outer hydraulic cylinder barrel length
    jackRodLength: 1.38      // Inner chrome ball-screw rod length
  },

  // Variable-Sweep Wings (20° unswept → 68° supersonic → 75° carrier oversweep)
  wing: {
    minSweepDeg: 20,
    maxFlightSweepDeg: 68,
    oversweepDeg: 75,
    spanFromPivot: 7.45, // Pivot at 2.05 + 7.45*cos(20°) = 9.05 m half-span (~18.1–19.2 m with tip)
    rootChord: 2.38,
    tipChord: 0.86,
    rootLeadX: 0.72,     // Relative to pivot X in wing local frame
    tipLeadX: 0.18,
    rootThickness: 0.22,
    tipThickness: 0.08,
    dihedralRad: -0.018, // Subtle Tomcat anhedral (~-1°)
    // Inflatable seal bag pocket behind pivot
    sealBagXFront: 0.20,
    sealBagXRear: -2.20,
    sealBagZInner: 1.88,
    sealBagZOuter: 2.52
  },

  // Twin Variable-Geometry Supersonic Air Intakes (AIC)
  intake: {
    nacelleZ: 1.42,       // Centerline Z = ±1.42 m (wide Tomcat twin-nacelle stance!)
    centerY: -0.22,       // Engine & duct vertical centerline
    lipTopX: 3.92,
    lipBotX: 3.32,        // Classic downward-raked supersonic inlet opening
    ductWidth: 1.00,      // Inner width (z from 0.92 to 1.92 on starboard)
    ductHeight: 1.04,     // Inner height (y from -0.74 to +0.30)
    ceilingY: 0.30,
    floorY: -0.74,
    wallThickness: 0.05,
    // 3 articulated compression ramps hung from duct ceiling (x = 3.72 aft to 0.72)
    rampStartX: 3.72,
    rampEndX: 0.72,
    ramp1Len: 1.04,
    ramp2Len: 0.96,
    rampMaxAngle1Deg: 12.0,
    rampMaxAngle2Deg: 18.0,
    rampWidth: 0.94,      // Cleanly fits inside 1.00 m duct width (0.03 m side seal clearance)
    rampThickness: 0.045,
    // Subsonic diffuser transition from rectangular ramp bay to round engine fan face
    diffuserStartX: 0.72,
    diffuserEndX: -2.20,
    // Upper bypass/bleed doors above aft ramp bay
    bleedDoorX: 1.38,
    bleedDoorLen: 0.72
  },

  // Twin General Electric F110-GE-400 Afterburning Turbofan Engines
  engine: {
    nacelleZ: 1.42,
    centerY: -0.22,
    fanFaceX: -2.20,
    // Axial stations along engine (strictly contiguous, zero gaps!)
    stations: {
      spinnerTipX: -1.78,
      fanStartX: -2.20,
      fanEndX: -3.14,         // 3-stage fan (0.94 m)
      hpcStartX: -3.14,
      hpcEndX: -4.64,         // 6 visible HPC stages (1.50 m)
      combustorStartX: -4.64,
      combustorEndX: -5.44,   // Annular combustor (0.80 m)
      hptStartX: -5.44,
      hptEndX: -5.74,         // 1-stage HPT (0.30 m)
      lptStartX: -5.74,
      lptEndX: -6.28,         // 2-stage LPT (0.54 m)
      augmentorStartX: -6.28,
      flameholderX: -6.58,
      augmentorEndX: -7.85,   // Afterburner tube (1.57 m)
      nozzleHingeX: -7.85,
      nozzleExitX: -8.95      // Variable turkey-feather nozzle (1.10 m)
    },
    // Radii (meters)
    outerCaseRadius: 0.56,
    nacelleSkinRadius: 0.62,
    fanTipRadius: 0.51,
    fanHubFrontRadius: 0.16,
    fanHubRearRadius: 0.21,
    bypassOuterRadius: 0.51,
    bypassInnerRadius: 0.365,  // Core cowl outer wall
    coreCasingFrontR: 0.345,
    coreCasingRearR: 0.265,
    coreHubFrontR: 0.175,
    coreHubRearR: 0.205,
    combustorOuterR: 0.335,
    combustorInnerR: 0.205,
    turbineFrontOuterR: 0.29,
    turbineRearOuterR: 0.39,
    turbineHubR: 0.185,
    augmentorInnerR: 0.485,
    // Concentric coaxial shafts
    lpShaftRadius: 0.052,     // Inner N1 shaft (Fan ↔ LPT)
    hpShaftOuterRadius: 0.095,// Outer hollow N2 shaft (HPC ↔ HPT)
    hpShaftInnerRadius: 0.068,
    // Variable convergent-divergent nozzle
    nozzlePetalCount: 16,
    nozzleHingeRadius: 0.51,
    nozzleMinExitRadius: 0.345, // Military / subsonic cruise
    nozzleMaxExitRadius: 0.495, // Max Afterburner Zone 5
    nozzleLength: 1.10
  },

  // Empennage (Twin Canted Vertical Fins, Ventral Strakes, All-Moving Tailerons)
  tail: {
    finBaseXFront: -5.45,
    finBaseXRear: -8.55,
    finBaseY: 0.34,       // Anchored directly onto top of rear nacelle casing
    finBaseZ: 1.44,
    finHeight: 2.52,
    finCantDeg: 5.5,      // Outward cant
    strakeBaseY: -0.78,
    strakeHeight: 0.52,
    taileronPivotX: -7.30,
    taileronPivotY: -0.18,
    taileronRootZ: 1.98,  // Exits outboard side of rear nacelle
    taileronSpan: 3.10,
    taileronRootChord: 2.45,
    taileronTipChord: 0.72
  }
});

/**
 * Exact 3D wing-sweep & hydraulic screw-jack kinematics for one side.
 * Guarantees zero floating parts and exact mechanical coupling across 20°..75°.
 *
 * @param {number} side +1 for starboard (+Z), -1 for port (-Z)
 * @param {number} sweepDeg Wing sweep angle in degrees (20..75)
 */
export function computeWingKinematics(side, sweepDeg) {
  const wb = F14_SPECS.wingBox;
  const clamped = Math.max(F14_SPECS.wing.minSweepDeg, Math.min(F14_SPECS.wing.oversweepDeg, sweepDeg));
  const sweepRad = clamped * DEG2RAD;
  // Right-handed rotation around +Y:
  // Starboard (+1): negative Y rotation sweeps +Z wing aft toward -X.
  // Port (-1): positive Y rotation sweeps -Z wing aft toward -X.
  const rotY = -side * sweepRad;
  const cosR = Math.cos(rotY);
  const sinR = Math.sin(rotY);

  const pivot = { x: wb.pivotX, y: wb.yCenter, z: side * wb.halfSpan };
  const anchor = { x: wb.jackAnchorX, y: wb.jackAnchorY, z: side * wb.jackAnchorZ };

  // Wing-local crank horn position relative to pivot
  const lx = wb.hornLocalX;
  const lz = -side * wb.hornLocalInboardZ;

  // Apply THREE.js Y-rotation matrix: x' = x*cos + z*sin, z' = -x*sin + z*cos
  const horn = {
    x: pivot.x + lx * cosR + lz * sinR,
    y: pivot.y,
    z: pivot.z - lx * sinR + lz * cosR
  };

  const dx = horn.x - anchor.x;
  const dy = horn.y - anchor.y;
  const dz = horn.z - anchor.z;
  const jackLength = Math.hypot(dx, dy, dz);
  const dir = { x: dx / jackLength, y: dy / jackLength, z: dz / jackLength };

  // Check barrel & rod overlap
  const exposedRod = jackLength - wb.jackBarrelLength;
  const engagementInsideBarrel = wb.jackBarrelLength + wb.jackRodLength - jackLength;

  // Wingtip world position (useful for wingspan telemetry & clearance verification)
  const tipLocalZ = side * F14_SPECS.wing.spanFromPivot;
  const tipLocalX = F14_SPECS.wing.tipLeadX;
  const wingtip = {
    x: pivot.x + tipLocalX * cosR + tipLocalZ * sinR,
    y: pivot.y + F14_SPECS.wing.spanFromPivot * Math.sin(F14_SPECS.wing.dihedralRad),
    z: pivot.z - tipLocalX * sinR + tipLocalZ * cosR
  };

  // Seal-bag compression ratio: 0 at 20° (bag inflated full), 1 at 75° (bag compressed by swept wing)
  const sealCompression = (clamped - F14_SPECS.wing.minSweepDeg) /
    (F14_SPECS.wing.oversweepDeg - F14_SPECS.wing.minSweepDeg);

  return {
    side,
    sweepDeg: clamped,
    sweepRad,
    rotY,
    pivot,
    anchor,
    horn,
    dir,
    jackLength,
    exposedRod,
    engagementInsideBarrel,
    wingtip,
    sealCompression
  };
}

/**
 * Exact 3-ramp supersonic Air Inlet Control (AIC) kinematics for a given Mach number.
 * All three ramps share exact hinge points H0 -> H1 -> H2 -> H3 with zero gaps or wall clipping.
 *
 * @param {number} mach Current Mach number (0.0 .. 2.34)
 */
export function computeIntakeRampKinematics(mach) {
  const inc = F14_SPECS.intake;
  // Ramps begin lowering above Mach 1.0, reaching full compression at Mach 2.34
  const supFactor = mach <= 1.0 ? 0 : Math.min(1, Math.pow((mach - 1.0) / (2.34 - 1.0), 0.85));

  const angle1Deg = supFactor * inc.rampMaxAngle1Deg;
  const angle2Deg = supFactor * inc.rampMaxAngle2Deg;
  const a1 = angle1Deg * DEG2RAD;
  const a2 = angle2Deg * DEG2RAD;

  const h0 = { x: inc.rampStartX, y: inc.ceilingY };
  const h1 = {
    x: h0.x - inc.ramp1Len * Math.cos(a1),
    y: h0.y - inc.ramp1Len * Math.sin(a1)
  };
  const h2 = {
    x: h1.x - inc.ramp2Len * Math.cos(a2),
    y: h1.y - inc.ramp2Len * Math.sin(a2)
  };
  const h3 = { x: inc.rampEndX, y: inc.ceilingY };

  // Ramp 3 bridges H2 continuously back up to H3 (exact length & angle)
  const r3Dx = h2.x - h3.x; // Positive since h2.x > h3.x
  const r3Dy = h3.y - h2.y; // Positive since h3.y >= h2.y
  const ramp3Len = Math.hypot(r3Dx, r3Dy);
  // Angle of ramp 3 measured upward from -X toward +Y
  const angle3Rad = Math.atan2(r3Dy, r3Dx);

  // Actuator attachment points (fixed ceiling lugs to moving mid-ramp lugs)
  const act1Top = { x: h0.x - inc.ramp1Len * 0.62, y: inc.ceilingY + 0.04 };
  const act1Bot = {
    x: h0.x - inc.ramp1Len * 0.62 * Math.cos(a1),
    y: h0.y - inc.ramp1Len * 0.62 * Math.sin(a1)
  };

  const act2Top = { x: h1.x - inc.ramp2Len * 0.60, y: inc.ceilingY + 0.04 };
  const act2Bot = {
    x: h1.x - inc.ramp2Len * 0.60 * Math.cos(a2),
    y: h1.y - inc.ramp2Len * 0.60 * Math.sin(a2)
  };

  const throatHeight = h2.y - inc.floorY;
  const contractionRatio = throatHeight / inc.ductHeight;
  const bleedDoorAngleRad = supFactor * 26 * DEG2RAD;

  return {
    mach,
    supFactor,
    angle1Deg,
    angle2Deg,
    angle1Rad: a1,
    angle2Rad: a2,
    angle3Rad,
    ramp3Len,
    h0,
    h1,
    h2,
    h3,
    act1Top,
    act1Bot,
    act2Top,
    act2Bot,
    throatHeight,
    contractionRatio,
    bleedDoorAngleRad
  };
}

/**
 * Exact duct ceiling Y inside the intake ramp bay at any longitudinal X.
 * Used by the gas flow system so particles NEVER clip through lowered ramps.
 */
export function intakeCeilingYAt(x, rampState) {
  const inc = F14_SPECS.intake;
  const { h0, h1, h2, h3 } = rampState;
  if (x >= h0.x) return inc.ceilingY;
  if (x >= h1.x) {
    const t = (h0.x - x) / Math.max(1e-5, h0.x - h1.x);
    return h0.y + (h1.y - h0.y) * t - inc.rampThickness * 0.6;
  }
  if (x >= h2.x) {
    const t = (h1.x - x) / Math.max(1e-5, h1.x - h2.x);
    return h1.y + (h2.y - h1.y) * t - inc.rampThickness * 0.6;
  }
  if (x >= h3.x) {
    const t = (h2.x - x) / Math.max(1e-5, h2.x - h3.x);
    return h2.y + (h3.y - h2.y) * t - inc.rampThickness * 0.6;
  }
  return inc.ceilingY;
}

/**
 * Exact variable convergent-divergent nozzle geometry from normalized opening [0..1].
 * 0 = closed down (military dry / subsonic), 1 = fully flared (Afterburner Zone 5).
 */
export function computeNozzleKinematics(opening) {
  const eng = F14_SPECS.engine;
  const u = Math.max(0, Math.min(1, opening));
  const exitRadius = eng.nozzleMinExitRadius + (eng.nozzleMaxExitRadius - eng.nozzleMinExitRadius) * u;
  const dr = eng.nozzleHingeRadius - exitRadius;
  // Inward convergence angle of each hinged petal (0 = cylindrical, >0 = converging)
  const petalPitchRad = Math.atan2(dr, eng.nozzleLength);
  const exitAreaM2 = Math.PI * exitRadius * exitRadius;
  const minAreaM2 = Math.PI * eng.nozzleMinExitRadius * eng.nozzleMinExitRadius;
  const maxAreaM2 = Math.PI * eng.nozzleMaxExitRadius * eng.nozzleMaxExitRadius;
  const areaPercent = ((exitAreaM2 - minAreaM2) / (maxAreaM2 - minAreaM2)) * 100;

  return {
    opening: u,
    exitRadius,
    petalPitchRad,
    exitAreaM2,
    areaPercent
  };
}

/**
 * Exact internal annular radius bounds [rMin, rMax] along the F110-GE-400 engine axis
 * for both core and bypass streams so flow particles stay 100% inside physical passages.
 */
export function engineChannelBoundsAt(x, isBypass, nozzleState) {
  const e = F14_SPECS.engine;
  const st = e.stations;

  // Fan (x from -2.20 to -3.14)
  if (x >= st.fanEndX) {
    const t = Math.max(0, Math.min(1, (st.fanStartX - x) / (st.fanStartX - st.fanEndX)));
    const rHub = e.fanHubFrontRadius + (e.fanHubRearRadius - e.fanHubFrontRadius) * t;
    const rOuter = e.fanTipRadius - 0.015;
    if (isBypass) {
      return { rMin: rHub + (rOuter - rHub) * 0.56, rMax: rOuter };
    }
    return { rMin: rHub + 0.015, rMax: rHub + (rOuter - rHub) * 0.54 };
  }

  // Bypass outer duct (runs parallel to HPC, combustor & turbines from -3.14 to -6.28)
  if (isBypass && x >= st.lptEndX) {
    return { rMin: e.bypassInnerRadius + 0.018, rMax: e.bypassOuterRadius - 0.018 };
  }

  // Core HPC (-3.14 to -4.64)
  if (x >= st.hpcEndX) {
    const t = (st.hpcStartX - x) / (st.hpcStartX - st.hpcEndX);
    const rHub = e.coreHubFrontR + (e.coreHubRearR - e.coreHubFrontR) * t;
    const rOuter = e.coreCasingFrontR + (e.coreCasingRearR - e.coreCasingFrontR) * t;
    return { rMin: rHub + 0.012, rMax: rOuter - 0.012 };
  }

  // Annular Combustor (-4.64 to -5.44)
  if (x >= st.combustorEndX) {
    return { rMin: e.combustorInnerR + 0.012, rMax: e.combustorOuterR - 0.012 };
  }

  // HPT & LPT (-5.44 to -6.28)
  if (x >= st.lptEndX) {
    const t = (st.hptStartX - x) / (st.hptStartX - st.lptEndX);
    const rOuter = e.turbineFrontOuterR + (e.turbineRearOuterR - e.turbineFrontOuterR) * t;
    return { rMin: e.turbineHubR + 0.012, rMax: rOuter - 0.012 };
  }

  // Afterburner / Augmentor tube (-6.28 to -7.85)
  if (x >= st.augmentorEndX) {
    return { rMin: 0.04, rMax: e.augmentorInnerR - 0.025 };
  }

  // Variable convergent-divergent nozzle (-7.85 to -8.95)
  const t = Math.max(0, Math.min(1, (st.nozzleHingeX - x) / e.nozzleLength));
  const rNozzle = e.augmentorInnerR + (nozzleState.exitRadius - e.augmentorInnerR) * t;
  return { rMin: 0.02, rMax: Math.max(0.08, rNozzle - 0.02) };
}
