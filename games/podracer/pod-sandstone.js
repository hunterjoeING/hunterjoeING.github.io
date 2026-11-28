import * as THREE from 'three';
import { random01 } from './pod-course.js?v=0.2.0';

// A periodic height field in metres. The mip chain filters grit at racing distance.
function grainMap() {
  const size = 128, pixels = new Uint8Array(size * size * 4);
  const periods = [4, 8, 16, 32, 64];
  const grids = periods.map(n => Float32Array.from({ length: n * n }, (_, i) => random01(n * 8191 + i)));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let grain = 0, coarse = 0;
      for (let j = 0; j < periods.length; j++) {
        const n = periods[j], g = grids[j], u = x * n / size, v = y * n / size;
        const a = Math.floor(u), b = Math.floor(v), c = (a + 1) % n, d = (b + 1) % n;
        const fx = u - a, fy = v - b;
        const sample = (g[b * n + a] * (1 - fx) + g[b * n + c] * fx) * (1 - fy) + (g[d * n + a] * (1 - fx) + g[d * n + c] * fx) * fy;
        if (j < 2) coarse += sample * .5;
        else grain += sample / 3;
      }
      const i = 4 * (y * size + x);
      pixels[i] = 255 * coarse;
      pixels[i + 1] = 255 * grain;
      pixels[i + 2] = 255 * (.55 * grain + .45 * random01(i + 913));
      pixels[i + 3] = 255;
    }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.generateMipmaps = map.needsUpdate = true;
  return map;
}

export function sandstone() {
  const mat = new THREE.MeshStandardMaterial({ roughness: .95, side: THREE.DoubleSide });
  const grit = grainMap();
  mat.onBeforeCompile = shader => {
    shader.uniforms.rockGrain = { value: grit };
    shader.vertexShader = 'varying vec3 vRockPoint, vRockNormal;\n' + shader.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vec4 pRock = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        pRock = instanceMatrix * pRock;
      #endif
      vRockPoint = (modelMatrix * pRock).xyz;
      vRockNormal = inverseTransformDirection(transformedNormal, viewMatrix);`);
    shader.fragmentShader = `
      varying vec3 vRockPoint, vRockNormal;
      uniform sampler2D rockGrain;
      // Smooth irregular thicknesses along world height, independent of the road UV.
      float layerNoise(float h, float seed) {
        float i = floor(h);
        vec2 k = mod(vec2(i, i + 1.), 317.) + seed;
        vec2 v = fract(sin(k * 17.31) * 3719.43);
        return mix(v.x, v.y, smoothstep(0., 1., fract(h)));
      }
      // Open, finite vertical joints on exposed faces. Their positions drift slightly
      // through height; horizontal caps only sample the fine triplanar grain.
      float jointAt(float along, float height, float seed, float drift) {
        float cell = floor(along / 4.7);
        float k = fract(sin(mod(cell,307.) * 13.17 + seed) * 1173.3);
        float centre = (.18 + .64 * k) * 4.7 + drift * .28 + .13 * sin(height*.48 + cell);
        float d = abs(mod(along,4.7) - centre);
        float aa = max(.02, fwidth(along));
        float trace = (1. - smoothstep(.028, .065 + aa, d)) * (1. - smoothstep(.08,.46,aa));
        float ends = layerNoise(height*.19 + k*19., seed);
        return trace * smoothstep(.37,.7,ends);
      }
    ` + shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      vec3 p = vRockPoint, N = normalize(vRockNormal);
      vec3 w = pow(abs(N), vec3(4.));
      w /= max(.001, w.x + w.y + w.z);
      vec3 grit = texture2D(rockGrain, p.zy * .32).rgb * w.x
                + texture2D(rockGrain, p.xz * .32).rgb * w.y
                + texture2D(rockGrain, p.xy * .32).rgb * w.z;
      float mineral = texture2D(rockGrain, p.xz * .012 + p.y * vec2(.003,.001)).r;
      float face = 1. - smoothstep(.25, .84, abs(N.y));
      float h = p.y + 1.7 * mineral + .34 * sin(p.z * .045 + p.x * .023);
      float bed = layerNoise(h * .43, 41.);
      float seams = (layerNoise(h * 2.25, 9.) - .5) * (1.-smoothstep(.07,.55,fwidth(h)));
      float ash = smoothstep(.48,.92,layerNoise(h * .29, 17.)) * (.19 + .28 * mineral);
      vec3 layers = mix(vec3(.295,.099,.058),vec3(.505,.231,.116), bed);
      layers = mix(layers,vec3(.337,.216,.183),ash);
      layers += vec3(.070,.058,.039) * smoothstep(.48,.89,bed) * mineral;
      float joints = face * (w.x * jointAt(p.z,p.y,63.,mineral) + w.z * jointAt(p.x,p.y,21.,mineral));
      vec3 stone = mix(vec3(.393,.173,.095),layers,face);
      diffuseColor.rgb *= stone * (1. - .27*joints) * (.74 + .24*mineral + .19*grit.r + .13*grit.b + face*.16*seams);
    `).replace('#include <normal_fragment_maps>', `
      #include <normal_fragment_maps>
      float relief = .050 * grit.r + .013 * grit.g + .004 * grit.b + .021 * face * seams - .024 * joints;
      vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
      vec3 tx = cross(dy,normal), ty = cross(normal,dx);
      float det = dot(dx,tx);
      normal = normalize(max(abs(det),1e-10)*normal - sign(det)*(dFdx(relief)*tx + dFdy(relief)*ty));
    `);
  };
  return mat;
}
