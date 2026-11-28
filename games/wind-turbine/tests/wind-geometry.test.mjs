import { TOWER_HEIGHT, TOWER_Y, BASE_Y } from '../wt-tower.js?v=0.2.0';
import { wakeTurbulence } from '../wt-wake.js?v=0.2.0';
import assert from 'node:assert/strict';
import test from 'node:test';
import './importmap.mjs';
import { ROTOR, RADIUS } from '../wt-rotor.js?v=0.2.0';
import { terrainHeight } from '../wt-terrain.js?v=0.2.0';
const T = await import('three');
import { build } from './model-fixture.mjs';
const { COAST_VIEW, frameTourContent, fitOverview } = await import('../wt-camera.js?v=0.2.0');
const { createWindParticles } = await import('../wt-wind-particles.js?v=0.2.0');
import { createAirflow, CONTACT_RADIUS, initialPose, sampleDisplayField, setOperatingPoint } from '../wt-airflow.js?v=0.2.0';
import { TURBINE_SPECS, computeTurbineTelemetry } from '../wt-data.js?v=0.2.0';

// Intersect the DRAWN triangles at this span station. Each quad gives two
// edges (a-b to b-d, then b-d to d-c), including the actual mesh diagonal.
function bladeClearance(point, geom) {
  const pos = geom.attributes.position;
  const ring = 25, span = point.y / pos.getY(pos.count - 1) * (pos.count / ring - 1);
  if (span <= 0 || span >= pos.count / ring - 1) return Infinity;
  const row = Math.floor(span), t = span - row;
  let crossings = 0, nearest = Infinity;
  function edge(ax, az, bx, bz) {
    if ((az > point.z) !== (bz > point.z) && ax + (point.z - az) * (bx - ax) / (bz - az) > point.x) crossings++;
    const dx = bx - ax, dz = bz - az;
    const u = Math.max(0, Math.min(1, ((point.x - ax) * dx + (point.z - az) * dz) / (dx * dx + dz * dz || 1)));
    nearest = Math.min(nearest, (point.x - ax - u * dx) ** 2 + (point.z - az - u * dz) ** 2);
  }
  function lerp(get, a, b) { return (1 - t) * get.call(pos, a) + t * get.call(pos, b); }
  for (let j = 0; j < ring - 1; j++) {
    const i = 6 * (row * (ring - 1) + j);
    const [a, b, d, , c] = geom.index.array.subarray(i, i + 6);
    const mx = lerp(pos.getX, d, b), mz = lerp(pos.getZ, d, b);
    edge(lerp(pos.getX, a, b), lerp(pos.getZ, a, b), mx, mz);
    edge(mx, mz, lerp(pos.getX, d, c), lerp(pos.getZ, d, c));
  }
  return (crossings % 2 ? -1 : 1) * Math.sqrt(nearest);
}

for (const speed of [7, 12, 20, 26.5]) {
  test(`Five seconds at ${speed} m/s clear the moving mesh, spinner and tapered tower`, () => {
    const turbine = build(), tel = computeTurbineTelemetry(speed);
    const dt = 1 / 30, count = 720, field = createAirflow(count);
    const blades = [], inv = [], local = new T.Vector3(), world = new T.Vector3();
    let spinner, tower;
    turbine.root.traverse(m => {
      if (m.userData.partId === 'blades' && m.geometry?.type === 'BufferGeometry') {
        blades.push(m); inv.push(new T.Matrix4());
      }
      if (m.geometry?.type === 'LatheGeometry') spinner = m;
      if (m.userData.partId === 'tower' && m.geometry?.parameters?.height === TOWER_HEIGHT) tower = m;
    });
    assert.equal(blades.length, 3);
    const pose = turbine.update(0, tel);
    field.update(0, tel, pose, count);
    // Targeted approaches along the leading shell, tower and all blade spans,
    // in addition to the continuously seeded inlet disk.
    for (let i = 0; i < 100; i++) {
      const phi = i % 3 * 2 * Math.PI / 3, r = 1.25 + (i / 100) * 7.9;
      field.positions.set([-r * Math.sin(phi), 0.25 + r * Math.cos(phi), pose.bladeZ + 0.27], i * 3);
    }
    for (let i = 100; i < 160; i++) field.positions.set([(i % 9 - 4) * 0.13, BASE_Y + .98 + (i % 11) * (TOWER_HEIGHT - .7) / 10, 2.3], 3 * i);
    for (let i = 160; i < 195; i++) field.positions.set([(i % 7 - 3) * 0.08, 0.28, pose.hubZ + 1.8], 3 * i);
    let closeBlade = 0, closeTower = 0, closeHub = 0;
    for (let frame = 0; frame < 150; frame++) {
      if (frame === 65) turbine.setViewMode('cutaway');
      if (frame === 90) turbine.setViewMode('xray');
      if (frame === 110) turbine.setViewMode('normal');
      const live = turbine.update(dt, tel);
      field.update(dt, tel, live, count);
      turbine.root.updateMatrixWorld(true);
      for (let k = 0; k < 3; k++) inv[k].copy(blades[k].matrixWorld).invert();
      const towerY = tower.getWorldPosition(world).y;
      const hub = spinner.getWorldPosition(world);
      const points = spinner.geometry.parameters.points;
      for (let i = 0; i < count; i++) {
        const x = field.positions[i * 3], y = field.positions[i * 3 + 1], z = field.positions[i * 3 + 2];
        const tz = y - towerY, sz = z - hub.z;
        if (Math.abs(tz) < TOWER_HEIGHT / 2) {
          const { radiusTop, radiusBottom, height } = tower.geometry.parameters;
          const gap = Math.hypot(x, z) - (radiusTop + (0.5 - tz / height) * (radiusBottom - radiusTop));
          if (gap < 0.5) closeTower++;
          assert.ok(gap >= -1e-5, `tower: ${gap} frame ${frame}`);
        }
        if (sz >= points[0].y && sz < points.at(-1).y) {
          const k = points.findIndex(pt => pt.y > sz);
          const low = points[k - 1], high = points[k];
          const rad = low.x + (sz - low.y) / (high.y - low.y) * (high.x - low.x);
          const gap = Math.hypot(x, y - hub.y) - rad;
          if (gap < 0.5) closeHub++;
          assert.ok(gap >= -1e-5, `spinner: ${gap} frame ${frame}`);
        }
        if (Math.abs(z - live.bladeZ) > 0.9) continue;
        for (let k = 0; k < 3; k++) {
          local.set(x, y, z).applyMatrix4(inv[k]);
          if (Math.abs(local.x) > 0.85 || Math.abs(local.z) > 0.85) continue;
          const gap = bladeClearance(local, blades[k].geometry);
          if (gap < 0.30) closeBlade++;
          assert.ok(gap >= CONTACT_RADIUS - 1e-5, `blade ${k}: ${gap} frame ${frame} particle ${i} at ${local.toArray()}`);
        }
      }
    }
    assert.ok(closeBlade > 50 && closeHub > 20 && closeTower > 20, `encounters ${closeBlade}/${closeHub}/${closeTower}`);
    if (speed < 25) assert.ok(blades[0].parent.parent.parent.rotation.z < 0);
  });
}

test('Smoke-grey shells, selection and shadows follow the view', () => {
  const turbine = build(), tel = computeTurbineTelemetry(12), anchors = new T.Vector3();
  let spinner;
  turbine.root.traverse(m => {
    if (m.geometry?.type === 'LatheGeometry') spinner = m;
  });
  turbine.update(0.1, tel);
  const normal = spinner.material;
  for (const theme of ['dark', 'light']) {
    turbine.applyTheme(theme);
    turbine.setViewMode('xray');
    turbine.update(0.2, tel);
    assert.ok(spinner.material.transparent && !spinner.castShadow && spinner.children[0].visible);
    for (const mat of [spinner.material, spinner.children[0].material]) {
      assert.equal(mat.color.r, mat.color.g); assert.equal(mat.color.g, mat.color.b);
    }
    const plain = spinner.material;
    turbine.setSelectedPart('hub');
    turbine.update(0.01, tel);
    assert.ok(spinner.material.color.r > plain.color.r);
    turbine.setSelectedPart(null);
    turbine.setViewMode('normal');
    turbine.update(0.2, tel);
    assert.equal(spinner.material, normal);
    assert.ok(spinner.castShadow && !spinner.children[0].visible);
  }
  turbine.setViewMode('cutaway');
  turbine.update(0.2, tel);
  assert.ok(turbine.getPartWorldAnchor('tower', anchors).y === TOWER_Y + 3);
});

test('One instanced batch reuses its buffers across density, calm, visibility and budget changes', () => {
  const motion = { matches: false, addEventListener() {} };
  const win = { innerWidth: 1280, navigator: {}, matchMedia: () => motion };
  const view = createWindParticles(win), camera = new T.PerspectiveCamera(), tel = computeTurbineTelemetry(28);
  camera.position.set(21, 5, 23);
  const pose = initialPose(), mesh = view.mesh, matrices = mesh.instanceMatrix, colors = mesh.instanceColor;
  view.setDensity(200); view.update(1/60, tel, pose, camera, true);
  assert.ok(mesh.isInstancedMesh && mesh.userData.windParticle && !mesh.castShadow);
  assert.ok(mesh.count > 15000 && mesh.count <= 26000);
  assert.equal(matrices.array[15], 1);
  assert.ok(matrices.array[0] > 0 && matrices.array[0] <= CONTACT_RADIUS + 1e-7);
  win.innerWidth = 390; view.resize(); view.update(1/60, tel, pose, camera, true);
  assert.ok(mesh.count > 15000);
  view.resize(true); view.update(1/60,tel,pose,camera,true);
  assert.ok(mesh.count > 4600 && mesh.count <= 8000);
  view.update(1/60, tel, pose, camera, false);
  assert.equal(mesh.count, 0);
  view.update(1/60, computeTurbineTelemetry(0), pose, camera, true);
  assert.equal(mesh.visible, false);
  assert.equal(mesh.instanceMatrix, matrices);
  assert.equal(mesh.instanceColor, colors);
});

test('The dense rendered volume clears the current blade surfaces and floor', () => {
  const model = build(), tel = computeTurbineTelemetry(12), camera = new T.PerspectiveCamera();
  camera.position.set(21, 5, 23);
  const view = createWindParticles({ innerWidth: 1280, navigator: {}, matchMedia: () => ({ matches:false, addEventListener(){} }) });
  view.setDensity(200);
  const blades = [];
  model.root.traverse(m => {
    if (m.userData.partId === 'blades' && m.geometry?.type === 'BufferGeometry') blades.push(m);
  });
  const local = new T.Vector3(), mat = new T.Matrix4();
  let encounters = 0;
  for (let t = 0; t < 150; t++) {
    const angled = t<50 ? tel : computeTurbineTelemetry(12,(t<100?55:-82)*Math.PI/180,(t-50)*.007);
    const pose = model.update(1/30,angled);
    model.root.updateMatrixWorld(true);
    view.update(1/30,angled,pose,camera,true);
    const transforms = blades.map(b => b.matrixWorld.clone().invert());
    for (let i = 0; i < view.mesh.count; i++) {
      view.mesh.getMatrixAt(i,mat);
      mat.premultiply(view.mesh.matrixWorld);
      const e = mat.elements, r = Math.hypot(e[0], e[1], e[2]);
      assert.ok(e[13] - r - Math.abs(e[9]) > BASE_Y + .3);
      if (Math.abs(e[12]*Math.sin(angled.heading)+e[14]*Math.cos(angled.heading) - pose.bladeZ) > .85) continue;
      for (let k = 0; k < blades.length; k++) {
        local.set(e[12],e[13],e[14]).applyMatrix4(transforms[k]);
        if (Math.abs(local.x) > 0.8 || Math.abs(local.z) > 0.8) continue;
        const gap = bladeClearance(local, blades[k].geometry);
        if (gap < .2) encounters++;
        assert.ok(gap >= r - 1e-5, 'stroke centre clearance');
        if (gap > .30) continue;
        for (const tip of [-1, 1]) {
          local.set(e[12] + tip * e[8], e[13] + tip * e[9], e[14] + tip * e[10]).applyMatrix4(transforms[k]);
          assert.ok(bladeClearance(local, blades[k].geometry) >= -1e-5, 'stroke end intersects blade');
        }
      }
    }
  }
  assert.ok(encounters > 100);
});

test('Warm volume updates allocate no typed arrays during flight, recycling or density changes', () => {
  const view = createWindParticles({ innerWidth: 1280, navigator: {}, matchMedia: () => ({matches:false,addEventListener(){}}) });
  const tel = computeTurbineTelemetry(12), camera = new T.PerspectiveCamera(), pose = initialPose();
  view.update(0, tel, pose, camera, true);
  const saved = new Map();
  try {
    for (const type of ['Float32Array','Float64Array','Uint8Array','Uint16Array','Uint32Array']) {
      saved.set(type, globalThis[type]);
      globalThis[type] = new Proxy(globalThis[type], { construct() { throw Error(type+' in animation loop'); } });
    }
    for (let i=0;i<320;i++) {
      if (i===170) view.setDensity(125);
      pose.angle-=0.033;
      view.update(0.05, tel, pose, camera, true);
    }
  } finally {
    for (const [type,original] of saved) globalThis[type]=original;
  }
});

test('Hub height and swept blade tips clear the actual tower and coastal crest', () => {
  const model = build(), tel = computeTurbineTelemetry(12), vertex = new T.Vector3();
  model.root.updateMatrixWorld(true);
  const base = new T.Box3().setFromObject(model.root.getObjectByName('Turmfundament'));
  const hub = model.root.getObjectsByProperty('isMesh', true).find(o =>
    o.userData.partId === 'hub' && o.geometry.type === 'LatheGeometry').getWorldPosition(new T.Vector3());
  const scale = TURBINE_SPECS.rotorDiameterM / (2 * RADIUS);
  assert.ok(Math.abs((hub.y - base.min.y) * scale - TURBINE_SPECS.hubHeightM) < 1e-5);
  assert.ok(hub.distanceTo(new T.Vector3(0, ROTOR.y, ROTOR.z)) < .5);
  assert.ok((hub.y - base.min.y) / (2 * RADIUS) >= .9);
  let ground = Infinity, tower = Infinity;
  const tube = model.root.getObjectsByProperty('isMesh', true).find(o => o.geometry.parameters?.height === TOWER_HEIGHT);
  const blades = model.root.getObjectsByProperty('isMesh', true).filter(o => o.userData.partId === 'blades' && o.geometry.type === 'BufferGeometry');
  for (let frame = 0; frame < 90; frame++) {
    model.update(.05, tel); model.root.updateMatrixWorld(true);
    const mid = tube.getWorldPosition(vertex).y;
    for (const blade of blades) {
      const p = blade.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        vertex.fromBufferAttribute(p, i).applyMatrix4(blade.matrixWorld);
        ground = Math.min(ground, vertex.y - terrainHeight(vertex.x, vertex.z));
        const t = (vertex.y - mid) / TOWER_HEIGHT;
        if (Math.abs(t) <= .5) tower = Math.min(tower, Math.hypot(vertex.x, vertex.z) - (1.25 - .6 * t));
      }
    }
  }
  assert.ok(ground * scale > 50 && ground * scale < 52, 'minimum ground clearance ' + ground * scale);
  assert.ok(tower > 2 && tower < 3.2, 'minimum tower clearance ' + tower);
});

test('Exterior wake streaks project as short violet strokes at 10.5 m/s, aligned with the velocity field', () => {
  const tel = computeTurbineTelemetry(10.5), op = setOperatingPoint({}, tel);
  const view = createWindParticles({ innerWidth: 1280, navigator: {}, matchMedia: () => ({ addEventListener() { } }) });
  const width = 912, height = 726, camera = new T.PerspectiveCamera(42);
  const target = new T.Vector3(...COAST_VIEW.target);
  camera.position.fromArray(COAST_VIEW.pos);
  frameTourContent(camera,width,height,62,665);
  fitOverview(camera.position,target,camera,'outside');
  camera.lookAt(target); camera.updateMatrixWorld();
  view.resize(false,height);
  function pixels(centre, axis) {
    const a = centre.clone().add(axis).project(camera), b = centre.clone().sub(axis).project(camera);
    return Math.hypot((a.x-b.x)*width/2, (a.y-b.y)*height/2);
  }
  const quantile = (a,q) => a.sort((x,y)=>x-y)[Math.floor(a.length*q)];
  const widths = [], luminance = [];
  const colors = view.mesh.instanceColor.array;
  view.update(0, tel, initialPose(), camera, true);
  const m = view.mesh.instanceMatrix.array, d = new T.Vector3(), v = {}, lengths = [[], []];
  const geom = view.mesh.geometry.attributes;
  let nose = 0, tail = 1;
  for (let i = 0; i < geom.position.count; i++) {
    if (geom.position.getZ(i) > .9) nose = Math.max(nose, geom.color.getX(i));
    if (geom.position.getZ(i) < -.9) tail = Math.min(tail, geom.color.getX(i));
  }
  assert.ok(nose > tail * 3);
  for (let i = 0; i < view.mesh.count; i++) {
    const k = i * 16, x = m[k + 12], y = m[k + 13] - ROTOR.y, s = ROTOR.z - m[k + 14];
    if (y < 1.6 || Math.abs(s) < RADIUS || Math.abs(s) > 1.65 * RADIUS || Math.hypot(x, y) > .72 * RADIUS) continue;
    sampleDisplayField(v, x, y, s, op);
    wakeTurbulence(v,x,y,s,0,op,v.tube);
    d.set(m[k + 8], m[k + 9], m[k + 10]);
    const length = d.length(), width = Math.hypot(m[k], m[k + 1], m[k + 2]);
    const alignment = (d.x * v.x + d.y * v.y + d.z * v.z) / (Math.hypot(v.x, v.y, v.z) * length);
    assert.ok(alignment > .9999 && length > width * 2);
    const centre = new T.Vector3(x,y+ROTOR.y,m[k+14]);
    lengths[Number(s > 0)].push(pixels(centre,d));
    if (s > 0) {
      widths.push(Math.max(pixels(centre,new T.Vector3().fromArray(m,k)),pixels(centre,new T.Vector3().fromArray(m,k+4))));
      const [red,green,blue] = colors.subarray(i*3,i*3+3);
      assert.ok(blue > red && red > 1.6*green);
      luminance.push(.2126*red + .7152*green + .0722*blue);
    }
  }
  assert.ok(lengths.every(band => band.length > 100));
  assert.ok(quantile(lengths[1],.5) > 4.9 && quantile(widths,.1) > 1.75);
  assert.ok(quantile(lengths[1],.9) < .55 * quantile(lengths[0],.1));
  assert.ok(quantile(luminance,.1) > .18);
});

test('Both inspection modes dim the shared batch and fade the camera foreground without removing streaks', () => {
  const view=createWindParticles({navigator:{},innerHeight:726}), camera=new T.PerspectiveCamera(42);
  const t=computeTurbineTelemetry(10.5), pose=initialPose(), {material}=view.mesh;
  const shader={...T.ShaderLib.basic,uniforms:{}};
  material.onBeforeCompile(shader);
  assert.match(shader.fragmentShader,/diffuseColor.a\*=vWindAlpha/);
  let exterior=0;
  for(const inspect of [false,true,false]){
    view.update(0,t,pose,camera,true,inspect);
    const fade=shader.uniforms.nearRange.value;
    if(inspect){
      assert.ok(material.transparent && material.opacity<=.16 && !material.depthWrite);
      assert.ok(fade.x>=2.5 && fade.y>=7);
    }else{
      assert.equal(material.opacity,1); assert.ok(material.depthWrite && fade.y<=3);
    }
    exterior ||= view.mesh.count;
    assert.equal(view.mesh.count,exterior);
  }
});

test('Both transformer conduits enter a wall gland, turn down and terminate below soil or concrete', () => {
  const model = build();
  model.root.updateMatrixWorld(true);
  const find = name => model.root.getObjectByName(name);
  const housing = new T.Box3().setFromObject(find('Trafogehäuse'));
  const foundation = find('Turmfundament'), pad = new T.Box3().setFromObject(foundation);
  for (const [name, side] of [['Kabelschutzrohr', 1], ['Sockelzuleitung', -1]]) {
    const pipe = find(name);
    const { tubularSegments, radialSegments, radius } = pipe.geometry.parameters;
    function centre(ring) {
      const v = new T.Vector3(), p = new T.Vector3(), attr = pipe.geometry.attributes.position;
      for (let j = 0; j < radialSegments; j++) p.add(v.fromBufferAttribute(attr, ring * (radialSegments + 1) + j));
      return pipe.localToWorld(p.divideScalar(radialSegments));
    }
    const first = centre(0), last = centre(tubularSegments);
    const seal = new T.Box3().setFromObject(pipe.getObjectByName('Dichtmanschette'));
    const clamp = new T.Box3().setFromObject(pipe.getObjectByName('Rohrschelle'));
    const face = side > 0 ? housing.max.x : housing.min.x;
    const surface = side > 0 ? terrainHeight(last.x, last.z) : pad.max.y;
    if (side < 0) assert.ok(Math.hypot(last.x,last.z) + radius < foundation.geometry.parameters.radiusTop);
    assert.ok(Math.abs(first.x-face) < 1e-6 && Math.abs((side > 0 ? seal.min.x : seal.max.x)-face) < 1e-6);
    assert.ok(side * (centre(1).x-first.x) > 0 && Math.abs(centre(1).y-first.y) < 1e-5);
    assert.ok(clamp.min.y > surface && last.y+radius < surface && centre(tubularSegments-1).y > last.y);
    assert.ok(Math.abs(centre(tubularSegments-1).x-last.x) < 1e-6 && clamp.min.x < last.x && last.x < clamp.max.x);
  }
});
