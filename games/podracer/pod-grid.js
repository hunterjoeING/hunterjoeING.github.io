import * as THREE from 'three';
import { batchRigidParts } from './pod-details.js?v=0.2.0';
const metal = new THREE.MeshStandardMaterial({ color: 0x434b50, metalness: .6, roughness: .42 });
const glass = new THREE.MeshStandardMaterial({ color: 0x234c59, metalness: .63, roughness: .18 });
const jet = new THREE.MeshBasicMaterial({ color: new THREE.Color(.55, 1.5, 2.0) });
const engine = new THREE.CylinderGeometry(.48, .32, 2.65, 10);
engine.rotateX(Math.PI / 2);
const band = new THREE.CylinderGeometry(.49, .48, .42, 10);
band.rotateX(Math.PI / 2);
const fin = new THREE.BoxGeometry(.08, .48, .75);
const outlet = new THREE.CylinderGeometry(.32, .39, .42, 12);
outlet.rotateX(Math.PI / 2);
const plume = new THREE.ConeGeometry(.27, 1.6, 9);
plume.rotateX(Math.PI / 2);
const exhaust = new THREE.MeshBasicMaterial({ color: 0x5fcbe4, blending: THREE.AdditiveBlending, transparent: true, opacity: .48, depthWrite: false });
const disc = new THREE.CircleGeometry(.31, 12), cockpit = new THREE.SphereGeometry(1, 10, 7);
const cable = new THREE.CylinderGeometry(.035, .035, 2.6, 5);
cable.rotateX(Math.PI / 2);
function wakeGeometry() {
  const p = [], idx = [], colors = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, x = .18 * t * t, y = .07 * t, z = 3.4 * t;
    const width = .045 * (1 - t);
    p.push(x - width, y, z, x + width, y + .025 * (1 - t), z);
    const alpha = Math.sin(Math.PI * t) * (1 - t);
    colors.push(1, 1, 1, alpha, 1, 1, 1, alpha);
    if (i) {
      const k = i * 2;
      idx.push(k - 2, k - 1, k, k - 1, k + 1, k);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
  g.setIndex(idx);
  return g;
}
const ribbon = wakeGeometry();
const air = new THREE.MeshBasicMaterial({ color: 0xffe5c5, depthWrite: false, vertexColors: true, transparent: true, opacity: .095, side: THREE.DoubleSide });
export function gridPod(color, ghost = false) {
  const root = new THREE.Group();
  const paint = ghost ? new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .26, depthWrite: false }) :
    new THREE.MeshStandardMaterial({ color, roughness: .36, metalness: .32, emissive: color, emissiveIntensity: .1 });
  function part(g, m, x, y, z) {
    const node = new THREE.Mesh(g, ghost ? paint : m);
    node.position.set(x, y, z);
    node.castShadow = !ghost;
    root.add(node);
    return node;
  }
  const hull = part(cockpit, paint, 0, .64, 1.05);
  hull.scale.set(.57, .4, 1.18);
  const lid = part(cockpit, glass, 0, .91, 1.05);
  lid.scale.set(.4, .26, .72);
  const wake = new THREE.Group(), flames = [];
  wake.visible = false;
  for (const side of [-1, 1]) {
    part(engine, paint, side * 1.28, .77, -1.8);
    part(band, metal, side * 1.28, .77, -2.6);
    part(outlet, metal, side * 1.28, .77, -.44);
    part(disc, jet, side * 1.28, .77, -.215);
    if (!ghost)
      flames.push(part(plume, exhaust, side * 1.28, .77, .55));
    part(fin, paint, side * .40, .96, 1.71).rotation.z = -side * .4;
    part(fin, paint, side * 1.59, 1.08, -2.11).rotation.z = -side * .66;
    part(cable, metal, side * .77, .64, .05).rotation.y = -side * .45;
    if (!ghost) {
      const w = new THREE.Mesh(ribbon, air);
      w.position.set(side * 1.42, .82, .78);
      w.scale.x = side;
      wake.add(w);
    }
  }
  if (!ghost)
    batchRigidParts(root);
  root.add(wake);
  return { root, wake, flames };
}
