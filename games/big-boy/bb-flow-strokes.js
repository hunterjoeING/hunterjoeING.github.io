// A constant screen-space width keeps the conduit legible in the wide view.
// Each pair of surveyed endpoints expands to a single soft-edged ribbon.
import * as T from 'three';

export function flowStrokes(parent, capacity = 3072) {
  const shape = new T.InstancedBufferGeometry();
  shape.setAttribute('position', new T.Float32BufferAttribute([0, -1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3));
  shape.setIndex([0, 2, 1, 1, 2, 3]);
  const attributes = ['start', 'end', 'tint'].map((name) => {
    const attr = new T.InstancedBufferAttribute(new Float32Array(3 * capacity), 3);
    shape.setAttribute(name, attr.setUsage(T.DynamicDrawUsage));
    return attr;
  });
  const shader = new T.ShaderMaterial({
    uniforms: { pixels: { value: new T.Vector2() } },
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
      attribute vec3 start,end,tint;
      uniform vec2 pixels;
      varying vec3 ink;
      varying float edge;
      void main(){
        vec4 a=projectionMatrix*modelViewMatrix*vec4(start,1.);
        vec4 b=projectionMatrix*modelViewMatrix*vec4(end,1.);
        // Clip at the near plane before expansion. A route can pass behind the eye.
        float da=a.z+a.w, db=b.z+b.w;
        if(da<0. && db<0.) {gl_Position=vec4(2.,2.,2.,1.);return;}
        if(da<0. || db<0.) {
          vec4 cut=mix(a,b,da/(da-db));
          if(da<0.) a=cut; else b=cut;
        }
        vec2 d=(b.xy/b.w-a.xy/a.w)*pixels;
        vec2 n=vec2(-d.y,d.x)/max(.001,length(d));
        vec4 p=mix(a,b,position.x);
        p.xy+=n*position.y*3.4*p.w/pixels;
        gl_Position=p; ink=tint; edge=position.y;
      }`,
    fragmentShader: `
      varying vec3 ink; varying float edge;
      void main(){gl_FragColor=vec4(ink,.78*(1.-smoothstep(.42,1.,abs(edge))));}`
  });
  const stroke = new T.Mesh(shape, shader);
  stroke.frustumCulled = false;
  stroke.renderOrder = 7;
  const viewport = new T.Vector4();
  stroke.onBeforeRender = (renderer) => {
    renderer.getCurrentViewport(viewport);
    shader.uniforms.pixels.value.set(viewport.z, viewport.w);
  };
  parent.add(stroke);
  let count = 0;
  return {
    start() {
      count = 0;
    },
    segment(a, b, colour) {
      if (count === capacity) return;
      attributes[0].setXYZ(count, a.x, a.y, a.z);
      attributes[1].setXYZ(count, b.x, b.y, b.z);
      attributes[2].setXYZ(count++, ...colour);
    },
    finish() {
      shape.instanceCount = count;
      for (const attr of attributes) attr.needsUpdate = true;
    }
  };
}
