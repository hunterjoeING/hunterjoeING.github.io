import { packedRGB, TRIM_HEIGHT, TRIM_WIDTH, type TrimUV } from './ShowroomTrim';
import { SHOWROOM_HEIGHT, SHOWROOM_WIDTH, showroomProjection, type ShowroomPoint } from './ShowroomGeometry';
import { showroomBackface, showroomLightRig, showroomShade, type ShowroomLighting } from './ShowroomShade';

export interface ShowroomFace {
  color: readonly [number, number, number];
  points: readonly ShowroomPoint[];
  skin?: { pixels: Uint32Array; uv: readonly TrimUV[] };
  glass?: 'left' | 'right' | 'roof' | 'windscreen' | 'backlight';
  // Relit for every pose and culled when it faces away. A caller that swaps
  // in its own flat colour keeps the culling but not the shading.
  lit?: ShowroomLighting;
}

interface Vertex {
  point: ShowroomPoint;
  u: number;
  v: number;
}
type Pixel = ReturnType<ReturnType<typeof showroomProjection>> & { u: number; v: number };

function compile(faces: readonly ShowroomFace[]) {
  const vertices: Vertex[] = [];
  const indices = new Map<string, number>();
  let lit = false;
  const panels = faces.map(({ color, points, skin, glass, lit: lighting }) => {
    const corners = points.map((point, i) => {
      const [u, v] = skin?.uv[i] ?? [0, 0];
      const key = [point[0],point[1],point[2],u,v].join(',');
      const known = indices.get(key);
      if (known !== undefined) return known;
      const index = vertices.push({ point, u, v }) - 1;
      indices.set(key, index);
      return index;
    });
    if (lighting) lit = true;
    return { corners, rgba: packedRGB(...color), atlas: skin?.pixels, glass, lighting,
      shaded: lighting && lighting.base === color ? lighting : undefined };
  });
  return { vertices, panels, lit };
}
const meshes = new WeakMap<readonly ShowroomFace[], ReturnType<typeof compile>>();

/** Both passes use the same indexed mesh. Only rows touched by a car need clearing and uploading. */
export class ShowroomRaster {
  private readonly image: ImageData;
  private readonly rgba: Uint32Array;
  private readonly depth: Float32Array;
  private readonly width: number;
  private readonly height: number;
  private readonly projected: Pixel[] = [];
  private previousTop = 0;
  private previousBottom = 0;

  constructor(ctx: CanvasRenderingContext2D, private readonly density = 1) {
    this.width = SHOWROOM_WIDTH * density;
    this.height = SHOWROOM_HEIGHT * density;
    this.image = ctx.createImageData(this.width, this.height);
    this.depth = new Float32Array(this.width * this.height);
    this.rgba = new Uint32Array(this.image.data.buffer, this.image.data.byteOffset, this.depth.length);
  }

  public draw(ctx: CanvasRenderingContext2D, faces: readonly ShowroomFace[], yaw: number, reflect = false, zoom = 1): void {
    let mesh = meshes.get(faces);
    if (!mesh) { mesh = compile(faces); meshes.set(faces, mesh); }
    const project = showroomProjection(yaw, reflect ? -1 : 1, zoom);
    let top = this.height, bottom = 0;
    const vertices = this.projected;
    for (let i = 0; i < mesh.vertices.length; i++) {
      const { point, u, v } = mesh.vertices[i];
      const pixel = vertices[i] ??= { x: 0, y: 0, depth: 0, u: 0, v: 0 };
      project.into(point, pixel);
      pixel.x *= this.density;
      pixel.y *= this.density;
      pixel.u = u * pixel.depth;
      pixel.v = v * pixel.depth;
      top = Math.min(top, pixel.y);
      bottom = Math.max(bottom, pixel.y);
    }
    top = Math.max(0, Math.floor(top));
    bottom = Math.min(this.height, Math.ceil(bottom) + 1);
    const from = Math.min(top, this.previousBottom ? this.previousTop : top);
    const to = Math.max(bottom, this.previousBottom);
    this.rgba.fill(0, from * this.width, to * this.width);
    this.depth.fill(-Infinity, top * this.width, bottom * this.width);
    const rig = mesh.lit ? showroomLightRig(yaw, reflect) : undefined;
    for (const { corners, rgba: flat, atlas, glass, lighting, shaded } of mesh.panels) {
      let rgba = flat;
      if (rig && lighting) {
        if (showroomBackface(rig, lighting)) continue;
        if (shaded) rgba = packedRGB(...showroomShade(rig, shaded));
      }
      for (let i = 1; i < corners.length - 1; i++) {
        const a = vertices[corners[0]], b = vertices[corners[i]], c = vertices[corners[i + 1]];
        if (glass) {
          const signedArea = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
          if (reflect ? signedArea <= 0 : signedArea >= 0) continue;
        }
        this.triangle(a, b, c, rgba, atlas);
      }
    }
    if (to > from) ctx.putImageData(this.image, 0, 0, 0, from, this.width, to - from);
    this.previousTop = top;
    this.previousBottom = bottom;
  }

  private triangle(a: Pixel, b: Pixel, c: Pixel, rgba: number, atlas?: Uint32Array): void {
    if (b.y < a.y) [a, b] = [b, a];
    if (c.y < a.y) [a, c] = [c, a];
    if (c.y < b.y) [b, c] = [c, b];
    const dy = c.y - a.y;
    const area = (b.x - a.x) * dy - (c.x - a.x) * (b.y - a.y);
    if (Math.abs(area) < .00001) return;
    const dzdx = ((b.depth - a.depth) * dy - (c.depth - a.depth) * (b.y - a.y)) / area;
    const dzdy = ((b.x - a.x) * (c.depth - a.depth) - (c.x - a.x) * (b.depth - a.depth)) / area;
    // Interpolate u/z and v/z in screen space, using reciprocal camera depth
    // for nearest-texel lookup. The clear texel shares this panel's shaded paint.
    const dx = b.x - a.x, bx = c.x - a.x, by = b.y - a.y;
    const dudx = atlas ? ((b.u-a.u)*dy - (c.u-a.u)*by) / area : 0;
    const dudy = atlas ? (dx*(c.u-a.u) - bx*(b.u-a.u)) / area : 0;
    const dvdx = atlas ? ((b.v-a.v)*dy - (c.v-a.v)*by) / area : 0;
    const dvdy = atlas ? (dx*(c.v-a.v) - bx*(b.v-a.v)) / area : 0;
    const longSlope = (c.x - a.x) / dy;
    // Half-open spans sample pixel centres. Adjacent faces own each boundary exactly once.
    for (let half = 0; half < 2; half++) {
      const lo = half ? b : a, hi = half ? c : b;
      const first = Math.max(0, Math.ceil(lo.y - .5));
      const last = Math.min(this.height, Math.ceil(hi.y - .5));
      if (first >= last) continue;
      const shortSlope = (hi.x - lo.x) / (hi.y - lo.y);
      for (let y = first; y < last; y++) {
        const offsetY = y + .5 - a.y;
        const longX = a.x + offsetY * longSlope, shortX = lo.x + (y + .5 - lo.y) * shortSlope;
        const left = Math.max(0, Math.ceil(Math.min(longX, shortX) - .5));
        const right = Math.min(this.width, Math.ceil(Math.max(longX, shortX) - .5));
        let z = a.depth + offsetY * dzdy + (left + .5 - a.x) * dzdx;
        const stop = y * this.width + right;
        if (atlas) {
          let u = a.u + offsetY * dudy + (left + .5 - a.x) * dudx;
          let v = a.v + offsetY * dvdy + (left + .5 - a.x) * dvdx;
          for (let i = y * this.width + left; i < stop; i++, z += dzdx, u += dudx, v += dvdx) {
            if (z < this.depth[i] - .000001) continue;
            this.depth[i] = z;
            const tx = Math.floor(u / z), ty = Math.floor(v / z);
            this.rgba[i] = (tx >= 0 && tx < TRIM_WIDTH && ty >= 0 && ty < TRIM_HEIGHT && atlas[ty * TRIM_WIDTH + tx]) || rgba;
          }
          continue;
        }
        for (let i = y * this.width + left; i < stop; i++, z += dzdx) {
          // At equal depth the later trim owns the pixel (paint on a panel).
          if (z < this.depth[i] - .000001) continue;
          this.depth[i] = z;
          this.rgba[i] = rgba;
        }
      }
    }
  }
}
