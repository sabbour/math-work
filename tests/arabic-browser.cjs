const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { spawn } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const edgePath = process.argv[2];
if (!edgePath) throw new Error("Pass the path to Microsoft Edge.");
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "math-arabic-"));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const server = http.createServer((req, res) => {
  const file = path.join(root, new URL(req.url, "http://localhost").pathname);
  if (!file.startsWith(root + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (error, data) => {
    if (error) return res.writeHead(404).end();
    res.setHeader("Content-Type", ({
      ".html": "text/html",
      ".js": "text/javascript",
      ".css": "text/css",
      ".json": "application/json",
      ".woff2": "font/woff2"
    })[path.extname(file)] || "application/octet-stream");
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
    if (!fs.existsSync(portFile)) throw new Error("Edge did not start its debugging endpoint.");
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
      if (message.method === "Log.entryAdded" && message.params.entry.level === "error") errors.push(message.params.entry.text);
      if (!message.id) return;
      const pending = waiting.get(message.id);
      if (!pending) return;
      clearTimeout(pending.timer);
      waiting.delete(message.id);
      message.error ? pending.reject(new Error(JSON.stringify(message.error))) : pending.resolve(message.result);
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
    const visible = id => `!document.querySelector("#${id}").hidden`;
    const waitFor = async expression => {
      for (let i = 0; i < 120; i++) {
        if (await evaluate(expression)) return;
        await sleep(50);
      }
      throw new Error(`Page did not become ready: ${expression}\n${errors.join("\n")}`);
    };
    await call("Page.enable");
    await call("Runtime.enable");
    await call("Log.enable");
    await call("Page.addScriptToEvaluateOnNewDocument", { source: `
      const nativeFetch = window.fetch.bind(window);
      window.fetch = async (url, options = {}) => {
        url = String(url);
        if (!url.startsWith("/api/results")) {
          if (url.startsWith("content/")) return nativeFetch(url, options);
          throw new Error("offline");
        }
        const saved = JSON.parse(sessionStorage.getItem("arabic-shares") || "{}");
        if (options.method === "POST") {
          const id = "d".repeat(32);
          saved[id] = JSON.parse(options.body);
          sessionStorage.setItem("arabic-shares", JSON.stringify(saved));
          return { status: 201, json: async () => ({ id }) };
        }
        const id = url.split("/").pop();
        return saved[id] ? { status: 200, json: async () => saved[id] } : { status: 404, json: async () => ({}) };
      };
    ` });
    await call("Page.navigate", { url: base + "arabic.html" });
    await waitFor(`document.readyState === "complete" && !!window.MathProfiles`);
    assert.equal(await evaluate(visible("profile-screen")), true, "Arabic opens on the shared profile chooser.");
    assert.equal(await evaluate(`document.querySelector("#home-link").textContent`), "Practice");
    assert.equal(await evaluate(`document.fonts.load('16px "Noto Naskh Arabic"').then(fonts => fonts.length > 0 && document.fonts.check('16px "Noto Naskh Arabic"'))`), true, "The self-hosted Naskh font loads.");
    await evaluate(`document.querySelector("#profile-name").value = "Arabic browser test"; document.querySelector("#profile-form").requestSubmit()`);
    await waitFor(visible("app-screen"));
    await evaluate(`document.querySelector("#app-arabic").click()`);
    await waitFor(visible("start-screen"));
    assert.equal(await evaluate(`document.querySelectorAll('#grade-list [data-grade]:not(:disabled)').length`), 2, "Only Grades 1 and 2 are available.");
    assert.equal(await evaluate(`document.querySelector('#grade-list [data-grade="3"]').textContent.includes("Not available yet")`), true);
    const profileId = await evaluate(`JSON.parse(localStorage.getItem("math-profiles-v1")).find(profile => profile.name === "Arabic browser test").id`);
    await evaluate(`document.querySelector('[data-grade="1"]').click()`);
    await waitFor(visible("intro-screen"));
    await evaluate(`document.querySelector("#form-select").value = "0"; document.querySelector("#begin-button").click()`);
    await waitFor(visible("question-screen"));
    assert.equal(await evaluate(`document.querySelector("#progress-bar").getAttribute("aria-valuemax")`), "20");

    await evaluate(`(() => {
      const choices = [...document.querySelectorAll("#answer-area input")];
      const correct = JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-current")).questions[0].correctChoiceId;
      const wrong = choices.find(input => input.value !== correct);
      wrong.click();
      document.querySelector("#check-button").click();
      document.querySelector('#answer-area input[value="' + correct + '"]').click();
      document.querySelector("#check-button").click();
    })()`);
    assert.equal(await evaluate(`(() => {
      const answer = JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-current")).answers[0];
      const question = JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-current")).questions[0];
      return answer.firstChoiceId !== question.correctChoiceId && answer.selectedChoiceId === question.correctChoiceId;
    })()`), true, "Changing an answer does not change the first submitted answer.");
    await evaluate(`document.querySelector("#next-button").click(); document.querySelector("#pause-button").click()`);
    await waitFor(visible("pause-screen"));
    await call("Page.navigate", { url: base + "arabic.html?app=arabic" });
    await waitFor(visible("start-screen"));
    assert.equal(await evaluate(visible("unfinished-area")), true, "The unfinished check appears after reload.");
    await evaluate(`document.querySelector("#resume-button").click()`);
    await waitFor(visible("question-screen"));
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-current")).currentIndex`), 1, "Resume returns to the saved question.");

    for (let index = 1; index < 20; index++) {
      const state = await evaluate(`JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-current"))`);
      assert.equal(state.currentIndex, index, "Questions advance in order.");
      const question = state.questions[index];
      const group = state.passages.find(passage => passage.groupId === question.groupId);
      if (group) {
        assert.equal(await evaluate(visible("passage-panel")), true, "The passage remains visible for each linked question.");
        if (group.questionIds.indexOf(question.id) < group.questionIds.length - 1) {
          assert.equal(await evaluate(visible("feedback")), false, "Group feedback waits until every passage question is answered.");
        }
      }
      await evaluate(`(() => {
        const state = JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-current"));
        const correct = state.questions[${index}].correctChoiceId;
        document.querySelector('#answer-area input[value="' + correct + '"]').click();
        document.querySelector("#check-button").click();
      })()`);
      if (group && group.questionIds.indexOf(question.id) === group.questionIds.length - 1) {
        assert.equal(await evaluate(visible("feedback")), true, "Group feedback appears after the last passage answer.");
      }
      await evaluate(`document.querySelector("#next-button").click()`);
      if (index < 19) await waitFor(visible("question-screen"));
    }
    await waitFor(visible("done-screen"));
    assert.equal(await evaluate(`document.querySelector("#done-lead").textContent.includes("19 of 20 first answers correct")`), true, "The result scores first submitted answers.");
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-history")).length`), 1, "The completed check is saved in history.");
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem("math-adaptive-v2-p${profileId}-arabic-scores")).length`), 1, "The completed check is saved in score history.");
    await evaluate(`document.querySelector("#result-share-make").click()`);
    await waitFor(`document.querySelector("#result-share-link").value.includes("share=")`);
    const shareLink = await evaluate(`document.querySelector("#result-share-link").value`);
    assert.deepEqual([...new URL(shareLink).searchParams.keys()], ["share"], "Arabic result links contain no profile code.");
    await call("Page.navigate", { url: shareLink });
    await waitFor(visible("done-screen"));
    assert.equal(await evaluate(`document.querySelector("#done-title").textContent`), "Shared Arabic result");
    assert.equal(await evaluate(`document.querySelector("#result-share-area").hidden`), true, "Shared results do not expose another share action.");
    await call("Page.navigate", { url: base + "arabic.html?app=arabic" });
    await waitFor(visible("start-screen"));
    assert.equal(await evaluate(`document.querySelector("#result-list [data-result]") !== null`), true, "Saved results appear on the grade screen.");
    assert.deepEqual(errors.filter(error => !/offline/.test(error)), [], "The browser reports no unexpected console errors.");
    console.log("Arabic browser profile, fixed practice, passage feedback, pause/resume, first-answer scoring, results, and history passed.");
  } finally {
    if (socket) socket.close();
    if (edge.exitCode === null) {
      const exited = new Promise(resolve => edge.once("exit", resolve));
      edge.kill();
      await Promise.race([exited, sleep(5000)]);
    }
    await new Promise(resolve => server.close(resolve));
    fs.rmSync(temporary, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
