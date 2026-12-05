/* Shared Live-Leaderboard component for Prism 2048 & 2048 Prism Expert
 * - Fetches leaderboard once on game start (no API call per move)
 * - Ranks live player score purely client-side with FLIP animation & overtake pulse
 * - Responsive: fixed side panel on Desktop (>= 900px), compact expandable bar on Mobile
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ArcadeLiveLeaderboard = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  function formatNumber(n) {
    const num = Number(n) || 0;
    try {
      return num.toLocaleString('de-DE');
    } catch (e) {
      return String(num);
    }
  }

  function rankLabel(rank) {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '#' + rank;
  }

  /**
   * Pure ranking & windowing calculation (unit-testable).
   * @param {Array<{playerName:string, score:number, label?:string}>} entries
   * @param {number} liveScore
   * @param {string} liveName
   * @param {{maxFullRows?:number, topCount?:number, aboveLive?:number, belowLive?:number}} [opts]
   */
  function computeRanking(entries, liveScore, liveName, opts) {
    const cfg = Object.assign({
      maxFullRows: 9,
      topCount: 3,
      aboveLive: 2,
      belowLive: 1
    }, opts || {});

    const cleanScore = Math.max(0, Math.floor(Number(liveScore) || 0));
    const sorted = (Array.isArray(entries) ? entries : [])
      .filter(e => e && Number.isFinite(Number(e.score)))
      .map((e, idx) => ({
        key: 'entry_' + idx,
        playerName: String(e.playerName || 'Spieler'),
        score: Math.max(0, Math.floor(Number(e.score) || 0)),
        isLive: false
      }))
      .sort((a, b) => b.score - a.score);

    // Insert live row: strictly greater score overtakes existing entries
    let insertIdx = sorted.length;
    for (let i = 0; i < sorted.length; i++) {
      if (cleanScore > sorted[i].score) {
        insertIdx = i;
        break;
      }
    }

    const liveRow = {
      key: '__live__',
      playerName: liveName || 'Du (Live)',
      score: cleanScore,
      isLive: true
    };

    const combined = sorted.slice(0, insertIdx).concat([liveRow], sorted.slice(insertIdx));
    const total = combined.length;
    const liveRank = insertIdx + 1;
    const isEmpty = sorted.length === 0;
    const isLeader = liveRank === 1;

    // Distance to next higher rank (or lead over #2 if leader)
    let pointsToNext = 0;
    let nextRank = null;
    let leadOverSecond = 0;

    if (insertIdx > 0) {
      const above = combined[insertIdx - 1];
      nextRank = insertIdx; // 1-based rank of the player directly above
      pointsToNext = above.score > cleanScore ? (above.score - cleanScore) : 1;
    } else if (combined.length > 1) {
      leadOverSecond = Math.max(0, cleanScore - combined[1].score);
    }

    // Build visible window rows
    const visibleItems = [];
    if (total <= cfg.maxFullRows) {
      for (let i = 0; i < total; i++) {
        visibleItems.push({ type: 'row', rank: i + 1, entry: combined[i] });
      }
    } else {
      const keep = new Set();
      for (let i = 0; i < Math.min(cfg.topCount, total); i++) keep.add(i);
      const winStart = Math.max(0, insertIdx - cfg.aboveLive);
      const winEnd = Math.min(total - 1, insertIdx + cfg.belowLive);
      for (let i = winStart; i <= winEnd; i++) keep.add(i);

      const indices = Array.from(keep).sort((a, b) => a - b);
      let prevIdx = -1;
      for (let i = 0; i < indices.length; i++) {
        const idx = indices[i];
        if (prevIdx !== -1 && idx - prevIdx > 1) {
          visibleItems.push({ type: 'ellipsis', hiddenCount: idx - prevIdx - 1 });
        }
        visibleItems.push({ type: 'row', rank: idx + 1, entry: combined[idx] });
        prevIdx = idx;
      }
      if (prevIdx < total - 1) {
        visibleItems.push({ type: 'ellipsis', hiddenCount: total - 1 - prevIdx });
      }
    }

    return {
      liveRank,
      total,
      isEmpty,
      isLeader,
      pointsToNext,
      nextRank,
      leadOverSecond,
      visibleItems
    };
  }

  function buildGapText(ranking) {
    if (ranking.isEmpty) {
      return 'Noch keine Einträge – Platz #1 wartet!';
    }
    if (ranking.isLeader) {
      if (ranking.leadOverSecond > 0) {
        return `Führung · +${formatNumber(ranking.leadOverSecond)} Pkt Vorsprung`;
      }
      return 'Spitzenplatz erreicht!';
    }
    return `noch ${formatNumber(ranking.pointsToNext)} Pkt bis Platz #${ranking.nextRank}`;
  }

  function mount(options) {
    const opts = Object.assign({
      gameId: 'p2048',
      desktopContainer: null,
      mobileContainer: null,
      accent: 'cyan',
      title: 'Live-Bestenliste',
      limit: 50
    }, options || {});

    let entries = [];
    let totalRemoteEntries = 0;
    let liveScore = 0;
    let prevRank = null;
    let lastRankGain = 0;
    let rankGainTimer = null;
    let isLoaded = false;
    let isOffline = false;
    let mobileOpen = false;
    let destroyed = false;

    function getLiveLabel() {
      if (typeof window !== 'undefined' && window.ArcadeScores && window.ArcadeScores.hasCustomPlayerName()) {
        return window.ArcadeScores.getPlayerName();
      }
      return 'Du';
    }

    // Build Desktop Panel
    let desktopListEl = null;
    let desktopStatusEl = null;
    let desktopStatusRankEl = null;
    let desktopStatusGapEl = null;
    let desktopFootEl = null;

    if (opts.desktopContainer) {
      opts.desktopContainer.innerHTML = '';
      const panel = document.createElement('section');
      panel.className = 'live-lb-panel';
      panel.dataset.accent = opts.accent;
      panel.setAttribute('aria-label', opts.title);

      const head = document.createElement('div');
      head.className = 'live-lb-head';

      const titleEl = document.createElement('div');
      titleEl.className = 'live-lb-title';
      const dot = document.createElement('span');
      dot.className = 'live-lb-dot';
      const titleText = document.createElement('span');
      titleText.textContent = opts.title;
      titleEl.appendChild(dot);
      titleEl.appendChild(titleText);

      const fullBtn = document.createElement('button');
      fullBtn.type = 'button';
      fullBtn.className = 'live-lb-full-btn';
      fullBtn.textContent = 'Top-Liste';
      fullBtn.addEventListener('click', () => {
        if (window.ArcadeScores && typeof window.ArcadeScores.openLeaderboardModal === 'function') {
          window.ArcadeScores.openLeaderboardModal(opts.gameId);
        }
      });

      head.appendChild(titleEl);
      head.appendChild(fullBtn);

      desktopStatusEl = document.createElement('div');
      desktopStatusEl.className = 'live-lb-status';
      desktopStatusRankEl = document.createElement('span');
      desktopStatusRankEl.className = 'live-lb-status-rank';
      desktopStatusGapEl = document.createElement('span');
      desktopStatusGapEl.className = 'live-lb-status-gap';
      desktopStatusEl.appendChild(desktopStatusRankEl);
      desktopStatusEl.appendChild(desktopStatusGapEl);

      desktopListEl = document.createElement('div');
      desktopListEl.className = 'live-lb-list';

      desktopFootEl = document.createElement('div');
      desktopFootEl.className = 'live-lb-foot';

      panel.appendChild(head);
      panel.appendChild(desktopStatusEl);
      panel.appendChild(desktopListEl);
      panel.appendChild(desktopFootEl);
      opts.desktopContainer.appendChild(panel);
    }

    // Build Mobile Compact Bar + Expandable Drawer
    let mobileWrapEl = null;
    let mobileBarEl = null;
    let mobileRankEl = null;
    let mobileGapEl = null;
    let mobileUpSlotEl = null;
    let mobileListEl = null;
    let mobileFootEl = null;

    if (opts.mobileContainer) {
      opts.mobileContainer.innerHTML = '';
      mobileWrapEl = document.createElement('section');
      mobileWrapEl.className = 'live-lb-mobile';
      mobileWrapEl.dataset.accent = opts.accent;
      mobileWrapEl.setAttribute('aria-label', opts.title);

      mobileBarEl = document.createElement('button');
      mobileBarEl.type = 'button';
      mobileBarEl.className = 'live-lb-mobile-bar';
      mobileBarEl.setAttribute('aria-expanded', 'false');

      const left = document.createElement('div');
      left.className = 'live-lb-mobile-left';
      const dot = document.createElement('span');
      dot.className = 'live-lb-dot';
      mobileRankEl = document.createElement('span');
      mobileRankEl.className = 'live-lb-mobile-rank';
      mobileGapEl = document.createElement('span');
      mobileGapEl.className = 'live-lb-mobile-gap';
      left.appendChild(dot);
      left.appendChild(mobileRankEl);
      left.appendChild(mobileGapEl);

      const right = document.createElement('div');
      right.className = 'live-lb-mobile-right';
      mobileUpSlotEl = document.createElement('span');
      const chev = document.createElement('span');
      chev.className = 'live-lb-chevron';
      chev.textContent = '▾';
      right.appendChild(mobileUpSlotEl);
      right.appendChild(chev);

      mobileBarEl.appendChild(left);
      mobileBarEl.appendChild(right);
      mobileBarEl.addEventListener('click', () => {
        mobileOpen = !mobileOpen;
        mobileWrapEl.classList.toggle('is-open', mobileOpen);
        mobileBarEl.setAttribute('aria-expanded', mobileOpen ? 'true' : 'false');
        mobileBarEl.blur();
      });

      const body = document.createElement('div');
      body.className = 'live-lb-mobile-body';
      mobileListEl = document.createElement('div');
      mobileListEl.className = 'live-lb-list';

      const actions = document.createElement('div');
      actions.className = 'live-lb-mobile-actions';
      mobileFootEl = document.createElement('span');
      const fullBtnM = document.createElement('button');
      fullBtnM.type = 'button';
      fullBtnM.className = 'live-lb-full-btn';
      fullBtnM.textContent = 'Alle anzeigen';
      fullBtnM.addEventListener('click', () => {
        if (window.ArcadeScores && typeof window.ArcadeScores.openLeaderboardModal === 'function') {
          window.ArcadeScores.openLeaderboardModal(opts.gameId);
        }
      });
      actions.appendChild(mobileFootEl);
      actions.appendChild(fullBtnM);

      body.appendChild(mobileListEl);
      body.appendChild(actions);

      mobileWrapEl.appendChild(mobileBarEl);
      mobileWrapEl.appendChild(body);
      opts.mobileContainer.appendChild(mobileWrapEl);
    }

    function renderListInto(container, ranking, overtook) {
      if (!container) return;

      // FLIP First: record previous vertical positions by stable row key
      const prevRects = new Map();
      const canAnimate = container.offsetParent !== null;
      if (canAnimate) {
        container.querySelectorAll('.live-lb-row[data-row-key]').forEach(el => {
          prevRects.set(el.dataset.rowKey, el.getBoundingClientRect().top);
        });
      }

      container.innerHTML = '';

      ranking.visibleItems.forEach(item => {
        if (item.type === 'ellipsis') {
          const sep = document.createElement('div');
          sep.className = 'live-lb-ellipsis';
          sep.textContent = `··· ${item.hiddenCount} weitere ···`;
          container.appendChild(sep);
          return;
        }

        const row = document.createElement('div');
        row.className = 'live-lb-row'
          + (item.entry.isLive ? ' is-live' : '')
          + (item.entry.isLive && ranking.isLeader ? ' is-leader' : '');
        row.dataset.rowKey = item.entry.key;

        const rankEl = document.createElement('span');
        rankEl.className = 'live-lb-rank';
        rankEl.textContent = rankLabel(item.rank);

        const nameWrap = document.createElement('div');
        nameWrap.className = 'live-lb-name-wrap';
        const nameEl = document.createElement('span');
        nameEl.className = 'live-lb-name';
        nameEl.textContent = item.entry.playerName;
        nameWrap.appendChild(nameEl);

        if (item.entry.isLive) {
          const badge = document.createElement('span');
          badge.className = 'live-lb-badge';
          badge.textContent = 'LIVE';
          nameWrap.appendChild(badge);
          if (lastRankGain > 0) {
            const up = document.createElement('span');
            up.className = 'live-lb-up-badge';
            up.textContent = '▲' + lastRankGain;
            nameWrap.appendChild(up);
          }
        }

        const scoreEl = document.createElement('span');
        scoreEl.className = 'live-lb-score';
        scoreEl.textContent = formatNumber(item.entry.score);

        row.appendChild(rankEl);
        row.appendChild(nameWrap);
        row.appendChild(scoreEl);
        container.appendChild(row);
      });

      // FLIP Invert & Play
      if (canAnimate && prevRects.size > 0) {
        const movedRows = [];
        container.querySelectorAll('.live-lb-row[data-row-key]').forEach(el => {
          const oldTop = prevRects.get(el.dataset.rowKey);
          if (oldTop === undefined) return;
          const newTop = el.getBoundingClientRect().top;
          const delta = oldTop - newTop;
          if (Math.abs(delta) > 1) {
            el.style.transition = 'none';
            el.style.transform = `translate3d(0, ${delta}px, 0)`;
            movedRows.push(el);
          }
        });
        if (movedRows.length > 0) {
          // Force single reflow
          void container.offsetHeight;
          movedRows.forEach(el => {
            el.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)';
            el.style.transform = 'translate3d(0, 0, 0)';
          });
        }
      }

      if (overtook) {
        const liveRowEl = container.querySelector('.live-lb-row.is-live');
        if (liveRowEl) {
          liveRowEl.classList.remove('is-overtake');
          void liveRowEl.offsetWidth;
          liveRowEl.classList.add('is-overtake');
        }
      }
    }

    function render(allowOvertakeAnim) {
      if (destroyed) return;
      const ranking = computeRanking(entries, liveScore, getLiveLabel());
      const overtook = !!(allowOvertakeAnim && prevRank !== null && ranking.liveRank < prevRank);

      if (overtook) {
        lastRankGain = prevRank - ranking.liveRank;
        clearTimeout(rankGainTimer);
        rankGainTimer = setTimeout(() => {
          lastRankGain = 0;
          if (!destroyed) render(false);
        }, 1600);
      }
      prevRank = ranking.liveRank;

      const gapText = isLoaded
        ? buildGapText(ranking)
        : (isOffline ? 'Offline · lokaler Stand' : 'Lade Bestenliste…');

      const rankDisplay = ranking.isLeader ? '👑 Platz #1' : `Platz #${ranking.liveRank}`;
      const footText = isOffline
        ? 'Offline-Modus (nur lokal)'
        : (isLoaded
            ? `${Math.max(entries.length, totalRemoteEntries)} Einträge · lokal sortiert`
            : 'Verbinde…');

      if (desktopStatusEl) {
        desktopStatusEl.classList.toggle('is-leader', ranking.isLeader && isLoaded);
        desktopStatusRankEl.textContent = rankDisplay;
        desktopStatusGapEl.textContent = gapText;
        desktopFootEl.textContent = footText;
        renderListInto(desktopListEl, ranking, overtook);
      }

      if (mobileBarEl) {
        mobileBarEl.classList.toggle('is-leader', ranking.isLeader && isLoaded);
        mobileRankEl.textContent = rankDisplay;
        mobileGapEl.textContent = '· ' + gapText;
        mobileUpSlotEl.innerHTML = lastRankGain > 0
          ? `<span class="live-lb-up-badge">▲${lastRankGain}</span>`
          : '';
        mobileFootEl.textContent = footText;
        renderListInto(mobileListEl, ranking, overtook);
        if (overtook) {
          mobileBarEl.classList.remove('is-overtake');
          void mobileBarEl.offsetWidth;
          mobileBarEl.classList.add('is-overtake');
        }
      }
    }

    async function loadOnce() {
      if (destroyed) return;
      if (!window.ArcadeScores || typeof window.ArcadeScores.fetchLeaderboard !== 'function') {
        isOffline = true;
        isLoaded = true;
        render(false);
        return;
      }
      try {
        const data = await window.ArcadeScores.fetchLeaderboard(opts.gameId, opts.limit);
        if (destroyed) return;
        entries = Array.isArray(data && data.top) ? data.top : [];
        totalRemoteEntries = Number(data && data.entries) || entries.length;
        isOffline = false;
        isLoaded = true;
        // Do not trigger overtake pulse on initial load
        prevRank = null;
        render(false);
      } catch (e) {
        if (destroyed) return;
        const best = window.ArcadeScores.getBest && window.ArcadeScores.getBest(opts.gameId);
        entries = best && Number.isFinite(Number(best.best)) && Number(best.best) > 0
          ? [{ playerName: best.playerName || 'Rekord', score: Number(best.best) }]
          : [];
        totalRemoteEntries = entries.length;
        isOffline = true;
        isLoaded = true;
        prevRank = null;
        render(false);
      }
    }

    const onPlayerChanged = () => render(false);
    window.addEventListener('arcade:player-changed', onPlayerChanged);

    render(false);
    loadOnce();

    return {
      updateScore(score) {
        const nextScore = Math.max(0, Math.floor(Number(score) || 0));
        if (nextScore === liveScore) return;
        liveScore = nextScore;
        render(true);
      },
      resetRun() {
        liveScore = 0;
        prevRank = null;
        lastRankGain = 0;
        clearTimeout(rankGainTimer);
        render(false);
      },
      refreshAfterSubmit() {
        setTimeout(() => {
          if (!destroyed) loadOnce();
        }, 700);
      },
      destroy() {
        destroyed = true;
        clearTimeout(rankGainTimer);
        window.removeEventListener('arcade:player-changed', onPlayerChanged);
      }
    };
  }

  return {
    computeRanking,
    buildGapText,
    mount
  };
}));
