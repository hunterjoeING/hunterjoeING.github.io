// Cache upper surfaces of the actual deformed ground and track at the accident
// site. Vertices of a long part can land on different triangles or railheads.
import { Matrix4, Vector3 } from 'three';
import { blastFloor } from './bb-blast-motion.js';

export function wreckGround() {
  const cells = new Map(),
    pitch = 2,
    limit = 80;
  const key = (i, j) => (i + 64) * 128 + j + 64;
  function collect(mesh, matrix) {
    const geo = mesh.geometry,
      pos = geo.attributes.position,
      ix = geo.index;
    const end = Math.min(ix?.count ?? pos.count, geo.drawRange.start + geo.drawRange.count);
    const a = new Vector3(),
      b = new Vector3(),
      c = new Vector3();
    for (let i = geo.drawRange.start; i < end; i += 3) {
      a.fromBufferAttribute(pos, ix ? ix.getX(i) : i).applyMatrix4(matrix);
      b.fromBufferAttribute(pos, ix ? ix.getX(i + 1) : i + 1).applyMatrix4(matrix);
      c.fromBufferAttribute(pos, ix ? ix.getX(i + 2) : i + 2).applyMatrix4(matrix);
      const bx = b.x - a.x,
        bz = b.z - a.z,
        cx = c.x - a.x,
        cz = c.z - a.z,
        det = bx * cz - bz * cx;
      // Only upward faces can carry a rigid body.
      if (det >= -0.000001) continue;
      const x0 = Math.max(-limit, Math.min(a.x, b.x, c.x)),
        x1 = Math.min(limit, Math.max(a.x, b.x, c.x));
      const z0 = Math.max(-limit, Math.min(a.z, b.z, c.z)),
        z1 = Math.min(limit, Math.max(a.z, b.z, c.z));
      if (x0 > x1 || z0 > z1) continue;
      const t = {
        x: a.x,
        y: a.y,
        z: a.z,
        u: cz / det,
        v: -cx / det,
        w: -bz / det,
        h: bx / det,
        by: b.y - a.y,
        cy: c.y - a.y
      };
      for (let j = Math.floor(z0 / pitch); j <= Math.floor(z1 / pitch); j++)
        for (let k = Math.floor(x0 / pitch); k <= Math.floor(x1 / pitch); k++) {
          const id = key(k, j);
          if (!cells.has(id)) cells.set(id, []);
          cells.get(id).push(t);
        }
    }
  }
  function capture(objects) {
    cells.clear();
    const transform = new Matrix4();
    for (const o of objects) {
      o.updateWorldMatrix(true, false);
      if (!o.isInstancedMesh) {
        collect(o, o.matrixWorld);
        continue;
      }
      for (let n = 0; n < o.count; n++) {
        o.getMatrixAt(n, transform);
        transform.premultiply(o.matrixWorld);
        collect(o, transform);
      }
    }
  }
  function height(station, x, z) {
    if (Math.abs(x) > limit || Math.abs(z) > limit) return blastFloor(station, x, z);
    let top = -Infinity;
    for (const t of cells.get(key(Math.floor(x / pitch), Math.floor(z / pitch))) ?? []) {
      const dx = x - t.x,
        dz = z - t.z,
        a = t.u * dx + t.v * dz,
        b = t.w * dx + t.h * dz;
      if (a >= -1e-7 && b >= -1e-7 && a + b <= 1.0000001) top = Math.max(top, t.y + t.by * a + t.cy * b);
    }
    return Number.isFinite(top) ? top : blastFloor(station, x, z);
  }
  return { capture, height };
}
