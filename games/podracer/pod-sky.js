import * as THREE from 'three';
import { CELESTIAL, direction, PlanetProjection, planetShader } from './pod-planet.js?v=0.2.0&r=6';
const RAD = Math.PI / 180;
export class DesertSky {
  constructor(scene) {
    this.scene = scene;
    scene.fog = new THREE.FogExp2(0xecc7a7, .0033);
    this.caveFog = new THREE.Color(0x695045);
    this.planet = new PlanetProjection();
    this.uniforms = {
      zenith: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, dusk: { value: 0 },
      sunDir: { value: new THREE.Vector3() }, companionDir: { value: new THREE.Vector3() },
      planetDir: { value: new THREE.Vector3() }, ringNormal: { value: new THREE.Vector3() },
      clipToView: { value: new THREE.Matrix4() }, viewToWorld: { value: new THREE.Matrix4() },
      planetCentre: { value: this.planet.centre }, planetSlopeScale: { value: this.planet.slopeScale },
      planetRight: { value: this.planet.right }, planetUp: { value: this.planet.up }
    };
    // Unproject screen rays with the live projection and rotate them into world space.
    // Rasterise directly at the far depth so the sky has no world-space radius.
    const skyMat = new THREE.ShaderMaterial({ depthWrite: false, uniforms: this.uniforms,
      vertexShader: `
      varying vec2 screenNdc;
      void main() {
        screenNdc = position.xy;
        gl_Position = vec4(position.xy, 1., 1.);
      }`,
      fragmentShader: `varying vec2 screenNdc;
      uniform mat4 clipToView, viewToWorld;
      uniform vec3 zenith,horizon,sunDir,companionDir;
      ${planetShader}
      vec3 solarDisc(vec3 sky, vec3 ray, vec3 axis, float size, vec3 heart, vec3 rim, bool primary) {
        float aimed = dot(ray,axis);
        if (aimed < .92) return sky;
        vec3 right = normalize(cross(vec3(0.,1.,0.),axis));
        vec2 offset = vec2(dot(ray,right),dot(ray,cross(axis,right))) / size;
        float r = length(offset);
        float theta = atan(offset.y,offset.x);
        float corona = exp(-max(0.,r-1.)*(primary ? 2.35 : 1.64));
        float streaks = pow(.5+.5*cos(theta*7.+.41),12.)*
          exp(-max(0.,r-1.)*1.8) * smoothstep(.91,1.32,r);
        float wisps = (.71+.29*sin(theta*13.+.8*sin(theta*5.)))*corona;
        vec3 aura = rim*((primary ? .47 : .39)*wisps+.30*streaks);
        aura += rim * (.22*exp(-r*.94)+.033*exp(-r*.26));
        float hot = 1.-smoothstep(.16,primary ? .77 : .94,r);
        vec3 photosphere = mix(rim,heart,hot);
        float beads = 1.+.045*sin(theta*17.+r*27.)*smoothstep(.42,.94,r);
        return mix(sky+aura,photosphere*beads,1.-smoothstep(.981,1.020,r));
      }
      void main(){
        vec3 viewRay = (clipToView * vec4(screenNdc,0.,1.)).xyz;
        vec3 d = normalize(mat3(viewToWorld)*viewRay);
        float h=max(0.,d.y);
        vec3 rgb=mix(horizon,zenith,pow(smoothstep(-.01,.64,h),.60));
        rgb=ringPlanet(rgb,screenNdc,sunDir,companionDir);
        rgb=solarDisc(rgb,d,sunDir,${(CELESTIAL.primary.radius * RAD).toFixed(7)},
                      vec3(4.2,3.35,2.25),vec3(1.92,.52,.08),true);
        rgb=solarDisc(rgb,d,companionDir,${(CELESTIAL.secondary.radius * RAD).toFixed(7)},
                      vec3(2.12,3.22,4.5),vec3(.32,1.14,2.9),false);
        gl_FragColor=vec4(rgb,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.background = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat);
    this.background.frustumCulled = false;
    this.background.renderOrder = -10;
    scene.add(this.background);
    this.hemi = new THREE.HemisphereLight();
    this.sun = new THREE.DirectionalLight();
    this.companion = new THREE.DirectionalLight(0x8bbdff);
    this.companion.castShadow = false;
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    Object.assign(this.sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: .5, far: 155 });
    this.sun.shadow.camera.updateProjectionMatrix();
    this.sun.shadow.bias = -.00035;
    this.sun.shadow.normalBias = .042;
    scene.add(this.hemi, this.sun, this.sun.target, this.companion, this.companion.target);
    this.theme(true);
  }

  theme(day) {
    this.day = day;
    this.uniforms.zenith.value.setHex(day ? 0x347caf : 0x26395d);
    this.uniforms.horizon.value.setHex(day ? 0xefcda9 : 0xe69b76);
    const { sunDir, companionDir, planetDir, ringNormal, dusk } = this.uniforms;
    direction(sunDir.value, CELESTIAL.primary, day);
    direction(companionDir.value, CELESTIAL.secondary, day);
    direction(planetDir.value, CELESTIAL.planet, day);
    ringNormal.value.set(.22, .962, .155).normalize();
    dusk.value = day ? 0 : 1;
    this.hemi.color.setHex(day ? 0xf1f4fa : 0xffe2d0);
    this.hemi.groundColor.setHex(day ? 0xc79975 : 0xad766b);
    this.sun.color.setHex(day ? 0xffdcad : 0xffb579);

    this.scene.fog.color.copy(this.uniforms.horizon.value);
  }

  bindCamera(camera) {
    this.uniforms.clipToView.value = camera.projectionMatrixInverse;
    this.uniforms.viewToWorld.value = camera.matrixWorld;
  }

  projectPlanet(camera) {
    this.planet.update(camera, this.uniforms.planetDir.value);
  }

  update(pos, cave, mobileFill) {
    this.sun.target.position.copy(pos);
    this.sun.position.copy(pos).addScaledVector(this.uniforms.sunDir.value, 72);
    this.sun.target.updateMatrixWorld();
    this.companion.target.position.copy(pos);
    this.companion.position.copy(pos).addScaledVector(this.uniforms.companionDir.value, 72);
    this.companion.target.updateMatrixWorld();
    this.companion.intensity = (this.day ? .78 : .90) * (1 - .86 * cave);
    this.sun.intensity = (this.day ? 2.13 : 2.26) * (1 - .86 * cave);
    const openFill = this.day ? 1.04 : .87;
    const caveFill = .65 + .32 * mobileFill;
    this.hemi.intensity = openFill + (caveFill - openFill) * cave;
    this.scene.fog.color.copy(this.uniforms.horizon.value).lerp(this.caveFog, cave * .93);
    this.scene.fog.density = (this.day ? .0022 : .0028) * (1 + .12 * Math.max(0, 1 - pos.y / 36)) + .003 * cave;
  }
}
