/* ============================================================
   sidebar.js — Shared Navigation Sidebar
   Bridgeman Downs Residents' Hub
   ============================================================
   Drop this script into any Hub page:
     <script src="sidebar.js"></script>
   Place it just inside <body>, before any other content.
   The script injects the sidebar CSS and HTML automatically.
   The current page is highlighted based on the filename.
   ============================================================ */

(function () {

  // ── TRANSLATE BUTTON ─────────────────────────────────────────
  // Loads translate-button.js (the "中文 · Translate" button under the
  // page heading) from the same folder as this sidebar.js file.
  (function () {
    var me = document.currentScript;
    var tr = document.createElement('script');
    tr.src = (me && me.src) ? me.src.replace(/sidebar\.js(\?.*)?$/, 'translate-button.js') : 'translate-button.js';
    document.head.appendChild(tr);
    // Shows or hides the booking links (change yes/no in bookings-switch.js)
    var bs = document.createElement('script');
    bs.src = tr.src.replace('translate-button.js', 'bookings-switch.js');
    document.head.appendChild(bs);
  })();

  // ── GOOGLE ANALYTICS ─────────────────────────────────────────
  // Loads Google's tracking script and starts it up, on every page
  // that includes sidebar.js. Replaces the same snippet Google gave
  // you (the one currently pasted directly into index.html) so you
  // don't have to add it to every page by hand.
  (function () {
    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-V5X3VEVK8R';
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'G-V5X3VEVK8R');
  })();

  // ── CLEAN UP LITERAL \n TEXT ────────────────────────────────
  // VS Code find-and-replace without regex mode inserts a literal \n
  // character instead of a real line break. This removes it immediately.
  function cleanLiteralNewline() {
    var nodes = document.body ? document.body.childNodes : [];
    for (var i = nodes.length - 1; i >= 0; i--) {
      if (nodes[i].nodeType === 3 && nodes[i].nodeValue === '\\n') {
        nodes[i].parentNode.removeChild(nodes[i]);
      }
    }
  }
  // Run immediately and again after DOM is ready
  cleanLiteralNewline();
  document.addEventListener('DOMContentLoaded', cleanLiteralNewline);

  // ── CSS ────────────────────────────────────────────────────
  var css = `
    :root{
      --hub-navy:#263746;
      --hub-navy-panel:#2E4256;
      --hub-navy-hover:#324A5F;
      --hub-navy-active:#3a5872;
      --hub-gold:#D4B860;
      --hub-cream:#F6F2E7;
      --hub-charcoal:#3F4143;
    }
    /* Sidebar layout wrapper */
    .hub-wrapper {
      display: flex;
      align-items: flex-start;
      width: 100%;
      background: var(--hub-navy);
    }
    .hub-sidebar {
      width: 260px;
      flex-shrink: 0;
      padding: 14px 10px;
      border-right: 2px solid var(--hub-charcoal);
      background: var(--hub-navy);
      align-self: flex-start;
      position: sticky;
      top: 0;
      max-height: 100vh;
      overflow-y: auto;
    }
    .hub-main {
      flex: 1;
      min-width: 0;
    }

    /* Sidebar card */
    .sb-section {
      background: var(--hub-navy-panel);
      border: 1px solid var(--hub-charcoal);
      border-radius: 6px;
      overflow: hidden;
      margin-bottom: 10px;
    }
    .sb-heading {
      background: var(--hub-navy);
      color: var(--hub-gold);
      font-size: 0.68em;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      padding: 9px 12px;
      line-height: 1.5;
    }

    /* Sidebar links */
    .sb-links { list-style: none; }
    .sb-links li a {
      display: block;
      padding: 8px 12px;
      font-size: 17px;
      font-weight: 700;
      color: var(--hub-cream);
      border-bottom: 1px solid var(--hub-charcoal);
      transition: background 0.15s;
      text-decoration: none;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .sb-links li:last-child a { border-bottom: none; }
    .sb-links li a:hover    { background: var(--hub-navy-hover); font-weight: 600; }
    .sb-links li a.sb-active { background: var(--hub-navy-hover); font-weight: 700; color: var(--hub-gold); border-left: 3px solid var(--hub-gold); padding-left: 9px; }
    .sb-links li a.sb-active:hover { background: var(--hub-navy-active); }
    .sb-links li a.sb-lock  { color: #7a5200; background: #fffdf5; }
    .sb-links li a.sb-lock:hover { background: #fff3cc; }
    .sb-notice-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #cc0000;
      color: white;
      font-size: 11px;
      font-weight: 700;
      min-width: 18px;
      height: 18px;
      border-radius: 9px;
      padding: 0 5px;
      margin-left: 7px;
      vertical-align: middle;
      line-height: 1;
      font-family: Arial, sans-serif;
    }

    /* Accordion headers */
    .sb-acc-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      cursor: pointer;
      font-size: 17px;
      font-weight: 700;
      color: var(--hub-cream);
      border-bottom: 1px solid var(--hub-charcoal);
      background: var(--hub-navy-panel);
      transition: background 0.15s;
      user-select: none;
      white-space: nowrap;
    }
    .sb-acc-header:hover,
    .sb-acc-header.open { background: var(--hub-navy-hover); }
    .sb-acc-header.open { border-left: 3px solid var(--hub-gold); padding-left: 9px; }
    .sb-acc-arrow {
      font-size: 0.6em;
      color: var(--hub-gold);
      transition: transform 0.2s;
      margin-left: 4px;
      flex-shrink: 0;
    }
    .sb-acc-header.open .sb-acc-arrow { transform: rotate(180deg); }

    /* Accordion bodies */
    .sb-acc-body { display: none; }
    .sb-acc-body.open {
      display: block;
      background: var(--hub-navy);
      border-bottom: 1px solid var(--hub-charcoal);
    }
    .sb-acc-body .sb-links li a {
      padding-left: 22px;
      font-size: 15px;
      color: var(--hub-cream);
      border-bottom: 1px solid var(--hub-charcoal);
    }
    .sb-acc-body .sb-links li:last-child a { border-bottom: none; }
    .sb-acc-body .sb-links li a:hover {
      background: var(--hub-navy-hover);
      color: var(--hub-gold);
      font-weight: 600;
    }
    .sb-acc-body .sb-links li a.sb-active {
      background: var(--hub-navy-hover);
      color: var(--hub-gold);
      font-weight: 700;
      border-left: 3px solid var(--hub-gold);
      padding-left: 19px;
    }

    /* Breadcrumb bar */
    .sb-breadcrumb {
      background: var(--hub-navy-panel);
      border-bottom: 2px solid var(--hub-charcoal);
      padding: 10px 22px;
      font-size: 0.82em;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .sb-breadcrumb a {
      color: var(--hub-cream);
      text-decoration: none;
      font-weight: 700;
      background: var(--hub-navy);
      border: 1px solid var(--hub-charcoal);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 0.95em;
      transition: all 0.15s;
    }
    .sb-breadcrumb a:hover { background: var(--hub-gold); color: var(--hub-navy); }
    .sb-breadcrumb span { color: var(--hub-cream); opacity: 0.55; font-size: 0.9em; }
    .sb-breadcrumb strong { color: var(--hub-cream); font-weight: 600; }

    /* Hub footer */
    .hub-footer {
      background: var(--hub-navy-panel);
      padding: 16px 30px;
      text-align: center;
      color: var(--hub-cream);
      opacity: 0.85;
      border-top: 1px solid var(--hub-charcoal);
      font-size: 0.85em;
      width: 100%;
    }

    /* Responsive */
    @media (max-width: 900px) {
      .hub-sidebar { width: 230px; }
    }
    /* Font size control */
    .sb-font-ctrl {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 8px 12px;
      border-top: 1px solid var(--hub-charcoal);
      margin-top: 4px;
    }
    .sb-font-ctrl span {
      font-size: 0.72em;
      color: var(--hub-cream);
      opacity: 0.7;
      margin-right: 2px;
    }
    .sb-font-btn {
      font-weight: 700;
      padding: 3px 8px;
      border: 1.5px solid var(--hub-charcoal);
      border-radius: 6px;
      background: var(--hub-navy);
      color: var(--hub-cream);
      cursor: pointer;
      font-family: inherit;
      transition: background 0.15s;
      line-height: 1.4;
    }
    .sb-font-btn:hover { background: var(--hub-navy-hover); }
    .sb-font-btn.sb-font-active { background: var(--hub-gold); color: var(--hub-navy); border-color: var(--hub-gold); }
    .sb-font-btn.sb-sz-sm { font-size: 11px; }
    .sb-font-btn.sb-sz-md { font-size: 14px; }
    .sb-font-btn.sb-sz-lg { font-size: 17px; }

    /* Header date block — injected by sidebar.js */
    .sb-header-date {
      margin-top: 10px;
      text-align: center;
      font-size: 0.82em;
      opacity: 0.88;
      line-height: 1.6;
    }
    .sb-header-date strong {
      display: block;
      font-size: 1.05em;
    }

    @media (max-width: 768px) {
      .hub-wrapper {
        flex-direction: column;
        align-items: stretch;
      }
      .hub-sidebar {
        width: 100%;
        border-right: none;
        border-bottom: 2px solid var(--hub-charcoal);
        align-self: auto;
        position: static;
        max-height: none;
        overflow-y: visible;
        z-index: auto;
      }
      .hub-main {
        width: 100%;
        min-width: 0;
      }
      .hub-main .container,
      .hub-main .page-wrapper {
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        box-shadow: none !important;
      }
    }

    /* Force plain black-on-white for printing, overriding the
       on-screen navy/gold palette so pages don't waste toner
       printing a dark background */
    @media print {
      .hub-sidebar, .sb-breadcrumb { display: none !important; }
      body, .hub-wrapper, .hub-main, .container, .page-wrapper,
      .sb-section, .sb-heading, .sb-acc-header, .sb-acc-body,
      .hub-footer {
        background: #ffffff !important;
        color: #000000 !important;
        border-color: #999999 !important;
      }
      a { color: #000000 !important; }
    }


  `;

  // ── INJECT CSS ─────────────────────────────────────────────
  var styleEl = document.createElement('style');
  styleEl.textContent = css + '\nhtml:not(.show-bookings) .booking-link{ display:none !important; }';
  document.head.appendChild(styleEl);

  // ── DETERMINE CURRENT PAGE ─────────────────────────────────
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  // Handle index.html called as just "/" or ""
  if (currentPage === '' || currentPage === '/') currentPage = 'index.html';

  function isActive(href) {
    if (!href) return false;
    var page = href.split('/').pop();
    return page === currentPage;
  }

  function link(href, label, extraClass) {
    var cls = 'sb-links-a';
    if (isActive(href)) cls += ' sb-active';
    if (extraClass)     cls += ' ' + extraClass;
    return '<li><a href="' + href + '"' +
      (cls.trim() ? ' class="' + cls.trim() + '"' : '') +
      '>' + label + '</a></li>';
  }

  // ── BUILD SIDEBAR HTML ─────────────────────────────────────
  // Determine which accordion group should auto-open
  var whatsOnPages  = ['fireside-talks.html','concerts.html','sports-hub.html'];
  var communityPages = ['classifieds.html','community-life.html','savings.html','travel-gallery.html','travel-photos-submit.html','charities.html'];
  var worldNewsPages = ['news.html','whats-new.html'];
  var villagePages  = ['our-story.html','memories.html','village-map.html'];
  var infoPages      = ['info-sessions.html','useful-links.html','getting-around.html','how-to.html','contacts.html'];

  var openWhatsOn   = whatsOnPages.some(isActive)    ? ' open' : '';
  var openCommunity = communityPages.some(isActive)  ? ' open' : '';
  var openWorldNews = worldNewsPages.some(isActive)  ? ' open' : '';
  var openVillage   = villagePages.some(isActive)    ? ' open' : '';
  var openInfo      = infoPages.some(isActive)       ? ' open' : '';

  // ⚠️ THE MENU LIVES IN TWO PLACES. If you change this menu, also change the
  // other copy inside index.html (the Home page has its own menu, near the
  // "LEFT SIDEBAR" note). Links to Home-page sections here open index.html at
  // that section (index.html#… or ?page=…); in index.html they use showPage('…').
  var sidebarHTML = `
    <aside class="hub-sidebar" id="hubSidebar">
      <div class="sb-section">
        <div class="sb-heading">
          Click a <span style="font-size:1.1em;">&#9660;</span> arrow to see what's here
        </div>

        <!-- Home — always visible -->
        <ul class="sb-links">
          <li><a href="index.html"${isActive('index.html') ? ' class="sb-active"' : ''}>🏠 Home</a></li>
        </ul>

       <!-- Welcome to BDRV -->
      <ul class="sb-links">
      <li><a href="welcome.html"${isActive('welcome.html') ? ' class="sb-active"' : ''}>🌟 Welcome to BDRV</a></li>
      </ul>

      <!-- Bookings (shown or hidden by bookings-switch.js) -->
      <ul class="sb-links booking-link">
      <li><a href="book-mrc.html"${isActive('book-mrc.html') ? ' class="sb-active"' : ''} style="font-weight:700;">📅 Book the MRC</a></li>
      <li><a href="book-gym.html"${isActive('book-gym.html') ? ' class="sb-active"' : ''} style="font-weight:700;">🏋️ Book the Gym</a></li>
      </ul>

      <!-- World News -->
        <div class="sb-acc-header${openWorldNews}" onclick="sbToggle('sba-worldnews')">
          🌏 World News <span class="sb-acc-arrow">▼</span>
        </div>
        <div class="sb-acc-body${openWorldNews}" id="sba-worldnews">
      <ul class="sb-links">
            <li><a href="news.html"${isActive('news.html') ? ' class="sb-active"' : ''}>🌏 Major Media Outlets</a></li>
        <li><a href="whats-new.html"${isActive('whats-new.html') ? ' class="sb-active"' : ''}>📰 The Roundup</a></li>
      </ul>
        </div>

      <!-- What's On -->
        <div class="sb-acc-header${openWhatsOn}" onclick="sbToggle('sba-whatson')">
          🎉 What's On <span class="sb-acc-arrow">▼</span>
        </div>
        <div class="sb-acc-body${openWhatsOn}" id="sba-whatson">
          <ul class="sb-links">
            <li><a href="index.html" onclick="if(window.showPage){showPage('newsletter');return false;}else{window.location.href='index.html#newsletter';return false;}">📰 Newsletters</a></li>
            <li><a href="index.html" onclick="if(window.showPage){showPage('events');return false;}else{window.location.href='index.html#events';return false;}">🗓️ Calendar</a></li>
            <li><a href="index.html" onclick="if(window.showPage){showPage('events-list');return false;}else{window.location.href='index.html#events-list';return false;}">🎉 Events</a></li>
            <li><a href="fireside-talks.html"${isActive('fireside-talks.html') ? ' class="sb-active"' : ''}>☕ Fireside Talks</a></li>
            <li><a href="concerts.html"${isActive('concerts.html') ? ' class="sb-active"' : ''}>🎵 City Hall Concerts</a></li>
            <li><a href="sports-hub.html"${isActive('sports-hub.html') ? ' class="sb-active"' : ''}>🏆 Sports Hub</a></li>
            <li><a href="event-gallery.html"${isActive('event-gallery.html') ? ' class="sb-active"' : ''}>📷 Event Photos &amp; Videos <span class="sb-notice-badge" id="sb-event-badge" style="display:none;">0</span></a></li>
          </ul>
        </div>

        <!-- Our Village -->
        <div class="sb-acc-header${openVillage}" onclick="sbToggle('sba-village')">
          🏡 Our Village <span class="sb-acc-arrow">▼</span>
        </div>
        <div class="sb-acc-body${openVillage}" id="sba-village">
          <ul class="sb-links">
            <li><a href="our-story.html"${isActive('our-story.html') ? ' class="sb-active"' : ''}>📜 History</a></li>
            <li><a href="memories.html"${isActive('memories.html') ? ' class="sb-active"' : ''}>🕰️ Down Memory Lane</a></li>
            <li><a href="village-map.html"${isActive('village-map.html') ? ' class="sb-active"' : ''}>🗺️ Village Map</a></li>
          </ul>
        </div>
         
         <!-- Community -->
        <div class="sb-acc-header${openCommunity}" onclick="sbToggle('sba-community')">
          🧑‍🤝‍🧑 Our Community <span class="sb-acc-arrow">▼</span>
        </div>
        <div class="sb-acc-body${openCommunity}" id="sba-community">
          <ul class="sb-links">
            <li><a href="index.html" onclick="if(window.showPage){showPage('activity-contacts');return false;}else{window.location.href='index.html#activity-contacts';return false;}">🚶 Activities &amp; Contacts</a></li>
            <li><a href="community-life.html"${isActive('community-life.html') ? ' class="sb-active"' : ''}>🎨 Artists &amp; Creators</a></li>
            <li><a href="charities.html"${isActive('charities.html') ? ' class="sb-active"' : ''}>💛 Charities We Support</a></li>
            <li><a href="classifieds.html"${isActive('classifieds.html') ? ' class="sb-active"' : ''}>📌 Classifieds</a></li>
            <li><a href="savings.html"${isActive('savings.html') ? ' class="sb-active"' : ''}>💲 Price Checker</a></li>
            <li><a href="travel-gallery.html"${isActive('travel-gallery.html') ? ' class="sb-active"' : ''}>✈️ Travel Pics</a></li>
          </ul>
        </div>

        <!-- Helpful Information -->
        <div class="sb-acc-header${openInfo}" onclick="sbToggle('sba-info')">
          📚 Helpful Information <span class="sb-acc-arrow">▼</span>
        </div>
        <div class="sb-acc-body${openInfo}" id="sba-info">
          <ul class="sb-links">
            <li><a href="getting-around.html"${isActive('getting-around.html') ? ' class="sb-active"' : ''}>🚌 Getting Around</a></li>
            <li><a href="how-to.html"${isActive('how-to.html') ? ' class="sb-active"' : ''}>❓ Help &amp; How To</a></li>
            <li><a href="info-sessions.html"${isActive('info-sessions.html') ? ' class="sb-active"' : ''}>🎤 Information Sessions</a></li>
            <li><a href="useful-links.html"${isActive('useful-links.html') ? ' class="sb-active"' : ''}>🔗 Useful Links</a></li>
            ${isActive('how-to.html') ? `
            <li style="background:var(--hub-navy-hover);"><a href="#group-getting-started" style="padding-left:30px;font-size:0.8em;color:var(--hub-cream);">🚀 Getting Started</a></li>
            <li style="background:var(--hub-navy-hover);"><a href="#group-apps-services"   style="padding-left:30px;font-size:0.8em;color:var(--hub-cream);">📱 Phones, TV &amp; Email</a></li>
            <li style="background:var(--hub-navy-hover);"><a href="#group-photos"          style="padding-left:30px;font-size:0.8em;color:var(--hub-cream);">📷 Managing Photos</a></li>
            <li style="background:var(--hub-navy-hover);"><a href="#group-home"          style="padding-left:30px;font-size:0.8em;color:var(--hub-cream);">🏠 Around Your Home</a></li>
            <li style="background:var(--hub-navy-hover);"><a href="#group-staying-safe"    style="padding-left:30px;font-size:0.8em;color:var(--hub-cream);">🔒 Staying Safe</a></li>
            <li style="background:var(--hub-navy-hover);"><a href="#group-new-tech"        style="padding-left:30px;font-size:0.8em;color:var(--hub-cream);">🤖 New Technology</a></li>
            ` : ''}
            <li><a href="index.html" onclick="if(window.showPage){showPage('contact');return false;}else{window.location.href='index.html?page=contact';return false;}"${isActive('contacts.html') ? ' class="sb-active"' : ''}>📞 Contacts</a></li>
            <li><a href="index.html" onclick="if(window.showPage){showPage('about');return false;}else{window.location.href='index.html?page=about';return false;}">ℹ️ About This Website</a></li>
          </ul>
        </div>

         <!-- Raise a Concern — always visible -->
         <ul class="sb-links">
          <li><a href="raise-a-concern.html" class="sb-lock${isActive('raise-a-concern.html') ? ' sb-active' : ''}">💬 Raise a Concern</a></li>
        </ul>

         <!-- Residents Only — always visible -->
         <ul class="sb-links">
          <li><a href="community-info.html" class="sb-lock${isActive('community-info.html') ? ' sb-active' : ''}">🔒 Residents Only</a></li>
          <li><a href="residents-contact-list.html" class="sb-lock${isActive('residents-contact-list.html') ? ' sb-active' : ''}">📒 Residents Contact List</a></li>
        </ul>

      </div>

    </aside>
  `;


  // Remove any stray literal \n text that may appear if regex mode was off during find-replace
  document.addEventListener('DOMContentLoaded', function() {
    document.body.childNodes.forEach(function(n) {
      if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim() === '\\n') {
        n.parentNode.removeChild(n);
      }
    });
  });

  // ── RC NOTICES BADGE ──────────────────────────────────────
  // Fetches the notices CSV, counts Active notices newer than the
  // resident's last visit to rc-notices.html, and shows a red
  // numbered badge on the sidebar link.
  // NOTE: the actual fetch is deferred to DOMContentLoaded (below)
  // so that the sidebar span exists in the page before we try to
  // update it.
  var RC_BADGE_CSV   = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTDoXL1CzYqasSKrJtvSePxx7n_MpeyrMhyGZ1Dp_4TfQ_WBxQnXURkwgpeypLlROz-x6DmpBle3BE-/pub?gid=0&single=true&output=csv';
  var RC_BADGE_LS_KEY = 'rcNoticesLastVisit';

  // If currently on rc-notices.html, record visit now (before fetch runs)
  if (window.location.pathname.indexOf('rc-notices.html') !== -1) {
    localStorage.setItem(RC_BADGE_LS_KEY, Date.now().toString());
  }

  // ── EVENT PHOTOS & VIDEOS BADGE ───────────────────────────
  // Same idea as the RC Notices badge above, fed by the EventMedia
  // sheet published to the web (File > Share > Publish to web > CSV).
  var EVENT_BADGE_CSV    = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR5enBRJgr5hzkTZIBBZX81YMNdNe9Rh2L7HCzk5W7DpiAZGfPqFMwvkRAqXrp4diDcGDrFtctZUe8a/pub?gid=0&single=true&output=csv';
  var EVENT_BADGE_LS_KEY = 'eventGalleryLastVisit';

  // If currently on event-gallery.html, record visit now (before fetch runs)
  if (window.location.pathname.indexOf('event-gallery.html') !== -1) {
    localStorage.setItem(EVENT_BADGE_LS_KEY, Date.now().toString());
  }


  // Find the body's first meaningful child after header/breadcrumbs
  // Strategy: wrap everything in body inside hub-wrapper > sidebar + hub-main
  document.addEventListener('DOMContentLoaded', function () {

    var body = document.body;

    // Create wrapper
    var wrapper = document.createElement('div');
    wrapper.className = 'hub-wrapper';

    // Create sidebar
    var sidebarDiv = document.createElement('div');
    sidebarDiv.innerHTML = sidebarHTML.trim();
    var aside = sidebarDiv.firstChild;

    // Create main content div
    var mainDiv = document.createElement('div');
    mainDiv.className = 'hub-main';

    // Find the container that holds the page content
    // Most Hub pages use .container or .page-wrapper or direct body children
    // Find the main page container
    var container = document.querySelector('.container');
    
    // If page-wrapper is inside container, use container
    // If page-wrapper is standalone, use it
    if (!container) {
      container = document.querySelector('.page-wrapper');
    }

    if (container) {
      // Insert hub-wrapper before the container, move container inside hub-main
      container.parentNode.insertBefore(wrapper, container);
      wrapper.appendChild(aside);
      wrapper.appendChild(mainDiv);
      mainDiv.appendChild(container);
    } else {
      // Fallback: wrap all direct body children except scripts
      var children = Array.from(body.childNodes).filter(function(n) {
        return !(n.nodeName === 'SCRIPT');
      });
      body.appendChild(wrapper);
      wrapper.appendChild(aside);
      wrapper.appendChild(mainDiv);
      children.forEach(function (child) {
        mainDiv.appendChild(child);
      });
    }

    // ── INJECT BREADCRUMB BAR ──────────────────────────────
    // Add "Home › Page Name" bar after header, inside hub-main
    // Only add if one doesn't already exist
    if (!document.querySelector('.sb-breadcrumb')) {
      var header = document.querySelector('header');
      if (header) {
        // Get page title from <title> tag, stripping " | Bridgeman Downs..."
        var titleFull  = document.title || '';
        var pageTitle  = titleFull.split('|')[0].trim();
        // Don't show breadcrumb on home page
        if (currentPage !== 'index.html') {
          var bc = document.createElement('div');
          bc.className = 'sb-breadcrumb';
          bc.innerHTML =
            '<a href="index.html" style="font-weight:600;">🏠 Home</a>' +
            '<span>›</span>' +
            '<strong>' + pageTitle + '</strong>';
          // Insert after header inside hub-main (header is inside container/hub-main)
          if (header.nextSibling) {
            header.parentNode.insertBefore(bc, header.nextSibling);
          } else {
            header.parentNode.appendChild(bc);
          }
        }
      }
    }

  // ── DATE BLOCK ────────────────────────────────────────────
  // Appends a centred day/date line at the bottom of the page header.
  // Only added if the header exists and doesn't already have one.
  (function() {
    var header = document.querySelector('header');
    if (header && !header.querySelector('.sb-header-date')) {
      var now = new Date();
      var dateStr = now.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
      var dayStr  = now.toLocaleDateString('en-AU', { weekday: 'long' });
      var dateDiv = document.createElement('div');
      dateDiv.className = 'sb-header-date';
      dateDiv.innerHTML = '<strong>' + dayStr + '</strong><span>' + dateStr + '</span>';
      header.appendChild(dateDiv);
    }
  })();

  // ── RC NOTICES BADGE FETCH ────────────────────────────────
  // Runs here so the sidebar span is guaranteed to exist in the DOM.
  if (window.location.pathname.indexOf('rc-notices.html') === -1) {
    var lastVisit = localStorage.getItem(RC_BADGE_LS_KEY) ? parseInt(localStorage.getItem(RC_BADGE_LS_KEY)) : 0;

    function parseTimestamp(ts) {
      try {
        var parts = ts.trim().split(' ');
        var d = parts[0].split('/');
        var t = parts[1] ? parts[1].split(':') : ['0','0'];
        return new Date(parseInt(d[2]), parseInt(d[1])-1, parseInt(d[0]),
                        parseInt(t[0]), parseInt(t[1])).getTime();
      } catch(e) { return 0; }
    }

    function parseCSVRowsForBadge(text) {
      var rows = [], row = [], cur = '', inQ = false;
      for (var i = 0; i < text.length; i++) {
        var c = text[i], n = text[i+1];
        if (inQ) {
          if (c==='"' && n==='"') { cur+='"'; i++; }
          else if (c==='"') { inQ=false; }
          else { cur+=c; }
        } else {
          if (c==='"') { inQ=true; }
          else if (c===',') { row.push(cur); cur=''; }
          else if (c==='\r' && n==='\n') { row.push(cur); rows.push(row); row=[]; cur=''; i++; }
          else if (c==='\n'||c==='\r') { row.push(cur); rows.push(row); row=[]; cur=''; }
          else { cur+=c; }
        }
      }
      if (cur||row.length) { row.push(cur); rows.push(row); }
      return rows;
    }

    fetch(RC_BADGE_CSV + '&t=' + Date.now())
      .then(function(r) { return r.text(); })
      .then(function(csv) {
        var rows  = parseCSVRowsForBadge(csv);
        var count = 0;
        for (var i = 1; i < rows.length; i++) {
          var cols   = rows[i];
          var ts     = cols[0] ? cols[0].trim() : '';
          var status = cols[5] ? cols[5].trim() : '';
          if (status === 'Active' && parseTimestamp(ts) > lastVisit) count++;
        }
        if (count > 0) {
          var badge = document.getElementById('sb-rc-badge');
          if (badge) {
            badge.textContent   = count;
            badge.style.display = 'inline-flex';
          }
        }
      })
      .catch(function() {});


  }

  // ── EVENT PHOTOS & VIDEOS BADGE FETCH ─────────────────────
  // Counts EventMedia rows submitted since the resident's last visit
  // to event-gallery.html. Reuses the CSV/timestamp helpers above.
  if (window.location.pathname.indexOf('event-gallery.html') === -1) {
    var eventLastVisit = localStorage.getItem(EVENT_BADGE_LS_KEY) ? parseInt(localStorage.getItem(EVENT_BADGE_LS_KEY)) : 0;

    fetch(EVENT_BADGE_CSV + '&t=' + Date.now())
      .then(function(r) { return r.text(); })
      .then(function(csv) {
        var rows  = parseCSVRowsForBadge(csv);
        var count = 0;
        for (var i = 1; i < rows.length; i++) {
          var ts = rows[i][0] ? rows[i][0].trim() : '';
          if (parseTimestamp(ts) > eventLastVisit) count++;
        }
        if (count > 0) {
          var badge = document.getElementById('sb-event-badge');
          if (badge) {
            badge.textContent   = count;
            badge.style.display = 'inline-flex';
          }
        }
      })
      .catch(function() {});
  }

  // ── FONT SIZE CONTROL ─────────────────────────────────────
    var savedSize = localStorage.getItem('hubFontSize') || '18';
    document.body.style.fontSize = savedSize + 'px';

    var fontCtrl = document.createElement('div');
    fontCtrl.className = 'sb-font-ctrl';
    fontCtrl.innerHTML =
      '<span>Text size:</span>' +
      '<button class="sb-font-btn sb-sz-sm' + (savedSize==='16'  ? ' sb-font-active' : '') + '" data-size="16">A\u2212</button>' +
      '<button class="sb-font-btn sb-sz-md' + (savedSize==='18'  ? ' sb-font-active' : '') + '" data-size="18">A</button>' +
      '<button class="sb-font-btn sb-sz-lg' + (savedSize==='21'  ? ' sb-font-active' : '') + '" data-size="21">A+</button>';

    var sbSection = document.querySelector('.sb-section');
    if (sbSection) sbSection.appendChild(fontCtrl);

    fontCtrl.querySelectorAll('.sb-font-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var size = btn.getAttribute('data-size');
        document.body.style.fontSize = size + 'px';
        localStorage.setItem('hubFontSize', size);
        fontCtrl.querySelectorAll('.sb-font-btn').forEach(function(b) {
          b.classList.remove('sb-font-active');
        });
        btn.classList.add('sb-font-active');
      });
    });

  }); // end DOMContentLoaded

  // ── ACCORDION TOGGLE ──────────────────────────────────────
  window.sbToggle = function (id) {
    var body   = document.getElementById(id);
    if (!body) return;
    var header = body.previousElementSibling;
    var isOpen = body.classList.contains('open');
    // Close all
    document.querySelectorAll('.sb-acc-body').forEach(function (b) {
      b.classList.remove('open');
    });
    document.querySelectorAll('.sb-acc-header').forEach(function (h) {
      h.classList.remove('open');
    });
    // Open clicked (unless already open)
    if (!isOpen) {
      body.classList.add('open');
      if (header) header.classList.add('open');
    }
  };



})();
