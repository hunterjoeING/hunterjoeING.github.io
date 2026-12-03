// Trace the centre of each installed tube, including the deforming tender jumper.
// One line and one point buffer serve every station and are idle outside the tour.
import { flowStrokes } from './bb-flow-strokes.js';
import * as T from 'three';
const palette = {
  steam: [0.05, 1.15, 2.4],
  power: [2.4, 1.05, 0.08],
  water: [0.025, 0.65, 2.1],
  hot: [0.02, 1.7, 0.65],
  oil: [2.2, 1.3, 0.15],
  sand: [1.45, 0.95, 0.43],
  rear: [0.05, 0.75, 2.2],
  front: [2.2, 0.37, 0.025]
};
function circuit(id) {
  if (id.startsWith('wire-')) return ['generator', 'power'];
  if (id === 'generator-supply' || id === 'generator-vent') return ['generator', 'steam'];
  if (
    /^(tender-water-pipe-1|water-1-jumper|injector-suction-1|cold-feed-1|feed-pump-delivery-1|heated-feed-1|check-to-jacket-1)$/.test(
      id
    )
  )
    return ['tender', id.startsWith('heated') || id.startsWith('check') ? 'hot' : 'water'];
  if (/^(front|rear)-oil-/.test(id)) return ['oil', 'oil'];
  if (/^sand-(downpipe|flex|drop)/.test(id)) return ['sand', 'sand'];
}
export function buildTourFlow(root, steamFlow) {
  const routes = [];
  root.traverse((o) => {
    const ends = new Map(),
      attr = o.geometry?.attributes.position;
    for (const r of o.geometry?.userData.pipeRings ?? []) {
      if (r.kind !== 'end' || !circuit(r.id)) continue;
      if (!ends.has(r.id)) ends.set(r.id, []);
      ends.get(r.id).push(r);
    }
    for (const [id, pair] of ends) {
      if (pair.length !== 2) continue;
      const [a, b] = pair,
        n = a.indices.length,
        points = [],
        opposite = new T.Vector3(),
        rings = [];
      for (let i = a.indices[0]; i <= b.indices[0]; i += n + 1) {
        rings.push(i);
        points.push(new T.Vector3());
      }
      if (/jumper|check-to-jacket/.test(id) && !id.startsWith('wire-')) rings.reverse();
      const [mode, color] = circuit(id),
        distances = new Float32Array(points.length);
      let version = -1;
      routes.push({
        mode,
        color,
        points,
        distances,
        owner: o,
        refresh() {
          if (version === attr.version) return;
          for (let j = 0; j < rings.length; j++) {
            points[j]
              .fromBufferAttribute(attr, rings[j])
              .lerp(opposite.fromBufferAttribute(attr, rings[j] + n / 2), 0.5);
            if (j) distances[j] = distances[j - 1] + points[j - 1].distanceTo(points[j]);
          }
          version = attr.version;
        }
      });
    }
  });
  const holders = new T.Group();
  function pointBuffer(capacity) {
    const g = new T.BufferGeometry(),
      positions = new T.Float32BufferAttribute(new Float32Array(capacity * 3), 3),
      colors = new T.Float32BufferAttribute(new Float32Array(capacity * 3), 3);
    g.setAttribute('position', positions.setUsage(T.DynamicDrawUsage));
    g.setAttribute('color', colors.setUsage(T.DynamicDrawUsage));
    const common = {
      vertexColors: true,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false
    };
    const draw = new T.Points(
      g,
      new T.ShaderMaterial({
        ...common,
        vertexShader: `varying vec3 tint;void main(){tint=color;vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;gl_PointSize=clamp(58./max(.1,-p.z),4.,13.);}`,
        fragmentShader: `varying vec3 tint;void main(){float r=2.*length(gl_PointCoord-.5);if(r>=1.) discard;
        gl_FragColor=vec4(mix(tint,vec3(2.),.44*(1.-r)),1.-smoothstep(.45,1.,r));}`
      })
    );
    draw.renderOrder = 8;
    draw.frustumCulled = false;
    holders.add(draw);
    let used = 0;
    return {
      start() {
        used = 0;
      },
      write(v, color) {
        if (used === capacity) return;
        positions.setXYZ(used, v.x, v.y, v.z);
        colors.setXYZ(used++, ...color);
      },
      finish() {
        g.setDrawRange(0, used);
        positions.needsUpdate = colors.needsUpdate = true;
      }
    };
  }
  const lines = flowStrokes(holders),
    dots = pointBuffer(768);
  holders.name = 'tour-flow';
  root.add(holders);
  holders.visible = false;
  const v = new T.Vector3(),
    prev = new T.Vector3();
  function trackLine(r, phase) {
    r.refresh();
    r.owner.updateWorldMatrix(true, false);
    const color = palette[r.color],
      pts = r.points,
      dist = r.distances,
      length = dist.at(-1);
    for (let i = 1; i < pts.length; i++) {
      lines.segment(
        prev.copy(pts[i - 1]).applyMatrix4(r.owner.matrixWorld),
        v.copy(pts[i]).applyMatrix4(r.owner.matrixWorld),
        color
      );
    }
    const n = Math.max(1, Math.ceil(length / 0.55));
    for (let j = 0; j < n; j++) {
      const d = ((j * length) / n + phase) % length;
      let i = 1;
      while (i < dist.length - 1 && dist[i] < d) i++;
      v.copy(pts[i - 1])
        .lerp(pts[i], (d - dist[i - 1]) / (dist[i] - dist[i - 1] || 1))
        .applyMatrix4(r.owner.matrixWorld);
      dots.write(v, color);
    }
  }
  let phase = 0,
    lastMode,
    lastPose;
  return function update(dt, mode, pose) {
    if (mode === 'joint') mode = null; // Keep the mechanical sliding surfaces readable.
    if (mode === 'joint-cylinders') mode = 'joint';
    holders.visible = ['generator', 'tender', 'sand', 'oil', 'exhaust', 'joint', 'superheat'].includes(mode);
    const unchanged = mode === lastMode && pose === lastPose;
    lastMode = mode;
    lastPose = pose;
    // Camera motion only updates the screen-space width uniform during a pause.
    if (!holders.visible || (!dt && unchanged)) return;
    phase += dt * 1.6;
    lines.start();
    dots.start();
    if (['exhaust', 'superheat', 'joint'].includes(mode)) {
      steamFlow.setYaw(pose.frontYaw);
      const exhaust = mode === 'exhaust',
        count = exhaust ? 2 : mode === 'joint' ? 4 : 3;
      for (let branch = 0; branch < count; branch++) {
        const id = mode === 'superheat' ? branch * 4 : branch;
        const section = mode === 'superheat' ? 'boiler' : mode === 'joint' && branch ? 'delivery' : undefined;
        const steps = exhaust ? 64 : 140;
        const heatColor = [0, 0, 0];
        const sample = (u) => {
          const heat = steamFlow.sample(exhaust ? 3 : 2, id, u, v, section);
          if (exhaust) return id ? palette.front : palette.rear;
          heatColor[0] = 0.045 + 1.96 * heat;
          heatColor[1] = 0.72 - 0.64 * heat;
          heatColor[2] = 2.12 - 2.09 * heat;
          return heatColor;
        };
        for (let i = 0; i <= steps; i++) {
          const color = sample(i / steps);
          if (i) lines.segment(prev, v, color);
          prev.copy(v);
        }
        for (let i = 0; i < 34; i++) {
          const color = sample((i / 34 + phase * 0.045) % 1);
          dots.write(v, color);
        }
      }
    } else for (const r of routes) if (r.mode === mode) trackLine(r, phase);
    lines.finish();
    dots.finish();
  };
}
