/* ============================================================
   translate-button.js — "🌐 Translate" button with language list
   Bridgeman Downs Residents' Hub
   ============================================================
   Adds a "🌐 Translate" button under the page heading. Tapping it
   shows a short list of languages; choosing one translates the
   Hub into that language.

   HOW IT WORKS (plain English):
   The translation happens on the Hub's own pages (bdrv.au), using
   Google's free translation script. The chosen language is
   remembered, so every Hub page the resident opens afterwards is
   translated too — and all buttons, folders, searches and PIN
   sign-ins keep working normally. An "← English" button appears
   beside "Translate" to switch back.
   Google's script is only loaded for residents who have chosen a
   language; everyone else's pages are untouched.

   Loaded automatically by sidebar.js on every page that uses it.
   index.html (Home) loads it with its own <script> line.

   TO ADD OR REMOVE A LANGUAGE: edit the LANGUAGES list below.
   Each line is: Google's language code, then the language's name
   written in that language (so residents recognise their own).
   Google's codes: https://cloud.google.com/translate/docs/languages
   ============================================================ */

(function () {

  var LANGUAGES = [
    ['zh-TW', '中文 (繁體)  Chinese'],      // Traditional Chinese — Hong Kong / Taiwan
    ['fr',    'Français  French'],
    ['vi',    'Tiếng Việt  Vietnamese'],
    ['tl',    'Filipino'],
    ['hu',    'Magyar  Hungarian']
  ];

  var TRANSLATE_LABEL = '🌐 Translate';
  var ENGLISH_LABEL   = '← English';
  var HOME_SITE       = 'https://bdrv.au';

  // ── Remembering the chosen language ─────────────────────────
  // Google's script reads a small browser note (a "cookie") called
  // "googtrans" that says which language to show, e.g. /en/fr.

  function rootDomain() {
    var parts = window.location.hostname.split('.');
    return parts.length > 2 ? parts.slice(-2).join('.') : window.location.hostname;
  }

  function getChosenLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^\/]*\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function setChosenLang(lang) {
    var expire = lang ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    var value  = lang ? '/en/' + lang : '';
    // Set (or clear) it both for this exact address and for the whole bdrv.au site
    document.cookie = 'googtrans=' + value + '; path=/' + expire;
    if (window.location.hostname.indexOf('.') !== -1) {
      document.cookie = 'googtrans=' + value + '; path=/; domain=.' + rootDomain() + expire;
      document.cookie = 'googtrans=' + value + '; path=/; domain=' + window.location.hostname + expire;
    }
  }

  function chooseLanguage(lang) {
    setChosenLang(lang);
    window.location.reload();
  }

  // Someone who arrives on an old Google "translate.goog" copy of a page
  // (e.g. from a bookmark) is sent back to the real Hub page.
  if (/\.translate\.goog$/i.test(window.location.hostname)) {
    var params = new URLSearchParams(window.location.search);
    Array.from(params.keys()).forEach(function (k) { if (k.indexOf('_x_tr_') === 0) params.delete(k); });
    var q = params.toString();
    window.location.replace(HOME_SITE + window.location.pathname + (q ? '?' + q : '') +
      window.location.hash);
    return;
  }

  var currentLang = getChosenLang();

  // ── Load Google's translation script (only if a language is chosen) ──
  if (currentLang) {
    window.hubGoogleTranslateInit = function () {
      /* global google */
      new google.translate.TranslateElement(
        { pageLanguage: 'en', autoDisplay: false },
        'hub-gt-element'
      );
    };
    var gt = document.createElement('script');
    gt.src = 'https://translate.google.com/translate_a/element.js?cb=hubGoogleTranslateInit';
    document.head.appendChild(gt);
  }

  function addButton() {
    if (document.querySelector('.hub-translate')) return;   // already added

    // Styling — matches the Hub's navy/gold/cream palette.
    // The second half hides Google's own grey bar and pop-ups, since
    // our buttons do the same job.
    var style = document.createElement('style');
    style.textContent =
      '.hub-translate{ text-align:center; margin-top:10px; position:relative; }' +
      '.hub-translate .ht-btn{ display:inline-block; margin:0 4px; padding:6px 16px; border:1.5px solid #D4B860;' +
      '  border-radius:20px; color:#F6F2E7; background:transparent; text-decoration:none; cursor:pointer;' +
      '  font-family:inherit; font-size:15px; font-weight:600; line-height:1.4; }' +
      '.hub-translate .ht-btn:hover, .hub-translate .ht-btn:focus{ background:#D4B860; color:#263746; }' +
      '.hub-translate .ht-menu{ display:none; position:absolute; left:50%; transform:translateX(-50%);' +
      '  top:calc(100% + 6px); z-index:9999; min-width:220px; padding:6px; text-align:left;' +
      '  background:#263746; border:1.5px solid #D4B860; border-radius:10px; box-shadow:0 6px 18px rgba(0,0,0,.35); }' +
      '.hub-translate .ht-menu.open{ display:block; }' +
      '.hub-translate .ht-menu a{ display:block; padding:9px 12px; border-radius:6px; color:#F6F2E7;' +
      '  text-decoration:none; font-size:16px; }' +
      '.hub-translate .ht-menu a:hover, .hub-translate .ht-menu a:focus{ background:#D4B860; color:#263746; }' +
      '.hub-translate .ht-menu a.ht-current{ color:#D4B860; font-weight:700; }' +
      /* hide Google's banner, tooltip and highlight */
      '#hub-gt-element, .goog-te-banner-frame, iframe.skiptranslate, #goog-gt-tt, .goog-te-balloon-frame,' +
      '  .VIpgJd-ZVi9od-ORHb-OEVmcd, .VIpgJd-ZVi9od-aZ2wEe-wOHMyf{ display:none !important; }' +
      'body{ top:0 !important; }' +
      '.goog-text-highlight{ background:none !important; box-shadow:none !important; }';
    document.head.appendChild(style);

    // Hidden spot Google's script needs
    if (!document.getElementById('hub-gt-element')) {
      var gtDiv = document.createElement('div');
      gtDiv.id = 'hub-gt-element';
      document.body.appendChild(gtDiv);
    }

    // Some pages (e.g. view-document.html) have their own Translate button.
    // They set HUB_TRANSLATE_NO_BUTTON so the page is still translated,
    // but this button isn't added.
    if (window.HUB_TRANSLATE_NO_BUTTON) return;

    var box = document.createElement('div');
    box.className = 'hub-translate notranslate';   // "notranslate" keeps Google from translating the buttons
    box.setAttribute('translate', 'no');

    // "← English" button, shown only while a language is chosen
    if (currentLang) {
      var back = document.createElement('button');
      back.type = 'button';
      back.className = 'ht-btn';
      back.textContent = ENGLISH_LABEL;
      back.title = 'Return to the English Hub';
      back.addEventListener('click', function () { chooseLanguage(''); });
      box.appendChild(back);
    }

    // "🌐 Translate" button that opens the language list
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ht-btn';
    btn.textContent = TRANSLATE_LABEL;
    btn.setAttribute('aria-expanded', 'false');
    box.appendChild(btn);

    var menu = document.createElement('div');
    menu.className = 'ht-menu';
    LANGUAGES.forEach(function (lang) {
      var a = document.createElement('a');
      a.href = '#';
      a.textContent = lang[1];
      if (lang[0] === currentLang) { a.className = 'ht-current'; a.textContent += '  ✓'; }
      a.addEventListener('click', function (e) {
        e.preventDefault();
        chooseLanguage(lang[0]);
      });
      menu.appendChild(a);
    });
    box.appendChild(menu);

    function setOpen(open) {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!menu.classList.contains('open'));
    });
    // Close the list when tapping anywhere else, or pressing Esc
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

    // Put it at the bottom of the page heading; if a page has no heading,
    // float it in the top-right corner instead.
    var header = document.querySelector('header');
    if (header) {
      header.appendChild(box);
    } else {
      box.style.cssText = 'position:fixed; top:10px; right:10px; z-index:9999; margin:0;';
      btn.style.background = '#263746';
      if (back) back.style.background = '#263746';
      menu.style.left = 'auto'; menu.style.right = '0'; menu.style.transform = 'none';
      document.body.appendChild(box);
    }
  }

  // Wait until the page (and sidebar.js's date line) is in place
  function whenReady() { setTimeout(addButton, 0); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', whenReady);
  } else {
    whenReady();
  }

})();
