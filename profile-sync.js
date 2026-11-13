(function () {
  "use strict";

  // Saves each profile's checks online, so its link opens the same results on any device.
  // Each saved value has a time. When two devices change the same value, the newer one is kept.
  // Finished checks are never dropped: the lists from both devices are joined.
  const API = "/api/profiles";
  const prefix = id => `math-adaptive-v2-p${id}-`;
  const metaKey = id => `math-sync-v1-${id}`;
  const runs = {};
  const timers = {};
  let listener = () => {};

  function normalize(code) {
    const clean = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    return /^[A-Z0-9]{6}$/.test(clean) ? clean : null;
  }

  function parse(text) {
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  function meta(id) {
    const saved = parse(localStorage.getItem(metaKey(id))) || {};
    return { etag: saved.etag || null, at: saved.at || {}, rev: saved.rev || 0, synced: saved.synced || 0 };
  }

  function writeMeta(id, value) {
    localStorage.setItem(metaKey(id), JSON.stringify(value));
  }

  // Record that this browser changed one value, then save online soon.
  function changed(profile, part) {
    const value = meta(profile.id);
    value.at[part] = Date.now();
    value.rev++;
    writeMeta(profile.id, value);
    clearTimeout(timers[profile.id]);
    timers[profile.id] = setTimeout(() => sync(profile), 600);
  }

  function snapshot(id) {
    const value = meta(id);
    const start = prefix(id);
    const parts = {};
    for (let index = 0; index < localStorage.length; index++) {
      const name = localStorage.key(index);
      if (!name || !name.startsWith(start)) continue;
      const part = name.slice(start.length);
      parts[part] = { v: parse(localStorage.getItem(name)), at: value.at[part] || 0 };
    }
    for (const part of Object.keys(value.at)) {
      if (!parts[part]) parts[part] = { v: null, at: value.at[part] };
    }
    return parts;
  }

  const finishedAt = result => (result && result.finishedAt) || (result && result.summary && result.summary.finishedAt) || 0;
  const resultId = result => result && result.id || (finishedAt(result) ? String(finishedAt(result)) : JSON.stringify(result));

  function merge(first, second) {
    const out = {};
    for (const part of new Set([...Object.keys(first || {}), ...Object.keys(second || {})])) {
      const a = first && first[part];
      const b = second && second[part];
      if (!a || !b) {
        out[part] = a || b;
      } else if (part.endsWith("-history")) {
        const found = new Map();
        for (const result of [].concat(Array.isArray(a.v) ? a.v : [], Array.isArray(b.v) ? b.v : [])) {
          if (!found.has(resultId(result))) found.set(resultId(result), result);
        }
        const results = [...found.values()].sort((x, y) => finishedAt(y) - finishedAt(x)).slice(0, 20);
        out[part] = { v: results, at: Math.max(a.at || 0, b.at || 0) };
      } else if (part.endsWith("-scores")) {
        out[part] = { v: window.MathScores.add(a.v, b.v), at: Math.max(a.at || 0, b.at || 0) };
      } else {
        out[part] = (a.at || 0) >= (b.at || 0) ? a : b;
      }
    }
    return out;
  }

  function same(a, b) {
    const parts = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
    for (const part of parts) {
      if (JSON.stringify(a && a[part]) !== JSON.stringify(b && b[part])) return false;
    }
    return true;
  }

  // Store online data on this browser, keeping anything changed here while the request ran.
  function store(id, parts, etag, rev) {
    const merged = merge(snapshot(id), parts);
    const value = meta(id);
    for (const [part, item] of Object.entries(merged)) {
      if (item.v === null || item.v === undefined) localStorage.removeItem(prefix(id) + part);
      else localStorage.setItem(prefix(id) + part, JSON.stringify(item.v));
      value.at[part] = item.at || 0;
    }
    value.etag = etag;
    value.synced = rev;
    writeMeta(id, value);
    return merged;
  }

  async function request(method, url, body, etag) {
    const headers = { "Content-Type": "application/json" };
    if (etag) headers["If-Match"] = etag;
    const response = await fetch(url, { method, headers, cache: "no-store", body: body ? JSON.stringify(body) : undefined });
    const data = await response.json().catch(() => ({}));
    return { status: response.status, data };
  }

  function failure(kind) {
    const error = new Error(kind);
    error.kind = kind;
    return error;
  }

  // Look up a profile by its code. Returns null when no profile has the code.
  async function fetchProfile(code) {
    const clean = normalize(code);
    if (!clean) return null;
    const result = await request("GET", `${API}/${clean}`);
    if (result.status === 404 && result.data && result.data.error) return null;
    if (result.status !== 200) throw failure("offline");
    return result.data;
  }

  async function run(profile) {
    const id = profile.id;
    for (let attempt = 0; attempt < 5; attempt++) {
      const rev = meta(id).rev;
      const local = snapshot(id);
      if (!profile.code) {
        const made = await request("POST", API, { name: profile.name, data: local });
        if (made.status === 400 || made.status === 413) throw failure("invalid");
        if (made.status !== 201) throw failure("offline");
        window.MathProfiles.setCode(id, made.data.code);
        profile.code = made.data.code;
        store(id, local, made.data.etag, rev);
        return false;
      }
      const online = await request("GET", `${API}/${profile.code}`);
      if (online.status === 404 && online.data && online.data.error) throw failure("missing");
      if (online.status !== 200) throw failure("offline");
      const merged = merge(local, online.data.data);
      let etag = online.data.etag;
      if (!same(merged, online.data.data)) {
        const saved = await request("PUT", `${API}/${profile.code}`, { name: profile.name, data: merged }, etag);
        if (saved.status === 412) continue;
        if (saved.status === 400 || saved.status === 413) throw failure("invalid");
        if (saved.status !== 200) throw failure("offline");
        etag = saved.data.etag;
      }
      store(id, merged, etag, rev);
      return !same(local, merged);
    }
    throw failure("offline");
  }

  // Save one profile online. Runs one at a time per profile; a request made while one runs starts another after it.
  function sync(profile) {
    if (!profile || !profile.id) return Promise.resolve();
    clearTimeout(timers[profile.id]);
    const state = runs[profile.id] || (runs[profile.id] = { running: null, again: false });
    if (state.running) {
      state.again = true;
      return state.running;
    }
    state.running = (async () => {
      let updated = false;
      try {
        do {
          state.again = false;
          listener(profile, "saving", false);
          updated = (await run(profile)) || updated;
        } while (state.again);
        listener(profile, "saved", updated);
      } catch (error) {
        listener(profile, error.kind || "offline", updated);
      } finally {
        state.running = null;
      }
    })();
    return state.running;
  }

  function pending(id) {
    const value = meta(id);
    return value.rev !== value.synced;
  }

  function forget(id) {
    clearTimeout(timers[id]);
    localStorage.removeItem(metaKey(id));
  }

  function onStatus(callback) {
    listener = callback;
  }

  window.MathSync = { normalize, merge, snapshot, store, changed, sync, fetchProfile, pending, forget, onStatus, meta };
})();
