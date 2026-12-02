import * as T from 'three';
import { weld } from './bb-geometry.js';
import { quality } from './bb-quality.js';
import { BIG_BOY_SPECS } from './specs.js';

function random(seed) {
  let n = seed >>> 0;
  return () => {
    n = (Math.imul(1664525, n) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
function sandstone(spire) {
  const pos = [],
    colors = [],
    count = spire ? 7 : 12,
    rand = random(spire ? 23 : 56);
  const corners = Array.from({ length: count }, (_, i) => {
    const a = (i * 2 * Math.PI) / count,
      r = 0.77 + 0.25 * rand();
    return [Math.cos(a) * r, Math.sin(a) * r, rand() * 0.04];
  });
  const strata = [
    [0, 1.26],
    [0.24, 0.81],
    [0.38, 0.77],
    [0.41, 0.7],
    [0.64, 0.65],
    [0.69, 0.56],
    [0.93, 0.54],
    [1, 0.48]
  ];
  const palette = [0x9b543e, 0xb2694b, 0x874732, 0xa66048, 0xb87954, 0x9b5642, 0xce9066, 0xc18962];
  function vertex(j, level) {
    const [x, z, dy] = corners[j % count],
      [y, r] = strata[level];
    return [x * r, y + (level ? dy : 0), z * r];
  }
  function triangle(a, b, c, tint) {
    const color = new T.Color(tint);
    pos.push(...a, ...b, ...c);
    for (let k = 0; k < 3; k++) colors.push(color.r, color.g, color.b);
  }
  for (let j = 0; j < count; j++) {
    for (let i = 0; i < strata.length - 1; i++) {
      const a = vertex(j, i),
        b = vertex(j + 1, i),
        c = vertex(j, i + 1),
        d = vertex(j + 1, i + 1);
      triangle(a, c, b, palette[i]);
      triangle(c, d, b, palette[i]);
    }
    triangle(vertex(j, 7), [0, 1.02, 0], vertex(j + 1, 7), palette[7]);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}
function mergeGeometries(pieces) {
  const group = new T.Group();
  const mat = new T.MeshBasicMaterial();
  for (const piece of pieces) group.add(new T.Mesh(piece, mat));
  weld(group);
  mat.dispose();
  return group.children[0].geometry;
}
function cactus() {
  const pieces = [];
  function stem(x, y, h, r, tilt = 0) {
    const profile = [
      [r, -h / 2],
      [r * 0.89, h * 0.32],
      [r * 0.72, h * 0.49],
      [r * 0.34, h * 0.53],
      [0, h * 0.54]
    ];
    pieces.push(
      new T.LatheGeometry(
        profile.map(([r, y]) => new T.Vector2(r, y)),
        6
      )
        .rotateZ(tilt)
        .translate(x, y, 0)
    );
  }
  stem(0, 0.84, 1.68, 0.125);
  stem(0.21, 0.7, 0.46, 0.085, -1.03);
  stem(0.4, 1.02, 0.54, 0.081);
  stem(-0.15, 0.94, 0.33, 0.079, 1.15);
  stem(-0.3, 1.15, 0.4, 0.075);
  return mergeGeometries(pieces);
}
function shrub() {
  const rand = random(18),
    pieces = [];
  for (let i = 0; i < 5; i++) {
    const a = i * 2.4,
      r = i === 0 ? 0 : 0.19 + rand() * 0.16;
    pieces.push(
      new T.IcosahedronGeometry(1, 0)
        .scale(0.3, 0.21 + rand() * 0.12, 0.32)
        .translate(r * Math.cos(a), 0.16 + rand() * 0.035, r * Math.sin(a))
    );
  }
  return mergeGeometries(pieces);
}
export function buildDesert(scene) {
  const root = new T.Group();
  scene.add(root);
  const rock = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  // Keep the skyline outside the complete orbit, including the portrait
  // overview. The elevated bluffs sit above the denser ground-level dust.
  rock.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <fog_vertex>',
      '#include <fog_vertex>\n#ifdef USE_FOG\n vFogDepth *= 0.60;\n#endif'
    );
  };
  const green = new T.MeshLambertMaterial({ color: 0x697249, flatShading: true });
  const sage = new T.MeshLambertMaterial({ color: 0x899075, flatShading: true });
  const counts = quality.low ? [1, 1, 3, 7] : [2, 2, 6, 14],
    span = 48,
    cells = 13;
  const sets = [sandstone(false), sandstone(true), cactus(), shrub()].map((geo, i) => {
    const inst = new T.InstancedMesh(geo, [rock, rock, green, sage][i], counts[i] * cells);
    inst.frustumCulled = false;
    root.add(inst);
    return inst;
  });
  const dummy = new T.Object3D();
  let last, anchor;
  function update(art) {
    if (!art.railway) return;
    const index = Math.floor(art.distance / span);
    if (index !== last) {
      last = index;
      anchor = art.railway.sample(index * span);
      for (let j = 0; j < cells; j++) {
        const cell = index + j - 6;
        sets.forEach((set, kind) => {
          const rand = random(Math.imul(cell, 73856093) + kind * 3793 + 4014);
          for (let i = 0; i < counts[kind]; i++) {
            const p = art.railway.sample((cell + rand()) * span);
            const sign = (i + cell) % 2 === 0 ? 1 : -1;
            const side = sign * (kind < 2 ? 201 + rand() * 58 : 7 + rand() * 62);
            dummy.position.set(
              p.x + Math.sin(p.yaw) * side - anchor.x,
              -0.6,
              p.z + Math.cos(p.yaw) * side - anchor.z
            );
            dummy.rotation.set(0, rand() * 6.28, 0);
            if (kind === 0) dummy.scale.set(12 + rand() * 17, 9 + rand() * 17, 10 + rand() * 9);
            else if (kind === 1) dummy.scale.set(2.4 + rand() * 4, 8 + rand() * 18, 3 + rand() * 4);
            else dummy.scale.setScalar(0.52 + rand() * (kind === 2 ? 1.12 : 1.55));
            if (kind < 2) dummy.scale.multiplyScalar(1.4);
            dummy.updateMatrix();
            set.setMatrixAt(j * counts[kind] + i, dummy.matrix);
          }
        });
      }
      for (const set of sets) set.instanceMatrix.needsUpdate = true;
    }
    const p = art.frame.local(anchor);
    root.position.set(BIG_BOY_SPECS.layout.rearEngine.midX + p.x, 0, p.z);
    root.rotation.y = -art.frame.origin.yaw;
  }
  return { update, root };
}

// Tile in surveyed world coordinates. Recentring by a whole tile keeps both
// the texture phase and precision stable arbitrarily far along the line.
export function buildSand() {
  const size = 128,
    data = new Uint8Array(size * size * 4),
    rand = random(1492);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const a = (2 * Math.PI * x) / size,
        b = (2 * Math.PI * y) / size;
      const value = 188 + 9 * Math.sin(a + 3 * Math.sin(b)) + 7 * Math.cos(a * 3 + b * 2) + rand() * 38;
      data.set([value, value * 0.97, value * 0.92, 255], 4 * (y * size + x));
    }
  const map = new T.DataTexture(data, size, size);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(200, 200);
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  const material = new T.MeshLambertMaterial({ map });
  const ground = new T.Mesh(new T.PlaneGeometry(2400, 2400).rotateX(-Math.PI / 2), material);
  ground.receiveShadow = true;
  function update(frame) {
    const origin = frame.origin;
    const tile = frame.local({
      x: 12 * Math.floor(origin.x / 12),
      z: 12 * Math.floor(origin.z / 12),
      yaw: 0
    });
    ground.position.set(BIG_BOY_SPECS.layout.rearEngine.midX + tile.x, -0.59, tile.z);
    ground.rotation.y = tile.yaw;
  }
  return { ground, material, update };
}
