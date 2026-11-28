import { AdditiveBlending, Vector2 } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

import { SolarGlare } from './pod-glare.js?v=0.2.0';

const OPAQUE = 1, OVERLAY = 2;
const AO_LEVELS = [
  null,
  { radius: 0.38, thickness: 0.16, intensity: 0.35 },
  { radius: 0.52, thickness: 0.22, intensity: 0.72 },
  { radius: 0.66, thickness: 0.28, intensity: 0.95 }
];

// Layer zero stays available for normal rendering, shadows and picking.
function assignLayer(object) {
  if (object.isLight) {
    object.layers.enable(OPAQUE);
    object.layers.enable(OVERLAY);
  } else if (object.material) {
    const m = object.material;
    const solid = object.isMesh && !m.transparent && m.depthWrite && m.blending !== AdditiveBlending;
    object.layers.enable(solid ? OPAQUE : OVERLAY);
    object.layers.disable(solid ? OVERLAY : OPAQUE);
  }
}

class OpaqueAO extends GTAOPass {
  constructor(scene, camera, level) {
    super(scene, camera, 1, 1, undefined,
      { samples: 8 }, { radius: 3, samples: 8 });
    this.output = GTAOPass.OUTPUT.Off;
    this.needsSwap = false;
    const uniforms = this.blendMaterial.uniforms;
    uniforms.tDepth = this.gtaoMaterial.uniforms.tDepth;
    uniforms.cameraNear = this.gtaoMaterial.uniforms.cameraNear;
    uniforms.cameraFar = this.gtaoMaterial.uniforms.cameraFar;
    uniforms.thickness = this.gtaoMaterial.uniforms.thickness;
    // Upsample the half-resolution contact term only from the same surface.
    // The full-resolution depth also keeps clear background pixels untouched.
    this.originalBlend = this.blendMaterial.fragmentShader;
    this.depthAwareBlend = `
      #include <packing>
      uniform sampler2D tDepth, tDiffuse;
      uniform float cameraNear, cameraFar, thickness, intensity;
      varying vec2 vUv;
      void main() {
        float depth = texture2D(tDepth, vUv).r;
        if (depth >= 1.0) discard;
        float z = perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
        vec2 size = vec2(textureSize(tDiffuse, 0));
        vec2 p = vUv * size - 0.5, fraction = fract(p);
        float shadow = 0.0, total = 0.0;
        for (int y = 0; y < 2; y++) {
          for (int x = 0; x < 2; x++) {
            vec2 offset = vec2(x, y);
            vec2 uv = (floor(p) + offset + 0.5) / size;
            float sampleZ = perspectiveDepthToViewZ(texture2D(tDepth, uv).r, cameraNear, cameraFar);
            vec2 w = mix(1.0 - fraction, fraction, offset);
            float weight = w.x * w.y * (1.0 - smoothstep(0.0, thickness, abs(z - sampleZ)));
            shadow += weight * (1.0 - texture2D(tDiffuse, uv).r);
            total += weight;
          }
        }
        gl_FragColor = vec4(vec3(1.0 - intensity * shadow / max(total, 0.25)), 1.0);
      }`;
    this.setLevel(level);
  }

  setLevel(level) {
    if (this.level === level) return;
    this.level = level;
    const preset = AO_LEVELS[level];
    this.updateGtaoMaterial(preset);
    this.updatePdMaterial({ depthPhi: level === 1 ? 2 : preset.thickness });
    this.blendIntensity = preset.intensity;
    const shader = level === 1 ? this.originalBlend : this.depthAwareBlend;
    if (this.blendMaterial.fragmentShader !== shader) {
      this.blendMaterial.fragmentShader = shader;
      this.blendMaterial.needsUpdate = true;
    }
  }

  // The camera already excludes every overlay from the normal/depth render.
  overrideVisibility() {}
  restoreVisibility() {}

  setSize(width, height) {
    const halfWidth = Math.max(1, Math.ceil(width / 2)), halfHeight = Math.max(1, Math.ceil(height / 2));
    if (halfWidth !== this.width || halfHeight !== this.height) super.setSize(halfWidth, halfHeight);
    if (this.level === 1) this.normalRenderTarget.setSize(halfWidth, halfHeight);
    else this.normalRenderTarget.setSize(Math.max(1, Math.floor(width)), Math.max(1, Math.floor(height)));
  }

  render(renderer, write, read) {
    const update = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    super.render(renderer, write, read);
    // The default GTAO output copies colour to the other buffer, losing scene
    // depth. Multiply AO directly into the opaque colour with depth writes off.
    this.blendMaterial.uniforms.tDiffuse.value = this.gtaoMap;
    this.blendMaterial.uniforms.intensity.value = this.blendIntensity;
    this.renderPass(renderer, this.blendMaterial, read);
    renderer.shadowMap.autoUpdate = update;
  }

  dispose() {
    super.dispose();
    this.gtaoMaterial.dispose();
    this.blendMaterial.dispose();
  }
}

class OverlayPass extends RenderPass {
  render(renderer, write, read) {
    const background = this.scene.background;
    const update = renderer.shadowMap.autoUpdate;
    this.camera.layers.set(OVERLAY);
    this.scene.background = null;
    renderer.shadowMap.autoUpdate = false;
    super.render(renderer, write, read);
    this.scene.background = background;
    renderer.shadowMap.autoUpdate = update;
  }
}

export class CanyonRenderer {
  constructor(renderer, scene, camera, capable) {
    Object.assign(this,{renderer,scene,camera,capable});
    this.level=-1;
    const size = renderer.getSize(new Vector2());
    this.width = size.x;
    this.height = size.y;
    this.ratio = renderer.getPixelRatio();
    scene.traverse(assignLayer);
  }
  configure(level) {
    if (level === this.level) return;
    this.level=level;
    if(this.composer) {
      for(const pass of this.composer.passes) pass.dispose();
      this.composer.dispose();
    }
    if(!this.capable) return;
    this.composer=new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene,this.camera));
    if(level) {
      this.composer.addPass(new OpaqueAO(this.scene,this.camera,level));
      const overlay=new OverlayPass(this.scene,this.camera);
      overlay.clear=false;
      this.composer.addPass(overlay);
    }
    this.glare = new SolarGlare();
    this.composer.addPass(this.glare);
    this.composer.addPass(new UnrealBloomPass(new Vector2(1,1),.15,.32,1.02));
    this.composer.addPass(new OutputPass());
    this.composer.setPixelRatio(this.ratio);
    this.composer.setSize(this.width, this.height);
  }
  resize(w,h,r) {
    // Assigning a canvas width clears its drawing buffer, even at the same size.
    if (w === this.width && h === this.height && r === this.ratio) return;
    const ratioChanged = r !== this.ratio;
    this.width = w;
    this.height = h;
    this.ratio = r;
    if (ratioChanged) this.renderer.setPixelRatio(r);
    this.renderer.setSize(w, h, false);
    if (this.composer) {
      if (ratioChanged) this.composer.setPixelRatio(r);
      this.composer.setSize(w, h);
    }
  }
  render(dt) {
    if(!this.composer) { this.renderer.render(this.scene,this.camera); return; }
    if(this.level) this.camera.layers.set(OPAQUE);
    this.composer.render(dt);
    this.camera.layers.set(0);
  }
}
