/* ============================================================
   issue-emails.js — original emails attached to tracker issues
   ------------------------------------------------------------
   Used by rc-issues.html, cm-update.html and tracker-emails.html.
   It adds a "View original email" button to an issue, but only for
   emails the signed-in person may read. The Tracker Emails script
   decides that, not this page.
   ============================================================ */
(function () {
  // Paste the Tracker Emails web app URL between the quotes
  // (Apps Script > Deploy > Manage deployments > Web app URL)
  var EMAILS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyHak7e-D6Eb565l9Bwt-49_9oD6qAo61Whz5Si93PDrRqskjM4W8nm7_IgdvSdadQ/exec";

  function ready() { return /^https:\/\/script\.google\.com\//.test(EMAILS_SCRIPT_URL); }

  function call(body) {
    body.token = HubPin.token();
    return fetch(EMAILS_SCRIPT_URL, { method: "POST", body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // The emails of one conversation, oldest first
  function messagesHTML(email) {
    return email.messages.map(function (m, n) {
      return '<div style="border-top:1px solid #c9ced3;padding:12px 0;">' +
        '<div style="font-size:0.88em;color:#4b5560;"><b>From:</b> ' + esc(m.from) + "<br><b>To:</b> " + esc(m.to) + "<br><b>Date:</b> " + esc(m.date) + "</div>" +
        '<div style="white-space:pre-wrap;overflow-wrap:anywhere;margin-top:8px;">' + esc(m.text) + "</div>" +
        (m.files && m.files.length ? '<div style="font-size:0.88em;color:#4b5560;margin-top:8px;">📎 In Gmail only: ' + m.files.map(esc).join(", ") + "</div>" : "") +
        "</div>" +
        (n === 0 && email.skipped ? '<div style="font-size:0.88em;color:#4b5560;border-top:1px solid #c9ced3;padding:8px 0;">… ' + email.skipped + " emails in between were too long to keep here. They are in Gmail.</div>" : "");
    }).join("");
  }

  function showBox(title, html) {
    var back = document.createElement("div");
    back.style.cssText = "position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;padding:16px;";
    back.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Original email" style="background:#fff;color:#222;max-width:720px;width:100%;max-height:88vh;overflow-y:auto;border-radius:10px;padding:20px 24px;font-size:17px;line-height:1.55;">' +
      '<div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:10px;"><b style="font-size:1.15em;color:#1F4E79;">' + esc(title) + "</b>" +
      '<button type="button" style="font:inherit;font-weight:700;padding:6px 14px;border:2px solid #1F4E79;border-radius:8px;background:#fff;color:#1F4E79;cursor:pointer;white-space:nowrap;">✕ Close</button></div>' + html + "</div>";
    function close() { back.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    back.querySelector("button").onclick = close;
    document.addEventListener("keydown", onKey);
    document.body.appendChild(back);
    back.querySelector("button").focus();
  }

  function view(id, btn) {
    var label = btn.textContent;
    btn.disabled = true; btn.textContent = "⏳ Opening…";
    call({ action: "read", id: id }).then(function (r) {
      if (!r.email) { showBox("Original email", "<p>" + esc(r.message || "This email could not be opened.") + "</p>"); return; }
      var who = "";
      if (r.readers) {
        var others = [r.readers.rc ? "the RC" : "", r.readers.cm ? "the Community Manager" : ""].filter(Boolean);
        who = '<p style="background:#fff3cd;border-radius:6px;padding:8px 12px;font-size:0.9em;">🔒 ' + (others.length ? "Shared with " + others.join(" and ") + "." : "Only you can read this.") + "</p>";
      }
      showBox(r.email.subject, who + messagesHTML(r.email));
    }).catch(function () {
      showBox("Original email", "<p>This email could not be opened. Please check your internet connection and try again.</p>");
    }).then(function () { btn.disabled = false; btn.textContent = label; });
  }

  // Called by rc-issues and cm-update each time they (re)draw their list
  var known = null;
  function decorate() {
    if (!ready()) return;
    known = known || call({ action: "linked" }).then(function (r) { return r.emails || []; });
    known.then(function (emails) {
      document.querySelectorAll(".issue-row").forEach(function (row) {
        var mine = emails.filter(function (e) { return e.issue.toLowerCase() === row.dataset.issuenum; });
        var panel = row.querySelector(".issue-edit");
        if (!mine.length || !panel || panel.querySelector(".issue-emails")) return;
        var box = document.createElement("div");
        box.className = "issue-emails";
        box.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;";
        mine.forEach(function (e) {
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = "📧 View original email (" + e.date + ")";
          b.style.cssText = "font:inherit;font-size:0.82em;font-weight:700;padding:7px 14px;border:2px solid #1F4E79;border-radius:20px;background:#E7F1FB;color:#1F4E79;cursor:pointer;";
          b.onclick = function () { view(e.id, b); };
          box.appendChild(b);
        });
        panel.insertBefore(box, panel.firstChild);
      });
    }).catch(function () { known = null; });   // the tracker still works without the emails
  }

  window.IssueEmails = { ready: ready, call: call, esc: esc, messagesHTML: messagesHTML, decorate: decorate, view: view };
})();
