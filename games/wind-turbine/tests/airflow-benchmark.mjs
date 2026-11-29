// Run directly with Node. Measures warm CPU integration and filling instance buffers.
import './importmap.mjs';
import { computeTurbineTelemetry } from '../wt-data.js?v=0.2.0';
import { initialPose, particleCount, windBudget } from '../wt-airflow.js?v=0.2.0';
const { createWindParticles } = await import('../wt-wind-particles.js?v=0.2.0');
const { PerspectiveCamera } = await import('three');
const camera = new PerspectiveCamera();
camera.position.set(28, 7, 28);
for (const [width,speed,density,cores,skew] of [[1280,12,100,8,0], [1280,12,100,8,40], [1280,20,100,8,0],
  [390,12,100,8,0], [390,12,100,4,0], [1280,28,200,8,0]]) {
  const navigator = { hardwareConcurrency:cores };
  const view = createWindParticles({innerWidth:width,navigator});
  view.setDensity(density);
  const tel = computeTurbineTelemetry(speed,skew*Math.PI/180), pose = initialPose(), samples=[];
  pose.skew = tel.windAngle;
  const n = particleCount(speed,density,windBudget(navigator));
  for (let i = 0; i < 1680; i++) {
    pose.angle -= tel.rotorRpm * Math.PI / 1800;
    pose.pitch = tel.pitchDeg * Math.PI / 180;
    const start = performance.now();
    view.update(1/60,tel,pose,camera,true);
    if (i>=1320) samples.push(performance.now()-start);
  }
  samples.sort((a,b)=>a-b);
  console.log({width,speed,density,cores,skew,budget:n,drawn:view.mesh.count,median:samples[180].toFixed(2),p95:samples[342].toFixed(2)});
}

// Grass blade transforms are static. Measure the complete CPU-side landscape
// update (including water, lights and GPU uniforms) in batches above timer granularity.
const { createLandscape } = await import('../wt-landscape.js?v=0.2.0');
const { Scene, DirectionalLight, HemisphereLight } = await import('three');
const coast=createLandscape(new Scene(),{key:new DirectionalLight(),fill:new HemisphereLight()},false);
for (const [low,narrow] of [[false,false],[false,true],[true,true]]) {
  coast.setReduced(low,narrow); coast.setGrass(true);
  const times=[];
  for(let batch=0;batch<120;batch++) {
    const start=performance.now();
    for(let i=0;i<100;i++) coast.update(1/60,12,false,.6*Math.sin((batch*100+i)/600));
    if(batch>=20) times.push((performance.now()-start)/100);
  }
  times.sort((a,b)=>a-b);
  console.log('Küste, Grasbüschel',coast.group.getObjectByName('Strandwiese').count,
    'µs/Bild, Median', (times[50]*1000).toFixed(2),'P95',(times[95]*1000).toFixed(2));
}

// Include the world matrices and the shared cable skeleton that the renderer
// consumes. The alternating wind load exercises braking and release.
const {build} = await import('./model-fixture.mjs');
const model = build(), skeleton = model.root.getObjectByName('Phasenkabel').skeleton;
const producing = computeTurbineTelemetry(12), parking = computeTurbineTelemetry(27);
const batches = [];
for (let batch = 0; batch < 180; batch++) {
  const start = performance.now();
  for (let i = 0; i < 60; i++) {
    const frame = batch*60+i, tel = batch%16 < 8 ? producing : parking;
    tel.heading = .65*Math.sin(frame/600);
    model.update(1/60, tel);
    model.root.updateMatrixWorld(true);
    skeleton.update();
  }
  if (batch >= 30) batches.push((performance.now()-start)/60);
}
batches.sort((a,b)=>a-b);
console.log('Turbinenmodell mit Parkbremse und Kabeln, ms/Bild, Median', batches[75].toFixed(3),
  'P95', batches[142].toFixed(3));
