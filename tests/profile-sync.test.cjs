const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const api = require("../api/profiles/index.js");
const results = require("../api/results/index.js");
const engine = require("../adaptive-engine.js");
const tasks = require("../section-tasks.js");
const catalog = require("../curriculum.js");
const cogat = require("../cogat-items.js");
const bank = engine.createBank(3, tasks, catalog.makeFastFact);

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
  for (const file of ["profiles.js", "scores.js", "profile-sync.js"]) vm.runInContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), context);
  return { localStorage, profiles: window.MathProfiles, sync: window.MathSync };
}

const result = (finishedAt, text) => {
  const summary = engine.summarize(engine.startState(bank, 0));
  summary.finishedAt = finishedAt;
  summary.estimate.text = text;
  return { summary, answers: [] };
};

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
  const body = JSON.stringify({ data: { "grade3-units": { v: ["G3-U1"], at: 1 } } });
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
  const paused = engine.startState(bank, 0);
  paused.current = engine.makeQuestion(bank, bank.sections[0], 1, 0);
  home.localStorage.setItem(`math-adaptive-v2-p${ana.id}-grade3-current`, JSON.stringify(paused));
  home.sync.changed(ana, "grade3-current");
  await Promise.all([school.sync.sync(copy), home.sync.sync(ana)]);
  await school.sync.sync(copy);

  for (const [browser, id] of [[home, ana.id], [school, copy.id]]) {
    const texts = JSON.parse(browser.localStorage.getItem(historyKey(id))).map(item => item.summary.estimate.text);
    assert.deepStrictEqual(texts, ["school", "home", "saved before syncing"]);
    assert.ok(!browser.sync.pending(id), "Nothing is left waiting to save.");
  }
  assert.deepStrictEqual(JSON.parse(school.localStorage.getItem(`math-adaptive-v2-p${copy.id}-grade3-current`)), paused);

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

test("data the online save refuses stays on this browser and says it was not accepted", async () => {
  const store = memoryStore();
  const home = device(store);
  const ana = home.profiles.add("Ana");
  const seen = [];
  home.sync.onStatus((profile, kind) => seen.push(kind));
  const key = `math-adaptive-v2-p${ana.id}-grade1-units`;
  home.localStorage.setItem(key, JSON.stringify(["not a unit"]));
  home.sync.changed(ana, "grade1-units");
  await home.sync.sync(ana);
  assert.strictEqual(seen.at(-1), "invalid");
  assert.ok(!ana.code, "No online code is made.");
  assert.strictEqual(store.files.size, 0);

  home.localStorage.setItem(key, JSON.stringify(["G1-U1"]));
  home.sync.changed(ana, "grade1-units");
  await home.sync.sync(ana);
  assert.strictEqual(seen.at(-1), "saved");
  home.localStorage.setItem(key, JSON.stringify(["not a unit"]));
  home.sync.changed(ana, "grade1-units");
  await home.sync.sync(ana);
  assert.strictEqual(seen.at(-1), "invalid");
  assert.ok(home.sync.pending(ana.id));
  assert.deepStrictEqual(JSON.parse(home.localStorage.getItem(key)), ["not a unit"]);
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

test("score lists from two devices are joined, so the graph keeps every check", () => {
  const browser = device(memoryStore());
  const entry = (id, at) => ({ id, at, right: 1, total: 2, label: "Grade 1" });
  const merged = browser.sync.merge(
    { "math-scores": { v: [entry("a", 1), entry("b", 3)], at: 5 } },
    { "math-scores": { v: [entry("c", 2), entry("a", 1)], at: 9 } }
  );
  assert.deepStrictEqual(Array.from(merged["math-scores"].v, item => item.id), ["a", "c", "b"]);
});

test("Arabic results, compact scores, and the unfinished check sync without changing other app data", () => {
  const browser = device(memoryStore());
  const result = (id, finishedAt) => ({ id, grade: 1, mode: "fixed", finishedAt, questions: [] });
  const entry = (id, at) => ({
    id, at, right: 3, total: 5, label: "Grade 1 · Fixed", grade: 1, mode: "fixed",
    contentVersion: "ar-eg-2025-26-v1.0.0", policyVersion: "arabic-fixed-v1",
    bandsByStrand: {}
  });
  const current = { id: "paused-check", currentIndex: 4 };
  const merged = browser.sync.merge(
    {
      "arabic-history": { v: [result("same", 10), result("first", 8)], at: 5 },
      "arabic-scores": { v: [entry("same", 10)], at: 5 },
      "arabic-current": { v: current, at: 9 },
      "grade1-history": { v: [{ id: "math-result", summary: { finishedAt: 12 } }], at: 8 }
    },
    {
      "arabic-history": { v: [result("second", 11), result("same", 10)], at: 7 },
      "arabic-scores": { v: [entry("second", 11), entry("same", 10)], at: 7 },
      "arabic-current": { v: { id: "older-check", currentIndex: 1 }, at: 4 }
    }
  );
  assert.deepStrictEqual(Array.from(merged["arabic-history"].v, item => item.id), ["second", "same", "first"]);
  assert.deepStrictEqual(Array.from(merged["arabic-scores"].v, item => item.id), ["same", "second"]);
  assert.deepStrictEqual(merged["arabic-current"].v, current);
  assert.deepStrictEqual(Array.from(merged["grade1-history"].v, item => item.id), ["math-result"]);
});

test("a result link holds one check and no profile code", async () => {
  const files = new Map();
  const store = { read: async id => files.get(id) || null, create: async (id, text) => !files.has(id) && Boolean(files.set(id, text)) };
  const part = cogat.makeCheck(9, "verbal", 1)[0];
  const check = {
    id: "x", level: 9, battery: "verbal",
    parts: [{ kind: part.kind, questions: part.questions, answers: part.questions.map(() => 0), seconds: part.seconds, left: 0, timedOut: false }],
    summary: { startedAt: 1, finishedAt: 5, right: 0, total: part.questions.length }
  };
  const made = await results.handle({ method: "POST", params: {}, rawBody: JSON.stringify({ app: "cogat", code: "ABC234", name: "Ana", result: check }) }, store);
  assert.strictEqual(made.status, 201);
  const { id } = JSON.parse(made.body);
  assert.match(id, /^[a-f0-9]{32}$/);
  const text = files.get(id);
  assert.ok(!text.includes("ABC234") && !text.includes("Ana"), "The saved copy has no profile code or name.");
  const found = await results.handle({ method: "GET", params: { id } }, store);
  assert.strictEqual(JSON.parse(found.body).result.level, 9);
  assert.strictEqual((await results.handle({ method: "GET", params: { id: "ABC234" } }, store)).status, 404);
  assert.strictEqual((await results.handle({ method: "PUT", params: { id }, rawBody: "{}" }, store)).status, 405);
  assert.strictEqual((await results.handle({ method: "POST", params: {}, rawBody: JSON.stringify({ app: "math", grade: 9, result: { summary: {} } }) }, store)).status, 400);
  assert.strictEqual((await results.handle({ method: "POST", params: {}, rawBody: "x".repeat(600 * 1024) }, store)).status, 413);
});