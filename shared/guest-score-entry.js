// Shared Guest Leaderboard Entry module (no login required).
// Renders an inline name-entry box on quiz result screens (#screen-result)
// and inside the global leaderboard modal so players can enter or change
// their display name right after finishing a round without an account.
(function () {
  'use strict';

  const BOX_CLASS = 'arcade-guest-entry';

  function isEn() {
    try {
      if (window.ArcadeI18n && typeof window.ArcadeI18n.isEn === 'function') return window.ArcadeI18n.isEn();
      const qp = new URLSearchParams(window.location.search).get('lang');
      if (qp === 'en') return true;
      if (qp === 'de') return false;
      return localStorage.getItem('arcade_lang') === 'en';
    } catch (e) {
      return false;
    }
  }

  function t() {
    if (isEn()) {
      return {
        title: '🏆 Enter the Leaderboard',
        hint: 'No login required — just enter a name (not linked to an account).',
        placeholder: 'Your name (no login)',
        saveBtn: 'Save',
        savingBtn: 'Saving…',
        savedPrefix: 'Saved as',
        savedNote: 'without account link',
        changeBtn: 'Change name',
        boardBtn: 'Leaderboard',
        cancelBtn: 'Cancel',
        emptyErr: 'Please enter a name.',
        worldRank: (r) => `🌍 Rank #${r} worldwide`,
        worldRecord: '🏆 World Record #1!',
        localOnly: 'Saved locally — online board currently unreachable.',
        modalHint: 'No login required — enter a name for your score (not linked to an account):',
        modalBtn: 'Submit'
      };
    }
    return {
      title: '🏆 In die Bestenliste eintragen',
      hint: 'Kein Login nötig – einfach Namen angeben (ohne Account-Verknüpfung).',
      placeholder: 'Dein Name (ohne Login)',
      saveBtn: 'Eintragen',
      savingBtn: 'Speichert…',
      savedPrefix: 'Eingetragen als',
      savedNote: 'ohne Account-Verknüpfung',
      changeBtn: 'Name ändern',
      boardBtn: 'Bestenliste',
      cancelBtn: 'Abbrechen',
      emptyErr: 'Bitte einen Namen eingeben.',
      worldRank: (r) => `🌍 Platz #${r} weltweit`,
      worldRecord: '🏆 Weltrekord #1!',
      localOnly: 'Lokal gespeichert – globale Bestenliste gerade nicht erreichbar.',
      modalHint: 'Kein Login nötig – Namen für dein Ergebnis angeben (ohne Account-Verknüpfung):',
      modalBtn: 'Eintragen'
    };
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function isLoggedIn() {
    try {
      return !!(window.ArcadeAuth && typeof window.ArcadeAuth.isLoggedIn === 'function' && window.ArcadeAuth.isLoggedIn());
    } catch (e) {
      return false;
    }
  }

  function hasCustomName() {
    return !!(window.ArcadeScores && typeof window.ArcadeScores.hasCustomPlayerName === 'function' && window.ArcadeScores.hasCustomPlayerName());
  }

  function getPlayerName() {
    return (window.ArcadeScores && typeof window.ArcadeScores.getPlayerName === 'function')
      ? window.ArcadeScores.getPlayerName()
      : 'Spieler';
  }

  function updateLocalQuizBoard(gameId, name) {
    try {
      if (window.ArcadeQuizBoard && typeof window.ArcadeQuizBoard.updateLastEntryName === 'function') {
        if (gameId) window.ArcadeQuizBoard.updateLastEntryName(gameId, name);
      }
    } catch (e) {}
  }

  function formatRankBadge(detail, L) {
    if (!detail) return '';
    if (detail.ok === false && detail.dryRun !== true) return L.localOnly;
    if (detail.isGlobalRecord) return L.worldRecord;
    if (Number.isFinite(Number(detail.rank)) && Number(detail.rank) > 0) return L.worldRank(Number(detail.rank));
    return '';
  }

  let _lastDetail = null;
  let _editing = false;
  let _justSaved = false;

  function findInsertAnchor(screenResult) {
    // Insert right before the action buttons container if present
    const directChildren = Array.from(screenResult.children);
    for (let i = directChildren.length - 1; i >= 0; i--) {
      const ch = directChildren[i];
      if (ch.classList && ch.classList.contains(BOX_CLASS)) continue;
      if (ch.tagName === 'DIV' && ch.querySelector('button, a')) {
        return ch;
      }
    }
    return null;
  }

  function mountResultBox(detail) {
    const screenResult = document.getElementById('screen-result');
    if (!screenResult) return;
    if (detail && detail.gameId) {
      _lastDetail = detail;
    }
    const gameId = (_lastDetail && _lastDetail.gameId) || (window.ArcadeScores && window.ArcadeScores.detectGameId && window.ArcadeScores.detectGameId()) || '';
    if (!gameId) return;

    const L = t();
    const custom = hasCustomName();
    const logged = isLoggedIn();
    const showForm = _editing || (!custom && !logged && !_justSaved);

    let box = screenResult.querySelector('.' + BOX_CLASS);
    if (!box) {
      box = document.createElement('div');
      box.className = BOX_CLASS;
      const anchor = findInsertAnchor(screenResult);
      if (anchor) screenResult.insertBefore(box, anchor);
      else screenResult.appendChild(box);
    }

    const rankText = formatRankBadge(_lastDetail, L);
    const rankHtml = rankText
      ? `<span class="arcade-guest-rank${_lastDetail && _lastDetail.isGlobalRecord ? ' is-record' : ''}">${esc(rankText)}</span>`
      : '';

    if (showForm) {
      const prefill = custom ? getPlayerName() : '';
      box.classList.remove('is-saved');
      box.innerHTML = `
        <div class="arcade-guest-head">
          <strong class="arcade-guest-title">${esc(L.title)}</strong>
          ${rankHtml}
        </div>
        <p class="arcade-guest-hint">${esc(L.hint)}</p>
        <form class="arcade-guest-form" novalidate>
          <input type="text" class="arcade-name-input arcade-guest-input" maxlength="24" autocomplete="nickname"
                 placeholder="${esc(L.placeholder)}" value="${esc(prefill)}" aria-label="${esc(L.placeholder)}">
          <button type="submit" class="primary-btn arcade-guest-submit">${esc(L.saveBtn)}</button>
          ${_editing ? `<button type="button" class="secondary-btn arcade-guest-cancel">${esc(L.cancelBtn)}</button>` : ''}
        </form>
        <div class="arcade-guest-error" aria-live="polite"></div>
        <div class="arcade-guest-foot">
          <button type="button" class="arcade-guest-link arcade-guest-open-board">${esc(L.boardBtn)} →</button>
        </div>
      `;

      const form = box.querySelector('form');
      const input = box.querySelector('.arcade-guest-input');
      const submitBtn = box.querySelector('.arcade-guest-submit');
      const errEl = box.querySelector('.arcade-guest-error');
      const cancelBtn = box.querySelector('.arcade-guest-cancel');
      const boardBtn = box.querySelector('.arcade-guest-open-board');

      if (input) {
        input.addEventListener('keydown', (e) => {
          e.stopPropagation();
          if (e.key === 'Escape' && _editing) {
            _editing = false;
            mountResultBox(_lastDetail);
          }
        });
      }

      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          _editing = false;
          mountResultBox(_lastDetail);
        });
      }

      if (boardBtn) {
        boardBtn.addEventListener('click', () => {
          if (window.ArcadeScores && typeof window.ArcadeScores.openLeaderboardModal === 'function') {
            window.ArcadeScores.openLeaderboardModal(gameId);
          }
        });
      }

      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const raw = input ? input.value.trim() : '';
          if (!raw) {
            if (errEl) errEl.textContent = L.emptyErr;
            if (input) input.focus();
            return;
          }
          if (errEl) errEl.textContent = '';
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = L.savingBtn;
          }
          updateLocalQuizBoard(gameId, raw);
          if (window.ArcadeScores && typeof window.ArcadeScores.setPlayerName === 'function') {
            window.ArcadeScores.setPlayerName(raw, {
              gameId,
              onSave: () => {
                _editing = false;
                _justSaved = true;
                mountResultBox(_lastDetail);
              }
            });
          } else {
            _editing = false;
            _justSaved = true;
            mountResultBox(_lastDetail);
          }
        });
      }
    } else {
      const currentName = getPlayerName();
      const noteHtml = !logged ? ` <span class="arcade-guest-note">(${esc(L.savedNote)})</span>` : '';
      box.classList.add('is-saved');
      box.innerHTML = `
        <div class="arcade-guest-saved-row">
          <div class="arcade-guest-saved-text">
            <span>✅ ${esc(L.savedPrefix)} <strong>${esc(currentName)}</strong>${noteHtml}</span>
            ${rankHtml}
          </div>
          <div class="arcade-guest-saved-actions">
            <button type="button" class="arcade-toast-btn arcade-guest-edit">${esc(L.changeBtn)}</button>
            <button type="button" class="arcade-toast-btn arcade-guest-open-board">${esc(L.boardBtn)}</button>
          </div>
        </div>
      `;
      const editBtn = box.querySelector('.arcade-guest-edit');
      const boardBtn = box.querySelector('.arcade-guest-open-board');
      if (editBtn) {
        editBtn.addEventListener('click', () => {
          _editing = true;
          mountResultBox(_lastDetail);
          const inp = box.querySelector('.arcade-guest-input');
          if (inp) { inp.focus(); inp.select(); }
        });
      }
      if (boardBtn) {
        boardBtn.addEventListener('click', () => {
          if (window.ArcadeScores && typeof window.ArcadeScores.openLeaderboardModal === 'function') {
            window.ArcadeScores.openLeaderboardModal(gameId);
          }
        });
      }
    }
  }

  function renderModalGuestBar(container, gameId, onSaved) {
    if (!container) return;
    const L = t();
    const custom = hasCustomName();
    const logged = isLoggedIn();
    const hasRecent = !!(window.ArcadeScores && typeof window.ArcadeScores.hasRecentSubmission === 'function' && window.ArcadeScores.hasRecentSubmission(gameId));

    // Show prominent inline bar when player has no custom name yet or is unauthenticated with a recent run
    if (logged || (custom && !hasRecent)) {
      container.innerHTML = '';
      container.style.display = 'none';
      return;
    }

    container.style.display = '';
    const prefill = custom ? getPlayerName() : '';
    container.innerHTML = `
      <div class="arcade-guest-modal-hint">${esc(L.modalHint)}</div>
      <form class="arcade-guest-form arcade-guest-modal-form" novalidate>
        <input type="text" class="arcade-name-input arcade-guest-input" maxlength="24" autocomplete="nickname"
               placeholder="${esc(L.placeholder)}" value="${esc(prefill)}" aria-label="${esc(L.placeholder)}">
        <button type="submit" class="primary-btn arcade-guest-submit">${esc(L.modalBtn)}</button>
      </form>
    `;
    const form = container.querySelector('form');
    const input = container.querySelector('.arcade-guest-input');
    const btn = container.querySelector('.arcade-guest-submit');
    if (input) {
      input.addEventListener('keydown', (e) => e.stopPropagation());
    }
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const raw = input ? input.value.trim() : '';
        if (!raw) {
          if (input) input.focus();
          return;
        }
        if (btn) {
          btn.disabled = true;
          btn.textContent = L.savingBtn;
        }
        updateLocalQuizBoard(gameId, raw);
        if (window.ArcadeScores && typeof window.ArcadeScores.setPlayerName === 'function') {
          window.ArcadeScores.setPlayerName(raw, {
            gameId,
            onSave: () => {
              if (btn) {
                btn.disabled = false;
                btn.textContent = L.modalBtn;
              }
              if (typeof onSaved === 'function') onSaved(raw);
            }
          });
        } else if (typeof onSaved === 'function') {
          onSaved(raw);
        }
      });
    }
  }

  function observeQuizResultScreen() {
    const screenResult = document.getElementById('screen-result');
    if (!screenResult || typeof MutationObserver !== 'function') return;
    const checkVisible = () => {
      if (!screenResult.classList.contains('hidden')) {
        mountResultBox(_lastDetail);
      }
    };
    const obs = new MutationObserver(checkVisible);
    obs.observe(screenResult, { attributes: true, attributeFilter: ['class'] });
    checkVisible();
  }

  window.addEventListener('arcade:score-submitted', (e) => {
    const detail = e && e.detail;
    if (!detail) return;
    // Reset edit state when a fresh round finishes
    if (!_lastDetail || _lastDetail.runId !== detail.runId) {
      _justSaved = false;
      _editing = false;
    }
    _lastDetail = detail;
    mountResultBox(detail);
  });

  window.addEventListener('arcade:player-changed', () => {
    if (document.getElementById('screen-result') && !document.getElementById('screen-result').classList.contains('hidden')) {
      mountResultBox(_lastDetail);
    }
  });

  window.addEventListener('arcade:langchange', () => {
    if (document.getElementById('screen-result') && !document.getElementById('screen-result').classList.contains('hidden')) {
      mountResultBox(_lastDetail);
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeQuizResultScreen);
  } else {
    observeQuizResultScreen();
  }

  window.ArcadeGuestEntry = {
    mountResultBox,
    renderModalGuestBar
  };
})();
