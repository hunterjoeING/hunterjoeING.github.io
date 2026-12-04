// Gemeinsame Karten- & Bestwert-Helfer für games.html, quizzes.html und den Hub
(function () {
  'use strict';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readItemBest(id) {
    if (!window.ArcadeScores) return null;
    if (id === 'minesweeper') {
      const ms = ArcadeScores.getMinesweeperBest();
      if (!ms) return null;
      const geo = ms.geo || ms.level || 'Klassik';
      return ms.player ? `${ms.player}: ${ms.time}s · ${geo}` : `${ms.time}s · ${geo}`;
    }
    if (id === 'eroadtrip') {
      const levelBests = [];
      for (const level of [1, 2, 3]) {
        const boardId = `eroadtrip_l${level}`;
        const entry = ArcadeScores.getBest(boardId);
        const best = entry?.isGlobal
          ? { playerName: entry.playerName, score: entry.best }
          : ArcadeScores.getSummaryCache()?.games?.[boardId]?.best;
        if (best) levelBests.push(`L${level}: ${best.playerName || 'Spieler'} ${best.score}`);
      }
      return levelBests.join(' · ') || null;
    }
    const entry = ArcadeScores.getBest(id);
    if (!entry) return null;
    return entry.playerName ? `${entry.playerName}: ${entry.label}` : entry.label;
  }

  function buildCard(item) {
    const best = item.noHighscore ? null : readItemBest(item.id);
    const fbCounts = window.ArcadeFeedback ? ArcadeFeedback.getCountsForTarget(item.id) : { total: 0 };
    const a = document.createElement('a');
    a.href = item.href;
    a.className = 'cat-card' + (item.featured ? ' featured' : '');
    a.style.setProperty('--card-accent', item.accent || '#2563eb');
    a.style.setProperty('--card-glow', item.glow || 'rgba(37, 99, 235, 0.25)');

    const footerLeft = item.noHighscore
      ? `<span class="cat-card-best note-info">${escapeHtml(item.footerNote || '☕ Ohne Zeitdruck · Ohne Highscore')}</span>`
      : `<span class="cat-card-best ${best ? '' : 'empty'}">${best ? '🏆 ' + escapeHtml(best) : 'Noch kein globaler Rekord'}</span>`;

    a.innerHTML = `
      <div class="cat-card-top">
        <div class="cat-icon-box">${item.icon || ''}</div>
        <div class="cat-card-badges">
          <span class="cat-badge-cat">${item.catLabel || ''}</span>
          ${item.badge ? `<span class="cat-badge-new">${item.badge}</span>` : ''}
          ${window.ArcadeUpdates?.badgeHtml(item.id) || ''}
        </div>
      </div>
      <h3 class="cat-card-title">${item.title}</h3>
      <p class="cat-card-desc">${item.desc}</p>
      <div class="cat-card-footer">
        ${footerLeft}
        <div class="cat-card-actions">
          <button type="button" class="fb-reply-toggle card-fb-trigger" data-fb-target="${escapeHtml(item.id)}" title="Verbesserungswünsche &amp; Bugs zu diesem Modul öffnen">💬${fbCounts.total > 0 ? ' ' + fbCounts.total : ''}</button>
          <span class="cat-play-cta">${item.cta || 'Starten →'}</span>
        </div>
      </div>
    `;

    a.addEventListener('click', (e) => {
      const updateBtn = e.target.closest('.arcade-update-badge');
      if (updateBtn) {
        e.preventDefault();
        e.stopPropagation();
        if (window.ArcadeAudio) ArcadeAudio.click();
        if (window.ArcadeUpdates) ArcadeUpdates.openChangelog(item.id, updateBtn);
        return;
      }
      const fbBtn = e.target.closest('.card-fb-trigger');
      if (fbBtn) {
        e.preventDefault();
        e.stopPropagation();
        if (window.ArcadeAudio) ArcadeAudio.click();
        if (window.ArcadeFeedback) ArcadeFeedback.openModal(item.id);
        return;
      }
      if (window.ArcadeAudio) ArcadeAudio.click();
    });

    return a;
  }

  function isCurrentUserAdmin() {
    try {
      if (window.ArcadeAuth && typeof window.ArcadeAuth.isAdmin === 'function') {
        return window.ArcadeAuth.isAdmin();
      }
      const u = window.ArcadeAuth && window.ArcadeAuth.getUser ? window.ArcadeAuth.getUser() : null;
      return !!(u && u.role === 'admin');
    } catch (e) {
      return false;
    }
  }

  window.ArcadeCatalogUI = {
    escapeHtml,
    readItemBest,
    buildCard,
    isCurrentUserAdmin
  };
})();
