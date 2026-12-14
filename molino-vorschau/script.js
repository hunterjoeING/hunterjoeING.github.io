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

  // 3. Mobiles Menü (Drawer, < 860 px) – schließt per Toggle, Link, ESC & Klick außerhalb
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
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
      if (header && !header.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 860) setMenuOpen(false);
    });
  }

  // 4. Sanftes Einblenden beim Scrollen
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

  // 5. Zentrale, barrierefreie Modals für Impressum & Datenschutz (auf allen 4 Seiten)
  function ensureLegalModals() {
    if (!document.getElementById('modal-impressum')) {
      var impWrap = document.createElement('div');
      impWrap.innerHTML =
        '<div id="modal-impressum" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-impressum-title" hidden>' +
          '<div class="modal-dialog">' +
            '<div class="modal-header">' +
              '<h2 id="modal-impressum-title">Impressum</h2>' +
              '<button type="button" class="modal-close" data-close-modal aria-label="Impressum schließen">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
                  '<line x1="18" y1="6" x2="6" y2="18"/>' +
                  '<line x1="6" y1="6" x2="18" y2="18"/>' +
                '</svg>' +
              '</button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<div class="modal-draft-notice">' +
                '<strong>Hinweis zur Vorschau:</strong> Die folgenden Pflichtangaben stammen von der bisherigen Website und bilden einen Entwurf. Vor dem offiziellen Livegang müssen insbesondere die E-Mail-Adresse sowie ggf. Angaben zur Erlaubnis nach § 43 SGB VIII / zuständigen Aufsichtsbehörde final geprüft und ergänzt werden.' +
              '</div>' +
              '<h3>Angaben gemäß § 5 DDG</h3>' +
              '<p>' +
                '<strong>Kindertagespflege Molino</strong><br>' +
                'Nadja Gonzalez<br>' +
                'Maarwinkel 26<br>' +
                '52080 Aachen (Eilendorf)' +
              '</p>' +
              '<h3>Kontakt</h3>' +
              '<p>' +
                'Telefon / Mobil: <a href="tel:+4915175025530">0151 / 750 255 30</a><br>' +
                'E-Mail: <strong>[E-Mail-Adresse ergänzen]</strong>' +
              '</p>' +
              '<h3>Inhaltlich verantwortlich gemäß § 18 Abs. 2 MStV</h3>' +
              '<p>' +
                'Nadja Gonzalez<br>' +
                'Maarwinkel 26, 52080 Aachen' +
              '</p>' +
              '<h3>Aufsichtsbehörde / Pflegeerlaubnis (vor Livegang prüfen)</h3>' +
              '<p>' +
                '[Falls einschlägig: Angaben zur zuständigen Stelle für Kindertagespflege / Jugendamt der Stadt Aachen vor Livegang ergänzen.]' +
              '</p>' +
              '<h3>Haftung für Inhalte &amp; Links</h3>' +
              '<p>' +
                'Die Inhalte dieser Website werden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Sollten externe Links eingebunden werden, sind für deren Inhalte stets die jeweiligen Betreiber verantwortlich.' +
              '</p>' +
            '</div>' +
            '<div class="modal-footer">' +
              '<button type="button" class="btn btn--outline btn--sm" data-close-modal>Schließen</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(impWrap.firstChild);
    }

    if (!document.getElementById('modal-datenschutz')) {
      var dsWrap = document.createElement('div');
      dsWrap.innerHTML =
        '<div id="modal-datenschutz" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-datenschutz-title" hidden>' +
          '<div class="modal-dialog">' +
            '<div class="modal-header">' +
              '<h2 id="modal-datenschutz-title">Datenschutz (DSGVO-Entwurf)</h2>' +
              '<button type="button" class="modal-close" data-close-modal aria-label="Datenschutzhinweise schließen">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
                  '<line x1="18" y1="6" x2="6" y2="18"/>' +
                  '<line x1="6" y1="6" x2="18" y2="18"/>' +
                '</svg>' +
              '</button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<div class="modal-draft-notice">' +
                '<strong>Wichtiger Hinweis (DSGVO-Entwurf):</strong> Dieser Text ist ein unverbindlicher Entwurf für die Design-Vorschau. Bitte lassen Sie alle rechtlichen Pflichtangaben vor dem Livegang final prüfen und ergänzen Sie insbesondere Ihren tatsächlichen Hosting-Anbieter sowie Ihre E-Mail-Adresse.' +
              '</div>' +
              '<h3>1. Verantwortliche Stelle</h3>' +
              '<p>' +
                'Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:<br>' +
                '<strong>Nadja Gonzalez – Kindertagespflege Molino</strong><br>' +
                'Maarwinkel 26, 52080 Aachen<br>' +
                'Telefon: 0151 / 750 255 30<br>' +
                'E-Mail: <strong>[E-Mail-Adresse ergänzen]</strong>' +
              '</p>' +
              '<h3>2. Hosting &amp; Server-Logfiles</h3>' +
              '<p>' +
                'Beim Aufruf dieser Website erhebt und speichert der Hosting-Anbieter (<em>[Name und Anschrift des Hosting-Anbieters vor Livegang ergänzen]</em>) automatisch Informationen in sogenannten Server-Logfiles (z. B. abgerufene Datei, Datum und Uhrzeit des Abrufs, übertragene Datenmenge, Browsertyp und IP-Adresse). Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO zur technisch fehlerfreien und sicheren Bereitstellung der Website.' +
              '</p>' +
              '<h3>3. Keine Cookies, kein Tracking &amp; externer Link zu Google Maps</h3>' +
              '<p>' +
                'Diese Website setzt keine eigenen Cookies, keine Analyse- oder Tracking-Tools und lädt beim Seitenaufruf keinerlei externe Schriftarten (wie Google Fonts), Karten-Iframes oder Social-Media-Plugins. Im Kontaktbereich befindet sich lediglich ein normaler externer Link zu <strong>Google Maps</strong> (Google Ireland Limited); eine Verbindung zu Google wird erst hergestellt, wenn Sie diesen Link aktiv anklicken.' +
              '</p>' +
              '<h3>4. Kontaktaufnahme per Telefon oder E-Mail</h3>' +
              '<p>' +
                'Wenn Sie telefonisch oder per E-Mail Kontakt mit uns aufnehmen, werden Ihre angegebenen Daten (z. B. Name, Telefonnummer, E-Mail-Adresse und Anliegen) ausschließlich zur Bearbeitung Ihrer Anfrage sowie für mögliche Anschlussfragen gespeichert (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Eine Weitergabe an Dritte erfolgt nicht ohne Ihre Einwilligung. Hinweis: Bei der Kommunikation per unverschlüsselter E-Mail kann keine vollständige Vertraulichkeit gewährleistet werden.' +
              '</p>' +
              '<h3>5. Ihre Rechte als betroffene Person</h3>' +
              '<p>' +
                'Sie haben jederzeit das Recht auf Auskunft über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO), auf Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO) sowie auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Datenschutz-Aufsichtsbehörde zu (z. B. Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen – LDI NRW).' +
              '</p>' +
            '</div>' +
            '<div class="modal-footer">' +
              '<button type="button" class="btn btn--outline btn--sm" data-close-modal>Schließen</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(dsWrap.firstChild);
    }
  }

  ensureLegalModals();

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
