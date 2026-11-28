import { SECTIONS, LENGTH, JUMP, clamp, constrainLane } from './pod-course.js?v=0.2.0';
import { FINISH, LAPS, ROLLOUT } from './pod-results.js?v=0.2.0';
import { setHull } from './pod-damage.js?v=0.2.0';

export function installDebug(game) {
  function race() {
    if (game.drive.result || game.drive.finishTime !== null) game.reset();
    game.hud.setOpen(false);
    game.mode = 'playing';
    game.drive.isPlaying = true;
    game.board.elOverlay.classList.add('hidden');
    game.hud.toast('');
  }
  function refresh() {
    game.scene.snap = true;
    game.scene.renderFrame(0, game.drive);
    game.hud.update();
  }
  function teleport(s, u, lap) {
    if (!Number.isFinite(s) || !Number.isFinite(u)) return;
    race();
    game.drive.seek(s, u, lap);
    game.scene.contactView = null;
    game.scene.fx.clear();
    game.drive.damagePreview = game.drive.hull > 0;
    game.scene.previewDamage(game.drive);
    game.scene.track.setLayout(game.drive.layout);
    game.hud.el.split.textContent = game.hud.el.delta.textContent = '';
    refresh();
  }
  function camera(mode) {
    if (game.mode === 'menu') race();
    game.scene.skyView = mode === 'sky';
    if (mode === 'chase') game.scene.contactView = null;
    refresh();
  }
  window.__pod = {
    sections: () => SECTIONS.map(({ name, type, s0, s1 }) => ({ name, type, s0, s1 })),
    teleport: (s, u = 0) => teleport(s, u),
    pause(value) {
      game.paused = Boolean(value);
      if (game.paused) {
        game.audio.stopEngine();
        if (game.drive.hull > 0) {
          game.drive.damagePreview = true;
          game.scene.previewDamage(game.drive);
          refresh();
        }
      } else {
        game.scene.contactView = null;
        game.drive.damagePreview = false;
      }
    },
    autopilot(value) {
      game.input.auto = Boolean(value);
      if (value) race();
    },
    setLap(n) {
      if (Number.isFinite(n)) teleport(game.drive.s, game.drive.u, n);
    },
    setDamage(amount) {
      if (!Number.isFinite(amount)) return;
      if (game.mode === 'menu') race();
      setHull(game.drive, amount);
      game.drive.damagePreview = amount > 0 && game.paused;
      game.scene.contactView = null;
      game.scene.previewDamage(game.drive);
      refresh();
    },
    collide(options) {
      race();
      const d = game.drive, freeze = options?.freeze ?? true;
      if (d.flight || (d.s > JUMP.lip - 33 && d.s < JUMP.end + 5) || (d.lap === LAPS && d.s > LENGTH - 35))
        teleport(250, 0, d.lap);
      game.scene.skyView = false;
      game.scene.fx.clear();
      const r = d.rivals[0];
      const direction = d.u > 0 ? -1 : 1;
      const lane = constrainLane(d.s, d.u + direction * 2.5, d.branch);
      Object.assign(r, { distance: d.distance + 6.3, u: lane, y: d.y, shield: 100, speed: 68,
        lateralVel: 0, retired: false, finishTime: null, coastDistance: 0, side: d.branch || r.side });
      d.speed = 109;
      d.shield = Math.max(d.shield, 32);
      d.contacts.reset();
      d.contacts.capture(d, d.rivals);
      r.distance -= 3.0;
      d.contacts.resolve(.1, d, d.rivals);
      game.scene.contactView = freeze ? r : null;
      if (freeze) {
        const input = { steer: 0, target: null, auto: false, boost: false, ghost: false };
        for (let i = 0; i < 18; i++) {
          d.step(1 / 60, input);
          game.scene.advanceEffects(1 / 60, d);
        }
        game.scene.time += .30;
        game.paused = true;
        game.audio.stopEngine();
      }
      refresh();
    },
    finish(place = 2) {
      race();
      const d = game.drive;
      const rank = Number.isFinite(place) ? clamp(Math.round(place), 1, 4) : 2;
      d.seek(0, 0, LAPS);
      d.distance = FINISH;
      d.finishTime = d.raceTime = 148.64;
      d.bestRaceLap = 46.12;
      d.newBest = true;
      d.score = 7845;
      d.speed = 87;
      game.scene.skyView = false;
      game.scene.contactView = null;
      d.topKmh = 394;
      d.rivals.forEach((r, i) => {
        r.distance = i < rank - 1 ? FINISH : FINISH - (i + 1) * 170;
        r.finishTime = i < rank - 1 ? d.finishTime - (rank - i - 1) * 2.1 : null;
      });
      for (let i = 0; i < ROLLOUT * 60; i++) d.coastStep(1 / 60);
      refresh();
    },
    camera,
    lookAtSky: () => camera('sky'),
    dust(value) {
      game.scene.dust.enabled = Boolean(value);
      if (!value) game.scene.fx.clearDust();
      refresh();
    },
    state() {
      const d = game.drive;
      return {
        s: d.s, u: d.u, lap: d.lap, laps: LAPS, courseLength: LENGTH, position: d.position, section: d.section.name,
        fps: game.scene.policy.fps, shield: d.shield, damage: d.hull, time: d.raceTime, mode: game.mode, result: d.result
      };
    }
  };
}
