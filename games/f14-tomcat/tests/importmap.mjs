// Node.js module loader hook resolving 'three' to local vendored Three.js r170
import { register } from 'node:module';

const threeUrl = new URL('../../../shared/vendor/three-0.170.0/build/three.module.min.js', import.meta.url).href;
const addonsBase = new URL('../../../shared/vendor/three-0.170.0/examples/jsm/', import.meta.url).href;

const hookCode = `
export async function resolve(specifier, context, nextResolve) {
  if (specifier === 'three') return { url: ${JSON.stringify(threeUrl)}, shortCircuit: true };
  if (specifier.startsWith('three/addons/')) {
    return { url: ${JSON.stringify(addonsBase)} + specifier.slice('three/addons/'.length), shortCircuit: true };
  }
  return nextResolve(specifier, context);
}
`;

register('data:text/javascript,' + encodeURIComponent(hookCode));
