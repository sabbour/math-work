const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const edgePath = process.argv[2];
if (!edgePath) throw new Error("Pass the path to Microsoft Edge.");
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "math-sharing-"));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const server = http.createServer((req, res) => {
  const file = path.join(root, new URL(req.url, "http://localhost").pathname === "/" ? "index.html" : new URL(req.url, "http://localhost").pathname);
  if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (error, data) => {
    if (error) return res.writeHead(404).end();
    res.setHeader("Content-Type", ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css" })[path.extname(file)] || "application/octet-stream");
    res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const edge = spawn(edgePath, ["--headless", "--disable-gpu", "--no-first-run", "--remote-debugging-port=0", `--user-data-dir=${temporary}`], { stdio: "ignore" });
  let socket;
  try {
    const portFile = path.join(temporary, "DevToolsActivePort");
    for (let i = 0; !fs.existsSync(portFile) && i < 100; i++) await sleep(100);
    const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
    const page = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
    socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise(resolve => socket.addEventListener("open", resolve, { once: true }));
    let next = 0;
    const waiting = new Map();
    socket.addEventListener("message", event => {
      const message = JSON.parse(event.data);
      if (!message.id) return;
      const { resolve, reject, timer } = waiting.get(message.id);
      clearTimeout(timer);
      waiting.delete(message.id);
      message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result);
    });
    call = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++next;
      const timer = setTimeout(() => reject(new Error(`Timed out: ${method}`)), 15000);
      waiting.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async expression => {
      const response = await call("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
      if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
      return response.result.value;
    };
    const waitFor = async expression => {
      for (let i = 0; i < 100; i++) {
        if (await evaluate(expression)) return;
        await sleep(100);
      }
      throw new Error(`Page did not become ready: ${expression}`);
    };
    await call("Page.enable");
    await call("Page.addScriptToEvaluateOnNewDocument", { source: `
      const summary = { finishedAt: 100, estimate: { text: "Grade 1" }, correct: 1, total: 1, path: [], domains: [] };
      const check = id => ({ id, summary, answers: [{ correct: true, response: id, question: { prompt: id, answer: id, gradeLabel: "Grade 1", standard: "1.OA", solution: "Count." } }] });
      const online = { code: "ABC234", name: "Share test", etag: '"1"', data: { "grade1-history": { v: [check("newest"), check("older")], at: 1 } } };
      const stored = JSON.parse(sessionStorage.getItem("test-results") || "{}");
      window.posted = [];
      const realFetch = window.fetch;
      window.fetch = async (url, options = {}) => {
        url = String(url);
        if (url.startsWith("/api/results")) {
          if (sessionStorage.getItem("test-offline")) throw new Error("offline");
          if (options.method === "POST") {
            const id = (Object.keys(stored).length + 1).toString(16).padStart(32, "0");
            stored[id] = JSON.parse(options.body);
            window.posted.push(stored[id]);
            sessionStorage.setItem("test-results", JSON.stringify(stored));
            return { status: 201, json: async () => ({ id }) };
          }
          const id = url.split("/").pop();
          return stored[id] ? { status: 200, json: async () => stored[id] } : { status: 404, json: async () => ({}) };
        }
        if (!url.startsWith("/api/profiles")) return realFetch(url, options);
        if (sessionStorage.getItem("test-offline")) throw new Error("offline");
        if (options.method === "PUT") online.data = JSON.parse(options.body).data;
        return { status: 200, json: async () => online };
      };
      window.sent = [];
      Object.defineProperty(navigator, "share", { configurable: true, writable: true, value: async data => { window.sent.push(data); } });
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async value => { window.copied = value; } } });
    ` });
    const navigate = async query => {
      await call("Page.navigate", { url: base + query });
      await waitFor(`document.querySelector("#result-list") && !document.querySelector("#done-screen").hidden && document.querySelector(".q-prompt")`);
    };
    // Old result links that hold the profile code still open the exact check.
    await navigate("?p=abc234&grade=1&result=older");
    assert.equal(await evaluate(`document.querySelector(".q-prompt").textContent`), "older", "A fresh device opens the exact check, not the newest.");
    assert.equal(await evaluate(`document.querySelector("#result-share-ready").hidden && !document.querySelector("#result-share-make").hidden`), true, "A result link is made only when asked.");

    // Making a result link while offline shows a clear message and lets the user try again.
    await evaluate(`sessionStorage.setItem("test-offline", "1"); document.querySelector("#result-share-make").click()`);
    await waitFor(`document.querySelector("#result-share-note").textContent.includes("Could not make the link")`);
    assert.equal(await evaluate(`document.querySelector("#result-share-make").disabled`), false);
    await evaluate(`sessionStorage.removeItem("test-offline"); document.querySelector("#result-share-make").click()`);
    await waitFor(`!document.querySelector("#result-share-send").disabled`);
    const link = new URL(await evaluate(`document.querySelector("#result-share-link").value`));
    assert.match(link.searchParams.get("share"), /^[a-f0-9]{32}$/);
    assert.deepEqual([...link.searchParams.keys()], ["share"], "A result link holds no profile code, name, or grade.");
    const body = await evaluate(`window.posted[0]`);
    assert.equal(JSON.stringify(body).includes("ABC234") || JSON.stringify(body).includes("Share test"), false, "The saved copy has no profile code or name.");
    assert.equal(body.result.answers[0].question.prompt, "older");
    await evaluate(`document.querySelector("#result-share-send").click()`);
    await waitFor(`window.sent.length === 1`);
    assert.equal(await evaluate(`window.sent[0].url`), link.href);
    await evaluate(`document.querySelector("#result-share-copy").click()`);
    await waitFor(`!!window.copied`);
    assert.equal(await evaluate(`window.copied`), link.href);
    assert.match(await evaluate(`document.querySelector("#result-share-qr svg").outerHTML`), /Scan to open this result/);
    await call("Emulation.setDeviceMetricsOverride", { width: 375, height: 1000, deviceScaleFactor: 1, mobile: true });
    assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true);
    await call("Emulation.setDeviceMetricsOverride", { width: 1100, height: 1000, deviceScaleFactor: 1, mobile: false });

    // The person who opens a result link sees only that check, and no profile is opened or changed.
    const profilesBefore = await evaluate(`localStorage.getItem("math-profiles-v1")`);
    await call("Page.navigate", { url: link.href });
    await waitFor(`document.querySelector(".q-prompt")?.textContent === "older"`);
    assert.equal(await evaluate(`localStorage.getItem("math-profiles-v1")`), profilesBefore, "Opening a result link does not add or change profiles.");
    assert.equal(await evaluate(`document.querySelector("#share-area").hidden && document.querySelector("#result-share-area").hidden && document.querySelector("#switch-profile").hidden`), true, "A shared result has no profile tools.");
    assert.equal(await evaluate(`document.body.innerText.includes("Share test")`), false, "A shared result does not show the learner's name.");
    await evaluate(`document.querySelector("#new-check-button").click()`);
    await waitFor(`!new URL(location.href).searchParams.has("share")`);

    // A missing result link does not show another result.
    await call("Page.navigate", { url: base + "?share=" + "f".repeat(32) });
    await waitFor(`document.querySelector("#done-title").textContent === "Result not found"`);
    assert.equal(await evaluate(`document.querySelectorAll(".q-prompt").length`), 0, "Missing links do not show another result.");

    // Profile links still work for the profile owner.
    await navigate("?p=ABC234&grade=1&result=newest");
    assert.equal(await evaluate(`document.querySelector(".q-prompt").textContent`), "newest");
    await evaluate(`document.querySelector("#new-check-button").click(); document.querySelector("#share-send").click()`);
    await waitFor(`window.sent.length === 1`);
    assert.equal(new URL(await evaluate(`window.sent[0].url`)).searchParams.has("result"), false, "Profile sharing has no result filter.");
    await evaluate(`navigator.share = undefined; document.querySelector("#share-send").click()`);
    await waitFor(`document.querySelector("#share-note").textContent === "Link copied."`);
    await evaluate(`navigator.clipboard.writeText = async () => { throw new Error("denied"); }; document.querySelector("#share-copy").click()`);
    await waitFor(`document.querySelector("#share-note").textContent === "Select the link and copy it."`);
    await evaluate(`navigator.share = async () => { throw new DOMException("Canceled", "AbortError"); }; document.querySelector("#share-send").click()`);
    await waitFor(`document.querySelector("#share-note").textContent === "Sharing canceled."`);
    await call("Page.navigate", { url: base + "?p=ABC234&grade=1&result=missing" });
    await waitFor(`document.querySelector("#result-message")?.textContent.includes("not found")`);
    assert.equal(await evaluate(`document.querySelector("#done-screen").hidden`), true, "Missing old links do not show another result.");
    console.log("Sharing browser checks passed: result links without profile access, offline retry, read-only shared view, old links, profile sharing, and mobile layout.");
    await call("Browser.close");
  } finally {
    if (socket) socket.close();
    if (edge.exitCode === null) {
      await Promise.race([new Promise(resolve => edge.once("exit", resolve)), sleep(5000)]);
      if (edge.exitCode === null) edge.kill();
    }
    server.close();
    fs.rmSync(temporary, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
