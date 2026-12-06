// Grumman F-14D Super Tomcat – External GLB Airframe Loader, Pivot Rig & Local-Clipping Cutaway / X-Ray Controller
// 3D Model Source: FlightGear FGAddon F-14B Tomcat (Alexis Bory, Enrique Laso, Richard Harrison, Nikolai V. Chr.) – GNU GPLv2+

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DEG2RAD } from './f14-specs.js';

export const F14_GLB_CONFIG = Object.freeze({
  modelUrl: './assets/models/f14_tomcat.glb?v=0.2.0',
  baseSweepDeg: 20,
  requiredNodes: Object.freeze([
    'Fuselage_Exterior',
    'Radome',
    'Canopy_Frame',
    'Canopy_Glass',
    'WingPivot_Right',
    'WingPivot_Left',
    'StabilatorPivot_Right',
    'StabilatorPivot_Left',
    'RudderPivot_Right',
    'RudderPivot_Left',
    'AirbrakeUpperPivot',
    'AirbrakeLowerPivot',
    'HookPivot'
  ]),
  attribution: Object.freeze({
    title: 'Grumman F-14B Tomcat (VF-103 Jolly Rogers)',
    authors: 'Alexis Bory, Enrique Laso, Richard Harrison, Nikolai V. Chr.',
    source: 'FlightGear FGAddon / Zaretto fg-aircraft',
    sourceUrl: 'https://github.com/Zaretto/fg-aircraft/tree/master/aircraft/f-14b',
    license: 'GNU GPLv2+'
  })
});

const RUDDER_AXIS_LEFT = new THREE.Vector3(1.328, -2.388, -0.212).normalize();
const RUDDER_AXIS_RIGHT = new THREE.Vector3(1.328, -2.388, 0.212).normalize();

/**
 * Loads the local normalized & rigged f14_tomcat.glb, binds all movable surfaces
 * (variable-sweep wings, tailerons, canted rudders, beaver-tail airbrakes, arrestor hook),
 * and manages Normal PBR, Fresnel X-Ray, Three.js Local-Clipping Cutaway, and Skeleton modes.
 */
export function createGlbAirframeController(mats, { onLoaded, onError } = {}) {
  const root = new THREE.Group();
  root.name = 'glbAirframeRoot';
  root.visible = false;

  // Clipping planes applied EXCLUSIVELY to GLB exterior materials (never to internal F110/WingBox/Radar!)
  const singleCutPlanes = [
    new THREE.Plane(new THREE.Vector3(0, 0, -1), -0.22),  // Clip starboard & center wing-box bay (z > -0.22), keep port nacelle/fin intact!
    new THREE.Plane(new THREE.Vector3(1, 0, 0), -3.22),   // Clip aft of cockpit x < +3.22
    new THREE.Plane(new THREE.Vector3(0, -1, 0), -0.68)   // Keep lower belly keel intact (clip y > -0.68)
  ];
  const dualCutPlanes = [
    new THREE.Plane(new THREE.Vector3(1, 0, 0), -3.22),   // Clip aft of cockpit x < +3.22
    new THREE.Plane(new THREE.Vector3(0, -1, 0), -0.28)   // Open upper dorsal spine & both nacelles (clip y > -0.28)
  ];
  const radomeCutPlanes = [
    new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.02)    // Slice starboard half of nose radome to reveal APG-71 radar
  ];

  let loaded = false;
  let glbScene = null;
  let currentMode = 'exterior';
  let currentDual = false;
  let currentHookAngle = 0;

  const rig = {
    wingRight: null,
    wingLeft: null,
    stabRight: null,
    stabLeft: null,
    rudderRight: null,
    rudderLeft: null,
    airbrakeUpper: null,
    airbrakeLower: null,
    hook: null
  };

  // Categorized mesh entries: { mesh, normalMat, category }
  // category: 'fuselage' | 'radome' | 'wing' | 'unclipped' | 'glass'
  const meshEntries = [];

  function classifyBranch(nodeName) {
    if (nodeName === 'Radome') return 'radome';
    if (nodeName === 'Canopy_Glass') return 'glass';
    if (nodeName === 'WingPivot_Right' || nodeName === 'WingPivot_Left') return 'wing';
    if (
      nodeName === 'Canopy_Frame' ||
      nodeName === 'AirbrakeUpperPivot' ||
      nodeName === 'AirbrakeLowerPivot' ||
      nodeName === 'HookPivot' ||
      nodeName === 'StabilatorPivot_Right' ||
      nodeName === 'StabilatorPivot_Left' ||
      nodeName === 'RudderPivot_Left'
    ) {
      return 'unclipped';
    }
    return 'fuselage'; // Fuselage_Exterior & RudderPivot_Right clip cleanly together in Cutaway
  }

  function applyCurrentViewMode() {
    if (!loaded || !glbScene) return;

    const isCut = currentMode === 'cutaway';
    const isXray = currentMode === 'xray';
    const isSkeleton = currentMode === 'skeleton';

    root.visible = !isSkeleton;
    if (isSkeleton) return;

    const xrayMat = mats.xrayShellFresnel || mats.xrayShell;

    for (const entry of meshEntries) {
      const { mesh, normalMat, category } = entry;

      if (isXray) {
        mesh.material = xrayMat;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        continue;
      }

      // Restore Normal PBR or Glass material
      mesh.material = normalMat;
      mesh.castShadow = category !== 'glass';
      mesh.receiveShadow = category !== 'glass';

      if (category === 'fuselage') {
        if (isCut) {
          normalMat.clippingPlanes = currentDual ? dualCutPlanes : singleCutPlanes;
          normalMat.clipIntersection = true;
          normalMat.clipShadows = true;
        } else {
          normalMat.clippingPlanes = [];
          normalMat.clipIntersection = false;
          normalMat.clipShadows = false;
        }
        normalMat.needsUpdate = true;
      } else if (category === 'radome') {
        if (isCut) {
          normalMat.clippingPlanes = radomeCutPlanes;
          normalMat.clipIntersection = false;
          normalMat.clipShadows = true;
        } else {
          normalMat.clippingPlanes = [];
          normalMat.clipIntersection = false;
          normalMat.clipShadows = false;
        }
        normalMat.needsUpdate = true;
      } else if (category === 'unclipped' && mesh.userData.isPortRudder) {
        // In dual cutaway, port fin is clipped above y = -0.28 so clip port rudder cleanly with it
        if (isCut && currentDual) {
          normalMat.clippingPlanes = dualCutPlanes;
          normalMat.clipIntersection = true;
          normalMat.clipShadows = true;
        } else {
          normalMat.clippingPlanes = [];
          normalMat.clipIntersection = false;
          normalMat.clipShadows = false;
        }
        normalMat.needsUpdate = true;
      }
    }
  }

  function bindScene(sceneObj) {
    glbScene = sceneObj;

    rig.wingRight = sceneObj.getObjectByName('WingPivot_Right') || null;
    rig.wingLeft = sceneObj.getObjectByName('WingPivot_Left') || null;
    rig.stabRight = sceneObj.getObjectByName('StabilatorPivot_Right') || null;
    rig.stabLeft = sceneObj.getObjectByName('StabilatorPivot_Left') || null;
    rig.rudderRight = sceneObj.getObjectByName('RudderPivot_Right') || null;
    rig.rudderLeft = sceneObj.getObjectByName('RudderPivot_Left') || null;
    rig.airbrakeUpper = sceneObj.getObjectByName('AirbrakeUpperPivot') || null;
    rig.airbrakeLower = sceneObj.getObjectByName('AirbrakeLowerPivot') || null;
    rig.hook = sceneObj.getObjectByName('HookPivot') || null;

    // Walk top-level named branches so every mesh gets an isolated material instance per category
    const rootNode = sceneObj.getObjectByName('F14_Root') || sceneObj;
    const categoryMatCache = new Map();

    const visitBranch = (branchNode, category, isPortRudder = false) => {
      branchNode.traverse((child) => {
        if (!child.isMesh) return;
        child.userData.isPortRudder = isPortRudder;

        let normalMat;
        if (category === 'glass') {
          normalMat = mats.canopyGlass;
        } else {
          const origMat = Array.isArray(child.material) ? child.material[0] : child.material;
          const cacheKey = `${category}_${isPortRudder ? 'pr_' : ''}${origMat.uuid}`;
          if (categoryMatCache.has(cacheKey)) {
            normalMat = categoryMatCache.get(cacheKey);
          } else {
            normalMat = origMat.clone();
            normalMat.side = THREE.DoubleSide;
            normalMat.transparent = false;
            normalMat.opacity = 1.0;
            normalMat.depthWrite = true;
            if (normalMat.map) {
              normalMat.map.anisotropy = 8;
              normalMat.map.colorSpace = THREE.SRGBColorSpace;
            }
            // Calibrate authentic matte-satin US Navy tactical paint finish
            if (normalMat.roughness !== undefined && category !== 'glass') {
              normalMat.roughness = Math.max(normalMat.roughness, 0.56);
            }
            normalMat.envMapIntensity = 0.85;
            categoryMatCache.set(cacheKey, normalMat);
          }
        }

        child.material = normalMat;
        child.castShadow = category !== 'glass';
        child.receiveShadow = category !== 'glass';
        meshEntries.push({ mesh: child, normalMat, category });
      });
    };

    for (const child of rootNode.children) {
      const cat = classifyBranch(child.name);
      visitBranch(child, cat, child.name === 'RudderPivot_Left');
    }

    root.add(sceneObj);
    loaded = true;
    applyCurrentViewMode();
  }

  // Trigger asynchronous GLB load in browser environment (safe no-op in Node.js unit tests)
  let loadPromise = Promise.resolve(false);
  if (typeof window !== 'undefined' && typeof fetch !== 'undefined') {
    const loader = new GLTFLoader();
    loadPromise = new Promise((resolve) => {
      loader.load(
        F14_GLB_CONFIG.modelUrl,
        (gltf) => {
          bindScene(gltf.scene);
          onLoaded?.(gltf.scene, rig);
          resolve(true);
        },
        undefined,
        (err) => {
          console.warn('[F14] GLB airframe could not be loaded; falling back to procedural hull:', err);
          onError?.(err);
          resolve(false);
        }
      );
    });
  }

  function update(telemetry, dt, elapsedTime) {
    if (!loaded) return;

    // 1. Variable-sweep wings around exact Wing-Glove pivots (20° base -> 68° supersonic -> 75° carrier oversweep)
    const sweepDeltaRad = (telemetry.sweepDeg - F14_GLB_CONFIG.baseSweepDeg) * DEG2RAD;
    if (rig.wingRight) rig.wingRight.rotation.y = -sweepDeltaRad;
    if (rig.wingLeft) rig.wingLeft.rotation.y = +sweepDeltaRad;

    // 2. All-moving tailerons (Stabilators)
    if (rig.stabRight) rig.stabRight.rotation.z = telemetry.taileronRad;
    if (rig.stabLeft) rig.stabLeft.rotation.z = telemetry.taileronRad;

    // 3. Canted twin vertical rudders (exact FlightGear tilted hinge axis!)
    const rudderAngle = telemetry.engineOff ? 0 : Math.sin(elapsedTime * 0.7) * 0.06;
    if (rig.rudderLeft) rig.rudderLeft.quaternion.setFromAxisAngle(RUDDER_AXIS_LEFT, rudderAngle);
    if (rig.rudderRight) rig.rudderRight.quaternion.setFromAxisAngle(RUDDER_AXIS_RIGHT, rudderAngle);

    // 4. Upper & lower Beaver-Tail airbrakes
    const abAngle = (telemetry.airbrake || 0) * 46 * DEG2RAD;
    if (rig.airbrakeUpper) rig.airbrakeUpper.rotation.z = -abAngle;
    if (rig.airbrakeLower) rig.airbrakeLower.rotation.z = abAngle;

    // 5. Carrier arrestor hook (damped 0° stowed -> 38° deployed downward)
    const targetHook = telemetry.hookDown ? 38 * DEG2RAD : 0;
    currentHookAngle += (targetHook - currentHookAngle) * Math.min(1, (dt || 0.016) * 6.0);
    if (rig.hook) rig.hook.rotation.z = currentHookAngle;
  }

  function setViewMode(mode, dualCutaway = false) {
    currentMode = mode;
    currentDual = Boolean(dualCutaway);
    applyCurrentViewMode();
  }

  function syncTheme(isDark) {
    const xray = mats.xrayShellFresnel;
    if (!xray || !xray.uniforms) return;
    if (isDark) {
      xray.uniforms.uBaseColor.value.setHex(0x6482a3);
      xray.uniforms.uRimColor.value.setHex(0x93d5ff);
      xray.uniforms.uBaseOpacity.value = 0.11;
      xray.uniforms.uRimOpacity.value = 0.58;
    } else {
      xray.uniforms.uBaseColor.value.setHex(0x284364);
      xray.uniforms.uRimColor.value.setHex(0x0284c7);
      xray.uniforms.uBaseOpacity.value = 0.13;
      xray.uniforms.uRimOpacity.value = 0.56;
    }
  }

  return {
    group: root,
    rig,
    isLoaded: () => loaded,
    ready: loadPromise,
    update,
    setViewMode,
    syncTheme
  };
}
