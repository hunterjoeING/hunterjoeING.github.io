import * as T from 'three';
import { bar, box, weld } from './bb-geometry.js';

// The webs are recessed between forged flanges. Eye centre spacing is always
// the solved pin spacing. Variable-length lifting links scale only their web.
const templates = new WeakMap();
export function createFlutedRod(length, height, thickness, m) {
  // Every rod uses the same three instance buffers, with dimensions on the
  // pivots. Even the short return crank keeps round eyes as its angle changes.
  if (!templates.has(m)) {
    const web = new T.Group(), eye = new T.Group();
    box(web, m.rodFluteDark, 0, 0, 0, 1, .88, .52);
    for (const s of [-1, 1]) box(web, m.polishedSteel, 0, s * .422, 0, 1, .156, 1);
    bar(eye, m.polishedSteel, [0, 0, -.59], [0, 0, .59], .73, 24);
    bar(eye, m.rodFluteDark, [0, 0, -.71], [0, 0, .71], .52, 20);
    bar(eye, m.polishedSteel, [0, 0, -.82], [0, 0, .82], .36, 6);
    templates.set(m, [weld(web), weld(eye)]);
  }
  const [web, eye] = templates.get(m);
  const rod = new T.Group();
  rod.add(web.clone(), eye.clone(), eye.clone());
  rod.children[0].scale.set(length, height, thickness);
  for (const end of rod.children.slice(1)) end.scale.set(height, height, thickness);
  rod.children[1].position.x = -length / 2;
  rod.children[2].position.x = length / 2;
  return rod;
}
export function placeRodBetween(rod, x1, y1, x2, y2, z) {
  const dx = x2 - x1, dy = y2 - y1, length = Math.hypot(dx, dy);
  rod.position.set((x1 + x2) / 2, (y1 + y2) / 2, z);
  rod.rotation.z = Math.atan2(dy, dx);
  rod.children[0].scale.x = length;
  rod.children[1].position.x = -length / 2;
  rod.children[2].position.x = length / 2;
}

// The eye is a scaled instance pivot. Convert the transverse pin dimensions
// back to that local space so its real diameter and axial reach stay exact.
export function spanPin(eye, material, dz, radius) {
  const pin = bar(eye, material, [0, 0, 0], [0, 0, dz], radius, 16);
  pin.position.divide(eye.scale);
  pin.scale.set(radius / eye.scale.x, Math.abs(dz) / eye.scale.z, radius / eye.scale.y);
}
