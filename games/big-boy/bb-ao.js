import { showShadowReceivers } from './bb-shadows.js';
import { AdditiveBlending } from 'three';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from './vendor/three-0.170.0-addons/postprocessing/GTAOPass.js';

const OPAQUE = 1, OVERLAY = 2;
const AO_LEVELS = [
  null,
  { radius: 0.38, thickness: 0.16, intensity: 0.70 },
  { radius: 0.52, thickness: 0.22, intensity: 1.44 },
  { radius: 0.66, thickness: 0.28, intensity: 1.90 }
];

// Layer zero stays available for normal rendering, shadows and picking.
export function assignLayer(object) {
  if (object.isLight) {
    object.layers.enable(OPAQUE);
    object.layers.enable(OVERLAY);
  } else if (object.material) {
    const m = object.material;
    const solid = object.isMesh && !object.userData.aoOverlay && !m.transparent && !m.clippingPlanes?.length && m.depthWrite && m.blending !== AdditiveBlending;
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
        gl_FragColor = vec4(vec3(max(0.0, 1.0 - intensity * shadow / max(total, 0.25))), 1.0);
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

export function createAO(renderer, scene, camera, composer, setAntialias, low) {
  const capable = renderer.extensions.has('EXT_color_buffer_float');
  const flag = new URLSearchParams(location.search).get('ao');
  const forcedLevel = flag === '0' ? 0 : flag === '1' ? 2 : null;
  let shadows = true,
    preference = null,
    automatic = 0,
    pass,
    overlay,
    frames = 0,
    seconds = 0;
  let automaticTooSlow = false;
  function select() {
    // Keep an already compiled AO pass available for the master switch.
    if (pass) pass.enabled = overlay.enabled = shadows;
    if (!shadows) return;
    const level = capable ? (forcedLevel ?? preference ?? automatic) : 0;
    if (level === (pass?.level ?? 0)) return;
    if (!level) {
      composer.removePass(pass);
      composer.removePass(overlay);
      pass.dispose();
      overlay.dispose();
      pass = overlay = null;
      return;
    }
    if (!pass) {
      pass = new OpaqueAO(scene, camera, level);
      overlay = new OverlayPass(scene, camera);
      overlay.clear = false;
      composer.insertPass(pass, 1);
      composer.insertPass(overlay, 2);
    } else pass.setLevel(level);
    pass.setSize(composer.readBuffer.width, composer.readBuffer.height);
  }
  select();
  let graceCheck = () => false;
  function render(dt, adaptive = true, isolated = false) {
    if (isolated) {
      // The detail camera intentionally sees only the conveyor layer.
      const active = pass?.enabled;
      if (active) pass.enabled = overlay.enabled = false;
      try { composer.render(); }
      finally { if (active) pass.enabled = overlay.enabled = true; }
      return;
    }
    // Start with the cheap pass during shader warm-up. Two seconds of measured
    // headroom enable automatic contact shadows; explicit choices always win.
    if (adaptive && shadows && !low && !automaticTooSlow && preference === null && forcedLevel === null && !document.hidden && !graceCheck()) {
      seconds += dt;
      frames++;
      if (seconds >= 2) {
        const rate = frames / seconds;
        if (rate > 48) automatic = 1;
        else if (rate < 32 && automatic) {
          automatic = 0;
          automaticTooSlow = true;
        }
        seconds = frames = 0;
        select();
      }
    }
    if (!pass?.enabled) {
      composer.render();
      return;
    }
    scene.traverseVisible(assignLayer);
    const mask = camera.layers.mask;
    camera.layers.set(OPAQUE);
    try {
      composer.render();
    } finally {
      camera.layers.mask = mask;
    }
  }
  return {
    render,
    capable,
    forcedLevel,
    setGraceCheck(fn) { graceCheck = typeof fn === 'function' ? fn : () => false; },
    resetMeter() { seconds = 0; frames = 0; },
    get shadows() { return shadows; },
    get aoLevel() {
      return pass?.enabled ? pass.level : 0;
    },
    setAoLevel(level) {
      preference = level;
      select();
    },
    setShadows(on) {
      if (shadows === on) return;
      shadows = on;
      showShadowReceivers(scene, on);
      renderer.shadowMap.needsUpdate = on;
      select();
    },
    setAntialias
  };
}
