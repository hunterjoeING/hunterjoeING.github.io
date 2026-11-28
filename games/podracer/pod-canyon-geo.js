import * as THREE from 'three';
import { LENGTH, JUMP, halfWidth, wallHeight, overhang, fbm, noise, islandRadius, islandCenter, caveShade, racingLine, smooth } from './pod-course.js?v=0.2.0';
const v = new THREE.Vector3(), c = new THREE.Color();
function buffer() { return { positions: [], colors: [], uv: [], indices: [] }; }
function vertex(b, track, s, u, y, color) {
  track.trackToWorld(s, u, y, v);
  b.positions.push(v.x, v.y, v.z);
  if (color) {
    b.colors.push(color.r, color.g, color.b);
    b.uv.push(u / 10, s / 12);
  }
}
function strip(b, first, cols, row, flip = false) {
  if (!row)
    return;
  let a = first + (row - 1) * cols;
  for (let i = 0; i < cols - 1; i++, a++) {
    if (flip)
      b.indices.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
    else
      b.indices.push(a, a + 1, a + cols, a + 1, a + cols + 1, a + cols);
  }
}
function mesh(parent, b, mat, castShadow = true) {
  if (!b.indices.length)
    return;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(b.positions, 3));
  if (b.colors.length) {
    g.setAttribute('color', new THREE.Float32BufferAttribute(b.colors, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
  }
  g.setIndex(b.indices);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, mat);
  m.receiveShadow = true;
  m.castShadow = castShadow;
  parent.add(m);
}
// Relative elevation, outward terrace offset. Talus joins the sand at the first vertex.
const PROFILE = [[0, 0], [.06, 1.7], [.14, 3.8], [.16, 3.2], [.175, 5.3],
[.29, 5.0], [.32, 4.5], [.33, 7.0], [.46, 6.3], [.47, 8.8], [.62, 7.5],
[.645, 7.0], [.656, 10.5], [.80, 9.7], [.82, 12.2], [.96, 11.6], [1, 13], [1.02, 18], [.98, 28]];
const CROSS = [-1, -.93, -.76, -.5, -.25, 0, .25, .5, .76, .93, 1];
const rim = [-1.28, -1.16, ...CROSS, 1.16, 1.28];
const FLOOR = rim.flatMap((t, i) => i ? [(rim[i - 1] * 2 + t) / 3, (rim[i - 1] + t * 2) / 3, t] : [t]);
const floorU = (t, width) => Math.sign(t) * (Math.min(1, Math.abs(t)) * (width + 2) + Math.max(0, Math.abs(t) - 1) * 33);
function floorY(t, n) {
  return smooth(.8, 1, Math.abs(t)) * (.58 + n * .55) + Math.max(0, Math.abs(t) - 1) * (13 + n * 4);
}
// The driveable takeoff and landing plane coincide with the physics. Outside
// the lanes the break winds up both shoulders, sharing the sand's rim vertices.
function rimShift(s, u) {
  const lip = s < (JUMP.lip + JUMP.end) / 2 ? JUMP.lip : JUMP.end;
  const influence = 1 - smooth(0, 22, Math.abs(s - lip));
  return influence * smooth(13.8, 24.5, Math.abs(u)) * (noise(u * .18, lip * .12) * 7 + Math.sin(u * .23) * 3 - 3);
}
const chasmCut = s => smooth(JUMP.lip - 4, JUMP.lip + 11, s) * (1 - smooth(JUMP.end - 12, JUMP.end + 4, s));
const FLOOR_DEPTH = 28;
export function ravineBed(s, u) {
  return -FLOOR_DEPTH + 3.3 * fbm(s * .09, u * .14, 12) + .9 * Math.sin(u * .38 + s * .16);
}
function buildChasm(track, stone) {
  const b = buffer(), w = halfWidth(JUMP.lip);
  const faces = [[0, 0], [.7, .3], [1.8, -1], [2.3, 1.3], [4.8, 2.6], [5.3, .6], [8.3, 1.1], [8.9, 3.2],
  [12, 3.8], [12.7, 1.5], [16, 2.1], [16.8, 4.7], [21, 5.5], [22, 3.9], [29, 6.4], [33, 8.1]];
  for (const lip of [JUMP.lip, JUMP.end]) {
    const first = b.positions.length / 3, dir = lip === JUMP.lip ? 1 : -1;
    for (let row = 0; row < faces.length; row++) {
      const [depth, shelf] = faces[row];
      for (const t of FLOOR) {
        const u = floorU(t, w), n = noise(u * .15, lip * .05);
        const broken = fbm(u * .15, depth * .10, lip);
        const joint = noise(u * .36, lip * .08, 39);
        const reach = shelf + Math.min(1, depth * .45) * (broken * 9 + joint * 3.6 - 4);
        const bed = floorY(t, n) - depth + Math.min(1, depth * .5) * (1.8 * broken + .9 * joint - 1.2);
        c.setScalar(1 - .58 * smooth(3, 30, depth));
        vertex(b, track, lip + rimShift(lip, u) + dir * reach, u, bed, c);
      }
      strip(b, first, FLOOR.length, row, dir < 0);
    }
  }
  const first = b.positions.length / 3;
  for (let row = 0; row <= 26; row++) {
    const s = JUMP.lip - 6 + row * 3;
    for (const t of FLOOR) {
      const u = floorU(t, w);
      const n = fbm(s * .061, u * .22, 37);
      const shoulder = smooth(.65, 1.28, Math.abs(t));
      const y = ravineBed(s, u) + shoulder * (14.5 + 5 * n);
      c.setRGB(.29 + .17 * n + .15 * shoulder, .24 + .15 * n + .12 * shoulder, .23 + .15 * n + .12 * shoulder);
      vertex(b, track, s, u, y, c);
    }
    strip(b, first, FLOOR.length, row);
  }
  const darkRock = stone.clone();
  darkRock.vertexColors = true;
  darkRock.onBeforeCompile = stone.onBeforeCompile;
  mesh(track.group, b, darkRock);
}

// Heights and half-widths of exposed strata on the central mesa, from foot to crown.
const ISLAND = [[1, -.035], [.98, .06], [.85, .15], [.83, .235], [.97, .252], [.95, .29],
[.72, .32], [.68, .48], [.85, .50], [.82, .54], [.59, .59], [.59, .75], [.74, .77],
[.71, .81], [.56, .85], [.53, .93], [.64, .95], [.59, 1], [.43, 1.04]];
const islandOutline = [...ISLAND.map(([u, h]) => [-u, h]), [0, 1.06], ...ISLAND.slice().reverse()];
// Support vertices confine the interpolated bevel normal to a narrow strip.
// Metres of exposed wall between ledges retain a distinct normal for each face.
const islandProfile = islandOutline.flatMap(([u, h], i) => {
  if (!i) return [[u, h]];
  const [prevU, prevH] = islandOutline[i - 1];
  return [.12, .88, 1].map(t => [prevU + (u - prevU) * t, prevH + (h - prevH) * t]);
});
function addIsland(b, track, start) {
  let first = b.positions.length / 3, row = 0;
  for (let s = start; s <= start + 60; s += 1.5) {
    const radius = islandRadius(s);
    if (radius < .001) {
      row = 0;
      first = b.positions.length / 3;
      continue;
    }
    for (const [u, h] of islandProfile) {
      const side = Math.sign(u);
      const n = fbm(s * .073, side * 7 + h * .78, 77);
      const scallop = noise(s * .091, side * 9 + .29 * h, 97);
      const seam = smooth(.59, .81, noise(s * .24 + h * .33, side * 23, 27));
      const channel = .22 * scallop + .20 * seam + .06 * n;
      const weathering = smooth(.36, .78, noise(s * .089 + h * .6, side * 5 + h * 5.3, 29));
      const eroded = Math.sign(u) * Math.min(Math.abs(u), .98 - .53 * smooth(.05, 1, h));
      const width = (u + .8 * weathering * (eroded - u)) * (1 - channel * (.63 + .37 * smooth(0, .2, h)));
      const height = h * (1.48 + .61 * n) + .10 * smooth(0, .15, h) * (scallop - .5);
      vertex(b, track, s, islandCenter(s) + radius * width, radius * height - .25);
    }
    strip(b, first, islandProfile.length, row++);
  }
}
export function buildCanyon(track, rock, tex) {
  const sand = new THREE.MeshStandardMaterial({ map: tex.sandAlbedo, bumpMap: tex.sandBump,
    bumpScale: .085, vertexColors: true, roughness: .98, side: THREE.DoubleSide });
  sand.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec2 vSand;\n' + shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vSand=uv*vec2(10.,12.);');
    shader.fragmentShader = `
   varying vec2 vSand;
   float sandHash(vec2 p){return fract(sin(dot(mod(p,439.),vec2(13.17,79.41)))*4753.17);}
   float sandNoise(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(sandHash(i),sandHash(i+vec2(1.,0.)),f.x),
     mix(sandHash(i+vec2(0.,1.)),sandHash(i+1.),f.x),f.y);
   }
   ` + shader.fragmentShader.replace('#include <color_fragment>', `
    #include <color_fragment>
    vec2 p=vSand;
    float deposit=sandNoise(p*.103)+.43*sandNoise(p*.27);
    float gravel=smoothstep(.78,1.02,deposit);
    float pebble=smoothstep(.56,.83,sandNoise(p*3.8));
    diffuseColor.rgb*=mix(vec3(.98,.93,.85),vec3(.66,.65,.70),gravel);
    diffuseColor.rgb*=1.+gravel*(pebble*.32-.17);
    float plate=smoothstep(.96,1.13,deposit);
    float joint=1.-smoothstep(.02,.08,abs(sandNoise(p*.95)-.51));
    diffuseColor.rgb*=1.-plate*(joint*.14+.06);
   `);
  };
  buildChasm(track, rock);
  for (let start = 0; start < LENGTH; start += 60) {
    const ground = buffer(), stone = buffer();
    for (let row = 0; row <= 20; row++) {
      const s = start + row * 3, w = halfWidth(s);
      for (const t of FLOOR) {
        const u = floorU(t, w), foot = smooth(.8, 1, Math.abs(t));
        const n = noise(u * .15, s * .05), pavement = smooth(.54, .75, n);
        const line = Math.exp(-Math.pow((u - racingLine(s)) / 2.8, 2));
        c.setRGB(.94 - .16 * pavement - .13 * line - .19 * foot, .88 - .13 * pavement - .13 * line - .25 * foot, .78 - .10 * pavement - .15 * line - .29 * foot);
        vertex(ground, track, s + rimShift(s,u), u, floorY(t,n), c);
      }
      if (s <= JUMP.lip || s > JUMP.end)
        strip(ground, 0, FLOOR.length, row);
    }
    for (const side of [-1, 1]) {
      const first = stone.positions.length / 3;
      for (let row = 0; row <= 20; row++) {
        const s = start + row * 3, w = halfWidth(s);
        track.trackToWorld(s, side * w, 0, v);
        const x = v.x, z = v.z;
        const mass = fbm(x * .021, z * .021, 31), block = noise(x * .13, z * .13, 83);
        const bluff = noise(x * .009, z * .009, 921);
        const h = wallHeight(s) * (.38 + 1.15 * mass + .18 * block + .42 * bluff);
        const slot = overhang(s)/5.4;
        const apron = (1.5 + 7.5 * bluff)*(1-.63*slot);
        const cut = chasmCut(s);
        for (const [t, ledge] of PROFILE) {
          const n = noise(x * .09 + t * .8, z * .09 - t * .6);
          const joint = noise(x*.19 + t*.35, z*.19 - t*.29, 149);
          const fissure = smooth(.56,.85,joint) * (2.4 + slot*2.5);
          const flute = noise(x * .064 + t * 1.55, z * .064 - t * .72, 401);
          const relief = (mass * 4.3 + block * 2.4 + fissure * 1.7 + flute * 5.8 - 3.4) * Math.min(t * 8, 1);
          const lip = overhang(s) * Math.sin(Math.PI * t) * smooth(.15, .48, t);
          const u = side * (w + 1.5 + apron * Math.min(t * 5, 1) + ledge * (1 - .22 * slot) + relief - lip + cut*(5+3*block));
          vertex(stone, track, s, u, t * h * (1-.25*cut) - cut*(17+3*block) + (1.9 * block + 1.4 * n - .9) * Math.min(1, t * 8) - (t === 0 ? .65 : 0));
        }
        strip(stone, first, PROFILE.length, row, side < 0);
      }
    }
    addIsland(stone, track, start);
    const roofStart = stone.positions.length / 3;
    let roofRow = 0;
    for (let s = Math.max(start, 1932); s <= Math.min(start + 60, 2442); s += 3) {
      for (const t of CROSS) {
        const y = 9.5 + 3 * (1 - t * t) + 2 * noise(s * .07, t * 3) + 5 * (1 - caveShade(s));
        vertex(stone, track, s, t * (halfWidth(s) + 10), y);
      }
      strip(stone, roofStart, CROSS.length, roofRow++, true);
    }
    mesh(track.group, ground, sand, false);
    mesh(track.group, stone, rock);
  }
}
