import assert from 'node:assert/strict';
import { DomStub } from './dom-stub.mjs';
import { createFixtures } from './fixtures.mjs';

export default function register(test, game) {
  const { near, route1, mkRun, mkScene, npc, carImage } = createFixtures(game);
  const edge = game.getEdgeById('edge_aachen_koeln');
  const preview = game.workZoneFor(edge.id, edge.distanceKm, true);

  test('One hash bucket in five staffs eligible work zones, deterministically, with both machines', () => {
    let zones = 0;
    let staffed = 0;
    const machines = new Set();
    for (let i = 0; i < 20000; i++) {
      const id = 'edge-work-' + i;
      const zone = game.workZoneFor(id, 100, false);
      if (!zone) continue;
      zones++;
      assert.deepEqual(zone, game.workZoneFor(id, 100, false, true), 'preview flag cannot change a live zone');
      assert.equal(!!zone.machine, game.hashString(id) % 5 === 0);
      if (zone.machine) {
        staffed++;
        machines.add(zone.machine);
      }
    }
    assert.ok(Math.abs(staffed / zones - 0.2) < 0.01, staffed + '/' + zones);
    assert.deepEqual(machines, new Set(['work_tipper', 'work_excavator']));
  });

  test('Work warning starts the player and NPC merge before the limit, even at 15×', () => {
    const run = mkRun();
    const { scene } = mkScene(route1, run);
    scene.forceWorkZone = true;
    scene.playerLane = scene.playerLanePos = 2;
    scene.npcs = [npc(2, 90, 280)];
    scene.eventCooldownSec = 100;
    run.legProgressKm = preview.startKm - game.WORK_APPROACH_KM - 0.01;
    scene.update(0, 50);
    near(run.legProgressKm, preview.startKm - game.WORK_APPROACH_KM);
    scene.update(50, 16);
    assert.equal(scene.playerLane, 1);
    assert.equal(scene.npcs[0].pendingLane, 1);
    assert.equal(run.speedCapKmh, undefined);

    // Both vehicles were heading right as the warning appeared.
    scene.playerLane = scene.npcs[0].targetLane = 2;
    scene.playerLanePos = scene.npcs[0].lanePos = 1.6;
    scene.npcs[0].pendingLane = null;
    const indicating = npc(1, 80, -200);
    indicating.pendingLane = 2;
    indicating.blinkHold = 0.6;
    scene.npcs.push(indicating);
    scene.update(66, 16);
    assert.equal(scene.playerLane, 1);
    assert.equal(scene.npcs[0].targetLane, 1);
    assert.ok(scene.playerLanePos < 1.6 && scene.npcs[0].lanePos < 1.6);
    assert.equal(indicating.pendingLane, null);
  });

  test('A full middle lane opens a real gap for a side-by-side merger without recycling it', () => {
    for (const playerLane of [1, 2]) {
      const cars = [npc(3 - playerLane, 80, 0), npc(1, 80, 220), npc(1, 80, -220)];
      const merger = cars[0];
      let previous = merger.distanceKm;
      let speed = 80;
      let target = playerLane;
      for (let frame = 0; frame < 330; frame++) {
        if (target === 2 && game.laneIsClear(cars, 1, 0, speed, 120)) target = 1;
        speed = game.stepHighwayTraffic(cars, 1 / 60, Math.min(80, speed + 1), [target],
          650, 1800, 0.2, false, 80);
        assert.ok(Math.abs(merger.distanceKm - previous) * game.HIGHWAY_PX_PER_KM < 5);
        previous = merger.distanceKm;
      }
      assert.equal(target, 1);
      assert.equal(merger.lanePos, 1);
      assert.equal(game.countSpriteOverlaps(cars, [target]), 0);
    }
  });

  test('Drawn vehicles clear the asphalt edge and beacons at every residual lane position; crew stays outside', () => {
    for (const width of [320, 390, 1280]) {
      const run = mkRun();
      const { scene } = mkScene(route1, run);
      scene.scale.width = width;
      scene.layout(width);
      scene.forceWorkZone = true;
      scene.eventCooldownSec = 100;
      const prop = key => Object.assign(carImage(), {
        texture: { key }, setTexture(key) { this.texture.key = key; },
        setVisible(value) { this.visible = value; return this; }
      });
      scene.workCrew = ['work_excavator', 'work_worker', 'work_worker'].map(prop);
      scene.beacons = [prop('beacon_lamp')];
      scene.baken = [prop('baustelle_bake')];
      // Record the real asphalt polygon, including its curve normals.
      delete scene.drawRoad;
      let asphalt;
      let color;
      scene.roadGfx = new Proxy({
        fillStyle(value) { color = value; },
        fillPoints(points) { if (color === 0x0b1220) asphalt = points; }
      }, { get: (obj, key) => obj[key] ?? (() => {}) });
      const edgeAt = y => {
        const right = asphalt.slice(asphalt.length / 2).reverse();
        const i = right.findIndex(point => point.y >= y);
        const [a, b] = right.slice(i - 1, i + 1);
        return a.x + (b.x - a.x) * (y - a.y) / (b.y - a.y);
      };
      for (const pos of [2, 1.9, 1.5, 1.1, 1, 0]) {
        scene.previewCrew = true;
        scene.playerLanePos = pos;
        scene.playerLane = Math.ceil(pos);
        scene.npcs = [npc(Math.ceil(pos), 80, 135), npc(1, 80, 0)];
        scene.npcs[0].lanePos = pos;
        scene.roadPhase = 270;
        run.legProgressKm = preview.startKm + 0.1;
        scene.update(0, 16);
        for (const sprite of [scene.playerCar, ...scene.npcs.map(car => car.sprite)]) {
          assert.ok(sprite.x + 16 < edgeAt(sprite.y));
          assert.ok(sprite.x + 16 < scene.barrierX(sprite.y) - 6);
        }
        const [barrier] = scene.baken;
        assert.ok(barrier.visible);
        near(barrier.x, scene.barrierX(barrier.y));
        for (const sprite of scene.workCrew) {
          const left = sprite.x - game.WORK_CREW_ART[sprite.texture.key][0].length;
          assert.ok(sprite.visible && left > edgeAt(sprite.y) && left > scene.barrierX(sprite.y) + 6);
        }
      }
      scene.previewCrew = false;
      scene.update(0, 16);
      assert.ok(scene.workCrew.every(sprite => !sprite.visible));
      run.legProgressKm = preview.endKm + 1;
      scene.update(0, 16);
      near(scene.laneCenter(2, 200) - scene.laneCenter(1, 200), scene.laneSpacing);
    }
  });

  test('City HUD maps both captured pointers independently, releases on cancellation, and keeps a separate horn', t => {
    const root = new DomStub();
    const globalListeners = new DomStub();
    t.mock.method(window, 'addEventListener', (...args) => globalListeners.addEventListener(...args));
    t.after(game.resetTouchInput);
    let hidden;
    root.classList.toggle = (name, value) => { if (name === 'hidden') hidden = value; };
    const hud = new game.DrivingHUD(new DomStub(), root, {});
    assert.doesNotMatch(root.innerHTML, /data-t="brake"|Handbremse/);
    assert.equal('brake' in game.TouchInput, false);
    assert.match(root.innerHTML, /<button[^>]+data-t="horn"/);
    hud.setMode('city');
    assert.equal(hidden, true);
    hud.toggleTouchOverlay();
    assert.equal(hidden, false);
    const controls = ['steering', 'pedal', 'horn'].map(key => {
      const node = root.querySelector(`[data-t="${key}"]`);
      node.dataset.t = key;
      node.closest = () => node;
      node.style = { setProperty() {}, removeProperty() {} };
      node.firstElementChild = { offsetWidth: 30 };
      node.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 });
      node.setPointerCapture = id => { node.captured = id; };
      return node;
    });
    root.contains = node => controls.includes(node);
    const ev = (pointerId, target, clientX, clientY) => ({
      pointerId, target, clientX, clientY, button: 0, preventDefault() {}, stopPropagation() {}
    });
    const [steer, pedal, horn] = controls;
    root.dispatch('pointerdown', ev(21, steer, 69, 900));
    root.dispatch('pointerdown', ev(37, pedal, -50, 31));
    near(game.TouchInput.steering, 0.5);
    near(game.TouchInput.pedal, 0.5);
    assert.deepEqual([steer.captured, pedal.captured], [21, 37]);
    root.dispatch('pointerdown', ev(50, steer, 0, 0));
    globalListeners.dispatch('pointerup', ev(50, steer, 0, 0));
    near(game.TouchInput.steering, 0.5);
    globalListeners.dispatch('pointermove', ev(37, root, 400, 800));
    near(game.TouchInput.pedal, -1);
    globalListeners.dispatch('pointercancel', ev(21, root, 0, 0));
    near(game.TouchInput.steering, 0);
    near(game.TouchInput.pedal, -1);
    root.dispatch('lostpointercapture', ev(37, pedal, 0, 0));
    near(game.TouchInput.pedal, 0);
    root.dispatch('pointerdown', ev(5, horn, 0, 0));
    globalListeners.dispatch('pointerup', ev(5, root, 0, 0));
    assert.equal(game.TouchInput.hornPressed, true);
    hud.setMode('autobahn');
    assert.equal(hidden, true);
    root.dispatch('pointerdown', ev(8, pedal, 50, 0));
    assert.equal(game.touchPointerCount(), 0);
  });

  test('City motion scales steering and power, coasts on release and brakes to rest before reversing', () => {
    const city = new game.CityDriveScene();
    city.player = carImage();
    city.place = {};
    city.bridge = { level: route1, touch: { steering: 0.5, pedal: 0.25 } };
    const idle = { isDown: false };
    city.wasd = { W: idle, A: idle, S: idle, D: idle, SPACE: idle, H: idle };
    city.cursors = { up: idle, down: idle, left: idle, right: idle };
    city.updateLightingVisuals = () => {};
    let turn;
    city.movePlayer = (_step, angle) => { turn = angle; city.bridge.paused = true; return true; };
    const tick = () => { city.bridge.paused = false; city.update(0, 50); };
    city.carSpeed = 100;
    tick();
    near(city.carSpeed, 104);
    near(turn, 2.75 / 2);
    city.bridge.touch.pedal = 0;
    tick();
    near(city.carSpeed, 72);
    city.bridge.touch.pedal = -1;
    tick();
    near(city.carSpeed, 19.5);
    tick();
    near(city.carSpeed, 0);
    tick();
    near(city.carSpeed, -14);
  });
}
