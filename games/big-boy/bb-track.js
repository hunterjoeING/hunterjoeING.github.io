import { cullSurveyedInstances } from './bb-scenery-batch.js';
import { setSolidShadows } from './bb-shadows.js';
import { reflectionLayer } from './bb-river.js';
import * as THREE from 'three';
import { frogOffset, frogHalf } from './bb-siding.js';
import { RIVER, BRIDGE_HALF, TURNOUT, SIDING_LENGTH, stationOffset } from './bb-route.js';
import { BIG_BOY_SPECS } from './specs.js';
const { track, layout, zPlanes } = BIG_BOY_SPECS;
export function buildTrackSystem(mats, wide = false, scene) {
  const group = new THREE.Group();
  const length = track.sleeperSpacing * (wide ? 2304 : 1024);
  const centerX = 0;
  const halfLen = length / 2;
  const segsX = wide ? 648 : 288;

  // 1. Trapezoidal Crushed Ballast Embankment (vertex-deformable along curve!)
  const ballastGeo = new THREE.BoxGeometry(length, track.ballastHeight, 4.6, segsX, 1, 2);
  // Taper top width to 3.2 m for authentic railway embankment profile
  const bPos = ballastGeo.attributes.position;
  const bBase = new Float32Array(bPos.array.length);
  for (let i = 0; i < bPos.count; i++) {
    const y = bPos.getY(i);
    const z = bPos.getZ(i);
    if (y > 0) {
      bPos.setZ(i, z * 0.72);
    }
    bBase[i * 3] = bPos.getX(i);
    bBase[i * 3 + 1] = bPos.getY(i);
    bBase[i * 3 + 2] = bPos.getZ(i);
  }
  ballastGeo.computeVertexNormals();
  const ballastMesh = new THREE.Mesh(ballastGeo, mats.ballast);
  ballastMesh.position.y = track.ballastTopY - .075 - track.ballastHeight * 0.5;
  ballastMesh.userData.shadowSurface = 'ground';
  ballastMesh.receiveShadow = true;
  group.add(ballastMesh);

  // 2. Instanced Weathered Wood Sleepers (scrolls smoothly in driving mode & follows curve!)
  const sleeperCount = Math.ceil(length / track.sleeperSpacing) + 2;
  const sleeperGeo = new THREE.BoxGeometry(track.sleeperDepth, track.sleeperHeight, track.sleeperWidth);
  const sleeperInst = new THREE.InstancedMesh(sleeperGeo, mats.sleeperWood, sleeperCount);
  group.add(sleeperInst);
  sleeperInst.layers.enable(reflectionLayer);

  // Two tie plates and four spike heads are instanced at each sleeper.
  const detailCount = 128;
  const plates = new THREE.InstancedMesh(new THREE.BoxGeometry(.196, .018, .256), mats.castSteelDark, detailCount * 2);
  const spikes = new THREE.InstancedMesh(new THREE.CylinderGeometry(.026, .030, .031, 6), mats.castSteel, detailCount * 4);
  group.add(plates, spikes);

  // 3. Deformable Left & Right Steel Rails (rusty web + polished rail head)
  function makeRailRibbon(width, height, yCenter, mat) {
    const geo = new THREE.BoxGeometry(length, height, width, segsX, 1, 1);
    const pos = geo.attributes.position;
    const base = new Float32Array(pos.array);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = yCenter;
    return { mesh, geo, pos, base };
  }

  const rails = [];
  for (const side of [1, -1]) {
    const web = makeRailRibbon(0.044, track.railHeight * 0.76, -track.railHeight * 0.62, mats.railWebRust);
    const head = makeRailRibbon(track.railHeadWidth, track.railHeight * 0.28, -track.railHeight * 0.14, mats.railHeadSteel);
    head.mesh.layers.enable(reflectionLayer);
    group.add(web.mesh, head.mesh);
    const foot = makeRailRibbon(.124, .026, -track.railHeight + .012, mats.railWebRust);
    group.add(foot.mesh);
    rails.push({ side, web, head, foot });
  }

  // 4. Optional Roller Test Stand (Rollenprüfstand) steel dynamometer rollers under all 8 driving axles!
  const rollerGroup = new THREE.Group();
  rollerGroup.visible = false;
  const rollerMeshes = [];
  const allDriverXs = [...layout.rearEngine.driverXs, ...layout.frontEngine.driverXs];
  const rollerR = 0.34;
  for (const dx of allDriverXs) {
    const pedestal = new THREE.Group();
    pedestal.position.x = dx;
    const rAxle = new THREE.Group();
    rAxle.position.y = -rollerR;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.95, 14), mats.castSteelDark);
    shaft.rotation.x = Math.PI / 2;
    rAxle.add(shaft);
    for (const side of [1, -1]) {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(rollerR, rollerR, 0.17, 24), mats.polishedSteel);
      drum.rotation.x = Math.PI / 2;
      drum.position.z = side * zPlanes.wheelCenter;
      rAxle.add(drum);
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 0.20), mats.cutSectionRed);
      ped.position.set(0, -rollerR - 0.12, side * (zPlanes.wheelCenter + 0.24));
      pedestal.add(ped);
    }
    pedestal.add(rAxle);
    rollerGroup.add(pedestal);
    rollerMeshes.push({ drum: rAxle, pedestal, x: dx, front: layout.frontEngine.driverXs.includes(dx) });
  }
  // The pit replaces just the track beneath the driving axles. Clipping is
  // in the fixed locomotive frame; the pilot, trailing truck and tender keep
  // their ordinary rails at both ends, including on curved track.
  const pitStart = Math.min(...allDriverXs) - .55, pitEnd = Math.max(...allDriverXs) + .55;
  const pitPlanes = [new THREE.Plane(new THREE.Vector3(-1,0,0),pitStart),
    new THREE.Plane(new THREE.Vector3(1,0,0),-pitEnd)];
  const trackMeshes = group.children.map(mesh => ({mesh, normal: mesh.material}));
  const pitMaterials = new Map();
  function setStand(on) {
    for (const {mesh, normal} of trackMeshes) {
      if (on && !pitMaterials.has(normal)) {
        const mat = normal.clone();
        mat.clippingPlanes = pitPlanes;
        mat.clipIntersection = mat.clipShadows = true;
        pitMaterials.set(normal, mat);
      }
      mesh.material = on ? pitMaterials.get(normal) : normal;
    }
    rollerGroup.visible = on;
  }
  for(const z of [-1,1]) {
    const bed = new THREE.Mesh(new THREE.BoxGeometry(pitEnd-pitStart,.13,.48),mats.castSteelDark);
    bed.position.set((pitEnd+pitStart)/2,-.55,z);
    rollerGroup.add(bed);
  }
  group.add(rollerGroup);
  setSolidShadows(group);

  const up = new THREE.Vector3(0, 1, 0);
  function activate() { mats.ballast.map.repeat.x = length / 3; }
  activate();
  for (const obj of [sleeperInst, plates, spikes]) obj.frustumCulled = false;
  const dummy = new THREE.Object3D();
  const refreshVisibility = scene && cullSurveyedInstances(scene, group);
  let anchor, previousBlend, hadYard;
  const meshData = new Map();

  // Snap grid columns to real construction joints and omit only the faces
  // between them. The siding owns the cast frog heads and their flangeways.
  const sourceIndices = ballastGeo.index.array.slice();
  const stockHead = rails.find((r) => r.side === 1).head;
  const stockIndices = stockHead.geo.index.array.slice();
  const grid = (x) => Math.round(((x + halfLen) * segsX) / length);
  function openSections(geo, base, indices, intervals) {
    const cuts = intervals.filter(([a, b]) => a < halfLen && b > -halfLen);
    if (!cuts.length) {
      if (geo.drawRange.count !== indices.length) {
        geo.index.array.set(indices);
        geo.index.needsUpdate = true;
        geo.setDrawRange(0, indices.length);
      }
      return null;
    }
    const snaps = new Map(),
      limits = [];
    for (const [left, right] of cuts) {
      const first = grid(left),
        last = grid(right);
      snaps.set(first, left);
      snaps.set(last, right);
      limits.push([first, last]);
    }
    let count = 0;
    for (let i = 0; i < indices.length; i += 3) {
      const row = (k) => grid(base[3 * indices[i + k]]);
      const center = (row(0) + row(1) + row(2)) / 3;
      if (limits.some(([a, b]) => center > a && center < b)) continue;
      for (let k = 0; k < 3; k++) geo.index.array[count++] = indices[i + k];
    }
    geo.index.needsUpdate = true;
    geo.setDrawRange(0, count);
    return (x) => snaps.get(grid(x)) ?? x;
  }

  function deformRibbon(ribbon, zOffset, trackPoint, snap) {
    const { pos, base, geo } = ribbon;
    for (let i = 0; i < pos.count; i++) {
      const bx = snap ? snap(base[i * 3]) : base[i * 3];
      const by = base[i * 3 + 1];
      const bz = base[i * 3 + 2] + zOffset;
      if (!meshData.has(bx)) meshData.set(bx, trackPoint(bx + centerX));
      const tp = meshData.get(bx);
      const c = Math.cos(tp.yaw);
      const sn = Math.sin(tp.yaw);
      // Local lateral normal for +yaw (turning +X toward -Z): right normal (+Z) rotates to (+sin yaw, +cos yaw)
      pos.setXYZ(i, tp.x + bz * sn, by, tp.z + bz * c);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }

  function update(dt, speedMs, articulation, rollerStand, yardVisible = true) {
    if (rollerStand !== rollerGroup.visible) setStand(rollerStand);
    if (rollerStand) {
      // The clipped receivers share the active headlamp shader. Switching the
      // light while the test stand is running also refreshes this variant.
      for (const [normal, pit] of pitMaterials) {
        if (pit.onBeforeCompile !== normal.onBeforeCompile) {
          pit.onBeforeCompile = normal.onBeforeCompile;
          pit.needsUpdate = true;
        }
      }
      // Spin dynamometer rollers counter to driving wheels!
      const dRot = (speedMs * dt) / rollerR;
      for (const { drum, pedestal, x, front } of rollerMeshes) {
        drum.rotation.z += dRot;
        if (front) {
          const dx = x - layout.hingeX, yaw = articulation.frontYaw;
          pedestal.position.set(layout.hingeX + dx * Math.cos(yaw), 0, -dx * Math.sin(yaw));
          pedestal.rotation.y = yaw;
        }
      }
    }
    // Ballast, rails and sleepers share a fixed stretch of surveyed track.
    // Slide and rotate that whole stretch; re-sample only at a sleeper joint.
    const spacing = track.sleeperSpacing;
    const station = Math.floor((articulation.distance ?? 0) / (32 * spacing)) * 32 * spacing;
    let sample = articulation.trackPoint;
    if (articulation.railway) {
      const pose = articulation.frame.local(articulation.railway.sample(station));
      group.position.set(layout.rearEngine.midX + pose.x, 0, pose.z); group.rotation.y = pose.yaw;
      // The dynamometer stays under the locomotive in its own local frame.
      rollerGroup.rotation.y = -pose.yaw;
      rollerGroup.position.copy(group.position).multiplyScalar(-1).applyAxisAngle(up, -pose.yaw);
      if (anchor === station && hadYard === yardVisible) return;
      sample = articulation.railway.frame(station).at;
      mats.ballast.map.offset.x = (station / 3) % 1;
    } else if (previousBlend === articulation.blend) return;
    previousBlend = articulation.blend;
    anchor = station;
    hadYard = yardVisible;
    meshData.clear();
    const bridge = -stationOffset(station, RIVER);
    const bridgeSnap = openSections(ballastGeo, bBase, sourceIndices, [
      [bridge - BRIDGE_HALF, bridge + BRIDGE_HALF]
    ]);
    const frogs = [TURNOUT + frogOffset, TURNOUT + SIDING_LENGTH - frogOffset].map((s) => {
      const center = -stationOffset(station, s);
      return [center - frogHalf, center + frogHalf];
    });
    const frogSnap = openSections(
      stockHead.geo,
      stockHead.base,
      stockIndices,
      articulation.railway && yardVisible ? frogs : []
    );
    deformRibbon({ pos: bPos, base: bBase, geo: ballastGeo }, 0, sample, bridgeSnap);
    for (const r of rails) {
      deformRibbon(r.web, r.side * track.railCenterHalf, sample);
      deformRibbon(r.foot, r.side * track.railCenterHalf, sample);
      deformRibbon(r.head, r.side * track.railCenterHalf, sample, r.head === stockHead ? frogSnap : null);
    }
    for (let i = 0; i < sleeperCount; i++) {
      const tp = sample(-halfLen + i * spacing);
      dummy.position.set(tp.x, -track.railHeight - .018 - track.sleeperHeight / 2, tp.z);
      dummy.rotation.set(0, tp.yaw, 0);
      dummy.updateMatrix();
      sleeperInst.setMatrixAt(i, dummy.matrix);
      const near = i - Math.floor((sleeperCount - detailCount) / 2);
      if (near < 0 || near >= detailCount) continue;
      for (let j = 0; j < 2; j++) {
        const side = j * 2 - 1;
        const z = side * track.railCenterHalf;
        dummy.position.set(tp.x + Math.sin(tp.yaw) * z, -track.railHeight - .009, tp.z + Math.cos(tp.yaw) * z);
        dummy.updateMatrix();
        plates.setMatrixAt(near * 2 + j, dummy.matrix);
        for (let k = 0; k < 2; k++) {
          const dz = z + (k * 2 - 1) * .084;
          dummy.position.set(tp.x + Math.sin(tp.yaw) * dz, -track.railHeight + .009, tp.z + Math.cos(tp.yaw) * dz);
          dummy.updateMatrix();
          spikes.setMatrixAt(near * 4 + j * 2 + k, dummy.matrix);
        }
      }
    }
    for (const set of [sleeperInst, plates, spikes]) {
      set.count = set.instanceMatrix.count;
      set.instanceMatrix.needsUpdate = true;
    }
    refreshVisibility?.();
  }

  return { edit:refreshVisibility?.edit, group, update, activate, ballast:ballastMesh, rails, sleepers:[sleeperInst, plates, spikes] };
}
