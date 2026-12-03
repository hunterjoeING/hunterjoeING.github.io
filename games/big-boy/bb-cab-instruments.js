import { buildCabFittings, lightSwitch, oilGlass } from './bb-cab-fittings.js';
import * as T from 'three';
import { bar, box, mesh, pipe, plate, sides, weld } from './bb-geometry.js';
import { pipePort, pipeRun } from './bb-pipes.js';
import { batchRig } from './bb-rig-batch.js';
import { signMaterial } from './bb-lettering.js';
import { BIG_BOY_SPECS, CAB_GAUGES } from './specs.js';

const x = BIG_BOY_SPECS.layout.boiler.cabFrontX,
  f = x - 0.29;
export const cabEye = [-13.35, 3.43, 0.04],
  cabAim = [-10.86, 3.22, 0.1];
export const instruments = [
  ['throttle', 'Regler', f - 0.23, 3.38, 0.35],
  ['reverser', 'Kraftumsteuerung', x - 0.76, 3.02, 0.91],
  ['automatic', 'Führerbremsventil', x - 0.6, 3.01, 1.22],
  ['independent', 'Zusatzbremsventil', x - 0.81, 2.77, 1.18],
  ...CAB_GAUGES.map(({ id, name, y, z }) => [id, name, f - .1, y, z]),
  ['water', 'Wasserstand', f - 0.17, 3.23, -0.7],
  ['testCock', 'Probierhähne', f - 0.12, 3.18, -0.82],
  ['injector', 'Injektor', f - 0.17, 3.03, -0.43],
  ['feed', 'Speisepumpe', f - 0.17, 3.03, -0.18],
  ['stoker', 'Stokermaschine', f - 0.17, 2.9, -0.6],
  ['jets', 'Verteildüsen', f - 0.17, 2.75, -0.63],
  ['door', 'Feuertür', f - 0.15, 2.62, 0],
  ['sand', 'Sandstreuer', f - 0.18, 3.13, 0.53],
  ['cocks', 'Zylinderhähne', f - 0.18, 2.96, 0.55],
  ['blower', 'Bläser', f - 0.18, 3.04, 0.05],
  ['whistle', 'Pfeifenzug', f - 0.23, 3.96, -0.63],
  ['bell', 'Glockenventil', f - 0.17, 3.98, 0.49],
  ['oil', 'Sichtöler', ...oilGlass],
  ['lights', 'Lichtschalter · 32 V', ...lightSwitch]
];
const brassPaint = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.48 });
const red = new T.MeshStandardMaterial({ color: 0x9b3928 }),
  black = new T.MeshStandardMaterial({ color: 0x302622 });
const valveIds = ['injector', 'feed', 'stoker', 'jets', 'sand', 'cocks', 'blower', 'bell'];
function dialAtlas() {
  if (typeof document === 'undefined') return new T.MeshBasicMaterial({ color: 0xe9dfbd });
  return signMaterial(256 * CAB_GAUGES.length, 256, (c) => {
    for (const [i, { face, max }] of CAB_GAUGES.entries()) {
      c.save();
      c.translate(i * 256 + 128, 128);
      c.fillStyle = '#efe4c8';
      c.beginPath();
      c.arc(0, 0, 124, 0, Math.PI * 2);
      c.fill();
      if (i===0) {
        const start=-Math.PI/2-2.32+4.64*BIG_BOY_SPECS.thermo.ratedPressureBar/max;
        c.strokeStyle='#a8291b';c.lineWidth=7;c.beginPath();
        c.arc(0,0,110,start,-Math.PI/2+2.32);c.stroke();
      }
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      for (let j = 0; j <= 25; j++) {
        const a = -2.32 + (j / 25) * 4.64,
          dx = Math.sin(a),
          dy = -Math.cos(a);
        c.strokeStyle = '#282723';
        c.lineWidth = j % 5 ? 2.2 : 4;
        c.beginPath();
        c.moveTo(dx * 106, dy * 106);
        c.lineTo(dx * (j % 5 ? 99 : 91), dy * (j % 5 ? 99 : 91));
        c.stroke();
        if (!(j % 5)) {
          c.font = 'bold 17px sans-serif';
          c.fillStyle = '#302d26';
          c.fillText(String((j * max) / 25), dx * 77, dy * 77);
        }
      }
      c.font = 'bold 17px sans-serif';
      c.fillText(face, 0, 46);
      c.font = '13px sans-serif';
      c.fillText('bar', 0, 63);
      c.restore();
    }
  });
}
export function buildCabInstruments(m) {
  const root = new T.Group(),
    fixed = new T.Group(),
    faces = new T.Group(),
    moves = [],
    handles = new Map();
  root.userData.partId = 'cab_controls';
  root.name = 'cab-instruments';
  const pivot = (at, draw, pose, id, handle) => {
    const g = new T.Bone();
    draw(g);
    g.position.set(...at);
    root.add(g);
    if (id) g.userData.cabControl = id;
    if (handle) handles.set(id, { g, handle: new T.Vector3(...handle) });
    moves.push((t, lights) => pose(g, t, lights));
  };
  function quadrant(at, axis, r, span) {
    const piece = new T.Group();
    for (let i = 0; i < 18; i++) {
      const p = (a) =>
        axis === 'x' ? [0, Math.cos(a) * r, Math.sin(a) * r] : [-Math.sin(a) * r, Math.cos(a) * r, 0];
      const a = span[0] + ((span[1] - span[0]) * i) / 18,
        b = span[0] + ((span[1] - span[0]) * (i + 1)) / 18;
      bar(piece, m.brass, p(a), p(b), 0.012, 8);
      if (i === 0 || i === 17) bar(piece, m.castSteel, [0, 0, 0], p(i === 0 ? a : b), 0.014, 8);
      const q = p(a);
      bar(
        piece,
        m.castSteel,
        q,
        q.map((v) => v * 0.954),
        0.006,
        6
      );
    }
    piece.position.set(...at);
    fixed.add(piece);
  }
  const throttle = [f - 0.17, 3.36, 0.1];
  quadrant([f - 0.13, 3.36, 0.1], 'x', 0.38, [1.16, 1.84]);
  pivot(
    throttle,
    (g) => {
      bar(g, m.polishedSteel, [0, 0, 0], [-0.045, 0.43, 0], 0.024);
      bar(g, black, [-0.045, 0.42, 0], [-0.06, 0.57, 0], 0.034);
      bar(g, m.brass, [-0.044, 0.36, 0], [-0.005, 0.38, 0], 0.018);
    },
    (g, t) => (g.rotation.x = 1.16 + 0.68 * t.throttle),
    'throttle',
    [-0.055, 0.525, 0]
  );
  const reverse = [x - 0.6, 2.52, 0.9];
  quadrant([reverse[0], reverse[1], 0.876], 'z', 0.433, [-0.54, 0.56]);
  pivot(
    reverse,
    (g) => {
      box(g, m.polishedSteel, 0, 0.26, 0, 0.039, 0.52, 0.057);
      bar(g, black, [0, 0.49, 0], [0, 0.66, 0], 0.041);
    },
    (g, t) => (g.rotation.z = t.cutoff * 0.7),
    'reverser',
    [0, 0.62, 0]
  );
  const aux = [x - 0.8, 2.77, 1.18];
  bar(fixed, m.brass, [x - 0.56, 2.78, 1.22], aux, 0.046);
  bar(fixed, m.brass, [aux[0], 2.68, aux[2]], aux, 0.065);
  const delivery = pipePort(fixed, m.brass, 'independent-valve-out', [aux[0], 2.676, aux[2]], [0, -1, 0], 0.022);
  const passage = pipePort(fixed, m.brass, 'independent-deck-over', [aux[0], 2.117, aux[2]], [0, 1, 0], 0.022);
  pipeRun(fixed, m.castSteel, 'independent-cab-delivery', delivery, passage, [], 0.022);
  for (const [at, key] of [
    [[x - 0.56, 3, 1.22], 'notch'],
    [aux, 'independent']
  ]) {
    pivot(
      at,
      (g) => {
        bar(g, m.polishedSteel, [0, 0, 0], [-0.15, 0.016, 0], 0.018);
        bar(g, key === 'notch' ? black : red, [-0.12, 0.016, 0], [-0.235, 0.018, 0], 0.031);
      },
      (g, t) => (g.rotation.y = key === 'notch' ? -0.53 + 0.39 * t.brake.notch : -0.44 + t.brake.independent * 1.35),
      key === 'notch' ? 'automatic' : 'independent',
      [-0.18, 0.018, 0]
    );
  }
  const atlas = dialAtlas();
  for (const [i, { id, y, z, radius: r, max }] of CAB_GAUGES.entries()) {
    const geo = new T.PlaneGeometry(r * 1.71, r * 1.71),
      uv = geo.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, (uv.getX(k) + i) / CAB_GAUGES.length);
    mesh(faces, atlas, geo, f - 0.093, y, z).rotation.y = -Math.PI / 2;
    const needles = [['boiler'], ['steam'], ['pipe', 'engineBar'], ['main']][i];
    needles.forEach((key, n) =>
      pivot(
        [f - 0.101 - n * 0.005, y, z],
        (g) => {
          bar(g, n ? red : black, [0, -r * 0.15, 0], [0, r * 0.65, 0], r * 0.04, 8);
          bar(g, m.brass, [0, 0, 0], [-0.012, 0, 0], r * 0.075, 12);
        },
        (g, t) => {
          const value =
            key === 'boiler'
              ? t.boilerPressureBar
              : key === 'steam'
                ? t.cab.stoker
                  ? t.boilerPressureBar * 0.63
                  : 0
                : t.brake[key];
          g.rotation.x = -2.32 + (4.64 * value) / max;
        },
        id
      )
    );
  }
  root.add(weld(faces));
  for (const s of sides) {
    const fill = bar(root, m.boilerWater, [f - 0.143, 3.03, s * 0.7], [f - 0.143, 3.43, s * 0.7], 0.025, 12);
    fill.userData.cabControl = 'water';
    moves.push((t) => {
      const h = 0.4 * t.cab.water;
      fill.position.y = 3.03 + h * 0.5;
      fill.scale.y = h;
    });
  }
  const glow = new T.MeshBasicMaterial({ color: 0xffe6b1 });
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const ctx = c.getContext('2d'),
      wash = ctx.createRadialGradient(64, 39, 3, 64, 35, 80);
    wash.addColorStop(0, '#fff6aa');
    wash.addColorStop(0.38, '#ffb32a');
    wash.addColorStop(0.72, '#e55210');
    wash.addColorStop(1, '#4e150b');
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 128, 64);
    for (let i = 0; i < 94; i++) {
      const tx = (i * 67) % 129,
        ty = 46 + ((i * 29) % 19);
      ctx.fillStyle = ['#a4270e', '#d0410d', '#f69e24', '#73210d'][i % 4];
      ctx.beginPath();
      ctx.ellipse(tx, ty, 3 + (i % 6), 2 + (i % 4), (i % 7) * 0.23, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    glow.map = tex;
  }
  const mouth = new T.Shape(
    [
      [-0.33, 0],
      [-0.33, 0.16],
      [-0.22, 0.269],
      [0, 0.333],
      [0.22, 0.269],
      [0.33, 0.16],
      [0.33, 0]
    ].map(([z, y]) => new T.Vector2(z, y))
  );
  const opening = new T.ShapeGeometry(mouth),
    pos = opening.attributes.position;
  for (let i = 0; i < pos.count; i++) opening.attributes.uv.setXY(i, 0.5 + pos.getX(i) / 0.66, pos.getY(i) / 0.333);
  mesh(root, glow, opening, f - 0.115, 2.447, 0).rotation.y = -Math.PI / 2;
  for (const s of sides) {
    const hinge = [f - 0.139, 2.44, s * 0.354];
    pivot(
      hinge,
      (g) => {
        const door = plate(
          g,
          m.castSteel,
          [
            [0, 0],
            [-s * 0.35, 0],
            [-s * 0.35, 0.387],
            [-s * 0.24, 0.365],
            [-s * 0.07, 0.281],
            [0, 0.19]
          ],
          0.027,
          0,
          0,
          0,
          0.004
        );
        door.rotation.y = -Math.PI / 2;
        for (const h of [0.09, 0.19]) bar(g, black, [-0.021, h, -s * 0.05], [-0.021, h, -s * 0.31], 0.014, 8);
        bar(g, m.brass, [-0.022, 0.19, -s * 0.29], [-0.06, 0.19, -s * 0.29], 0.022);
      },
      (g, t) => (g.rotation.y = s * (t.cab.door ? 1.26 : 0)),
      'door'
    );
  }
  for (const [id, , vx, y, z] of instruments.filter((item) => valveIds.includes(item[0]))) {
    const yy = y - 0.064,
      wall = pipePort(fixed, m.brass, id + '-backhead', [f + 0.014, yy, z - 0.065], [-1, 0, 0], 0.012);
    const socket = pipePort(fixed, m.brass, id + '-body', [vx + 0.057, y - 0.035, z], [0, -1, 0], 0.012);
    pipeRun(
      fixed,
      m.brass,
      id + '-cock-feed',
      wall,
      socket,
      [
        [vx + 0.057, yy, z - 0.065],
        [vx + 0.057, yy, z]
      ],
      0.012,
      0.025
    );
    bar(fixed, m.brass, [vx + 0.058, y - 0.041, z], [vx + 0.058, y + 0.028, z], 0.031, 12);
    bar(fixed, m.brass, [vx + 0.066, y, z], [vx, y, z], 0.017, 10);
    pivot(
      [vx, y, z],
      (g) => {
        const ring = mesh(
          g,
          red,
          new T.TorusGeometry(.049, .0105, 6, 20)
        );
        ring.rotation.y = Math.PI / 2;
        for (let i = 0; i < 5; i++) {
          const a = (i * 2 * Math.PI) / 5;
          bar(g, red, [0, 0, 0], [0, .048 * Math.cos(a), .048 * Math.sin(a)], .0048, 6);
        }
        bar(g, m.brass, [.007, 0, 0], [-.012, 0, 0], .015, 8);
      },
      (g, t) => (g.rotation.x = t.cab[id] ? 1.45 : 0),
      id
    );
  }
  // Washout plugs, riveted flange and engraved valve tags on the backhead.
  for (const z of [-0.89, 0.89]) {
    for (let i = 0; i < 8; i++) {
      const y = 2.28 + i * 0.182;
      bar(fixed, m.castSteel, [f + 0.018, y, z], [f - 0.012, y, z], 0.021, 12);
    }
    for (const y of [2.4, 3.58]) {
      bar(fixed, m.castSteel, [f + 0.018, y, z * 0.93], [f - 0.034, y, z * 0.93], 0.056, 16);
      box(fixed, m.rodFluteDark, f - 0.046, y, z * 0.93, 0.031, 0.048, 0.048).rotation.x = 0.2;
    }
  }
  for (const [dy, dz] of [
    [0.06, -0.401],
    [0.22, -0.401],
    [0.366, -0.287],
    [0.416, 0],
    [0.366, 0.287],
    [0.22, 0.401],
    [0.06, 0.401]
  ])
    bar(fixed, m.polishedSteel, [f - 0.079, 2.44 + dy, dz], [f - 0.104, 2.44 + dy, dz], 0.015, 6);
  if (typeof document !== 'undefined') {
    const plates = new T.Group();
    const tags = [
      ['INJECTOR', 3.13, -0.43],
      ['FEED', 3.13, -0.18],
      ['STOKER', 2.99, -0.61],
      ['JETS', 2.82, -0.82],
      ['SAND', 3.22, 0.52],
      ['DRAINS', 2.86, 0.55],
      ['BLOWER', 2.96, 0.05],
      ['BELL', 4.055, 0.49],
      ['32 VOLT', lightSwitch[1] + .15, lightSwitch[2]]
    ];
    const tag = signMaterial(256, 64 * tags.length, (c) => {
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      tags.forEach(([text], i) => {
        c.fillStyle = '#827052';
        c.fillRect(0, i * 64, 256, 64);
        c.fillStyle = '#302c28';
        c.fillRect(4, i * 64 + 4, 248, 56);
        c.fillStyle = '#e7d6a5';
        c.font = 'bold 34px serif';
        c.fillText(text, 128, i * 64 + 33);
        for (const z of [12, 244]) {
          c.beginPath();
          c.arc(z, i * 64 + 32, 3, 0, Math.PI * 2);
          c.fill();
        }
      });
    });
    tags.forEach(([, y, z], i) => {
      const geo = new T.PlaneGeometry(0.145, 0.036),
        uv = geo.attributes.uv;
      for (let j = 0; j < uv.count; j++) uv.setY(j, (tags.length - i - 1 + uv.getY(j)) / tags.length);
      mesh(plates, tag, geo, f - 0.006, y, z).rotation.y = -Math.PI / 2;
    });
    root.add(weld(plates));
  }
  // Three sampling cocks at different elevations on the water leg.
  for (const yy of [3.04, 3.18, 3.32]) {
    const z = -0.82;
    bar(fixed, m.brass, [f + 0.017, yy, z], [f - 0.091, yy, z], 0.024, 10);
    pipe(
      fixed,
      m.brass,
      [
        [f - 0.085, yy, z],
        [f - 0.131, yy, z],
        [f - 0.152, yy - 0.045, z]
      ],
      0.012,
      0.02
    );
    bar(fixed, m.brass, [f - 0.081, yy, z], [f - 0.081, yy + 0.044, z], 0.012, 8);
    const level = Math.round((yy - 3.04) / 0.14) + 1;
    pivot(
      [f - 0.081, yy + 0.044, z],
      (g) => bar(g, black, [0, 0, -0.032], [0, 0, 0.032], 0.009, 8),
      (g, t) => (g.rotation.y = t.cab.testCock === level ? Math.PI / 2 : 0),
      'testCock'
    );
  }
  // Stoker jets share a manifold alongside the firing aperture.
  bar(fixed, m.brass, [f - 0.11, 2.75, -0.91], [f - 0.11, 2.75, -0.63], 0.024, 14);
  for (const z of [-0.88, -0.756]) {
    bar(fixed, m.brass, [f - 0.11, 2.75, z], [f - 0.11, 2.684, z], 0.017, 10);
    pipe(
      fixed,
      m.brass,
      [
        [f - 0.11, 2.684, z],
        [f - 0.11, 2.62, z],
        [f + 0.011, 2.62, z]
      ],
      0.012,
      0.03
    );
    bar(fixed, m.brass, [f - 0.11, 2.75, z], [f - 0.159, 2.75, z], 0.013, 10);
    mesh(fixed, red, new T.TorusGeometry(0.026, 0.006, 6, 12), f - 0.159, 2.75, z).rotation.y = Math.PI / 2;
  }
  bar(fixed, m.brass, [f + 0.01, 4.075, -0.63], [f - 0.22, 4.075, -0.63], 0.017);
  const cord = bar(root, black, [f - 0.22, 4.075, -0.63], [f - 0.22, 3.956, -0.63], 0.008, 8);
  const whistle = new T.Bone();
  whistle.userData.cabControl = 'whistle';
  bar(whistle, m.sleeperWood, [0, 0, -0.06], [0, 0, 0.06], 0.016);
  whistle.position.set(f - 0.22, 3.956, -0.63);
  root.add(whistle);
  moves.push((t) => {
    const pull = t.cab.whistle > 0 ? 0.06 : 0;
    whistle.position.y = 3.956 - pull;
    cord.scale.y = 0.119 + pull;
    cord.position.y = 4.075 - cord.scale.y * 0.5;
  });
  buildCabFittings(fixed, m, pivot);
  root.add(fixed);
  const bones = batchRig(root, [fixed, ...root.children.filter((child) => child.isBone)], brassPaint);
  const { color, skinIndex } = root.children.find((child) => child.isSkinnedMesh).geometry.attributes;
  const ranges = new Map(),
    original = color.array.slice();
  // Vertices of a rigid part are contiguous in the batch. Upload only the old
  // and new handles on selection; the wheel and cab render counts stay fixed.
  for (let first = 0; first < color.count; ) {
    const bone = skinIndex.getX(first),
      id = bones[bone].userData.cabControl;
    let end = first + 1;
    while (end < color.count && skinIndex.getX(end) === bone) end++;
    if (id) {
      if (!ranges.has(id)) ranges.set(id, []);
      ranges.get(id).push([first * 3, end * 3]);
    }
    first = end;
  }
  let highlighted;
  function highlight(id) {
    if (id === highlighted) return;
    for (const [key, active] of [
      [highlighted, false],
      [id, true]
    ]) {
      for (const [from, to] of ranges.get(key) ?? []) {
        color.array.set(original.subarray(from, to), from);
        if (active)
          for (let i = from; i < to; i += 3) {
            color.array[i] += 0.46;
            color.array[i + 1] += 0.19;
            color.array[i + 2] += 0.035;
          }
        color.addUpdateRange(from, to - from);
        color.needsUpdate = true;
      }
    }
    highlighted = id;
  }
  return {
    root,
    highlight,
    hasControl(id) { return ranges.has(id) || root.children.some(child => child.userData.cabControl === id && child.isMesh); },
    anchor(id, at, out) {
      const h = handles.get(id);
      return h ? h.g.localToWorld(out.copy(h.handle)) : out.copy(at);
    },
    update(t, lights = false) {
      if (root.visible) for (const pose of moves) pose(t, lights);
    }
  };
}
