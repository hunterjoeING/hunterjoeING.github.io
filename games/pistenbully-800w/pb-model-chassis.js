// Procedural 3D Builders for Alpine Steep-Slope Environment, Tracked Undercarriage
// (Exact Spline Grousers + 13-Tooth Sternrad) and MAN D3876 Hydrostatic X-Ray Internals

import * as THREE from 'three';
import { PB_SPECS } from './specs.js';
import { TRACK_LOOP } from './pb-kinematics.js';

function tagPart(obj, partId) {
  obj.userData.partId = partId;
  obj.traverse((c) => {
    if (c.isMesh) c.userData.partId = partId;
  });
  return obj;
}

// ============================================================================
// 1. ALPINE SKY DOME, SEAMLESS MOUNTAIN MASSIF & DYNAMIC SLOPED SNOW PISTE
// ============================================================================
function ridgedNoise1D(x) {
  const s1 = Math.sin(x * 1.0 + 0.4) * 0.50;
  const s2 = Math.sin(x * 2.37 + 1.9) * 0.30;
  const s3 = Math.sin(x * 5.13 + 3.7) * 0.14;
  const s4 = Math.sin(x * 11.4 + 0.8) * 0.06;
  const v = s1 + s2 + s3 + s4;
  return 1.0 - Math.abs(v);
}

function buildMountainRingMesh(innerR, outerR, baseY, peakHeight, radialSegs, ringSegs, seedOffset, isNightInit) {
  const geo = new THREE.BufferGeometry();
  const cols = radialSegs + 1;
  const rows = ringSegs + 1;
  const positions = new Float32Array(cols * rows * 3);
  const colors = new Float32Array(cols * rows * 3);
  const indices = [];

  const cRock = new THREE.Color(isNightInit ? 0x16243a : 0x4b5563);
  const cSnow = new THREE.Color(isNightInit ? 0x6f8fb8 : 0xedf4fc);
  const cMist = new THREE.Color(isNightInit ? 0x0c1b36 : 0xbce0fa);
  const tmpCol = new THREE.Color();

  for (let r = 0; r < rows; r++) {
    const v = r / ringSegs; // 0 = inner base, 0.55 = ridge crest, 1.0 = outer far drop
    const radius = innerR + (outerR - innerR) * v;
    const ridgeProfile = Math.sin(Math.pow(v, 0.85) * Math.PI);

    for (let c = 0; c < cols; c++) {
      const u = c / radialSegs;
      const ang = u * Math.PI * 2;
      // Multi-octave sharp jagged Alpine peaks (arêtes & couloirs)
      const n1 = ridgedNoise1D(ang * 5.0 + seedOffset);
      const n2 = ridgedNoise1D(ang * 12.0 + seedOffset * 2.3 + v * 1.4);
      const n3 = ridgedNoise1D(ang * 25.0 + seedOffset * 4.1 - v * 2.1);
      const peakFactor = Math.pow(n1, 1.45) * 0.62 + Math.pow(n2, 1.8) * 0.28 + n3 * 0.10;
      const h = baseY + ridgeProfile * peakHeight * (0.28 + peakFactor * 1.15);

      const idx = r * cols + c;
      positions[idx * 3] = Math.cos(ang) * radius;
      positions[idx * 3 + 1] = h;
      positions[idx * 3 + 2] = Math.sin(ang) * radius;

      // Snow on high ridges & gentle faces, dark granite on crags, atmospheric haze at base
      const elevNorm = Math.max(0, Math.min(1, (h - baseY) / (peakHeight * 0.95)));
      const snowMix = Math.max(0, Math.min(1, (elevNorm - 0.18) * 1.45 + (n3 - 0.5) * 0.35));
      tmpCol.copy(cRock).lerp(cSnow, snowMix);
      const baseHaze = Math.max(0, 1.0 - elevNorm * 2.4);
      tmpCol.lerp(cMist, baseHaze * 0.82);

      colors[idx * 3] = tmpCol.r;
      colors[idx * 3 + 1] = tmpCol.g;
      colors[idx * 3 + 2] = tmpCol.b;
    }
  }

  for (let r = 0; r < ringSegs; r++) {
    for (let c = 0; c < radialSegs; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const d = (r + 1) * cols + c;
      const e = d + 1;
      indices.push(a, b, d);
      indices.push(b, e, d);
    }
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.03,
    flatShading: true,
    side: THREE.DoubleSide
  });
  const mesh = new THREE.Mesh(geo, mat);
  return { mesh, geo, mat, baseY, peakHeight };
}

export function buildAlpineEnvironment(mats) {
  // Horizon-locked sky & seamless mountain massif ring (never tilts when slope pitches!)
  const horizonGroup = new THREE.Group();

  // Procedural gradient sky dome (switches cleanly between Blue Hour Night & Alpine Sunny Day)
  const skyGeo = new THREE.SphereGeometry(185, 36, 24);
  const skyUniforms = {
    uTopColor: { value: new THREE.Color(0x050b1c) },
    uMidColor: { value: new THREE.Color(0x102347) },
    uHorizonColor: { value: new THREE.Color(0x284776) },
    uGlowColor: { value: new THREE.Color(0xe07a52) },
    uNightMode: { value: 1.0 }
  };
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: skyUniforms,
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uGlowColor;
      uniform float uNightMode;
      varying vec3 vWorldDir;
      void main() {
        float h = clamp(vWorldDir.y, -0.25, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.04, 0.26, h));
        col = mix(col, uTopColor, smoothstep(0.22, 0.82, h));
        // Subtle alpine alpenglow band along uphill-east horizon (+X/-Z)
        float glowDir = max(0.0, dot(normalize(vec3(vWorldDir.x, 0.0, vWorldDir.z)), normalize(vec3(0.82, 0.0, -0.57))));
        float glowBand = exp(-abs(h - 0.05) * 11.0) * pow(glowDir, 2.5) * (0.55 * uNightMode + 0.14);
        col += uGlowColor * glowBand;
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  horizonGroup.add(skyDome);

  // Twinkling high-altitude alpine stars (visible in Blue Hour / Night mode)
  const starCount = 480;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = (i * 2.39996) % (Math.PI * 2);
    const phi = Math.acos(0.20 + ((i * 7919) % 1000) / 1000 * 0.78);
    const r = 168;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xdbeafe,
    size: 0.75,
    transparent: true,
    opacity: 0.80,
    depthWrite: false,
    fog: false
  });
  const stars = new THREE.Points(starGeo, starMat);
  horizonGroup.add(stars);

  // Seamless 360° Two-Layer Jagged Alpine Mountain Range (inner crags + outer towering glacier peaks)
  const innerRidge = buildMountainRingMesh(86, 124, -18, 46, 136, 7, 1.3, true);
  const outerMassif = buildMountainRingMesh(118, 174, -16, 74, 152, 8, 5.7, true);
  horizonGroup.add(innerRidge.mesh, outerMassif.mesh);

  // Distant Mountain Station (Bergstation) & Dimmed Piste Floodlights / Valley Lights on Horizon
  const distantLightsGroup = new THREE.Group();
  const stationBodyMat = new THREE.MeshStandardMaterial({ color: 0x1a2639, roughness: 0.85 });
  const warmWindowMat = new THREE.MeshBasicMaterial({ color: 0xffd18a });
  const floodlightGlowMat = new THREE.MeshBasicMaterial({ color: 0xcbe4ff });

  // Bergstation silhouette perched on a distant alpine shoulder
  const stationGroup = new THREE.Group();
  stationGroup.position.set(76, 19.5, -52);
  stationGroup.rotation.y = 0.55;
  const stMain = new THREE.Mesh(new THREE.BoxGeometry(8.5, 3.6, 5.0), stationBodyMat);
  stationGroup.add(stMain);
  const stRoof = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.5, 5.6), stationBodyMat);
  stRoof.position.y = 2.0;
  stationGroup.add(stRoof);
  // Warm glowing alpine station windows
  for (let w = -2; w <= 2; w++) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9), warmWindowMat);
    win.position.set(w * 1.55, 0.3, 2.54);
    stationGroup.add(win);
  }
  // Gondola terminal beacon
  const stBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff6b35 }));
  stBeacon.position.set(0, 3.4, 0);
  stationGroup.add(stBeacon);
  distantLightsGroup.add(stationGroup);

  // Distant dimmed piste floodlight masts along neighboring ridge
  const floodSpots = [
    [62, 6.2, -52], [54, 4.0, -58], [45, 2.2, -64], [35, 0.8, -68],
    [-46, -4.0, -64], [-56, -6.5, -58], [-64, -7.8, -48]
  ];
  for (const [fx, fy, fz] of floodSpots) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), floodlightGlowMat);
    lamp.position.set(fx, fy, fz);
    distantLightsGroup.add(lamp);
  }
  // Subtle warm village lights deep in the valley
  for (let i = 0; i < 18; i++) {
    const ang = 2.4 + (i / 18) * 1.9;
    const dist = 88 + (i % 4) * 7;
    const vLamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 6), warmWindowMat);
    vLamp.position.set(Math.cos(ang) * dist, -14.5 - (i % 3) * 1.6, Math.sin(ang) * dist);
    distantLightsGroup.add(vLamp);
  }
  horizonGroup.add(distantLightsGroup);

  // Slope-locked world group (tilts around Z by +slopeRad so +X climbs uphill!)
  const slopeGroup = new THREE.Group();

  // Wide, high-resolution snow piste plane with natural outer-edge roll-off into alpine fog (no hard slab!)
  const slopeLenX = 114.0;
  const slopeWidZ = 88.0;
  const snowGeo = new THREE.PlaneGeometry(slopeLenX, slopeWidZ, 224, 128);
  const posAttr = snowGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const lx = posAttr.getX(i); // local X
    const ly = posAttr.getY(i); // local Y (= -Z in slope coords)
    // Gently roll off outer boundaries beyond the ski piste corridor so there's never a floating slab edge
    const edgeZ = Math.max(0, (Math.abs(ly) - 20.0) / 24.0);
    const edgeX = Math.max(0, (Math.abs(lx) - 34.0) / 23.0);
    const drop = -(edgeZ * edgeZ * 6.5 + edgeX * edgeX * 5.0);
    // Natural outer alpine embankment contour outside the piste corridor
    const berm = edgeZ > 0 ? Math.sin(lx * 0.14 + ly * 0.22) * edgeZ * 1.4 : 0;
    posAttr.setZ(i, drop + berm);
  }
  posAttr.needsUpdate = true;
  snowGeo.computeVertexNormals();

  const snowMesh = new THREE.Mesh(snowGeo, mats.snowSlope);
  snowMesh.rotation.x = -Math.PI / 2;
  snowMesh.position.set(2.0, 0.0, 0.0);
  snowMesh.receiveShadow = true;
  slopeGroup.add(snowMesh);

  // Uphill Steel Winch Anchor Pylon (Deadman Anchor at x = +28 m)
  const anchorGroup = new THREE.Group();
  const ap = PB_SPECS.winch.anchorPoint;
  // Packed snow mound around anchor base
  const anchorMound = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.05, 0.26, 14), mats.snowWave);
  anchorMound.position.set(ap.x, 0.08, ap.z);
  anchorGroup.add(anchorMound);
  // Heavy yellow/black striped steel anchor post
  const pylonBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 1.45, 12), mats.sprocketYellow);
  pylonBase.position.set(ap.x, 0.68, ap.z);
  pylonBase.castShadow = true;
  anchorGroup.add(pylonBase);
  const pylonBand = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.285, 0.28, 12), mats.darkChassis);
  pylonBand.position.set(ap.x, 0.95, ap.z);
  anchorGroup.add(pylonBand);
  // Welded steel shackle lug & ring for taut winch cable
  const pylonRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.048, 10, 18), mats.darkChassis);
  pylonRing.position.set(ap.x - 0.18, ap.y, ap.z);
  pylonRing.rotation.y = Math.PI / 2;
  anchorGroup.add(pylonRing);
  const pylonCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.18, 12), mats.beaconAmber);
  pylonCap.position.set(ap.x, 1.48, ap.z);
  anchorGroup.add(pylonCap);
  tagPart(anchorGroup, 'winch_47t');
  slopeGroup.add(anchorGroup);

  // Realistic Proportioned Alpine Piste Edge Marker Poles (scrolling along z = ±11.2 m)
  const poleCount = 14;
  const poleSpacing = 6.2;
  const poles = [];
  const poleOrangeMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.42, metalness: 0.12 });
  const poleBlackMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55, metalness: 0.2 });
  const poleWhiteRefl = new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xcbd5e1, emissiveIntensity: 0.35, roughness: 0.25 });
  const poleDiscRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x7f1d1d, emissiveIntensity: 0.55, roughness: 0.35 });
  const poleDiscCenter = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });

  for (const side of [-1, 1]) {
    for (let i = 0; i < poleCount; i++) {
      const pole = new THREE.Group();
      // Packed snow collar at pole foot
      const snowFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.32, 0.16, 10), mats.snowWave);
      snowFoot.position.y = 0.05;
      pole.add(snowFoot);

      // Sturdy fiberglass/aluminum piste pole (2.35 m tall, 5.2 cm radius)
      const lowerStick = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.052, 1.55, 8), poleBlackMat);
      lowerStick.position.y = 0.78;
      lowerStick.castShadow = true;
      pole.add(lowerStick);

      const upperStick = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.85, 8), poleOrangeMat);
      upperStick.position.y = 1.95;
      pole.add(upperStick);

      // High-visibility white reflective band
      const reflBand = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.18, 8), poleWhiteRefl);
      reflBand.position.y = 1.62;
      pole.add(reflBand);

      // Round alpine piste marker sign (red outer ring + white center plate)
      const discOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.036, 16), poleDiscRed);
      discOuter.rotation.z = Math.PI / 2;
      discOuter.position.set(0.03, 2.08, 0);
      pole.add(discOuter);

      const discInner = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.042, 16), poleDiscCenter);
      discInner.rotation.z = Math.PI / 2;
      discInner.position.set(0.03, 2.08, 0);
      pole.add(discInner);

      const baseX = -38 + i * poleSpacing;
      pole.position.set(baseX, 0, side * 11.4);
      // Slight realistic alpine wind-tilt
      pole.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.025;
      slopeGroup.add(pole);
      poles.push({ mesh: pole, baseX });
    }
  }

  function update(telemetry, bladeKin, tillerKin, snowsatBlend, nightMode, elapsed) {
    const u = mats.snowSlope.userData.snowUniforms;
    if (u) {
      u.uScrollX.value = telemetry.snowScrollM;
      u.uBladeX.value = bladeKin.cuttingEdgeCenter.x;
      u.uFinisherX.value = tillerKin.finisherTrailingX;
      u.uFinisherHalfW.value = tillerKin.finisherHalfWidth;
      u.uTillerActive.value = tillerKin.active ? 1.0 : 0.0;
      u.uSlip.value = telemetry.slipRatio;
      u.uSnowsat.value = snowsatBlend;
      u.uNightMode.value = nightMode ? 1.0 : 0.0;
      u.uTime.value = elapsed;
    }

    // Scroll piste marker poles seamlessly backward as machine climbs uphill
    const span = poleCount * poleSpacing;
    const scrollMod = ((telemetry.snowScrollM % span) + span) % span;
    for (let i = 0; i < poles.length; i++) {
      let x = poles[i].baseX - scrollMod;
      if (x < -40) x += span;
      if (x > 46) x -= span;
      poles[i].mesh.position.x = x;
    }
  }

  function setLightingMode(isNight) {
    if (isNight) {
      skyUniforms.uTopColor.value.setHex(0x040a1a);
      skyUniforms.uMidColor.value.setHex(0x0f2347);
      skyUniforms.uHorizonColor.value.setHex(0x264472);
      skyUniforms.uGlowColor.value.setHex(0xe07a52);
      skyUniforms.uNightMode.value = 1.0;
      starMat.opacity = 0.82;
      distantLightsGroup.visible = true;
      innerRidge.mat.color.setHex(0x9ab8dc);
      outerMassif.mat.color.setHex(0x88aad4);
      mats.snowWave.color.setHex(0x6e8eb8);
    } else {
      skyUniforms.uTopColor.value.setHex(0x1d4ed8);
      skyUniforms.uMidColor.value.setHex(0x3b82f6);
      skyUniforms.uHorizonColor.value.setHex(0xbae6fd);
      skyUniforms.uGlowColor.value.setHex(0xfffbeb);
      skyUniforms.uNightMode.value = 0.0;
      starMat.opacity = 0.0;
      distantLightsGroup.visible = false;
      innerRidge.mat.color.setHex(0xd8e6f4);
      outerMassif.mat.color.setHex(0xe6f0fa);
      mats.snowWave.color.setHex(0xdce8f4);
    }
  }

  return {
    horizonGroup,
    slopeGroup,
    anchorGroup,
    update,
    setLightingMode
  };
}

// ============================================================================
// 2. TRACKED UNDERCARRIAGE (EXACT SPLINE GROUSERS, 13-TOOTH STERNRAD & BOGIES)
// ============================================================================
function createSprocketGeometry(pitchRadius, teethCount, width) {
  // Exact 2D gear profile whose tooth VALLEYS sit at angle k * (2*PI / teethCount)
  // so every aluminum grouser drops dead-center into a valley!
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teethCount;
  const rValley = pitchRadius - 0.042;
  const rTip = pitchRadius + 0.034;

  for (let k = 0; k < teethCount; k++) {
    const aValley = k * step;
    const aRise1 = aValley + step * 0.22;
    const aTip1 = aValley + step * 0.40;
    const aTip2 = aValley + step * 0.60;
    const aFall = aValley + step * 0.78;

    const p0x = Math.cos(aValley) * rValley, p0y = Math.sin(aValley) * rValley;
    if (k === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);
    shape.lineTo(Math.cos(aRise1) * rValley, Math.sin(aRise1) * rValley);
    shape.lineTo(Math.cos(aTip1) * rTip, Math.sin(aTip1) * rTip);
    shape.lineTo(Math.cos(aTip2) * rTip, Math.sin(aTip2) * rTip);
    shape.lineTo(Math.cos(aFall) * rValley, Math.sin(aFall) * rValley);
  }
  shape.closePath();

  // Weight-saving forged spoke cutouts inside the sprocket web!
  const holeCount = 5;
  for (let h = 0; h < holeCount; h++) {
    const ha = (h / holeCount) * Math.PI * 2;
    const hole = new THREE.Path();
    hole.absarc(Math.cos(ha) * (pitchRadius * 0.54), Math.sin(ha) * (pitchRadius * 0.54), 0.068, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.010,
    bevelSegments: 2
  });
  geo.translate(0, 0, -width * 0.5);
  return geo;
}

function createProfiledTireGeometry(radius, width) {
  // Beveled solid-rubber bogie wheel profile (authentic chamfered sidewall instead of sharp cylinder)
  const hw = width * 0.5;
  const rInner = radius * 0.54;
  const pts = [
    new THREE.Vector2(rInner, -hw),
    new THREE.Vector2(radius - 0.032, -hw),
    new THREE.Vector2(radius, -hw + 0.028),
    new THREE.Vector2(radius, hw - 0.028),
    new THREE.Vector2(radius - 0.032, hw),
    new THREE.Vector2(rInner, hw)
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.rotateX(Math.PI / 2);
  return geo;
}

function buildRubberBeltRibbon(loop, beltZOffsets, beltWidth, mat) {
  const group = new THREE.Group();
  const sampleCount = 128;
  const halfThick = 0.018;

  const positions = [];
  const normals = [];
  const indices = [];

  for (let i = 0; i <= sampleCount; i++) {
    const s = (i / sampleCount) * loop.totalLength;
    const pt = loop.sampleAt(s);
    const ox = pt.x + pt.nx * halfThick;
    const oy = pt.y + pt.ny * halfThick;
    const ix = pt.x - pt.nx * halfThick;
    const iy = pt.y - pt.ny * halfThick;

    const hw = beltWidth * 0.5;
    positions.push(
      ox, oy, -hw,
      ox, oy, hw,
      ix, iy, hw,
      ix, iy, -hw
    );
    normals.push(
      pt.nx, pt.ny, 0,
      pt.nx, pt.ny, 0,
      -pt.nx, -pt.ny, 0,
      -pt.nx, -pt.ny, 0
    );

    if (i < sampleCount) {
      const a = i * 4;
      const b = (i + 1) * 4;
      for (let f = 0; f < 4; f++) {
        const fNext = (f + 1) % 4;
        indices.push(a + f, b + f, b + fNext);
        indices.push(a + f, b + fNext, a + fNext);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  for (const zOff of beltZOffsets) {
    const m = new THREE.Mesh(geo, mat);
    m.position.z = zOff;
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  return group;
}

export function buildTrackedUndercarriage(mats) {
  const root = new THREE.Group();
  const t = PB_SPECS.tracks;
  const loop = TRACK_LOOP;

  // Authentic profiled X-Track / Kombi-Track aluminum grouser bar cross-section (flanged base + stepped cleat ridge)
  const grouserShape = new THREE.Shape();
  grouserShape.moveTo(-0.044, 0.0);
  grouserShape.lineTo(0.044, 0.0);
  grouserShape.lineTo(0.044, 0.014);
  grouserShape.lineTo(0.026, 0.022);
  grouserShape.lineTo(0.017, t.grouserHeight);
  grouserShape.lineTo(-0.017, t.grouserHeight);
  grouserShape.lineTo(-0.026, 0.022);
  grouserShape.lineTo(-0.044, 0.014);
  grouserShape.closePath();
  const grouserGeo = new THREE.ExtrudeGeometry(grouserShape, {
    depth: t.width,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.003,
    bevelSegments: 1
  });
  grouserGeo.translate(0, 0, -t.width * 0.5);

  // Serrated steel ice-claw teeth mounted on outer ridge of each grouser
  const spikeShape = new THREE.Shape();
  spikeShape.moveTo(-0.014, 0);
  spikeShape.lineTo(0.014, 0);
  spikeShape.lineTo(0.006, 0.024);
  spikeShape.lineTo(-0.006, 0.024);
  spikeShape.closePath();
  const spikeGeo = new THREE.ExtrudeGeometry(spikeShape, { depth: t.width * 0.78, bevelEnabled: false });
  spikeGeo.translate(0, t.grouserHeight - 0.002, -t.width * 0.39);

  // Forged yellow/black 13-tooth rear drive sprocket (Sternrad)
  const sprocketGeo = createSprocketGeometry(loop.sprocketRadius, t.sprocketTeeth, 0.22);
  const wheelTireGeo = createProfiledTireGeometry(t.roadWheelRadius, 0.22);
  const wheelRimGeo = new THREE.CylinderGeometry(t.roadWheelRadius * 0.56, t.roadWheelRadius * 0.56, 0.20, 20).rotateX(Math.PI / 2);
  const wheelHubCapGeo = new THREE.CylinderGeometry(t.roadWheelRadius * 0.24, t.roadWheelRadius * 0.27, 0.26, 14).rotateX(Math.PI / 2);
  const idlerTireGeo = createProfiledTireGeometry(t.idlerRadius, 0.24);
  const carrierGeo = new THREE.CylinderGeometry(t.carrierRollerRadius, t.carrierRollerRadius, 0.18, 16).rotateX(Math.PI / 2);

  const sides = [];
  const dummy = new THREE.Object3D();

  for (const sideSign of [-1, 1]) {
    const sideGroup = new THREE.Group();
    const cz = sideSign * t.centerZ;
    sideGroup.position.z = cz;

    // 4 heavy rubber reinforcement belts running around the exact track spline
    const belts = buildRubberBeltRibbon(loop, [-0.62, -0.22, 0.22, 0.62], 0.16, mats.rubberBelt);
    sideGroup.add(belts);

    // 60 Instanced Profiled Aluminum Grousers + Steel Ice Claws
    const grouserInst = new THREE.InstancedMesh(grouserGeo, mats.aluminumGrouser, t.numGrousers);
    grouserInst.castShadow = true;
    grouserInst.receiveShadow = true;
    const spikeInst = new THREE.InstancedMesh(spikeGeo, mats.steelSpike, t.numGrousers);
    spikeInst.castShadow = false;
    sideGroup.add(grouserInst);
    sideGroup.add(spikeInst);

    // Rear Forged Drive Sprocket (twin spoked toothed rings + planetary final drive drum + bolted hub)
    const sprocketGroup = new THREE.Group();
    sprocketGroup.position.set(t.sprocketCenter.x, t.sprocketCenter.y, 0);
    for (const ringZ of [-0.36, 0.36]) {
      const ring = new THREE.Mesh(sprocketGeo, mats.sprocketYellow);
      ring.position.z = ringZ;
      ring.castShadow = true;
      sprocketGroup.add(ring);
    }
    const hubDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.25, 0.96, 20).rotateX(Math.PI / 2),
      mats.darkChassis
    );
    sprocketGroup.add(hubDrum);
    const outerFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.20, 0.10, 16).rotateX(Math.PI / 2),
      mats.planetarySteel
    );
    outerFlange.position.z = sideSign * 0.50;
    sprocketGroup.add(outerFlange);
    // 8 High-contrast hex bolts for crisp rotation feedback
    for (let b = 0; b < 8; b++) {
      const ba = (b / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.08, 6).rotateX(Math.PI / 2), mats.aluminumGrouser);
      bolt.position.set(Math.cos(ba) * 0.15, Math.sin(ba) * 0.15, 0);
      sprocketGroup.add(bolt);
    }
    sideGroup.add(sprocketGroup);

    // Front Tensioner Idler Wheel (twin chamfered solid-rubber wheels + dish rims + tensioner yoke)
    const idlerGroup = new THREE.Group();
    idlerGroup.position.set(t.idlerCenter.x, t.idlerCenter.y, 0);
    for (const wz of [-0.34, 0.34]) {
      const tire = new THREE.Mesh(idlerTireGeo, mats.rubberBelt);
      tire.position.z = wz;
      tire.castShadow = true;
      idlerGroup.add(tire);
      const rim = new THREE.Mesh(wheelRimGeo, mats.sprocketYellow);
      rim.position.z = wz;
      idlerGroup.add(rim);
      const cap = new THREE.Mesh(wheelHubCapGeo, mats.darkChassis);
      cap.position.z = wz;
      idlerGroup.add(cap);
    }
    const idlerAxle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 1.12, 14).rotateX(Math.PI / 2),
      mats.darkChassis
    );
    idlerGroup.add(idlerAxle);
    sideGroup.add(idlerGroup);

    // 5 Cleanly Modeled Sprung Road Wheels + Angled Torsion Swing Arms & Hubs
    const roadWheels = [];
    const wheelY = t.beltY + t.roadWheelRadius;
    for (let wIdx = 0; wIdx < t.roadWheelX.length; wIdx++) {
      const wx = t.roadWheelX[wIdx];
      const bogieGroup = new THREE.Group();
      bogieGroup.position.set(wx, wheelY, 0);

      const spinGroup = new THREE.Group();
      for (const wz of [-0.34, 0.34]) {
        const tire = new THREE.Mesh(wheelTireGeo, mats.rubberBelt);
        tire.position.z = wz;
        tire.castShadow = true;
        spinGroup.add(tire);

        const rim = new THREE.Mesh(wheelRimGeo, mats.darkChassis);
        rim.position.z = wz;
        spinGroup.add(rim);

        const hubCap = new THREE.Mesh(wheelHubCapGeo, mats.sprocketYellow);
        hubCap.position.z = wz;
        spinGroup.add(hubCap);

        // 4 Radial lug bolts on outer face so wheel spin is crisp & mechanical
        for (let lb = 0; lb < 4; lb++) {
          const la = (lb / 4) * Math.PI * 2;
          const lug = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 6).rotateX(Math.PI / 2), mats.aluminumGrouser);
          lug.position.set(Math.cos(la) * 0.125, Math.sin(la) * 0.125, wz);
          spinGroup.add(lug);
        }
      }
      // Road wheel center axle
      const rwAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.86, 12).rotateX(Math.PI / 2), mats.darkChassis);
      spinGroup.add(rwAxle);
      bogieGroup.add(spinGroup);

      // Sculpted trailing torsion swing arm connecting wheel hub to chassis torsion-bar housing
      const armLen = t.centerZ - PB_SPECS.chassis.frameHalfWidth + 0.08;
      const swingArm = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.12, armLen),
        mats.darkChassis
      );
      swingArm.position.set(0.10, 0.08, -sideSign * (armLen * 0.5));
      swingArm.rotation.z = -0.22;
      bogieGroup.add(swingArm);

      // Cylindrical torsion pivot housing at chassis inner end
      const pivotDrum = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.095, 0.24, 12).rotateX(Math.PI / 2),
        mats.planetarySteel
      );
      pivotDrum.position.set(0.18, 0.14, -sideSign * (armLen - 0.06));
      bogieGroup.add(pivotDrum);

      // Compact hydraulic damper strut above wheel hub
      const damper = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.036, 0.24, 8),
        mats.chromeRod
      );
      damper.position.set(0.02, 0.20, -sideSign * 0.18);
      damper.rotation.z = 0.25;
      bogieGroup.add(damper);

      sideGroup.add(bogieGroup);
      roadWheels.push({ bogieGroup, spinGroup, baseY: wheelY, phase: wIdx * 1.15 + (sideSign > 0 ? 0.5 : 0) });
    }

    // 2 Upper Carrier Rollers supporting top track belt
    const carrierRollers = [];
    for (const cp of t.carrierRollerPos) {
      const cg = new THREE.Group();
      cg.position.set(cp.x, cp.y, 0);
      for (const wz of [-0.34, 0.34]) {
        const roller = new THREE.Mesh(carrierGeo, mats.rubberBelt);
        roller.position.z = wz;
        cg.add(roller);
        const cHub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.20, 10).rotateX(Math.PI / 2), mats.sprocketYellow);
        cHub.position.z = wz;
        cg.add(cHub);
      }
      sideGroup.add(cg);
      carrierRollers.push(cg);
    }

    // Heavy matte-steel longitudinal undercarriage track-guide beam (Bogie-Rahmen) with gussets
    const guideBeam = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.16, 0.24), mats.darkChassis);
    guideBeam.position.set(-0.08, 0.56, 0);
    guideBeam.castShadow = true;
    sideGroup.add(guideBeam);

    // Front hydraulic track tensioner cylinder (chrome rod + heavy barrel)
    const tensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.42, 12).rotateZ(Math.PI / 2), mats.cylBarrel);
    tensBarrel.position.set(1.52, 0.56, 0);
    sideGroup.add(tensBarrel);
    const tensCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.52, 12).rotateZ(Math.PI / 2), mats.chromeRod);
    tensCyl.position.set(1.90, 0.56, 0);
    sideGroup.add(tensCyl);

    tagPart(sideGroup, 'tracks_undercarriage');
    root.add(sideGroup);

    sides.push({
      sideSign,
      grouserInst,
      spikeInst,
      sprocketGroup,
      idlerGroup,
      roadWheels,
      carrierRollers
    });
  }

  function update(telemetry, elapsed) {
    const offsets = [telemetry.trackOffsetLeftM, telemetry.trackOffsetRightM];
    const speedMag = Math.abs(telemetry.groundSpeedMs);
    const bounceAmp = Math.min(0.016, 0.004 + speedMag * 0.002 + telemetry.slipRatio * 0.012);

    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const side = sides[sIdx];
      const offset = offsets[sIdx];

      // 1. Place all 60 aluminum grousers + steel spikes cleanly along exact closed spline!
      for (let i = 0; i < loop.numGrousers; i++) {
        const sPos = i * loop.grouserPitch + offset;
        const pt = loop.sampleAt(sPos);
        dummy.position.set(pt.x, pt.y, 0);
        // Align local +Y with outward normal (nx, ny) and local +X with tangent (tx, ty)
        // Since tangent = (cos a, sin a) and outward normal = (-sin a, cos a), Z-rotation by atan2(ty, tx) aligns BOTH!
        dummy.rotation.set(0, 0, Math.atan2(pt.ty, pt.tx));
        dummy.updateMatrix();
        side.grouserInst.setMatrixAt(i, dummy.matrix);
        side.spikeInst.setMatrixAt(i, dummy.matrix);
      }
      side.grouserInst.instanceMatrix.needsUpdate = true;
      side.spikeInst.instanceMatrix.needsUpdate = true;

      // 2. Rotate forged yellow 13-tooth drive sprocket with EXACT grouser-tooth mesh phase!
      side.sprocketGroup.rotation.z = loop.getSprocketAngle(offset);

      // 3. Rotate front idler & carrier rollers synchronously
      side.idlerGroup.rotation.z = -offset / t.idlerRadius;
      for (const cr of side.carrierRollers) {
        cr.rotation.z = -offset / t.carrierRollerRadius;
      }

      // 4. Rotate 5 road wheels synchronously + gentle dynamic suspension articulation
      for (const rw of side.roadWheels) {
        rw.spinGroup.rotation.z = -offset / t.roadWheelRadius;
        const bounce = Math.sin(elapsed * (5.5 + speedMag * 2.2) + rw.phase) * bounceAmp;
        rw.bogieGroup.position.y = rw.baseY + bounce;
      }
    }
  }

  return { root, update };
}

// ============================================================================
// 3. CHASSIS SPINE & MAN D3876 HYDROSTATIC X-RAY INTERNALS
// ============================================================================
function buildHydraulicTube(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const geo = new THREE.TubeGeometry(curve, 28, radius, 8, false);
  const mesh = new THREE.Mesh(geo, mat);
  return { mesh, curve };
}

export function buildChassisAndHydraulics(mats) {
  const root = new THREE.Group();
  const c = PB_SPECS.chassis;
  const t = PB_SPECS.tracks;

  // Central welded chassis backbone tub (between left & right tracks)
  const spineGroup = new THREE.Group();
  const spineFrame = new THREE.Mesh(
    new THREE.BoxGeometry(c.frameMaxX - c.frameMinX, 0.56, c.frameHalfWidth * 2),
    mats.darkChassis
  );
  spineFrame.position.set((c.frameMaxX + c.frameMinX) * 0.5, 0.72, 0);
  spineFrame.castShadow = true;
  spineFrame.receiveShadow = true;
  spineGroup.add(spineFrame);

  // Heavy front & rear axle cross-tubes connecting chassis to rear planetary hubs & front hitch
  const rearAxleHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, t.centerZ * 2, 16).rotateX(Math.PI / 2),
    mats.darkChassis
  );
  rearAxleHousing.position.set(t.sprocketCenter.x, t.sprocketCenter.y, 0);
  spineGroup.add(rearAxleHousing);

  const frontNosePlate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.78, 0.92), mats.darkChassis);
  frontNosePlate.position.set(2.12, 0.84, 0);
  spineGroup.add(frontNosePlate);

  tagPart(spineGroup, 'hydrostatic_drive');
  root.add(spineGroup);

  // =========================================================================
  // INTERNAL POWERTRAIN & CLOSED-LOOP HYDROSTATIC HYDRAULICS (X-Ray Showcase!)
  // =========================================================================
  const internalsGroup = new THREE.Group();

  // A. MAN D3876 6-Cylinder Inline Diesel Engine (15.2 L, 540 PS / 400 kW, 2,500 Nm)
  const engineGroup = new THREE.Group();
  engineGroup.position.set(c.engineCenter.x, c.engineCenter.y, c.engineCenter.z);

  // Crankcase / Engine Block
  const block = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.54, 0.58), mats.engineBlock);
  block.castShadow = true;
  engineGroup.add(block);

  // Oil pan
  const oilPan = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.16, 0.46), mats.darkChassis);
  oilPan.position.y = -0.34;
  engineGroup.add(oilPan);

  // 6 Individual Cylinder Heads & Valve Cover along X
  const valveCover = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.16, 0.44), mats.engineValveCover);
  valveCover.position.y = 0.34;
  engineGroup.add(valveCover);
  for (let cyl = 0; cyl < 6; cyl++) {
    const cx = -0.52 + cyl * 0.208;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.086, 0.22, 12), mats.aluminumGrouser);
    head.position.set(cx, 0.26, 0);
    engineGroup.add(head);
    // Exhaust manifold runner per cylinder
    const runner = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.22, 8).rotateX(Math.PI / 2), mats.cylBarrel);
    runner.position.set(cx, 0.22, -0.34);
    engineGroup.add(runner);
  }

  // Heavy Turbocharger on port side (-Z)
  const turboComp = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.05, 10, 16), mats.aluminumGrouser);
  turboComp.position.set(-0.22, 0.22, -0.44);
  turboComp.rotation.y = Math.PI / 2;
  engineGroup.add(turboComp);
  const turboTurb = new THREE.Mesh(new THREE.TorusGeometry(0.10, 0.045, 10, 16), mats.engineBlock);
  turboTurb.position.set(-0.34, 0.22, -0.44);
  turboTurb.rotation.y = Math.PI / 2;
  engineGroup.add(turboTurb);

  // Animated Cooling Fan & Serpentine Belt Pulleys at Rear of Engine (-X)
  const fanGroup = new THREE.Group();
  fanGroup.position.set(-0.76, 0.06, 0);
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12).rotateZ(Math.PI / 2), mats.sprocketYellow);
  fanGroup.add(fanHub);
  for (let b = 0; b < 7; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.28, 0.08), mats.darkChassis);
    const a = (b / 7) * Math.PI * 2;
    blade.position.set(0, Math.cos(a) * 0.18, Math.sin(a) * 0.18);
    blade.rotation.set(a, 0.35, 0);
    fanGroup.add(blade);
  }
  engineGroup.add(fanGroup);

  // Intercooler / Hydraulic Oil Radiator Core behind fan
  const radiator = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.92), mats.louverBlack);
  radiator.position.set(-0.92, 0.08, 0);
  engineGroup.add(radiator);

  tagPart(engineGroup, 'hydrostatic_drive');
  internalsGroup.add(engineGroup);

  // B. Splitter Gearbox (Verteilergetriebe) & Axial-Piston Variable Displacement Pump Bank
  const pumpBank = new THREE.Group();
  pumpBank.position.set(c.splitterCenter.x, c.splitterCenter.y, 0);
  const splitterBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.44, 0.68), mats.planetarySteel);
  pumpBank.add(splitterBox);

  // 4 Axial-Piston Variable Pumps (Left Drive, Right Drive, Tiller, Winch/Blade)
  const pumpOffsets = [
    { x: 0.30, y: 0.08, z: -0.22, r: 0.115, l: 0.34 }, // Left Track Drive Pump (450 bar)
    { x: 0.30, y: 0.08, z: 0.22, r: 0.115, l: 0.34 },  // Right Track Drive Pump (450 bar)
    { x: 0.28, y: -0.14, z: -0.18, r: 0.095, l: 0.30 }, // AlpinFlexFräse Pump
    { x: 0.28, y: -0.14, z: 0.18, r: 0.095, l: 0.30 }   // 4.7-t Winch & Blade Pump
  ];
  for (const po of pumpOffsets) {
    const pMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(po.r, po.r * 1.06, po.l, 14).rotateZ(Math.PI / 2),
      mats.pumpGold
    );
    pMesh.position.set(po.x, po.y, po.z);
    pumpBank.add(pMesh);
    const endCap = new THREE.Mesh(
      new THREE.CylinderGeometry(po.r * 0.75, po.r * 0.75, 0.06, 12).rotateZ(Math.PI / 2),
      mats.darkChassis
    );
    endCap.position.set(po.x + po.l * 0.52, po.y, po.z);
    pumpBank.add(endCap);
  }
  tagPart(pumpBank, 'hydrostatic_drive');
  internalsGroup.add(pumpBank);

  // C. Rear Hydrostatic Motors + Planetary Final Drives inside both rear Sternrad hubs!
  for (const sideSign of [-1, 1]) {
    const motorGroup = new THREE.Group();
    motorGroup.position.set(t.sprocketCenter.x, t.sprocketCenter.y, sideSign * (t.centerZ - 0.38));
    const hydroMotor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.18, 0.36, 14).rotateX(Math.PI / 2),
      mats.pumpGold
    );
    motorGroup.add(hydroMotor);
    const planetary = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.28, 16).rotateX(Math.PI / 2),
      mats.planetarySteel
    );
    planetary.position.z = sideSign * 0.28;
    motorGroup.add(planetary);
    tagPart(motorGroup, 'hydrostatic_drive');
    internalsGroup.add(motorGroup);
  }

  // D. Color-Coded Animated Pulsing Hydraulic Circuits!
  const circuits = [];
  const addCircuit = (id, pts, radius, mat, pulseColorHex, speedSign = 1) => {
    const { mesh, curve } = buildHydraulicTube(pts, radius, mat);
    mesh.userData.partId = 'hydrostatic_drive';
    internalsGroup.add(mesh);

    // Animated glowing flow-pulse spheres riding along the hydraulic circuit!
    const pulseCount = 7;
    const pulseMat = new THREE.MeshBasicMaterial({ color: pulseColorHex });
    const pulseGeo = new THREE.SphereGeometry(radius * 1.55, 8, 8);
    const pulses = [];
    for (let i = 0; i < pulseCount; i++) {
      const pm = new THREE.Mesh(pulseGeo, pulseMat);
      internalsGroup.add(pm);
      pulses.push({ mesh: pm, phase: i / pulseCount });
    }
    circuits.push({ id, curve, mesh, pulses, speedSign });
  };

  // Left Track High-Pressure Supply (450 bar, Deep Red-Orange)
  addCircuit('driveLeftHigh', [
    [0.12, 1.00, -0.22], [-0.45, 0.88, -0.42], [-1.35, 0.66, -0.52], [-2.05, 0.54, -0.78], [-2.26, 0.48, -0.94]
  ], 0.032, mats.hydroHighPressure, 0xffedd5, 1);
  // Left Track Low-Pressure Return (25 bar, Cyan-Blue)
  addCircuit('driveLeftLow', [
    [-2.26, 0.40, -0.88], [-1.95, 0.46, -0.66], [-1.25, 0.56, -0.44], [-0.42, 0.72, -0.36], [0.06, 0.88, -0.26]
  ], 0.026, mats.hydroLowReturn, 0xbae6fd, 1);

  // Right Track High-Pressure Supply (450 bar, Deep Red-Orange)
  addCircuit('driveRightHigh', [
    [0.12, 1.00, 0.22], [-0.45, 0.88, 0.42], [-1.35, 0.66, 0.52], [-2.05, 0.54, 0.78], [-2.26, 0.48, 0.94]
  ], 0.032, mats.hydroHighPressure, 0xffedd5, 1);
  // Right Track Low-Pressure Return (25 bar, Cyan-Blue)
  addCircuit('driveRightLow', [
    [-2.26, 0.40, 0.88], [-1.95, 0.46, 0.66], [-1.25, 0.56, 0.44], [-0.42, 0.72, 0.36], [0.06, 0.88, 0.26]
  ], 0.026, mats.hydroLowReturn, 0xbae6fd, 1);

  // AlpinFlexFräse High-Pressure Circuit (Amber/Gold)
  addCircuit('tillerHigh', [
    [0.10, 0.78, -0.18], [-0.85, 0.64, -0.24], [-1.85, 0.62, -0.22], [-2.42, 0.68, -0.18], [-3.05, 0.42, -0.14]
  ], 0.028, mats.hydroTillerLine, 0xfef08a, 1);

  // 4.7-t Active Winch Circuit (Violet/Magenta up into roof turret!)
  addCircuit('winchHigh', [
    [0.10, 0.78, 0.18], [-0.35, 0.96, 0.24], [-0.72, 1.32, 0.14], [-0.92, 1.72, 0.0]
  ], 0.026, mats.hydroWinchLine, 0xf5d0fe, 1);

  // 12-Way Blade Front Hydraulic Manifold Circuit
  addCircuit('bladeHigh', [
    [0.18, 0.82, 0.0], [0.85, 0.78, 0.0], [1.65, 0.76, 0.0], [2.22, 0.68, 0.0]
  ], 0.026, mats.hydroHighPressure, 0xfed7aa, 1);

  root.add(internalsGroup);

  const tmpVec = new THREE.Vector3();

  function update(telemetry, xrayActive, elapsed) {
    fanGroup.rotation.x = telemetry.engineFanAngleRad;
    internalsGroup.visible = xrayActive;
    spineFrame.material = xrayActive ? mats.xrayShell : mats.darkChassis;
    spineFrame.castShadow = !xrayActive;

    if (!xrayActive) return;

    // Pulse emissive intensity with actual hydraulic bar pressures!
    const pDriveNorm = telemetry.pressuresBar.drive / PB_SPECS.identity.maxHydraulicPressureBar;
    const pTillerNorm = telemetry.pressuresBar.tiller / 400;
    const pWinchNorm = telemetry.pressuresBar.winch / 400;
    mats.hydroHighPressure.emissiveIntensity = 1.0 + pDriveNorm * 2.2;
    mats.hydroTillerLine.emissiveIntensity = 0.7 + pTillerNorm * 2.2;
    mats.hydroWinchLine.emissiveIntensity = 0.6 + pWinchNorm * 2.1;

    for (const circ of circuits) {
      let flowRate = 0.35;
      if (circ.id.startsWith('drive')) {
        flowRate = 0.20 + Math.abs(telemetry.trackSpeedLeftMs) * 0.26 + pDriveNorm * 0.35;
      } else if (circ.id === 'tillerHigh') {
        flowRate = telemetry.tillerRpm > 0 ? (0.45 + pTillerNorm * 0.75) : 0.06;
      } else if (circ.id === 'winchHigh') {
        flowRate = telemetry.winchForceKN > 0.2 ? (0.35 + pWinchNorm * 0.65) : 0.05;
      } else if (circ.id === 'bladeHigh') {
        flowRate = 0.22 + (telemetry.pressuresBar.blade / 260) * 0.45;
      }

      for (const p of circ.pulses) {
        const u = ((p.phase + elapsed * flowRate * circ.speedSign) % 1 + 1) % 1;
        circ.curve.getPointAt(u, tmpVec);
        p.mesh.position.copy(tmpVec);
      }
    }
  }

  return { root, internalsGroup, update };
}
