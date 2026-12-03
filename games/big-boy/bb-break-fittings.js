import { BufferAttribute, BufferGeometry, Group, Mesh } from 'three';

// Extract the tagged triangles only once. Compact attributes too: landing
// tests must see the actual body, not the bounds of the old material batch.
function subset(geo, indices) {
  const part = new BufferGeometry(),
    unique = [...new Set(indices)];
  const mapped = new Map(unique.map((vertex, i) => [vertex, i]));
  for (const [name, attr] of Object.entries(geo.attributes)) {
    const data = new attr.array.constructor(unique.length * attr.itemSize);
    unique.forEach((v, i) => data.set(attr.array.subarray(v * attr.itemSize, (v + 1) * attr.itemSize), i * attr.itemSize));
    part.setAttribute(name, new BufferAttribute(data, attr.itemSize, attr.normalized));
  }
  part.setIndex(indices.map((v) => mapped.get(v)));
  part.computeBoundingSphere();
  return part;
}

export function breakFittings(model, parent, pipeGroups) {
  const groups = {},
    swaps = [], loose = [], pipes = new Set();
  for (const group of pipeGroups) group.traverse(o => pipes.add(o));
  model.updateWorldMatrix(true, true);
  model.traverse((o) => {
    if (!o.isMesh) return;
    const geo = o.geometry,
      count = geo.index?.count ?? geo.attributes.position.count;
    const ranges = pipes.has(o) ? [{id:'loose',start:0,count}] : o.userData.breakId ? [{ id: o.userData.breakId, start: 0, count }] : geo.userData.breaks;
    if (!ranges?.length) return;
    const kept = [],
      sorted = new Map();
    let r = 0;
    for (let i = 0; i < count; i++) {
      while (r < ranges.length && i >= ranges[r].start + ranges[r].count) r++;
      const range = ranges[r],
        vertex = geo.index ? geo.index.getX(i) : i;
      if (!range || i < range.start) {
        kept.push(vertex);
        continue;
      }
      if (!sorted.has(range.id)) sorted.set(range.id, []);
      sorted.get(range.id).push(vertex);
    }
    swaps.push({ o, intact: geo, broken: subset(geo, kept) });
    for (const [id, vertices] of sorted) {
      if (id === 'loose') {
        loose.push(new Mesh(subset(geo,vertices).applyMatrix4(o.matrixWorld),o.material));
        continue;
      }
      const group = (groups[id] ??= [new Group()])[0];
      const piece = new Mesh(subset(geo, vertices).applyMatrix4(o.matrixWorld), o.material);
      piece.castShadow = o.castShadow;
      piece.receiveShadow = o.receiveShadow;
      group.add(piece);
    }
  });
  for (const [id, [group]] of Object.entries(groups)) {
    group.name = id;
    group.visible = false;
    parent.add(group);
  }
  return {
    groups, loose,
    set(broken) {
      for (const swap of swaps) swap.o.geometry = broken ? swap.broken : swap.intact;
    }
  };
}
