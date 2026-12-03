import * as T from 'three';
import { box, bar, mesh, plate, weld } from './bb-geometry.js';
import { paintedBoards } from './bb-town-paint.js';
import { bakePaint } from './bb-scenery-batch.js';
import { bench, crate, barrel, wagon, windpump } from './bb-town-props.js';
import { FORMATION } from './bb-terrain.js';

const names = ['RED BUTTE', 'SILVER SPUR', 'GENERAL STORE', 'SHERIFF’S OFFICE', 'PIONEER HOTEL', 'RED BUTTE'];
const sub = [
  'UNION PACIFIC  •  DEPOT',
  'S A L O O N',
  'DRY GOODS   &   PROVISIONS',
  'COUNTY OF RED BUTTE',
  'R O O M S   &   B O A R D',
  'ELEV.  4,218 FT.'
];
const colors = ['#234640', '#683529', '#36504b', '#283d4b', '#60412e', '#304138'];
function signAtlas() {
  if (typeof document === 'undefined') return new T.Texture();
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  for (let n = 0; n < names.length; n++) {
    const x = (n % 2) * 512,
      y = Math.floor(n / 2) * 160;
    ctx.fillStyle = colors[n];
    ctx.fillRect(x, y, 512, 160);
    for (const margin of [5, 10]) {
      ctx.lineWidth = margin === 5 ? 3 : 1.5;
      ctx.strokeStyle = '#e2c388';
      ctx.strokeRect(x + margin, y + margin, 512 - margin * 2, 160 - margin * 2);
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffedc8';
    ctx.font = 'bold 66px Georgia, serif';
    ctx.fillText(names[n], x + 256, y + 67, 470);
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText(sub[n], x + 256, y + 118, 464);
  }
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}
function glowMap() {
  const n = 32,
    data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const r2 = ((x + 0.5 - n / 2) ** 2 + (y + 0.5 - n / 2) ** 2) / (n * n * 0.25);
      data.set([255, 177, 80, Math.round((255 * Math.max(0, 1 - r2) ** 3) / (1 + 5 * r2))], 4 * (y * n + x));
    }
  const tex = new T.DataTexture(data, n, n);
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
export function buildTown(low) {
  const root = new T.Group(),
    solid = new T.Group(),
    windows = new T.Group(),
    lettering = new T.Group(),
    glows = new T.Group();
  const m = Object.fromEntries(
    Object.entries({
      wood: 0x9c7048,
      deck: 0xad8460,
      trim: 0xe9ca96,
      iron: 0x47443c,
      zinc: 0xa09d89,
      canvas: 0xe3ceb0,
      stone: 0x97795d,
      roof: 0x555954,
      shadow: 0x483e35,
      depot: 0x9d784b,
      saloon: 0x984f3c,
      store: 0x64837a,
      sheriff: 0x667882,
      hotel: 0xc49b63,
      brick: 0x955643
    }).map(([k, color]) => [k, new T.MeshLambertMaterial({ color })])
  );
  for (const name of ['wood', 'deck', 'depot', 'saloon', 'store', 'sheriff', 'hotel', 'roof'])
    m[name].userData.grain = true;
  const glass = new T.MeshLambertMaterial({ color: 0x547175, emissive: 0xffae51, emissiveIntensity: 0 });
  const lantern = glass.clone();
  const skyPane = glass.clone();
  skyPane.color.setHex(0x93a7a5);
  const ink = new T.MeshLambertMaterial({
    map: signAtlas(),
    color: 0xffffff,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -6
  });
  const shade = new T.Group();
  const shadeMat = new T.MeshBasicMaterial({
    map: glowMap(),
    color: 0x3c2b22,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const glow = new T.MeshBasicMaterial({
    map: glowMap(),
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    color: 0xffc284
  });
  function sign(x, y, z, w, h, n) {
    box(solid, m.trim, x, y, z, w + 0.14, h + 0.12, 0.14);
    const geo = new T.PlaneGeometry(w, h),
      uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(
        i,
        ((n % 2) * 512 + 2 + 508 * uv.getX(i)) / 1024,
        1 - (Math.floor(n / 2) * 160 + 2 + 156 * (1 - uv.getY(i))) / 512
      );
    }
    mesh(lettering, ink, geo, x, y, z - 0.073).rotation.y = Math.PI;
  }
  function windowAt(x, y, z, w, h, back = false) {
    const s = back ? 1 : -1;
    box(solid, m.trim, x, y, z, w + 0.17, h + 0.18, 0.115);
    box(windows, glass, x, y, z + s * 0.068, w, h, 0.03);
    box(windows, skyPane, x, y + h * 0.285, z + s * 0.091, w - 0.024, h * 0.39, 0.018);
    for (const xx of [x - w * 0.25, x + w * 0.25]) box(solid, m.shadow, xx, y, z + s * 0.095, 0.034, h, 0.035);
    box(solid, m.trim, x, y + 0.06, z + s * 0.094, w, 0.051, 0.041);
    box(solid, m.trim, x, y - h / 2 - 0.105, z + s * 0.042, w + 0.28, 0.08, 0.23);
  }
  function lamp(x, y, z, floor) {
    bar(solid, m.iron, [x, y + 0.39, z], [x, y + 0.85, z], 0.028, 6);
    box(solid, m.iron, x, y + 0.22, z, 0.32, 0.11, 0.32);
    box(windows, lantern, x, y, z, 0.22, 0.35, 0.22);
    box(solid, m.iron, x, y - 0.22, z, 0.28, 0.09, 0.28);
    for (const a of [-0.11, 0.11])
      for (const b of [-0.11, 0.11])
        bar(solid, m.iron, [x + a, y - 0.19, z + b], [x + a, y + 0.19, z + b], 0.014, 5);
    const pool = mesh(glows, glow, new T.PlaneGeometry(3.2, 2.35), x, floor + 0.008, z);
    pool.rotation.x = -Math.PI / 2;
    const halo = mesh(glows, glow, new T.PlaneGeometry(1.02, 1.02), x, y, z - 0.13);
    halo.rotation.y = Math.PI;
  }
  function platform(x, z, w, d, y) {
    box(solid, m.shadow, x, (y - 0.1) / 2, z, w, y - 0.1, d);
    const count = Math.ceil(w / (low ? 0.34 : 0.24));
    for (let j = 0; j < count; j++)
      box(
        solid,
        j % 5 === 1 ? m.wood : m.deck,
        x - w / 2 + ((j + 0.5) * w) / count,
        y - 0.05,
        z,
        w / count - 0.012,
        0.1,
        d
      );
    box(solid, m.wood, x, y - 0.16, z - d / 2, w, 0.23, 0.12);
  }
  function shell(x, z, w, d, h, paint, base) {
    box(solid, m.stone, x, base / 2, z, w + 0.12, base, d + 0.12);
    box(solid, paint, x, base + h / 2, z, w, h, d);
    const shadow = mesh(shade, shadeMat, new T.PlaneGeometry(w + 5.0, d + 5.2), x, 0.02, z - 1.6);
    shadow.rotation.x = -Math.PI / 2;
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        box(solid, m.trim, x + a * (w / 2 - 0.085), base + h / 2, z + (b * d) / 2, 0.17, h, 0.15);
  }
  function gable(x, z, w, d, h, rise) {
    for (const s of [-1, 1]) {
      const r = box(solid, m.roof, x, h + rise / 2, z + (s * d) / 4, w + 0.5, 0.15, Math.hypot(d / 2, rise) + 0.45);
      r.rotation.x = s * Math.atan2(rise, d / 2);
      box(solid, m.trim, x, h - 0.05, z + s * (d / 2 + 0.18), w + 0.52, 0.16, 0.13);
      for (let xx = -w / 2 + 0.5; xx < w / 2; xx += low ? 1.8 : 1.04) {
        const seam = box(
          solid,
          m.zinc,
          x + xx,
          h + rise / 2 + 0.079,
          z + (s * d) / 4,
          0.021,
          0.032,
          Math.hypot(d / 2, rise) + 0.39
        );
        seam.rotation.x = s * Math.atan2(rise, d / 2);
      }
      const end = plate(
        solid,
        m.wood,
        [
          [-d / 2, 0],
          [0, rise],
          [d / 2, 0]
        ],
        0.09,
        x + (s * w) / 2,
        h,
        z,
        0
      );
      end.rotation.y = Math.PI / 2;
    }
    box(solid, m.zinc, x, h + rise + 0.08, z, w + 0.6, 0.1, 0.17);
  }
  function porch(x, z, w, d, height, floor, posts, awning) {
    const nose = z - d,
      roof = box(solid, awning, x, height + 0.23, z - d / 2, w + 0.42, 0.15, Math.hypot(d, 0.52) + 0.23);
    roof.rotation.x = -Math.atan2(0.52, d);
    box(solid, m.trim, x, height - 0.085, nose, w + 0.38, 0.21, 0.17);
    box(solid, m.shadow, x, height - 0.17, nose + 0.022, w + 0.36, 0.055, 0.19);
    for (let i = 0; i < posts; i++) {
      const xx = x - w / 2 + 0.23 + ((w - 0.46) * i) / (posts - 1);
      box(solid, m.trim, xx, (height + floor) / 2, nose, 0.155, height - floor, 0.155);
      for (const sign of [-1, 1])
        bar(solid, m.wood, [xx, height - 0.71, nose], [xx + 0.58 * sign, height - 0.11, nose], 0.072, 4);
    }
    lamp(x + w * 0.28, height - 0.84, nose + 0.22, floor);
  }
  function chimney(x, z, y) {
    box(solid, m.brick, x, y, z, 0.57, 1.8, 0.66);
    box(solid, m.trim, x, y + 0.76, z, 0.68, 0.13, 0.77);
    box(solid, m.shadow, x, y + 0.94, z, 0.62, 0.18, 0.72);
  }
  // Depot with a cross-gabled operator's bay, stone foundation and long platform.
  const dx = -8,
    dz = 14.1;
  platform(dx, 10.05, 29, 6.45, 0.64);
  shell(dx, dz, 18.3, 5.6, 3.8, m.depot, 0.65);
  gable(dx, dz, 18.3, 5.6, 4.45, 1.69);
  chimney(dx + 5, dz + 0.8, 6.08);
  porch(dx, 11.31, 18.6, 3.28, 3.77, 0.64, 6, m.roof);
  shell(dx, 11.05, 3.1, 1.34, 2.94, m.store, 0.65);
  for (const xx of [dx - 6.3, dx - 3.98, dx + 3.98, dx + 6.6]) windowAt(xx, 2.56, 11.24, 1.25, 1.39);
  windowAt(dx, 2.49, 10.34, 2.6, 1.36);
  windowAt(dx + 4, 2.55, 16.98, 1.55, 1.44, true);
  box(solid, m.shadow, dx - 2.53, 1.84, 11.22, 1.03, 2.38, 0.19);
  sign(dx, 4.26, 9.54, 5.9, 1.0, 0);
  for (const xx of [dx - 2.45, dx + 2.45]) bar(solid, m.iron, [xx, 3.89, 9.63], [xx, 3.96, 10.72], 0.044);
  bench(solid, m, dx - 4.8, 0.64, 10.2);
  bench(solid, m, dx + 4.8, 0.64, 10.2);
  wagon(solid, m, dx + 11, 0.64, 9.7, false);
  for (let j = 0; j < 3; j++) box(solid, m.wood, dx - 14.9 - j * 0.32, 0.52 - j * 0.18, 9.7, 0.35, 0.23, 1.92);
  for (const x of [dx - 13.45, dx - 8.65]) box(solid, m.trim, x, 2.02, 7.46, 0.17, 2.8, 0.17);
  sign(dx - 11.05, 3.23, 7.44, 5.13, 0.97, 5);
  // Shops face the railway across the wagon street. Heights, parapets, doors,
  // veranda widths and paint differ; side and rear elevations remain modelled.
  const shops = [
    [-15.7, 31.8, 8.35, 5.9, 1, m.saloon],
    [-5.8, 33.0, 9.45, 5.05, 2, m.store],
    [4.25, 32, 8.45, 4.69, 3, m.sheriff],
    [15.4, 33.2, 10.9, 7.05, 4, m.hotel]
  ];
  for (const [x, z, w, h, n, paint] of shops) {
    const d = 7.3,
      front = z - d / 2,
      base = 0.4,
      top = base + h;
    platform(x, front - 1.05, w + 0.63, 2.89, base);
    shell(x, z, w, d, h, paint, base);
    gable(x, z, w, d, top - 0.24, 0.91);
    const outline = [
      [-w / 2, 0],
      [w / 2, 0],
      [w / 2, 0.72],
      [w * 0.32, 0.72],
      [w * 0.32, 1.08],
      [w * 0.22, 1.08],
      [w * 0.22, 1.36],
      [-w * 0.22, 1.36],
      [-w * 0.22, 1.08],
      [-w * 0.32, 1.08],
      [-w * 0.32, 0.72],
      [-w / 2, 0.72]
    ];
    plate(solid, paint, outline, 0.23, x, top - 0.06, front, 0);
    for (const [width, y] of [
      [w + 0.25, top + 0.68],
      [w * 0.65, top + 1.01],
      [w * 0.45, top + 1.33]
    ])
      box(solid, m.trim, x, y, front, width, 0.12, 0.32);
    sign(x, top - 0.05, front - 0.16, w * 0.86, 1.01, n);
    porch(x, front, w, 2.33, 3.23, base, 4, n === 1 ? m.saloon : n === 2 ? m.store : m.roof);
    for (const s of [-1, 1]) {
      windowAt(x + s * w * 0.297, 1.94, front - 0.06, w * 0.23, 1.34);
      windowAt(x + s * w * 0.28, 2.14, z + d / 2 + 0.05, 1.25, 1.35, true);
      if (h > 5.6) windowAt(x + s * w * 0.27, top - 1.48, front - 0.06, 1.17, 1.08);
    }
    box(solid, m.shadow, x, base + 1.12, front - 0.061, 1.38, 2.24, 0.15);
    if (n === 1)
      for (const d of [-1, 1]) {
        const leaf = plate(
          solid,
          m.wood,
          [
            [-0.32, 0],
            [0.32, 0.08],
            [0.32, 0.76],
            [0, 0.94],
            [-0.32, 0.87]
          ],
          0.077,
          x + d * 0.34,
          1.12,
          front - 0.24,
          0
        );
        leaf.rotation.y = d * 0.39;
      }
    else {
      box(solid, m.wood, x, 1.45, front - 0.165, 1.02, 2.1, 0.07);
      box(windows, glass, x, 1.79, front - 0.21, 0.64, 0.78, 0.024);
    }
    barrel(solid, m, x + w * 0.39, base, front - 1.38);
    if (!low || n === 2) crate(solid, m, x - w * 0.38, base, front - 0.86);
    if (n === 4 || n === 1) chimney(x + w * 0.26, z + 0.71, top + 1.11);
  }
  for (const x of [-14, -3, 9, 20]) {
    for (const xx of [-1.28, 1.28]) box(solid, m.wood, x + xx, 0.52, 23.1, 0.15, 1.04, 0.15);
    bar(solid, m.wood, [x - 1.48, 0.94, 23.1], [x + 1.48, 0.94, 23.1], 0.083, 8);
  }
  wagon(solid, m, 13, 0, 20.2, true);
  windpump(solid, m, 27, 34);
  bench(solid, m, 3, 0.4, 27.75);
  if (!low) {
    barrel(solid, m, 22, 0, 29);
    crate(solid, m, -20, 0, 22);
    crate(solid, m, -20.8, 0, 22, 0.55);
  }
  root.add(bakePaint(solid, paintedBoards()), weld(windows), weld(lettering), weld(glows), weld(shade));
  root.position.y = FORMATION;
  glows.visible = false;
  let lit = false;
  return {
    root,
    setLights(on) {
      if (on === lit) return;
      lit = glows.visible = on;
      skyPane.emissiveIntensity = on ? 0.86 : 0;
      glass.emissiveIntensity = on ? 1.32 : 0;
      lantern.emissiveIntensity = on ? 3.5 : 0;
    }
  };
}
