import { reflectScenery } from './bb-river.js';
import { setSolidShadows } from './bb-shadows.js';
import { cullSurveyedInstances } from './bb-scenery-batch.js';
import { gritPatches } from './bb-gravel.js';
import * as T from 'three';
import { groundLevel, riverCenter, yardFactor, terrainPoint } from './bb-terrain.js';
import { stationOffset, ROUTE_PERIOD } from './bb-route.js';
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
// Four split blocks share an instance. A darker fracture face distinguishes
// loose scree at the base of a slope from the bedded rock of the distant mesas.
function scree() {
  const pos = [],
    colors = [], normals = [];
  for (const [x, z, r, tilt] of [
    [0, 0, 0.68, 0.28],
    [0.82, 0.24, 0.31, -0.46],
    [-0.65, 0.42, 0.24, 0.65],
    [0.29, 0.71, 0.18, -0.34]
  ]) {
    const piece = new T.IcosahedronGeometry(1, r > .4 ? 1 : 0)
      .rotateZ(tilt)
      .rotateY(tilt * 2)
      .scale(r, r * 0.55, r * 0.77)
      .translate(x, 0.14 * r, z);
    const points = piece.attributes.position,
      normal = piece.attributes.normal;
    for (let i = 0; i < points.count; i++) {
      const c = new T.Color(0xa98266).lerp(new T.Color(0xbd997a),.45+.32*normal.getY(i));
      normals.push(normal.getX(i),normal.getY(i),normal.getZ(i));
      pos.push(points.getX(i), points.getY(i), points.getZ(i));
      colors.push(c.r, c.g, c.b);
    }
    piece.dispose();
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geo.setAttribute('normal', new T.Float32BufferAttribute(normals,3));
  return geo;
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
  const rubble = new T.MeshLambertMaterial({vertexColors:true});
  const green = new T.MeshLambertMaterial({ color: 0x697249, flatShading: true });
  const sage = new T.MeshLambertMaterial({ color: 0x899075, flatShading: true });
  const counts = quality.low ? [2, 1, 2, 6, 2] : [3, 2, 5, 12, 4],
    span = 48,
    cells = 13;
  const sets = [sandstone(false), sandstone(true), cactus(), shrub(), scree()].map((geo, i) => {
    const inst = new T.InstancedMesh(geo, [rock, rock, green, sage, rubble][i], counts[i] * cells);
    inst.frustumCulled = false;
    root.add(inst);
    return inst;
  });
  const dummy = new T.Object3D();
  const placeGrit = gritPatches(root, quality.low);
  const refreshVisibility = cullSurveyedInstances(scene, root);
  let last, anchor;
  function update(art) {
    if (!art.railway) return;
    const index = Math.floor(art.distance / span);
    if (index !== last) {
      last = index;
      anchor = art.railway.sample(index * span);
      placeGrit(art, index, anchor);
      const used = sets.map(() => 0);
      for (let j = 0; j < cells; j++) {
        const cell = index + j - 6;
        sets.forEach((set, kind) => {
          const rand = random(
            Math.imul(((cell % (ROUTE_PERIOD / span)) + ROUTE_PERIOD / span) % (ROUTE_PERIOD / span), 73856093) +
              kind * 3793 +
              4014
          );
          for (let i = 0; i < counts[kind]; i++) {
            const station = (cell + rand()) * span;
            const p = art.railway.sample(station);
            const sign = (i + cell) % 2 === 0 ? 1 : -1;
            const talus = kind === 0 && i >= (quality.low ? 1 : 2);
            const side =
              sign *
              (talus
                ? 8 + 42 * rand()
                : kind < 2
                  ? 201 + rand() * 58
                  : 8 + rand() * (50 + 21 * Math.cos(((station * 2 * Math.PI) / ROUTE_PERIOD) * 7)));
            const flat = terrainPoint(p, side);
            dummy.position.set(
              flat.x - anchor.x,
              groundLevel(station, side, quality.low ? 8 : 4) - (talus ? 0.24 : kind < 2 ? 2 : 0.08),
              flat.z - anchor.z
            );
            dummy.rotation.set(0, rand() * 6.28, 0);
            if (kind === 0) dummy.scale.set(12 + rand() * 17, 9 + rand() * 17, 10 + rand() * 9);
            else if (kind === 1) dummy.scale.set(2.4 + rand() * 4, 8 + rand() * 18, 3 + rand() * 4);
            else dummy.scale.setScalar(0.52 + rand() * (kind === 2 ? 1.12 : 1.55));
            if (kind === 4) dummy.scale.multiplyScalar(0.62);
            if (kind < 2) dummy.scale.multiplyScalar(1.4);
            if (talus) {
              dummy.scale.set(1 + 3.4 * rand(), 0.65 + 1.6 * rand(), 1 + 1.6 * rand());
              // A broad sandstone layer may overhang downhill even when its
              // centre is buried. Seat the twelve corners on the tessellated slope.
              const yaw = dummy.rotation.y - p.yaw;
              const co = Math.cos(yaw), sn = Math.sin(yaw);
              for (let k = 0; k < 12; k++) {
                const a = k * Math.PI / 6;
                const x = 1.33 * dummy.scale.x * Math.cos(a), z = 1.33 * dummy.scale.z * Math.sin(a);
                const foot = groundLevel(station + x * co + z * sn, side - x * sn + z * co, quality.low ? 8 : 4);
                dummy.position.y = Math.min(dummy.position.y, foot - .07);
              }
            }
            if (
              (kind >= 2 || talus) &&
              (yardFactor(station, side) > 0.3 || Math.abs(stationOffset(station, riverCenter(side))) < 20)
            )
              continue;
            const cover = 0.68 + 0.3 * Math.sin((station * 10 * Math.PI) / ROUTE_PERIOD + side * 0.044);
            if (kind === 3 && rand() > cover) continue;
            dummy.updateMatrix();
            set.setMatrixAt(used[kind]++, dummy.matrix);
          }
        });
      }
      sets.forEach((set, k) => {
        set.count = used[k];
        set.instanceMatrix.needsUpdate = true;
      });
      refreshVisibility();
    }
    const p = art.frame.local(anchor);
    root.position.set(BIG_BOY_SPECS.layout.rearEngine.midX + p.x, 0, p.z);
    root.rotation.y = -art.frame.origin.yaw;
  }
  setSolidShadows(root);
  reflectScenery(root);
  return { edit:refreshVisibility.edit, update, root, cacti:sets[2] };
}
