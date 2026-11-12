(function () {
  "use strict";

  // Profiles that signed in on this browser. They stay until someone removes them.
  const STORE = "math-profiles-v1";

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

  function touch(id) {
    const profiles = list();
    const profile = profiles.find(item => item.id === id);
    if (!profile) return null;
    profile.lastUsed = Date.now();
    write([profile, ...profiles.filter(item => item.id !== id)]);
    return profile;
  }

  function remove(id, dataPrefix) {
    write(list().filter(item => item.id !== id));
    if (!dataPrefix) return;
    for (let index = localStorage.length - 1; index >= 0; index--) {
      const name = localStorage.key(index);
      if (name && name.startsWith(dataPrefix)) localStorage.removeItem(name);
    }
  }

  window.MathProfiles = { STORE, list, add, touch, remove };
})();
