(function () {
  "use strict";

  // A result link saves a copy of one check. It does not hold the profile code, so it
  // cannot open the profile, its other results, or add checks to it.
  const API = "/api/results";
  const ID = /^[a-f0-9]{32}$/;
  const made = new Map();

  async function create(app, key, snapshot) {
    const routes = { math: "./", cogat: "cogat.html", arabic: "arabic.html" };
    if (!routes[app]) throw new Error("unsupported");
    if (made.has(key)) return made.get(key);
    const response = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", body: JSON.stringify({ app, ...snapshot }) });
    const data = await response.json().catch(() => ({}));
    if (response.status !== 201 || !ID.test(data.id || "")) throw new Error("offline");
    const url = new URL(routes[app], location.href);
    url.searchParams.set("share", data.id);
    made.set(key, url.href);
    return url.href;
  }

  // Returns null when no result has this link.
  async function load(id, app) {
    if (!ID.test(id || "")) return null;
    const response = await fetch(`${API}/${id}`, { cache: "no-store" });
    if (response.status === 404) return null;
    if (response.status !== 200) throw new Error("offline");
    const data = await response.json();
    return data && data.app === app ? data : null;
  }

  window.MathShare = { create, load };
})();
