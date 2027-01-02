/* ============================================================
   issue-save.js — safe saving for the Issues Tracker pages
   ------------------------------------------------------------
   Used by rc-issues.html, cm-update.html and ken-update.html.

   1. New notes are sent on their own and ADDED to what is in the
      Sheet at that moment, so two people can't overwrite each other.
   2. Google takes a few minutes to pass changes on to the pages.
      Until it does, this file remembers what was just saved, so a
      refresh doesn't appear to undo it.
   ============================================================ */
(function () {
  var KEY = "bdrv_recent_saves", KEEP = 10 * 60 * 1000;

  // Sends one request to the Issues Tracker script. Gives back its reply, or stops with a
  // plain-English message if nothing was saved.
  async function send(url, body) {
    var reply;
    body.token = HubPin.token();
    try { reply = await (await fetch(url, { method: "POST", body: JSON.stringify(body) })).json(); }
    catch (e) { throw new Error("Not saved. Please check your internet connection and try again."); }
    if (reply.signIn) { HubPin.expired(); throw new Error("Please sign in again."); }
    if (reply.result !== "ok") throw new Error("Not saved. " + (reply.message || "Please try again."));
    return reply;
  }

  function recent() {
    try { return JSON.parse(sessionStorage.getItem(KEY) || "[]").filter(function (r) { return Date.now() - r.at < KEEP; }); }
    catch (e) { return []; }
  }
  // what: { line } for an added note, and/or any of { notes, status, category, priority }
  function remember(issue, what) {
    what.num = issue.issueNum; what.at = Date.now();
    try { sessionStorage.setItem(KEY, JSON.stringify(recent().concat(what))); } catch (e) {}
  }
  function minutes(s) {   // "2/01/2027 08:40" as a number that can be compared
    var m = String(s || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})/);
    return m ? Date.UTC(+m[3], m[2] - 1, +m[1], +m[4], +m[5]) : 0;
  }
  // Call straight after reading the list from Google
  function applyRecent(issues) {
    recent().forEach(function (r) {
      var i = issues.find(function (x) { return x.issueNum === r.num; });
      if (!i) return;
      if (r.line ? i.notes.includes(r.line) : minutes(i.lastUpdated) >= minutes(r.updated)) return;   // Google has caught up
      if (r.line) i.notes = i.notes ? i.notes + "\n\n" + r.line : r.line;
      ["notes", "status", "category", "priority"].forEach(function (k) { if (r[k] !== undefined) i[k] = r[k]; });
      if (r.updated) i.lastUpdated = r.updated;
    });
  }

  // Adds one dated note. who: "RC", "CM" or "MA" (Manor Advisor). status is optional.
  async function addNote(url, issue, who, text, status) {
    var body = { action: "addNote", issueNum: issue.issueNum, who: who, text: text };
    var changed = status && status !== issue.status;
    if (changed) body.status = status;
    var reply = await send(url, body);
    if (!reply.line) throw new Error("Not saved. The tracker's script needs updating first.");
    var what = { line: reply.line, updated: reply.updated };
    if (changed) what.status = issue.status = status;
    issue.notes = issue.notes ? issue.notes + "\n\n" + reply.line : reply.line;
    issue.lastUpdated = reply.updated;
    remember(issue, what);
    return reply;
  }

  // Saves edits to an issue, sending only what was changed. edits: any of { category, status, notes }
  async function saveEdits(url, issue, edits) {
    var body = { action: "update", originalCategory: issue.category, originalTopic: issue.topic }, what = {}, any = false;
    ["category", "status", "notes"].forEach(function (k) {
      if (edits[k] === undefined || edits[k] === issue[k]) return;
      body[k] = what[k] = edits[k]; any = true;
    });
    if (!any) return false;
    if (body.notes !== undefined) body.notesBefore = issue.notes;   // lets the script spot notes added by others meanwhile
    var reply = await send(url, body);
    if (reply.notes !== undefined) what.notes = reply.notes;
    what.updated = reply.updated;
    Object.keys(what).forEach(function (k) { if (k !== "updated") issue[k] = what[k]; });
    remember(issue, what);
    return true;
  }

  window.IssueSave = { send: send, remember: remember, applyRecent: applyRecent, addNote: addNote, saveEdits: saveEdits };
})();
