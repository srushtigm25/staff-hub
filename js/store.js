/**
 * Browser-local storage for personal conveniences only: favorites, recently opened,
 * onboarding checklist, theme. Stays on this device. Never store credentials here.
 * Wrapped in try/catch because storage can be unavailable (private mode, sandboxed previews).
 */
(function () {
  const pre = window.HUB_CONFIG.storagePrefix;
  const mem = {};
  function get(key, fallback) {
    try { const v = localStorage.getItem(pre + key); return v == null ? fallback : JSON.parse(v); }
    catch (e) { return key in mem ? mem[key] : fallback; }
  }
  function set(key, value) {
    mem[key] = value;
    try { localStorage.setItem(pre + key, JSON.stringify(value)); } catch (e) { /* memory fallback */ }
  }
  window.Store = {
    get, set,
    favorites: () => get("favorites", []),
    isFav: (id) => get("favorites", []).includes(id),
    toggleFav(id) { const f = get("favorites", []); const i = f.indexOf(id); i >= 0 ? f.splice(i, 1) : f.unshift(id); set("favorites", f); return i < 0; },
    recent: () => get("recent", []),
    addRecent(id) { const r = get("recent", []).filter((x) => x !== id); r.unshift(id); set("recent", r.slice(0, 6)); }
  };
})();
