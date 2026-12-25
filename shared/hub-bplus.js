// HunterJoe Arcade · Startseite Hub-Logik (Konzept B+)
// Dynamische 3D-Hero-Bühne, 3 Portal-Säulen, Direktstart-Leiste & Quiz-Schnellsuche.
(function () {
  'use strict';

  const EXPLAINERS = window.ARCADE_EXPLAINERS?.items || [];
  const GAMES = window.ARCADE_GAMES?.items || [];
  const QUIZ_CATALOG = window.ARCADE_QUIZZES || {};
  const QUIZZES = (QUIZ_CATALOG.items || []).filter(q => !q.hidden && !q.unlisted);
  const HIDDEN_QUIZZES = QUIZ_CATALOG.hiddenItems || [];
  const QUIZ_CATEGORIES = QUIZ_CATALOG.categories || [{ id: 'all', label: 'Alle Quizze' }];
  const POOL_TOTAL = QUIZ_CATALOG.poolTotal || 3021;

  const SPOTLIGHT_IDS = ['nimitz_carrier', 'f14_tomcat', 'big_boy'];
  const QUICK_LAUNCH_SPECS = [
    { kind: 'game', id: 'eroadtrip', fallbackSub: 'E-Auto-Strategie · 3 Level' },
    { kind: 'game', id: 'podracer', fallbackSub: '3D-Canyon-Racing' },
    { kind: 'quiz', id: 'quiz_pferde', fallbackSub: '375 Fragen · 5 Welten' },
    { kind: 'quiz', id: 'quiz_fussball', fallbackSub: '375 Fragen · 6 Bereiche' }
  ];

  const state = {
    domain: 'all',
    spotlightIndex: 0,
    quizCat: 'all',
    quizQuery: ''
  };

  const elMute = document.getElementById('btn-mute');
  const elSpotlight = document.getElementById('hub-spotlight');
  const elPillars = document.getElementById('hub-pillars-grid');
  const elQuickGrid = document.getElementById('hub-quick-grid');
  const elQuizChips = document.getElementById('hub-quiz-chips');
  const elQuizSearch = document.getElementById('hub-quiz-search');
  const elQuizResults = document.getElementById('hub-quiz-results');
  const elQuizCountNote = document.getElementById('hub-quiz-count-note');
  const elSecSpotlight = document.getElementById('sec-spotlight');
  const elSecPillars = document.getElementById('sec-hub');
  const elSecQuick = document.getElementById('sec-quick');
  const elSecQuizFinder = document.getElementById('sec-quiz-finder');
  const elSecFeedback = document.getElementById('sec-feedback');

  function esc(str) {
    return window.ArcadeCatalogUI ? window.ArcadeCatalogUI.escapeHtml(str) : String(str || '');
  }

  function stripTags(str) {
    return String(str || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
  }

  function icon(name, size) {
    return window.ArcadeIcons ? window.ArcadeIcons.svg(name, { size: size || 16 }) : '';
  }

  function clickSound() {
    if (window.ArcadeAudio) ArcadeAudio.click();
  }

  function getSpotlightItems() {
    const picked = SPOTLIGHT_IDS
      .map(id => EXPLAINERS.find(e => e.id === id))
      .filter(Boolean);
    return picked.length >= 2 ? picked : EXPLAINERS.slice(0, 3);
  }

  function shortSwitchLabel(item) {
    if (item.id === 'nimitz_carrier') return 'USS Nimitz';
    if (item.id === 'f14_tomcat') return 'F-14D Tomcat';
    if (item.id === 'big_boy') return 'Big Boy 4014';
    return stripTags(item.title).split(' ').slice(0, 2).join(' ');
  }

  function groupUpdateState(list) {
    const unread = list.filter(item => (window.ArcadeUpdates?.badgeHtml(item.id) || '').includes('arcade-update-dot'));
    const active = list.filter(item => Boolean(window.ArcadeUpdates?.badgeHtml(item.id)));
    return { hasUnread: unread.length > 0, hasUpdate: active.length > 0 };
  }

  function groupFeedbackTotal(list) {
    if (!window.ArcadeFeedback) return 0;
    return list.reduce((sum, item) => sum + ArcadeFeedback.getCountsForTarget(item.id).total, 0);
  }

  function updateHeaderStats() {
    const totalMods = EXPLAINERS.length + GAMES.length + QUIZZES.length;
    const setHtml = (id, html) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };

    setHtml('tab-all', `${icon('layout-grid', 15)}<span>Übersicht</span> <span class="nav-num">${totalMods}</span>`);
    setHtml('tab-explainers', `${icon('box', 15)}<span>3D-Explainer</span> <span class="nav-num">${EXPLAINERS.length}</span>`);
    setHtml('tab-games', `${icon('gamepad-2', 15)}<span>Games</span> <span class="nav-num">${GAMES.length}</span>`);
    setHtml('tab-quizzes', `${icon('brain', 15)}<span>Quiz-Welten</span> <span class="nav-num">${QUIZZES.length}</span>`);
    setHtml('tab-feedback', `${icon('message-square', 15)}<span>Wünsche</span>`);

    setHtml('sec-hub-heading', `${icon('compass', 19)}<span>Bereiche entdecken</span> <span class="section-count">${EXPLAINERS.length} 3D · ${GAMES.length} Games · ${QUIZZES.length} Quizze</span>`);
    setHtml('sec-feedback-heading', `${icon('message-square', 19)}<span>Wünsche, Bugs &amp; Antworten</span> <span class="section-count">Community-Board</span>`);

    if (window.ArcadeFeedback) {
      const fbCnt = ArcadeFeedback.getCountsForTarget('all');
      const elFbCnt = document.getElementById('hub-fb-count');
      if (elFbCnt) elFbCnt.textContent = fbCnt.total;
    }
  }

  function renderSpotlight() {
    if (!elSpotlight) return;
    const items = getSpotlightItems();
    if (!items.length) return;
    if (state.spotlightIndex >= items.length) state.spotlightIndex = 0;

    const item = items[state.spotlightIndex];
    const updateBadge = window.ArcadeUpdates?.badgeHtml(item.id) || '';
    const ctaText = stripTags(item.cta || '3D-Modell öffnen').replace(/\s*→\s*$/, '');
    const specs = Array.isArray(item.specs) ? item.specs.slice(0, 3) : [];

    const switchBtns = items.map((entry, idx) => `
      <button type="button" class="spotlight-switch-btn${idx === state.spotlightIndex ? ' active' : ''}" data-spot-idx="${idx}" aria-pressed="${idx === state.spotlightIndex ? 'true' : 'false'}">
        ${esc(shortSwitchLabel(entry))}
      </button>
    `).join('');

    elSpotlight.innerHTML = `
      <div class="spotlight-media">
        <img src="${esc(item.preview)}" alt="${esc(item.previewAlt || stripTags(item.title))}" />
        <div class="spotlight-scrim" aria-hidden="true"></div>
        <div class="spotlight-top-meta">
          <span class="spotlight-live-pill">${icon('box', 13)}<span>Echtzeit-WebGL · ${esc(item.categoryLabel || '3D-Explainer')}</span></span>
          ${updateBadge}
        </div>
        <div class="spotlight-switcher" role="group" aria-label="3D-Highlight wechseln">
          ${switchBtns}
        </div>
      </div>
      <div class="spotlight-body">
        <div>
          <span class="spotlight-eyebrow">${icon('sparkles', 13)}<span>Highlight · 3D-Technik-Explainer</span></span>
          <h2 class="spotlight-title">${esc(stripTags(item.title))}</h2>
          ${item.subtitle ? `<p class="spotlight-sub">${esc(stripTags(item.subtitle))}</p>` : ''}
          <p class="spotlight-desc">${esc(stripTags(item.desc))}</p>
          ${specs.length ? `<div class="spotlight-specs">${specs.map(s => `<span class="hub-spec-chip">${esc(s)}</span>`).join('')}</div>` : ''}
        </div>
        <div class="spotlight-actions">
          <a class="hub-btn-primary" href="${esc(item.href)}"><span>${esc(ctaText)}</span>${icon('arrow-right', 15)}</a>
          <a class="hub-btn-secondary" href="./explainers.html"><span>Alle ${EXPLAINERS.length} Explainer</span></a>
        </div>
      </div>
    `;
  }

  function buildPillarCard(cfg) {
    const a = document.createElement('a');
    a.href = cfg.href;
    a.className = `pillar-card ${cfg.variant}`;
    a.innerHTML = `
      <div class="pillar-media">
        <img src="${esc(cfg.preview)}" alt="${esc(cfg.previewAlt)}" loading="lazy" />
        <div class="pillar-media-scrim" aria-hidden="true"></div>
        <div class="pillar-media-foot">
          <span class="pillar-count-label">${icon(cfg.iconName, 14)}<span>${esc(cfg.countLabel)}</span></span>
          ${cfg.hasUpdate ? `<span class="pillar-update-pill">${cfg.hasUnread ? '<span class="pillar-update-dot" aria-hidden="true"></span>' : ''}<span>Update</span></span>` : ''}
        </div>
      </div>
      <div class="pillar-body">
        <h3 class="pillar-title">${esc(cfg.title)}</h3>
        <p class="pillar-highlight">${esc(cfg.highlight)}</p>
        <p class="pillar-desc">${esc(cfg.desc)}</p>
        <div class="pillar-footer">
          <span class="pillar-cta-text">${esc(cfg.cta)}</span>
          <div class="pillar-footer-right">
            <button type="button" class="fb-reply-toggle card-fb-trigger" data-fb-target="all" title="${esc(cfg.fbTitle)}" style="padding:5px 8px;font-size:11.5px;">
              ${icon('message-square', 13)}${cfg.fbTotal > 0 ? `<span class="font-tech">${cfg.fbTotal}</span>` : ''}
            </button>
            <span class="pillar-arrow" aria-hidden="true">${icon('arrow-right', 15)}</span>
          </div>
        </div>
      </div>
    `;
    a.addEventListener('click', (e) => {
      const fbBtn = e.target.closest('.card-fb-trigger');
      if (fbBtn) {
        e.preventDefault();
        e.stopPropagation();
        clickSound();
        if (window.ArcadeFeedback) ArcadeFeedback.openModal('all');
        return;
      }
      clickSound();
    });
    return a;
  }

  function renderPillars() {
    if (!elPillars) return;
    const expState = groupUpdateState(EXPLAINERS);
    const gameState = groupUpdateState(GAMES);
    const quizState = groupUpdateState(QUIZZES);

    const expHero = EXPLAINERS.find(e => e.id === 'combustion_engine') || EXPLAINERS[0];
    const gameHero = GAMES.find(g => g.id === 'podracer') || GAMES[0];
    const quizHero = QUIZZES.find(q => q.id === 'quiz_fussball') || QUIZZES[0];

    elPillars.innerHTML = '';
    elPillars.appendChild(buildPillarCard({
      href: './explainers.html',
      variant: 'explainers',
      iconName: 'box',
      preview: expHero?.preview || './shared/explainer-previews/combustion-engine.webp',
      previewAlt: expHero?.previewAlt || '3D-Technik-Explainer Vorschau',
      countLabel: `${EXPLAINERS.length} 3D-Modelle`,
      hasUpdate: expState.hasUpdate,
      hasUnread: expState.hasUnread,
      title: '3D-Technik-Explainer',
      highlight: 'Cutaway · X-Ray · Echtzeit-Physik & Touren',
      desc: 'USS Nimitz (CVN-68), F-14D Super Tomcat, Big Boy 4014, Verbrennungsmotor (R4–W16), Windkraftanlage, PistenBully 800 W & 2-Etagen-Funitel.',
      cta: `Alle ${EXPLAINERS.length} Modelle öffnen`,
      fbTitle: 'Wünsche & Ideen für 3D-Explainer öffnen',
      fbTotal: groupFeedbackTotal(EXPLAINERS)
    }));

    elPillars.appendChild(buildPillarCard({
      href: './games.html',
      variant: 'games',
      iconName: 'gamepad-2',
      preview: gameHero?.preview || './shared/game-previews/podracer.webp',
      previewAlt: 'Browser-Games Vorschau',
      countLabel: `${GAMES.length} Spiele`,
      hasUpdate: gameState.hasUpdate,
      hasUnread: gameState.hasUnread,
      title: 'Browser-Games',
      highlight: 'Globale Bestenlisten · Desktop & Mobil',
      desc: 'Canyon Podracer 3D, e-Roadtrip: Pixel Europe, Bastion Tower Defense, 3D Spider Solitär, Minesweeper 3D, 2048 Prism & HexaPrism.',
      cta: `Alle ${GAMES.length} Spiele starten`,
      fbTitle: 'Wünsche & Ideen für Games öffnen',
      fbTotal: groupFeedbackTotal(GAMES)
    }));

    elPillars.appendChild(buildPillarCard({
      href: './quizzes.html',
      variant: 'quizzes',
      iconName: 'brain',
      preview: quizHero?.preview || './shared/quiz-previews/quiz_fussball.webp',
      previewAlt: 'Quiz-Welten Vorschau',
      countLabel: `${QUIZZES.length} Quizze · ${POOL_TOTAL.toLocaleString('de-DE')} Fragen`,
      hasUpdate: quizState.hasUpdate,
      hasUnread: quizState.hasUnread,
      title: 'Quiz-Welten',
      highlight: 'Themen- & Foto-Quizze · Entspannt & Timer',
      desc: 'Fußball XXL, Pferde XXL, Formel 1, KI, Luftfahrt, Schweizer Züge, ETFs, Bitcoin, Geschichte und Natur – direkt ohne App spielbar.',
      cta: `Alle ${QUIZZES.length} Arenen entdecken`,
      fbTitle: 'Wünsche & Ideen für Quizze öffnen',
      fbTotal: groupFeedbackTotal(QUIZZES)
    }));
  }

  function renderQuickLaunch() {
    if (!elQuickGrid) return;
    const resolved = QUICK_LAUNCH_SPECS.map(spec => {
      const pool = spec.kind === 'game' ? GAMES : (spec.kind === 'explainer' ? EXPLAINERS : QUIZZES);
      const item = pool.find(entry => entry.id === spec.id);
      if (!item) return null;
      const best = spec.kind === 'game' && window.ArcadeCatalogUI
        ? ArcadeCatalogUI.readItemBest(item.id)
        : null;
      return {
        href: item.href,
        preview: item.preview,
        title: stripTags(item.shortLabel || item.title),
        fullTitle: stripTags(item.title),
        sub: best || spec.fallbackSub
      };
    }).filter(Boolean);

    elQuickGrid.innerHTML = resolved.map(item => `
      <a class="quick-item" href="${esc(item.href)}" title="${esc(item.fullTitle)}">
        <div class="quick-thumb">
          <img src="${esc(item.preview)}" alt="${esc(item.fullTitle)}" loading="lazy" />
        </div>
        <div class="quick-meta">
          <div class="quick-title">${esc(item.fullTitle)}</div>
          <div class="quick-sub">${esc(item.sub)}</div>
        </div>
      </a>
    `).join('');
  }

  function renderQuizChips() {
    if (!elQuizChips) return;
    elQuizChips.innerHTML = QUIZ_CATEGORIES.map(cat => `
      <button type="button" class="quiz-chip${state.quizCat === cat.id ? ' active' : ''}" data-qcat="${esc(cat.id)}">
        ${esc(cat.label)}
      </button>
    `).join('');
  }

  function renderQuizFinder() {
    if (!elQuizResults) return;
    const q = state.quizQuery.trim().toLowerCase();
    const matches = QUIZZES.filter(item => {
      const catOk = state.quizCat === 'all' || item.cat === state.quizCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${stripTags(item.title)} ${stripTags(item.shortLabel)} ${stripTags(item.catLabel)} ${stripTags(item.desc)}`.toLowerCase();
      return hay.includes(q);
    });

    const limit = q ? 9 : 6;
    const visible = matches.slice(0, limit);

    if (elQuizCountNote) {
      elQuizCountNote.textContent = q || state.quizCat !== 'all'
        ? `${matches.length} von ${QUIZZES.length} Quizzen`
        : `${QUIZZES.length} Quizze · ${POOL_TOTAL.toLocaleString('de-DE')} Fragen`;
    }

    if (!visible.length) {
      elQuizResults.innerHTML = `<div class="quiz-empty-state">Kein Quiz für „${esc(state.quizQuery)}“ gefunden. <a href="./quizzes.html" style="color:var(--accent-gold);font-weight:600;">Alle ${QUIZZES.length} Quizze öffnen</a></div>`;
      return;
    }

    elQuizResults.innerHTML = visible.map(item => `
      <a class="quiz-row-link" href="${esc(item.href)}">
        <div class="quiz-row-thumb">
          <img src="${esc(item.preview)}" alt="${esc(stripTags(item.title))}" loading="lazy" />
        </div>
        <div class="quiz-row-info">
          <div class="quiz-row-title">${esc(stripTags(item.title))}</div>
          <div class="quiz-row-sub">${esc(stripTags(item.catLabel || (item.isPhoto ? 'Foto-Quiz' : 'Themen-Quiz')))}</div>
        </div>
        <span class="quiz-row-arrow" aria-hidden="true">${icon('arrow-right', 14)}</span>
      </a>
    `).join('');
  }

  function renderHiddenQuizzesNotice() {
    const isAdmin = window.ArcadeCatalogUI && ArcadeCatalogUI.isCurrentUserAdmin();
    const existingSec = document.getElementById('sec-hidden-quizzes');
    if (!isAdmin || HIDDEN_QUIZZES.length === 0) {
      if (existingSec) existingSec.remove();
      return;
    }
    let sec = existingSec;
    if (!sec) {
      sec = document.createElement('section');
      sec.className = 'section-block';
      sec.id = 'sec-hidden-quizzes';
      sec.innerHTML = `
        <div class="section-head">
          <h2>
            ${icon('lock', 18)}
            <span>Versteckte Quizze</span>
            <span class="fb-role-badge admin" style="font-size:11.5px;padding:3px 8px;">${icon('shield', 12)} Admin</span>
            <span class="section-count" id="sec-hidden-quiz-count"></span>
          </h2>
        </div>
        <div class="games-grid" id="hidden-quizzes-grid"></div>
      `;
      if (elSecQuizFinder) elSecQuizFinder.insertAdjacentElement('afterend', sec);
    }
    const countEl = sec.querySelector('#sec-hidden-quiz-count');
    if (countEl) {
      countEl.textContent = `${HIDDEN_QUIZZES.length} ${HIDDEN_QUIZZES.length === 1 ? 'verstecktes Quiz' : 'versteckte Quizze'}`;
    }
    const gridEl = sec.querySelector('#hidden-quizzes-grid');
    if (gridEl) {
      gridEl.innerHTML = '';
      HIDDEN_QUIZZES.forEach(item => {
        const card = ArcadeCatalogUI.buildCard(item);
        gridEl.appendChild(card);
      });
    }
    sec.classList.toggle('hidden', state.domain === 'feedback');
  }

  function syncDomainVisibility() {
    const feedbackOnly = state.domain === 'feedback';
    if (elSecSpotlight) elSecSpotlight.classList.toggle('hidden', feedbackOnly);
    if (elSecPillars) elSecPillars.classList.toggle('hidden', feedbackOnly);
    if (elSecQuick) elSecQuick.classList.toggle('hidden', feedbackOnly);
    if (elSecQuizFinder) elSecQuizFinder.classList.toggle('hidden', feedbackOnly);
    if (elSecFeedback) elSecFeedback.classList.toggle('hidden', false);
    const hiddenSec = document.getElementById('sec-hidden-quizzes');
    if (hiddenSec) hiddenSec.classList.toggle('hidden', feedbackOnly);
  }

  function renderAll() {
    updateHeaderStats();
    renderSpotlight();
    renderPillars();
    renderQuickLaunch();
    renderQuizChips();
    renderQuizFinder();
    renderHiddenQuizzesNotice();
    syncDomainVisibility();
  }

  // Event wiring
  if (elMute && window.ArcadeAudio) {
    ArcadeAudio.syncButton(elMute);
    elMute.addEventListener('click', () => ArcadeAudio.toggleMute(elMute));
  }

  if (elSpotlight) {
    elSpotlight.addEventListener('click', (e) => {
      const updateBtn = e.target.closest('.arcade-update-badge');
      if (updateBtn) {
        e.preventDefault();
        e.stopPropagation();
        clickSound();
        const items = getSpotlightItems();
        const current = items[state.spotlightIndex];
        if (current && window.ArcadeUpdates) ArcadeUpdates.openChangelog(current.id, updateBtn);
        return;
      }
      const sw = e.target.closest('.spotlight-switch-btn');
      if (sw) {
        const idx = Number(sw.dataset.spotIdx);
        if (Number.isFinite(idx) && idx !== state.spotlightIndex) {
          state.spotlightIndex = idx;
          clickSound();
          renderSpotlight();
        }
      }
    });
  }

  if (elQuizChips) {
    elQuizChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-chip');
      if (!btn) return;
      state.quizCat = btn.dataset.qcat || 'all';
      clickSound();
      renderQuizChips();
      renderQuizFinder();
    });
  }

  if (elQuizSearch) {
    elQuizSearch.addEventListener('input', () => {
      state.quizQuery = elQuizSearch.value || '';
      renderQuizFinder();
    });
    elQuizSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && elQuizSearch.value) {
        elQuizSearch.value = '';
        state.quizQuery = '';
        renderQuizFinder();
      }
    });
  }

  const elDomainTabs = document.getElementById('domain-tabs');
  if (elDomainTabs) {
    elDomainTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('button.domain-tab');
      if (!btn) return;
      state.domain = btn.dataset.domain || 'all';
      document.querySelectorAll('#domain-tabs button.domain-tab').forEach(b => {
        b.classList.toggle('active', b === btn);
      });
      clickSound();
      syncDomainVisibility();
      if (state.domain === 'feedback' && elSecFeedback) {
        elSecFeedback.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  const elPlayerBtn = document.getElementById('btn-arcade-player');
  if (elPlayerBtn) {
    elPlayerBtn.addEventListener('click', () => {
      clickSound();
      if (window.ArcadeScores) ArcadeScores.openPlayerNameModal();
    });
  }
  const elLbBtn = document.getElementById('btn-hub-leaderboard');
  if (elLbBtn) {
    elLbBtn.addEventListener('click', () => {
      clickSound();
      if (window.ArcadeScores) ArcadeScores.openLeaderboardModal('minesweeper');
    });
  }
  const elFbBtn = document.getElementById('btn-hub-feedback');
  if (elFbBtn) {
    elFbBtn.addEventListener('click', () => {
      clickSound();
      if (window.ArcadeFeedback) ArcadeFeedback.openModal('all');
    });
  }

  const hubFbBoardEl = document.getElementById('hub-feedback-board');
  if (window.ArcadeFeedback && hubFbBoardEl) {
    ArcadeFeedback.mountBoard(hubFbBoardEl, { initialTarget: 'all' });
  }

  const refreshEvents = ['arcade:scores-updated', 'arcade:feedback-synced', 'arcade:auth-changed'];
  refreshEvents.forEach(evt => window.addEventListener(evt, renderAll));

  window.addEventListener('arcade:feedback-updated', () => {
    renderAll();
    if (hubFbBoardEl && typeof hubFbBoardEl._arcadeRefreshBoard === 'function') {
      hubFbBoardEl._arcadeRefreshBoard();
    }
  });
  window.addEventListener('storage', (e) => {
    if (!e.key || e.key === 'arcade_auth_user_v1' || e.key === 'arcade_scores_v1') {
      renderAll();
    }
  });

  renderAll();
})();
