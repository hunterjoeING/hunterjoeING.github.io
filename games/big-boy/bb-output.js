import { Vector2 } from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

// Edge-directed antialiasing and the final ACES/sRGB transform share a
// fullscreen triangle. A flat pixel only needs the four diagonal neighbours.
export function createOutputPass() {
  return new ShaderPass({
    uniforms: { tDiffuse: { value: null }, texel: { value: new Vector2() }, antialias: { value: true } },
    vertexShader: `
      varying vec2 uv0;
      void main() {
        uv0 = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 texel;
      uniform bool antialias;
      varying vec2 uv0;
      float luma(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
      vec3 smoothEdge(vec3 centre) {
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
      void main() {
        vec3 centre = texture2D(tDiffuse, uv0).rgb;
        gl_FragColor = vec4(antialias ? smoothEdge(centre) : centre, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}
