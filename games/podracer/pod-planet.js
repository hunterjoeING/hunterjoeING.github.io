const RAD = Math.PI / 180;
export const CELESTIAL = {
  primary: { azimuth: 133, day: 20, dusk: 13, radius: 2.4 },
  secondary: { azimuth: 96, day: 17, dusk: 10, radius: 1.3 },
  planet: { azimuth: 78, day: 19, dusk: 17, radius: 8.4 }
};

export function direction(out, body, day) {
  const az = body.azimuth * RAD, alt = (day ? body.day : body.dusk) * RAD;
  return out.set(Math.cos(az) * Math.cos(alt), Math.sin(alt), Math.sin(az) * Math.cos(alt));
}

export const planetShader = `
  uniform vec3 planetDir, ringNormal;
  uniform float dusk;

  float ringBands(float radius) {
    float edge = smoothstep(1.28,1.34,radius) * (1.-smoothstep(2.05,2.18,radius));
    float division = smoothstep(.021,.039,abs(radius-1.77));
    float pixels = fwidth(radius);
    float fine = 1.-smoothstep(.008,.034,pixels);
    float bands = .65 + .16*cos(34.*radius) + fine*(.10*cos(119.*radius)+.055*cos(269.*radius));
    return edge * mix(.032,1.,division) * bands;
  }

  vec3 ringPlanet(vec3 sky, vec3 ray, vec3 lightDir, vec3 blueDir) {
    float centred = dot(ray,planetDir);
    if (centred < .933) return sky;
    const float radius = ${Math.sin(CELESTIAL.planet.radius * RAD).toFixed(7)};
    float disc = radius*radius - 1. + centred*centred;
    float tBody = centred - sqrt(max(0.,disc));
    float denominator = dot(ray,ringNormal);
    float tRing = denominator > .0001 ? dot(planetDir,ringNormal) / denominator : -1.;
    vec3 ringPoint = ray*tRing - planetDir;
    float radial = length(ringPoint) / radius;
    float ringOpacity = tRing > 0. ? ringBands(radial) : 0.;
    float alongSun = dot(ringPoint,lightDir);
    float shadow = (1.-smoothstep(radius*.90,radius*1.08,length(ringPoint-alongSun*lightDir))) *
                   (1.-smoothstep(-.045,-.008,alongSun));
    float scatter = pow(max(0.,dot(ray,lightDir)),6.);
    vec3 ice = mix(vec3(.33,.27,.23),vec3(.80,.65,.49),.5+.29*cos(radial*14.)+.12*cos(radial*65.));
    vec3 ringColor = ice*(.89+.5*scatter)*(1.-.89*shadow) + vec3(.03,.05,.08)*shadow;
    float ringAlpha = ringOpacity * mix(.79,.96,dusk);
    ringColor = mix(ringColor,vec3(.48,.52,.62),.19*(1.-dusk));
    if (tRing > tBody) sky = mix(sky,ringColor,ringAlpha);

    float edge = clamp(.75*fwidth(disc),.000045,.0015);
    if (disc > -edge) {
      vec3 normal = normalize(ray*tBody - planetDir);
      float elevation = dot(normal,ringNormal);
      float latitude = elevation + .010*sin(dot(normal,vec3(27.,8.,13.))) +
                                   .004*sin(dot(normal,vec3(74.,18.,46.)));
      float belt = .5 + .23*sin(19.*latitude+.7) + .12*sin(35.*latitude-1.1) + .07*sin(81.*latitude);
      float jets = .5+.5*sin(148.*latitude + .35*sin(dot(normal,vec3(22.,-5.,34.))));
      vec3 clouds = mix(vec3(.30,.235,.27),vec3(.84,.64,.49),smoothstep(.23,.82,belt));
      clouds += vec3(.12,.11,.095) * jets * (1.-smoothstep(.011,.034,fwidth(elevation)));
      float sun = dot(normal,lightDir);
      float reflected = .042 + .052*(1.-abs(elevation)) + .090*max(0.,dot(normal,blueDir));
      float sunlight = smoothstep(-.034,.075,sun) * (.32+.68*max(0.,sun));
      float grazing = dot(lightDir,ringNormal);
      float ringCross = -elevation / max(.05,grazing);
      if (ringCross > 0.) {
        float ringShadow = ringBands(length(normal + ringCross*lightDir));
        sunlight *= 1.-.85*ringShadow;
      }
      vec3 body = clouds*(sunlight*1.17+reflected) + vec3(.018,.025,.047)*(1.-sunlight);
      float limb = pow(clamp(1.+dot(normal,ray),0.,1.),5.);
      body += vec3(.14,.32,.58)*limb*(.12+.72*smoothstep(-.45,.55,sun));
      // Daylight adds a thin blue tint to the planet without exposing the background.
      body += vec3(.032,.046,.065)*(1.-dusk);
      sky = mix(sky,body,smoothstep(-edge,edge,disc));
    }
    if (tRing <= tBody) sky = mix(sky,ringColor,ringAlpha);
    return sky;
  }
`;
