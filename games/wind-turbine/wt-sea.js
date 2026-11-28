// The near mesh and the sky's horizon extension sample the same wave field.
// Return the value and analytical derivatives of continuous 2D value noise.
export const waveFns = `
  float oceanHash(vec2 p) {
    vec3 h=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  vec3 noiseGradient(vec2 p) {
    vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f), du=6.*f*(1.-f);
    float a=oceanHash(i), b=oceanHash(i+vec2(1,0))-a, c=oceanHash(i+vec2(0,1))-a;
    float d=oceanHash(i+vec2(1))-a-b-c;
    return vec3(a+b*u.x+c*u.y+d*u.x*u.y-.5,du*(vec2(b,c)+d*u.yx));
  }
  vec2 seaAxes(vec2 world) {
    return vec2(dot(world,vec2(uDirection.y,-uDirection.x)),dot(world,uDirection));
  }
  vec4 waves(vec2 world,float t,float footprint) {
    float frequency=mix(1.45,.72,clamp(uSpeed/26.,0.,1.));
    vec2 p=seaAxes(world)*frequency;
    // Two different packet lengths and bearings bend and split individual fronts.
    const mat2 turn=mat2(.816,-.578,.578,.816);
    vec3 swell=noiseGradient(.046*p+vec2(-.013,.019)*t);
    vec3 crossSea=noiseGradient(.107*turn*p+vec2(17.63,-9.48-.028*t));
    vec3 bend=vec3(dot(p,vec2(.047,-.034)),dot(p,vec2(.083,.061)),dot(p,vec2(-.067,.071)));
    vec3 phase=vec3(dot(p,vec2(.15,.34)),dot(p,vec2(-.51,.42)),dot(p,vec2(.90,.37)))
              -t*vec3(.37,.66,.97)+.82*sin(bend);
    vec3 sx=uCloud*vec3(5.7,-3.8,6.1), sy=uCloud*vec3(2.8,4.1,-3.3);
    phase+=sx*swell.x+sy*crossSea.x;
    vec2 gn=.046*swell.yz, gm=.107*(crossSea.yz*turn);
    vec3 kx=vec3(.15,-.51,.90)+.82*cos(bend)*vec3(.047,.083,-.067)+sx*gn.x+sy*gm.x;
    vec3 ky=vec3(.34,.42,.37)+.82*cos(bend)*vec3(-.034,.061,.071)+sx*gn.y+sy*gm.y;
    vec3 resolved=1.-smoothstep(vec3(.35),vec3(2.25),footprint*frequency*vec3(.37,.66,.97));
    vec3 amp=mix(vec3(.62,.28,.10),vec3(.74,.19,.07),uCloud)*resolved;
    vec3 h=amp*sin(phase), slope=amp*cos(phase);
    vec2 grad=frequency*vec2(dot(slope,kx),dot(slope,ky));
    // Compression determines which packets break. Locate the overturning lip
    // on the steepening side of the dominant crest rather than filling its peak.
    float compression=dot(h,vec3(.72,.94,1.17))+.38*swell.x+.19*crossSea.x;
    float phaseLip=phase.x+.22*sin(phase.y)+.12*sin(phase.z);
    float shoulder=cos(phaseLip)-.24;
    float width=.15+.16*(crossSea.x+.5);
    float coverage=1.-smoothstep(.025,width+min(.30,footprint*.10),abs(shoulder));
    float packet=smoothstep(-.26,.19,crossSea.x+.48*swell.x);
    float breaking=packet*coverage*smoothstep(.27,.69,compression)*smoothstep(.60,.90,sin(phaseLip));
    return vec4(h.x+h.y+h.z,grad.x*vec2(uDirection.y,-uDirection.x)+grad.y*uDirection,breaking);
  }`;
