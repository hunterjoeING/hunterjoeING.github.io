// HunterJoe Arcade · Startseite Hub-Logik (Option A: Klare 3-Welten-Hierarchie ohne Doppelungen)
// 3 Portal-Säulen oben, 1 gemischter Highlights-&-Direktstart-Block, globale Schnellsuche über alle Inhalte.
(function () {
  'use strict';

  const EXPLAINERS = window.ARCADE_EXPLAINERS?.items || [];
  const GAMES = window.ARCADE_GAMES?.items || [];
  const QUIZ_CATALOG = window.ARCADE_QUIZZES || {};
  const QUIZZES = (QUIZ_CATALOG.items || []).filter(q => !q.hidden && !q.unlisted);
  const HIDDEN_QUIZZES = QUIZ_CATALOG.hiddenItems || [];
  const POOL_TOTAL = QUIZ_CATALOG.poolTotal || 3021;

  // 6 kuratierte Highlights (2 pro Welt) ohne Bild-Doppelung zu den 3 Bereichskarten
  const HIGHLIGHT_SPECS = [
    { kind: 'explainer', id: 'nimitz_carrier', fallbackSub: '333 m Träger · Landung & CIWS' },
    { kind: 'explainer', id: 'f14_tomcat', fallbackSub: 'Schwenkflügel · Fox-3 & F110' },
    { kind: 'game', id: 'eroadtrip', fallbackSub: 'E-Auto-Strategie · 3 Level' },
    { kind: 'game', id: 'tower', fallbackSub: '3D-Tower-Defense · 20 Wellen' },
    { kind: 'quiz', id: 'quiz_pferde', fallbackSub: '375 Fragen · 5 Welten' },
    { kind: 'quiz', id: 'quiz_f1', fallbackSub: '75 Fragen · 5 Welten' }
  ];

  const SEARCH_CHIPS = [
    { id: 'aviation', label: 'Luftfahrt' },
    { id: 'tech3d', label: '3D & Technik' },
    { id: 'sport', label: 'Sport & Pferde' },
    { id: 'action_strategy', label: 'Action & Strategie' },
    { id: 'finance_history', label: 'Finanzen & Geschichte' },
    { id: 'photo', label: 'Foto-Quizze' }
  ];

  const state = {
    searchChip: null,
    searchQuery: ''
  };

  const elMute = document.getElementById('btn-mute');
  const elPillars = document.getElementById('hub-pillars-grid');
  const elQuickGrid = document.getElementById('hub-quick-grid');
  const elSearchChips = document.getElementById('hub-search-chips');
  const elSearchInput = document.getElementById('hub-global-search');
  const elSearchResults = document.getElementById('hub-search-results');
  const elSearchNote = document.getElementById('hub-search-note');
  const elSearchReset = document.getElementById('hub-search-reset');
  const elSecSearch = document.getElementById('sec-search');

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

  function groupUpdateState(list) {
    const unread = list.filter(item => (window.ArcadeUpdates?.badgeHtml(item.id) || '').includes('arcade-update-dot'));
    const active = list.filter(item => Boolean(window.ArcadeUpdates?.badgeHtml(item.id)));
    return { hasUnread: unread.length > 0, hasUpdate: active.length > 0 };
  }

  const AVIATION_QUIZ_IDS = new Set(['quiz_mil_air', 'quiz_airliners', 'quiz_md11']);

  function buildSearchIndex() {
    const entries = [];
    EXPLAINERS.forEach(item => {
      const title = stripTags(item.title);
      const sub = stripTags(item.subtitle || item.categoryLabel || '3D-Explainer');
      const tags = ['tech3d'];
      if (item.category === 'aviation') tags.push('aviation');
      entries.push({
        kind: 'explainer',
        kindLabel: '3D-Explainer',
        kindShort: '3D',
        id: item.id,
        href: item.href,
        preview: item.preview,
        title,
        sub,
        tags,
        haystack: `${title} ${stripTags(item.fullTitle)} ${sub} ${stripTags(item.desc)} ${(item.chips || []).join(' ')} ${(item.specs || []).join(' ')} 3d explainer`.toLowerCase()
      });
    });
    GAMES.forEach(item => {
      const title = stripTags(item.title);
      const sub = stripTags(item.catLabel || 'Browser-Game');
      const tags = ['action_strategy'];
      if (item.cat === 'logic') tags.push('tech3d');
      entries.push({
        kind: 'game',
        kindLabel: 'Game',
        kindShort: 'Game',
        id: item.id,
        href: item.href,
        preview: item.preview,
        title,
        sub,
        tags,
        haystack: `${title} ${stripTags(item.shortLabel)} ${sub} ${stripTags(item.desc)} game spiel`.toLowerCase()
      });
    });
    QUIZZES.forEach(item => {
      const title = stripTags(item.title);
      const sub = stripTags(item.catLabel || (item.isPhoto ? 'Foto-Quiz' : 'Themen-Quiz'));
      const tags = [];
      if (item.cat === 'sport') tags.push('sport');
      if (item.cat === 'aviation_tech') tags.push('tech3d');
      if (AVIATION_QUIZ_IDS.has(item.id)) tags.push('aviation');
      if (item.cat === 'finance_history') tags.push('finance_history');
      if (item.cat === 'photo' || item.isPhoto) tags.push('photo');
      entries.push({
        kind: 'quiz',
        kindLabel: 'Quiz',
        kindShort: 'Quiz',
        id: item.id,
        href: item.href,
        preview: item.preview,
        title,
        sub,
        tags,
        haystack: `${title} ${stripTags(item.shortLabel)} ${sub} ${stripTags(item.desc)} quiz`.toLowerCase()
      });
    });
    return entries;
  }

  const SEARCH_INDEX = buildSearchIndex();

  function updateHeaderStats() {
    const totalMods = EXPLAINERS.length + GAMES.length + QUIZZES.length;
    const setHtml = (id, html) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    };

    setHtml('tab-all', `${icon('layout-grid', 15)}<span class="tab-long">Übersicht</span><span class="tab-short">Alle</span> <span class="nav-num">${totalMods}</span>`);
    setHtml('tab-explainers', `${icon('box', 15)}<span class="tab-long">3D-Explainer</span><span class="tab-short">3D</span> <span class="nav-num">${EXPLAINERS.length}</span>`);
    setHtml('tab-games', `${icon('gamepad-2', 15)}<span class="tab-long">Games</span><span class="tab-short">Games</span> <span class="nav-num">${GAMES.length}</span>`);
    setHtml('tab-quizzes', `${icon('brain', 15)}<span class="tab-long">Quiz-Welten</span><span class="tab-short">Quizze</span> <span class="nav-num">${QUIZZES.length}</span>`);

    setHtml('sec-hub-heading', `${icon('compass', 19)}<span>Bereiche entdecken</span> <span class="section-count">${EXPLAINERS.length} 3D · ${GAMES.length} Games · ${QUIZZES.length} Quizze</span>`);
    setHtml('sec-feedback-heading', `${icon('message-square', 19)}<span>Wünsche, Bugs &amp; Antworten</span> <span class="section-count">Community-Board</span>`);

    if (window.ArcadeFeedback) {
      const fbCnt = ArcadeFeedback.getCountsForTarget('all');
      const elFbCnt = document.getElementById('hub-fb-count');
      if (elFbCnt) elFbCnt.textContent = fbCnt.total;
    }
  }

  function buildPillarCard(cfg) {
    const a = document.createElement('a');
    a.href = cfg.href;
    a.className = `pillar-card ${cfg.variant}`;
    a.innerHTML = `
      <div class="pillar-media">
        <img src="${esc(cfg.preview)}" alt="${esc(cfg.previewAlt)}" />
        <div class="pillar-media-scrim" aria-hidden="true"></div>
        <div class="pillar-media-foot">
          <span class="pillar-count-label">${icon(cfg.iconName, 14)}<span>${esc(cfg.countLabel)}</span></span>
          ${cfg.hasUpdate ? `<span class="pillar-update-pill">${cfg.hasUnread ? '<span class="pillar-update-dot" aria-hidden="true"></span>' : ''}<span>Update</span></span>` : ''}
        </div>
      </div>
      <div class="pillar-body">
        <div class="pillar-head-row">
          <h3 class="pillar-title">${esc(cfg.title)}</h3>
          <span class="pillar-count-pill-mobile">${esc(cfg.countShort)}</span>
        </div>
        <p class="pillar-highlight">${esc(cfg.highlight)}</p>
        <p class="pillar-desc">${esc(cfg.desc)}</p>
        <div class="pillar-footer">
          <span class="pillar-cta-text">${esc(cfg.cta)}</span>
          <span class="pillar-arrow" aria-hidden="true">${icon('arrow-right', 15)}</span>
        </div>
      </div>
    `;
    a.addEventListener('click', clickSound);
    return a;
  }

  function renderPillars() {
    if (!elPillars) return;
    const expState = groupUpdateState(EXPLAINERS);
    const gameState = groupUpdateState(GAMES);
    const quizState = groupUpdateState(QUIZZES);

    // Bewusst andere Vorschauen als in den 6 Highlights darunter → 0 doppelte Bilder auf der Startseite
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
      countShort: `${EXPLAINERS.length} 3D`,
      hasUpdate: expState.hasUpdate,
      hasUnread: expState.hasUnread,
      title: '3D-Explainer',
      highlight: 'Cutaway · X-Ray · 3D-Physik',
      desc: 'Flugzeugträger, Kampfjet, Dampflok, Verbrennungsmotor, Windkraftanlage, PistenBully & Funitel in 3D.',
      cta: `Alle ${EXPLAINERS.length} Modelle öffnen`
    }));

    elPillars.appendChild(buildPillarCard({
      href: './games.html',
      variant: 'games',
      iconName: 'gamepad-2',
      preview: gameHero?.preview || './shared/game-previews/podracer.webp',
      previewAlt: 'Browser-Games Vorschau',
      countLabel: `${GAMES.length} Spiele`,
      countShort: `${GAMES.length} Games`,
      hasUpdate: gameState.hasUpdate,
      hasUnread: gameState.hasUnread,
      title: 'Browser-Games',
      highlight: 'Bestenlisten · Mobil & Desktop',
      desc: 'Canyon Podracer 3D, e-Roadtrip, Tower Defense, 3D Spider Solitär, Minesweeper 3D & Prism-Puzzles.',
      cta: `Alle ${GAMES.length} Spiele starten`
    }));

    elPillars.appendChild(buildPillarCard({
      href: './quizzes.html',
      variant: 'quizzes',
      iconName: 'brain',
      preview: quizHero?.preview || './shared/quiz-previews/quiz_fussball.webp',
      previewAlt: 'Quiz-Welten Vorschau',
      countLabel: `${QUIZZES.length} Quizze · ${POOL_TOTAL.toLocaleString('de-DE')} Fragen`,
      countShort: `${QUIZZES.length} Quizze`,
      hasUpdate: quizState.hasUpdate,
      hasUnread: quizState.hasUnread,
      title: 'Quiz-Welten',
      highlight: 'Themen- & Foto-Quizze',
      desc: 'Fußball XXL, Pferde XXL, Formel 1, KI, Luftfahrt, Schweizer Züge, ETFs, Bitcoin, Geschichte & Natur.',
      cta: `Alle ${QUIZZES.length} Arenen entdecken`
    }));
  }

  function renderHighlights() {
    if (!elQuickGrid) return;
    const kindMeta = {
      explainer: { label: '3D-Explainer', iconName: 'box' },
      game: { label: 'Game', iconName: 'gamepad-2' },
      quiz: { label: 'Quiz', iconName: 'brain' }
    };

    const resolved = HIGHLIGHT_SPECS.map(spec => {
      const pool = spec.kind === 'game' ? GAMES : (spec.kind === 'explainer' ? EXPLAINERS : QUIZZES);
      const item = pool.find(entry => entry.id === spec.id);
      if (!item) return null;
      const best = spec.kind === 'game' && window.ArcadeCatalogUI
        ? ArcadeCatalogUI.readItemBest(item.id)
        : null;
      return {
        kind: spec.kind,
        kindLabel: kindMeta[spec.kind].label,
        kindIcon: kindMeta[spec.kind].iconName,
        id: item.id,
        href: item.href,
        preview: item.preview,
        title: stripTags(item.title),
        sub: best || spec.fallbackSub,
        updateBadge: window.ArcadeUpdates?.badgeHtml(item.id) || ''
      };
    }).filter(Boolean);

    elQuickGrid.innerHTML = '';
    resolved.forEach(item => {
      const a = document.createElement('a');
      a.className = `highlight-card kind-${item.kind}`;
      a.href = item.href;
      a.innerHTML = `
        <div class="highlight-media">
          <img src="${esc(item.preview)}" alt="${esc(item.title)}" loading="lazy" />
          <div class="highlight-scrim" aria-hidden="true"></div>
          <div class="highlight-badges">
            <span class="highlight-kind-pill">${icon(item.kindIcon, 12)}<span>${esc(item.kindLabel)}</span></span>
            ${item.updateBadge}
          </div>
        </div>
        <div class="highlight-body">
          <div class="highlight-meta-row">
            <span class="highlight-kind-inline">${esc(item.kindLabel)}</span>
          </div>
          <h3 class="highlight-title">${esc(item.title)}</h3>
          <p class="highlight-sub">${esc(item.sub)}</p>
        </div>
        <span class="highlight-arrow" aria-hidden="true">${icon('arrow-right', 15)}</span>
      `;
      a.addEventListener('click', (e) => {
        const updateBtn = e.target.closest('.arcade-update-badge');
        if (updateBtn) {
          e.preventDefault();
          e.stopPropagation();
          clickSound();
          if (window.ArcadeUpdates) ArcadeUpdates.openChangelog(item.id, updateBtn);
          return;
        }
        clickSound();
      });
      elQuickGrid.appendChild(a);
    });
  }

  function renderSearchChips() {
    if (!elSearchChips) return;
    elSearchChips.innerHTML = SEARCH_CHIPS.map(chip => `
      <button type="button" class="quiz-chip${state.searchChip === chip.id ? ' active' : ''}" data-schip="${esc(chip.id)}" aria-pressed="${state.searchChip === chip.id ? 'true' : 'false'}">
        ${esc(chip.label)}
      </button>
    `).join('');
  }

  function renderGlobalSearch() {
    if (!elSearchResults) return;
    const q = state.searchQuery.trim().toLowerCase();
    const hasFilter = Boolean(q || state.searchChip);

    if (elSearchReset) {
      elSearchReset.classList.toggle('hidden', !hasFilter);
    }

    if (!hasFilter) {
      if (elSearchNote) {
        elSearchNote.textContent = `${SEARCH_INDEX.length} Inhalte · 3D, Games & Quizze`;
      }
      elSearchResults.classList.add('hidden');
      elSearchResults.innerHTML = '';
      return;
    }

    const matches = SEARCH_INDEX.filter(entry => {
      if (state.searchChip && !entry.tags.includes(state.searchChip)) return false;
      if (!q) return true;
      return (entry.haystackEn || entry.haystack).includes(q);
    });

    if (elSearchNote) {
      const en = !!(window.ArcadeI18n && window.ArcadeI18n.isEn && window.ArcadeI18n.isEn());
      elSearchNote.textContent = en
        ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} of ${SEARCH_INDEX.length}`
        : `${matches.length} ${matches.length === 1 ? 'Treffer' : 'Treffer'} von ${SEARCH_INDEX.length}`;
    }

    elSearchResults.classList.remove('hidden');

    if (!matches.length) {
      elSearchResults.innerHTML = `<div class="quiz-empty-state">Kein Inhalt für „${esc(state.searchQuery)}“ gefunden.</div>`;
      return;
    }

    elSearchResults.innerHTML = matches.slice(0, 12).map(entry => `
      <a class="quiz-row-link kind-${esc(entry.kind)}" href="${esc(entry.href)}">
        <div class="quiz-row-thumb">
          <img src="${esc(entry.preview)}" alt="${esc(entry.title)}" loading="lazy" />
        </div>
        <div class="quiz-row-info">
          <div class="quiz-row-title-row">
            <span class="search-kind-dot kind-${esc(entry.kind)}">${esc(entry.kindShort)}</span>
            <span class="quiz-row-title">${esc(entry.title)}</span>
          </div>
          <div class="quiz-row-sub">${esc(entry.sub)}</div>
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
      if (elSecSearch) elSecSearch.insertAdjacentElement('afterend', sec);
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
  }

  function renderAll() {
    updateHeaderStats();
    renderPillars();
    renderHighlights();
    renderSearchChips();
    renderGlobalSearch();
    renderHiddenQuizzesNotice();
  }

  // Event wiring
  if (elMute && window.ArcadeAudio) {
    ArcadeAudio.syncButton(elMute);
    elMute.addEventListener('click', () => ArcadeAudio.toggleMute(elMute));
  }

  if (elSearchChips) {
    elSearchChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-chip');
      if (!btn) return;
      const chipId = btn.dataset.schip || null;
      state.searchChip = state.searchChip === chipId ? null : chipId;
      clickSound();
      renderSearchChips();
      renderGlobalSearch();
    });
  }

  if (elSearchInput) {
    elSearchInput.addEventListener('input', () => {
      state.searchQuery = elSearchInput.value || '';
      renderGlobalSearch();
    });
    elSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (elSearchInput.value || state.searchChip)) {
        elSearchInput.value = '';
        state.searchQuery = '';
        state.searchChip = null;
        renderSearchChips();
        renderGlobalSearch();
      }
    });
  }

  if (elSearchReset) {
    elSearchReset.addEventListener('click', () => {
      clickSound();
      if (elSearchInput) elSearchInput.value = '';
      state.searchQuery = '';
      state.searchChip = null;
      renderSearchChips();
      renderGlobalSearch();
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

  const refreshEvents = ['arcade:scores-updated', 'arcade:feedback-synced', 'arcade:auth-changed', 'arcade:releases-seen'];
  refreshEvents.forEach(evt => window.addEventListener(evt, renderAll));
  window.addEventListener('arcade:langchange', () => {
    SEARCH_INDEX.forEach(entry => {
      const tr = window.ArcadeI18n && window.ArcadeI18n.tr ? window.ArcadeI18n.tr : (s => s);
      entry.haystackEn = `${tr(entry.title)} ${tr(entry.sub)} ${entry.haystack}`.toLowerCase();
    });
    renderAll();
    if (window.ArcadeI18n && window.ArcadeI18n.isEn && window.ArcadeI18n.isEn()) {
      window.ArcadeI18n.translateDom();
    }
  });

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
