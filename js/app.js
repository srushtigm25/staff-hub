/**
 * App shell: navigation, hash router (#overview, #apps ...), global search, modal,
 * favorites, recently opened, theme and toasts.
 */
(function () {
  const cfg = window.HUB_CONFIG, P = window.PAGES;
  const main = document.getElementById("main");
  const modal = document.getElementById("modal"), modalBody = document.getElementById("modal-body");
  let current = null, lastFocus = null, searchQuery = "";

  const NAV = [
    { group: "Workspace", items: [
      { id: "overview", label: "Overview", icon: "home" },
      { id: "apps", label: "My Applications", icon: "grid" },
      { id: "timepay", label: "Time & Pay", icon: "clock" },
      { id: "forms", label: "Forms & Requests", icon: "inbox" },
      { id: "documents", label: "Documents & Policies", icon: "file" } ] },
    { group: "Organization", items: [
      { id: "calendar", label: "Calendar & Events", icon: "calendar" },
      { id: "announcements", label: "Announcements", icon: "bell", badge: () => window.HUB_ANNOUNCEMENTS.filter((a) => a.priority === "High").length },
      { id: "reporting", label: "Reporting & Analytics", icon: "chart" },
      { id: "directory", label: "Staff Directory", icon: "users" } ] },
    { group: "Support", items: [
      { id: "onboarding", label: "Onboarding", icon: "rocket" },
      { id: "help", label: "Help & Support", icon: "lifebuoy" } ] }
  ];

  /* Static UI setup */
  document.querySelectorAll("[data-config]").forEach((el) => { if (cfg[el.dataset.config]) el.textContent = cfg[el.dataset.config]; });
  document.getElementById("side-nav").innerHTML = NAV.map((g) =>
    '<p class="nav-group">' + g.group + "</p>" + g.items.map((i) => {
      const b = i.badge ? i.badge() : 0;
      return '<a href="#' + i.id + '" data-nav="' + i.id + '">' + icon(i.icon, 18) + "<span>" + i.label + "</span>" + (b ? '<span class="nav-badge">' + b + "</span>" : "") + "</a>";
    }).join("")).join("");
  document.querySelector(".menu-btn").innerHTML = icon("menu", 22);
  document.querySelector(".side-close").innerHTML = icon("x", 20);
  document.querySelector(".modal-close").innerHTML = icon("x", 20);
  document.querySelector(".gs-icon").innerHTML = icon("search", 18);
  document.getElementById("today").textContent = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  /* Router */
  function route() {
    const id = location.hash.replace(/^#/, "") || "overview";
    const page =
      id === "search" ? P.search(searchQuery) :
      P[id] && id !== "formModal" && id !== "search" ? P[id]() : null;
    if (current && current.unmount) current.unmount();
    closeModal(true);
    if (!page) { location.replace("#overview"); return; }
    current = page;
    main.innerHTML = '<div class="page">' + page.html + "</div>";
    document.title = page.title + " | " + cfg.hubName + " (Prototype)";
    if (page.mount) page.mount();
    document.querySelectorAll("[data-nav]").forEach((a) => { const on = a.dataset.nav === id; a.classList.toggle("active", on); a.toggleAttribute("aria-current", on); });
    setNav(false);
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  /* Mobile sidebar */
  const menuBtn = document.querySelector(".menu-btn");
  function setNav(open) { document.body.classList.toggle("nav-open", open); menuBtn.setAttribute("aria-expanded", String(open)); }
  menuBtn.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
  document.querySelectorAll("[data-close-nav]").forEach((el) => el.addEventListener("click", () => setNav(false)));

  /* Global search */
  const gq = document.getElementById("gq");
  document.getElementById("global-search").addEventListener("submit", (e) => {
    e.preventDefault();
    searchQuery = gq.value;
    if (location.hash === "#search") route(); else location.hash = "#search";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); gq.focus(); }
  });

  /* Theme */
  const themeBtn = document.getElementById("theme-btn");
  function paintTheme() {
    const dark = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    themeBtn.innerHTML = icon(dark ? "sun" : "moon", 20);
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    return dark;
  }
  themeBtn.addEventListener("click", () => {
    const next = paintTheme() ? "light" : "dark";
    document.documentElement.dataset.theme = next; Store.set("theme", next); paintTheme();
  });
  paintTheme();

  /* Modal */
  function openModal(html) {
    lastFocus = document.activeElement;
    modalBody.innerHTML = html; modal.hidden = false; document.body.classList.add("no-scroll");
    const f = modal.querySelector("input,select,textarea") || modal.querySelector(".modal-close"); f.focus();
  }
  function closeModal(silent) {
    if (modal.hidden) return;
    modal.hidden = true; document.body.classList.remove("no-scroll");
    if (!silent && lastFocus) lastFocus.focus();
  }
  function openForm(id) {
    const f = window.HUB_FORMS.find((x) => x.id === id); if (!f) return;
    openModal(P.formModal(f));
    const form = document.getElementById("demo-form"); if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let first = null;
      f.fields.forEach((x) => {
        const el = document.getElementById(x.id), err = document.getElementById(x.id + "-err");
        if (!err) return;
        let msg = "";
        const v = (el.value || "").trim();
        if (x.required && !v) msg = "This field is required.";
        else if (x.type === "number" && v && (isNaN(+v) || +v < (x.min || 0))) msg = "Enter an amount of 0 or more.";
        if (!msg && x.id === "end" && v && document.getElementById("start").value > v) msg = "Last day must be on or after the first day.";
        err.textContent = msg; el.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg && !first) first = el;
      });
      if (first) { first.focus(); return; }
      form.hidden = true; const done = document.getElementById("form-done"); done.hidden = false; done.focus();
    });
  }

  /* Delegated interactions */
  document.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      const r = window.HUB_RESOURCES.find((x) => x.id === fav.dataset.fav);
      const on = Store.toggleFav(fav.dataset.fav);
      fav.classList.toggle("on", on); fav.setAttribute("aria-pressed", String(on));
      toast(on ? "Added " + r.name + " to favorites" : "Removed " + r.name + " from favorites");
      document.dispatchEvent(new Event("hub:fav"));
      return;
    }
    const tr = e.target.closest("[data-track]");
    if (tr && tr.dataset.track) Store.addRecent(tr.dataset.track);
    const sc = e.target.closest("[data-scroll]");
    if (sc) { e.preventDefault(); const t = document.getElementById(sc.dataset.scroll); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) { if (e.key === "Escape") setNav(false); return; }
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") {
      const f = [...modal.querySelectorAll('a[href],button:not([disabled]),input,select,textarea')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* Toast */
  let tt;
  function toast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

  window.App = { openForm, toast };
  window.addEventListener("hashchange", route);
  route();
})();
