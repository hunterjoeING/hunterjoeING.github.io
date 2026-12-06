import { waveFns } from './wt-sea.js?v=0.3.0';
import * as T from 'three';
import { LAND_SIZE, GRID, terrainHeight, SEA_Y } from './wt-terrain.js?v=0.3.0';
import { createMeadow, createRockShore, GRASS_FULL, GRASS_LOW, GRASS_NARROW } from './wt-meadow.js?v=0.3.0';
import { weatherAt, settle } from './wt-weather.js?v=0.3.0';

const noise = `
  float coastHash(vec2 p) { return fract(sin(mod(dot(p,vec2(127.1,311.7)), 6.2831853))*4375.5453); }
  float coastNoise(vec2 p) {
    vec2 f=fract(p); f=f*f*(3.0-2.0*f); vec2 i=floor(p);
    return mix(mix(coastHash(i),coastHash(i+vec2(1,0)),f.x),
               mix(coastHash(i+vec2(0,1)),coastHash(i+vec2(1)),f.x),f.y);
  }`;
const output = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;
const weatherUniforms = 'uniform float uTime,uCloud,uStorm,uFoam,uWave,uInspect,uDark; uniform vec3 uCloudColor, uSky; uniform float uSpeed; uniform vec2 uDirection; uniform sampler2D uDepthMap; const vec3 sunDir=vec3(-.924,.199,-.326);';
const skyVertex = `
  varying vec3 dir;
  void main(){
    dir=position;
    vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.0);
    gl_Position=clip.xyww;
  }`;
const seaVertex = weatherUniforms + waveFns + `
  varying vec3 vSea;
  void main(){
    vSea=(modelMatrix*vec4(position,1.)).xyz;
    vSea.y += uWave*waves(vSea.xz,uTime,0.).x;
    gl_Position=projectionMatrix*viewMatrix*vec4(vSea,1.);
  }`;
const seaSurface = waveFns + `
  vec3 seaColor(vec3 vSea, vec3 eye) {
    float footprint=max(length(dFdx(vSea.xz)),length(dFdy(vSea.xz)));
    float range=length(cameraPosition-vSea);
    float detail=(1.-smoothstep(.28,1.7,footprint))*(1.-smoothstep(60.,160.,range));
    // Beyond this footprint even the longest swell is subpixel.
    vec4 w=vec4(0.);
    if(footprint<9.) w=waves(vSea.xz,uTime,footprint);
    vec2 p=seaAxes(vSea.xz);
    float ripple=0.;
    #ifndef COARSE_SEA
      if(detail>0.) ripple=detail*(.08*sin(1.8*p.y+.8*sin(vSea.x*.75)-uTime*1.25)
                +.032*sin(2.7*dot(vSea.xz,uDirection.yx)+1.1*sin(vSea.z*.51)-uTime));
    #endif
    vec3 norm=normalize(vec3(-uWave*(w.y+ripple),1.,-uWave*w.z));
    vec3 color=mix(vec3(.055,.174,.235),vec3(.099,.145,.16),uCloud);
    color=mix(color,vec3(.029,.057,.074),max(uDark*.79,uStorm*.87));
    color*=.78+.32*dot(norm,normalize(vec3(-.35,.8,.5)));

    // Locally generated bathymetry carries the actual wet line across both meshes.
    vec2 shoreUV=(vSea.xz/${LAND_SIZE.toFixed(1)}+.5)*48./49.+.5/49.;
    float depth=8.-12.*texture2D(uDepthMap,shoreUV).r + w.x*uWave;
    float shallow=1.-smoothstep(0.,2.6,depth);
    float sand=smoothstep(8.,17.,dot(vSea.xz,vec2(-.57,.82)));
    color=mix(color,mix(vec3(.09,.20,.18),vec3(.31,.33,.21),sand),shallow*.83);
    float windward=dot(norm.xz,uDirection);
    color+=uStorm*vec3(.020,.029,.034)*smoothstep(-.32,.32,windward);
    vec3 reflected=reflect(-eye,norm);
    float fresnel=.025+.72*pow(1.-max(0.,dot(eye,norm)),5.);
    color=mix(color,uSky*(1.04-.23*max(0.,reflected.y)),fresnel);
    vec3 glitterNormal=normalize(norm+vec3(.035*detail*sin(vSea.x*1.4+vSea.z+uTime),0.,.035*ripple));
    float glint=pow(max(dot(glitterNormal,normalize(eye+sunDir)),0.),110.);
    color+=vec3(.60,.60,.47)*glint*mix(1.,smoothstep(.18,.65,w.x),uCloud)*(1.-uCloud)*(1.-.70*uDark);
    // Thin broken lips follow compressed fronts. Longitudinal noise tears each
    // lip into streaks with different lengths; fine foam vanishes below a pixel.
    float resolved=1.-smoothstep(.8,4.,footprint);
    float grain=0.;
    #ifndef COARSE_SEA
      if(detail>0.) grain=noiseGradient(p*vec2(.24,.87)+vec2(.07,-.31)*uTime).x*detail;
    #endif
    float streaks=smoothstep(-.32,.28,grain+.04);
    float crest=uFoam*resolved*w.w*(.18+.59*streaks);
    float breaker=(1.-smoothstep(.08,.72+.65*uFoam,abs(depth-.24*w.x)))*
      (.45+.46*sin(3.5*depth-1.6*uTime+.65*sin(vSea.x*.8+vSea.z)));
    crest=max(crest,resolved*breaker*(.45+.55*uFoam));
    color=mix(color,vec3(.70,.81,.84),clamp(crest,0.,.88));
    return color;
  }
  vec3 inspectionColor(vec3 c) {
    return mix(c,vec3(dot(c,vec3(.2126,.7152,.0722)))*.80,.38*uInspect);
  }`;
const seaFragment = weatherUniforms + seaSurface + `
  varying vec3 vSea;
  void main(){
    gl_FragColor=vec4(inspectionColor(seaColor(vSea,normalize(cameraPosition-vSea))),1.);
  ` + output + '}';
const skyFragment = weatherUniforms + noise + seaSurface + `
  varying vec3 dir;
  void main(){
    vec3 n=normalize(dir);
    vec3 color;
    if(n.y<0. && cameraPosition.y>${SEA_Y.toFixed(5)}){
      // Extend the water beyond the near wave mesh to the geometric horizon.
      float distanceToSea=(${SEA_Y.toFixed(5)}-cameraPosition.y)/min(n.y,-.00001);
      color=seaColor(cameraPosition+distanceToSea*n,-n);
    }else{
      float alt=max(n.y,0.);
      color=uSky*mix(1.12,.87,smoothstep(0.,.76,alt));
      vec2 p=n.xz/(.26+alt)*3.+vec2(uTime*.019,0.);
      float clouds=coastNoise(p)*.65+coastNoise(p*2.15)*.35;
      float veil=smoothstep(.61-.23*uCloud,.83-.17*uCloud,clouds);
      color=mix(color,uCloudColor,veil*(.47+.32*uCloud));
      float sun=max(dot(n,sunDir),0.);
      float glow=(.34*pow(sun,38.)+.50*pow(sun,770.))*(1.-uCloud)*(1.-.65*uDark);
      color+=vec3(1.,.83,.56)*glow;
    }
    gl_FragColor=vec4(inspectionColor(color),1.);
  ` + output + '}';

export function createTerrainGeometry(reduced) {
  const segments = LAND_SIZE / GRID * (reduced ? 1 : 2);
  const geo = new T.PlaneGeometry(LAND_SIZE, LAND_SIZE, segments, segments);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, terrainHeight(p.getX(i), p.getZ(i)));
  geo.computeVertexNormals();
  return geo;
}

export function createLandscape(scene, lights, reduced, narrow = false) {
  const group = new T.Group();
  group.name = 'Küstenlandschaft';
  const uniforms = {};
  for (const key of ['uTime', 'uCloud', 'uStorm', 'uFoam', 'uWave', 'uInspect', 'uDark','uSpeed']) uniforms[key] = { value: 0 };
  uniforms.uDirection = {value:new T.Vector2(0,-1)};
  uniforms.uGrass = {value:new T.Color()};
  const side=LAND_SIZE/GRID+1, data=new Uint8Array(side*side);
  for (let z=0;z<side;z++) for(let x=0;x<side;x++) {
    const h=terrainHeight(x*GRID-LAND_SIZE/2,z*GRID-LAND_SIZE/2)-SEA_Y;
    data[z*side+x]=Math.round(255*Math.max(0,Math.min(1,(8+h)/12)));
  }
  const depth=new T.DataTexture(data,side,side,T.RedFormat);
  depth.minFilter=depth.magFilter=T.LinearFilter; depth.needsUpdate=true;
  uniforms.uDepthMap={value:depth};
  uniforms.uCloudColor = { value: new T.Color() };
  uniforms.uSky = { value: new T.Color() };
  const landMat = new T.MeshStandardMaterial({ color: 0x477244, roughness: 1, envMapIntensity: .26 });
  landMat.onBeforeCompile = shader => {
    shader.uniforms.uInspect = uniforms.uInspect;
    shader.vertexShader = 'varying vec3 vGrass;\n' + shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vGrass=position;');
    shader.fragmentShader = 'varying vec3 vGrass; uniform float uInspect;\n' + noise + '\n' + shader.fragmentShader.replace('#include <color_fragment>',
      `#include <color_fragment>
       float meadowTone=coastNoise(vGrass.xz*.19)+.32*coastNoise(vGrass.xz*1.85)-.66;
       diffuseColor.rgb*=1.+vec3(.31,.39,.20)*meadowTone*(1.-uInspect*.75);
       float sand=1.-smoothstep(${(SEA_Y + .15).toFixed(2)},${(SEA_Y + 1.05).toFixed(2)},vGrass.y+.18*meadowTone);
       float beach=smoothstep(8.,17.,dot(vGrass.xz,vec2(-.57,.82)));
       float dry=smoothstep(${SEA_Y.toFixed(2)},${(SEA_Y+.76).toFixed(2)},vGrass.y);
       vec3 sandColor=mix(vec3(.21,.174,.104),vec3(.53,.44,.275),dry);
       vec3 rock=vec3(.145,.132,.117)*(.90+.20*meadowTone);
       diffuseColor.rgb=mix(diffuseColor.rgb,mix(rock,sandColor,beach),sand);`);
  };
  const land = new T.Mesh(createTerrainGeometry(reduced), landMat);
  land.name = 'Grashügel'; land.receiveShadow = true;
  const sky = new T.Mesh(new T.SphereGeometry(1, 24, 12), new T.ShaderMaterial({
    defines: reduced ? { COARSE_SEA: 1 } : {}, uniforms, vertexShader: skyVertex, fragmentShader: skyFragment, side: T.BackSide, depthWrite: false
  }));
  sky.frustumCulled = false; sky.renderOrder = 10;
  const seaMat = new T.ShaderMaterial({
    uniforms, vertexShader: seaVertex, fragmentShader: seaFragment,
    defines: reduced ? { COARSE_SEA: 1 } : {}
  });
  const waterGeometry = low => new T.PlaneGeometry(320, 320, low ? 56 : 128, low ? 56 : 128).rotateX(-Math.PI / 2);
  const sea = new T.Mesh(waterGeometry(reduced), seaMat);
  sea.position.y = SEA_Y; sea.renderOrder = -50; sea.userData.aoOverlay = true;
  const meadow = createMeadow(uniforms), rocks = createRockShore();
  let grassOn = !reduced;
  function grassQuality(inspect) {
    meadow.visible=grassOn;
    meadow.count=Math.round((reduced ? GRASS_LOW : narrow ? GRASS_NARROW : GRASS_FULL)*(inspect ? .55 : 1));
  }
  grassQuality(false);
  group.add(land, sea, sky,rocks,meadow); scene.add(group);
  const grass = new T.Color(), warm = new T.Color(0xffe9c7), cold = new T.Color(0xb7cce1);
  // Linear-light interpolation between three sRGB swatches for each theme.
  const swatches = (...hex) => hex.map(value => new T.Color(value));
  const day = { sky: swatches(0x5395d2, 0x788592, 0x394957), cloud: swatches(0xd9e8ef, 0xadb4b9, 0x48535e) };
  const night = { sky: swatches(0x426fa2, 0x4e5969, 0x283246), cloud: swatches(0x8daac0, 0x66707e, 0x30394a) };
  const clearGrass = new T.Color(0x477244), wetGrass = new T.Color(0x395c41);
  scene.background = new T.Color();
  let smoothedWind = 10.5, focus = 0, dark = false;
  const w = {};
  function update(dt, speed, inspect, windAngle = 0) {
    smoothedWind = settle(smoothedWind, speed, dt); focus = settle(focus, inspect ? 1 : 0, dt);
    weatherAt(smoothedWind, w);
    uniforms.uDirection.value.set(-Math.sin(windAngle),-Math.cos(windAngle));
    uniforms.uSpeed.value=smoothedWind;
    grassQuality(inspect);
    uniforms.uTime.value += Math.min(dt, .1) * (.65 + .45 * w.cloud + .75 * w.storm);
    uniforms.uCloud.value = w.cloud; uniforms.uStorm.value = w.storm; uniforms.uFoam.value = w.foam;
    uniforms.uWave.value = w.wave; uniforms.uInspect.value = focus; uniforms.uDark.value = +dark;
    const palette = dark ? night : day;
    uniforms.uCloudColor.value.lerpColors(palette.cloud[0], palette.cloud[1], w.cloud).lerp(palette.cloud[2], w.storm);
    uniforms.uSky.value.lerpColors(palette.sky[0], palette.sky[1], w.cloud).lerp(palette.sky[2], w.storm);
    scene.background.copy(uniforms.uSky.value);
    grass.lerpColors(clearGrass, wetGrass, .45 * w.cloud + .55 * w.storm);
    landMat.color.copy(grass).multiplyScalar((dark ? .62 : 1) * (1 - .22 * focus));
    uniforms.uGrass.value.copy(landMat.color).multiplyScalar(dark ? 1.55 : 2.2);
    lights.key.color.lerpColors(warm, cold, .55 * w.cloud + .45 * w.storm);
    lights.key.intensity = (dark ? 1.9 : 2.15) * (w.light + (1 - w.light) * focus * .85);
    lights.fill.intensity = (dark ? .44 : .62) * (.90 + .10 * w.light);
  }
  function setReduced(low, portrait = narrow) {
    narrow = portrait;
    if (low === reduced) return;
    reduced = low; land.geometry.dispose(); sea.geometry.dispose();
    land.geometry = createTerrainGeometry(low); sea.geometry = waterGeometry(low);
    seaMat.defines = low ? { COARSE_SEA: 1 } : {}; sky.material.defines = seaMat.defines; sky.material.needsUpdate = seaMat.needsUpdate = true;
  }
  return { group, update, setReduced, setGrass(on) { grassOn=on; meadow.visible=on; }, setTheme(isDark) { dark = isDark; } };
}
