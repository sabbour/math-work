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
      window.holdSync = null;
      window.syncRejected = false;
      window.fetch = async (url, options = {}) => {
        url = String(url);
        if (url.startsWith("/api/profiles")) {
          if (window.holdSync) await window.holdSync;
          window.syncRejected = true;
          throw new Error("offline");
        }
        if (!url.startsWith("/api/results") || !sessionStorage.getItem("results-online")) throw new Error("offline");
        const stored = JSON.parse(sessionStorage.getItem("results") || "{}");
        if (options.method === "POST") {
          const id = "c".repeat(32);
          stored[id] = JSON.parse(options.body);
          sessionStorage.setItem("results", JSON.stringify(stored));
          return { status: 201, json: async () => ({ id }) };
        }
        const id = url.split("/").pop();
        return stored[id] ? { status: 200, json: async () => stored[id] } : { status: 404, json: async () => ({}) };
      };
      window.spoken = [];
      if (window.speechSynthesis) speechSynthesis.speak = u => { window.spoken.push(u.text); u.onstart && u.onstart(); };
    ` });
    await call("Page.navigate", { url: base + "cogat.html" });
    await waitFor(`document.readyState === "complete"`);
    assert.ok(await evaluate(`[...document.styleSheets].some(s => s.href && s.href.includes("cogat.css") && s.cssRules.length > 0)`), "cogat.css is loaded.");
    const visible = id => `!document.querySelector("#${id}").hidden`;
    const checkProfileTiles = async width => {
      await call("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: true });
      assert.equal(await evaluate(`document.querySelectorAll("#profile-list .profile-row").length > 0`), true, "Remembered profile tiles are shown.");
      assert.equal(await evaluate(`(() => {
        const appScreen = document.querySelector("#app-screen");
        const hidden = appScreen.hidden;
        appScreen.hidden = false;
        try {
          const appWidth = appScreen.querySelector(".app-choice").getBoundingClientRect().width;
          return [...document.querySelectorAll("#profile-list .profile-row")].every(row => {
            const width = row.getBoundingClientRect().width;
            return Math.abs(width - appWidth) <= 1;
          });
        } finally {
          appScreen.hidden = hidden;
        }
      })()`), true, `Profile tiles match the app tile width without stretching at ${width}px.`);
      assert.equal(await evaluate(`[...document.querySelectorAll("#profile-list .profile-row")].every(row => {
        const box = row.getBoundingClientRect();
        const enter = row.querySelector(".profile-enter");
        const remove = row.querySelector(".profile-remove");
        const removeBox = remove.getBoundingClientRect();
        const avatarBox = enter.querySelector(".avatar").getBoundingClientRect();
        const name = enter.querySelector("strong").textContent;
        return Math.abs(box.width - box.height) <= 1 &&
          remove === enter.nextElementSibling &&
          remove.type === "button" && remove.querySelector("svg") &&
          remove.getAttribute("aria-label").includes(name) && remove.title.includes(name) &&
          removeBox.width >= 44 && removeBox.height >= 44 &&
          (removeBox.left >= avatarBox.right || removeBox.right <= avatarBox.left ||
            removeBox.top >= avatarBox.bottom || removeBox.bottom <= avatarBox.top);
      })`), true, `Profile tiles and accessible remove buttons are square and usable at ${width}px.`);
      assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true, `The profile chooser has no horizontal overflow at ${width}px.`);
      await shot(`profile-tiles-${width}`);
    };
    await call("Emulation.setDeviceMetricsOverride", { width: 375, height: 900, deviceScaleFactor: 1, mobile: true });
    assert.equal(await evaluate(`!document.querySelector("#profile-screen").hidden`), true, "CogAT opens on the profile chooser.");
    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "Practice", "The initial CogAT header is neutral.");
    assert.equal(await evaluate(`document.querySelector("#switch-app").hidden`), true, "The profile chooser hides Math navigation.");
    assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true, "The initial chooser has no horizontal overflow at 375px.");
    await evaluate(`document.querySelector("#profile-name").value = "Browser test"; document.querySelector("#profile-form").requestSubmit()`);
    await waitFor(visible("app-screen"));
    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "Practice", "The app chooser keeps a neutral header.");
    assert.equal(await evaluate(`document.querySelector("#switch-app").hidden`), true, "The app chooser hides Math navigation.");
    const firstId = await evaluate(`JSON.parse(localStorage.getItem("math-profiles-v1")).find(profile => profile.name === "Browser test").id`);
    await evaluate(`document.querySelector("#app-cogat").click()`);
    await waitFor(`!document.querySelector("#level-screen").hidden`);

    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "CogAT Practice", "Selecting CogAT restores its subject header.");
    assert.equal(await evaluate(`!document.querySelector("#switch-app").hidden`), true, "Selecting CogAT shows Switch app.");
    await evaluate(`document.querySelector("#switch-profile").click()`);
    await waitFor(visible("profile-screen"));
    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "Practice", "Switching profiles restores a neutral CogAT header.");
    assert.equal(await evaluate(`document.querySelector("#switch-app").hidden`), true, "Switching profiles hides Math navigation.");
    await checkProfileTiles(1100);
    await checkProfileTiles(375);
    await evaluate(`document.querySelector("#profile-name").value = "Another browser test"; document.querySelector("#profile-form").requestSubmit()`);
    await waitFor(visible("app-screen"));
    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "Practice", "Adding a second profile opens the neutral app chooser.");
    await evaluate(`document.querySelector("#switch-profile").click()`);
    await waitFor(visible("profile-screen"));
    const secondId = await evaluate(`JSON.parse(localStorage.getItem("math-profiles-v1")).find(profile => profile.name === "Another browser test").id`);
    const longName = "Neutral learner " + "x".repeat(24);
    await evaluate(`document.querySelector("#profile-name").value = ${JSON.stringify(longName)}; document.querySelector("#profile-form").requestSubmit()`);
    await waitFor(visible("app-screen"));
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem("math-profiles-v1")).find(profile => profile.name.startsWith("Neutral learner")).name.length`), 40, "CogAT profile names allow the 40-character maximum.");
    await evaluate(`document.querySelector("#switch-profile").click()`);
    await waitFor(visible("profile-screen"));
    await checkProfileTiles(1100);
    await checkProfileTiles(375);
    await checkProfileTiles(320);
    await evaluate(`document.querySelector('[data-profile="${firstId}"]').click()`);
    await waitFor(visible("app-screen"));
    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "Practice", "Selecting a remembered profile opens the neutral app chooser.");
    await evaluate(`document.querySelector("#app-cogat").click()`);
    await waitFor(visible("level-screen"));
    await evaluate(`document.querySelector('[data-level="6"]').click();
      window.holdSync = new Promise(resolve => window.releaseSync = resolve);
      window.syncRejected = false;
      document.querySelector('[data-battery="verbal"]').click();`);
    await waitFor(`document.querySelector("#save-indicator").textContent.includes("Saving online…")`);
    assert.equal(await evaluate(`!document.querySelector("#save-indicator").hidden && document.querySelector("#save-indicator").dataset.state === "saving"`), true, "The save indicator shows the online spinner while sync waits.");
    await evaluate(`window.releaseSync(); window.holdSync = null;`);
    await waitFor(`window.syncRejected`);
    await sleep(100);
    assert.equal(await evaluate(`document.querySelector("#save-indicator").textContent.includes("Saved on this device")`), true, "A rejected online save returns the indicator to local storage.");
    await evaluate(`document.querySelector("#practice-button").click()`);
    for (let practice = 0; practice < 2; practice++) {
      await evaluate(`document.querySelector("#answer-area input").click(); document.querySelector("#check-button").click(); document.querySelector("#next-button").click()`);
    }
    await waitFor(visible("ready-screen"));
    await evaluate(`document.querySelector("#start-part-button").click(); document.querySelector("#answer-area input").click(); document.querySelector("#next-button").click()`);
    const pausedKey = `math-adaptive-v2-p${firstId}-cogat-current`;
    const savedRun = await evaluate(`localStorage.getItem("${pausedKey}")`);
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem("${pausedKey}")).parts[0].answers[0] !== null`), true, "The unfinished run contains one answered question.");
    await call("Page.navigate", { url: base + "cogat.html?app=cogat" });
    await waitFor(visible("level-screen"));
    assert.equal(await evaluate(`document.querySelector("#resume-area h2").textContent`), "Continue your unfinished check", "The resume card has a clear heading.");
    assert.equal(await evaluate(`document.querySelector("#resume-text").textContent.includes("verbal part") &&
      document.querySelector("#resume-text").textContent.includes("Level 5/6") &&
      document.querySelector("#resume-text").textContent.includes("Part 1 of 3")`), true, "The resume card names the battery, level, and part progress.");
    await evaluate(`document.querySelector('[data-level="10"]').click();
      window.confirm = message => { window.confirmMessage = message; return false; };
      document.querySelector('[data-battery="full"]').click();`);
    assert.equal(await evaluate(`window.confirmMessage.includes("verbal part") && window.confirmMessage.includes("Level 5/6")`), true, "Replacing a CogAT check names its battery and level.");
    assert.equal(await evaluate(`localStorage.getItem("${pausedKey}") === ${JSON.stringify(savedRun)} && !document.querySelector("#part-screen").hidden`), true, "Canceling replacement keeps the exact saved run and stays on the part screen.");
    await evaluate(`window.confirm = () => true; document.querySelector('[data-battery="full"]').click();`);
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem("${pausedKey}")).level === 10 &&
      JSON.parse(localStorage.getItem("${pausedKey}")).battery === "full" &&
      JSON.parse(localStorage.getItem("${pausedKey}")).id !== JSON.parse(${JSON.stringify(savedRun)}).id`), true, "Confirming replacement starts a new CogAT run.");
    await call("Page.navigate", { url: base + "cogat.html?app=cogat" });
    await waitFor(visible("level-screen"));
    await evaluate(`window.confirm = () => true;`);
    const seen = new Set();
    let checkedChoiceWordWrapping = false;
    let shareLink = "";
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
          if (!checkedChoiceWordWrapping) {
            assert.equal(
              await evaluate(`getComputedStyle(document.querySelector(".cg-choice-body")).overflowWrap`),
              "normal",
              "CogAT choice text does not break inside words."
            );
            checkedChoiceWordWrapping = true;
          }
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
      if (level === 10) {
        await evaluate(`document.querySelector("#result-share-make").click()`);
        await waitFor(`document.querySelector("#result-share-note").textContent.includes("Could not make the link")`);
        await evaluate(`sessionStorage.setItem("results-online", "1"); document.querySelector("#result-share-make").click()`);
        await waitFor(`document.querySelector("#result-share-link").value.includes("share=")`);
        shareLink = await evaluate(`document.querySelector("#result-share-link").value`);
        assert.deepEqual([...new URL(shareLink).searchParams.keys()], ["share"], "A CogAT result link holds no profile code.");
        assert.equal(await evaluate(`sessionStorage.getItem("results").includes("Browser test")`), false, "The saved copy has no learner name.");
      }
      await evaluate(`document.querySelector("#new-check-button").click()`);
      await waitFor(visible("level-screen"));
    }
    assert.ok(await evaluate(`window.spoken.length > 0`), "Picture levels read questions aloud.");
    assert.equal(await evaluate(`new Set(window.spoken).size === window.spoken.length`), true, "Automatic reading says each text only once.");
    assert.ok(await evaluate(`document.querySelectorAll("#score-graph svg circle").length >= 2`), "The score graph shows both finished checks.");
    const profilesBefore = await evaluate(`localStorage.getItem("math-profiles-v1")`);
    await call("Page.navigate", { url: shareLink });
    await waitFor(`document.querySelector("#done-title").textContent === "Shared CogAT result"`);
    assert.equal(await evaluate(`document.querySelectorAll("#review-list .cg-review-item").length`), 72, "The shared view shows the whole check.");
    assert.equal(await evaluate(`document.body.innerText.includes("Browser test")`), false, "The shared view does not show the learner's name.");
    assert.equal(await evaluate(`localStorage.getItem("math-profiles-v1")`), profilesBefore, "Opening a result link does not change profiles.");
    await call("Page.navigate", { url: base + "cogat.html" });
    await waitFor(`!document.querySelector("#profile-screen").hidden`);
    await waitFor(`document.querySelectorAll("#profile-list .profile-row").length >= 3`);
    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "Practice", "The profile chooser remains neutral after returning from a shared result.");
    await checkProfileTiles(375);
    const firstKey = `math-adaptive-v2-p${firstId}-cogat-current`;
    const secondKey = `math-adaptive-v2-p${secondId}-cogat-current`;
    await evaluate(`window.MathProfiles.setCode("${secondId}", "AB12CD");
      localStorage.setItem("${firstKey}", JSON.stringify({ parts: [] }));
      localStorage.setItem("${secondKey}", JSON.stringify({ parts: [] }));
      window.confirm = message => { window.removalMessage = message; return false; };
      document.querySelector('[data-remove="${secondId}"]').click();`);
    assert.equal(await evaluate(`window.removalMessage.includes("Remove Another browser test from this browser?") && window.removalMessage.includes("results stay saved online")`), true, "Removal confirmation says the learner's online results stay available.");
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem("math-profiles-v1")).some(profile => profile.id === "${secondId}") && localStorage.getItem("${secondKey}") !== null`), true, "Canceling removal preserves the selected profile and its saved check.");
    assert.equal(await evaluate(`!document.querySelector("#profile-screen").hidden && document.querySelector("#app-screen").hidden`), true, "Canceling removal does not select the learner.");
    await evaluate(`window.confirm = () => true; document.querySelector('[data-remove="${secondId}"]').click();`);
    assert.equal(await evaluate(`!JSON.parse(localStorage.getItem("math-profiles-v1")).some(profile => profile.id === "${secondId}")`), true, "Confirming removal removes only the selected remembered profile.");
    assert.equal(await evaluate(`localStorage.getItem("${secondKey}") === null && localStorage.getItem("${firstKey}") !== null`), true, "Confirming removal clears only that profile's saved checks.");
    assert.equal(await evaluate(`!document.querySelector("#profile-screen").hidden && document.querySelector("#home-link").textContent === "Practice"`), true, "Removing a profile keeps the neutral chooser open.");
    assert.deepEqual(errors, [], "No page errors.");
    console.log(`CogAT browser checks passed: neutral profile chooser, accessible square tiles and removal, Levels 6 and 10, ${seen.size} question types, no page errors.`);
    await call("Browser.close");
  } finally {
    if (socket) socket.close();
    if (edge.exitCode === null) {
      const exited = new Promise(resolve => edge.once("exit", resolve));
      await Promise.race([exited, sleep(5000)]);
      if (edge.exitCode === null) {
        edge.kill();
        await Promise.race([exited, sleep(5000)]);
      }
    }
    await new Promise(resolve => server.close(resolve));
    fs.rmSync(temporary, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
