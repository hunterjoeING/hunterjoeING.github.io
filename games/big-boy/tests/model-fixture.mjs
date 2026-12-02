import './importmap.mjs';
const { createBigBoyMaterials } = await import('../bb-materials.js');

// Geometry uses the production materials, including alpha-tested decals.
// Only rasterisation of the procedural canvases needs a DOM stand-in.
export function materials() {
  const old = globalThis.document;
  const gradient = () => ({ addColorStop() { } });
  const context = new Proxy({ createLinearGradient: gradient, createRadialGradient: gradient }, {
    get: (obj, key) => obj[key] ?? (() => { })
  });
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  try { return createBigBoyMaterials(); }
  finally { if (old === undefined) delete globalThis.document; else globalThis.document = old; }
}
