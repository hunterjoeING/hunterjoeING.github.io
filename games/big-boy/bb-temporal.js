import { HalfFloatType, Matrix4, Vector2, WebGLRenderTarget } from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { CopyShader } from 'three/addons/shaders/CopyShader.js';

export function halton(n, base) {
  let weight = 1,
    value = 0;
  while (n > 0) {
    weight /= base;
    value += weight * (n % base);
    n = Math.floor(n / base);
  }
  return value;
}

// Accumulate only while the scene and camera are stationary. On moving frames
// the ordinary spatial filter works on a single, unjittered exposure.
export function temporalResolve(camera) {
  const projection = new Matrix4(),
    previous = new Matrix4(),
    current = new Matrix4();
  const pass = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, history: { value: null }, texel: { value: new Vector2() }, weight: { value: 0 } },
    vertexShader: CopyShader.vertexShader,
    fragmentShader: `
      uniform sampler2D tDiffuse,history;
      uniform vec2 texel;
      uniform float weight;
      varying vec2 vUv;
      void main(){
        vec3 c=texture2D(tDiffuse,vUv).rgb, lo=c, hi=c;
        for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){
          vec3 n=texture2D(tDiffuse,vUv+vec2(float(x),float(y))*texel).rgb;
          lo=min(lo,n);hi=max(hi,n);
        }
        gl_FragColor=vec4(mix(c,clamp(texture2D(history,vUv).rgb,lo,hi),weight),1.);
      }`
  });
  const copy = new ShaderPass(CopyShader);
  let history,
    samples = 0,
    index = 0;
  const resolve = pass.render.bind(pass);
  pass.enabled = false;
  pass.render = (renderer, write, read) => {
    if (!history) history = new WebGLRenderTarget(read.width, read.height, { type: HalfFloatType, depthBuffer: false });
    if (history.width !== read.width || history.height !== read.height) {
      history.setSize(read.width, read.height);
      samples = 0;
    }
    pass.uniforms.history.value = history.texture;
    pass.uniforms.weight.value = samples / (samples + 1);
    resolve(renderer, write, read);
    copy.render(renderer, history, write);
    samples = Math.min(samples + 1, 15);
  };
  return {
    pass,
    reset() {
      samples = index = 0;
    },
    begin(motion, w, h) {
      current.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      const moved = !previous.equals(current);
      previous.copy(current);
      pass.enabled = !motion && !moved;
      if (!pass.enabled) {
        samples = index = 0;
        return false;
      }
      projection.copy(camera.projectionMatrix);
      const phase = (index++ % 16) + 1;
      camera.projectionMatrix.elements[8] += (2 * halton(phase, 2) - 1) / w;
      camera.projectionMatrix.elements[9] += (2 * halton(phase, 3) - 1) / h;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      pass.uniforms.texel.value.set(1 / w, 1 / h);
      return true;
    },
    end() {
      if (!pass.enabled) return;
      camera.projectionMatrix.copy(projection);
      camera.projectionMatrixInverse.copy(projection).invert();
    }
  };
}
