const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");

// Runs a full CogAT practice check at a picture level and a word level in headless Edge.
// Usage: node tests/cogat-browser.cjs "<path to msedge.exe>"   (set COGAT_CAPTURE_DIR to save screenshots)
const root = path.resolve(__dirname, "..");
const edgePath = process.argv[2];
if (!edgePath) throw new Error("Pass the path to Microsoft Edge.");
const capture = process.env.COGAT_CAPTURE_DIR;
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "math-cogat-"));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const server = http.createServer((req, res) => {
  const file = path.join(root, new URL(req.url, "http://localhost").pathname);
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
    const errors = [];
    socket.addEventListener("message", event => {
      const message = JSON.parse(event.data);
      if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
      if (message.method === "Log.entryAdded" && message.params.entry.level === "error" && !/api\/profiles/.test(message.params.entry.url || "")) errors.push(message.params.entry.text);
      if (!message.id) return;
      const { resolve, reject, timer } = waiting.get(message.id);
      clearTimeout(timer);
      waiting.delete(message.id);
      message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result);
    });
    const call = (method, params = {}) => new Promise((resolve, reject) => {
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
        await sleep(50);
      }
      throw new Error(`Page did not become ready: ${expression}\n${errors.join("\n")}\n${await evaluate("document.querySelector(\"main\").innerText.slice(0, 600)")}`);
    };
    const shot = async name => {
      if (!capture) return;
      fs.mkdirSync(capture, { recursive: true });
      const { data } = await call("Page.captureScreenshot", { captureBeyondViewport: true });
      fs.writeFileSync(path.join(capture, `${name}.png`), Buffer.from(data, "base64"));
    };
    await call("Page.enable");
    await call("Runtime.enable");
    await call("Log.enable");
    await call("Page.addScriptToEvaluateOnNewDocument", { source: `
      window.fetch = async () => { throw new Error("offline"); };
      window.spoken = [];
      if (window.speechSynthesis) speechSynthesis.speak = u => window.spoken.push(u.text);
    ` });
    await call("Page.navigate", { url: base + "cogat.html" });
    await waitFor(`document.readyState === "complete"`);
    assert.equal(await evaluate(`getComputedStyle(document.querySelector(".cg-notice")).borderTopStyle`), "solid", "cogat.css is loaded.");
    await evaluate(`document.querySelector("#profile-name").value = "Browser test"; document.querySelector("#profile-form").requestSubmit()`);
    await waitFor(`!document.querySelector("#level-screen").hidden`);

    const visible = id => `!document.querySelector("#${id}").hidden`;
    const seen = new Set();
    for (const [level, width] of [[6, 1100], [10, 375]]) {
      await call("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      await evaluate(`document.querySelector('[data-level="${level}"]').click()`);
      await waitFor(visible("part-screen"));
      assert.equal(await evaluate(`document.querySelector("#timer-option").hidden`), level < 9, "Only Levels 9 and up offer a time limit.");
      await evaluate(`document.querySelector('[data-battery="full"]').click()`);
      for (let steps = 0; steps < 400; steps++) {
        const screen = await evaluate(`[...document.querySelectorAll("main > section")].find(s => !s.hidden)?.id`);
        if (screen === "done-screen") break;
        if (screen === "section-screen") await evaluate(`document.querySelector("#practice-button").click()`);
        else if (screen === "ready-screen") await evaluate(`document.querySelector("#start-part-button").click()`);
        else if (screen === "review-screen") await evaluate(`document.querySelector("#finish-part-button").click()`);
        else if (screen === "break-screen") await evaluate(`document.querySelector("#next-part-button").click()`);
        else if (screen === "question-screen") {
          const kind = await evaluate(`document.querySelector("#question-kind").textContent`);
          assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true, `No sideways scrolling at ${width}px: ${kind}`);
          const key = `level${level}-${kind.replace(/[^a-z]+/gi, "-").toLowerCase()}`;
          if (!seen.has(key)) { seen.add(key); await shot(key); }
          await evaluate(`(document.querySelector("#answer-area input:not(:checked)") || document.querySelector("#answer-area input")).click()`);
          if (await evaluate(visible("check-button"))) {
            await evaluate(`document.querySelector("#check-button").click()`);
            await waitFor(visible("feedback"));
          }
          await evaluate(`document.querySelector("#next-button").click()`);
        } else throw new Error(`Unexpected screen: ${screen}`);
        await sleep(20);
      }
      await waitFor(visible("done-screen"));
      assert.equal(await evaluate(`document.querySelectorAll("#review-list .cg-review-item").length`), 72, "A short full check has 9 parts of 8 questions.");
      await evaluate(`document.querySelector("#review-area").open = true`);
      await shot(`level${level}-done`);
      await evaluate(`document.querySelector("#new-check-button").click()`);
      await waitFor(visible("level-screen"));
    }
    assert.ok(await evaluate(`window.spoken.length > 0`), "Picture levels read questions aloud.");
    assert.deepEqual(errors, [], "No page errors.");
    console.log(`CogAT browser checks passed: Levels 6 and 10, ${seen.size} question types shown, no page errors.`);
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
