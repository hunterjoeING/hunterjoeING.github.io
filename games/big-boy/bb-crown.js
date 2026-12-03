import * as T from 'three';
import { bar, weld } from './bb-geometry.js';
import { steamJetMaterial } from './bb-volume-fire.js';
import { BIG_BOY_SPECS } from './specs.js';

const b = BIG_BOY_SPECS.layout.boiler;
export const innerWidth = 1.18,
  archWidth = innerWidth - 0.055;
const radius = b.fireboxWidth / 2 - 0.043,
  thickness = 0.038;
const rear = b.fireboxRearX + 0.035,
  front = b.fireboxFrontX - 0.035;
export const crownHeight = (z) => b.fireboxCrownY - 0.51 * (z / innerWidth) ** 2;
const jacketTop = (z) => b.centerY + Math.sqrt(Math.max(0, radius ** 2 - z ** 2));
export const plugX = -9.25,
  plugZ = -0.115,
  plugY = crownHeight(plugZ);
export const serviceLevel = b.fireboxCrownY + 0.44;
export function jacketSection(z, level, sideLeg) {
  const floor = sideLeg ? b.fireboxGrateY + 0.025 : crownHeight(Math.min(innerWidth, Math.abs(z))) + thickness;
  const roof = Math.max(floor, Math.min(level, jacketTop(z)));
  return [floor, roof];
}

function crownPanel(side, material, end = front) {
  const positions = [];
  const face = (a, b, c, d) => positions.push(...a, ...b, ...c, ...a, ...c, ...d);
  const x = [rear, ...[plugX - 0.1, plugX + 0.1].filter(v => v < end), end];
  const z = [0, -plugZ - 0.1, -plugZ + 0.1, 0.45, 0.65, 0.82, 1, 1.1, innerWidth].map((v) => side * v);
  const point = (x, z, h) => [x, crownHeight(z) + h, z];
  for (let i = 1; i < x.length; i++)
    for (let j = 1; j < z.length; j++) {
      const corners = [
        [x[i - 1], z[j - 1]],
        [x[i], z[j - 1]],
        [x[i], z[j]],
        [x[i - 1], z[j]]
      ];
      for (const h of [0, thickness]) {
        if (side < 0 && i === 2 && j === 2) {
          // Square boundary, round threaded bore, same perimeter on both faces.
          for (let n = 0; n < 32; n++) {
            const sector = (k) => {
              const angle = (Math.PI * 2 * k) / 32,
                dx = Math.cos(angle),
                dz = Math.sin(angle);
              const reach = 0.1 / Math.max(Math.abs(dx), Math.abs(dz));
              return [point(plugX + dx * reach, plugZ + dz * reach, h), point(plugX + dx * 0.056, plugZ + dz * 0.056, h)];
            };
            const [a, b] = sector(n),
              [c, d] = sector(n + 1);
            face(a, c, d, b);
          }
        } else face(...corners.map(([px, pz]) => point(px, pz, h)));
      }
      for (const [a, d] of [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0]
      ]) {
        const [px, pz] = corners[a],
          [qx, qz] = corners[d];
        if ((px === qx && (px === end || px === rear)) || (pz === qz && (pz === 0 || Math.abs(pz) === innerWidth)))
          face(point(px, pz, 0), point(qx, qz, 0), point(qx, qz, thickness), point(px, pz, thickness));
      }
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return new T.Mesh(geo, material);
}

// Each strip is a closed prism stretching between the two sheets. Its top
// follows the free surface until it reaches the curved outer wrapper.
function waterSpace(side, mat, end = front) {
  const points = [],
    indices = [],
    strips = [];
  const legStart = innerWidth + .025;
  function strip(z0, z1, leg) {
    const start = points.length / 3,
      indexStart = indices.length;
    for (const z of [z0, z1]) {
      const [floor] = jacketSection(z, serviceLevel, leg);
      for (const x of [rear, end])
        for (const top of [false, true]) {
          points.push(x, floor, z);
        }
    }
    function quad(a, b, c, d) {
      indices.push(start + a, start + b, start + c, start + a, start + c, start + d);
    }
    quad(1, 3, 7, 5);
    // The steel is already the bottom of the water space. A coincident
    // transparent bottom would stipple the crown at grazing angles.
    quad(0, 1, 5, 4);
    quad(2, 6, 7, 3);
    if (Math.abs(z0) < 0.00001 || (leg && Math.abs(z0) === legStart)) quad(0, 2, 3, 1);
    if (Math.abs(z1) === radius) quad(4, 5, 7, 6);
    strips.push({ start, z0, z1, leg, faces: indices.slice(indexStart) });
  }
  for (let j = 0; j < 20; j++) strip((side * innerWidth * j) / 20, (side * innerWidth * (j + 1)) / 20, false);
  strip(side * innerWidth, side * legStart, false);
  for (let j = 0; j < 8; j++)
    strip(
      side * (legStart + ((radius - legStart) * j) / 8),
      side * (legStart + ((radius - legStart) * (j + 1)) / 8),
      true
    );
  const geom = new T.BufferGeometry(),
    pos = new T.Float32BufferAttribute(points, 3);
  geom.setIndex(indices);
  geom.setAttribute('position', pos);
  const mesh = new T.Mesh(geom, mat);
  mesh.name = 'firebox-water';
  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  return {
    mesh,
    update(level) {
      let count = 0;
      for (const { start, z0, z1, leg, faces } of strips) {
        const [a, topA] = jacketSection(z0, level, leg),
          [b, topB] = jacketSection(z1, level, leg);
        if (topA <= a && topB <= b) continue;
        for (const i of [1, 3]) {
          pos.setY(start + i, topA);
          pos.setY(start + 4 + i, topB);
        }
        geom.index.array.set(faces, count);
        count += faces.length;
      }
      geom.index.needsUpdate = true;
      geom.setDrawRange(0, count);
      pos.needsUpdate = true;
      // Unused index slots must not influence the normals of an exposed shore.
      geom.index.array.fill(0, count);
      geom.computeVertexNormals();
    }
  };
}

export function buildCrown(m) {
  const root = new T.Group(),
    near = new T.Group(),
    far = new T.Group();
  const witness = new T.Group();
  witness.name = 'transverse-water-leg';
  root.add(far, near, witness);
  const metal = m.castSteel.clone();
  metal.color.setHex(0x514b47);
  metal.side = T.DoubleSide;
  const waterLine = { value: serviceLevel };
  metal.onBeforeCompile = (shader) => {
    shader.uniforms.waterLine = waterLine;
    shader.vertexShader =
      'varying float sheetHeight;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsheetHeight=position.y;');
    shader.fragmentShader =
      'varying float sheetHeight; uniform float waterLine;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=smoothstep(waterLine,waterLine+.08,sheetHeight);'
      );
  };
  const wet = new T.MeshPhongMaterial({
    color: 0x2d8192,
    specular: 0x9abdc5,
    shininess: 54,
    transparent: true,
    opacity: 0.55,
    emissive: 0x174c60,
    side: T.DoubleSide,
    depthWrite: false
  });
  wet.forceSinglePass = true;
  // The cut face shows the colour of the water column; a thin meniscus
  // follows the actual level even when only the lateral legs still hold water.
  wet.onBeforeCompile = shader => {
    shader.uniforms.waterLine = waterLine;
    shader.vertexShader = 'varying float waterY;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nwaterY=position.y;');
    shader.fragmentShader = 'varying float waterY; uniform float waterLine;\n' + shader.fragmentShader.replace(
      '#include <emissivemap_fragment>', `#include <emissivemap_fragment>
       float depth=max(0.,waterLine-waterY);
       float meniscus=1.-smoothstep(.004,.023,depth);
       totalEmissiveRadiance+=vec3(.11,.40,.45)*meniscus;
       diffuseColor.rgb*=mix(vec3(1.),vec3(.28,.65,.79),smoothstep(.0,.85,depth));
       diffuseColor.a+=.14*meniscus;`);
  };
  const volumes = [];
  let fireSideRoof;
  for (const [side, g, end] of [[-1, far, front], [1, near, front], [1, witness, rear+.69]]) {
    const roof = crownPanel(side, metal, end);
    g.add(roof);
    if (g === near) fireSideRoof = roof;
    const stays = new T.Group();
    for (const z0 of [0.33, 0.68, 0.99]) {
      const z = side * z0;
      for (let x = rear + 0.2; x < end - 0.1; x += 0.48) {
        bar(stays, m.castSteelDark, [x, crownHeight(z) - 0.012, z], [x, jacketTop(z) + 0.015, z], 0.025, 8);
        bar(stays, m.castSteel, [x, crownHeight(z) - 0.021, z], [x, crownHeight(z) + 0.015, z], 0.041, 8);
      }
    }
    // Inner side sheets continue down to the mud ring.
    const bottom = b.fireboxGrateY + 0.02,
      top = crownHeight(innerWidth);
    const wall = new T.Mesh(new T.BoxGeometry(end - rear, top - bottom, 0.024), m.smokeboxGraphite);
    wall.position.set((end + rear) / 2, (top + bottom) / 2, side * (innerWidth + 0.012));
    g.add(weld(stays), wall);
    const volume = waterSpace(side, wet, end);
    volumes.push(volume);
    g.add(volume.mesh);
  }
  const plug = new T.Group();
  plug.name = 'fusible-plug';
  plug.position.set(plugX, plugY, plugZ);
  const bronze = m.brass.clone();
  bronze.color.setHex(0xb2793d);
  // Annular plug extends above the sheet into water. The open bore stays
  // visible after the alloy melts out of the fire-side hexagon.
  function sleeve(radius, inner, h0, h1, n) {
    const profile = [
      [inner, h0],
      [radius, h0],
      [radius, h1],
      [inner, h1],
      [inner, h0]
    ].map(([r, y]) => new T.Vector2(r, y));
    plug.add(new T.Mesh(new T.LatheGeometry(profile, n), bronze));
  }
  sleeve(0.056, 0.026, -0.058, 0.09, 32);
  sleeve(0.082, 0.026, -0.084, -0.041, 6);
  for (let i = 0; i < 5; i++) sleeve(0.059, 0.053, 0.041 + i * 0.009, 0.046 + i * 0.009, 26);
  weld(plug);
  far.add(plug);
  const core = bar(plug, m.polishedSteel, [0, -0.091, 0], [0, 0.089, 0], 0.0255, 24);
  const drop = new T.Mesh(new T.SphereGeometry(0.023, 12, 8), m.polishedSteel);
  plug.add(drop);
  const stream = bar(plug, m.polishedSteel, [0, -0.091, 0], [0, -0.093, 0], 0.014, 12);
  const steam = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), steamJetMaterial(0.21), 24);
  steam.renderOrder = 7;
  steam.frustumCulled = false;
  plug.add(steam);
  const placement = new T.Object3D();
  let lastLevel;
  function update(level, time = -1) {
    waterLine.value = level;
    if (level !== lastLevel) {
      for (const v of volumes) v.update(level);
      lastLevel = level;
    }
    const exposed = Math.max(0, Math.min(1, (plugY - level) / 0.52));
    metal.emissive.setHex(0xe4340b);
    metal.emissiveIntensity = time >= 0 ? exposed * Math.min(1, Math.max(0, (time - 7) / 6)) * 0.86 : 0;
    const melt = exposed > 0 ? T.MathUtils.clamp((time - 16.35) / 1.3, 0, 1) : 0;
    core.scale.y = 0.18 * (1 - melt * 0.999);
    core.position.y = 0.089 * melt - 0.001;
    drop.visible = melt > 0 && melt < 1;
    drop.position.y = -0.095 - 0.42 * melt * melt;
    drop.scale.y = 1 + 1.6 * melt;
    stream.visible = melt > 0.018 && melt < 0.74;
    stream.scale.set(0.015 * (1 - melt), Math.abs(drop.position.y + 0.085), 0.015 * (1 - melt));
    stream.position.y = (drop.position.y - 0.085) / 2;
    const wasVenting = steam.visible;
    steam.visible = melt > 0.23 && time < 25;
    if (wasVenting && !steam.visible) {
      placement.matrix.identity();
      for (let i = 0; i < steam.count; i++) steam.setMatrixAt(i, placement.matrix);
      steam.instanceMatrix.needsUpdate = true;
    }
    if (steam.visible)
      for (let i = 0; i < steam.count; i++) {
        const u = (i / steam.count + time * 1.6) % 1,
          r = 0.014 + 0.068 * u;
        placement.position.set(Math.sin(i * 2.4 + time) * r - 0.16 * u * u, -0.09 - 0.98 * u, 0.09 * u + Math.cos(i * 2.4) * r * 0.35);
        placement.scale.set(r, 0.072 + 0.095 * u, r);
        placement.updateMatrix();
        steam.setMatrixAt(i, placement.matrix);
      }
    steam.instanceMatrix.needsUpdate = steam.visible;
  }
  function setSection(section, inside = false) {
    near.visible = !section;
    witness.visible = section && !inside;
    // In the internal shot the camera is inside the fire space. Keep the
    // near crown in the ceiling, even though its side sheet is sectioned away.
    const host = inside ? root : near;
    if (fireSideRoof.parent !== host) host.add(fireSideRoof);
  }
  setSection(false);
  update(serviceLevel);
  return { root, near, plug, core, drop, steam, metal, update, setSection };
}
