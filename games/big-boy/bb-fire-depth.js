// Preserve the opaque depth before transparent fire is submitted. The copy
// has its own attachment so the shader never samples the active framebuffer.
import { DepthTexture, UnsignedIntType, WebGLRenderTarget } from 'three';

const caches = new WeakMap();
export function bindFireDepth(renderer, scene, camera, geometry, material) {
  const target = renderer.getRenderTarget();
  if (!target || !material.uniforms.sceneDepth) return;
  const gl = renderer.getContext();
  let cache = caches.get(renderer);
  if (!cache) {
    const depthTexture = new DepthTexture(target.width, target.height, UnsignedIntType);
    const copy = new WebGLRenderTarget(target.width, target.height, { depthTexture });
    cache = { copy, frame: -1 };
    caches.set(renderer, cache);
    renderer.domElement.addEventListener('webglcontextrestored', () => { cache.frame = -1; });
  }
  const { copy } = cache;
  if (cache.frame !== renderer.info.render.frame || cache.source !== target) {
    copy.setSize(target.width, target.height);
    renderer.initRenderTarget(copy);
    const src = renderer.properties.get(target);
    const current = src.__webglMultisampledFramebuffer ?? src.__webglFramebuffer;
    renderer.state.bindFramebuffer(gl.FRAMEBUFFER, current);
    // After an MSAA resolve the read and draw bindings may differ. The
    // renderer caches FRAMEBUFFER as an alias of DRAW_FRAMEBUFFER only.
    const previousRead = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, current);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, renderer.properties.get(copy).__webglFramebuffer);
    gl.blitFramebuffer(0, 0, target.width, target.height, 0, 0, target.width, target.height, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, current);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, previousRead);
    cache.frame = renderer.info.render.frame;
    cache.source = target;
  }
  material.uniforms.sceneDepth.value = copy.depthTexture;
  material.uniforms.clipRange.value.set(camera.near, camera.far);
}
