/** Reusable UI components. Each returns an HTML string; all data is escaped. */
(function () {
  const cfg = window.HUB_CONFIG;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const parse = (iso) => new Date(iso + "T00:00:00");
  const daysUntil = (iso) => Math.round((parse(iso) - today()) / 86400000);
  const fmt = (iso, o) => parse(iso).toLocaleDateString("en-US", o || { month: "short", day: "numeric", year: "numeric" });
  const rel = (iso) => { const d = daysUntil(iso); return d === 0 ? "Today" : d === 1 ? "Tomorrow" : d > 1 && d < 7 ? "In " + d + " days" : fmt(iso, { month: "short", day: "numeric" }); };

  const CAT_ICON = { "Timekeeping": "clock", "Payroll": "dollar", "Human Resources": "users", "Communication": "mail", "Shared Documents": "folder", "Program Management": "clipboard", "Reporting & Analytics": "chart", "Website Management": "globe", "Training": "graduation", "IT Support": "lifebuoy" };
  const EVENT_TONE = { Meeting: "blue", Program: "teal", Workshop: "teal", Deadline: "red", Payroll: "amber", Holiday: "violet", Training: "green", Community: "teal" };

  const demo = () => (cfg.demoMode ? '<span class="tag tag-demo">Demo</span>' : "");
  const statusTag = (s) => s === "Approved" ? '<span class="tag tag-green">Approved</span>' : s === "Generic" ? '<span class="tag tag-blue" title="Public sign-in page. Confirm Code 4 Hood uses this tool.">Generic link</span>' : s === "Built-in" ? '<span class="tag tag-slate">In Staff Hub</span>' : '<span class="tag tag-amber" title="Organization link not yet confirmed">Link pending</span>';

  /** Open button for any resource-like item. Internal (#) links route inside the hub. */
  function openBtn(url, label, id, cls) {
    cls = cls || "btn btn-primary btn-sm";
    if (!url) return '<button class="' + cls + '" disabled title="Link to be confirmed">' + icon("lock", 14) + " Pending</button>";
    if (url.charAt(0) === "#") return '<a class="' + cls + '" href="' + esc(url) + '" data-track="' + esc(id || "") + '">' + esc(label || "Open") + " " + icon("arrow", 14) + "</a>";
    return '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" data-track="' + esc(id || "") + '">' + esc(label || "Open") + " " + icon("external", 14) + "</a>";
  }

  function favBtn(id, name) {
    const on = Store.isFav(id);
    return '<button class="fav' + (on ? " on" : "") + '" data-fav="' + esc(id) + '" aria-pressed="' + on + '" aria-label="' + (on ? "Remove " : "Add ") + esc(name) + ' ' + (on ? "from" : "to") + ' favorites" title="Favorite">' + icon("star", 18) + "</button>";
  }

  function appCard(r) {
    return (
      '<article class="card app-card" data-id="' + esc(r.id) + '">' +
        '<div class="app-head"><span class="app-icon">' + icon(r.icon || CAT_ICON[r.category], 22) + "</span>" + favBtn(r.id, r.name) + "</div>" +
        "<h3>" + esc(r.name) + "</h3>" +
        '<p class="desc">' + esc(r.description) + "</p>" +
        '<dl class="facts"><div><dt>Access</dt><dd>' + esc(r.access) + "</dd></div><div><dt>Owner</dt><dd>" + esc(r.owner) + "</dd></div></dl>" +
        '<div class="card-foot"><span class="tags"><span class="tag tag-slate">' + esc(r.category) + "</span>" + statusTag(r.status) + "</span>" + openBtn(r.url, "Open", r.id) + "</div>" +
      "</article>"
    );
  }

  function quickTile(r) {
    const inner = '<span class="app-icon sm">' + icon(r.icon || CAT_ICON[r.category], 20) + '</span><span class="qt-text"><strong>' + esc(r.name) + "</strong><small>" + esc(r.category) + "</small></span>";
    if (!r.url) return '<div class="quick-tile disabled" title="Link pending">' + inner + '<span class="qt-state">' + icon("lock", 14) + "</span></div>";
    const ext = r.url.charAt(0) !== "#";
    return '<a class="quick-tile" href="' + esc(r.url) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ' data-track="' + esc(r.id) + '">' + inner + '<span class="qt-state">' + icon(ext ? "external" : "arrow", 14) + "</span></a>";
  }

  function announcement(a, compact) {
    const tone = a.priority === "High" ? "red" : a.priority === "Normal" ? "blue" : "slate";
    return (
      '<article class="announce' + (compact ? " compact" : "") + '">' +
        '<span class="dot dot-' + tone + '" aria-hidden="true"></span>' +
        '<div><div class="announce-top"><h3>' + esc(a.title) + '</h3><span class="tag tag-' + tone + '">' + esc(a.priority) + "</span></div>" +
        "<p>" + esc(a.body) + "</p>" +
        '<span class="meta">' + esc(a.author) + " · " + fmt(a.date) + "</span></div>" +
      "</article>"
    );
  }

  function eventRow(e) {
    const d = parse(e.date);
    return (
      '<li class="event-row">' +
        '<span class="date-chip"><small>' + d.toLocaleDateString("en-US", { month: "short" }) + "</small><strong>" + d.getDate() + "</strong></span>" +
        '<div class="event-text"><strong>' + esc(e.title) + '</strong><span class="meta">' + esc(rel(e.date)) + (e.time ? " · " + esc(e.time) : "") + (e.location ? " · " + esc(e.location) : "") + "</span></div>" +
        '<span class="tag tag-' + (EVENT_TONE[e.type] || "slate") + '">' + esc(e.type) + "</span>" +
      "</li>"
    );
  }

  function docRow(d) {
    const tone = d.access === "Restricted" ? "red" : d.access === "Managers" ? "amber" : "green";
    return (
      "<tr>" +
        '<td><div class="doc-title"><span class="doc-icon">' + icon("file", 18) + "</span><div><strong>" + esc(d.title) + '</strong><span class="meta">' + esc(d.description) + "</span></div></div></td>" +
        "<td>" + esc(d.category) + "</td>" +
        '<td><span class="tag tag-' + tone + '">' + icon(d.access === "All Staff" ? "users" : "lock", 12) + " " + esc(d.access) + "</span></td>" +
        "<td>" + esc(d.owner) + "</td>" +
        '<td class="nowrap">' + (d.updated ? fmt(d.updated) : '<span class="muted">TBC</span>') + "</td>" +
        '<td class="right">' + openBtn(d.url, "View", d.id, "btn btn-ghost btn-sm") + "</td>" +
      "</tr>"
    );
  }

  function empty(iconName, title, text, action) {
    return '<div class="empty">' + icon(iconName, 32) + "<h3>" + esc(title) + '</h3><p class="muted">' + esc(text) + "</p>" + (action || "") + "</div>";
  }

  function pageHead(title, sub, actions) {
    return '<div class="page-head"><div><h1>' + esc(title) + "</h1>" + (sub ? '<p class="muted">' + esc(sub) + "</p>" : "") + "</div>" + (actions || "") + "</div>";
  }

  function panel(title, iconName, body, link) {
    return '<section class="card panel"><div class="panel-head"><h2>' + icon(iconName, 18) + esc(title) + "</h2>" + (link || "") + "</div>" + body + "</section>";
  }

  window.UI = { esc, fmt, rel, daysUntil, demo, statusTag, openBtn, favBtn, appCard, quickTile, announcement, eventRow, docRow, empty, pageHead, panel, CAT_ICON, EVENT_TONE };
})();
