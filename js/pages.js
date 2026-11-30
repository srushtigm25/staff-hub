/**
 * Page views. Each returns { title, html, mount? }.
 */
(function () {
  const U = window.UI, esc = U.esc;
  const R = window.HUB_RESOURCES, CATS = window.HUB_CATEGORIES;
  const byId = (id) => R.find((r) => r.id === id);
  const upcoming = (n) => window.HUB_EVENTS.filter((e) => U.daysUntil(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date)).slice(0, n || 99);
  const demoNote = (t) => '<p class="demo-note">' + icon("info", 14) + esc(t) + "</p>";

  /* ---------------- Overview ---------------- */
  function overview() {
    const h = new Date().getHours();
    const greet = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    const favs = Store.favorites().map(byId).filter(Boolean);
    const quick = favs.length ? favs : R.filter((r) => r.quick);
    const recent = Store.recent().map(byId).filter(Boolean);
    const deadlines = upcoming().filter((e) => e.type === "Deadline" || e.type === "Payroll").slice(0, 4);
    const thisWeek = upcoming().filter((e) => U.daysUntil(e.date) <= 7).length;
    const high = window.HUB_ANNOUNCEMENTS.filter((a) => a.priority === "High").length;

    const html =
      '<section class="welcome">' +
        "<div><p class=\"eyebrow\">" + new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) + "</p>" +
        "<h1>" + greet + ", welcome to the Staff Hub</h1>" +
        '<p class="muted">Your tools, forms, documents and deadlines in one place.</p></div>' +
        '<div class="stat-row">' +
          stat(thisWeek, "events in the next 7 days", "calendar", "#calendar") +
          stat(high, "high-priority updates", "bell", "#announcements") +
          stat(favs.length, "favorite tools", "star", "#apps") +
        "</div>" +
      "</section>" +
      demoNote("Prototype: announcements, events and deadlines below are examples. Links marked Pending are awaiting confirmation.") +

      U.panel(favs.length ? "Your favorites" : "Quick access", "grid",
        '<div class="quick-grid">' + quick.map(U.quickTile).join("") + "</div>" +
        (favs.length ? "" : '<p class="hint">' + icon("star", 14) + " Tip: star any tool in My Applications to pin it here.</p>"),
        '<a class="text-link" href="#apps">All applications ' + icon("arrow", 14) + "</a>") +

      '<div class="dash-grid">' +
        '<div class="col-main">' +
          U.panel("Announcements", "bell", '<div class="announce-list">' + window.HUB_ANNOUNCEMENTS.slice(0, 3).map((a) => U.announcement(a, true)).join("") + "</div>",
            '<a class="text-link" href="#announcements">View all ' + icon("arrow", 14) + "</a>") +
          U.panel("Upcoming events", "calendar", '<ul class="event-list">' + upcoming(5).map(U.eventRow).join("") + "</ul>",
            '<a class="text-link" href="#calendar">Calendar ' + icon("arrow", 14) + "</a>") +
        "</div>" +
        '<div class="col-side">' +
          U.panel("Deadlines", "alert", deadlines.length ? '<ul class="deadline-list">' + deadlines.map((e) => '<li><span class="dl-days ' + (U.daysUntil(e.date) <= 3 ? "urgent" : "") + '">' + (U.daysUntil(e.date) === 0 ? "Today" : U.daysUntil(e.date) + "d") + "</span><div><strong>" + esc(e.title) + '</strong><span class="meta">' + U.fmt(e.date) + "</span></div></li>").join("") + "</ul>" : U.empty("check-circle", "No deadlines", "Nothing due soon.")) +
          U.panel("Recently opened", "history", recent.length ? '<ul class="mini-links">' + recent.map((r) => "<li>" + icon(r.icon, 16) + "<span>" + esc(r.name) + "</span></li>").join("") + "</ul>" : '<p class="muted small">Tools you open will appear here, on this device only.</p>') +
          U.panel("Need help?", "lifebuoy", '<p class="small">Report a tech issue, request access, or find answers to common questions.</p><div class="btn-row"><a class="btn btn-primary btn-sm" href="#forms">IT request</a><a class="btn btn-ghost btn-sm" href="#help">Help center</a></div>') +
        "</div>" +
      "</div>";
    return { title: "Overview", html };
  }
  function stat(n, label, ic, href) {
    return '<a class="stat" href="' + href + '"><span class="stat-icon">' + icon(ic, 18) + "</span><span><strong>" + n + "</strong><small>" + esc(label) + "</small></span></a>";
  }

  /* ---------------- Applications ---------------- */
  function apps(opts) {
    const state = { q: (opts && opts.q) || "", cat: (opts && opts.cat) || "All", favOnly: false };
    const html =
      U.pageHead("My Applications", "Every tool and resource staff use, with who owns it and who can access it.") +
      '<div class="toolbar card">' +
        '<div class="search-field">' + icon("search", 18) + '<label for="a-q" class="sr-only">Filter applications</label><input id="a-q" type="search" placeholder="Filter by name, description or owner" value="' + esc(state.q) + '" /></div>' +
        '<label class="switch"><input type="checkbox" id="a-fav" /> <span>Favorites only</span></label>' +
      "</div>" +
      '<div class="chip-row" role="group" aria-label="Category">' + ["All"].concat(CATS).map((c) => '<button class="chip" data-cat="' + esc(c) + '" aria-pressed="false">' + (c === "All" ? "" : icon(U.CAT_ICON[c], 14)) + esc(c) + ' <span class="count"></span></button>').join("") + "</div>" +
      '<p class="result-count" id="a-count" aria-live="polite"></p>' +
      '<div class="app-grid" id="a-grid"></div>';

    function match(r, ignoreCat) {
      const q = state.q.toLowerCase();
      if (q && ![r.name, r.description, r.category, r.owner, r.access].join(" ").toLowerCase().includes(q)) return false;
      if (!ignoreCat && state.cat !== "All" && r.category !== state.cat) return false;
      if (state.favOnly && !Store.isFav(r.id)) return false;
      return true;
    }
    function render() {
      const list = R.filter((r) => match(r));
      const grid = document.getElementById("a-grid");
      grid.innerHTML = list.length ? list.map(U.appCard).join("") :
        U.empty(state.favOnly ? "star" : "search", state.favOnly ? "No favorites here yet" : "No matching tools", state.favOnly ? "Star a tool to add it to your favorites." : "Try another search term or category.", '<button class="btn btn-ghost btn-sm" data-reset>Clear filters</button>');
      document.getElementById("a-count").textContent = list.length + " of " + R.length + " resources";
      const base = R.filter((r) => match(r, true));
      document.querySelectorAll("[data-cat]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat));
        b.querySelector(".count").textContent = b.dataset.cat === "All" ? base.length : base.filter((r) => r.category === b.dataset.cat).length;
      });
    }
    return {
      title: "My Applications", html,
      mount() {
        document.getElementById("a-q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
        document.getElementById("a-fav").addEventListener("change", (e) => { state.favOnly = e.target.checked; render(); });
        document.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => { state.cat = b.dataset.cat; render(); }));
        document.getElementById("main").addEventListener("click", (e) => {
          if (e.target.closest("[data-reset]")) { Object.assign(state, { q: "", cat: "All", favOnly: false }); document.getElementById("a-q").value = ""; document.getElementById("a-fav").checked = false; render(); }
        });
        document.addEventListener("hub:fav", render);
        render();
      },
      unmount() { document.removeEventListener("hub:fav", render); }
    };
  }

  /* ---------------- Time & Pay ---------------- */
  function timepay() {
    const tk = R.filter((r) => r.category === "Timekeeping" || r.category === "Payroll");
    const pay = window.HUB_EVENTS.filter((e) => e.type === "Payroll");
    const finance = window.HUB_STAFF.find((s) => s.dept === "Finance");
    const html =
      U.pageHead("Timekeeping & Payroll", "Links to existing timekeeping and payroll systems. The Staff Hub never stores pay or personal information.") +
      '<div class="notice">' + icon("lock", 18) + "<span>Each system keeps its own secure login. Pay amounts, tax forms and personal details are only visible inside those systems.</span></div>" +
      '<div class="app-grid">' + tk.map(U.appCard).join("") + "</div>" +
      '<div class="dash-grid">' +
        '<div class="col-main">' + U.panel("Payroll schedule (example)", "calendar", '<div class="table-wrap"><table><thead><tr><th>Date</th><th>What</th><th>Note</th></tr></thead><tbody>' +
          pay.map((e) => '<tr><td class="nowrap">' + U.fmt(e.date) + "</td><td>" + esc(e.title.replace(" (example)", "")) + '</td><td class="muted">' + (e.time ? "By " + esc(e.time) : "") + "</td></tr>").join("") +
          "</tbody></table></div>" + demoNote("Example dates only. The real schedule will link to the approved payroll calendar.")) + "</div>" +
        '<div class="col-side">' + U.panel("Payroll questions", "user", finance ? '<div class="contact"><span class="avatar sm">' + initials(finance.name) + "</span><div><strong>" + esc(finance.name) + '</strong><span class="meta">' + esc(finance.title) + '</span><span class="meta">' + esc(finance.email) + "</span></div></div>" + demoNote("Fictional contact.") : "") +
          U.panel("Common tasks", "check-circle", '<ul class="mini-links"><li>' + icon("clock", 16) + "<span>Submit or correct a timesheet</span></li><li>" + icon("dollar", 16) + "<span>Download a paystub</span></li><li>" + icon("file", 16) + "<span>Find your W-2 tax form</span></li><li>" + icon("receipt", 16) + '<span><a href="#forms">Request reimbursement</a></span></li></ul>') + "</div>" +
      "</div>";
    return { title: "Timekeeping & Payroll", html };
  }

  /* ---------------- Forms ---------------- */
  function forms() {
    const F = window.HUB_FORMS;
    const html =
      U.pageHead("Forms & Requests", "One place for every staff request. Choose a form to start.") +
      demoNote("Demo forms validate your entries but never send or store anything. Live forms will connect to approved Google Forms.") +
      '<div class="form-grid">' + F.map((f) =>
        '<button class="card form-tile" data-form="' + f.id + '"><span class="app-icon">' + icon(f.icon, 22) + '</span><span class="ft-text"><strong>' + esc(f.name) + '</strong><small>' + esc(f.category) + " · " + esc(f.sla) + "</small></span>" + icon("chevron", 18) + "</button>").join("") + "</div>";
    return {
      title: "Forms & Requests", html,
      mount() { document.querySelectorAll("[data-form]").forEach((b) => b.addEventListener("click", () => App.openForm(b.dataset.form))); }
    };
  }

  function formModal(f) {
    if (f.url) return '<h2 id="modal-title">' + esc(f.name) + '</h2><p>This request uses an approved form.</p>' + U.openBtn(f.url, "Open form", f.id);
    const ctl = (x) => {
      const req = x.required ? " required" : "";
      const aria = ' aria-describedby="' + x.id + '-err' + (x.hint ? " " + x.id + '-hint"' : '"');
      if (x.type === "select") return '<select id="' + x.id + '"' + req + aria + '><option value="">Select</option>' + x.options.map((o) => "<option>" + esc(o) + "</option>").join("") + "</select>";
      if (x.type === "textarea") return '<textarea id="' + x.id + '" rows="3" maxlength="1000"' + req + aria + "></textarea>";
      if (x.type === "checkbox") return "";
      return '<input id="' + x.id + '" type="' + x.type + '"' + (x.min != null ? ' min="' + x.min + '" step="0.01"' : "") + req + aria + " />";
    };
    return (
      '<div class="form-modal-head"><span class="app-icon">' + icon(f.icon, 22) + '</span><div><h2 id="modal-title">' + esc(f.name) + '</h2><span class="meta">' + esc(f.category) + " · " + esc(f.sla) + "</span></div></div>" +
      '<div class="notice notice-warn">' + icon("lock", 16) + "<span><strong>Demo form.</strong> Nothing is sent or saved.</span></div>" +
      '<form id="demo-form" novalidate>' +
        f.fields.map((x) => x.type === "checkbox"
          ? '<label class="check"><input type="checkbox" id="' + x.id + '" /> ' + esc(x.label) + "</label>"
          : '<div class="field"><label for="' + x.id + '">' + esc(x.label) + (x.required ? ' <span class="req" aria-hidden="true">*</span>' : "") + "</label>" + ctl(x) +
            (x.hint ? '<p class="hint" id="' + x.id + '-hint">' + esc(x.hint) + "</p>" : "") + '<p class="error" id="' + x.id + '-err"></p></div>').join("") +
        '<div class="btn-row"><button class="btn btn-primary" type="submit">Submit (demo)</button><button class="btn btn-ghost" type="button" data-close>Cancel</button></div>' +
      "</form>" +
      '<div id="form-done" class="done" hidden tabindex="-1">' + '<span class="done-icon">' + icon("check", 26) + "</span><h3>Request ready to submit</h3><p class=\"muted\">In the live version this would go to the right person and you would get a confirmation email. In this prototype, nothing was sent or stored.</p><button class=\"btn btn-primary\" data-close>Done</button></div>"
    );
  }

  /* ---------------- Documents ---------------- */
  function documents(opts) {
    const D = window.HUB_DOCUMENTS;
    const cats = ["All"].concat([...new Set(D.map((d) => d.category))]);
    const state = { q: (opts && opts.q) || "", cat: "All", access: "All" };
    const html =
      U.pageHead("Documents & Policies", "Documents stay in their approved storage (such as Google Drive). The Staff Hub links to them.") +
      '<div class="toolbar card">' +
        '<div class="search-field">' + icon("search", 18) + '<label for="d-q" class="sr-only">Search documents</label><input id="d-q" type="search" placeholder="Search titles and descriptions" value="' + esc(state.q) + '" /></div>' +
        '<label class="inline-select">Category <select id="d-cat">' + cats.map((c) => "<option>" + esc(c) + "</option>").join("") + "</select></label>" +
        '<label class="inline-select">Access <select id="d-acc"><option>All</option><option>All Staff</option><option>Managers</option><option>Restricted</option></select></label>' +
      "</div>" +
      '<p class="result-count" id="d-count" aria-live="polite"></p>' +
      '<div class="card table-card"><div class="table-wrap"><table class="doc-table"><thead><tr><th>Document</th><th>Category</th><th>Access</th><th>Owner</th><th>Updated</th><th><span class="sr-only">Action</span></th></tr></thead><tbody id="d-body"></tbody></table></div><div id="d-empty"></div></div>' +
      demoNote("Document links and update dates are pending until each owner confirms the current version.");
    function render() {
      const q = state.q.toLowerCase();
      const list = D.filter((d) => (!q || (d.title + " " + d.description + " " + d.category).toLowerCase().includes(q)) && (state.cat === "All" || d.category === state.cat) && (state.access === "All" || d.access === state.access));
      document.getElementById("d-body").innerHTML = list.map(U.docRow).join("");
      document.getElementById("d-empty").innerHTML = list.length ? "" : U.empty("file", "No documents found", "Try a different search or filter.");
      document.getElementById("d-count").textContent = list.length + " of " + D.length + " documents";
    }
    return {
      title: "Documents & Policies", html,
      mount() {
        document.getElementById("d-q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
        document.getElementById("d-cat").addEventListener("change", (e) => { state.cat = e.target.value; render(); });
        document.getElementById("d-acc").addEventListener("change", (e) => { state.access = e.target.value; render(); });
        render();
      }
    };
  }

  /* ---------------- Calendar ---------------- */
  function calendar() {
    const E = window.HUB_EVENTS;
    const first = E.map((e) => e.date).filter((d) => U.daysUntil(d) >= 0).sort()[0] || E[0].date;
    const st = { y: +first.slice(0, 4), m: +first.slice(5, 7) - 1, type: "All", sel: null };
    const types = ["All"].concat([...new Set(E.map((e) => e.type))]);
    const html =
      U.pageHead("Calendar & Events", "Staff meetings, program dates, payroll cutoffs, grant deadlines and closures.") +
      demoNote("All events shown are examples. Production will link to or embed the approved Google Calendars.") +
      '<div class="chip-row" role="group" aria-label="Event type">' + types.map((t) => '<button class="chip" data-type="' + t + '" aria-pressed="false">' + (t === "All" ? "" : '<span class="dot dot-' + (U.EVENT_TONE[t] || "slate") + '"></span>') + t + "</button>").join("") + "</div>" +
      '<div class="cal-layout">' +
        '<section class="card cal"><div class="cal-head"><button class="icon-btn" id="c-prev" aria-label="Previous month">' + icon("chevron", 18) + '</button><h2 id="c-title"></h2><button class="icon-btn" id="c-next" aria-label="Next month">' + icon("chevron", 18) + '</button></div>' +
          '<div class="cal-grid cal-dow">' + ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => "<span>" + d + "</span>").join("") + '</div><div class="cal-grid" id="c-grid"></div></section>' +
        '<section class="card panel"><div class="panel-head"><h2 id="c-list-title">' + icon("calendar", 18) + "Events</h2></div><ul class=\"event-list\" id=\"c-list\"></ul></section>" +
      "</div>";
    const iso = (y, m, d) => y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
    function render() {
      const evs = E.filter((e) => st.type === "All" || e.type === st.type);
      const days = new Date(st.y, st.m + 1, 0).getDate(), start = new Date(st.y, st.m, 1).getDay();
      const todayIso = (() => { const t = new Date(); return iso(t.getFullYear(), t.getMonth(), t.getDate()); })();
      let cells = "";
      for (let i = 0; i < start; i++) cells += '<span class="cal-cell blank"></span>';
      for (let d = 1; d <= days; d++) {
        const k = iso(st.y, st.m, d), on = evs.filter((e) => e.date === k);
        cells += '<button class="cal-cell' + (k === todayIso ? " today" : "") + (k === st.sel ? " sel" : "") + (on.length ? " has" : "") + '" data-day="' + k + '" aria-label="' + U.fmt(k) + ", " + on.length + ' events"><span class="n">' + d + '</span><span class="dots">' + on.slice(0, 3).map((e) => '<span class="dot dot-' + (U.EVENT_TONE[e.type] || "slate") + '"></span>').join("") + "</span></button>";
      }
      document.getElementById("c-grid").innerHTML = cells;
      document.getElementById("c-title").textContent = new Date(st.y, st.m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
      const list = st.sel ? evs.filter((e) => e.date === st.sel) : evs.filter((e) => e.date.startsWith(iso(st.y, st.m, 1).slice(0, 7)));
      document.getElementById("c-list-title").innerHTML = icon("calendar", 18) + esc(st.sel ? U.fmt(st.sel) : "This month") + (st.sel ? ' <button class="text-link" id="c-clear">Show month</button>' : "");
      document.getElementById("c-list").innerHTML = list.length ? list.sort((a, b) => a.date.localeCompare(b.date)).map(U.eventRow).join("") : '<li>' + U.empty("calendar", "No events", "Nothing scheduled for this selection.") + "</li>";
      document.querySelectorAll("[data-type]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.type === st.type)));
      const clr = document.getElementById("c-clear"); if (clr) clr.addEventListener("click", () => { st.sel = null; render(); });
    }
    return {
      title: "Calendar & Events", html,
      mount() {
        document.getElementById("c-prev").addEventListener("click", () => { st.m--; if (st.m < 0) { st.m = 11; st.y--; } st.sel = null; render(); });
        document.getElementById("c-next").addEventListener("click", () => { st.m++; if (st.m > 11) { st.m = 0; st.y++; } st.sel = null; render(); });
        document.getElementById("c-grid").addEventListener("click", (e) => { const c = e.target.closest("[data-day]"); if (c) { st.sel = st.sel === c.dataset.day ? null : c.dataset.day; render(); } });
        document.querySelectorAll("[data-type]").forEach((b) => b.addEventListener("click", () => { st.type = b.dataset.type; render(); }));
        render();
      }
    };
  }

  /* ---------------- Announcements ---------------- */
  function announcements() {
    return { title: "Announcements", html: U.pageHead("Announcements", "Organization updates, reminders and closures.") + demoNote("Example announcements until real content is approved.") +
      '<div class="card announce-list pad">' + window.HUB_ANNOUNCEMENTS.map((a) => U.announcement(a)).join("") + "</div>" };
  }

  /* ---------------- Reporting ---------------- */
  function reporting() {
    const html =
      U.pageHead("Reporting & Analytics", "Central access to program reporting tools, templates and deadlines.") +
      '<div class="notice">' + icon("lock", 18) + "<span>This page links to reporting tools only. Participant-level data stays in access-controlled files and is never shown in the Staff Hub.</span></div>" +
      '<h2 class="sub-head">Reporting programs</h2>' +
      '<div class="program-grid">' + window.HUB_PROGRAMS.map((p) =>
        '<article class="card program"><div class="program-top"><span class="program-code">' + esc(p.id) + '</span><span class="tag tag-amber">Folder pending</span></div><h3>' + esc(p.name) + '</h3><dl class="facts"><div><dt>Next report due</dt><dd>' + (p.nextDeadline ? U.fmt(p.nextDeadline) : "To be confirmed") + "</dd></div></dl>" +
        '<div class="btn-row">' + U.openBtn(p.folder, "Program folder", "", "btn btn-ghost btn-sm") + "</div></article>").join("") + "</div>" +
      '<h2 class="sub-head">Tools & templates</h2>' +
      '<div class="tool-list card">' + window.HUB_REPORTING_TOOLS.map((t) =>
        '<div class="tool-row"><span class="app-icon sm">' + icon(t.icon, 18) + "</span><div><strong>" + esc(t.name) + '</strong><span class="meta">' + esc(t.desc) + '</span></div><span class="tag ' + (t.status === "Prototype built" || t.status === "Built into workbook" ? "tag-green" : t.status.indexOf("Planned") === 0 || t.status === "Draft" ? "tag-blue" : "tag-slate") + '">' + esc(t.status) + "</span></div>").join("") + "</div>" +
      demoNote("Program names are real; codes, folders and deadlines are pending confirmation. Status reflects work in progress on the reporting foundation.");
    return { title: "Reporting & Analytics", html };
  }

  /* ---------------- Directory ---------------- */
  function directory() {
    const S = window.HUB_STAFF, depts = ["All"].concat([...new Set(S.map((s) => s.dept))]);
    const st = { q: "", dept: "All" };
    const html =
      U.pageHead("Staff Directory", "Who to contact for what.") +
      '<div class="notice notice-warn">' + icon("info", 18) + "<span>Fictional sample people. Real names and work contacts will be added only with authorization and behind staff-only access.</span></div>" +
      '<div class="toolbar card"><div class="search-field">' + icon("search", 18) + '<label for="s-q" class="sr-only">Search staff</label><input id="s-q" type="search" placeholder="Search by name, role or responsibility (try payroll)" /></div>' +
      '<label class="inline-select">Team <select id="s-dept">' + depts.map((d) => "<option>" + esc(d) + "</option>").join("") + "</select></label></div>" +
      '<div class="people-grid" id="s-grid"></div>';
    function render() {
      const q = st.q.toLowerCase();
      const list = S.filter((s) => (!q || [s.name, s.title, s.dept].concat(s.areas).join(" ").toLowerCase().includes(q)) && (st.dept === "All" || s.dept === st.dept));
      document.getElementById("s-grid").innerHTML = list.length ? list.map((s) =>
        '<article class="card person"><span class="avatar">' + initials(s.name) + '</span><div class="person-body"><h3>' + esc(s.name) + '</h3><p class="meta">' + esc(s.title) + '</p><span class="tag tag-slate">' + esc(s.dept) + '</span><p class="small"><strong>Ask about:</strong> ' + esc(s.areas.join(", ")) + '</p><span class="email">' + icon("mail", 14) + esc(s.email) + "</span></div></article>").join("") :
        U.empty("users", "No one found", "Try a different name or responsibility.");
    }
    return { title: "Staff Directory", html, mount() {
      document.getElementById("s-q").addEventListener("input", (e) => { st.q = e.target.value; render(); });
      document.getElementById("s-dept").addEventListener("change", (e) => { st.dept = e.target.value; render(); });
      render();
    } };
  }
  function initials(n) { return esc(n.split(" ").map((x) => x[0]).join("").slice(0, 2)); }

  /* ---------------- Onboarding ---------------- */
  function onboarding() {
    const O = window.HUB_ONBOARDING;
    const groups = [...new Set(O.map((o) => o.group))];
    const html =
      U.pageHead("New Staff Onboarding", "A checklist to find everything you need in your first month.", '<button class="btn btn-ghost btn-sm" id="o-reset">Reset checklist</button>') +
      '<div class="card pad progress-card"><div class="progress-top"><strong id="o-label"></strong><span class="muted small">Saved on this device only</span></div><div class="bar"><span id="o-bar"></span></div></div>' +
      '<div class="onb-grid">' + groups.map((g) => '<section class="card panel"><div class="panel-head"><h2>' + icon("check-circle", 18) + esc(g) + '</h2></div><ul class="checklist">' +
        O.filter((o) => o.group === g).map((o) => '<li><label class="check"><input type="checkbox" data-task="' + o.id + '" /> <span>' + esc(o.task) + "</span></label></li>").join("") + "</ul></section>").join("") + "</div>" +
      demoNote("Checklist items are a proposed starting point for Code 4 Hood to adjust.");
    function render() {
      const done = Store.get("onboarding", []);
      document.querySelectorAll("[data-task]").forEach((c) => { c.checked = done.includes(c.dataset.task); c.closest("li").classList.toggle("done", c.checked); });
      const pct = Math.round((done.length / O.length) * 100);
      document.getElementById("o-label").textContent = done.length + " of " + O.length + " complete (" + pct + "%)";
      document.getElementById("o-bar").style.width = pct + "%";
    }
    return { title: "Onboarding", html, mount() {
      document.querySelectorAll("[data-task]").forEach((c) => c.addEventListener("change", () => {
        const done = Store.get("onboarding", []).filter((x) => x !== c.dataset.task); if (c.checked) done.push(c.dataset.task); Store.set("onboarding", done); render();
      }));
      document.getElementById("o-reset").addEventListener("click", () => { Store.set("onboarding", []); render(); App.toast("Checklist reset"); });
      render();
    } };
  }

  /* ---------------- Help ---------------- */
  function help() {
    const tech = window.HUB_STAFF.find((s) => s.dept === "Technology");
    const html =
      U.pageHead("Help & Support", "Answers to common questions and how to get help.") +
      '<div class="help-cards">' +
        helpCard("lifebuoy", "IT Support Request", "Something broken or need access to a tool?", "#forms", "Open form") +
        helpCard("key", "Account access", "Use the tool's own 'Forgot password' link first, then contact IT.", "scroll:help-faq", "See steps") +
        helpCard("globe", "Website support", "Request a change to the public website.", "#forms", "Request update") +
        helpCard("rocket", "New staff", "Your first-month checklist.", "#onboarding", "Start onboarding") +
      "</div>" +
      '<div class="dash-grid"><div class="col-main">' +
        U.panel("Frequently asked questions", "info", '<div class="faq" id="help-faq">' + window.HUB_FAQ.map((f, i) => '<details' + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + icon("chevron", 16) + "</summary><p>" + esc(f.a) + "</p></details>").join("") + "</div>") +
      '</div><div class="col-side">' +
        U.panel("Support contact", "user", tech ? '<div class="contact"><span class="avatar sm">' + initials(tech.name) + "</span><div><strong>" + esc(tech.name) + '</strong><span class="meta">' + esc(tech.title) + '</span><span class="meta">' + esc(tech.email) + "</span></div></div>" + demoNote("Fictional contact. Real support process to be confirmed.") : "") +
        U.panel("Security reminders", "lock", '<ul class="mini-links"><li>' + icon("check", 16) + "<span>Never share passwords, even with IT</span></li><li>" + icon("check", 16) + "<span>Do not put participant details in request forms</span></li><li>" + icon("check", 16) + "<span>Report suspicious emails before clicking links</span></li></ul>") +
      "</div></div>";
    return { title: "Help & Support", html };
  }
  function helpCard(ic, t, d, href, cta) { return (href.indexOf("scroll:") === 0 ? '<a class="card help-card" href="#help" data-scroll="' + href.slice(7) + '">' : '<a class="card help-card" href="' + href + '">') + '<span class="app-icon">' + icon(ic, 22) + "</span><strong>" + esc(t) + '</strong><span class="muted small">' + esc(d) + '</span><span class="text-link">' + esc(cta) + " " + icon("arrow", 14) + "</span></a>"; }

  /* ---------------- Global search ---------------- */
  function search(q) {
    q = (q || "").trim();
    const ql = q.toLowerCase();
    const hit = (s) => s.toLowerCase().includes(ql);
    const res = !q ? [] : [
      { label: "Applications", icon: "grid", items: R.filter((r) => hit([r.name, r.description, r.category, r.owner].join(" "))).map((r) => ({ t: r.name, s: r.category + " · " + r.description, href: r.url && r.url.charAt(0) === "#" ? r.url : "", url: r.url && r.url.charAt(0) !== "#" ? r.url : "", id: r.id })) },
      { label: "Forms", icon: "inbox", items: window.HUB_FORMS.filter((f) => hit(f.name + " " + f.category)).map((f) => ({ t: f.name, s: f.category, form: f.id })) },
      { label: "Documents", icon: "file", items: window.HUB_DOCUMENTS.filter((d) => hit([d.title, d.description, d.category].join(" "))).map((d) => ({ t: d.title, s: d.category + " · " + d.access, url: d.url })) },
      { label: "People", icon: "users", items: window.HUB_STAFF.filter((s) => hit([s.name, s.title, s.dept].concat(s.areas).join(" "))).map((s) => ({ t: s.name, s: s.title + " · " + s.areas.join(", "), href: "#directory" })) },
      { label: "Help", icon: "lifebuoy", items: window.HUB_FAQ.filter((f) => hit(f.q + " " + f.a)).map((f) => ({ t: f.q, s: f.a.slice(0, 90) + "...", href: "#help" })) }
    ].filter((g) => g.items.length);
    const total = res.reduce((n, g) => n + g.items.length, 0);
    const row = (it) => {
      const inner = "<strong>" + esc(it.t) + '</strong><span class="meta">' + esc(it.s) + "</span>";
      if (it.form) return '<li><button class="result" data-form-open="' + it.form + '">' + inner + "</button></li>";
      if (it.href) return '<li><a class="result" href="' + esc(it.href) + '">' + inner + "</a></li>";
      if (it.url) return '<li><a class="result" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" data-track="' + esc(it.id || "") + '">' + inner + icon("external", 14) + "</a></li>";
      return '<li><div class="result disabled">' + inner + '<span class="tag tag-amber">Pending</span></div></li>';
    };
    const html = U.pageHead(q ? 'Results for "' + q + '"' : "Search", q ? total + " result" + (total === 1 ? "" : "s") + " across the Staff Hub" : "Type in the search bar above.") +
      (q && !total ? U.empty("search", "No results", "Try a broader term like payroll, time off or reporting.") : "") +
      res.map((g) => U.panel(g.label + " (" + g.items.length + ")", g.icon, '<ul class="result-list">' + g.items.map(row).join("") + "</ul>")).join("");
    return { title: "Search", html, mount() { document.querySelectorAll("[data-form-open]").forEach((b) => b.addEventListener("click", () => App.openForm(b.dataset.formOpen))); } };
  }

  window.PAGES = { overview, apps, timepay, forms, formModal, documents, calendar, announcements, reporting, directory, onboarding, help, search };
})();
