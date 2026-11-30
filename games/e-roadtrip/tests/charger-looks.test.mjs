import assert from 'node:assert/strict';

export default function register(test, game) {
  const {
    CHARGERS, getChargerById, getEdgeById, getLevelById, highwaySection, autohofLook, layoutAutohof,
    classifyAutohof, hashString, paintDrivingPlace, capsuleOverlapsRect, vehicleCapsule,
    capsuleOnRoad, isRearParked, rotatedCarBounds, ERoadtripController, createDefaultPlan
  } = game;

  test('Charger looks are stable and distinct across the catalog', () => {
    const combinations = new Set();
    const buildings = new Set();
    const layouts = new Set();
    const canopies = new Set();
    for (const station of CHARGERS) {
      const look = autohofLook(station);
      assert.deepEqual(autohofLook({ ...station }), look, station.id);
      const edge = getEdgeById(station.edgeId);
      assert.equal(look.country, highwaySection(edge, false, station.edgeProgress * edge.distanceKm).country);
      if (station.isAcOnly || station.network === 'ac_dorfladen') {
        assert.equal(look.truckLot, false, station.id);
      }
      if (station.hasMcDonalds) assert.equal(look.building, 'mcd', station.id);
      if (station.winterQueue) assert.equal(look.snow, true, station.id);
      combinations.add([look.building, look.canopy, look.layout].join('/'));
      buildings.add(look.building);
      layouts.add(look.layout);
      canopies.add(look.canopy);
    }
    assert.ok(combinations.size >= 24, `${combinations.size} combinations`);
    assert.ok(buildings.size >= 13);
    assert.equal(layouts.size, 4);
    assert.equal(canopies.size, 6);
  });

  test('Authored service areas and regional fallbacks keep their landmarks', () => {
    const lookFor = id => autohofLook(getChargerById('chg_' + id));
    for (const [kind, ids] of Object.entries({
      bridge: ['bozen_a22', 'schlern_a22', 'paganella_a22', 'affi_electra', 'affi_ionity'],
      chalet: ['kufstein_ionity', 'kufstein_ac', 'lermoos_ac'],
      tankRast: ['aachener_land_ionity', 'rhynern_ionity', 'bruchsal_ionity'],
      wornAire: ['metz_sud_ionity', 'nevers_atlante'], marche: ['bresse_tesla', 'macon_electra'],
      aire: ['beaune_ionity']
    })) for (const id of ids) assert.equal(lookFor(id).building, kind, id);
    for (const id of ['kamen_enbw', 'bresse_tesla', 'frechen_ewego', 'affi_electra']) {
      assert.ok(lookFor(id).roundabout, id);
    }
    for (const id of ['sterzing_neogy', 'meran_neogy', 'schlanders_neogy', 'passeier_ac', 'nauders_ac']) {
      assert.notEqual(lookFor(id).building, 'bridge', id);
      assert.equal(lookFor(id).fuel, false, id);
    }
    const sites = CHARGERS.filter(s => !s.isAcOnly && !s.fairStay).map(autohofLook);
    const fuel = sites.filter(s => s.fuel).length;
    assert.ok(fuel > sites.length / 3 && fuel < sites.length * 0.8);
    assert.equal(new Set(sites.map(s => s.motorwaySide)).size, 4);
    assert.ok(sites.filter(s => s.roundabout).length >= 4 && sites.filter(s => s.roundabout).length < sites.length / 4);
    assert.ok(sites.filter(s => s.building === 'tankRast').every(s => s.fuel));
    assert.ok(CHARGERS.filter(s => s.isAcOnly).every(s => !autohofLook(s).fuel));
  });

  test('Court area, freight capacity and amenities vary in both station sets', () => {
    const edges = new Set(game.LEVELS.filter(l => l.playable).flatMap(l => l.routeOptions.flatMap(r => r.legs.map(s => s.edgeId))));
    for (const [sites, count] of [[CHARGERS, 128], [CHARGERS.filter(s => edges.has(s.edgeId)), 92]]) {
      assert.equal(sites.length, count);
      const looks = sites.map(autohofLook);
      const layoutsById = new Map();
      const largeCount = looks.filter(l => l.courtSize === 'large').length;
      assert.ok(largeCount > count / 8 && largeCount < count / 2);
      for (const key of ['chapel', 'casino', 'truckWash', 'playground', 'picnic']) {
        const hits = looks.filter(l => l[key]).length;
        assert.ok(hits > 0 && hits < count / 2, key);
      }
      for (const [i, s] of sites.entries()) {
        const look = looks[i], layout = layoutAutohof(s, look, false);
        const { apron, rows, truckStalls, truckStops } = layout;
        const geometry = JSON.stringify(layout);
        assert.equal(geometry, JSON.stringify(layoutAutohof({ ...s }, autohofLook(s), false)), s.id);
        if (layoutsById.has(s.id)) assert.equal(geometry, layoutsById.get(s.id), s.id);
        layoutsById.set(s.id, geometry);
        const facilities = [layout.building, layout.wc, layout.fuel, layout.picnic, layout.playground,
          layout.chapel, layout.freightBuilding, layout.truckArea, layout.carPark, layout.extraCarPark].filter(Boolean);
        for (const [j, a] of facilities.entries()) {
          assert.ok(facilities.slice(j + 1).every(b => a.x >= b.x + b.w || b.x >= a.x + a.w ||
            a.y >= b.y + b.h || b.y >= a.y + a.h), s.id);
        }
        assert.equal(truckStalls.length, look.truckCapacity, s.id);
        const village = s.isAcOnly || ['ac_village', 'ac_dorfladen'].includes(s.network);
        const previousW = village || (look.building === 'bridge' && rows.flatMap(row => row.bays).length <= 4)
          ? 832 : classifyAutohof(s) === 'urban' ? 1140 : 1032;
        const previousH = rows[0].dx ? 452 + (rows[0].bays.length - 1) * (s.stalls >= 12 ? 78 : 58)
          : rows.length === 2 ? 728 : 520;
        const areaFactor = apron.w * apron.h / (previousW * previousH);
        const worldFactor = layout.worldW * layout.worldH / ((previousW + 750) * (previousH + 810));
        if (look.courtSize === 'large') {
          assert.ok(areaFactor >= 1.8 && areaFactor <= 2.6 && worldFactor >= 1.65 && worldFactor <= 2.25, s.id);
          assert.ok(truckStalls.length >= 12 && layout.garden && layout.lawns.length >= 2, s.id);
          assert.equal(truckStops.length, 2);
        } else {
          assert.equal(areaFactor, 1, s.id);
          if (look.courtSize === 'compact') assert.ok(truckStalls.length <= 2, s.id);
          if (village) assert.ok(!truckStalls.length && !look.playground && !look.chapel, s.id);
        }
        if (look.chapel) assert.ok(look.country === 'DE' && look.courtSize === 'large', s.id);
        if (look.casino || look.truckWash) assert.ok(truckStalls.length >= 12 && !(look.casino && look.truckWash), s.id);
        if (look.playground) assert.ok(!['glass', 'lounge', 'shop'].includes(look.building), s.id);
        if (look.picnic) assert.ok(layout.picnic.w * layout.picnic.h > 2 * 115 * 78, s.id);
        if (truckStalls.length) {
          assert.ok(truckStalls.some(b => b.parked) && truckStops.every(b => !b.parked), s.id);
          assert.ok(truckStalls.length <= 2 || truckStalls.filter(b => !b.parked).length > truckStops.length, s.id);
        }
      }
    }
  });

  test('Forecourt deliveries, both fuel pumps and staggered motorway lanes have separate routes', () => {
    for (const s of CHARGERS) {
      const look = autohofLook(s), layout = layoutAutohof(s, look, false);
      const { roads, truckStops, fuelStops } = layout;
      const [visitor, ...others] = game.autohofTraffic(layout, look).traffic;
      assert.equal(visitor.holdSec, 8, s.id);
      const passing = others.filter(r => !r.path.some(p => p.park));
      const services = others.filter(r => r.path.some(p => p.park));
      assert.equal(services.length, truckStops.length + fuelStops.length, s.id);
      assert.equal(fuelStops.length, look.fuel ? 2 : 0);
      if (look.fuel) assert.equal(services.filter(r => r.tex !== 'npc_truck' && r.path[r.startIndex].park).length, 1);
      for (const stop of [...truckStops, ...fuelStops]) {
        const truck = truckStops.includes(stop);
        const route = services.find(r => r.path.some(p => p.park && p.x === stop.x && p.y === stop.y));
        assert.ok(route && (route.tex === 'npc_truck') === truck, s.id);
        assert.ok(route.holdSec >= (truck ? 30 : 12) && route.holdSec <= (truck ? 54 : 20), s.id);
        assert.ok(route.path.some(p => Math.hypot(p.x - roads.off.gate.x, p.y - roads.off.gate.y) < 24), s.id);
        assert.ok(route.path.some(p => Math.hypot(p.x - roads.on.gate.x, p.y - roads.on.gate.y) < 24), s.id);
        if (!truck) assert.ok(Math.min(...[28, layout.fuel.w - 40].map(u =>
          Math.abs(stop.x - layout.fuel.x - u))) < 48 && stop.y === layout.fuel.y + 68, s.id);
      }
      for (const direction of [-1, 1]) {
        const lane = passing.filter(r => {
          const a = r.path[0], b = r.path.at(-1), axis = roads.at(1, 0), origin = roads.at(0, 0);
          return Math.sign((b.x - a.x) * (axis.x - origin.x) + (b.y - a.y) * (axis.y - origin.y)) === direction;
        });
        for (const truck of [false, true]) {
          const group = lane.filter(r => (r.tex === 'npc_truck') === truck);
          assert.ok(group.length >= (truck ? 2 : 3), s.id);
          const pos = group.map(r => {
            const expected = roads.at(0, direction * (truck ? 48 : 15));
            const axis = roads.vertical ? 'x' : 'y';
            assert.ok(r.path.every(p => p[axis] === expected[axis]), s.id);
            assert.ok(truck ? r.speed > 105 && r.speed < 180 : r.speed > 180, s.id);
            return r.path[r.startIndex][roads.vertical ? 'y' : 'x'];
          }).sort((a, b) => a - b);
          assert.ok(pos.slice(1).every((p, j) => p - pos[j] > 150 && p - pos[j] <= (truck ? 850 : 340) + 1), s.id);
        }
      }
      assert.ok(passing.length + services.length + 1 <= 32, s.id);
    }
  });

  test('Station walks repeat on clear ground and only use the facilities that were painted', () => {
    const drawing = new Proxy({ height: 42 }, { get: (o, k) => o[k] ?? (() => drawing) });
    const scene = { add: { graphics: () => drawing, rectangle: () => drawing, image: () => drawing, text: () => drawing } };
    const dogs = new Set(), sizes = new Map();
    for (const station of CHARGERS) {
      const look = autohofLook(station);
      for (const mobile of [true, false]) {
        const layout = layoutAutohof(station, look, mobile);
        const opts = { preset: 'charger_park', station, mobile };
        const place = paintDrivingPlace(scene, opts);
        const repeat = paintDrivingPlace(scene, opts);
        const drivers = place.traffic.filter(r => r.driver);
        assert.deepEqual(repeat.traffic.map(r => r.driver), place.traffic.map(r => r.driver), station.id);
        assert.deepEqual(repeat.leisureWalks, place.leisureWalks, station.id);
        assert.ok(drivers.some(r => r.tex !== 'npc_truck'), station.id);
        assert.ok(!layout.truckStops.length || drivers.some(r => r.tex === 'npc_truck'), station.id);
        const obstacles = [...place.buildings, ...place.parkedVehicles, layout.roads.motorway];
        const inside = (p, r) => r && game.pointInCityRect(p, r);
        const clear = (a, b) => obstacles.every(r => !capsuleOverlapsRect({ a, b, radius: 4 }, r));
        for (const route of drivers) {
          const { points } = route.driver;
          const stop = route.path.find(p => p.park);
          assert.ok(stop && Math.hypot(points[0].x - stop.x, points[0].y - stop.y) < 40, station.id);
          assert.ok(points.every(p => inside(p, layout.apron)), station.id);
          assert.ok(points.slice(1).every((b, i) => clear(points[i], b)), station.id);
          const end = points.at(-1);
          const facilities = [layout.building, layout.bridgeLanding, layout.wc, layout.chapel, layout.freightBuilding];
          assert.ok(facilities.some(r => r && inside(end, { x: r.x - 7, y: r.y - 7, w: r.w + 14, h: r.h + 14 })), station.id);
        }
        const children = place.leisureWalks.filter(w => w.tex === 'ped_child');
        assert.equal(children.length > 0, !!layout.playground, station.id);
        assert.ok(children.length <= 2 && children.every(w => w.points.every(p => inside(p, layout.playground))), station.id);
        const dogWalks = place.leisureWalks.filter(w => w.tex === 'autohof_dog');
        assert.ok(dogWalks.length <= 1, station.id);
        if (dogWalks.length) {
          dogs.add(station.id);
          const dog = dogWalks[0], human = place.leisureWalks.find(w => w.tex === 'ped_adult_1');
          assert.ok(human && dog.phase === human.phase && dog.speed === human.speed, station.id);
          for (const path of [dog, human]) {
            assert.ok(layout.lawns.some(r => path.points.every(p => inside(p, r))), station.id);
            assert.ok(path.points.slice(1).every((b, i) => clear(path.points[i], b)), station.id);
          }
        }
      }
      sizes.set(station.id, look.courtSize);
    }
    const share = size => {
      const ids = [...sizes.keys()].filter(id => sizes.get(id) === size);
      return ids.filter(id => dogs.has(id)).length / ids.length;
    };
    assert.ok(share('large') > share('compact') && dogs.size > 0 && dogs.size < sizes.size / 2);
  });

  test('The Autogrill window band is painted above traffic and its stair towers stand off the road', () => {
    for (const station of CHARGERS.filter(s => autohofLook(s).building === 'bridge')) {
      const layers = [], signs = [];
      function drawing() {
        const item = new Proxy({
          depth: 0, height: 24,
          setDepth(n) { this.depth = n; return this; },
          fillRect(x, y, w, h) { layers.push({ x, y, w, h, depth: this.depth }); return this; }
        }, { get: (target, key) => target[key] ?? (() => item) });
        return item;
      }
      const scene = { add: { graphics: drawing, rectangle: drawing, image: drawing,
        text(x, y, text) { signs.push(text); return drawing(); } } };
      const paint = paintDrivingPlace(scene, { preset: 'charger_park', station, mobile: false });
      const { building, roads, bridgeLanding } = layoutAutohof(station, autohofLook(station), false);
      const { motorway } = roads;
      assert.ok(signs.includes('AUTOGRILL'), station.id);
      assert.ok(layers.some(r => r.depth > 10 && r.x < motorway.x && r.x + r.w > motorway.x + motorway.w &&
        r.y > building.y && r.y < building.y + building.h && r.h >= 20), station.id);
      assert.ok(paint.litePeds.every(ped => ped.wps.every(p =>
        p.x >= bridgeLanding.x && p.x <= bridgeLanding.x + bridgeLanding.w)), station.id);
    }
  });

  test('All four bay approaches occur on catalog and playable routes', () => {
    const edges = new Set(game.LEVELS.filter(l => l.playable).flatMap(l => l.routeOptions.flatMap(r => r.legs.map(s => s.edgeId))));
    for (const [sites, count] of [[CHARGERS, 128], [CHARGERS.filter(s => edges.has(s.edgeId)), 92]]) {
      assert.equal(sites.length, count);
      const directions = new Set(), throughAxes = new Set(), rampKinds = new Set();
      for (const s of sites) {
        const look = autohofLook(s);
        const { rows, roads } = layoutAutohof(s, look, false);
        assert.deepEqual(rows, layoutAutohof({ ...s }, look, false).rows);
        for (const row of rows) {
          directions.add(row.direction);
          if (row.bays.some(b => b.driveThrough)) throughAxes.add(row.dx !== 0);
        }
        rampKinds.add(roads.kind);
      }
      assert.equal(directions.size, 4);
      assert.equal(throughAxes.size, 2);
      assert.equal(rampKinds.size, 4);
    }
  });

  test('Every painted charger preserves capacity, occupancy and a clear drive into each free bay', () => {
    const drawing = new Proxy({ height: 42 }, { get: (target, key) => target[key] ?? (() => drawing) });
    const scene = { add: { graphics: () => drawing, rectangle: () => drawing, image: () => drawing, text: () => drawing } };
    for (const station of CHARGERS) {
      for (const mobile of [true, false]) {
        const key = `${station.id} mobile=${mobile}`;
        const look = autohofLook(station);
        const layout = layoutAutohof(station, look, mobile);
        const paint = paintDrivingPlace(scene, { preset: 'charger_park', station, mobile });
        const bays = paint.chargingBays;
        const size = classifyAutohof(station);
        const count = Math.min(station.stalls, size === 'rural' ? 4 : size === 'urban' && !mobile ? 8 : 6);
        const free = Math.max(Math.min(2, count), Math.round(count * (1 - station.occupancyRisk)));
        const occupied = bays.map((_, i) => i)
          .sort((a, b) => hashString(`${station.id}:stall:${a}`) - hashString(`${station.id}:stall:${b}`))
          .slice(0, count - free);
        assert.equal(bays.length, count, key);
        assert.equal(!!layout.wc, !!station.hasRestroom, key);
        const props = [...paint.buildings, ...paint.parkedVehicles];
        const checkDrive = (x, y, rotation) => {
          const car = vehicleCapsule(x, y, rotation);
          assert.ok(capsuleOnRoad(car, p => paint.asphalt.some(r => p.x >= r.x && p.x <= r.x + r.w &&
            p.y >= r.y && p.y <= r.y + r.h)), `${key}: off asphalt at ${x},${y}`);
          const block = props.find(rect => capsuleOverlapsRect(car, rect));
          assert.equal(block, undefined, `${key}: ${x},${y} blocked by ${JSON.stringify(block)}`);
        };
        const drive = points => {
          for (let i = 1; i < points.length; i++) {
            const a = points[i - 1], b = points[i];
            const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 5);
            if (!n) continue;
            const rot = Math.atan2(b.x - a.x, a.y - b.y);
            for (let j = 0; j <= n; j++) {
              checkDrive(a.x + (b.x - a.x) * j / n, a.y + (b.y - a.y) * j / n, rot);
            }
          }
        };
        const { roads } = layout;
        const { off, on, ring, circle, motorway } = roads;
        const frame = paint.previewBounds;
        const framed = r => r.x >= frame.x && r.y >= frame.y && r.x + r.w <= frame.x + frame.w && r.y + r.h <= frame.y + frame.h;
        assert.ok(framed(layout.building), key);
        assert.ok(framed(motorway) && roads.paving.every(framed), key);
        const scale = mobile ? { width: 368, height: 612 } : { width: 1140, height: 650 };
        const camera = {
          removeBounds() {}, setZoom(z) { this.zoom = z; return this; },
          centerOn(x, y) { this.x = x; this.y = y; return this; }
        };
        game.CityDriveScene.prototype.frameAutohofPreview.call({
          scale, cameras: { main: camera }, nightOverlay: { setSize() {} }, worldW: layout.worldW, worldH: layout.worldH
        }, frame);
        const screenX = x => scale.width / 2 + (x - camera.x) * camera.zoom;
        const screenY = y => scale.height / 2 + (y - camera.y) * camera.zoom;
        assert.ok(screenX(frame.x) >= 15 && screenX(frame.x + frame.w) <= scale.width - 15, key);
        assert.ok(screenY(frame.y) >= 85 && screenY(frame.y + frame.h) <= scale.height - 24, key);
        for (const ramp of [off, on]) {
          const fromRoad = ramp === off ? ramp.path : [...ramp.path].reverse();
          const lateral = p => roads.vertical ? p.x : p.y;
          const axial = p => roads.vertical ? p.y : p.x;
          const parallel = fromRoad.findIndex((p, i) => i && lateral(p) === lateral(fromRoad[i - 1]) &&
            Math.abs(axial(p) - axial(fromRoad[i - 1])) >= 120);
          assert.ok(parallel > 0 && parallel < fromRoad.length - 6, key);
          assert.ok(Math.abs(lateral(fromRoad[parallel]) - lateral(fromRoad[0])) >= 35, key);
          assert.ok(Math.abs(lateral(fromRoad.at(-1)) - lateral(fromRoad[parallel])) >= 140, key);
          assert.ok(motorway.x <= fromRoad[0].x && fromRoad[0].x <= motorway.x + motorway.w &&
            motorway.y <= fromRoad[0].y && fromRoad[0].y <= motorway.y + motorway.h, key);
          assert.ok(ramp.gore.some(r => props.some(p => p.x === r.x && p.y === r.y && p.w === r.w && p.h === r.h)), key);
          assert.ok(ramp.gore.every(a => !paint.asphalt.some(b => a.x < b.x + b.w && a.x + a.w > b.x &&
            a.y < b.y + b.h && a.y + a.h > b.y)), key);
          drive(ramp.path);
        }
        assert.ok(Math.hypot(off.gate.x - on.gate.x, off.gate.y - on.gate.y) > 150, key);
        if (roads.kind === 'loop') {
          const [a, b] = off.parallel;
          const downstream = p => (p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y);
          assert.ok(off.path.some((p, i) => i && downstream(p) < downstream(off.path[i - 1]) - 500), key);
        }
        if (layout.fuel) assert.ok(framed(layout.fuel), key);
        if (look.building === 'bridge') {
          const b = layout.building;
          assert.ok(b.x < motorway.x && b.x + b.w > motorway.x + motorway.w);
          for (const x of [b.x + 20, b.x + b.w - 20]) {
            assert.ok(paint.buildings.some(r => capsuleOverlapsRect(vehicleCapsule(x, b.y + b.h / 2, 0), r)), key);
          }
          for (const dx of [-26, 26]) {
            const x = motorway.x + motorway.w / 2 + dx;
            drive([{ x, y: b.y - 32 }, { x, y: b.y + b.h + 32 }]);
          }
        }
        if (circle) {
          assert.ok(framed({ x: circle.x - 95, y: circle.y - 95, w: 190, h: 190 }));
          assert.ok(props.some(r => capsuleOverlapsRect(vehicleCapsule(circle.x, circle.y, 0), r)), key);
          assert.ok(!paint.asphalt.some(r => circle.x >= r.x && circle.x <= r.x + r.w && circle.y >= r.y && circle.y <= r.y + r.h), key);
          drive(ring);
        }
        assert.equal(bays.some(b => b.driveThrough && !b.occupied), station.stalls >= 12, key);
        for (const pose of [paint.spawn, paint.previewPoint]) {
          checkDrive(pose.x, pose.y, pose.rot);
          assert.ok(!capsuleOverlapsRect(vehicleCapsule(pose.x, pose.y, pose.rot), motorway), key);
        }
        drive([paint.spawn, ...roads.inbound.slice(off.departureIndex)]);
        drive(roads.outbound);
        for (const [i, bay] of bays.entries()) {
          const row = layout.rows.find(row => row.bays.some(b => b.index === i));
          const { dx, dy } = row;
          const { x: bx, y: by, w, h } = bay.bounds;
          assert.deepEqual([w, h], dx ? [68, 46] : [46, 68], key);
          assert.equal(bay.parkedCar, occupied.includes(i), key);
          const x = bx + w / 2, y = by + h / 2;
          if (bay.parkedCar) {
            const car = paint.parkedVehicles.find(r => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h);
            assert.ok(car && (car.w > car.h) === (w > h), key);
            continue;
          }
          const access = game.bayAccess(layout, row, bay, off.gate);
          const leave = game.bayAccess(layout, row, bay, on.gate, bay.driveThrough).reverse();
          drive(access);
          drive(leave);
          const heading = Math.atan2(dx, -dy);
          const parked = (rotation, speed = 0, u = x, v = y) => isRearParked(bay, {
            x: u, y: v, rotation, speed, footprint: rotatedCarBounds(u, v, rotation)
          });
          assert.ok(parked(heading), key);
          assert.equal(parked(heading + Math.PI), !!bay.driveThrough, key);
          assert.ok(!parked(heading + Math.PI / 2) && !parked(heading, 7), key);
          if (bay.driveThrough) {
            assert.ok(Math.abs((bay.pillar.x - x) * dy - (bay.pillar.y - y) * dx) > 23, key);
            assert.ok(!parked(heading, 0, x + dx * 20, y + dy * 20), key);
            drive([...leave].reverse());
            const exit = leave[1];
            assert.ok((exit.x - x) * dx + (exit.y - y) * dy < -34, key);
          } else assert.ok((bay.pillar.x - x) * dx + (bay.pillar.y - y) * dy < -25, key);
        }
      }
    }
  });

  test('Autohof preview selects a station, resolves fallback and keeps Messe in the city', t => {
    const level = getLevelById('level_1_aachen_hannover');
    const plan = createDefaultPlan(level, 'mg4_standard');
    const controller = Object.create(ERoadtripController.prototype);
    Object.assign(controller, {
      level, plan, bridge: {}, stageWrapEl: { classList: { add() {} } },
      plannerEl: { classList: { add() {} } }, refreshStageSize() {}
    });
    const startCity = t.mock.method(controller, 'enterCitySegment', () => {});
    const originalSearch = window.location.search;
    const originalRaf = window.requestAnimationFrame;
    window.requestAnimationFrame = () => {};
    t.after(() => {
      window.location.search = originalSearch;
      window.requestAnimationFrame = originalRaf;
    });

    for (const [query, id, preset, tracks] of [
      ['autohof', 'chg_frechen_ewego', 'charger_park', false],
      ['autohof&chg=missing', 'chg_frechen_ewego', 'charger_park', false],
      ['autohof&chg=chg_schlern_a22&ertime=night', 'chg_schlern_a22', 'charger_park', false],
      ['autohof&chg=chg_cumbria_ac&ertime=day', 'chg_cumbria_ac', 'charger_park', false],
      ...['chg_messe_ac_a2', 'chg_messe_ac_a30', 'chg_messe_ac_a7'].map(id =>
        [`autohof&chg=${id}`, id, 'hannover_messe', false]),
      ['autohof-urban', 'chg_frechen_ewego', 'charger_park', false],
      ['autohof-uk', 'chg_cumbria_ac', 'charger_park', false],
      ['autohof-rural', 'chg_aachener_land_ionity', 'charger_park', false],
      ['tracks', 'chg_aachener_land_ionity', 'charger_park', true]
    ]) {
      window.location.search = `?erpreview=${query}`;
      controller.maybeStartPreview();
      const run = controller.bridge.runState;
      assert.equal(run.activeCityChargerId, getChargerById(id).id, query);
      assert.deepEqual(startCity.mock.calls.at(-1).arguments, preset === 'charger_park' ? [preset, id, tracks] : [preset], query);
      assert.equal(run.isNight, query.endsWith('ertime=night'));
      if (query.includes('ertime=')) assert.equal((level.departureTimeHour + run.elapsedMinutes / 60) % 24, run.isNight ? 22 : 12);
    }
  });
}
