// Multi-part 3D Podracer Model, Crackling Turbine Energy Bolts, Dynamic Cable Tethers & Pooled Particles
// Axes convention in local pod space: +X = Right, +Y = Up, -Z = Forward.

import * as THREE from 'three';
import { getPodTextures } from './pod-textures.js?v=0.2.0';

import { CableHarness, tailFairing, plasmaSkin, batchRigidParts } from './pod-details.js?v=0.2.0';

const BOLT_SEGMENTS = 22;


import { PodWear, bendPlate, hingedPlate, dentedShell, ignitionAt } from './pod-wear.js?v=0.2.0&r=6';
import { DAMAGE, turbineDamage } from './pod-damage.js?v=0.2.0';

export class PodracerModel {
  constructor() {
    const tex = getPodTextures();

    this.root = new THREE.Group();
    this.turbinesGroup = new THREE.Group();
    this.cockpitGroup = new THREE.Group();
    this.root.add(this.turbinesGroup, this.cockpitGroup);

    // Shared PBR materials
    this.hullMat = new THREE.MeshStandardMaterial({
      color: 0xccc0a4,
      map: tex.metalAlbedo,
      roughnessMap: tex.metalRoughness,
      metalness: 0.78,
      roughness: 0.32
    });

    this.darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: tex.metalAlbedo,
      metalness: 0.85,
      roughness: 0.42
    });

    this.accentMat = new THREE.MeshStandardMaterial({
      color: 0xd65a32,
      metalness: 0.45,
      roughness: 0.28
    });

    this.cobaltTrimMat = new THREE.MeshStandardMaterial({
      color: 0x217a82,
      metalness: 0.55,
      roughness: 0.26
    });

    this.canopyMat = new THREE.MeshPhysicalMaterial({
      clearcoat: 1, clearcoatRoughness: 0.08,
      color: 0x285461,
      metalness: 0.48,
      roughness: 0.1,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.35
    });

    this.nozzleGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.95,
      roughness: 0.25,
      metalness: 0.15
    });

    this.flameOuterMat = plasmaSkin(false);
    this.flameCoreMat = plasmaSkin(true);

    this.loosePlateMat = this.accentMat.clone();
    this.loosePlateMat.side = THREE.DoubleSide;
    this.nozzleMats = [this.nozzleGlowMat, this.nozzleGlowMat.clone()];
    this.wear = new PodWear([this.hullMat, this.accentMat, this.darkMetalMat, this.cobaltTrimMat, this.loosePlateMat]);
    this.dentedShells = [];
    this.bentPanels = [];
    this.spinners = [];
    this.flameCones = [];
    this.flameCores = [];
    this.vanes = [];
    this.turbineAnchors = [];
    this.cockpitAnchors = [];

    this._buildTurbine(-1);
    this._buildTurbine(1);
    this._buildEnergyBolts();
    this._buildCockpit();
    this.harness = new CableHarness(this);
    tailFairing(this);
    batchRigidParts(this.cockpitGroup);
    this._boltTimer = 0;
  }

  _buildTurbine(side) {
    // side: -1 = left, +1 = right
    const turb = new THREE.Group();
    turb.position.set(side * 1.42, 0.86, -2.15);
    this.turbinesGroup.add(turb);

    // Main cylindrical nacelle aligned along Z
    const bodyGeo = new THREE.CylinderGeometry(0.42, 0.38, 2.3, 18);
    bodyGeo.rotateX(Math.PI / 2);
    dentedShell(bodyGeo, side);
    const body = new THREE.Mesh(bodyGeo, this.hullMat);
    body.castShadow = true;
    body.receiveShadow = true;

    // Forward tapered intake cowl (-Z)
    const cowlGeo = new THREE.CylinderGeometry(0.46, 0.43, 0.56, 18, 1, true);
    cowlGeo.rotateX(Math.PI / 2);
    const cowl = new THREE.Mesh(cowlGeo, this.accentMat);
    cowl.position.z = -1.28;
    cowl.castShadow = true;
    turb.add(cowl);

    // Cowl inner dark throat
    const throatGeo = new THREE.CylinderGeometry(0.39, 0.35, 0.52, 16);
    throatGeo.rotateX(Math.PI / 2);
    const throat = new THREE.Mesh(throatGeo, this.darkMetalMat);
    throat.position.z = -1.12;
    turb.add(throat);

    // Intake lip ring
    const lipGeo = new THREE.TorusGeometry(0.45, 0.045, 10, 22);
    const lip = new THREE.Mesh(lipGeo, this.cobaltTrimMat);
    lip.position.z = -1.55;
    turb.add(lip);

    // Rotating intake spinner + 6 fan blades
    const spinner = new THREE.Group();
    spinner.position.z = -1.51;
    const coneGeo = new THREE.ConeGeometry(0.16, 0.42, 12);
    coneGeo.rotateX(-Math.PI / 2); // Tip points forward (-Z)
    const cone = new THREE.Mesh(coneGeo, this.accentMat);
    spinner.add(cone);

    const bladeGeo = new THREE.BoxGeometry(0.36, 0.075, 0.024);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bladeWrap = new THREE.Group();
      bladeWrap.rotation.z = a;
      const blade = new THREE.Mesh(bladeGeo, this.hullMat);
      blade.position.x = 0.21;
      blade.rotation.x = 0.48;
      bladeWrap.add(blade);
      spinner.add(bladeWrap);
    }
    turb.add(spinner);
    this.spinners.push(spinner);

    // Cooling fins (Kühlrippen) around mid-nacelle
    const finRingGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.05, 18);
    finRingGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 5; i++) {
      const fin = new THREE.Mesh(finRingGeo, this.darkMetalMat);
      fin.position.z = -0.42 + i * 0.22;
      turb.add(fin);
    }

    // Curved ceramic armour panels leave the exposed heat exchanger visible.
    const panelGeo = new THREE.CylinderGeometry(.49, .47, 1.22, 16, 1, true, .12, 2.45);
    panelGeo.rotateX(Math.PI / 2);
    const lowerPanel = new THREE.Mesh(panelGeo, this.accentMat);
    lowerPanel.rotation.z = side > 0 ? 3.35 : 3.75;
    lowerPanel.position.z = -.13;
    lowerPanel.castShadow = true;
    turb.add(lowerPanel);
    const loosePanel = hingedPlate(this.loosePlateMat, side);

    // Longitudinal radiator ribs on top & outer flank
    const ribGeo = new THREE.BoxGeometry(0.06, 0.11, 1.35);
    const topRib = new THREE.Mesh(ribGeo, this.cobaltTrimMat);
    topRib.position.set(0, 0.44, 0.05);
    turb.add(topRib);

    // Three angled stabilizer vanes (flare out near intake)
    const vaneGeo = new THREE.BoxGeometry(0.04, 0.54, 0.42);
    [0.5, 2.6, 4.4].forEach((ang) => {
      const pivot = new THREE.Group();
      pivot.position.set(0, 0, -0.78);
      pivot.rotation.z = side > 0 ? ang : -ang;
      const vane = new THREE.Mesh(vaneGeo, this.accentMat);
      vane.position.y = 0.56;
      vane.rotation.x = -0.22;
      vane.castShadow = true;
      pivot.add(vane);
      turb.add(pivot);
      this.vanes.push({ pivot, baseRotX: 0 });
    });

    // Inner Energy Binder Prong extending forward to carry crackling arc
    const prongGeo = new THREE.CylinderGeometry(0.035, 0.055, 0.58, 8);
    prongGeo.rotateX(-Math.PI / 2);
    const prong = new THREE.Mesh(prongGeo, this.darkMetalMat);
    prong.position.set(-side * 0.36, 0, -1.62);
    prong.rotation.y = side * 0.38;
    turb.add(prong);

    const tipGeo = new THREE.SphereGeometry(0.068, 10, 10);
    const glow = this.nozzleMats[side > 0 ? 1 : 0];
    const tip = new THREE.Mesh(tipGeo, glow);
    tip.position.set(-side * 0.46, 0, -1.88);
    turb.add(tip);

    // Rear exhaust nozzle (+Z)
    const nozzleGeo = new THREE.CylinderGeometry(0.32, 0.40, 0.44, 16);
    nozzleGeo.rotateX(Math.PI / 2);
    const nozzle = new THREE.Mesh(nozzleGeo, this.darkMetalMat);
    nozzle.position.z = 1.25;
    turb.add(nozzle);

    const glowDiscGeo = new THREE.CircleGeometry(0.28, 16);
    const glowDisc = new THREE.Mesh(glowDiscGeo, glow);
    glowDisc.position.z = 1.475;
    turb.add(glowDisc);

    // Outer & Core Plasma Exhaust Flames pointing +Z
    const flameGeo = new THREE.ConeGeometry(0.30, 1.85, 14, 1, true);
    flameGeo.translate(0, 0.925, 0);
    flameGeo.rotateX(Math.PI / 2); // Base at z=0, tip extends toward +Z
    const flameOuter = new THREE.Mesh(flameGeo, side < 0 ? this.flameOuterMat : this.flameOuterMat.clone());
    flameOuter.position.z = 1.46;
    turb.add(flameOuter);
    this.flameCones.push(flameOuter);

    const coreGeo = new THREE.ConeGeometry(0.16, 1.15, 12);
    coreGeo.translate(0, 0.575, 0);
    coreGeo.rotateX(Math.PI / 2);
    const flameCore = new THREE.Mesh(coreGeo, side < 0 ? this.flameCoreMat : this.flameCoreMat.clone());
    flameCore.position.z = 1.46;
    turb.add(flameCore);
    this.flameCores.push(flameCore);

    // Rear anchor for tether cable to cockpit
    const anchor = new THREE.Object3D();
    anchor.position.set(-side * 0.18, -0.08, 1.05);
    turb.add(anchor);
    this.turbineAnchors.push(anchor);
    batchRigidParts(spinner, true);
    batchRigidParts(turb);
    turb.add(body, loosePanel);
    this.dentedShells.push(body);
    this.bentPanels.push(loosePanel);
  }

  _buildEnergyBolts() {
    // Two pre-allocated crackling energy lines arcing between left and right binder tips
    this.boltPositionsA = new Float32Array((BOLT_SEGMENTS + 1) * 3);
    this.boltPositionsB = new Float32Array((BOLT_SEGMENTS + 1) * 3);

    const geoA = new THREE.BufferGeometry();
    geoA.setAttribute('position', new THREE.BufferAttribute(this.boltPositionsA, 3));
    const matA = new THREE.LineBasicMaterial({
      color: new THREE.Color(1.4, 2.2, 2.8),
      transparent: true,
      opacity: 0.95,
      toneMapped: false
    });
    this.boltLineA = new THREE.Line(geoA, matA);
    this.turbinesGroup.add(this.boltLineA);

    const geoB = new THREE.BufferGeometry();
    geoB.setAttribute('position', new THREE.BufferAttribute(this.boltPositionsB, 3));
    const matB = new THREE.LineBasicMaterial({
      color: new THREE.Color(1.9, 1.1, 2.6),
      transparent: true,
      opacity: 0.82,
      toneMapped: false
    });
    this.boltLineB = new THREE.Line(geoB, matB);
    this.turbinesGroup.add(this.boltLineB);

    this._regenerateBolts(0);
  }

  _regenerateBolts(boostLevel) {
    // Prong tips in turbinesGroup space: x = ±0.96, y = 0.86, z = -4.03
    const startX = -0.96;
    const endX = 0.96;
    const baseY = 0.86;
    const baseZ = -4.03;
    const amp = 0.11 + boostLevel * 0.14;

    for (let i = 0; i <= BOLT_SEGMENTS; i++) {
      const t = i / BOLT_SEGMENTS;
      const envelope = Math.sin(t * Math.PI);
      const x = startX + (endX - startX) * t;

      const idx = i * 3;
      this.boltPositionsA[idx] = x;
      this.boltPositionsA[idx + 1] = baseY + (Math.random() - 0.5) * amp * 2 * envelope;
      this.boltPositionsA[idx + 2] = baseZ + (Math.random() - 0.5) * amp * 2 * envelope;

      this.boltPositionsB[idx] = x;
      this.boltPositionsB[idx + 1] = baseY + (Math.random() - 0.5) * amp * 2.4 * envelope;
      this.boltPositionsB[idx + 2] = baseZ + (Math.random() - 0.5) * amp * 2.4 * envelope;
    }
    this.boltLineA.geometry.attributes.position.needsUpdate = true;
    this.boltLineB.geometry.attributes.position.needsUpdate = true;

    // Color shifts brighter gold-cyan on boost
    this.boltLineB.material.color.setRGB(
      1.7 + boostLevel * 0.9,
      1.0 + boostLevel * 1.1,
      2.4 - boostLevel * 0.7
    );
  }

  _buildCockpit() {
    this.cockpitGroup.position.set(0, 0.72, 1.55);

    // Main fuselage pod
    const hullGeo = new THREE.CylinderGeometry(0.42, 0.52, 2.05, 16);
    hullGeo.rotateX(Math.PI / 2);
    const hull = new THREE.Mesh(hullGeo, this.hullMat);
    hull.scale.set(1.12, 0.86, 1);
    hull.castShadow = true;
    hull.receiveShadow = true;
    this.cockpitGroup.add(hull);

    // Sleek tapered nose cone (-Z)
    const noseGeo = new THREE.ConeGeometry(0.42, 0.92, 16);
    noseGeo.rotateX(-Math.PI / 2);
    const nose = new THREE.Mesh(noseGeo, this.accentMat);
    nose.position.z = -1.46;
    nose.scale.set(1.12, 0.84, 1);
    nose.castShadow = true;
    this.cockpitGroup.add(nose);

    // Glossy cockpit canopy
    const canopyGeo = new THREE.SphereGeometry(0.36, 16, 12);
    const canopy = new THREE.Mesh(canopyGeo, this.canopyMat);
    canopy.scale.set(0.95, 0.72, 2.15);
    canopy.position.set(0, 0.28, -0.05);
    this.cockpitGroup.add(canopy);

    // Side air pods & tail fins
    const finGeo = new THREE.BoxGeometry(0.06, 0.52, 0.72);
    [-1, 1].forEach((side) => {
      const podGeo = new THREE.BoxGeometry(0.28, 0.24, 1.15);
      const sidePod = new THREE.Mesh(podGeo, this.cobaltTrimMat);
      sidePod.position.set(side * 0.52, -0.04, 0.24);
      sidePod.castShadow = true;
      this.cockpitGroup.add(sidePod);

      const tailFin = new THREE.Mesh(finGeo, this.accentMat);
      tailFin.position.set(side * 0.44, 0.34, 0.74);
      tailFin.rotation.z = -side * 0.34;
      tailFin.rotation.x = -0.22;
      tailFin.castShadow = true;
      this.cockpitGroup.add(tailFin);

      const anchor = new THREE.Object3D();
      anchor.position.set(side * 0.28, 0.0, -1.05);
      this.cockpitGroup.add(anchor);
      this.cockpitAnchors.push(anchor);
    });

    // Rear repulsor vent glow
    const ventGeo = new THREE.BoxGeometry(0.48, 0.14, 0.14);
    const vent = new THREE.Mesh(ventGeo, this.nozzleGlowMat);
    vent.position.set(0, 0.02, 1.04);
    this.cockpitGroup.add(vent);
  }

  updateVisuals(dt, timeSec, state) {
    const {
      steerInput,
      lateralVel,
      speedRatio,
      boostLevel,
      invulnTimer,
      hitWobble
    } = state;

    // Hover bobbing (multi-frequency levitation)
    const turbBob = Math.sin(timeSec * 5.2) * 0.065 + Math.sin(timeSec * 11.4) * 0.02;
    const podBob = Math.sin(timeSec * 5.2 - 0.85) * 0.055 + Math.cos(timeSec * 9.8) * 0.018;

    // Dynamic banking & yaw lead: front turbines bank first, cockpit follows with lag
    const targetTurbRoll = -steerInput * 0.44 - lateralVel * 0.012;
    const targetPodRoll = -steerInput * 0.30 - lateralVel * 0.016;
    const targetTurbYaw = -steerInput * 0.14;
    const targetPodYaw = -steerInput * 0.07 + lateralVel * 0.005;

    const lerpT = Math.min(1, dt * 11);
    const lerpP = Math.min(1, dt * 6.5);

    this.turbinesGroup.position.y = turbBob;
    this.turbinesGroup.rotation.z += (targetTurbRoll - this.turbinesGroup.rotation.z) * lerpT;
    this.turbinesGroup.rotation.y += (targetTurbYaw - this.turbinesGroup.rotation.y) * lerpT;
    this.turbinesGroup.rotation.x = -boostLevel * 0.035 + Math.sin(timeSec * 24) * hitWobble * 0.10;

    this.cockpitGroup.position.y = 0.72 + podBob;
    this.cockpitGroup.position.x += (-steerInput * 0.14 - this.cockpitGroup.position.x) * lerpP;
    this.cockpitGroup.rotation.z += (targetPodRoll - this.cockpitGroup.rotation.z) * lerpP;
    this.cockpitGroup.rotation.y += (targetPodYaw - this.cockpitGroup.rotation.y) * lerpP;
    this.cockpitGroup.rotation.x = -boostLevel * 0.025;

    // Intake fan rotation
    const spinRate = (14 + speedRatio * 24 + boostLevel * 20) * dt;
    this.spinners[0].rotation.z += spinRate;
    this.spinners[1].rotation.z -= spinRate;

    // Stabilizer vane micro-flare during turns/boost
    for (let i = 0; i < this.vanes.length; i++) {
      this.vanes[i].pivot.rotation.x = boostLevel * 0.12 + Math.abs(steerInput) * 0.15;
    }

    // Engine flame scale & restrained glow intensity
    const flamePulse = 0.94 + Math.sin(timeSec * 44) * 0.06 + Math.cos(timeSec * 31) * 0.04;
    const flameLen = (0.92 + speedRatio * 0.45 + boostLevel * 0.94) * flamePulse;
    const flameRad = 0.78 + boostLevel * 0.22;
    const hull = state.hull ?? 0;
    const critical = hull >= DAMAGE.critical;
    for (let i = 0; i < 2; i++) {
      const side = i ? 1 : -1;
      const damage = turbineDamage(state, side);
      const sputter = state.damagePreview && damage >= DAMAGE.critical
        ? (side < 0 ? .065 : .54)
        : ignitionAt(damage, side, timeSec);
      const outer = this.flameCones[i], core = this.flameCores[i];
      outer.scale.set(flameRad, flameRad, flameLen*sputter);
      core.scale.set(flameRad*.92, flameRad*.92, flameLen*.92*sputter);
      for (let j = 0; j < 2; j++) {
        const u = (j ? core : outer).material.uniforms;
        u.boost.value = boostLevel;
        u.clock.value = timeSec;
        u.wear.value = damage;
        u.ignition.value = sputter;
      }
      bendPlate(this.bentPanels[i], damage, side, timeSec);
      this.dentedShells[i].morphTargetInfluences[0] = damage < DAMAGE.bent ? 0 : Math.min(1, .31 + damage * .82);
      const glow = this.nozzleMats[i];
      const hotWear = damage >= DAMAGE.critical ? 1 - sputter : 0;
      glow.emissive.setRGB(.042 + .87 * hotWear, .50 - .26 * hotWear, 1 - .87 * hotWear);
      glow.emissiveIntensity = (.80 + boostLevel * .75) * (.045 + .955 * sputter);
    }

    this._boltTimer += dt;
    if (this._boltTimer >= (critical ? .019 + .06*Math.abs(Math.sin(timeSec*12.8)) : .026)) {
      this._boltTimer = 0;
      this._regenerateBolts(boostLevel + (critical ? .5*Math.abs(Math.cos(timeSec*47)) : 0));
    }

    // Update flexible tethers between cockpit & turbines
    this.harness.update(timeSec);
    this.wear.update(this.root, state);

    // Invulnerability blink after collision
    if (invulnTimer > 0) {
      this.root.visible = invulnTimer < .38 || Math.floor(invulnTimer * 16) % 2 === 0;
    } else {
      this.root.visible = true;
    }
  }
}
