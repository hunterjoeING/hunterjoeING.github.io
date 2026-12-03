import { quality } from './bb-quality.js';
import * as THREE from 'three';
import { tenderLettering, shield } from './bb-lettering.js';
import { createBoilerBlackMaps, createGraphiteMaps, createBrushedSteelMaps, createTrackMaps, createCoalBedTexture, createNumberboardTexture, createCabDecalTexture, createChalkBigBoyTexture, createSoftPuffTexture } from './bb-textures.js';

export function createBigBoyMaterials() {
  const boilerMaps = createBoilerBlackMaps();
  const graphiteMaps = createGraphiteMaps();
  const steelMaps = createBrushedSteelMaps();
  const trackMaps = createTrackMaps();
  const coalMaps = createCoalBedTexture();

  const mats = {
    lettering: tenderLettering(), shield: shield(),
    coal: new THREE.MeshStandardMaterial({ color: 0x202021, roughness: .84, metalness: .16, flatShading: true }),
    ruby: new THREE.MeshStandardMaterial({ color: 0x671e19, emissive: 0x46100b, roughness: .25 }),
    boilerBlack: new THREE.MeshPhysicalMaterial({
      clearcoat: 0.18, clearcoatRoughness: 0.4,
      color: 0xffffff,
      map: boilerMaps.map,
      roughnessMap: boilerMaps.roughnessMap,
      bumpMap: boilerMaps.bumpMap,
      bumpScale: 0.0015,
      metalness: 0.22,
      roughness: 0.97,
      side: THREE.DoubleSide
    }),
    boilerInterior: new THREE.MeshStandardMaterial({
      color: 0x262c34,
      roughness: 0.62,
      metalness: 0.48,
      side: THREE.DoubleSide
    }),
    smokeboxGraphite: new THREE.MeshStandardMaterial({
      color: 0xacafb1,
      map: graphiteMaps.map,
      roughnessMap: graphiteMaps.roughnessMap,
      bumpMap: graphiteMaps.bumpMap,
      bumpScale: 0.00055,
      metalness: 0.30,
      roughness: 0.88,
      side: THREE.DoubleSide
    }),
    castSteel: new THREE.MeshStandardMaterial({
      color: 0x34373a,
      roughnessMap: boilerMaps.roughnessMap,
      bumpMap: boilerMaps.bumpMap,
      bumpScale: 0.0007,
      metalness: 0.38,
      roughness: 0.90
    }),
    castSteelDark: new THREE.MeshStandardMaterial({
      color: 0x232628,
      metalness: 0.55,
      roughness: 0.58
    }),
    polishedSteel: new THREE.MeshStandardMaterial({
      color: 0x898786,
      map: steelMaps.map,
      roughnessMap: steelMaps.roughnessMap,
      bumpMap: steelMaps.bumpMap,
      bumpScale: 0.0007,
      metalness: 0.71,
      roughness: 0.82
    }),
    rodFluteDark: new THREE.MeshStandardMaterial({
      color: 0x474747,
      metalness: 0.82,
      roughness: 0.38
    }),
    wheelTireSteel: new THREE.MeshStandardMaterial({
      color: 0x424449,
      map: steelMaps.map,
      metalness: 0.65,
      roughness: 0.47
    }),
    wheelWhitewall: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.05,
      roughness: 0.72
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xd8a848,
      metalness: 0.88,
      roughness: 0.26
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xc87448,
      metalness: 0.86,
      roughness: 0.28
    }),
    cutSectionRed: new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      metalness: 0.25,
      roughness: 0.42,
      side: THREE.DoubleSide
    }),
    cutSectionSteel: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.78,
      roughness: 0.28,
      side: THREE.DoubleSide
    }),
    cylinderLiner: new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.86,
      roughness: 0.24,
      side: THREE.DoubleSide
    }),
    pistonSteel: new THREE.MeshStandardMaterial({
      color: 0xdbe3ec,
      metalness: 0.9,
      roughness: 0.22
    }),
    pistonRingBrass: new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.85,
      roughness: 0.28
    }),
    fireTubeSteel: new THREE.MeshStandardMaterial({
      color: 0x8b6f5c,
      metalness: 0.72,
      roughness: 0.44
    }),
    superheaterPipe: new THREE.MeshStandardMaterial({
      color: 0xe05a2b,
      emissive: new THREE.Color(0x991b1b),
      emissiveIntensity: 0.42,
      metalness: 0.65,
      roughness: 0.34
    }),
    brickArch: new THREE.MeshStandardMaterial({
      color: 0x8a4a2c,
      roughness: 0.85,
      metalness: 0.05
    }),
    coalBed: new THREE.MeshStandardMaterial({
      map: coalMaps.map,
      emissive: new THREE.Color(0xff5a00),
      emissiveMap: coalMaps.emissiveMap,
      emissiveIntensity: 2.2,
      roughness: 0.9,
      metalness: 0.05
    }),
    boilerWater: new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      emissive: new THREE.Color(0x0369a1),
      emissiveIntensity: 0.32,
      roughness: 0.14,
      metalness: 0.08,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      side: THREE.DoubleSide
    }),
    liveSteamGlow: new THREE.MeshStandardMaterial({
      color: 0xff3b1f,
      emissive: new THREE.Color(0xff2a0a),
      emissiveIntensity: 1.45,
      roughness: 0.3,
      metalness: 0.1,
      transparent: true,
      opacity: 0.68,
      depthWrite: false
    }),
    exhaustSteamGlow: new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: new THREE.Color(0x94a3b8),
      emissiveIntensity: 0.35,
      roughness: 0.6,
      metalness: 0.0,
      transparent: true,
      opacity: 0.44,
      depthWrite: false
    }),
    markerGlass: new THREE.MeshStandardMaterial({color:0x536e66, emissive:0xc2ffe3, emissiveIntensity:0, roughness:.15}),
    headlightGlass: new THREE.MeshStandardMaterial({
      color: 0xf1dfae,
      emissive: new THREE.Color(0xffdfa0),
      emissiveIntensity: 0.37,
      roughness: 0.1,
      metalness: 0.1
    }),
    numberboard: new THREE.MeshStandardMaterial({
      map: createNumberboardTexture(),
      emissive: new THREE.Color(0xffe8b0),
      emissiveMap: createNumberboardTexture(),
      emissiveIntensity: 0.18,
      roughness: 0.25
    }),
    cabDecal: new THREE.MeshStandardMaterial({
      map: createCabDecalTexture(),
      transparent: true,
      alphaTest: 0.05,
      roughness: 0.35,
      metalness: 0.25,
      depthWrite: false
    }),
    chalkDecal: new THREE.MeshStandardMaterial({
      map: createChalkBigBoyTexture(),
      transparent: true,
      alphaTest: 0.04,
      roughness: 0.85,
      metalness: 0.05,
      depthWrite: false
    }),
    cabWindowGlass: new THREE.MeshPhysicalMaterial({
      color: 0x2d4146,
      roughness: 0.11,
      metalness: 0.08,
      ior: 1.52,
      specularIntensity: 1.0,
      transparent: true,
      opacity: 0.54, depthWrite: false
    }),
    sleeperWood: new THREE.MeshLambertMaterial({ map: trackMaps.woodMap }),
    ballast: new THREE.MeshLambertMaterial({ map: trackMaps.ballastMap }),
    railWebRust: new THREE.MeshStandardMaterial({
      color: 0x33231b,
      roughness: 0.78,
      metalness: 0.45
    }),
    railHeadSteel: new THREE.MeshStandardMaterial({
      color: 0xdbe4ee,
      map: steelMaps.map,
      metalness: 0.94,
      roughness: 0.18
    }),
    xrayShell: new THREE.MeshPhysicalMaterial({
      color: 0x64748b,
      roughness: 0.35,
      metalness: 0.15,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: THREE.DoubleSide
    }),
    smokeSpriteTex: createSoftPuffTexture('smoke'),
    sparkSpriteTex: createSoftPuffTexture('spark')
  };


  // At phone resolution these submillimetre relief maps are subpixel.
  // Keep the paint grain, steel grain, roughness and environment reflections.
  if (quality.low) {
    mats.boilerBlack.clearcoat = 0;
    for (const mat of [mats.boilerBlack, mats.smokeboxGraphite, mats.castSteel, mats.polishedSteel])
      mat.bumpMap = null;
  }
  for (const lens of [mats.markerGlass, mats.headlightGlass, mats.cabWindowGlass]) lens.userData.shadowSurface = 'glass';
  for (const decal of [mats.lettering, mats.cabDecal, mats.chalkDecal]) decal.userData.shadowSurface = 'decal';
  return mats;
}
