/* Village Recipe Collection – shared helpers used by the recipe, submit and admin pages. */
(function () {
  var C = window.RECIPES_CONFIG || {};

  function apiReady() {
    return C.API_URL && C.API_URL.indexOf('PASTE_') !== 0;
  }

  function apiGet(params) {
    var q = Object.keys(params).map(function (k) {
      return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
    }).join('&');
    return fetch(C.API_URL + '?' + q).then(function (r) { return r.json(); });
  }

  // Plain-text body keeps the request "simple", so Apps Script accepts it from the Hub
  function apiPost(body) {
    return fetch(C.API_URL, { method: 'POST', body: JSON.stringify(body) })
      .then(function (r) { return r.json(); });
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function lines(s) {
    return String(s || '').split(/\n/).map(function (l) {
      return l.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').trim();   // drop typed bullets / numbers
    }).filter(Boolean);
  }

  // All cuisines: the standard list first, then any extra ones from approved recipes
  function allCuisines(extra) {
    var out = (C.CUISINES || []).slice();
    (extra || []).forEach(function (c) {
      if (c && out.map(function (x) { return x.toLowerCase(); }).indexOf(String(c).toLowerCase()) < 0) out.push(c);
    });
    return out;
  }

  // Draw a resident-submitted recipe into `box` (text only – never HTML)
  function renderRecipe(box, r) {
    box.innerHTML = '';
    box.appendChild(el('h1', '', r.title));
    if (r.subtitle) box.appendChild(el('p', 'subtitle', r.subtitle));

    var meta = el('div', 'meta');
    [['Cuisine', r.cuisine], ['Course', r.course], ['Yield', r.serves]].forEach(function (m) {
      if (!m[1]) return;
      var s = el('span'); s.appendChild(el('b', '', m[0] + ': ')); s.appendChild(document.createTextNode(m[1]));
      meta.appendChild(s);
    });
    box.appendChild(meta);

    var cols = el('div', 'cols');
    var ingSec = el('section'); ingSec.appendChild(el('h2', '', 'Ingredients'));
    var ul = null;
    lines(r.ingredients).forEach(function (l) {
      if (/:$/.test(l)) {                     // "For the sauce:" becomes a small heading
        ingSec.appendChild(el('h3', '', l.replace(/:$/, '')));
        ul = null;
        return;
      }
      if (!ul) { ul = el('ul', 'ing'); ingSec.appendChild(ul); }
      ul.appendChild(el('li', '', l));
    });
    var mSec = el('section'); mSec.appendChild(el('h2', '', 'Method'));
    var ol = el('ol', 'method');
    lines(r.method).forEach(function (l) { ol.appendChild(el('li', '', l)); });
    mSec.appendChild(ol);
    cols.appendChild(ingSec); cols.appendChild(mSec);
    box.appendChild(cols);

    var notes = lines(r.notes);
    if (notes.length) {
      var n = el('div', 'notes'); n.appendChild(el('h2', '', 'Notes & tips'));
      var nl = el('ul'); notes.forEach(function (t) { nl.appendChild(el('li', '', t)); });
      n.appendChild(nl); box.appendChild(n);
    }

    var who = r.name ? 'Shared by ' + r.name + (r.unit ? ', Unit ' + r.unit : '') : '';
    var foot = [who, r.source ? 'Source: ' + r.source : ''].filter(Boolean).join(' · ');
    if (foot) box.appendChild(el('div', 'foot', foot));
  }

  window.RecipesHub = { cfg: C, apiReady: apiReady, apiGet: apiGet, apiPost: apiPost,
                        el: el, allCuisines: allCuisines, renderRecipe: renderRecipe };
})();
