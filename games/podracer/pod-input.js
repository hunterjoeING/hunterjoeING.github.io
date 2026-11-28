import { halfWidth, POD_RADIUS, clamp } from './pod-course.js?v=0.2.0';
export class Controls {
  constructor(game) {
    this.stageEl=game.stage; this.keys=new Set();
    window.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || game.settingsOpen) return;
      if ((tag === 'BUTTON' || tag === 'A') && (e.code === 'Enter' || e.code === 'Space')) return;
      if (document.querySelector('.arcade-modal-backdrop, #abm-drawer.open, dialog[open]')) return;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys.add(e.code);
      if (e.code === 'KeyR' && game.mode === 'playing') {
        game.start();
      } else if ((e.code === 'Enter' || e.code === 'Space') && ['menu','gameover'].includes(game.mode) && !e.repeat) {
        game.start();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    const boostEl = document.getElementById('touch-boost');
    const activeBoostIds = new Set();

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.touchBoost = false;
      activeBoostIds.clear();
      if (boostEl) boostEl.classList.remove('active');
      this.pointerActive = false;
      this.steerPointerId = null;
    });

    // Drag directly on the stage to target a lateral track coordinate.
    const pointerToU = (clientX) => {
      const r = this.stageEl.getBoundingClientRect();
      const maxSteerU = halfWidth(game.drive.s) - POD_RADIUS;
      const rel = ((clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      this.pointerTargetU = clamp(rel * maxSteerU * 1.15, -maxSteerU, maxSteerU);
    };

    this.stageEl.addEventListener('pointerdown', (e) => {
      if (game.mode !== 'playing') return;
      if (e.target.id !== 'pod-canvas' || game.settingsOpen) return;
      game.audio.unlock();
      this.pointerActive = true;
      this.steerPointerId = e.pointerId;
      pointerToU(e.clientX);
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.pointerActive || game.mode !== 'playing') return;
      if (this.steerPointerId !== null && e.pointerId !== this.steerPointerId) return;
      pointerToU(e.clientX);
    });

    const releaseSteer = (e) => {
      if (this.steerPointerId === null || e.pointerId === this.steerPointerId) {
        this.pointerActive = false;
        this.steerPointerId = null;
      }
    };
    window.addEventListener('pointerup', releaseSteer);
    window.addEventListener('pointercancel', releaseSteer);

    // Multi-touch responsive Boost button on left edge
    if (boostEl) {
      const syncBoost = () => {
        this.touchBoost = activeBoostIds.size > 0;
        boostEl.classList.toggle('active', this.touchBoost);
      };
      boostEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        game.audio.unlock();
        activeBoostIds.add(e.pointerId);
        try { boostEl.setPointerCapture(e.pointerId); } catch (_) {}
        syncBoost();
      });
      const releaseBoost = (e) => {
        activeBoostIds.delete(e.pointerId);
        syncBoost();
      };
      boostEl.addEventListener('pointerup', releaseBoost);
      boostEl.addEventListener('pointercancel', releaseBoost);
      boostEl.addEventListener('lostpointercapture', releaseBoost);
    }

  }
  read(out) {
    out.steer=Number(this.keys.has('KeyD') || this.keys.has('ArrowRight'))-Number(this.keys.has('KeyA') || this.keys.has('ArrowLeft'));
    out.target=this.pointerActive ? this.pointerTargetU : null;
    out.boost=this.touchBoost || this.keys.has('Space') || this.keys.has('ArrowUp') || this.keys.has('KeyW');
  }
}
