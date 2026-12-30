// English dictionary for impressum.html & datenschutz.html (with legally binding German notice)
(function () {
  'use strict';
  if (!window.ArcadeI18n) return;

  const page = window.ArcadeI18n.getPage().slug;

  if (page === 'impressum') {
    window.ArcadeI18n.registerDict('legal-impressum', {
      title: 'Legal Notice · HunterJoe Arcade',
      description: 'Legal Notice (Impressum pursuant to § 5 DDG) for HunterJoe Arcade (Johannes Rudolph, Aachen, Germany).',
      html: {
        '.legal-card': `
          <h1>Legal Notice (Impressum)</h1>
          <p class="legal-sub">Information pursuant to § 5 DDG (German Digital Services Act) and § 18 (1, 2) MStV · <em>Note: This English translation is provided for convenience; the German version is legally binding.</em></p>

          <h2>Operator &amp; Service Provider</h2>
          <div class="legal-box">
            <strong>Johannes Rudolph</strong><br />
            Urbanstr. 55<br />
            52080 Aachen<br />
            Germany
          </div>

          <h2>Contact</h2>
          <p>
            Email: <a href="mailto:j.rudolph@yahoo.de">j.rudolph@yahoo.de</a><br />
            Phone: <a href="tel:+4917645801034">+49 176 45801034</a>
          </p>

          <h2>Responsible for Content (§ 18 (2) MStV)</h2>
          <p>
            Johannes Rudolph<br />
            Urbanstr. 55, 52080 Aachen, Germany
          </p>

          <h2>Nature of this Website</h2>
          <p>
            This is a private, free-of-charge web project (a portal for browser games, 3D technical explainers, and quizzes with no shop, paid services, or paid advertising).
          </p>

          <h2>Copyright &amp; Image Credits</h2>
          <p>
            The content, games, and texts created on this website are subject to German copyright law. Where third-party photographs (in particular from Wikimedia Commons) are used in individual quiz modules, the respective author, source, and license details (Creative Commons / Public Domain) are credited directly within the respective quiz module.
          </p>

          <h2>Trademark, Product &amp; Copyright Disclaimer</h2>
          <p>
            This website is a strictly private, non-commercial hobby, technology, and educational project with no commercial or advertising intent.
          </p>
          <p>
            All product, model, vehicle, aviation, vessel, or brand names mentioned on this website (including F-14 Tomcat, USS Nimitz, PistenBully, Union Pacific Big Boy, Galzigbahn, as well as other brands depicted in the 3D explainers and quizzes) are the property of their respective trademark and rights holders.
          </p>
          <p>
            They are mentioned solely for factual, editorial, and educational descriptive purposes. There is no official affiliation, cooperation, licensing, or endorsement by the respective manufacturers or rights holders.
          </p>
          <p>
            The 3D models and technical animations are independently or procedurally created educational visualizations without claim to exact engineering blueprints. Where individual 3D exterior models are based on open community sources (e.g. FlightGear FGAddon under GNU GPLv2+), author and license details are credited directly in the respective module.
          </p>

          <h2>Consumer Dispute Resolution (§ 36 VSBG)</h2>
          <p>
            I am neither obligated nor willing to participate in dispute resolution proceedings before a consumer arbitration board.
          </p>
        `
      }
    });
  }

  if (page === 'datenschutz') {
    window.ArcadeI18n.registerDict('legal-datenschutz', {
      title: 'Privacy Policy · HunterJoe Arcade',
      description: 'Privacy Policy (GDPR) for HunterJoe Arcade: information on LocalStorage, Cloudflare Turnstile & D1, and your rights.',
      html: {
        '.legal-card': `
          <h1>Privacy Policy</h1>
          <p class="legal-sub">Information on the processing of personal data pursuant to GDPR and German TDDDG (as of December 2026) · <em>Note: This English translation is provided for convenience; the German version is legally binding.</em></p>

          <h2>1. Data Controller</h2>
          <div class="legal-box">
            <strong>Johannes Rudolph</strong><br />
            Urbanstr. 55, 52080 Aachen, Germany<br />
            Email: <a href="mailto:j.rudolph@yahoo.de">j.rudolph@yahoo.de</a> · Phone: <a href="tel:+4917645801034">+49 176 45801034</a>
          </div>

          <h2>2. Hosting via GitHub Pages</h2>
          <p>
            This website is delivered as a static web application via <strong>GitHub Pages</strong> (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA / GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands). When you visit pages, the hosting provider automatically logs technical server access data (in particular IP address, date and time of access, requested URL, browser type/version, operating system, and referrer URL) to deliver the site securely and reliably.
          </p>
          <p>
            <strong>Legal basis:</strong> Art. 6 (1) (f) GDPR (legitimate interest in technical provision and operational security). <strong>Third-country transfer:</strong> Data may be transferred to the USA; GitHub, Inc. is certified under the EU-US Data Privacy Framework (DPF) supplemented by EU Standard Contractual Clauses. More information: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub Privacy Statement</a>.
          </p>

          <h2>3. Leaderboards, User Accounts &amp; Community Board (Cloudflare Workers &amp; D1)</h2>
          <p>
            For global high scores, optional user accounts, and the feedback/wish board, your browser communicates with a dedicated API powered by <strong>Cloudflare Workers</strong> and <strong>Cloudflare D1</strong> (<code>hunterjoe-scores.hunterjoeing.workers.dev</code>; Provider: Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA). The following data is processed:
          </p>
          <ul>
            <li><strong>Technically required connection data:</strong> IP address (e.g. via the <code>CF-Connecting-IP</code> header for delivery, abuse prevention, and bot checks) as well as standard HTTP browser headers.</li>
            <li><strong>Leaderboards &amp; game stats:</strong> voluntarily chosen player name (default if unset: <code>Spieler</code>), game or quiz ID, score or time value, display label, optional run ID/metadata, and timestamp.</li>
            <li><strong>Optional user accounts:</strong> chosen username, display name, a cryptographically salted password hash (<code>PBKDF2-SHA256</code> or <code>SHA-256</code> — never stored in plain text), account role, and creation/last login timestamps.</li>
            <li><strong>Community posts &amp; votes:</strong> submitted requests, comments, replies, upvotes, target module, category, chosen username, and timestamp.</li>
          </ul>
          <p>
            Please do not enter real names or sensitive personal data as a player name, username, or in public posts if you do not wish them to be publicly visible. <strong>Legal basis:</strong> Art. 6 (1) (f) GDPR (legitimate interest in operation, security, and interactive community features) and Art. 6 (1) (a)/(b) GDPR when voluntarily creating an account, setting a name, or submitting posts. <strong>Third-country transfer:</strong> Processing may occur in the USA; Cloudflare, Inc. is certified under the EU-US Data Privacy Framework (DPF) supplemented by EU Standard Contractual Clauses. More information: <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare Privacy Policy</a>.
          </p>

          <h2>4. Anti-Bot Protection for Login &amp; Feedback (Cloudflare Turnstile)</h2>
          <p>
            To protect against automated bots, spam, and abuse, the <strong>Cloudflare Turnstile</strong> widget (<code>challenges.cloudflare.com</code>, Cloudflare, Inc., USA) may be loaded when opening the login/registration dialog or submitting community posts; token verification is performed server-side by the Cloudflare Worker (with a server-side math/challenge fallback).
          </p>
          <p>
            During loading and verification, IP address and technical browser, device, and interaction signals are transmitted to Cloudflare. <strong>Legal basis:</strong> Art. 6 (1) (f) GDPR (legitimate interest in protecting the website from bots and spam). <strong>Third-country transfer:</strong> USA (EU-US Data Privacy Framework / EU Standard Contractual Clauses). More information: <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare Privacy Policy</a>.
          </p>

          <h2>5. Script Libraries, Webfonts &amp; Image Credits (100% Local)</h2>
          <ul>
            <li><strong>Locally served JavaScript &amp; 3D libraries (no external JS CDN):</strong> All 3D, graphics, and game libraries (including <code>Three.js</code> with addons/loaders and <code>Phaser</code>) are hosted directly on our own web server. There are <strong>no</strong> requests to external JavaScript CDNs such as <code>cdn.jsdelivr.net</code>, <code>cdnjs.cloudflare.com</code>, or <code>unpkg.com</code>.</li>
            <li><strong>Locally hosted webfonts (no Google Fonts requests):</strong> All webfonts used (including <em>Outfit</em> and <em>Plus Jakarta Sans</em> under the SIL Open Font License 1.1) are served as local <code>.woff2</code> files directly from our own web server. <strong>No</strong> connection is made to Google servers (<code>fonts.googleapis.com</code> / <code>fonts.gstatic.com</code>) and no IP address is transmitted to Google.</li>
            <li><strong>Wikimedia Commons &amp; Creative Commons (Photo Quizzes):</strong> All photographs in the photo quizzes (CPUs, GPUs, Phones/Smartphones, Mushrooms of the Aachen Region, Swiss Railway Locomotives) are served <strong>locally from our own web server</strong> — no automatic image requests are sent to <code>upload.wikimedia.org</code> during gameplay. Source and license links shown below photos are standard external hyperlinks to <code>commons.wikimedia.org</code> (Wikimedia Foundation, Inc., USA) or <code>creativecommons.org</code>; data is only transmitted if you actively click them. More information: <a href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy" target="_blank" rel="noopener noreferrer">Wikimedia Privacy Policy</a>.</li>
          </ul>

          <h2>6. Operator Notifications (Telegram Bot API)</h2>
          <p>
            When you submit a new post or reply on the Community Board, the Cloudflare Worker sends a server-side notification (title, text excerpt, target module, and chosen username — without your IP address) via the <strong>Telegram Bot API</strong> (<code>api.telegram.org</code>, Telegram FZ-LLC / Telegram Messenger Inc.) to the site operator so feedback can be reviewed and answered promptly.
          </p>
          <p>
            <strong>Legal basis:</strong> Art. 6 (1) (f) GDPR (efficient handling of community feedback and bug reports). <strong>Third-country transfer:</strong> Telegram also processes data outside the EU/EEA. Please do not include sensitive personal data in public posts. More information: <a href="https://telegram.org/privacy" target="_blank" rel="noopener noreferrer">Telegram Privacy Policy</a>.
          </p>

          <h2>7. Local Browser Storage (localStorage / sessionStorage) &amp; Cookies</h2>
          <p>
            This website sets <strong>no tracking, analytics, or advertising cookies</strong> and uses no analytics or ad services such as Google Analytics. To provide game, quiz, and convenience features, your browser stores data strictly locally on your device (via Web Storage / <code>localStorage</code> and occasionally short-lived <code>sessionStorage</code> cleared when closing the tab):
          </p>
          <ul>
            <li>your local personal bests, save states, graphics/display options, and progress (e.g. <code>arcade_scores_v1</code>, <code>arcade_global_summary_v1</code>, 3D Minesweeper saves <code>ms3d_*</code>, 3D Spider Solitaire, e-Roadtrip, Podracer, and 3D Explainer settings, plus local quiz leaderboards <code>arcade_quiz_board_*</code>),</li>
            <li>your optionally chosen player name for the leaderboard (<code>arcade_player_name</code>),</li>
            <li>display and preference settings (light/dark mode under <code>arcade_theme</code>, language preference under <code>arcade_lang</code>, sound mute under <code>arcade_muted</code>, read update badges under <code>arcade_seen_release_*</code>),</li>
            <li>quiz preferences and local anti-repeat history of already seen question IDs (<code>arcade_quiz_seen_v1:*</code>, round length <code>arcade_quiz_len</code>, relaxed untimed mode under <code>arcade_quiz_relaxed</code>),</li>
            <li>your optional login session for the Community Board (<code>arcade_auth_user_v1</code>, <code>arcade_auth_token_v1</code>, local password hash store <code>arcade_local_users_v1</code>) as well as cached posts and upvotes (<code>arcade_feedback_items_v1</code>, <code>arcade_feedback_votes_v1</code>).</li>
          </ul>
          <p>
            <strong>Legal basis:</strong> § 25 (2) No. 2 German TDDDG, as this local storage is strictly necessary for the expressly requested game, quiz, explainer, and feedback functionality. You can clear local storage completely at any time via your browser settings or using “Reset Progress” inside quiz modules.
          </p>

          <h2>8. Contacting Us by Email or Phone</h2>
          <p>
            If you contact us via email or phone, the details you provide are stored solely to handle your inquiry and are not shared with unrelated third parties (Art. 6 (1) (b) or (f) GDPR).
          </p>

          <h2>9. Your Rights</h2>
          <p>
            Under the GDPR, you generally have the right of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20), and objection (Art. 21 GDPR). You also have the right to lodge a complaint with a data protection supervisory authority (e.g. LDI NRW, Germany, Art. 77 GDPR). To request deletion of a leaderboard entry, user account, or comment, simply send a brief email to <a href="mailto:j.rudolph@yahoo.de">j.rudolph@yahoo.de</a>.
          </p>
        `
      }
    });
  }
})();
