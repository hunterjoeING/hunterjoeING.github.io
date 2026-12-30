// Shared Modular Internationalization (DE / EN) for HunterJoe Arcade
// Default language: 'de'. Lazy-loads English dictionaries only when language is 'en'.
(function () {
  'use strict';
  if (window.ArcadeI18n) return;

  const LANG_KEY = 'arcade_lang';
  const HIDDEN_SLUGS = new Set(['quiz-waldgarten', 'quiz-napoli72h', 'quiz-herr-tutto']);
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA']);
  const SKIP_SELECTOR = '[data-no-i18n], .arcade-lang-btn, .fb-body, .fb-reply-body, .fb-title, .fb-author, .lb-name, #abm-user-name';
  const ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];

  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';

  function resolveSharedBase() {
    if (SCRIPT_SRC) {
      try { return new URL('./', SCRIPT_SRC).href; } catch (e) {}
    }
    try {
      const p = (window.location.pathname || '').toLowerCase();
      return p.includes('/games/') ? '../../shared/' : './shared/';
    } catch (e) {
      return './shared/';
    }
  }

  const SHARED_BASE = resolveSharedBase();

  function detectPageScope() {
    try {
      const p = (window.location.pathname || '').toLowerCase();
      const gm = p.match(/\/games\/([^/]+)(?:\/|$)/);
      if (gm) return { type: 'app', slug: gm[1] };
      if (p.endsWith('/impressum.html')) return { type: 'legal', slug: 'impressum' };
      if (p.endsWith('/datenschutz.html')) return { type: 'legal', slug: 'datenschutz' };
      if (p.endsWith('/explainers.html')) return { type: 'portal', slug: 'explainers' };
      if (p.endsWith('/games.html')) return { type: 'portal', slug: 'games' };
      if (p.endsWith('/quizzes.html')) return { type: 'portal', slug: 'quizzes' };
      if (p.endsWith('/changelogs.html')) return { type: 'portal', slug: 'changelogs' };
      return { type: 'portal', slug: 'hub' };
    } catch (e) {
      return { type: 'portal', slug: 'hub' };
    }
  }

  const PAGE = detectPageScope();
  const IS_HIDDEN_PAGE = PAGE.type === 'app' && HIDDEN_SLUGS.has(PAGE.slug);

  function readInitialLang() {
    try {
      const qp = new URLSearchParams(window.location.search).get('lang');
      if (qp === 'en' || qp === 'de') {
        try { localStorage.setItem(LANG_KEY, qp); } catch (e) {}
        return qp;
      }
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'de') return saved;
    } catch (e) {}
    return 'de';
  }

  let currentLang = readInitialLang();

  function syncHtmlLang() {
    try {
      const effective = IS_HIDDEN_PAGE ? 'de' : currentLang;
      document.documentElement.lang = effective;
      document.documentElement.setAttribute('data-lang', effective);
    } catch (e) {}
  }
  syncHtmlLang();

  // Dictionaries
  const exactMap = new Map();
  const normMap = new Map();
  const patternRules = [];
  const htmlBlocks = new Map(); // selector -> enHtml
  let pageTitleEn = null;
  let catalogOverlay = {};

  // Originals for lossless EN -> DE restore
  const origText = new WeakMap();
  const origAttrs = new WeakMap();
  const origHtml = new WeakMap();
  const touchedTextNodes = new Set();
  const touchedAttrEls = new Set();
  const touchedHtmlEls = new Set();
  let origTitle = null;
  let origMetaDesc = null;
  let metaDescEn = null;

  // Script loader cache
  const loadedScripts = new Map();

  function loadScriptOnce(relPath) {
    if (loadedScripts.has(relPath)) return loadedScripts.get(relPath);
    const p = new Promise((resolve) => {
      try {
        const s = document.createElement('script');
        s.src = new URL(relPath, SHARED_BASE).href;
        s.async = false;
        s.onload = () => resolve(true);
        s.onerror = () => resolve(false);
        (document.head || document.documentElement).appendChild(s);
      } catch (e) {
        resolve(false);
      }
    });
    loadedScripts.set(relPath, p);
    return p;
  }

  function normWs(str) {
    return String(str).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function registerDict(scope, cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    if (cfg.exact && typeof cfg.exact === 'object') {
      for (const [k, v] of Object.entries(cfg.exact)) {
        if (typeof v !== 'string') continue;
        exactMap.set(k, v);
        const nk = normWs(k);
        if (nk) normMap.set(nk, v);
      }
    }
    if (Array.isArray(cfg.patterns)) {
      for (const rule of cfg.patterns) {
        if (Array.isArray(rule) && rule.length >= 2) patternRules.push(rule);
      }
    }
    if (cfg.html && typeof cfg.html === 'object') {
      for (const [sel, html] of Object.entries(cfg.html)) {
        if (typeof html === 'string') htmlBlocks.set(sel, html);
      }
    }
    if (typeof cfg.title === 'string') pageTitleEn = cfg.title;
    if (typeof cfg.description === 'string') metaDescEn = cfg.description;
    if (currentLang === 'en' && !IS_HIDDEN_PAGE) scheduleTranslate();
  }

  function registerCatalogs(overlay) {
    if (!overlay || typeof overlay !== 'object') return;
    catalogOverlay = Object.assign({}, catalogOverlay, overlay);
  }

  function tr(str) {
    if (currentLang !== 'en' || IS_HIDDEN_PAGE || typeof str !== 'string' || !str) return str;
    const match = str.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!match) return str;
    const lead = match[1], core = match[2], trail = match[3];
    if (!core) return str;

    let out = exactMap.get(core);
    if (out !== undefined) return lead + out + trail;

    const nCore = normWs(core);
    out = normMap.get(nCore);
    if (out !== undefined) return lead + out + trail;

    let res = nCore;
    let changed = false;
    for (let i = 0; i < patternRules.length; i++) {
      const rule = patternRules[i];
      const next = res.replace(rule[0], rule[1]);
      if (next !== res) {
        res = next;
        changed = true;
      }
    }
    return changed ? lead + res + trail : str;
  }

  function isSkippedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (SKIP_TAGS.has(el.tagName)) return true;
    try {
      if (el.closest && el.closest(SKIP_SELECTOR)) return true;
    } catch (e) {}
    return false;
  }

  let isMutating = false;
  let observer = null;
  let pendingTimer = null;

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const parent = node.parentElement;
    if (!parent || isSkippedElement(parent)) return;
    const val = node.nodeValue;
    if (!val || !val.trim()) return;
    const src = origText.has(node) ? origText.get(node) : val;
    const next = tr(src);
    if (next !== val) {
      if (!origText.has(node)) origText.set(node, val);
      touchedTextNodes.add(node);
      node.nodeValue = next;
    }
  }

  function translateElementAttrs(el) {
    if (!el || el.nodeType !== 1 || isSkippedElement(el)) return;
    for (let i = 0; i < ATTRS.length; i++) {
      const attr = ATTRS[i];
      if (!el.hasAttribute(attr)) continue;
      const val = el.getAttribute(attr);
      if (!val || !val.trim()) continue;
      let saved = origAttrs.get(el);
      const src = (saved && Object.prototype.hasOwnProperty.call(saved, attr)) ? saved[attr] : val;
      const next = tr(src);
      if (next !== val) {
        if (!saved) {
          saved = {};
          origAttrs.set(el, saved);
        }
        if (!Object.prototype.hasOwnProperty.call(saved, attr)) saved[attr] = val;
        touchedAttrEls.add(el);
        el.setAttribute(attr, next);
      }
    }
  }

  function applyHtmlBlocks() {
    if (currentLang !== 'en' || IS_HIDDEN_PAGE) return;
    htmlBlocks.forEach((enHtml, selector) => {
      try {
        const el = document.querySelector(selector);
        if (!el) return;
        if (!origHtml.has(el)) origHtml.set(el, el.innerHTML);
        if (el.innerHTML !== enHtml) {
          el.innerHTML = enHtml;
          touchedHtmlEls.add(el);
        }
      } catch (e) {}
    });
  }

  function translateDom(root) {
    if (currentLang !== 'en' || IS_HIDDEN_PAGE || !document.body) return;
    const target = root || document.body;
    isMutating = true;
    try {
      if (!root) {
        if (origTitle === null) origTitle = document.title;
        const nextTitle = pageTitleEn || tr(origTitle);
        if (nextTitle && document.title !== nextTitle) document.title = nextTitle;

        const md = document.querySelector('meta[name="description"]');
        if (md) {
          if (origMetaDesc === null) origMetaDesc = md.getAttribute('content') || '';
          const nextDesc = metaDescEn || tr(origMetaDesc);
          if (nextDesc && md.getAttribute('content') !== nextDesc) md.setAttribute('content', nextDesc);
        }
        applyHtmlBlocks();
      }

      if (target.nodeType === 3) {
        translateTextNode(target);
      } else if (target.nodeType === 1) {
        translateElementAttrs(target);
        const walker = document.createTreeWalker(target, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        let cur = walker.nextNode();
        while (cur) {
          if (cur.nodeType === 3) translateTextNode(cur);
          else if (cur.nodeType === 1) translateElementAttrs(cur);
          cur = walker.nextNode();
        }
      }
    } finally {
      isMutating = false;
    }
  }

  function restoreDom() {
    isMutating = true;
    try {
      touchedHtmlEls.forEach(el => {
        if (el.isConnected && origHtml.has(el)) el.innerHTML = origHtml.get(el);
      });
      touchedHtmlEls.clear();

      touchedTextNodes.forEach(node => {
        if (node.isConnected && origText.has(node)) node.nodeValue = origText.get(node);
      });
      touchedTextNodes.clear();

      touchedAttrEls.forEach(el => {
        if (!el.isConnected || !origAttrs.has(el)) return;
        const saved = origAttrs.get(el);
        for (const [attr, val] of Object.entries(saved)) {
          el.setAttribute(attr, val);
        }
      });
      touchedAttrEls.clear();

      if (origTitle !== null) document.title = origTitle;
      if (origMetaDesc !== null) {
        const md = document.querySelector('meta[name="description"]');
        if (md) md.setAttribute('content', origMetaDesc);
      }
    } finally {
      isMutating = false;
    }
  }

  function startObserver() {
    if (observer || !document.body || IS_HIDDEN_PAGE) return;
    observer = new MutationObserver((mutations) => {
      if (isMutating || currentLang !== 'en') return;
      const roots = [];
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'childList') {
          for (let j = 0; j < m.addedNodes.length; j++) roots.push(m.addedNodes[j]);
        } else if (m.type === 'characterData') {
          if (m.target && origText.has(m.target)) {
            // Dynamic JS rewrote text node -> capture new German source before translating
            origText.delete(m.target);
          }
          roots.push(m.target);
        } else if (m.type === 'attributes') {
          if (m.target && origAttrs.has(m.target) && m.attributeName) {
            delete origAttrs.get(m.target)[m.attributeName];
          }
          roots.push(m.target);
        }
      }
      if (!roots.length) return;
      isMutating = true;
      try {
        for (let i = 0; i < roots.length; i++) {
          const r = roots[i];
          if (!r || !r.isConnected) continue;
          if (r.nodeType === 3) translateTextNode(r);
          else if (r.nodeType === 1 && !isSkippedElement(r)) {
            translateElementAttrs(r);
            const walker = document.createTreeWalker(r, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
            let cur = walker.nextNode();
            while (cur) {
              if (cur.nodeType === 3) translateTextNode(cur);
              else if (cur.nodeType === 1) translateElementAttrs(cur);
              cur = walker.nextNode();
            }
          }
        }
      } finally {
        isMutating = false;
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function scheduleTranslate() {
    if (pendingTimer) return;
    pendingTimer = setTimeout(() => {
      pendingTimer = null;
      if (currentLang === 'en' && !IS_HIDDEN_PAGE) translateDom();
    }, 0);
  }

  async function ensureEnglishDicts() {
    if (IS_HIDDEN_PAGE) return;
    const tasks = [loadScriptOnce('i18n/en-core.js?v=1')];
    if (PAGE.type === 'portal') tasks.push(loadScriptOnce('i18n/en-portal.js?v=1'));
    else if (PAGE.type === 'legal') tasks.push(loadScriptOnce('i18n/en-legal.js?v=1'));
    else if (PAGE.type === 'app' && PAGE.slug) {
      if (PAGE.slug === 'quiz' || PAGE.slug.startsWith('quiz-')) {
        tasks.push(loadScriptOnce('i18n/en-quiz-ui.js?v=1'));
      } else {
        tasks.push(loadScriptOnce(`i18n/apps/${PAGE.slug}.js?v=1`));
      }
    }
    await Promise.all(tasks);
  }

  function syncLangButtons() {
    const en = currentLang === 'en';
    const labelHtml = `<span class="lang-opt${!en ? ' active' : ''}">DE</span><span class="lang-sep">/</span><span class="lang-opt${en ? ' active' : ''}">EN</span>`;
    const title = en ? 'Switch language to German (Deutsch)' : 'Sprache auf Englisch (English) umstellen';
    document.querySelectorAll('#btn-arcade-lang, [data-arcade-lang-btn]').forEach((btn) => {
      if (btn.dataset.langMode === 'drawer') {
        btn.innerHTML = `<svg class="lucide-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><span>${en ? 'Deutsch' : 'English'}</span>`;
        btn.title = title;
        btn.setAttribute('aria-label', title);
      } else {
        btn.innerHTML = labelHtml;
        btn.title = title;
        btn.setAttribute('aria-label', title);
      }
    });
  }

  function injectLangButton() {
    if (IS_HIDDEN_PAGE) return;
    if (!document.getElementById('btn-arcade-lang')) {
      const slot =
        document.querySelector('.hub-topbar .header-actions') ||
        document.querySelector('.arcade-topbar .topbar-right') ||
        document.querySelector('.er-topbar .er-topbar-right') ||
        document.querySelector('.er-topbar') ||
        document.querySelector('header.top-bar .controls-group') ||
        document.querySelector('#mode-toggle');
      if (slot) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'btn-arcade-lang';
        btn.className = slot.classList.contains('header-actions')
          ? 'hub-action-btn arcade-lang-btn'
          : 'icon-btn arcade-lang-btn';
        btn.setAttribute('data-arcade-lang-btn', '1');
        btn.setAttribute('data-no-i18n', '1');
        const themeEl = slot.querySelector('#btn-arcade-theme, [data-arcade-theme-btn]');
        if (themeEl && themeEl.parentNode === slot) {
          slot.insertBefore(btn, themeEl);
        } else {
          slot.appendChild(btn);
        }
      }
    }
    document.querySelectorAll('#btn-arcade-lang, [data-arcade-lang-btn]').forEach((btn) => {
      if (btn.dataset.langBound) return;
      btn.dataset.langBound = '1';
      btn.addEventListener('click', () => {
        if (window.ArcadeAudio) window.ArcadeAudio.click();
        api.toggle();
      });
    });
    syncLangButtons();
  }

  async function setLang(next) {
    const target = next === 'en' ? 'en' : 'de';
    if (target === currentLang && (target === 'de' || loadedScripts.has('i18n/en-core.js?v=1'))) {
      syncLangButtons();
      return currentLang;
    }
    currentLang = target;
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) {}
    syncHtmlLang();
    syncLangButtons();

    if (currentLang === 'en' && !IS_HIDDEN_PAGE) {
      await ensureEnglishDicts();
      translateDom();
      startObserver();
    } else {
      stopObserver();
      restoreDom();
    }

    try {
      window.dispatchEvent(new CustomEvent('arcade:langchange', { detail: { lang: currentLang } }));
    } catch (e) {}
    return currentLang;
  }

  function boot() {
    injectLangButton();
    if (currentLang === 'en' && !IS_HIDDEN_PAGE) {
      ensureEnglishDicts().then(() => {
        if (currentLang !== 'en') return;
        translateDom();
        startObserver();
        try {
          window.dispatchEvent(new CustomEvent('arcade:langchange', { detail: { lang: 'en' } }));
        } catch (e) {}
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  const api = {
    getLang: () => (IS_HIDDEN_PAGE ? 'de' : currentLang),
    isEn: () => !IS_HIDDEN_PAGE && currentLang === 'en',
    isHiddenPage: () => IS_HIDDEN_PAGE,
    getPage: () => PAGE,
    t: (de, en) => (!IS_HIDDEN_PAGE && currentLang === 'en' ? en : de),
    tr,
    setLang,
    toggle: () => setLang(currentLang === 'en' ? 'de' : 'en'),
    registerDict,
    registerCatalogs,
    getCatalogs: () => catalogOverlay,
    translateDom,
    restoreDom,
    syncButtons: syncLangButtons,
    injectLangButton,
    loadScriptOnce,
    ensureEnglishDicts,
    getSharedBase: () => SHARED_BASE
  };

  window.ArcadeI18n = api;
})();
