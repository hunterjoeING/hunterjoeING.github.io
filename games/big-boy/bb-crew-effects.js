import * as T from 'three';
import { BIG_BOY_SPECS } from './specs.js';
import { bakePaint } from './bb-scenery-batch.js';
import { bar, lathe } from './bb-geometry.js';
import { cockOffsets, cockOutletY } from './bb-model-cylinders.js';
import { safetyOutlets } from './bb-service-pipes.js';
import { sandGaps } from './bb-service-flex.js';
const { layout, wheels } = BIG_BOY_SPECS;
function airPaths(root) {
  const paths = [];
  root.traverse((o) => {
    const ends = new Map(),
      attr = o.geometry?.attributes.position;
    for (const r of o.geometry?.userData.pipeRings ?? []) {
      if (
        r.kind !== 'end' ||
        !/compressor-air|pump-discharge|reservoir-interconnect|main-reservoir-supply|brake-valve-delivery|brake-trainline|brake-cab-stand|pilot-brake-pipe|train-brake|brake-cylinder/.test(
          r.id
        )
      )
        continue;
      if (!ends.has(r.id)) ends.set(r.id, []);
      ends.get(r.id).push(r);
    }
    for (const [id, pair] of ends) {
      if (pair.length !== 2) continue;
      const [a, b] = pair,
        rad = a.indices.length,
        rings = [];
      for (let i = a.indices[0]; i <= b.indices[0]; i += rad + 1) rings.push(i);
      if (rings.length < 2) continue;
      if (/compressor-air|pump-discharge|reservoir-interconnect/.test(id)) rings.reverse();
      const points = rings.map(() => new T.Vector3()),
        distances = new Float32Array(rings.length),
        opposite = new T.Vector3();
      let version = -1;
      function length() {
        if (version !== attr.version) {
          for (let k = 0; k < rings.length; k++) {
            const i = rings[k];
            points[k].fromBufferAttribute(attr, i).lerp(opposite.fromBufferAttribute(attr, i + rad / 2), 0.5);
            if (k) distances[k] = distances[k - 1] + points[k - 1].distanceTo(points[k]);
          }
          version = attr.version;
        }
        return distances.at(-1);
      }
      function sample(d, v) {
        let lo = 0,
          hi = rings.length - 1;
        while (hi - lo > 1) {
          const mid = (lo + hi) >> 1;
          if (distances[mid] < d) lo = mid;
          else hi = mid;
        }
        const span = distances[hi] - distances[lo];
        return v
          .copy(points[lo])
          .lerp(points[hi], span ? (d - distances[lo]) / span : 0)
          .applyMatrix4(o.matrixWorld);
      }
      paths.push({ o, length, sample });
    }
  });
  return paths;
}
export function buildCrewEffects(root, front, m) {
  const bell = new T.Group(),
    B = layout.boiler;
  bell.position.set(B.smokeboxFrontX - 0.14, B.centerY + 1.43, 0);
  lathe(
    bell,
    m.brass,
    0,
    -0.34,
    0,
    [
      [0.155, 0.018],
      [0.174, 0],
      [0.177, 0.033],
      [0.139, 0.08],
      [0.114, 0.144],
      [0.104, 0.21],
      [0.082, 0.245],
      [0.033, 0.26],
      [0.025, 0.34],
      [0.014, 0.34],
      [0.014, 0.253],
      [0.070, 0.226],
      [0.100, 0.145],
      [0.125, 0.082],
      [0.157, 0.030],
      [0.155, 0.018]
    ],
    36
  );
  bar(bell, m.castSteel, [0, -0.1, 0], [0, -0.345, 0], 0.024);
  const enamel = new T.MeshStandardMaterial({vertexColors:true,metalness:.45,roughness:.48});
  root.add(bakePaint(bell,enamel));
  const pumps = new T.Group();
  front.add(pumps);
  for (const s of [-1, 1])
    bar(
      pumps,
      m.polishedSteel,
      [10.56 - layout.hingeX, 1.77, s * 0.77],
      [10.56 - layout.hingeX, 2.0, s * 0.77],
      0.044
    );
  for (const s of [-1, 1])
    bar(
      pumps,
      m.brass,
      [10.56 - layout.hingeX, 1.868, s * 0.77],
      [10.56 - layout.hingeX, 1.898, s * 0.77],
      0.073,
      12
    );
  bakePaint(pumps,enamel);
  const paths = airPaths(root),
    size = 1536,
    positions = new Float32Array(size * 3),
    colors = new Float32Array(size * 3),
    radii = new Float32Array(size);
  const geo = new T.BufferGeometry();
  for (const [name, a, n] of [
    ['position', positions, 3],
    ['color', colors, 3],
    ['radius', radii, 1]
  ])
    geo.setAttribute(name, new T.BufferAttribute(a, n).setUsage(T.DynamicDrawUsage));
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    vertexShader:
      'attribute float radius; varying vec3 tint; varying float mist; void main(){mist=float(radius<0.);tint=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(abs(radius)/max(.35,-p.z),1.6,64.);}',
    fragmentShader:
      'varying vec3 tint; varying float mist; void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(tint,mix(1.-smoothstep(.26,1.,r),.22*pow(1.-r,1.5),mist));}'
  });
  const particles = new T.Points(geo, mat);
  particles.frustumCulled = false;
  root.add(particles);
  let count = 0,
    time = 0;
  const v = new T.Vector3();
  function write(x, y, z, c, r, moving = false) {
    if (count === size) return;
    v.set(x, y, z);
    if (moving) {
      v.x -= layout.hingeX;
      front.localToWorld(v);
    }
    v.toArray(positions, 3 * count);
    colors.set(c, 3 * count);
    radii[count++] = r;
  }
  const sand = [1.32, 1.01, 0.57],
    steam = [0.78, 0.9, 0.96],
    spark = [3.3, 0.89, 0.055],
    air = [0.35, 0.86, 1];
  const trail = [];
  let lastStation = NaN;
  function update(dt, t, state, art) {
    time += dt;
    const b = t.brake,
      c = t.cab;
    bell.rotation.z = c.bell ? 0.53 * Math.sin(time * 5.2) : 0;
    pumps.position.y = b.pumping ? 0.047 * Math.sin(time * 12) : 0;
    count = 0;
    if (state.explosionWreck) { particles.visible=false; return; }
    if (
      state.selectedPartId === 'air_brake' ||
      b.pumping ||
      b.notch > 1 ||
      b.independent > 0.02 ||
      b.engineBar > 0.08
    ) {
      for (const path of paths) {
        const { o } = path,
          length = path.length();
        o.updateWorldMatrix(true, false);
        const n = Math.max(2, Math.ceil(length / 0.55));
        for (let i = 0; i < n; i++) {
          path.sample(((i * length) / n + time * 1.6) % length, v);
          // The educational tracer sits over the pipe skin so it remains visible.
          write(v.x, v.y + 0.055, v.z + Math.sign(v.z) * 0.055, air, 45);
        }
      }
    }
    if (state.tourFocus === 'safety' && t.boilerPressureBar > BIG_BOY_SPECS.thermo.ratedPressureBar) {
      for (const { x, y: lip, z } of safetyOutlets) {
        for (let j = 0; j < 28; j++) {
          const u = ((state.explosionMode ? state.warningClock : time) * 2.7 + j / 28) % 1;
          write(
            x + u * u * (0.055 * Math.sin(j * 2.4) - 0.16),
            lip + u * 0.88,
            z + u * 0.07 * Math.cos(j * 2.1),
            steam,
            -(65 + u * 270)
          );
        }
      }
    }
    for (const engine of [layout.frontEngine, layout.rearEngine]) {
      const moving = engine === layout.frontEngine;
      for (const s of [-1, 1]) {
        if (c.sand || state.tourFocus === 'sand')
          for (const x of sandGaps(engine))
            for (let j = 0; j < 32; j++) {
              const a = (time * 2.7 + j * 0.618) % 1;
              write(
                x + 0.1 * a + 0.042 * Math.sin(j * 21) * a,
                0.145 * (1 - a),
                s * 0.72 + 0.075 * Math.cos(j * 11) * a,
                sand,
                18,
                moving
              );
            }
        if (c.cocks || state.tourFocus === 'drains')
          for (const dx of cockOffsets)
            for (let j = 0; j < 22; j++) {
              const a = (time * 1.65 + j * 0.618) % 1;
              write(
                engine.cylinderX + dx * (1 + a),
                cockOutletY - 0.23 * a + 0.09 * a * Math.sin(j * 27),
                s * (BIG_BOY_SPECS.zPlanes.cylinderCenter + a * 0.72),
                steam,
                -(64 + 240 * a),
                moving
              );
            }
        if (Math.abs(t.speedMs) > 10 && b.engineBar > 2)
          for (const x of engine.driverXs) {
            const heat = Math.min(1, (Math.abs(t.speedMs) - 10) / 14) * (b.engineBar / 3.6);
            write(x - wheels.driverRadius, 0.79, s * 0.833, spark, -110 * heat, moving);
            for (let j = 0; j < 7; j++) {
              const a = (time * 3 + j * 0.618) % 1;
              write(
                x - wheels.driverRadius - 0.3 * a,
                0.79 - 0.46 * a * a + 0.04 * Math.sin(j * 3),
                s * (0.834 + 0.24 * a),
                spark,
                35 - 12 * a,
                moving
              );
            }
          }
      }
    }
    if (art?.distance !== undefined && !state.rollerStand) {
      if (
        (c.sand || state.tourFocus === 'sand') &&
        dt &&
        (!Number.isFinite(lastStation) || Math.abs(art.distance - lastStation) > 0.12)
      ) {
        for (const x of sandGaps(layout.frontEngine)) trail.push({ station: art.distance + x, time });
        lastStation = art.distance;
      }
      while (trail.length && (time - trail[0].time > 2.8 || trail.length > 42)) trail.shift();
      for (const streak of trail) {
        const p = art.trackPoint(streak.station - art.distance);
        for (const side of [-0.718, 0.718])
          for (let k = 0; k < 5; k++) {
            const along = 0.052 * k;
            write(
              p.x + side * Math.sin(p.yaw) + along * Math.cos(p.yaw),
              0.006,
              p.z + side * Math.cos(p.yaw) - along * Math.sin(p.yaw),
              sand,
              12
            );
          }
      }
    }
    particles.visible = count > 0;
    if (count) {
      geo.setDrawRange(0, count);
      for (const attr of Object.values(geo.attributes)) attr.needsUpdate = true;
    }
  }
  update.bell = bell;
  return update;
}
