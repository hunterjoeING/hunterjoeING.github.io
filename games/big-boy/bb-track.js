import * as THREE from 'three';
import { BIG_BOY_SPECS } from './specs.js';
const { track, layout, zPlanes } = BIG_BOY_SPECS;
export function buildTrackSystem(mats) {
  const group = new THREE.Group();
  const length = track.length + layout.tender.length;
  const centerX = -layout.tender.length / 2;
  const halfLen = length / 2;
  const segsX = 64;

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
  ballastMesh.receiveShadow = true;
  group.add(ballastMesh);

  // 2. Instanced Weathered Wood Sleepers (scrolls smoothly in driving mode & follows curve!)
  const sleeperCount = Math.ceil(length / track.sleeperSpacing) + 2;
  const sleeperGeo = new THREE.BoxGeometry(track.sleeperDepth, track.sleeperHeight, track.sleeperWidth);
  const sleeperInst = new THREE.InstancedMesh(sleeperGeo, mats.sleeperWood, sleeperCount);
  sleeperInst.receiveShadow = true;
  group.add(sleeperInst);

  // Two tie plates and four spike heads are instanced at each sleeper.
  const plates = new THREE.InstancedMesh(new THREE.BoxGeometry(.196, .018, .256), mats.castSteelDark, sleeperCount * 2);
  const spikes = new THREE.InstancedMesh(new THREE.CylinderGeometry(.026, .030, .031, 6), mats.castSteel, sleeperCount * 4);
  group.add(plates, spikes);

  // 3. Deformable Left & Right Steel Rails (rusty web + polished rail head)
  function makeRailRibbon(width, height, yCenter, mat) {
    const geo = new THREE.BoxGeometry(length, height, width, segsX, 1, 1);
    const pos = geo.attributes.position;
    const base = new Float32Array(pos.array);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = yCenter;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return { mesh, geo, pos, base };
  }

  const rails = [];
  for (const side of [1, -1]) {
    const web = makeRailRibbon(0.044, track.railHeight * 0.76, -track.railHeight * 0.62, mats.railWebRust);
    const head = makeRailRibbon(track.railHeadWidth, track.railHeight * 0.28, -track.railHeight * 0.14, mats.railHeadSteel);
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
    const rAxle = new THREE.Group();
    rAxle.position.set(dx, -rollerR, 0);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.95, 14), mats.castSteelDark);
    shaft.rotation.x = Math.PI / 2;
    rAxle.add(shaft);
    for (const side of [1, -1]) {
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(rollerR, rollerR, 0.17, 24), mats.polishedSteel);
      drum.rotation.x = Math.PI / 2;
      drum.position.z = side * zPlanes.wheelCenter;
      rAxle.add(drum);
      const ped = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.45, 0.20), mats.cutSectionRed);
      ped.position.set(dx, -rollerR - 0.12, side * (zPlanes.wheelCenter + 0.24));
      rollerGroup.add(ped);
    }
    rollerGroup.add(rAxle);
    rollerMeshes.push(rAxle);
  }
  group.add(rollerGroup);

  const dummy = new THREE.Object3D();
  let lastCurveBlend = -1;
  let scrollDistance = 0;

  function deformRibbon(ribbon, zOffset, trackPoint) {
    const { pos, base, geo } = ribbon;
    for (let i = 0; i < pos.count; i++) {
      const bx = base[i * 3];
      const by = base[i * 3 + 1];
      const bz = base[i * 3 + 2] + zOffset;
      const tp = trackPoint(bx + centerX);
      const c = Math.cos(tp.yaw);
      const sn = Math.sin(tp.yaw);
      // Local lateral normal for +yaw (turning +X toward -Z): right normal (+Z) rotates to (+sin yaw, +cos yaw)
      pos.setXYZ(i, tp.x + bz * sn, by, tp.z + bz * c);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  }

  function update(dt, speedMs, articulation, rollerStand) {
    rollerGroup.visible = rollerStand;
    if (rollerStand) {
      // Spin dynamometer rollers counter to driving wheels!
      const dRot = (speedMs * dt) / rollerR;
      for (const r of rollerMeshes) r.rotation.z += dRot;
    } else {
      scrollDistance += speedMs * dt;
      // Scroll ballast texture seamlessly along X
      mats._ballastMap.offset.x = (scrollDistance / track.length) * 14;
      mats._ballastBump.offset.x = (scrollDistance / track.length) * 14;
    }

    // Re-deform ballast & rail meshes only when curveBlend changes
    if (Math.abs(articulation.blend - lastCurveBlend) > 1e-4) {
      lastCurveBlend = articulation.blend;
      deformRibbon({ pos: bPos, base: bBase, geo: ballastGeo }, 0, articulation.trackPoint);
      for (const r of rails) {
        deformRibbon(r.web, r.side * track.railCenterHalf, articulation.trackPoint);
        deformRibbon(r.foot, r.side * track.railCenterHalf, articulation.trackPoint);
        deformRibbon(r.head, r.side * track.railCenterHalf, articulation.trackPoint);
      }
    }

    // Place instanced sleepers along curve with smooth scroll offset
    const offset = rollerStand
      ? 0
      : (((-scrollDistance) % track.sleeperSpacing) + track.sleeperSpacing) % track.sleeperSpacing;
    for (let i = 0; i < sleeperCount; i++) {
      const sx = centerX - halfLen + i * track.sleeperSpacing + offset;
      const tp = articulation.trackPoint(sx);
      dummy.position.set(tp.x, -track.railHeight - .018 - track.sleeperHeight / 2, tp.z);
      dummy.rotation.set(0, tp.yaw, 0);
      dummy.updateMatrix();
      sleeperInst.setMatrixAt(i, dummy.matrix);
      for (let j = 0; j < 2; j++) {
        const side = j * 2 - 1;
        const z = side * track.railCenterHalf;
        dummy.position.set(tp.x + Math.sin(tp.yaw) * z, -track.railHeight - .009, tp.z + Math.cos(tp.yaw) * z);
        dummy.updateMatrix();
        plates.setMatrixAt(i * 2 + j, dummy.matrix);
        for (let k = 0; k < 2; k++) {
          const dz = z + (k * 2 - 1) * .084;
          dummy.position.set(tp.x + Math.sin(tp.yaw) * dz, -track.railHeight + .009, tp.z + Math.cos(tp.yaw) * dz);
          dummy.updateMatrix();
          spikes.setMatrixAt(i * 4 + j * 2 + k, dummy.matrix);
        }
      }
    }
    sleeperInst.instanceMatrix.needsUpdate = plates.instanceMatrix.needsUpdate = spikes.instanceMatrix.needsUpdate = true;
  }

  return { group, update };
}
