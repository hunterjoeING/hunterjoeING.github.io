// Lofted GFK halves, in the fixed drivetrain frame. The lower edge follows
// the circular tower opening; the same seam supplies the visible cut edge.
import * as T from 'three';

const sections = [
  // z, half width, roof and belly (world heights)
  [-3.84, .04, .36, .25], [-3.77, .52, .84, -.26],
  [-3.52, .90, 1.22, -.68], [-3.32, .99, 1.32, -1.10],
  [-2.65, 1.08, 1.39, -1.31], [-1.65, 1.17, 1.46, -1.38],
  [-1.34, 1.22, 1.50, -1.54], [-1.10, 1.29, 1.54, -1.74],
  [-.86, 1.31, 1.56, -1.79], [.86, 1.31, 1.56, -1.79],
  [1.10, 1.29, 1.53, -1.74], [1.40, 1.22, 1.48, -1.43],
  [2.30, 1.12, 1.42, -1.30], [2.85, 1.13, 1.41, -1.23],
  [3.20, 1.16, 1.41, -.91]
];
const mouth = .994, slices = 32;
const stations = [...new Set([...sections.map(s => s[0]), ...Array.from({ length: 33 },
  (_, i) => mouth * Math.cos(i * Math.PI / 32))])].sort((a, b) => a - b);

const zMin = sections[0][0], zMax = sections[sections.length - 1][0];

export function nacelleProfile(z, side, theta) {
  let i = 1;
  while (sections[i][0] < z && i < sections.length - 1) i++;
  const lo = sections[i - 1], hi = sections[i];
  const t = (z - lo[0]) / (hi[0] - lo[0]);
  const w = T.MathUtils.lerp(lo[1], hi[1], t);
  const upper = theta <= Math.PI / 2;
  const endY = T.MathUtils.lerp(lo[upper ? 2 : 3], hi[upper ? 2 : 3], t);
  const hole = upper ? 0 : Math.sqrt(Math.max(0, mouth * mouth - z * z));
  const neck = T.MathUtils.smoothstep(z, 2.85, 3.20);
  const xPower = T.MathUtils.lerp(upper ? .92 : .47, 1, neck);
  const yPower = T.MathUtils.lerp(upper ? .91 : .70, 1, neck);
  const x = hole + (w - hole) * Math.pow(Math.sin(theta), xPower);
  const y = .25 + (endY - .25) * Math.pow(Math.abs(Math.cos(theta)), yPower);
  return new T.Vector3(side * x, y - .25, z + .3);
}

export function createNacelle(group, mats, register, covers) {
  const trim = mats.cutEdge.clone();
  trim.transparent = true; trim.opacity = 0;
  for (const side of [-1, 1]) {
    const vertices = [], uvs = [], indices = [];
    const face = (a, b, c) => side > 0 ? indices.push(a, b, c) : indices.push(a, c, b);
    for (const [row, z] of stations.entries()) {
      const u = (z - zMin) / (zMax - zMin);
      for (let j = 0; j <= slices; j++) {
        vertices.push(...nacelleProfile(z, side, j * Math.PI / slices).toArray());
        uvs.push(u, j / slices);
        if (!row || !j) continue;
        const d = row * (slices + 1) + j, a = d - slices - 2;
        face(a, d - 1, d); face(a, d, a + 1);
      }
    }
    // Close the tail. The front is open for the main shaft and meets the spinner.
    for (let j = 1; j < slices; j++) face(0, j, j + 1);
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices); geo.computeVertexNormals();
    const mat = (mats.nacelleShell || mats.compositeWhite).clone(); mat.side = T.DoubleSide;
    const shell = new T.Mesh(geo, mat);
    shell.name = side > 0 ? 'Gondelhaube rechts' : 'Gondelhaube links';
    group.add(shell); register(shell);
    if (side > 0) covers.push(shell);
  }
  const edges = [0, Math.PI].map(theta => {
    const path = new T.CurvePath();
    for (let i = 1; i < stations.length; i++) path.add(new T.LineCurve3(
      nacelleProfile(stations[i - 1], 1, theta), nacelleProfile(stations[i], 1, theta)));
    const mesh = new T.Mesh(new T.TubeGeometry(path, 90, .024, 5, false), trim);
    group.add(mesh); return mesh;
  });
  return edges;
}
