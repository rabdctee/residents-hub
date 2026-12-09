/* ============================================================
   translate-button.js — "🌐 Translate" button with language list
   Bridgeman Downs Residents' Hub
   ============================================================
   Adds a "🌐 Translate" button under the page heading. Tapping it
   shows a short list of languages; choosing one opens the same
   page in Google Translate in that language.

   While a resident is reading a translated copy, an "← English"
   button appears beside it so they can return to the normal Hub,
   and the list lets them switch to another language.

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

  // Are we already looking at Google's translated copy of the page?
  var onTranslatedCopy = /\.translate\.goog$/i.test(window.location.hostname);

  // Which language is showing now (only on a translated copy)
  var currentLang = new URLSearchParams(window.location.search).get('_x_tr_tl') || '';

  // Web address of the normal English page (strips Google's extra settings)
  function englishUrl() {
    if (!onTranslatedCopy) return window.location.href;
    var params = new URLSearchParams(window.location.search);
    Array.from(params.keys()).forEach(function (k) {
      if (k.indexOf('_x_tr_') === 0) params.delete(k);
    });
    var query = params.toString();
    return HOME_SITE + window.location.pathname + (query ? '?' + query : '') + window.location.hash;
  }

  // Web address of this page translated into the chosen language
  function translatedUrl(lang) {
    return 'https://translate.google.com/translate?sl=en&tl=' + lang +
           '&hl=en&u=' + encodeURIComponent(englishUrl());
  }

  function addButton() {
    if (document.querySelector('.hub-translate')) return;   // already added

    // Styling — matches the Hub's navy/gold/cream palette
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
      '.hub-translate .ht-menu a.ht-current{ color:#D4B860; font-weight:700; }';
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.className = 'hub-translate notranslate';   // "notranslate" keeps Google from translating the buttons
    box.setAttribute('translate', 'no');

    // "← English" button, shown only on a translated copy
    if (onTranslatedCopy) {
      var back = document.createElement('a');
      back.className = 'ht-btn';
      back.href = englishUrl();
      back.textContent = ENGLISH_LABEL;
      back.title = 'Return to the English Hub';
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
      a.href = translatedUrl(lang[0]);
      a.textContent = lang[1];
      if (lang[0] === currentLang) { a.className = 'ht-current'; a.textContent += '  ✓'; }
      a.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = translatedUrl(lang[0]);   // worked out at click time, so it includes the current section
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
