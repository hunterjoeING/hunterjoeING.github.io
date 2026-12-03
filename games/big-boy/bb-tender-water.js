import * as T from 'three';
import { box, bar, weld } from './bb-geometry.js';
import { BIG_BOY_SPECS } from './specs.js';

const half = BIG_BOY_SPECS.layout.tender.width / 2;
const rear = -14.245,
  front = -7.865,
  mid = (rear + front) / 2;
const level = 3.04,
  gravity = 9.81;
const clamp = T.MathUtils.clamp;

// Exact solution of a damped oscillator for a constant target over one step.
// Axes are tender-local: +X towards the cab, +Z outside a positive route bend.
export function tankMotion() {
  const x = { slope: 0, rate: 0 },
    z = { slope: 0, rate: 0 };
  let previous,
    wave = 0,
    phase = 0;
  function settle(axis, target, frequency, limit, dt) {
    const damping = 1.65,
      f = Math.sqrt(frequency * frequency - damping * damping);
    const d = axis.slope - target,
      b = (axis.rate + damping * d) / f;
    const c = Math.cos(f * dt),
      s = Math.sin(f * dt),
      decay = Math.exp(-damping * dt);
    axis.slope = clamp(target + decay * (d * c + b * s), -limit, limit);
    axis.rate = decay * ((b * f - damping * d) * c - (d * f + damping * b) * s);
  }
  function update(dt, speed, curvature) {
    if (dt <= 0) {
      previous = speed;
      return;
    }
    const acceleration = previous === undefined ? 0 : (speed - previous) / dt;
    previous = speed;
    settle(x, clamp(-acceleration / gravity, -0.1, 0.1), 3.1, 0.115, dt);
    settle(z, clamp((speed * speed * curvature) / gravity, -0.16, 0.16), 4.0, 0.185, dt);
    const speedWave = 0.007 * Math.min(1, Math.abs(speed) / 5);
    const forcedWave = 0.025 * Math.min(1, Math.abs(acceleration) / 1.15)
      + 0.015 * Math.min(1, Math.abs(speed * speed * curvature) / 1.1);
    wave += (Math.min(0.043, speedWave + forcedWave) - wave) * (1 - Math.exp(-2.2 * dt));
    phase = (phase + dt * 4.1) % (Math.PI * 2);
  }
  function height(px, pz) {
    const along = px - mid;
    const standing = Math.cos(2.46 * along) * Math.cos(phase) * Math.cos(1.89 * pz);
    const reflected = Math.sin(4.17 * along + 2.85 * pz + 2 * phase);
    return level + along * x.slope + pz * z.slope + wave * (0.74 * standing + 0.26 * reflected);
  }
  return { update, height, x, z, get wave() { return wave; }, get phase() { return phase; } };
}

// Riveted transverse angle frames tie the bottom and roof to the shell.
// Only the part behind the longitudinal section plane is retained.
export function buildTankFrames() {
  const group = new T.Group();
  const iron = new T.MeshStandardMaterial({ color: 0x62615a, metalness: 0.50, roughness: 0.64 });
  const sheet = new T.MeshStandardMaterial({ color: 0x484e4c, metalness: 0.40, roughness: 0.74 });
  const bottom = 1.69, upper = 3.78, span = front - rear;
  box(group, sheet, mid, 2.85, -half + 0.012, span - 0.016, 1.67, 0.024);
  box(group, sheet, mid, bottom, -(half - 0.41) / 2, span - 0.016, 0.02, half - 0.41);
  for (const [start, end] of [[[-half + 0.025, 2.025], [-half + 0.181, 1.794]], [[-half + 0.181, 1.794], [-half + 0.411, 1.699]]]) {
    const [z0, y0] = start, [z1, y1] = end;
    const liner = box(group, sheet, mid, (y0 + y1) / 2, (z0 + z1) / 2, span - 0.016, 0.028, Math.hypot(y1 - y0, z1 - z0));
    liner.rotation.x = -Math.atan2(y1 - y0, z1 - z0);
  }
  for (const x of [rear + 0.23, rear + 1.66, rear + 3.09, rear + 4.52, front - 0.43]) {
    const wall = -half + 0.034;
    box(group, iron, x, 2.853, wall, 0.13, 1.71, 0.035);
    box(group, iron, x + 0.047, 2.85, wall + 0.045, 0.035, 1.71, 0.122);
    box(group, iron, x, upper - 0.042, -half * 0.49, 0.14, 0.08, half * 0.98);
    box(group, iron, x, bottom + 0.042, -(half - 0.42) / 2, 0.14, 0.08, half - 0.42);
    bar(group, iron, [x, bottom + 0.034, -half + 0.405], [x, 1.81, -half + 0.177], 0.065, 8);
    bar(group, iron, [x, 1.81, -half + 0.177], [x, 2.054, wall], 0.065, 8);
    for (let i = 0; i < 8; i++) {
      const y = 2.1 + i * 0.208;
      bar(group, iron, [x - 0.032, y, wall + 0.015], [x - 0.032, y, wall + 0.034], 0.021, 8);
    }
    // A knee in the corner supports the deck without dividing the water.
    bar(group, iron, [x, 3.37, wall + 0.06], [x, upper - 0.04, wall + 0.53], 0.052, 8);
  }
  return weld(group);
}

export function buildTankWater() {
  const motion = tankMotion(),
    positions = [],
    faces = [],
    indices = [],
    moving = [];
  const stations = 56,
    lanes = 12;
  function vertex(x, y, z, face, free) {
    const index = positions.length / 3;
    positions.push(x, y, z);
    faces.push(face);
    if (free) moving.push(index);
    return index;
  }
  for (let i = 0; i <= stations; i++)
    for (let j = 0; j <= lanes; j++) {
      const x = rear + ((front - rear) * i) / stations,
        z = -half + (half * j) / lanes;
      const k = vertex(x, level, z, 1, true);
      if (i < stations && j < lanes) indices.push(k, k + 1, k + lanes + 1, k + 1, k + lanes + 2, k + lanes + 1);
    }
  // Give the optical section its own vertices: a water-air surface reflects
  // the roof, whereas an imaginary cut through water has no specular lobe.
  const contour = [
    [-half, level, true],
    [0, level, true],
    [0, 1.68, false],
    [-half + 0.4, 1.68, false],
    [-half + 0.16, 1.78, false],
    [-half, 2.01, false]
  ];
  for (let j = 1; j < contour.length; j++) {
    const a = contour[j],
      b = contour[(j + 1) % contour.length];
    for (let i = 0; i <= stations; i++) {
      const x = rear + ((front - rear) * i) / stations;
      const k = vertex(x, a[1], a[0], 0, a[2]);
      vertex(x, b[1], b[0], 0, b[2]);
      if (i < stations) indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  // Each end meets every vertex of the wavy roof and both bottom chines.
  for (const x of [rear, front]) {
    const center = vertex(x, 2.15, -half / 2, 0, false);
    const rim = [];
    for (let j = 0; j <= lanes; j++) rim.push(vertex(x, level, -half + (half * j) / lanes, 0, true));
    for (const [z, y] of contour.slice(2)) rim.push(vertex(x, y, z, 0, false));
    for (let j = 0; j < rim.length; j++) {
      const a = rim[j],
        b = rim[(j + 1) % rim.length];
      indices.push(center, x === front ? a : b, x === front ? b : a);
    }
  }
  const geo = new T.BufferGeometry(),
    pos = new T.Float32BufferAttribute(positions, 3);
  pos.setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position', pos);
  geo.setAttribute('freeSurface', new T.Float32BufferAttribute(faces, 1));
  geo.setIndex(indices);
  const mat = new T.ShaderMaterial({
    uniforms: { slopes: { value: new T.Vector2() }, waves: { value: new T.Vector2() } },
    transparent: true,
    depthWrite: false,
    vertexShader: `attribute float freeSurface;varying float top;varying vec3 local,world;
      void main(){top=freeSurface;local=position;world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
    fragmentShader: `varying vec3 local,world; varying float top; uniform vec2 slopes,waves;
      void main(){
        float x=local.x+11.055, z=local.z, phase=waves.y;
        float standing=cos(2.46*x)*cos(phase)*cos(1.89*z);
        float reflected=sin(4.17*x+2.85*z+2.*phase);
        float surface=3.04+x*slopes.x+z*slopes.y+waves.x*(.74*standing+.26*reflected);
        float depth=max(0.,surface-local.y), attenuation=1.-exp(-1.6*depth);
        vec3 cut=mix(vec3(.09,.27,.25),vec3(.014,.073,.087),attenuation);
        float edge=min(min(local.x+14.245,-7.865-local.x),local.z+1.61);
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        n.xz+=waves.x*vec2(.34*sin(11.*x+4.*z+phase),.24*cos(7.*z-6.*x+phase));
        n=normalize(n);
        vec3 viewDir=normalize(cameraPosition-world),r=reflect(-viewDir,n);
        float fresnel=pow(1.-clamp(dot(n,viewDir),0.,1.),2.);
        // Reflect the access hatch and dark roof rather than a white seam
        // on the imaginary longitudinal section face.
        vec2 onRoof=vec2(x,z)+r.xz*max(.05,3.78-local.y)/max(.085,r.y);
        float hatch=1.-smoothstep(.42,.82,length(onRoof*vec2(.74,1.6)));
        float deck=smoothstep(-1.65,-1.33,onRoof.y)*(1.-smoothstep(-.13,.14,onRoof.y));
        vec3 sky=mix(vec3(.32,.43,.45),vec3(.11,.18,.18),deck)+hatch*vec3(.13,.21,.23);
        vec3 skin=mix(vec3(.058,.194,.186),sky,.35+.55*fresnel);
        skin+=vec3(.045,.072,.062)*(1.-smoothstep(.005,.042,edge));
        gl_FragColor=vec4(mix(cut,skin,top),mix(.40+.31*attenuation,.62+.2*fresnel,top));
      }`
  });
  const water = new T.Mesh(geo, mat);
  water.visible = false;
  water.renderOrder = 3;
  let published = false;
  function update(dt, speed, curvature) {
    motion.update(dt, speed, curvature);
    if (!water.visible) { published = false; return; }
    if (published && dt <= 0) return;
    published = true;
    for (const i of moving) pos.setY(i, motion.height(pos.getX(i), pos.getZ(i)));
    pos.needsUpdate = true;
    mat.uniforms.slopes.value.set(motion.x.slope, motion.z.slope);
    mat.uniforms.waves.value.set(motion.wave, motion.phase);
  }
  return { water, update, motion };
}
