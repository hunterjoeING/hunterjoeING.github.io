import './importmap.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { materials } from './model-fixture.mjs';

const T = await import('three');
const { buildBigBoy } = await import('../bb-model.js');
const { createJourney, TOWN } = await import('../bb-route.js');
const { blastClockAt, duration } = await import('../bb-explosion-data.js');
const { BigBoyPhysics } = await import('../bb-physics.js');
const { createWreck } = await import('../bb-wreck.js');
const { wreckSite } = await import('../bb-wreck-site.js');
const { buildTerrain } = await import('../bb-terrain.js');
const { createBlastEffects } = await import('../bb-blast-effects.js');

for (const low of [true, false])
  test(
    'Inferno rests on the pictured track and dunes, including flues, plates and wheel (' +
      (low ? 'low' : 'full') +
      ')',
    () => {
      const m = materials(),
        scene = new T.Scene(),
        train = buildBigBoy(scene, m),
        journey = createJourney();
      journey.setStation(TOWN);
      const pose = journey.advance(0, 0, true),
        ground = buildTerrain(low);
      train.applyModes({});
      train.update(0, 0, new BigBoyPhysics().step(0), pose, {});
      ground.update(pose);
      const site = wreckSite(train.wreckSite, ground.ground);
      const fx = createBlastEffects(
        scene,
        { wheel: m, spark: m.sparkSpriteTex, metal: m.smokeboxGraphite, steel: m.castSteel, brass: m.brass },
        low,
        site.height
      );
      const wreck = createWreck(train, site.height);
      const sets = wreck.prepare(fx.root);
      const shellEnd = fx.root.getObjectByName('ruptured-shell-end');
      const vessel = train.wreckage.vessel[0];
      const flangeSeat = vessel.worldToLocal(shellEnd.getWorldPosition(new T.Vector3()));
      site.apply();
      fx.ignite(TOWN);
      const finale = blastClockAt(duration);
      while (finale - fx.clock > 1e-8) fx.advance(Math.min(0.1, finale - fx.clock));
      wreck.damage(fx.clock, TOWN);
      fx.alignRim(wreck.vesselCorrection);
      scene.updateMatrixWorld(true);
      assert.ok(vessel.localToWorld(flangeSeat).distanceTo(shellEnd.getWorldPosition(new T.Vector3())) < 0.001);
      const q = new T.Quaternion(),
        spin = new T.Euler(),
        p = new T.Vector3(),
        xform = new T.Matrix4();
      const gap = (v) => v.y - site.height(TOWN, v.x, v.z);
      function seated(minimum, label) {
        assert.ok(Math.abs(minimum) < 0.05, `${label}: clearance ${minimum.toFixed(5)} m`);
      }
      function contact(objects, label) {
        let bottom = Infinity;
        for (const object of objects)
          object.traverseVisible((o) => {
            if (!o.isMesh) return;
            const pos = o.geometry.attributes.position;
            for (let j = 0; j < (o.isInstancedMesh ? o.count : 1); j++) {
              if (o.isInstancedMesh) o.getMatrixAt(j, xform);
              for (let i = 0; i < pos.count; i++) {
                p.fromBufferAttribute(pos, i);
                if (o.isInstancedMesh) p.applyMatrix4(xform);
                bottom = Math.min(bottom, gap(p.applyMatrix4(o.matrixWorld)));
              }
            }
          });
        seated(bottom, label);
      }
      for (const [id, pieces] of Object.entries({
        ...sets,
        bell: train.wreckage.bell,
        vessel: train.wreckage.vessel,
        tender: train.wreckage.tender
      })) {
        if (id === 'windows') pieces.forEach((p) => contact([p], id));
        else contact(pieces, id);
      }
      contact([fx.root.getObjectByName('loose-driver')], 'loose Boxpok wheel');
      for (const id of ['broken-coupling-rods', 'spilled-clinker']) {
        const o = fx.root.getObjectByName(id),
          a = o.geometry.attributes.position;
        for (let n = 0; n < o.count; n++) {
          o.getMatrixAt(n, xform);
          let bottom = Infinity;
          for (let i = 0; i < a.count; i++) {
            p.fromBufferAttribute(a, i).applyMatrix4(xform).applyMatrix4(o.matrixWorld);
            bottom = Math.min(bottom, gap(p));
          }
          seated(bottom, id + ' ' + n);
        }
      }
      for (const batch of [wreck.looseMetal, fx.plates])
        for (const part of batch.chunks) {
          let distance = Infinity;
          for (let i = part.first; i < part.first + part.count; i++)
            distance = Math.min(distance, gap(p.fromBufferAttribute(part.buffer.live, i)));
          seated(distance, 'individual metal island');
        }
      for (const b of fx.debris) {
        assert.ok(b.resting && b.velocity.length() < 0.001 && b.spin.length() < 0.001, b.kind);
        q.setFromEuler(spin.set(b.angles.x, b.angles.y, b.angles.z));
        let min = Infinity;
        for (let i = 0; i < b.vertices.count; i++) {
          p.fromBufferAttribute(b.vertices, i).multiplyScalar(b.size).applyQuaternion(q).add(b.position);
          min = Math.min(min, gap(p));
        }
        seated(min, b.kind);
      }
      // Independent ray measurement on the rendered surveyed surfaces, on both
      // banks and on the displaced polished head. Tests height lookup itself.
      const surfaces = [
        ...ground.ground.children,
        train.wreckSite.track.ballast,
        ...train.wreckSite.track.rails.map((r) => r.head.mesh)
      ];
      const ray = new T.Raycaster(new T.Vector3(), new T.Vector3(0, -1, 0));
      for (const [x, z] of [
        [20, -20],
        [10, 14],
        [18, 0.7175],
        [-3, 9],
        [26, 18]
      ]) {
        ray.ray.origin.set(x, 50, z);
        const top = ray.intersectObjects(surfaces, false)[0];
        assert.ok(top);
        assert.ok(Math.abs(top.point.y - site.height(TOWN, x, z)) < 0.003);
      }
      const rigid = [
        ...Object.values(sets).flat(),
        ...train.wreckage.bell,
        ...train.wreckage.vessel,
        ...train.wreckage.tender,
        fx.root.getObjectByName('loose-driver')
      ];
      const resting = rigid.map((o) => o.matrixWorld.clone());
      wreck.restore(false);
      for (let i = 0; i < 10; i++) fx.advance(0.1);
      wreck.damage(fx.clock, TOWN);
      scene.updateMatrixWorld(true);
      rigid.forEach((o, i) =>
        o.matrixWorld.elements.forEach((v, j) =>
          assert.ok(
            Math.abs(v - resting[i].elements[j]) < 1e-5,
            'detached body moves after the free orbit begins'
          )
        )
      );
      wreck.restore();
      site.reset();
    }
  );
