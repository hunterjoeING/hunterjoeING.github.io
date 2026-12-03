import { slideAim } from './bb-tour-views.js';
import * as THREE from 'three';
import { viewClearance } from './bb-terrain.js';
import { quality } from './bb-quality.js';
import { BIG_BOY_PARTS } from './bb-data.js';
import { BIG_BOY_SPECS, STEAM_PIPE_ANCHORS } from './specs.js';

export function bindCamera(studio, model, viewport, canvas, labelLayer, state, selectPart, useControl) {
  const { camera, controls } = studio;
  const camAnim = {
    active: false,
    t: 0,
    dur: 0.95,
    fromPos: new THREE.Vector3(),
    toPos: new THREE.Vector3(),
    fromTarget: new THREE.Vector3(),
    toTarget: new THREE.Vector3()
  };

  function flyCameraTo(posArr, targetArr, duration = 0.95) {
    studio.leaveOverview();
    camAnim.active = true;
    camAnim.t = 0;
    camAnim.dur = duration;
    camAnim.fromPos.copy(camera.position);
    camAnim.toPos.set(posArr[0], posArr[1], posArr[2]);
    camAnim.fromTarget.copy(controls.target);
    camAnim.toTarget.set(targetArr[0], targetArr[1], targetArr[2]);
  }

  const raisedPosition = new THREE.Vector3();
  const lastEye = new THREE.Vector3(), lastTarget = new THREE.Vector3();
  let extraHeight = 0, lastPose, floor = 0;
  controls.addEventListener('start', () => {
    extraHeight = 0; // A drag begins at the camera position the user sees.
    camAnim.active = false;
  });

  // Create clickable 3D Hotspot pins
  const hotspotPins = BIG_BOY_PARTS.map((part) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bb-label-pin';
    btn.dataset.partId = part.id;
    btn.innerHTML = `<span class="bb-pin-num">${part.num}</span><span>${part.shortName}</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectPart(part.id, true);
    });
    labelLayer.appendChild(btn);
    return {
      part,
      el: btn
    };
  });

  const featureLabel = document.createElement('span');
  featureLabel.className = 'bb-brake-label bb-feature-label';
  featureLabel.hidden = true;
  viewport.append(featureLabel);
  const featureTargets = {
    hinge: ['Drehzapfen',BIG_BOY_SPECS.layout.hingeX,1.31,0],
    bearing: ['Gleitlager',4.2,2.01,.52],
    joint: ['Kugelsitz', ...Object.values(STEAM_PIPE_ANCHORS.liveRearBall)],
    'joint-slide': ['Schieberohr', ...slideAim],
    conveyor: ['Gleitstück · zwei Kugelsitze',-13.35,1.58,-.32],
    oil: ['Schmierpresse',-1.96,2.53,1.40]
  };
  const feedLabels = [
    ['Tendertrog mit Schnecke', -18.4, 1.65, -.32],
    ['Steigrohr und Verteiltisch', -10.67, 2.55, .1]
  ].map(([text,x,y,z]) => {
    const node = featureLabel.cloneNode(false);
    node.textContent = text;
    viewport.append(node);
    return {node, at:new THREE.Vector3(x,y,z)};
  });
  const card = viewport.querySelector('.bb-tour-card');
  const explosionCard = viewport.querySelector('#bb-explosion-card');
  const sizes = new Map();
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) sizes.set(target, [target.offsetWidth, target.offsetHeight]);
    });
    observer.observe(card);
    if (explosionCard) observer.observe(explosionCard);
  }
  function offsetTourView() {
    const width = Math.max(1, viewport.clientWidth), height = Math.max(1, viewport.clientHeight);
    const mobile = width <= 660;
    const activeCard = state.explosionMode ? explosionCard : card;
    const [cardWidth, cardHeight] = sizes.get(activeCard) ?? [activeCard.offsetWidth, activeCard.offsetHeight];
    const feedDesk = state.cabTourActive && state.tourFocus === 'conveyor' && !mobile;
    // The entire horizontal feed path fits above the desktop reading card.
    const shiftY = feedDesk ? Math.round(height * .07)
      : (state.tourIndex >= 0 || state.cabTourActive || state.explosionMode) && mobile
        ? Math.round(cardHeight * (state.explosionMode ? .25 : .42)) : 0;
    const shiftX = state.cabTourActive && !state.explosionMode && !mobile && !feedDesk ? -Math.round(cardWidth * .30) : 0;
    const view = camera.view;
    if (shiftX || shiftY) {
      if (!view?.enabled || view.offsetX !== shiftX || view.offsetY !== shiftY || view.width !== width || view.height !== height) {
        camera.setViewOffset(width, height, shiftX, shiftY, width, height);
      }
    } else if (view?.enabled) camera.clearViewOffset();
  }
  const projVec = new THREE.Vector3();
  function updateHotspotPins() {
    const marker = featureTargets[state.tourFocus];
    if (!marker && !featureLabel.hidden) featureLabel.hidden = true;
    if (marker) {
      projVec.set(marker[1],marker[2],marker[3]).project(camera);
      featureLabel.hidden = Math.abs(projVec.x)>.84 || Math.abs(projVec.y)>.82 || Math.abs(projVec.z)>1;
      featureLabel.textContent = marker[0];
      featureLabel.style.left = (50+50*projVec.x)+'%';
      featureLabel.style.top = (50-50*projVec.y)+'%';
    }
    for (const {node, at} of feedLabels) {
      node.hidden = state.tourFocus !== 'conveyor' || viewport.clientWidth <= 660;
      if (node.hidden) continue;
      projVec.copy(at).project(camera);
      node.hidden = Math.abs(projVec.x) > .87 || Math.abs(projVec.y) > .82 || Math.abs(projVec.z) > 1;
      node.style.left = (50 + 50 * projVec.x) + '%';
      node.style.top = (50 - 50 * projVec.y) + '%';
    }
    labelLayer.classList.toggle('is-visible', state.showLabels);
    if (!state.showLabels) return;
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    for (const item of hotspotPins) {
      model.anchor(item.part, projVec).project(camera);
      const visible = projVec.z >= -1 && projVec.z <= 1;
      item.el.style.display = visible ? 'inline-flex' : 'none';
      if (!visible) continue;
      const sx = (projVec.x * 0.5 + 0.5) * w;
      const sy = (-projVec.y * 0.5 + 0.5) * h;
      item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      item.el.classList.toggle('active', item.part.id === state.selectedPartId);
    }
  }

  // Raycast clicking directly on 3D sub-assemblies
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = null;

  canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!pointerDownPos || state.explosionMode) return;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    pointerDownPos = null;
    if (dist > 6) return; // Ignore orbit drags

    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(model.root, true);
    for (const hit of hits) {
      let ancestor = hit.object;
      while (ancestor && ancestor.visible) ancestor = ancestor.parent;
      if (ancestor) continue;
      if (state.cabNear && hit.object.isSkinnedMesh && hit.face) {
        const joint = hit.object.geometry.attributes.skinIndex.getX(hit.face.a);
        const control = hit.object.skeleton.bones[joint].userData.cabControl;
        if (control) {
          useControl(control);
          return;
        }
      }
      const range = hit.object.geometry?.userData.pickRanges?.find(
        r => hit.face && hit.face.a >= r.first && hit.face.a <= r.last
      );
      if (range) { selectPart(range.id,false); return; }
      let cur = hit.object;
      while (cur) {
        if (state.cabNear && cur.userData.cabControl) {
          useControl(cur.userData.cabControl);
          return;
        }
        if (cur.userData && cur.userData.partId) {
          selectPart(cur.userData.partId, false);
          return;
        }
        cur = cur.parent;
      }
    }
  });

  function update(rawDt, articulation) {
    if (extraHeight && camera.position.equals(raisedPosition)) camera.position.y -= extraHeight;
    extraHeight = 0;
    // Smooth camera animation
    if (camAnim.active) {
      camAnim.t = Math.min(1, camAnim.t + rawDt / camAnim.dur);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, ease);
      controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, ease);
      if (camAnim.t >= 1) camAnim.active = false;
    }
    const guided = state.tourIndex >= 0 || state.cabTourActive || state.explosionMode;
    controls.maxPolarAngle = guided ? Math.PI * .72 : Math.PI * .495;
    controls.minDistance = guided ? .42 : controls.target.x < -10.5 && controls.target.x > -12.8 && controls.target.y > 2.4 ? .35 : 2.6;
    controls.update();
    const lowAngle = camera.position.y - controls.target.y < .65 * Math.abs(camera.position.z - controls.target.z);
    if (camera.position.y < 21 || lowAngle) {
      if (articulation !== lastPose || !lastEye.equals(camera.position) || !lastTarget.equals(controls.target)) {
        floor = viewClearance(articulation, camera.position, controls.target, quality.low ? 8 : 4);
        lastPose = articulation;
        lastEye.copy(camera.position);
        lastTarget.copy(controls.target);
      }
      if (camera.position.y < floor) {
        extraHeight = floor - camera.position.y;
        camera.position.y = floor;
        raisedPosition.copy(camera.position);
        camera.lookAt(controls.target);
        camera.updateMatrixWorld();
      }
    }
    // The near plane slices foreground wheels and rods in the underframe views.
    const underframe = ['hinge', 'bearing', 'joint', 'joint-slide'].includes(state.tourFocus);
    const distance = controls.getDistance();
    const near = underframe && distance<3.6 ? Math.max(.12,distance-(state.tourFocus?.startsWith('joint') ? .46 : .64)) : .12;
    if (Math.abs(camera.near-near)>.0005) {
      camera.near=near;
      camera.updateProjectionMatrix();
    }
    offsetTourView();
    updateHotspotPins();
  }
  return { flyCameraTo, update, get settled() { return !camAnim.active; } };
}
