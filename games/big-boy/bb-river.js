import * as T from 'three';
import { RIVER } from './bb-route.js';
import { WATER_Y, riverCenter, groundLevel } from './bb-terrain.js';

export const reflectionLayer = 5;
export function reflectScenery(root) {
  root.traverse((o) => {
    if (o.isMesh || o.isLight) o.layers.enable(reflectionLayer);
  });
}
function flowNormals() {
  const size = 96,
    pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const a = (2 * Math.PI * x) / size,
        b = (2 * Math.PI * y) / size;
      const wave = 7 * b + 1.5 * Math.sin(2 * a + b) + 0.54 * Math.sin(6 * a - b);
      const ripple = 12 * b + 4 * a + 0.8 * Math.cos(3 * a + 2 * b);
      pixels.set(
        [
          128 + 44 * Math.cos(wave) * Math.cos(2 * a + b) + 26 * Math.cos(ripple),
          128 + 64 * Math.cos(wave) + 25 * Math.cos(ripple),
          0,
          255
        ],
        4 * (x + y * size)
      );
    }
  const map = new T.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  return map;
}
export function buildRiver(low) {
  const pos = [],
    depth = [],
    idx = [],
    rows = low ? 88 : 144,
    cols = low ? 24 : 40;
  for (let j = 0; j <= rows; j++) {
    const z = (j / rows - 0.5) * 384,
      center = riverCenter(z);
    for (let i = 0; i <= cols; i++) {
      const s = center + (i / cols - 0.5) * 82;
      pos.push(s - RIVER, WATER_Y, z);
      depth.push(WATER_Y - groundLevel(s, z, low ? 8 : 4));
    }
  }
  // The valley meanders across the grid. Retain the shore cells but avoid
  // drawing the dry grid, or scheduling a reflection for a dry field of view.
  const reaches = Array.from({ length: 8 }, () => new T.Box3());
  const point = new T.Vector3(),
    worldBounds = new T.Box3();
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i,
        corners = [a, a + 1, a + cols + 1, a + cols + 2];
      if (corners.every((v) => depth[v] < -0.03)) continue;
      idx.push(a, a + cols + 1, a + 1, a + 1, a + cols + 1, a + cols + 2);
      const reach = reaches[Math.floor((j * reaches.length) / rows)];
      for (const v of corners) reach.expandByPoint(point.fromArray(pos, v * 3));
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('waterDepth', new T.Float32BufferAttribute(depth, 1));
  geo.setIndex(idx);
  const u = {
    waveMap: { value: flowNormals() },
    time: { value: 0 },
    sky: { value: null },
    mirrorMap: { value: null },
    projectMirror: { value: new T.Matrix4() },
    lit: { value: 0 },
    night: { value: 0 },
    mist: { value: new T.Color() },
    density: { value: 0.008 }
  };
  const mat = new T.ShaderMaterial({
    uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.lights), ...u },
    lights: true,
    transparent: true,
    depthWrite: false,
    defines: low ? {} : { PLANAR: 1 },
    vertexShader: `attribute float waterDepth; uniform mat4 projectMirror;
      varying vec3 world; varying vec2 uvBed; varying float depth; varying vec4 projected;
      #include <common>
      #include <shadowmap_pars_vertex>
      void main(){
        vec4 worldPosition = modelMatrix * vec4(position, 1.);
        vec3 transformedNormal = mat3(viewMatrix) * vec3(0., 1., 0.);
        #include <shadowmap_vertex>
        world=worldPosition.xyz;uvBed=position.xz;depth=waterDepth;
        projected=projectMirror*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
    fragmentShader: `uniform sampler2D waveMap,sky,mirrorMap; uniform float time,lit,night,density; uniform vec3 mist;
      varying vec3 world; varying vec2 uvBed; varying float depth; varying vec4 projected;
      #include <common>
      #include <packing>
      #include <shadowmap_pars_fragment>
      uniform bool receiveShadow;
      #include <shadowmask_pars_fragment>
      vec3 skyReflection(vec3 ray) {
        vec2 uv=vec2(atan(ray.z,ray.x)*.15915494+.5,asin(clamp(ray.y,-1.,1.))*.31830989+.5);
        return texture2D(sky,uv).rgb;
      }
      void main(){
        if(depth<-.03) discard;
        vec2 a=texture2D(waveMap,uvBed/vec2(8.,6.)-vec2(0.,time*.043)).rg-.5;
        vec2 b=texture2D(waveMap,uvBed/vec2(4.2,2.9)-vec2(.014,.071)*time).gr-.5;
        vec3 n=normalize(vec3(a.x*.105+b.x*.061,1.,a.y*.21+b.y*.09));
        vec3 eye=normalize(cameraPosition-world), ray=reflect(-eye,n);
        #ifdef PLANAR
          vec2 uv=projected.xy/projected.w*.5+.5+n.xz*.048;
          vec2 border=smoothstep(vec2(0.),vec2(.035),min(uv,1.-uv));
          float weight=border.x*border.y;
          vec3 reflection=texture2D(mirrorMap,clamp(uv,0.,1.)).rgb;
          if(weight<1.) reflection=mix(skyReflection(ray),reflection,weight);
        #else
          vec3 reflection=skyReflection(ray);
        #endif
        float incidence=max(.16,dot(n,eye));
        float absorption=1.-exp(-max(depth,0.)*.65/incidence);
        float fresnel=.065+.83*pow(1.-clamp(dot(n,eye),0.,1.),4.);
        vec3 liquid=mix(vec3(.23,.44,.37),vec3(.034,.15,.16),absorption)*mix(1.,.32,night);
        float sunlight = getShadowMask();
        liquid *= mix(.64, 1., sunlight);
        reflection *= mix(.88, 1., sunlight);
        float shore=(1.-smoothstep(.035,.31,abs(depth)))*smoothstep(.18,.37,a.y+b.y);
        vec3 lamp=vec3(9.8,3.06,0.)-world;
        float glint=pow(max(0.,dot(ray,normalize(lamp))),80.)*lit*110./(35.+dot(lamp,lamp));
        float alpha=clamp(.14+.80*absorption+fresnel*.63,.15,.98);
        vec3 c=mix(liquid,reflection,fresnel)+vec3(1.,.62,.24)*glint+shore*.19;
        float h=length(cameraPosition-world)*density;gl_FragColor=vec4(mix(c,mist,1.-exp(-h*h)),alpha);
      }`
  });
  const water = new T.Mesh(geo, mat);
  water.name = 'river';
  water.receiveShadow = true;
  water.renderOrder = 1;
  const mirror = new T.PerspectiveCamera(),
    eye = new T.Vector3(),
    look = new T.Vector3(),
    previous = new T.Matrix4(),
    localView = new T.Matrix4(),
    frustum = new T.Frustum(),
    vp = new T.Matrix4(),
    plane = new T.Plane(),
    clip = new T.Vector4(),
    q = new T.Vector4();
  let target,
    lastSky,
    lastShadow,
    age = 0;
  const stats = { updates: 0, calls: 0, triangles: 0 };
  function prepare(renderer, scene, camera, panorama, night, lights, shadows) {
    u.sky.value = panorama;
    u.night.value = night;
    u.lit.value = Number(lights);
    u.mist.value.copy(scene.fog.color);
    u.density.value = scene.fog.density;
    if (low || !water.visible || !water.parent?.visible) return;
    water.updateWorldMatrix(true, false);
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    if (
      camera.position.y <= WATER_Y + 0.01 ||
      !reaches.some((bounds) => frustum.intersectsBox(worldBounds.copy(bounds).applyMatrix4(water.matrixWorld)))
    )
      return;
    const output = renderer.getRenderTarget(),
      canvas = renderer.domElement;
    const width = Math.max(1, Math.floor(canvas.width / 2)),
      height = Math.max(1, Math.floor(canvas.height / 2));
    localView.multiplyMatrices(camera.matrixWorldInverse, water.matrixWorld);
    if (
      target &&
      lastSky === panorama &&
      lastShadow === shadows &&
      width === target.width &&
      height === target.height
    ) {
      if (localView.equals(previous)) return;
      // Reproject the last local reflection for at most two intervening frames.
      if (
        ++age < 3 &&
        Math.abs(localView.elements[12] - previous.elements[12]) < 1.6 &&
        Math.abs(localView.elements[14] - previous.elements[14]) < 1.6
      )
        return;
    }
    age = 0;
    previous.copy(localView);
    lastSky = panorama;
    lastShadow = shadows;
    if (!target) target = new T.WebGLRenderTarget(width, height, { type: T.HalfFloatType });
    target.setSize(width, height);
    u.mirrorMap.value = target.texture;
    mirror.copy(camera, false);
    mirror.layers.set(reflectionLayer);
    camera.getWorldDirection(look);
    eye.copy(camera.position);
    eye.y = 2 * WATER_Y - eye.y;
    look.y *= -1;
    mirror.position.copy(eye);
    mirror.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    mirror.up.y *= -1;
    mirror.lookAt(look.add(eye));
    mirror.updateMatrixWorld();
    const proj = mirror.projectionMatrix,
      e = proj.elements;
    plane.normal.set(0, 1, 0);
    plane.constant = -WATER_Y + 0.012;
    plane.applyMatrix4(mirror.matrixWorldInverse);
    clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    q.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    e[2] = clip.x;
    e[6] = clip.y;
    e[10] = clip.z + 1;
    e[14] = clip.w;
    u.projectMirror.value.multiplyMatrices(proj, mirror.matrixWorldInverse).multiply(water.matrixWorld);
    const dirty = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    const beforeCalls = renderer.info.render.calls,
      beforeTris = renderer.info.render.triangles;
    try {
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, mirror);
      stats.updates++;
      stats.calls = renderer.info.render.calls - beforeCalls;
      stats.triangles = renderer.info.render.triangles - beforeTris;
    } finally {
      renderer.setRenderTarget(output);
      renderer.shadowMap.needsUpdate = dirty;
    }
  }
  return {
    water,
    prepare,
    stats,
    advance(dt) {
      u.time.value = (u.time.value + dt) % 10000;
    }
  };
}
