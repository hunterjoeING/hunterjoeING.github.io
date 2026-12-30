// Pooled 3D Projectiles, Beams, Chain Lightning, Muzzle Flashes, Mortar Craters, Burn Zones,
// Tumbling 3D Debris, Overdrive Waves, Instanced Sparks & Float Texts
// Zero runtime geometry/material/texture creation during requestAnimationFrame.

import * as THREE from 'three';
import { getTDTextures } from './td-textures.js';
import { COLS, ROWS } from './td-data.js';

const MAX_PROJ = 72;
const MAX_BEAMS = 18;
const MAX_ARCS = 24;
const MAX_RINGS = 28;
const MAX_MUZZLES = 20;
const MAX_CRATERS = 28;
const MAX_OD_WAVES = 4;
const MAX_SPARKS = 160;
const MAX_DEBRIS = 120;
const MAX_FLOATS = 24;

function bx(x) { return x - COLS * 0.5; }
function bz(y) { return y - ROWS * 0.5; }

export class TDEffectsPool {
  constructor(parentGroup) {
    this.root = new THREE.Group();
    parentGroup.add(this.root);
    const tex = getTDTextures();

    this.particleScale = 1.0;

    this.tmpColor = new THREE.Color();
    this.tmpVecA = new THREE.Vector3();
    this.tmpVecB = new THREE.Vector3();
    this.tmpQuat = new THREE.Quaternion();
    this.tmpMat4 = new THREE.Matrix4();
    this.upVec = new THREE.Vector3(0, 1, 0);
    this.rightVec = new THREE.Vector3(1, 0, 0);
    this.tmpEuler = new THREE.Euler();

    // 1. Projectiles + Glowing Trails
    const coreGeo = new THREE.SphereGeometry(0.085, 10, 8);
    const trailGeo = new THREE.CylinderGeometry(0.015, 0.055, 0.42, 6);
    this.projPool = [];
    for (let i = 0; i < MAX_PROJ; i++) {
      const grp = new THREE.Group();
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
      const core = new THREE.Mesh(coreGeo, coreMat);
      const trailMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const trail = new THREE.Mesh(trailGeo, trailMat);
      trail.rotation.z = Math.PI * 0.5;
      trail.position.x = -0.20;

      const haloMat = new THREE.SpriteMaterial({
        map: tex.glowSprite,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(0.48, 0.48, 1);

      grp.add(core, trail, halo);
      grp.visible = false;
      this.root.add(grp);
      this.projPool.push({ grp, coreMat, trail, trailMat, haloMat });
    }

    // 2. Railgun Beams
    const beamOuterGeo = new THREE.CylinderGeometry(0.068, 0.068, 1, 8, 1, true);
    const beamInnerGeo = new THREE.CylinderGeometry(0.024, 0.024, 1, 6, 1, true);
    this.beamPool = [];
    for (let i = 0; i < MAX_BEAMS; i++) {
      const grp = new THREE.Group();
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0xf472b6,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const outer = new THREE.Mesh(beamOuterGeo, outerMat);
      const inner = new THREE.Mesh(beamInnerGeo, innerMat);
      grp.add(outer, inner);
      grp.visible = false;
      this.root.add(grp);
      this.beamPool.push({ grp, outer, inner, outerMat, innerMat });
    }

    // 3. Chain Lightning Arcs (jagged 5-point polylines)
    this.arcPool = [];
    for (let i = 0; i < MAX_ARCS; i++) {
      const pos = new Float32Array(6 * 3);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.LineBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false;
      line.visible = false;
      this.root.add(line);
      this.arcPool.push({ line, geo, pos, mat });
    }

    // 4. Muzzle Flashes (additive glow sprites at barrel tips)
    this.muzzlePool = [];
    for (let i = 0; i < MAX_MUZZLES; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex.glowSprite,
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      this.root.add(sprite);
      this.muzzlePool.push({ sprite, mat });
    }

    // 5. Mortar Craters & Napalm Burn Patches
    const craterGeo = new THREE.PlaneGeometry(1, 1);
    this.craterPool = [];
    for (let i = 0; i < MAX_CRATERS; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: tex.craterScorch,
        transparent: true,
        opacity: 0.85,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(craterGeo, mat);
      mesh.rotation.x = -Math.PI * 0.5;
      mesh.visible = false;
      this.root.add(mesh);
      this.craterPool.push({ mesh, mat, isBurning: false });
    }
    this._texScorch = tex.craterScorch;
    this._texBurn = tex.craterBurn;

    // 6. Shockwave & Subtle Frost Rings
    const ringGeo = new THREE.RingGeometry(0.88, 1.0, 32);
    this.ringPool = [];
    for (let i = 0; i < MAX_RINGS; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.rotation.x = -Math.PI * 0.5;
      mesh.visible = false;
      this.root.add(mesh);
      this.ringPool.push({ mesh, mat });
    }

    // 7. Overdrive Field Surge Waves (wide golden arena pulse)
    const odGeo = new THREE.RingGeometry(0.84, 1.0, 48);
    this.odWavePool = [];
    for (let i = 0; i < MAX_OD_WAVES; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      const mesh = new THREE.Mesh(odGeo, mat);
      mesh.rotation.x = -Math.PI * 0.5;
      mesh.visible = false;
      this.root.add(mesh);
      this.odWavePool.push({ mesh, mat });
    }

    // 8. Instanced Sparks
    const sparkGeo = new THREE.OctahedronGeometry(0.055, 0);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    this.sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
    this.sparkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.sparkMesh.frustumCulled = false;
    this.sparkMesh.count = 0;
    this.root.add(this.sparkMesh);

    // 9. Instanced Tumbling 3D Kill Debris
    const debrisGeo = new THREE.BoxGeometry(1, 0.7, 1.2);
    const debrisMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.45,
      metalness: 0.65
    });
    this.debrisMesh = new THREE.InstancedMesh(debrisGeo, debrisMat, MAX_DEBRIS);
    this.debrisMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.count = 0;
    this.root.add(this.debrisMesh);

    // 10. Floating Texts
    this.floatPool = [];
    this.floatAssigned = new WeakMap();
    for (let i = 0; i < MAX_FLOATS; i++) {
      const c = document.createElement('canvas');
      c.width = 320;
      c.height = 64;
      const cctx = c.getContext('2d');
      const ftex = new THREE.CanvasTexture(c);
      ftex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.SpriteMaterial({
        map: ftex,
        transparent: true,
        depthTest: false,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(mat);
      sprite.renderOrder = 30;
      sprite.visible = false;
      this.root.add(sprite);
      const slot = { sprite, mat, canvas: c, ctx: cctx, tex: ftex, owner: null };
      ftex.userData = {
        __redrawOnResume: () => {
          if (slot.owner && slot.sprite.visible) this.drawFloatCanvas(slot, slot.owner);
        }
      };
      this.floatPool.push(slot);
    }
  }

  setParticleScale(scale) {
    this.particleScale = Math.max(0.25, Math.min(1.0, scale || 1.0));
  }

  sync(state, nowSec = 0) {
    const {
      projectiles, beams, lightningArcs = [], muzzleFlashes = [],
      craters = [], overdriveWaves = [], particles, sparks, debris = [], floatTexts
    } = state;

    // 1. Projectiles
    const pCount = Math.min(projectiles.length, MAX_PROJ);
    for (let i = 0; i < MAX_PROJ; i++) {
      const slot = this.projPool[i];
      if (i >= pCount) {
        slot.grp.visible = false;
        continue;
      }
      const pr = projectiles[i];
      if (pr._sx === undefined) {
        pr._sx = pr.x;
        pr._sy = pr.y;
        pr._px = pr.x;
        pr._py = pr.y;
      }
      const wx = bx(pr.x);
      const wz = bz(pr.y);
      let wy = pr.target?.flying ? 0.86 : 0.36;

      if (pr.splash > 0) {
        const totalD = Math.max(0.25, Math.hypot(pr.tx - pr._sx, pr.ty - pr._sy));
        const remD = Math.hypot(pr.tx - pr.x, pr.ty - pr.y);
        const t = Math.max(0, Math.min(1, 1 - remD / totalD));
        const arcH = pr.isClusterChild ? Math.min(0.95, 0.35 + totalD * 0.25) : Math.min(1.75, 0.55 + totalD * 0.22);
        wy = 0.34 + Math.sin(t * Math.PI) * arcH;
      }

      const prevWy = pr._prevWy !== undefined ? pr._prevWy : wy;
      const dx = wx - bx(pr._px);
      const dz = wz - bz(pr._py);
      const dy = wy - prevWy;

      slot.grp.position.set(wx, wy, wz);
      if (dx * dx + dy * dy + dz * dz > 1e-6) {
        this.tmpVecA.set(dx, dy, dz).normalize();
        this.tmpQuat.setFromUnitVectors(this.rightVec, this.tmpVecA);
        slot.grp.quaternion.copy(this.tmpQuat);
      }

      pr._px = pr.x;
      pr._py = pr.y;
      pr._prevWy = wy;

      const scale = pr.isClusterChild ? 0.82 : (pr.splash > 0 ? 1.35 : 0.92);
      slot.grp.scale.setScalar(scale);
      slot.trailMat.color.set(pr.color);
      slot.haloMat.color.set(pr.color);
      slot.coreMat.color.set(pr.splash > 0 ? '#fed7aa' : '#ffffff');
      slot.grp.visible = true;
    }

    // 2. Beams (Railgun & Bastion-Strahl)
    const bCount = Math.min(beams.length, MAX_BEAMS);
    for (let i = 0; i < MAX_BEAMS; i++) {
      const slot = this.beamPool[i];
      if (i >= bCount) {
        slot.grp.visible = false;
        continue;
      }
      const b = beams[i];
      this.tmpVecA.set(bx(b.x0), b.fromBastion ? 0.96 : 0.36, bz(b.y0));
      this.tmpVecB.set(bx(b.x1), 0.28, bz(b.y1));
      const len = this.tmpVecA.distanceTo(this.tmpVecB);
      const maxL = b.maxLife || 0.16;
      const alpha = Math.max(0, Math.min(1, b.life / maxL));

      slot.grp.position.copy(this.tmpVecA).lerp(this.tmpVecB, 0.5);
      this.tmpVecB.sub(this.tmpVecA).normalize();
      slot.grp.quaternion.setFromUnitVectors(this.upVec, this.tmpVecB);

      const widthScale = (b.fromBastion ? 2.4 : (b.wide ? 1.45 : 1.0)) * (0.4 + alpha * 0.9);
      slot.outer.scale.set(widthScale, len, widthScale);
      slot.inner.scale.set(widthScale, len, widthScale);
      slot.outerMat.color.set(b.color);
      slot.outerMat.opacity = 0.85 * alpha;
      slot.innerMat.opacity = 0.96 * alpha;
      slot.grp.visible = true;
    }

    // 3. Chain Lightning Arcs
    const aCount = Math.min(lightningArcs.length, MAX_ARCS);
    for (let i = 0; i < MAX_ARCS; i++) {
      const slot = this.arcPool[i];
      if (i >= aCount) {
        slot.line.visible = false;
        continue;
      }
      const arc = lightningArcs[i];
      const x0 = bx(arc.x0);
      const z0 = bz(arc.y0);
      const x1 = bx(arc.x1);
      const z1 = bz(arc.y1);
      const dx = x1 - x0;
      const dz = z1 - z0;
      const len = Math.hypot(dx, dz) || 1;
      const px = -dz / len;
      const pz = dx / len;

      for (let k = 0; k < 6; k++) {
        const t = k / 5;
        let jLat = 0;
        let jY = 0;
        if (k > 0 && k < 5) {
          const wave = Math.sin(arc.seed + k * 7.3 + nowSec * 55);
          jLat = wave * 0.18;
          jY = Math.cos(arc.seed + k * 5.1 + nowSec * 40) * 0.14;
        }
        slot.pos[k * 3] = x0 + dx * t + px * jLat;
        slot.pos[k * 3 + 1] = 0.28 + Math.sin(t * Math.PI) * 0.16 + jY;
        slot.pos[k * 3 + 2] = z0 + dz * t + pz * jLat;
      }
      slot.geo.attributes.position.needsUpdate = true;
      slot.mat.color.set(arc.color || '#38bdf8');
      slot.mat.opacity = Math.max(0, Math.min(1, arc.life / (arc.maxLife || 0.18)));
      slot.line.visible = true;
    }

    // 4. Muzzle Flashes
    const mCount = Math.min(muzzleFlashes.length, MAX_MUZZLES);
    for (let i = 0; i < MAX_MUZZLES; i++) {
      const slot = this.muzzlePool[i];
      if (i >= mCount) {
        slot.sprite.visible = false;
        continue;
      }
      const mf = muzzleFlashes[i];
      const a = Math.max(0, Math.min(1, mf.life / (mf.maxLife || 0.09)));
      slot.sprite.position.set(bx(mf.x), mf.z || 0.34, bz(mf.y));
      const sc = (0.34 + (1 - a) * 0.28) * (mf.scale || 1.0);
      slot.sprite.scale.set(sc, sc, 1);
      slot.mat.color.set(mf.color || '#ffffff');
      slot.mat.opacity = a * 0.95;
      slot.sprite.visible = true;
    }

    // 5. Mortar Craters & Molten Burn Zones
    const cCount = Math.min(craters.length, MAX_CRATERS);
    for (let i = 0; i < MAX_CRATERS; i++) {
      const slot = this.craterPool[i];
      if (i >= cCount) {
        slot.mesh.visible = false;
        continue;
      }
      const cr = craters[i];
      if (slot.isBurning !== !!cr.burning) {
        slot.isBurning = !!cr.burning;
        slot.mat.map = slot.isBurning ? this._texBurn : this._texScorch;
        slot.mat.blending = slot.isBurning ? THREE.AdditiveBlending : THREE.NormalBlending;
        slot.mat.needsUpdate = true;
      }
      const frac = Math.max(0, Math.min(1, cr.life / (cr.maxLife || 5)));
      const fade = Math.min(1, frac * 2.5);
      const pulse = cr.burning ? (0.94 + 0.08 * Math.sin(nowSec * 12 + i)) : 1.0;
      const d = cr.radius * 1.9 * pulse;
      slot.mesh.position.set(bx(cr.x), cr.burning ? 0.032 : 0.026, bz(cr.y));
      slot.mesh.scale.set(d, d, 1);
      slot.mat.opacity = fade * (cr.burning ? 0.88 : 0.72);
      slot.mesh.visible = true;
    }

    // 6. Shockwave & Subtle Frost Rings
    const rCount = Math.min(particles.length, MAX_RINGS);
    for (let i = 0; i < MAX_RINGS; i++) {
      const slot = this.ringPool[i];
      if (i >= rCount) {
        slot.mesh.visible = false;
        continue;
      }
      const p = particles[i];
      const a = Math.max(0, Math.min(1, p.life / 0.28));
      const rad = Math.max(0.08, p.maxR * (1.06 - a * 0.48));
      slot.mesh.position.set(bx(p.x), 0.11, bz(p.y));
      slot.mesh.scale.set(rad, rad, 1);
      slot.mat.color.set(p.color);
      // Keep frost/subtle rings cleaner so they never cover tactical clarity
      slot.mat.opacity = a * (p.subtle ? 0.40 : 0.75);
      slot.mesh.visible = true;
    }

    // 7. Overdrive & EMP Field Surge Waves
    const odCount = Math.min(overdriveWaves.length, MAX_OD_WAVES);
    for (let i = 0; i < MAX_OD_WAVES; i++) {
      const slot = this.odWavePool[i];
      if (i >= odCount) {
        slot.mesh.visible = false;
        continue;
      }
      const w = overdriveWaves[i];
      const frac = 1 - Math.max(0, Math.min(1, w.life / (w.maxLife || 0.95)));
      const rad = 0.5 + frac * w.maxR;
      slot.mesh.position.set(bx(w.x), 0.22, bz(w.y));
      slot.mesh.scale.set(rad, rad, 1);
      slot.mat.color.set(w.color || '#fde047');
      slot.mat.opacity = (1 - frac) * 0.85;
      slot.mesh.visible = true;
    }

    // 8. Instanced Sparks (scaled by quality profile)
    const maxS = Math.floor(MAX_SPARKS * this.particleScale);
    const sCount = Math.min(sparks.length, maxS);
    this.sparkMesh.count = sCount;
    for (let i = 0; i < sCount; i++) {
      const s = sparks[i];
      const a = Math.max(0.05, Math.min(1, s.life / s.maxLife));
      const sc = (s.size || 2.5) * 0.042 * a;
      const wy = 0.22 + (1 - a) * 0.35;
      this.tmpVecA.set(bx(s.x), wy, bz(s.y));
      this.tmpEuler.set(i * 0.7 + a * 4, i * 1.1, a * 3);
      this.tmpQuat.setFromEuler(this.tmpEuler);
      this.tmpVecB.set(sc, sc, sc);
      this.tmpMat4.compose(this.tmpVecA, this.tmpQuat, this.tmpVecB);
      this.sparkMesh.setMatrixAt(i, this.tmpMat4);
      this.tmpColor.set(s.color);
      this.sparkMesh.setColorAt(i, this.tmpColor);
    }
    this.sparkMesh.instanceMatrix.needsUpdate = true;
    if (this.sparkMesh.instanceColor) this.sparkMesh.instanceColor.needsUpdate = true;

    // 9. Instanced 3D Kill Debris (scaled by quality profile)
    const maxD = Math.floor(MAX_DEBRIS * this.particleScale);
    const dCount = Math.min(debris.length, maxD);
    this.debrisMesh.count = dCount;
    for (let i = 0; i < dCount; i++) {
      const d = debris[i];
      const a = Math.max(0.05, Math.min(1, d.life / (d.maxLife || 1.0)));
      const sc = d.size * Math.min(1, a * 1.8);
      this.tmpVecA.set(bx(d.x), d.z, bz(d.y));
      this.tmpEuler.set(d.rx, d.ry, d.rx * 0.5);
      this.tmpQuat.setFromEuler(this.tmpEuler);
      this.tmpVecB.set(sc, sc, sc);
      this.tmpMat4.compose(this.tmpVecA, this.tmpQuat, this.tmpVecB);
      this.debrisMesh.setMatrixAt(i, this.tmpMat4);
      this.tmpColor.set(d.color);
      this.debrisMesh.setColorAt(i, this.tmpColor);
    }
    this.debrisMesh.instanceMatrix.needsUpdate = true;
    if (this.debrisMesh.instanceColor) this.debrisMesh.instanceColor.needsUpdate = true;

    // 10. Floating Texts
    for (let i = 0; i < MAX_FLOATS; i++) {
      const slot = this.floatPool[i];
      if (slot.owner && !floatTexts.includes(slot.owner)) {
        slot.owner = null;
        slot.sprite.visible = false;
      }
    }

    for (let i = 0; i < floatTexts.length; i++) {
      const ft = floatTexts[i];
      let slot = this.floatAssigned.get(ft);
      if (!slot) {
        slot = this.floatPool.find(s => !s.owner);
        if (!slot) continue;
        slot.owner = ft;
        this.floatAssigned.set(ft, slot);
        this.drawFloatCanvas(slot, ft);
      }
      const a = Math.max(0, Math.min(1, (ft.life / ft.maxLife) * 1.4));
      const lift = (1 - ft.life / ft.maxLife) * 0.65;
      slot.sprite.position.set(bx(ft.x), 0.78 + lift, bz(ft.y));
      const sc = 1.65 * (ft.scale || 1);
      slot.sprite.scale.set(sc, sc * 0.25, 1);
      slot.mat.opacity = a;
      slot.sprite.visible = true;
    }
  }

  drawFloatCanvas(slot, ft) {
    const { ctx, canvas, tex } = slot;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const len = (ft.text || '').length;
    const px = len > 16 ? 20 : (len > 12 ? 23 : 26);
    ctx.font = `800 ${px}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(7, 13, 27, 0.92)';
    const _trTxt = window.ArcadeI18n ? window.ArcadeI18n.tr(ft.text) : ft.text;
    ctx.strokeText(_trTxt, canvas.width * 0.5, canvas.height * 0.5);
    ctx.fillStyle = ft.color || '#ffffff';
    ctx.fillText(_trTxt, canvas.width * 0.5, canvas.height * 0.5);
    tex.needsUpdate = true;
  }

  clear() {
    for (const s of this.projPool) s.grp.visible = false;
    for (const s of this.beamPool) s.grp.visible = false;
    for (const s of this.arcPool) s.line.visible = false;
    for (const s of this.muzzlePool) s.sprite.visible = false;
    for (const s of this.craterPool) s.mesh.visible = false;
    for (const s of this.ringPool) s.mesh.visible = false;
    for (const s of this.odWavePool) s.mesh.visible = false;
    for (const s of this.floatPool) {
      s.owner = null;
      s.sprite.visible = false;
    }
    this.sparkMesh.count = 0;
    this.debrisMesh.count = 0;
  }
}
