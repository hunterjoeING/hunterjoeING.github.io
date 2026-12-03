import { BufferGeometry, Color } from 'three';

export const conveyorLayer = 6;
export const inspectionBackground = new Color(0x263039);

export function markConveyor(object) {
  object.traverse(node => { if (node.isMesh) node.userData.conveyor = true; });
  return object;
}

// Select actual triangles in the welded chassis batches. Attributes, material,
// pose, auger rotation and articulation still come from the working mechanism.
export function conveyorInspection(root) {
  let parts, active = false;
  function collect() {
    const list = [];
    root.traverse(node => {
      if (!node.isMesh) return;
      const full = node.geometry, ranges = full.userData.conveyorRanges;
      if (!node.userData.conveyor && !ranges?.length) return;
      let detail = full;
      if (!node.userData.conveyor && ranges.reduce((n,r) => n+r.count,0) < full.index.count) {
        const indices = [];
        for (const {start,count} of ranges)
          for (let i=start; i<start+count; i++) indices.push(full.index.getX(i));
        detail = new BufferGeometry();
        for (const [name, attribute] of Object.entries(full.attributes)) detail.setAttribute(name, attribute);
        detail.setIndex(indices);
        detail.userData = full.userData; // Pipe survey indexes the shared vertex positions.
        detail.boundingSphere = full.boundingSphere;
      }
      list.push({node,full,detail});
    });
    return list;
  }
  return enabled => {
    if (enabled === active) return;
    active = enabled;
    parts ??= collect();
    for (const {node,full,detail} of parts) {
      node.geometry = enabled ? detail : full;
      if (enabled) node.layers.enable(conveyorLayer);
      else node.layers.disable(conveyorLayer);
    }
  };
}
