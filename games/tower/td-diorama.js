// 2.5D Citadel Diorama Builder for Bastion 3D Tower Defense v0.2.0
// Builds per-biome architectural fortress walls, multi-tier terrain, sky dome, hero Spawn Gatehouse,
// multi-tier Bastion Keep, and interactive 3D Energietor on forked maps.

import * as THREE from 'three';
import { COLS, ROWS } from './td-data.js';
import { getTDTextures, makeSkyTexture } from './td-textures.js';

const bx = (x) => x - COLS * 0.5;
const bz = (y) => y - ROWS * 0.5;

export const BIOME_PALETTES = {
  citadel: {
    light: {
      skyTop: '#7cb5ec', skyMid: '#c2dcf5', skyHorizon: '#e8eff8',
      fog: 0xdce6f3, basin: 0xc2d0e2, rock: 0x94a3b8, wall: 0x64748b,
      accent: 0x0284c7, moat: 0xffffff, moatEmissive: 0x0369a1, moatGlow: 0.20,
      sun: 0xfff8ed, sunInt: 1.95, hemiTop: 0xffffff, hemiBot: 0x94a3b8, hemiInt: 0.92
    },
    dark: {
      skyTop: '#030712', skyMid: '#0d1b36', skyHorizon: '#1d355c',
      fog: 0x0e1c36, basin: 0x0d172e, rock: 0x263a5c, wall: 0x354b72,
      accent: 0x38bdf8, moat: 0xffffff, moatEmissive: 0x0284c7, moatGlow: 0.35,
      sun: 0xdbeafe, sunInt: 1.85, hemiTop: 0x93c5fd, hemiBot: 0x1e293b, hemiInt: 0.92
    }
  },
  glacier: {
    light: {
      skyTop: '#6ec4eb', skyMid: '#bde6f8', skyHorizon: '#eef8fe',
      fog: 0xdff2fb, basin: 0xc6e4f2, rock: 0x8eb8d0, wall: 0x648ca6,
      accent: 0x06b6d4, moat: 0xffffff, moatEmissive: 0x22d3ee, moatGlow: 0.25,
      sun: 0xf4fbff, sunInt: 1.95, hemiTop: 0xf0f9ff, hemiBot: 0x7dd3fc, hemiInt: 0.96
    },
    dark: {
      skyTop: '#020b14', skyMid: '#0a2b42', skyHorizon: '#164e6e',
      fog: 0x0b2538, basin: 0x0a2133, rock: 0x1e4a66, wall: 0x2b5f7d,
      accent: 0x67e8f9, moat: 0xffffff, moatEmissive: 0x0891b2, moatGlow: 0.42,
      sun: 0xe0f7ff, sunInt: 1.80, hemiTop: 0x7dd3fc, hemiBot: 0x0c4a6e, hemiInt: 0.95
    }
  },
  foundry: {
    light: {
      skyTop: '#8fa0b3', skyMid: '#cfc4ba', skyHorizon: '#ebe0d5',
      fog: 0xe3d8cc, basin: 0xb0a196, rock: 0x786a65, wall: 0x574c4c,
      accent: 0xea580c, moat: 0xffffff, moatEmissive: 0xc2410c, moatGlow: 0.55,
      sun: 0xffedd5, sunInt: 1.90, hemiTop: 0xfff7ed, hemiBot: 0x9a3412, hemiInt: 0.88
    },
    dark: {
      skyTop: '#0c060c', skyMid: '#2a131c', skyHorizon: '#4e201e',
      fog: 0x241216, basin: 0x1d0f13, rock: 0x3f2930, wall: 0x52363d,
      accent: 0xf97316, moat: 0xffffff, moatEmissive: 0xea580c, moatGlow: 0.85,
      sun: 0xffedd5, sunInt: 1.82, hemiTop: 0xfdba74, hemiBot: 0x5c2212, hemiInt: 0.90
    }
  },
  canyon: {
    light: {
      skyTop: '#6aa4db', skyMid: '#d4c8b8', skyHorizon: '#f2dec2',
      fog: 0xebdac2, basin: 0xd6b58f, rock: 0xb0724c, wall: 0x8a5b3e,
      accent: 0xd97706, moat: 0xffffff, moatEmissive: 0x78350f, moatGlow: 0.15,
      sun: 0xfff4d6, sunInt: 2.05, hemiTop: 0xfffbeb, hemiBot: 0xb45309, hemiInt: 0.90
    },
    dark: {
      skyTop: '#0b0812', skyMid: '#2c1b26', skyHorizon: '#563123',
      fog: 0x261817, basin: 0x241610, rock: 0x5c3626, wall: 0x6e4431,
      accent: 0xf59e0b, moat: 0xffffff, moatEmissive: 0x92400e, moatGlow: 0.35,
      sun: 0xfef3c7, sunInt: 1.82, hemiTop: 0xfcd34d, hemiBot: 0x452212, hemiInt: 0.88
    }
  }
};

export class TDDiorama {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.aoGroup = new THREE.Group();
    this.scene.add(this.root);

    this.skyMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(52, 24, 16), this.skyMat);
    this.skyDome.renderOrder = -10;
    this.scene.add(this.skyDome);

    this._skyCache = new Map();
    this.biome = 'citadel';
    this.isLight = true;
    this.aoEnabled = true;

    this.spawnGate = null;
    this.bastionCore = null;
    this.energyGate = null;
    this.animatedBeacons = [];
    this.moatMat = null;
    this._currentMaterials = {};
  }

  _getSkyTexture(biome, isLight) {
    const key = `${biome}_${isLight ? 'L' : 'D'}`;
    if (this._skyCache.has(key)) return this._skyCache.get(key);
    const pal = (BIOME_PALETTES[biome] || BIOME_PALETTES.citadel)[isLight ? 'light' : 'dark'];
    const tex = makeSkyTexture(pal.skyTop, pal.skyMid, pal.skyHorizon, !isLight);
    this._skyCache.set(key, tex);
    return tex;
  }

  disposeGroup() {
    while (this.root.children.length > 0) {
      const ch = this.root.children[0];
      this.root.remove(ch);
      ch.traverse((obj) => {
        if (obj.geometry && typeof obj.geometry.dispose === 'function') obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => { if (m && !m.userData?.keep && typeof m.dispose === 'function') m.dispose(); });
        }
      });
    }
    this.aoGroup = new THREE.Group();
    this.aoGroup.visible = this.aoEnabled;
    this.root.add(this.aoGroup);
    this.spawnGate = null;
    this.bastionCore = null;
    this.energyGate = null;
    this.animatedBeacons = [];
    this.moatMat = null;
    this._currentMaterials = {};
  }

  setAoEnabled(enabled) {
    this.aoEnabled = !!enabled;
    if (this.aoGroup) this.aoGroup.visible = this.aoEnabled;
  }

  applyThemeAndBiome(biome, isLight) {
    this.biome = BIOME_PALETTES[biome] ? biome : 'citadel';
    this.isLight = !!isLight;
    const pal = BIOME_PALETTES[this.biome][this.isLight ? 'light' : 'dark'];

    this.skyMat.map = this._getSkyTexture(this.biome, this.isLight);
    this.skyMat.needsUpdate = true;
    this.scene.background = new THREE.Color(pal.fog);
    this.scene.fog = new THREE.FogExp2(pal.fog, this.isLight ? 0.013 : 0.0155);

    const m = this._currentMaterials;
    if (m.basinMat) m.basinMat.color.setHex(pal.basin);
    if (m.rockMat) m.rockMat.color.setHex(pal.rock);
    if (m.wallMat) m.wallMat.color.setHex(pal.wall);
    if (m.accentMat) {
      m.accentMat.color.setHex(pal.accent);
      if (m.accentMat.emissive) m.accentMat.emissive.setHex(pal.accent);
    }
    if (m.moatMat) {
      m.moatMat.color.setHex(pal.moat);
      m.moatMat.emissive.setHex(pal.moatEmissive);
      m.moatMat.emissiveIntensity = pal.moatGlow;
    }
    return pal;
  }

  build(mapConfig, lanes) {
    this.disposeGroup();
    this.biome = mapConfig.biome || 'citadel';
    const pal = BIOME_PALETTES[this.biome][this.isLight ? 'light' : 'dark'];
    const tex = getTDTextures();
    const bTex = tex.biomes[this.biome] || tex.biomes.citadel;

    const basinMat = new THREE.MeshStandardMaterial({ color: pal.basin, roughness: 0.94, metalness: 0.05 });
    const rockMat = new THREE.MeshStandardMaterial({ color: pal.rock, roughness: 0.88, metalness: 0.12 });
    const wallMat = new THREE.MeshStandardMaterial({
      color: pal.wall,
      map: tex.wallMasonry,
      roughness: 0.72,
      metalness: 0.25
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x26354d,
      map: tex.metalAlbedo,
      roughness: 0.45,
      metalness: 0.65
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: pal.accent,
      emissive: pal.accent,
      emissiveIntensity: 1.35,
      roughness: 0.25,
      metalness: 0.3,
      toneMapped: false
    });
    const moatMat = new THREE.MeshStandardMaterial({
      color: pal.moat,
      map: bTex.moatAlbedo,
      emissive: pal.moatEmissive,
      emissiveMap: bTex.moatAlbedo,
      emissiveIntensity: pal.moatGlow,
      roughness: 0.35,
      metalness: 0.25
    });
    const aoMat = new THREE.MeshBasicMaterial({
      map: tex.contactAo,
      transparent: true,
      opacity: 0.75,
      depthWrite: false
    });
    this._currentMaterials = { basinMat, rockMat, wallMat, accentMat, moatMat };
    this.moatMat = moatMat;

    const addAoDisc = (x, y, z, sx, sz = sx) => {
      const d = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), aoMat);
      d.rotation.x = -Math.PI * 0.5;
      d.position.set(x, y, z);
      this.aoGroup.add(d);
    };

    // 1. Deep outer basin floor & glowing moat / lava trench beneath the citadel plateau
    const basin = new THREE.Mesh(new THREE.PlaneGeometry(92, 92), basinMat);
    basin.rotation.x = -Math.PI * 0.5;
    basin.position.y = -1.65;
    basin.receiveShadow = true;
    this.root.add(basin);

    const moat = new THREE.Mesh(new THREE.PlaneGeometry(COLS + 5.6, ROWS + 5.2), moatMat);
    moat.rotation.x = -Math.PI * 0.5;
    moat.position.y = -1.12;
    this.root.add(moat);

    // 2. Multi-tiered Citadel foundation plinths (stepped terrace rising out of the chasm)
    const lowerTier = new THREE.Mesh(new THREE.BoxGeometry(COLS + 2.4, 0.72, ROWS + 2.2), rockMat);
    lowerTier.position.set(0, -0.92, 0);
    lowerTier.receiveShadow = true;
    lowerTier.castShadow = true;

    const midTier = new THREE.Mesh(new THREE.BoxGeometry(COLS + 1.35, 0.52, ROWS + 1.25), wallMat);
    midTier.position.set(0, -0.44, 0);
    midTier.receiveShadow = true;
    midTier.castShadow = true;

    const topPlinth = new THREE.Mesh(new THREE.BoxGeometry(COLS + 0.65, 0.22, ROWS + 0.65), darkMetalMat);
    topPlinth.position.set(0, -0.11, 0);
    topPlinth.receiveShadow = true;
    topPlinth.castShadow = true;
    this.root.add(lowerTier, midTier, topPlinth);

    // 3. Fortified Perimeter Walls (tall crenellated walls on North/West/East, low parapet on South so tiles stay unobstructed)
    const halfW = COLS * 0.5;
    const halfH = ROWS * 0.5;

    // North fortress wall + merlons + energy conduit strip
    const nWall = new THREE.Mesh(new THREE.BoxGeometry(COLS + 1.2, 0.88, 0.48), wallMat);
    nWall.position.set(0, 0.28, -halfH - 0.56);
    nWall.castShadow = true;
    nWall.receiveShadow = true;
    const nTrim = new THREE.Mesh(new THREE.BoxGeometry(COLS + 0.6, 0.06, 0.12), accentMat);
    nTrim.position.set(0, 0.58, -halfH - 0.34);
    this.root.add(nWall, nTrim);

    for (let x = -halfW + 0.3; x <= halfW - 0.3; x += 1.15) {
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.28, 0.52), wallMat);
      merlon.position.set(x, 0.84, -halfH - 0.56);
      merlon.castShadow = true;
      merlon.receiveShadow = true;
      this.root.add(merlon);
    }

    // West & East walls (with openings around entry/exit rows!)
    const startRow = lanes[0].points[0][1];
    const endRow = lanes[0].points[lanes[0].points.length - 1][1];
    const addSideWallSegs = (xPos, skipRow) => {
      for (let r = 0; r < ROWS; r++) {
        if (Math.abs(r - skipRow) <= 0.6) continue;
        const seg = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.64, 0.94), wallMat);
        seg.position.set(xPos, 0.18, bz(r + 0.5));
        seg.castShadow = true;
        seg.receiveShadow = true;
        this.root.add(seg);
        if (r % 2 === 0) {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.44), wallMat);
          cap.position.set(xPos, 0.58, bz(r + 0.5));
          cap.castShadow = true;
          this.root.add(cap);
        }
      }
    };
    addSideWallSegs(-halfW - 0.54, startRow);
    addSideWallSegs(halfW + 0.54, endRow);

    // Low South parapet curb (frames the front cleanly without obscuring bottom row!)
    const sCurb = new THREE.Mesh(new THREE.BoxGeometry(COLS + 1.0, 0.22, 0.36), wallMat);
    sCurb.position.set(0, -0.02, halfH + 0.48);
    sCurb.castShadow = true;
    sCurb.receiveShadow = true;
    const sStrip = new THREE.Mesh(new THREE.BoxGeometry(COLS + 0.4, 0.04, 0.08), accentMat);
    sStrip.position.set(0, 0.095, halfH + 0.40);
    this.root.add(sCurb, sStrip);

    // 4 Corner Bastion Watchtowers (taller in back, compact in front)
    const corners = [
      { x: -halfW - 0.62, z: -halfH - 0.62, h: 1.55 },
      { x: halfW + 0.62, z: -halfH - 0.62, h: 1.55 },
      { x: -halfW - 0.58, z: halfH + 0.52, h: 0.72 },
      { x: halfW + 0.58, z: halfH + 0.52, h: 0.72 }
    ];
    for (const c of corners) {
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, c.h, 8), wallMat);
      tower.position.set(c.x, c.h * 0.5 - 0.22, c.z);
      tower.castShadow = true;
      tower.receiveShadow = true;
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.50, 0.20, 8), darkMetalMat);
      crown.position.set(c.x, c.h - 0.14, c.z);
      crown.castShadow = true;
      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), accentMat);
      beacon.position.set(c.x, c.h + 0.12, c.z);
      this.root.add(tower, crown, beacon);
      this.animatedBeacons.push(beacon);
      addAoDisc(c.x, -0.18, c.z, 1.5);
    }

    // 4. Stepped Outer Biome Landmarks (makes every map a distinct world!)
    this._buildBiomeScenery(this.biome, rockMat, wallMat, darkMetalMat, accentMat, moatMat, addAoDisc);

    // 5. Hero Spawn Portal Gatehouse & Multi-tier Bastion Keep
    const sPt = lanes[0].waypoints[0];
    const sNext = lanes[0].waypoints[1] || { x: sPt.x + 1, y: sPt.y };
    const spawnAngle = Math.atan2(sNext.y - sPt.y, sNext.x - sPt.x);
    this.spawnGate = this._buildSpawnGatehouse(bx(sPt.x), bz(sPt.y), spawnAngle, darkMetalMat);
    this.root.add(this.spawnGate.root);
    addAoDisc(bx(sPt.x), 0.025, bz(sPt.y), 1.35);

    const ePt = lanes[0].waypoints[lanes[0].waypoints.length - 1];
    this.bastionCore = this._buildBastionKeep(bx(ePt.x), bz(ePt.y), wallMat, darkMetalMat);
    this.root.add(this.bastionCore.root);
    addAoDisc(bx(ePt.x), 0.025, bz(ePt.y), 1.45);

    // 6. Interactive 3D Energy Gate on Forked Map (Zwillings-Tor)
    if (mapConfig.gate) {
      const gx = bx(mapConfig.gate.col + 0.5);
      const gz = bz(mapConfig.gate.row + 0.5);
      this.energyGate = this._buildEnergyGate(gx, gz, darkMetalMat);
      this.root.add(this.energyGate.root);
      addAoDisc(gx, 0.025, gz, 1.25);
    }

    return pal;
  }

  _buildBiomeScenery(biome, rockMat, wallMat, metalMat, accentMat, moatMat, addAoDisc) {
    // Deterministic seeded helper for crisp, repeatable terrain compositions
    let seed = biome === 'glacier' ? 202 : (biome === 'foundry' ? 303 : (biome === 'canyon' ? 404 : 101));
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Outer stepped cliffs/terraces surrounding the moat on all sides (dramatically framed on North/West/East)
    const ringCoords = [
      // North vista ridge
      [-9.8, -7.2], [-6.8, -7.6], [-3.4, -7.8], [0.2, -8.1], [3.6, -7.8], [6.9, -7.5], [9.8, -7.1],
      [-10.6, -4.2], [-10.5, -0.6], [-10.3, 2.8], [-9.9, 6.2],
      [10.6, -4.0], [10.5, -0.4], [10.3, 3.0], [9.9, 6.2],
      // Low South foreground boulders (far enough out to never block camera)
      [-8.0, 8.2], [-2.8, 8.6], [3.2, 8.5], [8.2, 8.1]
    ];

    if (biome === 'glacier') {
      const iceMat = new THREE.MeshStandardMaterial({
        color: 0xa5f3fc,
        emissive: 0x0891b2,
        emissiveIntensity: 0.45,
        roughness: 0.18,
        metalness: 0.15,
        transparent: true,
        opacity: 0.88
      });
      for (const [rx, rz] of ringCoords) {
        const isNorth = rz < -6;
        const w = 2.0 + rand() * 2.4;
        const h = (isNorth ? 2.2 : 1.1) + rand() * (isNorth ? 2.6 : 1.2);
        const cliff = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.45, w * 0.82, h, 6), rockMat);
        cliff.position.set(rx, -1.65 + h * 0.5, rz);
        cliff.rotation.y = rand() * Math.PI;
        cliff.receiveShadow = true;
        cliff.castShadow = true;
        this.root.add(cliff);

        // Jagged glacial crystal spires emerging from snow cliffs
        if (rz < 5) {
          const shardH = 1.2 + rand() * 2.2;
          const shard = new THREE.Mesh(new THREE.ConeGeometry(0.42 + rand() * 0.35, shardH, 5), iceMat);
          shard.position.set(rx + (rand() - 0.5) * 0.8, -1.4 + h + shardH * 0.35, rz + (rand() - 0.5) * 0.6);
          shard.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
          shard.castShadow = true;
          this.root.add(shard);
        }
      }
    } else if (biome === 'foundry') {
      const ventGlow = new THREE.MeshStandardMaterial({
        color: 0xfdba74,
        emissive: 0xf97316,
        emissiveIntensity: 1.9,
        toneMapped: false
      });
      for (const [rx, rz] of ringCoords) {
        const isNorth = rz < -6;
        const w = 1.8 + rand() * 2.2;
        const h = (isNorth ? 2.0 : 1.0) + rand() * (isNorth ? 2.2 : 1.1);
        // Hexagonal basalt column clusters
        const col = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.55, w * 0.68, h, 6), rockMat);
        col.position.set(rx, -1.65 + h * 0.5, rz);
        col.castShadow = true;
        col.receiveShadow = true;
        this.root.add(col);

        // Industrial forge chimneys on north/flanks
        if (isNorth && rand() > 0.35) {
          const stackH = 1.8 + rand() * 1.4;
          const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, stackH, 8), metalMat);
          stack.position.set(rx, -1.65 + h + stackH * 0.5, rz);
          stack.castShadow = true;
          const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 8, 12), ventGlow);
          glowRing.rotation.x = Math.PI * 0.5;
          glowRing.position.set(rx, -1.65 + h + stackH - 0.05, rz);
          this.root.add(stack, glowRing);
          this.animatedBeacons.push(glowRing);
        }
      }
      // Glowing magma pools in outer basin
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + 0.3;
        const pool = new THREE.Mesh(new THREE.CircleGeometry(1.4 + rand() * 1.2, 12), moatMat);
        pool.rotation.x = -Math.PI * 0.5;
        pool.position.set(Math.cos(angle) * 11.2, -1.58, Math.sin(angle) * 7.8);
        this.root.add(pool);
      }
    } else if (biome === 'canyon') {
      // Stepped red-rock mesas & canyon pillars
      for (const [rx, rz] of ringCoords) {
        const isNorth = rz < -6;
        const w = 2.2 + rand() * 2.6;
        const h1 = (isNorth ? 1.6 : 0.9) + rand() * 1.1;
        const mesa1 = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.72, w * 0.92, h1, 7), rockMat);
        mesa1.position.set(rx, -1.65 + h1 * 0.5, rz);
        mesa1.rotation.y = rand() * Math.PI;
        mesa1.castShadow = true;
        mesa1.receiveShadow = true;
        this.root.add(mesa1);

        if (rz < 5) {
          const h2 = 0.85 + rand() * 1.3;
          const mesa2 = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.48, w * 0.64, h2, 7), wallMat);
          mesa2.position.set(rx, -1.65 + h1 + h2 * 0.5, rz);
          mesa2.rotation.y = rand() * Math.PI;
          mesa2.castShadow = true;
          mesa2.receiveShadow = true;
          this.root.add(mesa2);
        }
      }
      // Canyon gateway stone arch on the far West approach
      const archL = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.2, 0.75), wallMat);
      archL.position.set(-COLS * 0.5 - 2.4, -0.5, -1.4);
      const archR = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.2, 0.75), wallMat);
      archR.position.set(-COLS * 0.5 - 2.4, -0.5, 1.4);
      const archTop = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 3.8), wallMat);
      archTop.position.set(-COLS * 0.5 - 2.4, 0.75, 0);
      archL.castShadow = archR.castShadow = archTop.castShadow = true;
      this.root.add(archL, archR, archTop);
    } else {
      // Citadel (Cyber-Serpentinen): terraced steel-stone cliffs + background citadel spires + energy bridges
      for (const [rx, rz] of ringCoords) {
        const isNorth = rz < -6;
        const w = 2.0 + rand() * 2.2;
        const h = (isNorth ? 1.8 : 0.95) + rand() * (isNorth ? 1.8 : 0.9);
        const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, w * 0.85), rockMat);
        block.position.set(rx, -1.65 + h * 0.5, rz);
        block.rotation.y = (rand() - 0.5) * 0.4;
        block.castShadow = true;
        block.receiveShadow = true;
        this.root.add(block);

        if (isNorth && rand() > 0.32) {
          const spireH = 1.6 + rand() * 1.8;
          const spire = new THREE.Mesh(new THREE.BoxGeometry(0.65, spireH, 0.65), wallMat);
          spire.position.set(rx, -1.65 + h + spireH * 0.5, rz);
          spire.castShadow = true;
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.10, 0.72), accentMat);
          cap.position.set(rx, -1.65 + h + spireH + 0.06, rz);
          this.root.add(spire, cap);
          addAoDisc(rx, -1.62 + h, rz, 1.2);
        }
      }
      // Illuminated energy causeway bridge leading from West into the Citadel
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.24, 1.3), metalMat);
      bridge.position.set(-COLS * 0.5 - 2.1, -0.15, bz(1.5));
      bridge.receiveShadow = true;
      const bStripA = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 0.08), accentMat);
      bStripA.position.set(-COLS * 0.5 - 2.1, -0.02, bz(1.5) - 0.56);
      const bStripB = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 0.08), accentMat);
      bStripB.position.set(-COLS * 0.5 - 2.1, -0.02, bz(1.5) + 0.56);
      this.root.add(bridge, bStripA, bStripB);
    }
  }

  _buildSpawnGatehouse(wx, wz, laneAngle, metalMat) {
    const root = new THREE.Group();
    root.position.set(wx, 0.03, wz);
    root.rotation.y = -laneAngle;

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0xbe123c,
      emissiveIntensity: 1.45,
      metalness: 0.45,
      roughness: 0.22,
      toneMapped: false
    });
    const portalMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    });

    // Twin armored monolith pylons flanking the lane + overhead gantry
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 1.04), metalMat);
    pad.position.y = 0.04;
    pad.receiveShadow = true;
    const pylonL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.92, 0.22), metalMat);
    pylonL.position.set(-0.08, 0.48, -0.44);
    pylonL.rotation.x = 0.10;
    const pylonR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.92, 0.22), metalMat);
    pylonR.position.set(-0.08, 0.48, 0.44);
    pylonR.rotation.x = -0.10;
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 1.04), metalMat);
    lintel.position.set(-0.08, 0.94, 0);
    pylonL.castShadow = pylonR.castShadow = lintel.castShadow = true;

    const beaconL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), frameMat);
    beaconL.position.set(-0.08, 1.06, -0.36);
    const beaconR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), frameMat);
    beaconR.position.set(-0.08, 1.06, 0.36);

    // Rotating dual rift rings + glowing vortex plane facing the lane
    const outer = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.036, 8, 6), frameMat);
    outer.position.set(-0.04, 0.48, 0);
    outer.rotation.y = Math.PI * 0.5;
    const inner = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.028, 8, 6), frameMat);
    inner.position.set(-0.02, 0.48, 0);
    inner.rotation.y = Math.PI * 0.5;
    const sheet = new THREE.Mesh(new THREE.CircleGeometry(0.30, 16), portalMat);
    sheet.position.set(-0.04, 0.48, 0);
    sheet.rotation.y = Math.PI * 0.5;
    const vortex = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.13, 0),
      new THREE.MeshBasicMaterial({ color: 0xfda4af, toneMapped: false })
    );
    vortex.position.set(0.02, 0.48, 0);

    root.add(pad, pylonL, pylonR, lintel, beaconL, beaconR, outer, inner, sheet, vortex);
    return { root, outer, inner, vortex, sheet };
  }

  _buildBastionKeep(wx, wz, wallMat, metalMat) {
    const root = new THREE.Group();
    root.position.set(wx, 0.03, wz);

    // Tier 1: Fortified octagonal Citadel foundation
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.22, 8), wallMat);
    base.position.y = 0.11;
    base.castShadow = true;
    base.receiveShadow = true;

    // 4 Sloped armored buttresses around keep
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.46, 0.18), metalMat);
      buttress.position.set(Math.cos(a) * 0.36, 0.28, Math.sin(a) * 0.36);
      buttress.rotation.y = -a;
      buttress.rotation.z = 0.22;
      buttress.castShadow = true;
      root.add(buttress);
    }

    // Tier 2: Upper fortress turret & battlements
    const keepBody = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.38, 0.42, 8), wallMat);
    keepBody.position.y = 0.42;
    keepBody.castShadow = true;
    keepBody.receiveShadow = true;

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x16a34a,
      emissiveIntensity: 1.4,
      toneMapped: false
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.032, 8, 8), ringMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = 0.62;

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x86efac,
      emissive: 0x22c55e,
      emissiveIntensity: 1.6,
      metalness: 0.2,
      roughness: 0.14,
      toneMapped: false
    });
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), crystalMat);
    crystal.scale.set(0.85, 1.45, 0.85);
    crystal.position.y = 0.94;
    crystal.castShadow = true;

    // Defensive Keep Shield Halo
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.14,
      wireframe: true,
      depthWrite: false
    });
    const shieldDome = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), shieldMat);
    shieldDome.position.y = 0.54;

    root.add(base, keepBody, ring, crystal, shieldDome);
    return { root, ring, crystal, shieldDome, ringMat, crystalMat, shieldMat };
  }

  _buildEnergyGate(wx, wz, metalMat) {
    const root = new THREE.Group();
    root.position.set(wx, 0.02, wz);

    // Pylons stand on North & South edges of the horizontal North corridor (so enemies walk along X)
    const pylonN = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.82, 0.22), metalMat);
    pylonN.position.set(0, 0.41, -0.46);
    const pylonS = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.82, 0.22), metalMat);
    pylonS.position.set(0, 0.41, 0.46);
    const gantry = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 1.12), metalMat);
    gantry.position.set(0, 0.84, 0);
    pylonN.castShadow = pylonS.castShadow = gantry.castShadow = true;

    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x22c55e,
      emissiveIntensity: 1.6,
      toneMapped: false
    });
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), beaconMat);
    beacon.position.set(0, 1.02, 0);

    // Laser barrier group (visible & animated when gateClosed === true)
    const barrierGroup = new THREE.Group();
    const barMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.0,
      toneMapped: false
    });
    for (let i = 0; i < 3; i++) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.82, 8), barMat);
      bar.rotation.x = Math.PI * 0.5;
      bar.position.set(0, 0.20 + i * 0.22, 0);
      barrierGroup.add(bar);
    }
    const fieldMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false
    });
    const field = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.68), fieldMat);
    field.rotation.y = Math.PI * 0.5;
    field.position.set(0, 0.42, 0);
    barrierGroup.add(field);
    barrierGroup.visible = false;

    root.add(pylonN, pylonS, gantry, beacon, barrierGroup);
    return { root, beacon, beaconMat, barrierGroup, fieldMat, closedBlend: 0 };
  }

  animate(nowSec, overdriveActive, gateClosed) {
    for (let i = 0; i < this.animatedBeacons.length; i++) {
      const b = this.animatedBeacons[i];
      b.rotation.y = nowSec * 1.1 + i * 0.7;
    }
    if (this.spawnGate) {
      this.spawnGate.outer.rotation.x = nowSec * 1.3;
      this.spawnGate.inner.rotation.x = -nowSec * 2.1;
      this.spawnGate.vortex.rotation.y = nowSec * 2.6;
      this.spawnGate.vortex.rotation.z = nowSec * 1.7;
    }
    if (this.bastionCore) {
      this.bastionCore.ring.rotation.z = -nowSec * (overdriveActive ? 2.4 : 0.95);
      this.bastionCore.crystal.rotation.y = nowSec * (overdriveActive ? 2.8 : 1.15);
      this.bastionCore.crystal.position.y = 0.94 + Math.sin(nowSec * 2.8) * 0.05;
      this.bastionCore.shieldDome.rotation.y = nowSec * 0.35;
      if (overdriveActive) {
        this.bastionCore.ringMat.color.setHex(0xfde047);
        this.bastionCore.ringMat.emissive.setHex(0xf59e0b);
        this.bastionCore.shieldMat.color.setHex(0xfde047);
        this.bastionCore.shieldMat.opacity = 0.28 + 0.08 * Math.sin(nowSec * 10);
      } else {
        this.bastionCore.ringMat.color.setHex(0x4ade80);
        this.bastionCore.ringMat.emissive.setHex(0x16a34a);
        this.bastionCore.shieldMat.color.setHex(0x4ade80);
        this.bastionCore.shieldMat.opacity = 0.14;
      }
    }
    if (this.energyGate) {
      this.energyGate.beacon.rotation.y = nowSec * 2.2;
      this.energyGate.barrierGroup.visible = !!gateClosed;
      if (gateClosed) {
        this.energyGate.beaconMat.color.setHex(0xfbbf24);
        this.energyGate.beaconMat.emissive.setHex(0xd97706);
        this.energyGate.fieldMat.opacity = 0.28 + 0.12 * Math.sin(nowSec * 9);
      } else {
        this.energyGate.beaconMat.color.setHex(0x4ade80);
        this.energyGate.beaconMat.emissive.setHex(0x16a34a);
      }
    }
  }
}
