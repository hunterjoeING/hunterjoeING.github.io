import { Vector2 } from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

// Edge-directed antialiasing and the final ACES/sRGB transform share a
// fullscreen triangle. A flat pixel only needs the four diagonal neighbours.
export function createOutputPass() {
  return new ShaderPass({
    uniforms: { tDiffuse: { value: null }, texel: { value: new Vector2() }, outputPixel: { value: new Vector2() }, aaMode: { value: 1 }, shock: {value:-1}, epicentre:{value:new Vector2(.5,.5)} },
    vertexShader: `
      varying vec2 uv0;
      void main() {
        uv0 = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 texel;
      uniform vec2 outputPixel;
      uniform int aaMode;
      varying vec2 uv0;
      uniform float shock; uniform vec2 epicentre;
      float luma(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
      vec3 smoothEdge(vec3 centre,vec2 uv0) {
        float nw = luma(texture2D(tDiffuse, uv0 + texel * vec2(-1, 1)).rgb);
        float ne = luma(texture2D(tDiffuse, uv0 + texel).rgb);
        float sw = luma(texture2D(tDiffuse, uv0 - texel).rgb);
        float se = luma(texture2D(tDiffuse, uv0 + texel * vec2(1, -1)).rgb);
        float lo = min(min(nw, ne), min(sw, se));
        float hi = max(max(nw, ne), max(sw, se));
        if (hi - lo > max(.004, hi * .10)) {
          vec2 dir = vec2(nw + ne - sw - se, nw + sw - ne - se);
          float scale = min(abs(dir.x), abs(dir.y)) + max(.001, (nw+ne+sw+se) * .03125);
          vec2 stepUV = clamp(dir / scale, -4.0, 4.0) * texel;
          vec3 a = .5 * (texture2D(tDiffuse, uv0 + stepUV / 6.).rgb +
                         texture2D(tDiffuse, uv0 - stepUV / 6.).rgb);
          vec3 b = .5 * a + .25 * (texture2D(tDiffuse, uv0 + .5 * stepUV).rgb +
                                   texture2D(tDiffuse, uv0 - .5 * stepUV).rgb);
          centre = mix(centre, luma(b) < lo || luma(b) > hi ? a : b, .85);
        }
        return centre;
      }
      vec3 downsample(vec2 uv0) {
        vec2 d = outputPixel * .25;
        return .25 * (texture2D(tDiffuse, uv0 + d).rgb + texture2D(tDiffuse, uv0 - d).rgb +
                      texture2D(tDiffuse, uv0 + vec2(d.x, -d.y)).rgb +
                      texture2D(tDiffuse, uv0 + vec2(-d.x, d.y)).rgb);
      }
      void main() {
        vec2 sampleUV=uv0;
        if(shock>=0.){
          vec2 delta=uv0-epicentre;
          float radius=length(delta*vec2(outputPixel.y/outputPixel.x,1.));
          float stripe=(radius-shock*.84)*24.;
          sampleUV+=normalize(delta+vec2(.0001))*stripe*exp(-stripe*stripe)*.046*(1.-shock);
        }
        vec3 colour;
        if (aaMode == 2) colour = downsample(sampleUV);
        else {
          colour = texture2D(tDiffuse, sampleUV).rgb;
          if (aaMode == 1) colour = smoothEdge(colour,sampleUV);
        }
        gl_FragColor = vec4(colour, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}
