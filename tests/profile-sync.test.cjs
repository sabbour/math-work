const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const api = require("../api/profiles/index.js");

function memoryStore() {
  const files = new Map();
  let version = 0;
  return {
    files,
    async read(code) {
      return files.get(code) || null;
    },
    async write(code, text, etag) {
      const saved = files.get(code);
      if (etag ? !saved || saved.etag !== etag : saved) return null;
      const next = `"${++version}"`;
      files.set(code, { text, etag: next });
      return next;
    }
  };
}

function localStorageFake() {
  const items = new Map();
  return {
    get length() { return items.size; },
    key: index => [...items.keys()][index] ?? null,
    getItem: name => items.has(name) ? items.get(name) : null,
    setItem: (name, value) => items.set(name, String(value)),
    removeItem: name => items.delete(name)
  };
}

// One browser with its own storage, talking to the shared API.
function device(store) {
  const localStorage = localStorageFake();
  const fetch = async (url, options = {}) => {
    const code = url.split("/api/profiles")[1].replace("/", "");
    const result = await api.handle({ method: options.method || "GET", params: { code }, headers: options.headers || {}, rawBody: options.body || "" }, store);
    return { status: result.status, json: async () => JSON.parse(result.body) };
  };
  const window = { localStorage, fetch, crypto: require("crypto").webcrypto };
  const context = vm.createContext({ window, localStorage, fetch, crypto: window.crypto, setTimeout: () => 0, clearTimeout: () => {}, console });
  for (const file of ["profiles.js", "profile-sync.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), context);
  return { localStorage, profiles: window.MathProfiles, sync: window.MathSync };
}

const result = (finishedAt, text) => ({ summary: { finishedAt, estimate: { text } }, answers: [] });

test("profile codes are short, readable, and match without regard to case", async () => {
  const store = memoryStore();
  const made = await api.handle({ method: "POST", params: {}, rawBody: JSON.stringify({ name: " Ana ", data: {} }) }, store);
  assert.strictEqual(made.status, 201);
  const { code } = JSON.parse(made.body);
  assert.match(code, new RegExp(`^[${api.LETTERS}]{6}$`));
  const found = await api.handle({ method: "GET", params: { code: code.toLowerCase() } }, store);
  assert.strictEqual(found.status, 200);
  assert.strictEqual(JSON.parse(found.body).name, "Ana");
  const missing = await api.handle({ method: "GET", params: { code: "ZZZZZZ" } }, store);
  assert.strictEqual(missing.status, 404);
});

test("an update from an older version is refused", async () => {
  const store = memoryStore();
  const { code, etag } = JSON.parse((await api.handle({ method: "POST", params: {}, rawBody: JSON.stringify({ name: "Ana", data: {} }) }, store)).body);
  const body = JSON.stringify({ data: { a: { v: 1, at: 1 } } });
  assert.strictEqual((await api.handle({ method: "PUT", params: { code }, headers: { "if-match": etag }, rawBody: body }, store)).status, 200);
  assert.strictEqual((await api.handle({ method: "PUT", params: { code }, headers: { "if-match": etag }, rawBody: body }, store)).status, 412);
  assert.strictEqual((await api.handle({ method: "PUT", params: { code }, headers: {}, rawBody: body }, store)).status, 428);
});

test("a profile link opens the same results on another device, and both devices keep their checks", async () => {
  const store = memoryStore();
  const home = device(store);
  const ana = home.profiles.add("Ana");
  home.localStorage.setItem(`math-adaptive-v2-p${ana.id}-grade3-history`, JSON.stringify([result(100, "saved before syncing")]));
  await home.sync.sync(ana);
  assert.ok(ana.code, "The first save makes a code.");

  const school = device(store);
  const online = await school.sync.fetchProfile(ana.code.toLowerCase());
  assert.strictEqual(online.name, "Ana");
  const copy = school.profiles.addLinked(online.name, ana.code);
  school.sync.store(copy.id, online.data, online.etag, 0);
  const historyKey = id => `math-adaptive-v2-p${id}-grade3-history`;
  assert.strictEqual(JSON.parse(school.localStorage.getItem(historyKey(copy.id)))[0].summary.estimate.text, "saved before syncing");

  // Both devices finish a check before either saves online.
  school.localStorage.setItem(historyKey(copy.id), JSON.stringify([result(300, "school"), result(100, "saved before syncing")]));
  school.sync.changed(copy, "grade3-history");
  home.localStorage.setItem(historyKey(ana.id), JSON.stringify([result(200, "home"), result(100, "saved before syncing")]));
  home.sync.changed(ana, "grade3-history");
  home.localStorage.setItem(`math-adaptive-v2-p${ana.id}-grade3-current`, JSON.stringify({ answers: [1] }));
  home.sync.changed(ana, "grade3-current");
  await Promise.all([school.sync.sync(copy), home.sync.sync(ana)]);
  await school.sync.sync(copy);

  for (const [browser, id] of [[home, ana.id], [school, copy.id]]) {
    const texts = JSON.parse(browser.localStorage.getItem(historyKey(id))).map(item => item.summary.estimate.text);
    assert.deepStrictEqual(texts, ["school", "home", "saved before syncing"]);
    assert.ok(!browser.sync.pending(id), "Nothing is left waiting to save.");
  }
  assert.deepStrictEqual(JSON.parse(school.localStorage.getItem(`math-adaptive-v2-p${copy.id}-grade3-current`)), { answers: [1] });

  // Finishing the paused check on one device clears it on the other.
  home.localStorage.removeItem(`math-adaptive-v2-p${ana.id}-grade3-current`);
  home.sync.changed(ana, "grade3-current");
  await home.sync.sync(ana);
  await school.sync.sync(copy);
  assert.strictEqual(school.localStorage.getItem(`math-adaptive-v2-p${copy.id}-grade3-current`), null);
});

test("a failed online save keeps the results on this browser to try again", async () => {
  const store = memoryStore();
  const home = device(store);
  const ana = home.profiles.add("Ana");
  await home.sync.sync(ana);
  store.write = async () => { throw new Error("down"); };
  home.localStorage.setItem(`math-adaptive-v2-p${ana.id}-grade1-units`, JSON.stringify(["G1-U1"]));
  home.sync.changed(ana, "grade1-units");
  const seen = [];
  home.sync.onStatus((profile, kind) => seen.push(kind));
  await home.sync.sync(ana).catch(() => {});
  assert.strictEqual(seen.at(-1), "offline");
  assert.ok(home.sync.pending(ana.id));
  assert.deepStrictEqual(JSON.parse(home.localStorage.getItem(`math-adaptive-v2-p${ana.id}-grade1-units`)), ["G1-U1"]);
});

test("different checks finished at the same time survive merging, without duplicating a shared check", () => {
  const browser = device(memoryStore());
  const first = { ...result(100, "first"), id: "first-check" };
  const second = { ...result(100, "second"), id: "second-check" };
  const merged = browser.sync.merge(
    { "grade1-history": { v: [first], at: 1 } },
    { "grade1-history": { v: [second, first], at: 2 } }
  );
  assert.deepStrictEqual(Array.from(merged["grade1-history"].v, item => item.id), ["first-check", "second-check"]);
});
