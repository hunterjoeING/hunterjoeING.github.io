import * as T from 'three';
import { weld } from './bb-geometry.js';

// Keep cut seams, removable panels and X-ray shells independently addressable
// while welding the original static meshes by material and hotspot.
export function batchShells(root, removable, inside, xray) {
  const batches = new Map(), separate = [];
  root.updateMatrixWorld(true);
  function visit(o, cut, inner, glass, id, assembly) {
    cut ||= removable.includes(o);
    inner ||= inside.includes(o);
    glass ||= xray.includes(o);
    id = o.userData.partId || id;
    assembly = o.userData.assembly || assembly;
    if (o.isInstancedMesh) { separate.push({ o, cut, inner, glass, id, assembly }); return; }
    if (o.isMesh) {
      const key = [id, cut, inner, glass, assembly].join('/');
      if (!batches.has(key)) batches.set(key, { group: new T.Group(), cut, inner, glass, id, assembly });
      batches.get(key).group.attach(o);
    }
    for (const child of [...o.children]) visit(child, cut, inner, glass, id, assembly);
  }
  visit(root, false, false, false, 'boiler_superheater');
  root.clear();
  removable.length = inside.length = xray.length = 0;
  function collect(o, { cut, inner, glass, id, assembly }) {
    o.userData.partId = id;
    if (assembly) o.userData.assembly = assembly;
    root.add(o);
    if (cut) removable.push(o);
    if (inner) inside.push(o);
    if (glass) o.traverse(child => { if (child.isMesh) xray.push(child); });
  }
  for (const batch of batches.values()) collect(weld(batch.group), batch);
  for (const batch of separate) collect(batch.o, batch);
}
