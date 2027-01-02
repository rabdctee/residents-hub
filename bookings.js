/* ============================================================
   bookings.js — shared by book-mrc.html, book-gym.html and
   bookings-admin.html. Opening hours, spaces and limits are set in
   the Facility Bookings script, not here.
   ============================================================ */
(function () {
  // Paste the Facility Bookings web app URL between the quotes
  // (Apps Script > Deploy > Manage deployments > Web app URL)
  var BOOKINGS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxTIiXr4ITgucV1db4hQYi4Y3zAWU_p8xP29QQqnhSsskXfN_0p-MBX918FH4DDhNU2/exec";

  var QR = { gym: "M0 0h7v1h-7zM8 0h1v1h-1zM10 0h3v1h-3zM14 0h2v1h-2zM18 0h2v1h-2zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h2v1h-2zM14 1h3v1h-3zM19 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h3v1h-3zM14 2h1v1h-1zM18 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM11 3h1v1h-1zM13 3h4v1h-4zM18 3h3v1h-3zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM14 4h1v1h-1zM16 4h2v1h-2zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM15 5h1v1h-1zM17 5h3v1h-3zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h4v1h-4zM1 8h2v1h-2zM4 8h1v1h-1zM6 8h2v1h-2zM10 8h1v1h-1zM12 8h2v1h-2zM16 8h2v1h-2zM22 8h1v1h-1zM24 8h5v1h-5zM1 9h2v1h-2zM8 9h3v1h-3zM12 9h2v1h-2zM15 9h3v1h-3zM20 9h1v1h-1zM22 9h1v1h-1zM26 9h1v1h-1zM28 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM6 10h1v1h-1zM11 10h2v1h-2zM15 10h1v1h-1zM17 10h1v1h-1zM20 10h1v1h-1zM23 10h1v1h-1zM25 10h1v1h-1zM27 10h2v1h-2zM0 11h1v1h-1zM5 11h1v1h-1zM7 11h2v1h-2zM10 11h1v1h-1zM12 11h1v1h-1zM14 11h4v1h-4zM19 11h1v1h-1zM21 11h2v1h-2zM27 11h1v1h-1zM0 12h1v1h-1zM2 12h2v1h-2zM5 12h3v1h-3zM9 12h2v1h-2zM13 12h1v1h-1zM16 12h5v1h-5zM22 12h2v1h-2zM1 13h1v1h-1zM3 13h1v1h-1zM9 13h1v1h-1zM12 13h1v1h-1zM14 13h3v1h-3zM20 13h4v1h-4zM27 13h2v1h-2zM0 14h2v1h-2zM3 14h1v1h-1zM6 14h4v1h-4zM12 14h1v1h-1zM14 14h3v1h-3zM20 14h1v1h-1zM23 14h1v1h-1zM26 14h3v1h-3zM0 15h3v1h-3zM4 15h1v1h-1zM7 15h3v1h-3zM11 15h1v1h-1zM14 15h1v1h-1zM16 15h2v1h-2zM23 15h1v1h-1zM27 15h2v1h-2zM0 16h1v1h-1zM3 16h4v1h-4zM8 16h1v1h-1zM12 16h2v1h-2zM18 16h1v1h-1zM20 16h3v1h-3zM25 16h1v1h-1zM28 16h1v1h-1zM1 17h1v1h-1zM4 17h1v1h-1zM9 17h1v1h-1zM11 17h2v1h-2zM15 17h1v1h-1zM20 17h3v1h-3zM26 17h3v1h-3zM0 18h1v1h-1zM2 18h5v1h-5zM8 18h2v1h-2zM11 18h4v1h-4zM17 18h1v1h-1zM20 18h2v1h-2zM23 18h3v1h-3zM27 18h2v1h-2zM1 19h1v1h-1zM3 19h1v1h-1zM5 19h1v1h-1zM7 19h1v1h-1zM10 19h1v1h-1zM12 19h1v1h-1zM14 19h2v1h-2zM17 19h1v1h-1zM20 19h1v1h-1zM22 19h1v1h-1zM24 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM4 20h3v1h-3zM8 20h1v1h-1zM10 20h2v1h-2zM14 20h1v1h-1zM16 20h2v1h-2zM19 20h6v1h-6zM27 20h1v1h-1zM8 21h2v1h-2zM11 21h2v1h-2zM14 21h1v1h-1zM17 21h1v1h-1zM19 21h2v1h-2zM24 21h1v1h-1zM27 21h2v1h-2zM0 22h7v1h-7zM8 22h3v1h-3zM13 22h2v1h-2zM18 22h3v1h-3zM22 22h1v1h-1zM24 22h1v1h-1zM26 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM11 23h1v1h-1zM13 23h5v1h-5zM20 23h1v1h-1zM24 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM11 24h3v1h-3zM16 24h1v1h-1zM18 24h1v1h-1zM20 24h6v1h-6zM27 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM9 25h1v1h-1zM11 25h7v1h-7zM20 25h2v1h-2zM24 25h3v1h-3zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM14 26h3v1h-3zM18 26h2v1h-2zM23 26h3v1h-3zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM10 27h5v1h-5zM16 27h5v1h-5zM22 27h2v1h-2zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h7v1h-7zM9 28h5v1h-5zM15 28h1v1h-1zM17 28h1v1h-1zM20 28h3v1h-3zM24 28h1v1h-1zM27 28h2v1h-2z", mrc: "M0 0h7v1h-7zM11 0h1v1h-1zM13 0h2v1h-2zM18 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM17 1h4v1h-4zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h5v1h-5zM15 2h3v1h-3zM20 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h2v1h-2zM14 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h3v1h-3zM14 4h1v1h-1zM17 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h1v1h-1zM13 5h2v1h-2zM19 5h2v1h-2zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM11 7h1v1h-1zM15 7h4v1h-4zM20 7h1v1h-1zM1 8h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM8 8h3v1h-3zM12 8h2v1h-2zM16 8h2v1h-2zM19 8h1v1h-1zM21 8h1v1h-1zM23 8h2v1h-2zM26 8h1v1h-1zM0 9h2v1h-2zM3 9h1v1h-1zM8 9h1v1h-1zM10 9h2v1h-2zM13 9h1v1h-1zM18 9h1v1h-1zM21 9h4v1h-4zM27 9h2v1h-2zM3 10h1v1h-1zM5 10h2v1h-2zM9 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM21 10h1v1h-1zM25 10h2v1h-2zM28 10h1v1h-1zM0 11h2v1h-2zM4 11h2v1h-2zM8 11h1v1h-1zM11 11h5v1h-5zM17 11h1v1h-1zM21 11h1v1h-1zM24 11h2v1h-2zM27 11h2v1h-2zM0 12h7v1h-7zM9 12h1v1h-1zM15 12h1v1h-1zM17 12h2v1h-2zM20 12h1v1h-1zM23 12h1v1h-1zM25 12h1v1h-1zM28 12h1v1h-1zM1 13h2v1h-2zM5 13h1v1h-1zM8 13h1v1h-1zM11 13h1v1h-1zM16 13h3v1h-3zM22 13h1v1h-1zM24 13h1v1h-1zM26 13h1v1h-1zM28 13h1v1h-1zM2 14h1v1h-1zM6 14h2v1h-2zM9 14h1v1h-1zM11 14h1v1h-1zM13 14h2v1h-2zM16 14h3v1h-3zM21 14h2v1h-2zM24 14h1v1h-1zM28 14h1v1h-1zM0 15h1v1h-1zM2 15h1v1h-1zM4 15h1v1h-1zM8 15h2v1h-2zM11 15h1v1h-1zM13 15h2v1h-2zM17 15h1v1h-1zM19 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h1v1h-1zM1 16h1v1h-1zM3 16h6v1h-6zM13 16h2v1h-2zM16 16h1v1h-1zM18 16h4v1h-4zM0 17h1v1h-1zM2 17h3v1h-3zM7 17h1v1h-1zM10 17h2v1h-2zM17 17h2v1h-2zM22 17h3v1h-3zM28 17h1v1h-1zM2 18h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM12 18h2v1h-2zM15 18h1v1h-1zM18 18h1v1h-1zM25 18h2v1h-2zM28 18h1v1h-1zM2 19h4v1h-4zM8 19h1v1h-1zM11 19h1v1h-1zM13 19h5v1h-5zM19 19h2v1h-2zM24 19h2v1h-2zM28 19h1v1h-1zM0 20h2v1h-2zM5 20h2v1h-2zM8 20h1v1h-1zM11 20h1v1h-1zM13 20h2v1h-2zM17 20h1v1h-1zM20 20h6v1h-6zM27 20h2v1h-2zM8 21h2v1h-2zM15 21h1v1h-1zM18 21h3v1h-3zM24 21h1v1h-1zM26 21h1v1h-1zM28 21h1v1h-1zM0 22h7v1h-7zM11 22h2v1h-2zM14 22h2v1h-2zM17 22h1v1h-1zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h1v1h-1zM28 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM11 23h1v1h-1zM15 23h1v1h-1zM17 23h1v1h-1zM19 23h2v1h-2zM24 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h2v1h-2zM11 24h1v1h-1zM14 24h1v1h-1zM18 24h7v1h-7zM27 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM10 25h2v1h-2zM13 25h1v1h-1zM16 25h1v1h-1zM18 25h1v1h-1zM23 25h1v1h-1zM25 25h1v1h-1zM27 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM9 26h3v1h-3zM16 26h2v1h-2zM19 26h3v1h-3zM25 26h4v1h-4zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM11 27h2v1h-2zM14 27h1v1h-1zM17 27h2v1h-2zM20 27h4v1h-4zM27 27h2v1h-2zM0 28h7v1h-7zM9 28h1v1h-1zM11 28h2v1h-2zM15 28h3v1h-3zM19 28h4v1h-4zM24 28h2v1h-2zM27 28h1v1h-1z" };   // square codes for the printed sheets

  // ── Small helpers ──
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function mins(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function hhmm(m) { return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + m % 60).slice(-2); }
  function niceTime(t) { var m = mins(t), h = Math.floor(m / 60); return m === 720 ? "12 noon" : (h + 11) % 12 + 1 + ":" + ("0" + m % 60).slice(-2) + (h < 12 ? " am" : " pm"); }
  function asDate(d) { var p = d.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); }
  function addDays(d, n) { var x = asDate(d); x.setDate(x.getDate() + n); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
  function niceDate(d, o) { return asDate(d).toLocaleDateString("en-AU", o || { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
  function today() { return new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Brisbane" }); }

  async function call(body) {
    if (!/^https:\/\/script\.google\.com\//.test(BOOKINGS_SCRIPT_URL)) throw new Error("Bookings are not connected yet. The web app address still needs to be pasted into bookings.js.");
    body.token = HubPin.token();
    var r;
    try { r = await (await fetch(BOOKINGS_SCRIPT_URL, { method: "POST", body: JSON.stringify(body) })).json(); }
    catch (e) { throw new Error("Bookings could not be reached. Please check your internet connection and try again."); }
    if (r.signIn) { HubPin.expired(); throw new Error("Please sign in again."); }
    if (!r.ok) throw new Error(r.message || "Something went wrong. Please try again.");
    return r;
  }

  // Residents look first and sign in only when they book. "Not now" closes the sign-in box.
  function signIn(title, then) {
    HubPin.require({ area: RESIDENT_AREAS, audience: "resident", title: title, subtitle: "Please sign in with your first name, unit number and your own PIN. Committee members use their usual sign-in." }, then);
    var card = document.querySelector("#hubpin-overlay .hubpin-card");
    if (!card) return;
    var b = document.createElement("button");
    b.type = "button"; b.textContent = "Not now, go back"; b.className = "btn plain"; b.style.marginTop = "22px";
    b.onclick = function () { document.getElementById("hubpin-overlay").remove(); };
    card.appendChild(b);
  }

  // ── What is free ──
  // The busy entry covering one half-hour of one space, if any
  function at(day, space, start) { var s = hhmm(mins(start)), e = hhmm(mins(start) + 30); return day.busy.find(function (b) { return b.spaces.indexOf(space) >= 0 && b.start < e && s < b.end; }); }
  function slots(f) { var out = []; for (var m = mins(f.open); m < mins(f.close); m += 30) out.push(hhmm(m)); return out; }
  function busyWord(b) { return b.mine ? "Yours" : b.kind === "village" ? b.label : b.kind === "closed" ? "Closed" : "Booked"; }
  // Free stretches of a space, as [from, to]
  function freeTimes(f, day, space, nowTime) {
    var out = [], cur = null;
    slots(f).forEach(function (s) {
      var ok = !at(day, space, s) && !(nowTime && s <= nowTime);
      if (ok && !cur) { cur = [s, s]; out.push(cur); }
      if (ok) cur[1] = hhmm(mins(s) + 30); else cur = null;
    });
    return out;
  }

  // ── A pop-up box ──
  function pop(html) {
    var back = document.createElement("div");
    back.className = "back";
    back.innerHTML = '<div class="pop" role="dialog" aria-modal="true">' + html + "</div>";
    function key(e) { if (e.key === "Escape") close(); }
    function close() { back.remove(); document.removeEventListener("keydown", key); }
    document.addEventListener("keydown", key);
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    document.body.appendChild(back);
    back.querySelectorAll("[data-close]").forEach(function (b) { b.onclick = close; });
    var first = back.querySelector("button, input, select"); if (first) first.focus();
    return { el: back, close: close, q: function (s) { return back.querySelector(s); } };
  }

  // ── The row of day buttons, shared by every page ──
  function dayButtons(el, res, from, chosen, pick, note) {
    el.innerHTML = res.days.map(function (d) {
      var last = addDays(res.today, res.facility.daysAhead), off = d.date < res.today || (note && d.date > last);
      return '<button type="button" class="day' + (d.date === chosen ? " on" : "") + '" data-d="' + d.date + '"' + (off ? " disabled" : "") + (d.date === chosen ? ' aria-pressed="true"' : "") + ">" +
        (d.date === res.today ? "Today" : niceDate(d.date, { weekday: "short" })) + "<b>" + niceDate(d.date, { day: "numeric", month: "short" }) + "</b>" + (note ? "<small>" + esc(off ? "" : note(d)) + "</small>" : "") + "</button>";
    }).join("");
    el.querySelectorAll(".day").forEach(function (b) { b.onclick = function () { pick(b.dataset.d); }; });
  }

  // ── "My bookings" ──
  function myBookings(facility, el, changed) {
    signIn("📋 My bookings", async function () {
      el.innerHTML = '<p class="muted">Loading your bookings…</p>';
      try {
        var r = await call({ action: "mine" });
        if (!r.bookings.length) { el.innerHTML = "<p>You have no bookings coming up.</p>"; return; }
        el.innerHTML = r.bookings.map(function (b) {
          return '<div class="mine-row"><div><b>' + esc(niceDate(b.date, { weekday: "long", day: "numeric", month: "long" })) + "</b>, " + niceTime(b.start) + " to " + niceTime(b.end) + "<br>" +
            esc(names(b.facility, b.spaces)) + (b.purpose ? ' <span class="muted">(' + esc(b.purpose) + ")</span>" : "") + '</div><button type="button" class="btn plain small" data-id="' + esc(b.id) + '">Cancel this booking</button></div>';
        }).join("");
        el.querySelectorAll("[data-id]").forEach(function (b) {
          b.onclick = function () { cancelBox(b.dataset.id, b.parentNode.querySelector("div").innerHTML, function () { myBookings(facility, el, changed); if (changed) changed(); }); };
        });
      } catch (e) { el.innerHTML = '<p class="msg bad">⚠️ ' + esc(e.message) + "</p>"; }
    });
  }
  var NAMES = { hall: "Main function room", kitchen: "Kitchen", outdoor: "Outdoor area & BBQ", treadmill: "Treadmill", bike: "Exercise bike", resistance: "Resistance training" };
  function names(f, ids) { return (f === "mrc" ? "MRC: " : "Gym: ") + ids.map(function (i) { return NAMES[i] || i; }).join(", "); }

  function cancelBox(id, what, done) {
    var p = pop("<h3>Cancel this booking?</h3><p>" + what + '</p><div class="bar"><button type="button" class="btn" data-yes>Yes, cancel it</button><button type="button" class="btn plain" data-close>No, keep it</button></div><p class="msg bad" role="alert"></p>');
    p.q("[data-yes]").onclick = async function () {
      this.disabled = true; this.textContent = "Cancelling…";
      try { var r = await call({ action: "cancel", id: id }); p.close(); done(r); }
      catch (e) { this.disabled = false; this.textContent = "Yes, cancel it"; p.q(".msg").textContent = "⚠️ " + e.message; }
    };
  }

  // ── THE PRINTED DAILY SHEET (one A4 page for each day) ──
  // opts.names shows who has booked (for the people who manage bookings). opts.paper: online booking has closed.
  function sheetHTML(f, days, opts) {
    var printed = new Date().toLocaleString("en-AU", { timeZone: "Australia/Brisbane", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" });
    return days.map(function (day) {
      var closed = day.paper || opts.paper, covered = {};
      var rows = slots(f).map(function (s) {
        return "<tr><th>" + niceTime(s) + "</th>" + f.spaces.map(function (sp) {
          if (covered[sp.id] > s) return "";
          var b = at(day, sp.id, s);
          if (!b) return '<td class="free"></td>';
          var end = Math.min(mins(b.end), mins(f.close)), span = Math.ceil((end - mins(s)) / 30);
          covered[sp.id] = hhmm(mins(s) + span * 30);
          var word = b.kind === "booked" ? (opts.names ? esc(b.name) + (b.unit ? ", unit " + esc(b.unit) : "") + (b.purpose && f.id === "mrc" ? "<br><small>" + esc(b.purpose) + "</small>" : "") : "BOOKED") : b.kind === "closed" ? "CLOSED" + (b.label ? "<br><small>" + esc(b.label) + "</small>" : "") : esc(b.label);
          return '<td class="busy" rowspan="' + span + '">' + word + "</td>";
        }).join("") + "</tr>";
      }).join("");
      return '<div class="page"><div class="top"><div><h1>' + esc(f.name) + " bookings</h1><h2>" + esc(niceDate(day.date)) + '</h2></div><div class="qr"><svg viewBox="-2 -2 33 33" width="84" height="84"><path d="' + QR[f.id] + '"/></svg><span>Book online:<br><b>bdrv.au/book-' + f.id + ".html</b></span></div></div>" +
        "<p>" + (closed ? "<b>Online booking has closed for this day.</b> To book, write your name and unit number in an empty space below."
                        : "<b>Online booking is still open for this day,</b> so an empty space below may have been booked since this was printed (" + esc(printed) + ").") + "</p>" +
        "<table><thead><tr><th>Time</th>" + f.spaces.map(function (s) { return "<th>" + esc(s.name) + "</th>"; }).join("") + "</tr></thead><tbody>" + rows + "</tbody></table>" +
        '<div class="foot">Each row is 30 minutes. Shaded = taken. Printed ' + esc(printed) + "." + (opts.names ? " <b>Shows names: not for display.</b>" : "") + "</div></div>";
    }).join("");
  }
  var SHEET_CSS = "@page{size:A4 portrait;margin:9mm}*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Segoe UI',Arial,sans-serif;color:#000;font-size:10.5pt}" +
    ".page{page-break-after:always;break-after:page}.page:last-child{page-break-after:auto;break-after:auto}.top{display:flex;justify-content:space-between;align-items:center}h1{font-size:17pt}h2{font-size:14pt;font-weight:600}" +
    ".qr{display:flex;align-items:center;gap:6px;font-size:9pt;text-align:left}p{margin:2mm 0}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{border:1px solid #444;height:7.2mm;padding:0 2mm;font-size:10pt}" +
    "thead th{background:#263746;color:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}thead th:first-child,tbody th{width:22mm;text-align:left;white-space:nowrap}td.busy{background:#d5d9dd;text-align:center;font-weight:700;-webkit-print-color-adjust:exact;print-color-adjust:exact}small{font-weight:400}.foot{font-size:8.5pt;margin-top:1.5mm}";
  // Printed from a hidden frame, because the Hub's menu hides page content when printing
  function printSheet(f, days, opts) {
    var old = document.getElementById("sheet-frame"); if (old) old.remove();
    var fr = document.createElement("iframe");
    fr.id = "sheet-frame"; fr.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0;";
    fr.srcdoc = "<!DOCTYPE html><html lang='en'><head><title>" + esc(f.name) + " bookings</title><style>" + SHEET_CSS + "</style></head><body>" + sheetHTML(f, days, opts || {}) + "</body></html>";
    fr.onload = function () { fr.contentWindow.focus(); fr.contentWindow.print(); };
    document.body.appendChild(fr);
  }

  window.Book = { call: call, signIn: signIn, esc: esc, mins: mins, hhmm: hhmm, niceTime: niceTime, niceDate: niceDate, addDays: addDays, today: today, at: at, slots: slots, busyWord: busyWord,
    freeTimes: freeTimes, pop: pop, dayButtons: dayButtons, myBookings: myBookings, cancelBox: cancelBox, names: names, printSheet: printSheet, sheetHTML: sheetHTML, SHEET_CSS: SHEET_CSS };
})();
