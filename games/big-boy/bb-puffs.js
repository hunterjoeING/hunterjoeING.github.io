import * as T from 'three';

// Camera-facing quads share one submission per texture/blend mode. Smoke
// sorts its active instances back to front, including while orbiting at rest.
export class SoftPuffPool {
  constructor(scene, texture, maxCount, additive = false) {
    this.cursor = 0;
    this.particles = Array.from({ length: maxCount }, () => ({
      active: false, position: new T.Vector3(), color: new T.Color()
    }));
    this.active = [];
    const quad = new T.PlaneGeometry(1, 1);
    const geometry = new T.InstancedBufferGeometry();
    geometry.index = quad.index;
    geometry.setAttribute('position', quad.attributes.position);
    geometry.setAttribute('uv', quad.attributes.uv);
    const attribute = (name, size) => {
      const buffer = new T.InstancedBufferAttribute(new Float32Array(maxCount * size), size);
      geometry.setAttribute(name, buffer.setUsage(T.DynamicDrawUsage));
      return buffer;
    };
    const centres = attribute('centre', 3), appearance = attribute('appearance', 3), tint = attribute('tint', 3);
    const material = new T.ShaderMaterial({
      uniforms: { spriteMap: { value: texture } }, transparent: true, depthWrite: false,
      blending: additive ? T.AdditiveBlending : T.NormalBlending,
      vertexShader: `
        attribute vec3 centre, appearance, tint;
        varying vec2 texcoord;
        varying vec4 colour;
        void main(){
          float c=cos(appearance.y), s=sin(appearance.y);
          vec4 mv=modelViewMatrix*vec4(centre,1.);
          mv.xy+=mat2(c,s,-s,c)*position.xy*appearance.x;
          gl_Position=projectionMatrix*mv;
          colour=vec4(tint,appearance.z);
          texcoord=uv;
        }`,
      fragmentShader: `
        uniform sampler2D spriteMap;
        varying vec2 texcoord;
        varying vec4 colour;
        void main(){
          gl_FragColor=texture2D(spriteMap,texcoord)*colour;
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    this.mesh = new T.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.onBeforeRender = (_renderer, _scene, camera) => {
      if (!additive) {
        const e = camera.matrixWorldInverse.elements;
        for (const p of this.active) p.depth = e[2] * p.position.x + e[6] * p.position.y + e[10] * p.position.z;
        this.active.sort((a, b) => a.depth - b.depth);
      }
      this.active.forEach((p, i) => {
        centres.setXYZ(i, p.position.x, p.position.y, p.position.z);
        appearance.setXYZ(i, p.size, p.angle, p.opacity);
        tint.setXYZ(i, p.color.r, p.color.g, p.color.b);
      });
      centres.needsUpdate = appearance.needsUpdate = tint.needsUpdate = true;
    };
    scene.add(this.mesh);
  }
  spawn(opts) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.particles.length;
    p.active = true; p.age = 0; p.life = opts.life ?? 2.2;
    p.position.set(opts.x, opts.y, opts.z);
    p.vx = opts.vx ?? 0; p.vy = opts.vy ?? 2; p.vz = opts.vz ?? 0;
    p.start = opts.startScale ?? .45; p.end = opts.endScale ?? 2.6;
    p.alpha = opts.opacity ?? .55; p.drag = opts.drag ?? .97;
    p.spin = (Math.random() - .5) * 1.4; p.angle = Math.random() * 2 * Math.PI;
    p.color.setHex(opts.color ?? 0xd8dee6);
  }
  reset() {
    this.cursor = 0;
    for (const p of this.particles) p.active = false;
    this.update(0);
  }
  update(dt, windX = -1.5) {
    this.active.length = 0;
    for (const p of this.particles) {
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) { p.active = false; continue; }
      const u = p.age / p.life;
      p.vx += (windX - p.vx) * Math.min(1, dt * 1.6);
      p.vy *= p.drag ** (dt * 60);
      p.position.x += p.vx * dt; p.position.y += p.vy * dt; p.position.z += p.vz * dt;
      p.size = p.start + (p.end - p.start) * u ** .72;
      p.angle += p.spin * dt;
      p.opacity = p.alpha * Math.min(1, u / .12) * (1 - u) ** 1.55;
      this.active.push(p);
    }
    this.mesh.visible = this.active.length > 0;
    this.mesh.geometry.instanceCount = this.active.length;
  }
}
