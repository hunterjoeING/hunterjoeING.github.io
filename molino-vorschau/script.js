/* ==========================================================================
   Kindertagespflege Molino – Minimales Vanilla-JS (ohne Cookies, ohne Tracking)
   ========================================================================== */
(function () {
  'use strict';

  // 1. Wegklickbare Vorschau-Hinweis-Leiste (rein im Speicher, keine Cookies)
  var previewBar = document.getElementById('preview-bar');
  var dismissBtn = document.getElementById('dismiss-preview-bar');
  if (previewBar && dismissBtn) {
    dismissBtn.addEventListener('click', function () {
      previewBar.hidden = true;
    });
  }

  // 2. Sticky Header Schatten beim Scrollen
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3. Mobiles Menü (Drawer)
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    mobileNav.hidden = true;
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 880) setMenuOpen(false);
    });
  }

  // 4. Tabs für Pädagogik, Eingewöhnung & Wichtige Infos
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(btn) {
    var targetId = btn.getAttribute('aria-controls');
    tabButtons.forEach(function (b) {
      var selected = b === btn;
      b.setAttribute('aria-selected', String(selected));
      b.tabIndex = selected ? 0 : -1;
    });
    tabPanels.forEach(function (panel) {
      panel.hidden = panel.id !== targetId;
    });
  }

  tabButtons.forEach(function (btn, idx) {
    btn.addEventListener('click', function () {
      activateTab(btn);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % tabButtons.length
        : (idx - 1 + tabButtons.length) % tabButtons.length;
      activateTab(tabButtons[nextIdx]);
      tabButtons[nextIdx].focus();
    });
  });

  // 5. Aktiven Navigationspunkt beim Scrollen markieren
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-desktop .nav-link[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      var el = document.querySelector(link.getAttribute('href'));
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (item) {
          item.link.classList.toggle('is-active', item.el === entry.target);
        });
      });
    }, { rootMargin: '-32% 0px -56% 0px' });

    sections.forEach(function (item) {
      navObserver.observe(item.el);
    });
  }

  // 6. Sanftes Einblenden beim Scrollen
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // 7. Barrierefreie Modals für Impressum & Datenschutz
  var activeModal = null;
  var lastFocusedEl = null;

  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    if (activeModal) closeModal();
    lastFocusedEl = document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    var closeTarget = modal.querySelector('.modal-close');
    if (closeTarget) closeTarget.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    document.body.classList.remove('no-scroll');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openModal(trigger.getAttribute('data-open-modal'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });
    backdrop.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (activeModal) {
      closeModal();
    } else if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
})();
