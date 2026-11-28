import { Vector2, Vector3, Vector4 } from 'three';

const RAD = Math.PI / 180;
export const CELESTIAL = {
  primary: { azimuth: 133, day: 20, dusk: 13, radius: 2.4 },
  secondary: { azimuth: 96, day: 17, dusk: 10, radius: 1.3 },
  planet: { azimuth: 78, day: 19, dusk: 17, radius: 8.4 }
};
export const PLANET_RADIUS = Math.sin(CELESTIAL.planet.radius * RAD);
export const PLANET_LIMB = Math.tan(CELESTIAL.planet.radius * RAD);
export const RING = { inner: 1.28, division: 1.77, outer: 2.18 };

export function direction(out, body, day) {
  const az = body.azimuth * RAD, alt = (day ? body.day : body.dusk) * RAD;
  return out.set(Math.cos(az) * Math.cos(alt), Math.sin(alt), Math.sin(az) * Math.cos(alt));
}

export class PlanetProjection {
  constructor() {
    this.centre = new Vector2();
    this.slopeScale = new Vector2();
    this.right = new Vector3();
    this.up = new Vector3();
    this.clip = new Vector4();
  }

  update(camera, axis) {
    const projection = camera.projectionMatrix.elements;
    this.slopeScale.set(1 / projection[0], 1 / projection[5]);

    // A direction has w=0. Camera position and far-plane distance cannot move its image.
    const clip = this.clip.set(axis.x, axis.y, axis.z, 0)
      .applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    if (clip.w <= 1e-5) {
      this.centre.set(1e6, 1e6);
      return;
    }
    this.centre.set(clip.x / clip.w, clip.y / clip.w);

    // The planet's local chart has equal pixel scales even far from the optical axis.
    this.up.setFromMatrixColumn(camera.matrixWorld, 1);
    this.right.crossVectors(axis, this.up);
    if (this.right.lengthSq() < 1e-8) {
      this.right.setFromMatrixColumn(camera.matrixWorld, 0);
      this.right.addScaledVector(axis, -this.right.dot(axis));
    }
    this.right.normalize();
    this.up.crossVectors(this.right, axis).normalize();
  }
}

export const planetShader = `
  uniform vec3 planetDir, ringNormal, planetRight, planetUp;
  uniform vec2 planetCentre, planetSlopeScale;
  uniform float dusk;
  const float radius = ${PLANET_RADIUS.toFixed(9)};
  const float limb = ${PLANET_LIMB.toFixed(9)};

  float filteredBand(float phase, float width) {
    float halfPixel = min(3.14159, .5*width);
    return cos(phase)*(halfPixel < .0001 ? 1. : sin(halfPixel)/halfPixel);
  }

  float ringDensity(float r, float pixel) {
    float width = clamp(pixel*.65,.0035,.049);
    float inner = smoothstep(${RING.inner}-width,${RING.inner}+.06+width,r);
    float outer = 1.-smoothstep(${RING.outer}-.033-width,${RING.outer}+width,r);
    float division = smoothstep(.029-width*.48,.052+width*.48,abs(r-${RING.division}));
    float ripples = .12*cos(r*32.) + .078*filteredBand(r*102.,pixel*102.)
                                      + .048*filteredBand(r*197.,pixel*197.);
    return inner*outer*mix(.045,1.,division)*(.73+ripples);
  }

  vec3 gasBands(vec3 normal) {
    float latitude = dot(normal,ringNormal);
    float current = .022*sin(dot(normal,vec3(5.3,7.4,4.1))) +
                    .009*sin(dot(normal,vec3(-13.4,8.2,16.9)));
    float bands = latitude + current;
    float belt = .49 + .28*cos(bands*10.3-.51) + .14*cos(bands*18.4+.8)
                     + .060*filteredBand(bands*31.3+1.2,fwidth(bands)*31.3);
    vec3 russet = vec3(.40,.246,.178), ivory = vec3(.83,.675,.52);
    vec3 clouds = mix(russet,ivory,smoothstep(.16,.85,belt));
    float poles = smoothstep(.75,.995,abs(latitude));
    return mix(clouds,vec3(.43,.46,.56),poles*.67);
  }

  vec3 ringPlanet(vec3 sky, vec2 ndc, vec3 lightDir, vec3 blueDir) {
    vec2 slope = (ndc-planetCentre)*planetSlopeScale;
    float distance = length(slope);
    float limbPixel = max(.0003,fwidth(distance)*.55);
    if (distance > .38) return sky;
    vec3 ray = normalize(planetDir+slope.x*planetRight+slope.y*planetUp);
    float along = dot(ray,planetDir);
    float tBody = along-sqrt(max(0.,radius*radius-1.+along*along));
    float coverage = 1.-smoothstep(limb-limbPixel,limb+limbPixel,distance);

    float planeCos = dot(ray,ringNormal);
    float tRing = dot(planetDir,ringNormal)/max(.0001,planeCos);
    vec3 ringPoint = ray*tRing-planetDir;
    float r = min(length(ringPoint)/radius,4.);
    float density = ringDensity(r,fwidth(r))*step(.0001,planeCos);
    float radial = .48+.19*cos(r*18.)+.075*filteredBand(r*68.,fwidth(r)*68.);
    vec3 ice = mix(vec3(.42,.30,.23),vec3(.92,.80,.64),radial);
    float sunward = dot(ringPoint,lightDir);
    float umbra = (1.-smoothstep(radius*.85,radius*1.12,length(ringPoint-sunward*lightDir))) *
                  (1.-smoothstep(-.062,-.004,sunward));
    float scattering = pow(max(0.,dot(ray,lightDir)),6.);
    vec3 ringColour = ice*(1.+.28*scattering)*(1.-.68*umbra)+vec3(.075,.093,.14)*umbra;
    ringColour = mix(ringColour,vec3(.51,.57,.68),.09*(1.-dusk));
    float ringAlpha = density*mix(.83,.96,dusk);
    vec3 background = mix(sky,ringColour,ringAlpha);
    if (coverage <= 0.) return background;

    vec3 normal = normalize(ray*tBody-planetDir);
    float solarAngle = dot(normal,lightDir);
    float sunlight = smoothstep(-.052,.16,solarAngle)*(.32+.78*max(0.,solarAngle));
    float ringCross = -dot(normal,ringNormal)/max(.04,dot(lightDir,ringNormal));
    if (ringCross > 0.) {
      float shadeRadius = length(normal+ringCross*lightDir);
      float softShade = smoothstep(1.22,1.46,shadeRadius)*(1.-smoothstep(2.01,2.25,shadeRadius));
      sunlight *= 1.-.26*softShade;
    }
    float companion = max(0.,dot(normal,blueDir))*.24;
    float atmosphere = pow(clamp(1.+dot(normal,ray),0.,1.),4.7);
    vec3 body = gasBands(normal)*(vec3(.111,.130,.172) + sunlight*vec3(1.09,.88,.68) +
      companion*vec3(.44,.70,1.));
    body += atmosphere*vec3(.17,.32,.49)*(.25+.65*smoothstep(-.35,.35,solarAngle));
    body += vec3(.021,.032,.052)*(1.-dusk);

    // Foreground rings scatter over the face. The far arc is covered by the opaque disc.
    if (planeCos > .0001 && tRing < tBody)
      return mix(mix(sky,body,coverage),ringColour,ringAlpha);
    return mix(background,body,coverage);
  }
`;
