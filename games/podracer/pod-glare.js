import { Vector2, Vector3 } from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const shader = {
  uniforms: {
    tDiffuse: { value: null }, aspect: { value: 1 },
    primary: { value: new Vector2(-1, -1) }, companion: { value: new Vector2(-1, -1) }
  },
  vertexShader: `
    varying vec2 uvScreen;
    void main() {
      uvScreen = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 primary, companion;
    uniform float aspect;
    varying vec2 uvScreen;

    vec3 ghosts(vec2 sun, vec3 tint) {
      if (sun.x<=0. || sun.x>=1. || sun.y<=0. || sun.y>=1.) return vec3(0.);
      vec3 source = texture2D(tDiffuse,sun).rgb;
      float intensity = smoothstep(1.22,2.8,max(source.r,max(source.g,source.b)));
      float fringe = smoothstep(0.,.09,min(min(sun.x,1.-sun.x),min(sun.y,1.-sun.y)));
      vec2 centre = sun-.5;
      vec2 scale = vec2(aspect,1.);
      vec2 uv = uvScreen-.5;
      float first = length((uv + centre*.33)*scale);
      float second = length((uv + centre*.70)*scale);
      float third = length((uv + centre*1.12)*scale);
      vec2 eye = (uv-centre)*scale;
      float ring1 = exp(-abs(first-.049)*170.)*.036;
      float ring2 = exp(-abs(second-.025)*265.)*.024;
      float ghost = exp(-third*third*3300.)*.045;
      float line = exp(-abs(eye.y)*360.-abs(eye.x)*9.)*.075;
      return tint * (ring1+ring2+ghost+line) * intensity * fringe;
    }
    void main() {
      vec4 colour = texture2D(tDiffuse,uvScreen);
      vec3 flare = ghosts(primary,vec3(1.,.62,.27)) + ghosts(companion,vec3(.25,.58,1.));
      gl_FragColor = vec4(colour.rgb+flare,colour.a);
    }
  `
};

export class SolarGlare extends ShaderPass {
  constructor() {
    super(shader);
    this.point = new Vector3();
    this.forward = new Vector3();
    this.enabled = false;
  }

  place(camera, direction, uv) {
    if (this.forward.dot(direction) <= 0) {
      uv.set(-1, -1);
      return false;
    }
    this.point.copy(camera.position).addScaledVector(direction, 600).project(camera);
    uv.set((this.point.x + 1) * .5, (this.point.y + 1) * .5);
    return uv.x > 0 && uv.x < 1 && uv.y > 0 && uv.y < 1;
  }

  update(camera, primary, companion) {
    camera.getWorldDirection(this.forward);
    this.uniforms.aspect.value = camera.aspect;
    const main = this.place(camera, primary, this.uniforms.primary.value);
    const blue = this.place(camera, companion, this.uniforms.companion.value);
    this.enabled = main || blue;
  }
}
