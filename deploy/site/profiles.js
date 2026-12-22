(function () {
  "use strict";

  // Profiles that signed in on this browser. They stay until someone removes them.
  const STORE = "math-profiles-v1";
  const CURRENT = "math-profile-current";

  function list() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE));
      return Array.isArray(saved) ? saved.filter(profile => profile && profile.id && profile.name) : [];
    } catch {
      return [];
    }
  }

  function write(profiles) {
    localStorage.setItem(STORE, JSON.stringify(profiles));
  }

  function newId() {
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    return [...bytes].map(byte => byte.toString(16).padStart(2, "0")).join("");
  }

  function add(name) {
    const clean = String(name || "").trim().replace(/\s+/g, " ").slice(0, 40);
    if (!clean) return null;
    const profile = { id: newId(), name: clean, lastUsed: Date.now() };
    write([profile, ...list()]);
    return profile;
  }

  // Open a profile by name, for links like adaptive.html?profile=Ana. Adds it if this browser does not have it yet.
  function open(name) {
    const clean = String(name || "").trim().replace(/\s+/g, " ").slice(0, 40);
    if (!clean) return null;
    const found = list().find(item => item.name.toLowerCase() === clean.toLowerCase());
    return found ? touch(found.id) : add(clean);
  }

  function touch(id) {
    const profiles = list();
    const profile = profiles.find(item => item.id === id);
    if (!profile) return null;
    profile.lastUsed = Date.now();
    write([profile, ...profiles.filter(item => item.id !== id)]);
    sessionStorage.setItem(CURRENT, id);
    return profile;
  }

  function current() {
    const id = sessionStorage.getItem(CURRENT);
    return list().find(profile => profile.id === id) || null;
  }

  function clearCurrent() {
    sessionStorage.removeItem(CURRENT);
  }

  // Open the other app with the same profile. The profile stays chosen for this browser tab.
  function appLink(app) {
    const routes = { math: "./", cogat: "cogat.html", arabic: "arabic.html" };
    const url = new URL(routes[app] || "./", window.location.href);
    url.searchParams.set("app", app);
    return url.href;
  }

  // Each profile saved online has a short code, matched without regard to case.
  function byCode(code) {
    const clean = String(code || "").toUpperCase();
    return clean ? list().find(item => item.code === clean) || null : null;
  }

  function setCode(id, code) {
    const profiles = list();
    const profile = profiles.find(item => item.id === id);
    if (!profile) return null;
    profile.code = String(code).toUpperCase();
    write(profiles);
    return profile;
  }

  function addLinked(name, code) {
    const profile = add(name);
    return profile ? setCode(profile.id, code) : null;
  }

  function remove(id, dataPrefix) {
    if (sessionStorage.getItem(CURRENT) === id) clearCurrent();
    write(list().filter(item => item.id !== id));
    if (!dataPrefix) return;
    for (let index = localStorage.length - 1; index >= 0; index--) {
      const name = localStorage.key(index);
      if (name && name.startsWith(dataPrefix)) localStorage.removeItem(name);
    }
  }

  window.MathProfiles = { STORE, list, add, open, touch, remove, current, clearCurrent, appLink, byCode, setCode, addLinked };
})();
