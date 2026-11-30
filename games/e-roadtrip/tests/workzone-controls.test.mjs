import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import TransformMatrix from 'phaser/src/gameobjects/components/TransformMatrix.js';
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

  test('City HUD restores five buttons with independent holds and a horn pulse', t => {
    const root = new DomStub();
    const globalListeners = new DomStub();
    t.mock.method(window, 'addEventListener', (...args) => globalListeners.addEventListener(...args));
    t.after(game.resetTouchInput);
    let hidden;
    root.classList.toggle = (name, value) => { if (name === 'hidden') hidden = value; };
    const hud = new game.DrivingHUD(new DomStub(), root, {});
    assert.doesNotMatch(root.innerHTML, /🛑|data-t="brake"|Handbremse|stick/);
    const keys = [...root.innerHTML.matchAll(/<button[^>]+data-t="(\w+)"[^>]*>(.*?)<\/button>/g)]
      .map(([, key, label]) => [key, label]);
    assert.deepEqual(keys, [['left', '◀'], ['right', '▶'], ['horn', '📯'], ['down', '▼'], ['up', '▲']]);
    hud.setMode('city');
    assert.equal(hidden, true);
    hud.toggleTouchOverlay();
    assert.equal(hidden, false);
    const controls = keys.map(([key]) => {
      const node = root.querySelector(`[data-t="${key}"]`);
      node.dataset.t = key;
      node.closest = () => node;
      node.setPointerCapture = id => { node.captured = id; };
      return node;
    });
    root.contains = node => controls.includes(node);
    const ev = (pointerId, target) => ({
      pointerId, target, button: 0, preventDefault() {}, stopPropagation() {}
    });
    const [left, right, horn, down, up] = controls;
    root.dispatch('pointerdown', ev(21, left));
    root.dispatch('pointerdown', ev(37, up));
    assert.deepEqual([left.captured, up.captured], [21, 37]);
    assert.deepEqual([game.TouchInput.left, game.TouchInput.up], [true, true]);
    root.dispatch('pointerdown', ev(50, left));
    globalListeners.dispatch('pointerup', ev(50, left));
    assert.equal(game.TouchInput.left, true);
    globalListeners.dispatch('pointercancel', ev(21, root));
    assert.deepEqual([game.TouchInput.left, game.TouchInput.up], [false, true]);
    root.dispatch('lostpointercapture', ev(37, up));
    assert.equal(game.TouchInput.up, false);
    root.dispatch('pointerdown', ev(5, horn));
    globalListeners.dispatch('pointerup', ev(5, root));
    assert.equal(game.TouchInput.hornPressed, true);
    root.dispatch('pointerdown', ev(6, down));
    root.dispatch('pointerdown', ev(7, right));
    assert.deepEqual([game.TouchInput.down, game.TouchInput.right], [true, true]);
    hud.setPaused(true);
    assert.deepEqual([game.TouchInput.down, game.TouchInput.right], [false, false]);
    hud.setMode('autobahn');
    assert.equal(hidden, true);
    root.dispatch('pointerdown', ev(8, up));
    assert.equal(game.touchPointerCount(), 0);
  });

  test('A held canvas swipe steers both ways and releases without capturing page gestures or buttons', t => {
    const root = new DomStub();
    const stage = new DomStub();
    const globalListeners = new DomStub();
    t.mock.method(window, 'addEventListener', (...args) => globalListeners.addEventListener(...args));
    document.getElementById = id => id === 'phaser-stage' ? stage : null;
    t.after(() => { delete document.getElementById; });
    t.after(game.resetTouchInput);
    const hud = new game.DrivingHUD(new DomStub(), root, {});
    hud.setMode('city');
    hud.toggleTouchOverlay();
    const canvas = { tagName: 'CANVAS', setPointerCapture(id) { this.captured = id; } };
    const event = (clientX, { target = canvas, pointerId = 9, pointerType = 'touch' } = {}) => ({
      clientX, target, pointerId, pointerType, preventDefault: assert.fail
    });
    for (const input of [event(180, { target: root }), event(180, { pointerType: 'mouse' })]) {
      stage.dispatch('pointerdown', input);
      assert.equal(game.touchPointerCount(), 0);
    }
    stage.dispatch('pointerdown', event(180));
    assert.equal(canvas.captured, 9);
    globalListeners.dispatch('pointermove', event(170));
    assert.equal(game.TouchInput.swipeSteering, 0);
    globalListeners.dispatch('pointermove', event(130));
    near(game.TouchInput.swipeSteering, -0.5);
    globalListeners.dispatch('pointermove', event(230));
    near(game.TouchInput.swipeSteering, 0.5);
    globalListeners.dispatch('pointermove', event(300, { pointerId: 2 }));
    near(game.TouchInput.swipeSteering, 0.5);
    globalListeners.dispatch('pointermove', event(300));
    assert.equal(game.TouchInput.swipeSteering, 1);
    globalListeners.dispatch('pointerup', event(300));
    assert.equal(game.TouchInput.swipeSteering, 0);

    stage.dispatch('pointerdown', event(180));
    globalListeners.dispatch('pointermove', event(60));
    assert.equal(game.TouchInput.swipeSteering, -1);
    stage.dispatch('lostpointercapture', event(60));
    assert.equal(game.TouchInput.swipeSteering, 0);
    stage.dispatch('pointerdown', event(180));
    globalListeners.dispatch('pointermove', event(60));
    hud.setMode('autobahn');
    stage.dispatch('pointerdown', event(180));
    globalListeners.dispatch('pointermove', event(60));
    assert.equal(game.TouchInput.swipeSteering, 0);
    assert.equal(game.touchPointerCount(), 0);
  });

  test('City motion uses digital pedals, coasts, reverses from rest and prioritizes digital steering', t => {
    const city = new game.CityDriveScene();
    city.player = carImage();
    city.place = {};
    city.bridge = { level: route1, touch: game.TouchInput };
    const idle = { isDown: false };
    city.wasd = { W: idle, A: idle, S: idle, D: idle, SPACE: idle, H: idle };
    city.cursors = { up: idle, down: idle, left: idle, right: idle };
    city.updateLightingVisuals = () => {};
    let turn;
    city.movePlayer = (_step, angle) => { turn = angle; city.bridge.paused = true; return true; };
    const tick = () => { city.bridge.paused = false; city.update(0, 50); };
    t.after(game.resetTouchInput);
    game.pressTouchPointer(1, 'up');
    game.pressTouchPointer(2, 'swipe');
    game.steerTouchSwipe(2, 0.5);
    city.carSpeed = 100;
    tick();
    near(city.carSpeed, 116);
    near(turn, 2.75 / 2);
    game.pressTouchPointer(3, 'left');
    tick();
    near(turn, -2.75);
    city.wasd.D = { isDown: true };
    tick();
    near(turn, 0);
    game.releaseTouchPointer(3);
    tick();
    near(turn, 2.75);
    city.wasd.D = idle;
    game.releaseTouchPointer(2);
    game.releaseTouchPointer(1);
    tick();
    near(turn, 0);
    near(city.carSpeed, 132);
    game.pressTouchPointer(5, 'down');
    tick();
    near(city.carSpeed, 118);
    city.carSpeed = 0;
    tick();
    near(city.carSpeed, -14);
    game.releaseTouchPointer(5);
    city.carSpeed = 0;
    city.wasd.S = { isDown: true };
    tick();
    near(city.carSpeed, -14);
    city.wasd.SPACE = { isDown: true };
    tick();
    near(city.carSpeed, 0);
    city.carSpeed = 100;
    city.police = { active: true };
    game.pressTouchPointer(2, 'swipe');
    game.steerTouchSwipe(2, 0.5);
    game.pressTouchPointer(3, 'left');
    tick();
    near(turn, 0);
  });

  test('City camera centres the car at the map edge and keeps its nose up in both gears', () => {
    const { city, camera, render, project } = cityCameraFixture();
    assert.equal(camera.boundsRemoved, true);
    assert.equal(camera.follow, city.player);
    for (const [rotation, speed] of [[-1.9, 120], [2.2, 80], [2.2, -75]]) {
      city.player.setPosition(11, 60).setRotation(rotation);
      city.carSpeed = speed;
      render();
      const centre = project(city.player.x, city.player.y);
      near(centre.x, camera.width / 2, 0.001);
      near(centre.y, camera.height / 2, 0.001);
      const nose = project(city.player.x + 10 * Math.sin(rotation), city.player.y - 10 * Math.cos(rotation));
      near(nose.x, centre.x, 0.001);
      near(nose.y, centre.y - 10 * camera.zoom, 0.001);
    }
  });

  test('City HUD stays fixed and the Navi arrow points along the projected target bearing', () => {
    const { city, camera, hud, render, project } = cityCameraFixture();
    city.preset = 'koeln_start';
    city.place = { cityMinimap: [] };
    city.bridge = {};
    city.scale = { width: camera.width };
    city.targetZone = { centerX: 224, centerY: 160 };
    city.reverseHintText = Object.assign(carImage(), {
      setWordWrapWidth() { return this; }, setVisible() { return this; }
    });
    for (const heading of [0.7, -1.8]) {
      city.player.rotation = heading;
      city.updateNavigationAndArrival(0, false);
      render();
      near(camera.rotation + hud.rotation + city.reverseHintText.rotation, 0);
      const hint = hud.matrix.transformPoint(city.reverseHintText.x, city.reverseHintText.y);
      const pin = camera.matrix.transformPoint(hint.x, hint.y);
      near(pin.x, camera.width / 2, 0.001);
      near(pin.y, 100, 0.001);
      const player = project(city.player.x, city.player.y);
      const aim = project(city.targetZone.centerX, city.targetZone.centerY);
      const bearing = Math.atan2(aim.y - player.y, aim.x - player.x);
      near(Math.cos(city.navArrow.rotation - Math.PI / 2 - bearing), 1);
      near(Math.sin(city.navArrow.rotation - Math.PI / 2 - bearing), 0, 0.001);
    }
    city.events.emit('shutdown');
    assert.equal(camera.listenerCount('prerender'), 0);
  });

  function cityCameraFixture() {
    const city = new game.CityDriveScene();
    city.player = carImage(100, 100);
    city.navArrow = carImage();
    city.events = new EventEmitter();
    const camera = Object.assign(new EventEmitter(), {
      matrix: new TransformMatrix(), x: 0, y: 0, width: 390, height: 612, zoom: 0.7,
      removeBounds() { this.boundsRemoved = true; return this; },
      startFollow(player) { this.follow = player; return this; },
      setRotation(rotation) { this.rotation = rotation; return this; },
      getWorldPoint(x, y) {
        const point = this.matrix.applyInverse(x, y);
        return { x: point.x + this.scrollX, y: point.y + this.scrollY };
      }
    });
    const hud = { ...carImage(), matrix: new TransformMatrix() };
    city.setupHeadingCamera(camera, hud);
    return {
      city, camera, hud,
      render() {
        city.events.emit('postupdate');
        const cx = camera.width / 2, cy = camera.height / 2;
        camera.scrollX = camera.follow.x - cx;
        camera.scrollY = camera.follow.y - cy;
        camera.matrix.applyITRS(cx, cy, camera.rotation, camera.zoom, camera.zoom).translate(-cx, -cy);
        camera.emit('prerender');
        hud.matrix.applyITRS(hud.x, hud.y, hud.rotation, hud.scale, hud.scale);
      },
      project(x, y) { return camera.matrix.transformPoint(x - camera.scrollX, y - camera.scrollY); }
    };
  }
}
