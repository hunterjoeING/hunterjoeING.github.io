import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from './model-fixture.mjs';
import { computeTurbineTelemetry } from '../wt-data.js?v=0.3.0';
import { createYawController, DEG, orientWind } from '../wt-yaw.js?v=0.3.0';
import { createTipWake, vortexCount, wakeTurbulence } from '../wt-wake.js?v=0.3.0';
import { createFrameMeter, weakHardware, grassEnabled } from '../wt-quality.js?v=0.3.0';
import { ROTOR, RADIUS } from '../wt-rotor.js?v=0.3.0';
const { LIFT_STOP } = await import('../wt-service.js?v=0.3.0');
import { terrainHeight, beachFraction, SEA_Y } from '../wt-terrain.js?v=0.3.0';
const T = await import('three');
const { createLandscape } = await import('../wt-landscape.js?v=0.3.0');
const { grassSite } = await import('../wt-meadow.js?v=0.3.0');
const near=(a,b,eps=1e-7)=>assert.ok(Math.abs(a-b)<eps,`${a} / ${b}`);

test('Giersteuerung wartet über der Schwelle, folgt in beide Richtungen und erreicht den Sollwert',()=>{
  const c=createYawController(), y=c.state;
  c.set(8); c.advance(12); near(y.heading,0);
  c.set(45); c.advance(1.9); near(y.heading,0); c.set(0); c.advance(.2);
  c.set(-40); c.advance(2); near(y.heading,0); assert.ok(y.active);
  c.advance(1); near(y.heading,-7*DEG);
  for(let i=0;i<80;i++) c.advance(.1);
  near(y.heading,-40*DEG); assert.ok(!y.active);
  c.tour(true); near(y.wind,0); c.advance(3); near(y.heading,-33*DEG);
  c.tour(false); near(y.wind,-40*DEG);
  c.set(157.5); near(y.wind,157.5*DEG);
  for(let i=0;i<320;i++) c.advance(.1);
  near(y.heading,157.5*DEG); assert.ok(!y.active);
  c.set(-175.3); near(y.wind,-175.3*DEG);
  for(let i=0;i<550;i++) c.advance(.1);
  near(y.heading,-175.3*DEG); assert.ok(!y.active);
  c.reset(); near(y.wind,0); near(y.heading,0);
});

test('Schräganströmung verändert Leistung, richtet Windrahmen und Fahne am bewegten Rotor aus',()=>{
  const m=build(), wind=.92, heading=.27, t=computeTurbineTelemetry(12,wind,heading);
  const aligned=computeTurbineTelemetry(12), o=n=>m.root.getObjectByName(n);
  near(t.powerMW,aligned.powerMW*Math.cos(wind-heading)**3);
  near(t.cp,aligned.cp*t.yawFactor);
  const ring=o('Azimutkranz'), pin=o('Azimutritzel'), phase=pin.rotation.z;
  const fixed=ring.getWorldQuaternion(new T.Quaternion());
  t.yawActive=true; const pose=m.update(0,t);
  near(ring.getWorldQuaternion(new T.Quaternion()).angleTo(fixed),0);
  near(pin.rotation.z-phase,heading*56/12);
  near(o('Windfahne').rotation.y,wind-heading); near(pose.skew,wind-heading);
  assert.ok(o('Azimutbremse').position.y>.14);
  const flow=new T.Group(); orientWind(flow,wind,heading,ROTOR.z);
  const hub=flow.localToWorld(new T.Vector3(0,ROTOR.y,ROTOR.z));
  near(hub.x,ROTOR.z*Math.sin(heading)); near(hub.z,ROTOR.z*Math.cos(heading));
  const before=pin.matrixWorld.clone(); m.root.updateMatrixWorld(true); before.copy(pin.matrixWorld);
  m.accident.start(t.rotorRpm); for(let i=0;i<100;i++) m.update(.04,t);
  m.accident.repair(); assert.deepEqual(pin.matrixWorld.elements,before.elements);
});

test('Drei Spitzen folgen dem Rotor, konvektieren frühere Blattphasen und verlieren sich stromab',()=>{
  const wake=createTipWake(), p={}, pose={angle:0,pitch:0,skew:0};
  const rpm=12,u=3,omega=-rpm*2*Math.PI/60,dt=1/60;
  for(let i=0;i<1500;i++) {pose.angle+=dt*omega;wake.advance(dt,pose,u,true);}
  const step=u*60/(rpm*3); near(step,5);
  for(let arm=0;arm<3;arm++){
    assert.ok(wake.sample(p,arm,0,0,1/3));
    near(p.x,-RADIUS*Math.sin(pose.angle+arm*2*Math.PI/3));
    near(p.y-ROTOR.y,RADIUS*Math.cos(pose.angle+arm*2*Math.PI/3)); near(p.z,ROTOR.z+.22);
    for(const d of [step,3*step]){
      assert.ok(wake.sample(p,arm,d,0,1/3));
      const a=pose.angle+arm*2*Math.PI/3-omega*d/u;
      near(Math.atan2(-p.x,p.y-ROTOR.y)-Math.atan2(Math.sin(a),Math.cos(a)),0,1e-5);
      assert.ok(Math.hypot(p.x,p.y-ROTOR.y)>RADIUS);
    }
  }
  for(const speed of [0,2,3,26]) assert.equal(vortexCount(26000,computeTurbineTelemetry(speed)),0);
  for(const n of [8000,26000]) assert.ok(vortexCount(n,computeTurbineTelemetry(12))<=n*.105);
  wake.advance(dt,pose,0,false); assert.ok(!wake.sample(p,0,1,0,0));
});

test('Zeitabhängige Turbulenz bleibt auf den belasteten Nachlauf beschränkt',()=>{
  const op={a:1/3,u:5}, v={x:0,y:0};
  for(const d of [-15,0,.5]) wakeTurbulence(v,1,2,d,1,op,10);
  wakeTurbulence(v,15,10,12,1,op,10);
  assert.deepEqual(v,{x:0,y:0});
  wakeTurbulence(v,1,2,12,1,op,10); const later={x:0,y:0};
  wakeTurbulence(later,1,2,12,1.5,op,10);
  assert.notDeepEqual(v,later); assert.ok(Math.hypot(v.x,v.y)<.6);
});

test('Liftboden hält am Ausstieg, oberer Leiterschacht und Luke bleiben im freien Azimutdurchstieg',()=>{
  const m=build(), root=m.root, lift=root.getObjectByName('Service-Lift');
  m.setAccessTour(true); m.update(0,computeTurbineTelemetry(9));
  near(lift.position.y+.085,LIFT_STOP);
  const anchor=root.getObjectByName('Seilaufhängung');
  assert.ok(lift.position.y+.865 < anchor.position.y-.027);
  const top=root.getObjectByName('Ausstiegspodest'); near(top.position.y+.045,LIFT_STOP);
  root.updateMatrixWorld(true);
  const hatch=root.getObjectByName('Lukenboden'), point=new T.Vector3();
  root.getObjectByName('Ausstiegsleiter').getWorldPosition(point);
  const ray=new T.Raycaster(new T.Vector3(point.x,0,point.z),new T.Vector3(0,-1,0));
  assert.equal(ray.intersectObject(hatch,false).length,0);
  ray.ray.origin.x=0; assert.ok(ray.intersectObject(hatch,false).length>0);
  for(const name of ['Lukenrahmen','Geöffnete Bodenluke','Ausstiegsleiter']){
    for(const mesh of root.getObjectsByProperty('name',name)){
      const box=new T.Box3().setFromObject(mesh,true);
      for(const x of [box.min.x,box.max.x]) for(const z of [box.min.z,box.max.z])
        assert.ok(Math.hypot(x,z)<.68,'freier Durchstieg: '+name);
      assert.ok(box.min.z>.22+.055,'Kabelabstand: '+name);
    }
  }
});

test('Windwiese, Ufermaterial und Wellenrichtung teilen ihre Geometrie mit dem Gelände',()=>{
  const c=createLandscape(new T.Scene(),{key:new T.DirectionalLight(),fill:new T.HemisphereLight()},false);
  const grass=c.group.getObjectByName('Strandwiese'), rocks=c.group.getObjectByName('Felsufer'), sea=c.group.children[1];
  assert.ok(grass.isInstancedMesh && !Array.isArray(grass.material));
  const mat=new T.Matrix4(); c.update(1/60,12,false,Math.PI/2); near(sea.material.uniforms.uDirection.value.x,-1);
  assert.equal(grass.count,10000);
  for(let i=0;i<grass.count;i+=3){ grass.getMatrixAt(i,mat); const [x,y,z]=mat.elements.slice(12);
    assert.ok(grassSite(x,z)); near(y,terrainHeight(x,z)-.025,.00002);
  }
  for(let i=0;i<rocks.count;i++){ rocks.getMatrixAt(i,mat); const [x,y,z]=mat.elements.slice(12);
    assert.ok(beachFraction(x,z)<.201); assert.ok(Math.abs(terrainHeight(x,z)-SEA_Y)<2.2); near(y,terrainHeight(x,z)-.15,.00002);
  }
  c.setReduced(false,true); c.update(.02,10,false); assert.equal(grass.count,8800);
  c.setReduced(true); c.update(.02,10,false); assert.equal(grass.count,2400);
  c.setGrass(false); assert.equal(grass.visible,false);
  c.setGrass(true); c.update(.02,20,true); assert.ok(grass.visible && grass.count===1320);
});

test('Qualitätsautomatik verwendet bekannte Hardware und zwei langsame FPS-Fenster',()=>{
  assert.equal(weakHardware({}),false); assert.equal(weakHardware({deviceMemory:null,hardwareConcurrency:8}),false);
  assert.ok(weakHardware({deviceMemory:4})); assert.ok(weakHardware({hardwareConcurrency:4}));
  for(const low of [true,false]) {
    assert.equal(grassEnabled(null,low),!low);
    assert.equal(grassEnabled(true,low),true); assert.equal(grassEnabled(false,low),false);
  }
  const q=createFrameMeter();
  for(let i=0;i<30;i++) assert.ok(!q.sample(.04));
  q.reset(); assert.ok(!q.sample(22));
  for(let i=0;i<49;i++) assert.ok(!q.sample(.04));
  assert.ok(q.sample(.04));
});
