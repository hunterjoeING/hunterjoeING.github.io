import * as THREE from 'three';
export class DesertSky {
  constructor(scene) {
    this.scene = scene;
    scene.fog = new THREE.FogExp2(0xecc7a7, .0033);
    this.caveFog = new THREE.Color(0x695045);
    this.uniforms = { zenith: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() } };
    const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: this.uniforms,
      vertexShader: `varying vec3 ray;
    void main(){ray=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
      fragmentShader: `varying vec3 ray; uniform vec3 zenith,horizon,sunDir;
    void main(){vec3 d=normalize(ray); float h=max(0.,d.y);
     float sun=max(0.,dot(d,sunDir));
     vec3 rgb=mix(horizon,zenith,pow(smoothstep(-.01,.64,h),.63));
     rgb+=vec3(1.,.58,.26)*(.26*pow(sun,16.)+.9*pow(sun,220.));
     rgb+=vec3(3.,2.1,1.3)*smoothstep(.99968,.99987,sun);
     gl_FragColor=vec4(rgb,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }` });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(690, 42, 20), skyMat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -10;
    scene.add(this.dome);
    this.hemi = new THREE.HemisphereLight();
    this.sun = new THREE.DirectionalLight();
    this.fill = new THREE.DirectionalLight();
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    Object.assign(this.sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: .5, far: 155 });
    this.sun.shadow.camera.updateProjectionMatrix();
    this.sun.shadow.bias = -.00035;
    this.sun.shadow.normalBias = .042;
    this.fill.position.set(-4, 5, -3);
    scene.add(this.hemi, this.sun, this.sun.target, this.fill);
    this.theme(true);
  }

  theme(day) {
    this.day = day;
    this.uniforms.zenith.value.setHex(day ? 0x347caf : 0x384c67);
    this.uniforms.horizon.value.setHex(day ? 0xefcda9 : 0xe69b76);
    this.uniforms.sunDir.value.set(-.67, day ? .95 : .25, .74).normalize();
    this.hemi.color.setHex(day ? 0xf1f4fa : 0xffe2d0);
    this.hemi.groundColor.setHex(day ? 0xc79975 : 0xad766b);
    this.sun.color.setHex(day ? 0xffebcb : 0xffbc88);
    this.fill.color.setHex(day ? 0xd6e1ee : 0xffc6bc);
    this.fill.intensity = day ? .32 : .32;
    this.scene.fog.color.copy(this.uniforms.horizon.value);
  }

  update(pos, cam, cave, mobileFill) {
    this.dome.position.copy(cam);
    this.sun.target.position.copy(pos);
    this.sun.position.copy(pos).addScaledVector(this.uniforms.sunDir.value, 72);
    this.sun.target.updateMatrixWorld();
    this.sun.intensity = (this.day ? 2.2 : 2.45) * (1 - .86 * cave);
    const openFill = this.day ? 1.04 : .87;
    const caveFill = .65 + .32 * mobileFill;
    this.hemi.intensity = openFill + (caveFill - openFill) * cave;
    this.scene.fog.color.copy(this.uniforms.horizon.value).lerp(this.caveFog, cave * .93);
    this.scene.fog.density = (this.day ? .0022 : .0028) * (1 + .12 * Math.max(0, 1 - pos.y / 36)) + .003 * cave;
  }
}
