import * as THREE from 'three';
import { canvasToSafeDataTexture } from '../../shared/webgl-recovery.js';
import { LENGTH, JUMP, halfWidth, random01, noise } from './pod-course.js?v=0.2.0';
import { ravineBed } from './pod-canyon-geo.js?v=0.2.0';
import { GATES } from './pod-race.js?v=0.2.0';
const obj = new THREE.Object3D(), col = new THREE.Color();
function solid(positions, indices) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

export function fracturedBlock(seed) {
  const g = new THREE.DodecahedronGeometry(1, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = .78 + .28 * noise(x * 4 + y, z * 3, seed);
    p.setXYZ(i, x * k + y * .12, Math.max(-.53, Math.min(.72, y * k)) + .14 * x, z * k - .09 * x);
  }
  g.computeVertexNormals();
  return g;
}
function mesaGeometry(needle) {
  const pos = [], idx = [], n = 11;
  const rings = needle ? [[0, 1], [.24, .68], [.57, .42], [.74, .25], [.79, .46], [.95, .37], [1, .20]]
    : [[0, 1], [.22, .78], [.29, .70], [.35, .73], [.58, .50], [.64, .54], [.91, .49], [.98, .45], [1, .39]];
  for (let j = 0; j < rings.length; j++) {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, wobble = .78 + .34 * random01(i * 57 + 2);
      const r = rings[j][1] * wobble * (.96 + .07 * random01(i + j * 31));
      pos.push(Math.cos(a) * r, rings[j][0] + random01(i * 19) * .03, Math.sin(a) * r);
      const p = j * n + i, q = j * n + (i + 1) % n;
      if (j)
        idx.push(p - n, p, q - n, q - n, p, q);
      if (j === rings.length - 1 && i >= 2)
        idx.push(j * n, p, p - 1);
    }
  }
  return solid(pos, idx);
}
function archGeometry(width, seed) {
  const pos = [], idx = [], steps = 28;
  // Cross-section of a sandstone bridge: broken brow, broad crown and recessed soffit.
  // Each pair measures outward and longitudinal distance from the curve's spine.
  const shape = [[-1, -.57], [-.94, -.84], [-.56, -.88], [-.37, -1.04], [.35, -.99], [.42, -.83],
  [.83, -.82], [1, -.53], [.98, .42], [.78, .76], [.53, .78], [.44, 1.02], [-.30, .99], [-.76, .78], [-1, .51]];
  const sides = shape.length, tilt = (random01(seed) - .5) * 5;
  for (let j = 0; j <= steps; j++) {
    const a = Math.PI * j / steps, sn = Math.sin(a), cs = Math.cos(a);
    const footing = cs * cs, brow = noise(j * .16, seed * .19);
    const cx = cs * (width + 7.6) + sn * (1.6 + 2.3 * Math.sin(2 * a + seed));
    const cy = -2 + Math.pow(sn, .55) * (18.8 + 2.1 * random01(seed + 5)) + tilt * Math.sin(2 * a);
    const cz = 2.6 * Math.sin(2 * a + seed) + sn * brow * 1.7;
    for (let i = 0; i < sides; i++) {
      const [radial, along] = shape[i];
      const chip = noise(j * .64, i * .85, seed) - .5;
      const r = radial * (3.9 + 2.4 * footing + 1.55 * brow) + chip * 1.1;
      const z = along * (5.8 + 2.8 * footing + 1.7 * brow) + chip * 1.35;
      pos.push(cx + cs * r, cy + sn * r, cz + z);
      const p = j * sides + i, q = j * sides + (i + 1) % sides;
      if (j) idx.push(p - sides, p, q - sides, q - sides, p, q);
    }
  }
  return solid(pos, idx);
}
function instances(track, geo, mat, items, shadow) {
  const mesh = new THREE.InstancedMesh(geo, mat, items.length);
  let i = 0;
  for (const item of items) {
    const [s, u, y, sx, sy, sz, angle, tilt] = item;
    track.trackToWorld(s, u, y, obj.position, obj.quaternion);
    obj.rotateY(angle || 0);
    obj.rotateZ(tilt || 0);
    obj.scale.set(sx, sy, sz);
    obj.updateMatrix();
    mesh.setMatrixAt(i++, obj.matrix);
  }
  mesh.computeBoundingSphere();
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  track.group.add(mesh);
  return mesh;
}

function jumpGuides(track) {
  const p = new THREE.Vector3(), positions = [], indices = [], colors = [];
  const ochre = new THREE.Color(0xffcd75), dark = new THREE.Color(0x533c32);
  function point(s, u, y, color) {
    track.trackToWorld(s, u, y, p);
    positions.push(p.x, p.y, p.z);
    colors.push(color.r, color.g, color.b);
  }
  function chevron(s, u, width, length, thickness, y, color) {
    const i = positions.length / 3;
    for (const [x, z] of [[-width, -length], [0, 0], [width, -length], [-width, -length - thickness], [0, -thickness], [width, -length - thickness]])
      point(s + z, u + x, y, color);
    indices.push(i, i + 3, i + 1, i + 1, i + 3, i + 4, i + 1, i + 4, i + 2, i + 2, i + 4, i + 5);
  }
  function uprightArrow(s, u, width, height) {
    const first = positions.length / 3;
    for (const [x, y] of [[-1, 0], [0, .68], [1, 0], [-1, -.31], [0, .37], [1, -.31]])
      point(s - .27, u + x * width, height + y, ochre);
    indices.push(first, first + 3, first + 1, first + 1, first + 3, first + 4, first + 1, first + 4, first + 2, first + 2, first + 4, first + 5);
  }
  const posts = [], bands = [];
  for (const side of [-1, 1]) {
    for (const s of [JUMP.lip - 19, JUMP.lip - 11, JUMP.lip - 3, JUMP.end + 4, JUMP.end + 12, JUMP.end + 20]) {
      chevron(s, side * 6.9, 1.8, 2, 1.1, .075, dark);
      chevron(s - .12, side * 6.9, 1.52, 1.72, .63, .085, ochre);
    }
    for (const s of [JUMP.lip - 2, JUMP.end + 2]) {
      const u = side * 12.7;
      const farBank = s > JUMP.end;
      const width = farBank ? 1.45 : .92;
      posts.push([s, u, 1.4, .40, 2.8, .43], [s, u, 2.37, width, 1.55, .48]);
      bands.push([s, u, 1.16, .43, .20, .45]);
      uprightArrow(s, u, width * .45, 2.21);
    }
  }
  const g = solid(positions, indices);
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const paint = new THREE.Mesh(g, new THREE.MeshStandardMaterial({
    vertexColors: true, side: THREE.DoubleSide, roughness: 1,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
  }));
  paint.receiveShadow = true;
  track.group.add(paint);
  const stake = new THREE.BoxGeometry();
  instances(track, stake, new THREE.MeshStandardMaterial({ color: 0x644339 }), posts, true);
  instances(track, stake, new THREE.MeshStandardMaterial({ color: 0xffd289, emissive: 0xbd8237, emissiveIntensity: .30 }), bands, false);
}

export function buildProps(track, rock) {
  const mesa = [], needles = [], branches = [], talus = [], lamps = [], beams = [];
  const qualityMeshes = [];
  jumpGuides(track);
  const rubble = [];
  for (let i = 0; i < 38; i++) {
    const s = JUMP.lip + 12 + random01(304 + i) * 42;
    const u = (random01(593 + i) - .5) * 21;
    const scale = 1 + 2.2 * random01(711 + i);
    rubble.push([s, u, ravineBed(s, u) + scale * .32, scale * 1.3, scale, scale * .85, i]);
  }
  const fallen = instances(track, fracturedBlock(14), rock, rubble, true);
  for (let i = 0; i < fallen.count; i++)
    fallen.setColorAt(i, col.setScalar(.31 + .22 * random01(419 + i)));
  for (let i = 0; i < 190; i++) {
    // Golden-ratio order distributes even a reduced instance count around the entire lap.
    const s = LENGTH * ((i * .61803398875) % 1), sign = i % 2 ? 1 : -1, w = halfWidth(s);
    const n = random01(914 + i), r = random01(452 + i);
    if (i < 90)
      mesa.push([s, sign * (135 + 100 * n), -38, 24 + 40 * r, 71 + 68 * n, 28 + 28 * n, i]);
    if (s > JUMP.lip-15 && s < JUMP.end+10) continue;
    if (i < 100)
      needles.push([s, sign * (w + 10 + n * 46), -2, 3 + 7 * r, 9 + 28 * n, 4 + 6 * r, i]);
    for (let j = 0; j < 7; j++) {
      const v = random01(i * 43 + j);
      talus.push([s + j * 1.8, sign * (w - .2 + 4.6 * v), .68 + v * .88, .46 + 1.46 * v, .44 + 1.3 * n, .63 + 1.4 * r, i + j]);
    }
    if (n > .65) {
      for (let j = 0; j < 5; j++)
        branches.push([s + Math.sin(j) * .25, sign * (w - 1.2) + Math.cos(j) * .25, .75,
          .09 + n * .04, .8 + .55 * r, .08, j * 2.4, .2 + j * .22]);
    }
  }
  for (let s = 1950; s < 2440; s += 19) {
    const sign = s % 2 ? 1 : -1;
    const u = sign * (halfWidth(s) - .48);
    lamps.push([s, u, 1.48, .44, 1.22, .53, s, .25 * sign], [s + .42, u - sign * .52, 1.03, .3, .72, .31, s + .4, -.48 * sign]);
  }
  for (let s = 780; s < 1270; s += 82)
    beams.push([s, 2, 15, 4.2, 30, 1, .1, .31]);
  const wood = new THREE.MeshStandardMaterial({ color: 0x695440, roughness: 1 });
  const amber = new THREE.MeshStandardMaterial({ color: 0xffbd57, emissive: 0xff9a2a, emissiveIntensity: 1.8 });
  const light = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 coord;
   void main(){coord=uv;vec3 p=position;p.x*=1.4-.8*uv.y;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec2 coord;void main(){
   float edge=sin(3.14159*coord.x);float fade=sin(3.14159*coord.y);
   gl_FragColor=vec4(1.,.81,.56,.10*edge*edge*fade*fade);}`
  });
  for (const [geo, mat, items, shadow] of [[mesaGeometry(false), rock, mesa, false], [mesaGeometry(true), rock, needles, true],
    [fracturedBlock(14), rock, talus, true], [new THREE.ConeGeometry(1, 1, 4), wood, branches, false]]) {
    const m = instances(track, geo, mat, items, shadow);
    qualityMeshes.push({ m, max: m.count });
  }
  instances(track, new THREE.OctahedronGeometry(1), amber, lamps, false);
  instances(track, new THREE.PlaneGeometry(1, 1), light, beams, false);
  for (const s of [1362, 1443, 1548, 1650, 1764, 1857]) {
    const m = new THREE.Mesh(archGeometry(halfWidth(s), s), rock);
    track.trackToWorld(s, 0, 0, m.position, m.quaternion);
    m.castShadow = m.receiveShadow = true;
    track.group.add(m);
  }
  // Uprights sit outside the driving envelope. Alternating panels identify the finish.
  const frame = new THREE.MeshStandardMaterial({ color: 0x39474b, metalness: .52, roughness: .48 });
  const panels = [], posts = [], finishPanels = [], finishPosts = [];
  track.finishGate = new THREE.Group();
  track.group.add(track.finishGate);
  for (const gate of GATES) {
    const s = gate % LENGTH, w = halfWidth(s);
    const uprights = s === 0 ? finishPosts : posts;
    const checks = s === 0 ? finishPanels : panels;
    uprights.push([s, -w, 4, .55, 8, .65], [s, w, 4, .55, 8, .65], [s, 0, 8.1, w * 2 + .6, .68, .68]);
    for (let i = 0; i < 16; i++)
      checks.push([s, -w + (i + .5) * w / 8, 8.14, w / 8, .47, .72]);
  }
  for (const [s, label] of [[0, 'START / ZIEL'], [720, 'NADELKLAMM'], [1920, 'BERNSTEINHÖHLE'], [3000, '← WEITE SPUR   ·   ABKÜRZUNG →']]) {
    const canvas = document.createElement('canvas');
    canvas.width = 768;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#273334';
    ctx.fillRect(0, 0, 768, 96);
    ctx.fillStyle = '#f1d3a5';
    ctx.font = 'bold 43px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const _trLbl = window.ArcadeI18n ? window.ArcadeI18n.tr(label) : label;
    ctx.fillText(_trLbl, 384, 48);
    const map = canvasToSafeDataTexture(THREE, canvas, { colorSpace: THREE.SRGBColorSpace });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 1.3), new THREE.MeshBasicMaterial({ map, color: 0xf9e6c7 }));
    track.trackToWorld(s - .45, 0, 8.2, plate.position, plate.quaternion);
    (s === 0 ? track.finishGate : track.group).add(plate);
  }
  const box = new THREE.BoxGeometry();
  instances(track, box, frame, posts, true);
  const panelMaterial = new THREE.MeshBasicMaterial();
  const bar = instances(track, box, panelMaterial, panels, false);
  for (let i = 0; i < bar.count; i++)
    bar.setColorAt(i, col.setHex(i % 4 ? 0x24484d : 0x8de9d9));
  track.finishGate.add(instances(track, box, frame, finishPosts, true));
  const finishBar = instances(track, box, panelMaterial, finishPanels, false);
  track.finishGate.add(finishBar);
  for (let i = 0; i < finishBar.count; i++)
    finishBar.setColorAt(i, col.setHex(i % 2 ? 0x252423 : 0xfff5cf));
  const base = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ color: 0xb58761, roughness: 1 }));
  base.rotation.x = -Math.PI / 2;
  base.position.y = -40;
  track.group.add(base);
  return density => { for (const { m, max } of qualityMeshes)
    m.count = Math.ceil(max * density); };
}
