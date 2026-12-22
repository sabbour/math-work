(function () {
  "use strict";

  const engine = window.MathAdaptive;
  const checker = window.MathAnswerChecker;
  const catalog = window.MathFoundationProfiles;
  const tasks = window.MathSectionTasks;
  const profiles = window.MathProfiles;
  const sync = window.MathSync;
  const scores = window.MathScores;
  const share = window.MathShare;
  const $ = id => document.getElementById(id);
  const screens = ["profile-screen", "app-screen", "start-screen", "intro-screen", "question-screen", "pause-screen", "done-screen"];
  const banks = {};
  // null: no profile chosen. { id: null }: answers saved on this browser before profiles existed.
  let owner = null;
  let grade = null;
  let state = null;
  let current = null;
  let response = "";
  let replacingChecks = false;
  let completed = null;
  let profileVersion = 0;
  // True when the page shows one result from a result link. No profile is open then.
  let shared = false;
  const SCORES = "math-scores";
  const resultId = result => result.id || String(result.summary.finishedAt);

  const key = (version, owner, part) => `math-adaptive-v${version}-${owner}-${part}`;
  const profilePrefix = id => `math-adaptive-v2-p${id}-`;
  const gradeKey = (g, part) => owner && owner.id ? `${profilePrefix(owner.id)}grade${g}-${part}` : key(2, `grade${g}`, part);

  function bank(g, units) {
    const id = `${g}|${(units || []).join(",")}`;
    if (!banks[id]) banks[id] = engine.createBank(g, tasks, catalog.makeFastFact, units);
    return banks[id];
  }

  function allUnits(g) {
    return engine.gradeUnits(g, tasks);
  }

  function savedUnits(g) {
    const ids = allUnits(g).map(engine.unitId);
    const saved = load(gradeKey(g, "units"), null);
    return Array.isArray(saved) ? saved.filter(id => ids.includes(id)) : ids;
  }

  function selectedUnits() {
    return [...$("unit-list").querySelectorAll("input:checked")].map(input => input.value);
  }

  function unitsChanged(event) {
    const chosen = selectedUnits();
    const total = allUnits(grade).length;
    if (event && !$("units-all").hidden) put(grade, "units", chosen);
    $("unit-count").textContent = chosen.length === total ? `all ${total}` : `${chosen.length} of ${total}`;
    $("unit-message").textContent = chosen.length ? "" : "Choose at least one unit.";
    $("begin-button").disabled = !chosen.length;
  }

  function renderUnits(g, paused) {
    const chosen = paused ? (paused.units || allUnits(g).map(engine.unitId)) : savedUnits(g);
    const group = unit => unit.courseName ? `Grade ${unit.grade} · ${unit.courseName}` : `Grade ${unit.grade}`;
    const groups = [...new Set(allUnits(g).map(group))];
    $("unit-list").innerHTML = groups.map(name => `<fieldset><legend>${escapeHtml(name)}</legend>${allUnits(g)
      .filter(unit => group(unit) === name)
      .map(unit => `<label><input type="checkbox" value="${engine.unitId(unit)}"${chosen.includes(engine.unitId(unit)) ? " checked" : ""}${paused ? " disabled" : ""}> Unit ${unit.unit}: ${escapeHtml(unit.title)}</label>`)
      .join("")}</fieldset>`).join("");
    $("unit-picker").open = false;
    $("units-all").hidden = $("units-none").hidden = Boolean(paused);
    unitsChanged();
  }

  function load(name, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(name));
      return value === null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function savedCheck(g) {
    const saved = load(gradeKey(g, "current"), null);
    return saved && !saved.finished && saved.answers ? saved : null;
  }

  function unfinishedChecks() {
    return engine.GRADES.flatMap(g => {
      const saved = savedCheck(g);
      return saved && ((Array.isArray(saved.answers) && saved.answers.length) || saved.current) ? [{ grade: g, state: saved }] : [];
    });
  }

  function history(g) {
    const legacy = !(owner && owner.id) ? legacyHistoryKeys().flatMap(name => {
      const saved = load(name, []);
      return Array.isArray(saved) ? saved.filter(result =>
        Number.isInteger(result?.summary?.grade) && engine.GRADES.includes(result.summary.grade) && result.summary.grade === g) : [];
    }) : [];
    return load(gradeKey(g, "history"), []).concat(legacy);
  }

  function legacyHistoryKeys() {
    const names = [];
    for (let index = 0; index < localStorage.length; index++) {
      const name = localStorage.key(index) || "";
      const match = name.match(/^math-adaptive-v[12]-(.+)-history$/);
      if (!match || /^grade\d+$/.test(match[1]) || /^p[0-9a-f]{16}-grade\d+$/.test(match[1])) continue;
      names.push(name);
    }
    return names;
  }

  // Save on this browser, and online for a profile.
  function put(g, part, value) {
    const name = gradeKey(g, part);
    if (value === null) localStorage.removeItem(name);
    else localStorage.setItem(name, JSON.stringify(value));
    if (part === "current" && value !== null) setSaveIndicator("device");
    if (owner && owner.id) sync.changed(owner, `grade${g}-${part}`);
  }

  function save() {
    if (state) put(state.grade, "current", state);
  }

  function clearCheck(g) {
    if (localStorage.getItem(gradeKey(g, "current")) !== null) put(g, "current", null);
  }

  function show(id) {
    for (const screen of screens) $(screen).hidden = screen !== id;
    const chooser = id === "profile-screen" || id === "app-screen";
    const testing = id === "question-screen";
    $("progress-area").hidden = !testing && id !== "pause-screen";
    $("pause-button").hidden = !testing;
    $("save-indicator").hidden = !testing;
    $("parent-area").hidden = id !== "done-screen";
    $("switch-profile").hidden = !owner || !["app-screen", "start-screen", "intro-screen", "done-screen"].includes(id);
    $("home-link").textContent = chooser ? "Practice" : "Math Practice";
    $("switch-app").hidden = !owner || !["start-screen", "intro-screen", "done-screen"].includes(id);
    if (id === "start-screen" || id === "profile-screen") {
      completed = null;
      $("parent-area").open = false;
      $("parent-results").replaceChildren();
    }
    showShareLink();
    const who = owner ? (owner.id ? owner.name : "Earlier results") : "";
    const level = grade && !["start-screen", "profile-screen", "app-screen"].includes(id) ? `Grade ${grade}` : "";
    $("learner-name").textContent = id === "profile-screen" ? "" : [who, level].filter(Boolean).join(" · ");
    const heading = $(id).querySelector("h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  // Scores for the graph. Checks from the detailed lists are added, so older checks stay after those lists drop them.
  function scoreEntries() {
    const found = engine.GRADES.flatMap(g => history(g).map(result => ({ id: resultId(result), at: result.summary.finishedAt, right: result.summary.correct, total: result.summary.total, label: `Grade ${g}` })));
    if (!(owner && owner.id)) return scores.add([], found);
    const name = profilePrefix(owner.id) + SCORES;
    const saved = load(name, []);
    const all = scores.add(saved, found);
    if (JSON.stringify(all) !== JSON.stringify(saved)) {
      localStorage.setItem(name, JSON.stringify(all));
      sync.changed(owner, SCORES);
    }
    return all;
  }

  function refreshStart() {
    const unfinished = unfinishedChecks();
    $("unfinished-area").hidden = !unfinished.length;
    $("unfinished-list").innerHTML = unfinished.map(({ grade: g, state: saved }) =>
      `<li><span>Grade ${g} · Question ${saved.answers.length + 1} of ${saved.length}</span><button type="button" class="secondary" data-continue-grade="${g}">Continue</button><button type="button" class="link-button" data-delete-grade="${g}">Delete</button></li>`
    ).join("");
    const results = engine.GRADES.flatMap(g => history(g).map(result => ({ grade: g, result })))
      .sort((a, b) => b.result.summary.finishedAt - a.result.summary.finishedAt);
    $("saved-results").hidden = !results.length;
    $("result-list").innerHTML = results.map(({ grade: g, result }) => `<li><button type="button" class="link-button" data-result="${escapeHtml(resultId(result))}" data-result-grade="${g}">Grade ${g} · ${escapeHtml(new Date(result.summary.finishedAt).toLocaleString())} · ${result.summary.correct} of ${result.summary.total} correct</button></li>`).join("");
    for (const g of engine.GRADES) {
      const saved = savedCheck(g);
      const past = history(g)[0];
      $("learner-list").querySelector(`[data-status="${g}"]`).textContent = saved && (saved.answers.length || saved.current)
        ? `Paused at question ${saved.answers.length + 1} of ${saved.length}`
        : past ? `Last check ${new Date(past.summary.finishedAt).toLocaleDateString()}` : "Ready to start";
    }
    scores.render($("score-graph"), scoreEntries(), "Math");
    renderParent();
  }

  function pickGrade(g) {
    grade = g;
    const saved = savedCheck(g);
    const paused = Boolean(saved && (saved.answers.length || saved.current));
    $("intro-name").textContent = g;
    $("course-note").hidden = !allUnits(g).some(unit => unit.courseName);
    $("begin-button").hidden = paused;
    $("resume-button").hidden = !paused;
    $("restart-button").hidden = !paused;
    renderUnits(g, paused ? saved : null);
    show("intro-screen");
  }

  function startCheck() {
    const unfinished = unfinishedChecks();
    if (unfinished.length) {
      const names = unfinished.map(({ grade: g }) => `Grade ${g}`).join(", ");
      const message = unfinished.length === 1
        ? `Start a new check? Your unfinished ${names} check will be deleted.`
        : `Start a new check? Your unfinished checks for ${names} will be deleted.`;
      if (!window.confirm(message)) return;
    }
    const b = bank(grade, selectedUnits());
    const fresh = engine.startState(b);
    fresh.units = b.units;
    state = fresh;
    replacingChecks = true;
    nextQuestion();
  }

  function restart() {
    renderUnits(grade, null);
    $("begin-button").hidden = false;
    $("resume-button").hidden = true;
    $("restart-button").hidden = true;
    $("unit-picker").open = true;
  }

  function resume() {
    replacingChecks = false;
    state = savedCheck(grade);
    if (state) nextQuestion();
  }

  function nextQuestion() {
    const replacing = replacingChecks;
    engine.restoreState(state, bank(state.grade, state.units));
    current = state.current;
    for (let tries = 0; !current && tries < 5; tries++) current = engine.pickNext(state, bank(state.grade, state.units));
    if (!current) {
      if (!replacing) save();
      $("pause-title").textContent = "Something went wrong";
      $("pause-text").textContent = "The next question could not be made. Your answers are saved. Press Continue to try again.";
      show("pause-screen");
      return;
    }
    if (replacing) {
      engine.GRADES.forEach(clearCheck);
      replacingChecks = false;
    }
    state.current = current;
    save();
    renderQuestion();
  }

  function renderProgress() {
    $("progress-text").textContent = `Question ${state.answers.length + 1} of ${state.length}`;
    $("progress-bar").setAttribute("aria-valuenow", String(state.answers.length));
    $("progress-bar").setAttribute("aria-valuemax", String(state.length));
    $("progress-fill").style.transform = `scaleX(${state.answers.length / state.length})`;
  }

  function inputHint(question) {
    if (question.answerType === "fraction") return "Type a fraction, like 3/4.";
    if (question.answerType === "multipart") return "Type each answer. Put a comma between them.";
    if (question.answerType === "decimal") return "Type a number. You can use a decimal point.";
    if (question.answerType === "integer") return question.course ? "Type a number. Use - for a negative number." : "Type a number.";
    return "Type your answer.";
  }

  function setResponse(value) {
    response = value;
    $("next-button").disabled = !response.trim();
    if (state) {
      state.draft = response;
      save();
    }
  }

  function renderQuestion() {
    const question = current.question;
    const draft = state && state.draft ? state.draft : "";
    response = draft;
    renderProgress();
    $("question-prompt").textContent = question.prompt;
    $("question-visual").innerHTML = question.visual && question.visual.svg
      ? `<figure class="visual" role="img" aria-label="${escapeHtml(question.visual.alt || "Math picture")}">${question.visual.svg}</figure>`
      : "";
    const area = $("answer-area");
    area.innerHTML = "";
    if (question.choices) {
      const multiple = question.choiceMode === "multiple";
      const picked = draft.split(",");
      const group = document.createElement("fieldset");
      group.className = "choices";
      group.innerHTML = `<legend class="choice-help">${multiple ? "Choose all that are correct." : "Choose one answer."}</legend>`;
      for (const choice of question.choices) {
        const label = document.createElement("label");
        label.className = "choice";
        label.innerHTML = `<input type="${multiple ? "checkbox" : "radio"}" name="answer" value="${escapeHtml(choice.value)}"><span class="bubble" aria-hidden="true"></span><span class="choice-text"></span>`;
        label.querySelector(".choice-text").textContent = choice.label;
        label.querySelector("input").checked = picked.includes(String(choice.value));
        group.append(label);
      }
      group.addEventListener("change", () => setResponse([...group.querySelectorAll("input:checked")].map(input => input.value).join(",")));
      area.append(group);
    } else {
      area.innerHTML = `<label class="typed-label" for="typed-answer">Your answer</label>
        <input id="typed-answer" class="typed" type="text" ${checker.inputAttributes(question, "next")} aria-describedby="typed-help">
        <p id="typed-help" class="choice-help">${inputHint(question)}</p>`;
      const input = $("typed-answer");
      input.value = draft;
      input.addEventListener("input", () => setResponse(input.value));
      input.addEventListener("keydown", event => {
        if (event.key === "Enter" && response.trim()) submit();
      });
    }
    $("next-button").disabled = !response.trim();
    show("question-screen");
    const input = $("typed-answer");
    if (input) input.focus();
  }

  function submit() {
    if (!current || !response.trim()) return;
    const correct = checker.checkAnswer(current.question, response) === true;
    delete state.draft;
    engine.recordAnswer(state, current, response, correct, bank(state.grade, state.units));
    if (state.finished) finish();
    else nextQuestion();
  }

  function finish() {
    state.finished = true;
    state.finishedAt = Date.now();
    const past = load(gradeKey(state.grade, "history"), []);
    const summary = engine.summarize(state);
    completed = { id: crypto.randomUUID(), summary, answers: state.answers, units: state.units };
    past.unshift(completed);
    put(state.grade, "history", past.slice(0, 20));
    scoreEntries();
    clearCheck(state.grade);
    state = null;
    current = null;
    $("done-title").textContent = "All done!";
    renderDone(summary);
    show("done-screen");
    renderParent();
  }

  function renderDone(summary) {
    $("done-summary").innerHTML = `<dl class="result-head">
        <div><dt>Practice difficulty</dt><dd class="estimate">${summary.estimate.text}</dd></div>
        <div><dt>Correct</dt><dd class="estimate">${summary.correct} of ${summary.total}</dd></div>
      </dl>
      <table class="domains"><thead><tr><th scope="col">Area</th><th scope="col">Correct</th></tr></thead><tbody>
        ${summary.domains.map(row => `<tr><td>${row.name}</td><td>${row.correct} of ${row.total}</td></tr>`).join("")}
      </tbody></table>
      <p class="note">Open "Detailed results" to review your answers.</p>`;
  }

  function openResult(g, id) {
    const result = history(g).find(item => resultId(item) === id);
    if (!result) {
      $("result-message").textContent = "This check was not found. Each grade keeps the 20 newest checks.";
      return;
    }
    grade = g;
    completed = result;
    state = null;
    current = null;
    $("result-message").textContent = "";
    $("done-title").textContent = "Saved results";
    renderDone(result.summary);
    show("done-screen");
    renderParent();
    $("parent-area").open = true;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function formatAnswer(question) {
    const answer = question.answer;
    const labelFor = value => {
      const choice = (question.choices || []).find(item => String(item.value) === String(value));
      return choice ? choice.label : value;
    };
    if (Array.isArray(answer)) return question.choices ? answer.map(labelFor).join("; ") : answer.join(", ");
    if (answer && typeof answer === "object") return `${answer.value} ${answer.unit}`;
    return question.choices ? labelFor(answer) : String(answer);
  }

  function formatResponse(question, value) {
    if (!question.choices) return value;
    return String(value).split(",").map(part => {
      const choice = question.choices.find(item => String(item.value) === part);
      return choice ? choice.label : part;
    }).join("; ");
  }

  function pathSvg(summary) {
    const points = summary.path;
    if (points.length < 2) return "";
    const minLevel = Math.min(...points) - 1;
    const maxLevel = Math.max(...points) + 1;
    const width = 560;
    const height = 160;
    const x = index => 30 + (index / (points.length - 1)) * (width - 40);
    const y = value => 10 + (1 - (value - minLevel) / (maxLevel - minLevel)) * (height - 30);
    const gridLines = [];
    for (let grade = Math.ceil((minLevel + 1) / 3); grade * 3 - 3 <= maxLevel; grade += 1) {
      const level = grade * 3 - 3;
      if (level < minLevel) continue;
      gridLines.push(`<line x1="30" x2="${width - 10}" y1="${y(level)}" y2="${y(level)}" class="grid"/><text x="0" y="${y(level) + 4}">G${grade}</text>`);
    }
    const line = points.map((value, index) => `${x(index).toFixed(1)},${y(value).toFixed(1)}`).join(" ");
    return `<svg class="path" viewBox="0 0 ${width} ${height}" role="img" aria-label="Difficulty during the check, from ${engine.describeLevel(points[0]).text} to ${summary.estimate.text}">${gridLines.join("")}<polyline points="${line}"/></svg>`;
  }

  function reviewQuestion(answer, index) {
    const status = answer.correct ? "Correct" : "Incorrect";
    const mark = answer.correct
      ? "M5 24 C9 27 13 33 16 37 C23 28 32 15 43 7"
      : "M35 7 C23 2 9 6 5 20 C1 33 11 43 25 43 C39 44 47 31 43 18 C42 10 34 5 27 5";
    const question = answer.question;
    return `<li>
      <span class="q-number ${answer.correct ? "correct" : "incorrect"}" aria-hidden="true"><span class="q-index">${index + 1}</span>
        <svg class="q-mark" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="${answer.correct ? "#1d6b3a" : "#b52f35"}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${mark}"/></svg>
      </span>
      <div class="q-content">
        <span class="visually-hidden">Question ${index + 1}: ${status}.</span>
        ${question ? `<p class="q-meta">${escapeHtml(question.gradeLabel)}${question.course ? ` · Unit ${escapeHtml(question.course.unit)}: ${escapeHtml(question.course.sectionTitle)}` : ""} · ${escapeHtml(question.standard)}</p>
          <p class="q-prompt">${escapeHtml(question.prompt)}</p>
          ${question.visual && question.visual.svg ? `<figure class="visual" role="img" aria-label="${escapeHtml(question.visual.alt || "Math picture")}">${question.visual.svg}</figure>` : ""}
          <dl class="q-detail">
            <dt>Answer given</dt><dd>${escapeHtml(formatResponse(question, answer.response))}</dd>
            <dt>Correct answer</dt><dd>${escapeHtml(formatAnswer(question))}</dd>
            <dt>How to solve</dt><dd>${escapeHtml(question.solution || "")}</dd>
          </dl>` : `<p>The question was not stored in this paused check.</p>
          <p>Answer given: ${escapeHtml(answer.response)}</p>`}
      </div>
    </li>`;
  }

  function renderParent() {
    if (!completed) {
      $("parent-results").replaceChildren();
      return;
    }
    const { summary, answers, units } = completed;
    $("parent-results").innerHTML = `<section class="result">
        <h2>Grade ${grade}</h2>
        <dl class="result-head">
          <div><dt>Practice difficulty</dt><dd class="estimate">${summary.estimate.text}</dd></div>
          <div><dt>Correct</dt><dd class="estimate">${summary.correct} of ${summary.total}</dd></div>
          <div><dt>Finished</dt><dd>${new Date(summary.finishedAt).toLocaleString()}</dd></div>
        </dl>
        ${unitsNote(grade, units)}
        ${pathSvg(summary)}
        <h3>By area</h3>
        <table class="domains"><thead><tr><th scope="col">Area</th><th scope="col">Correct</th></tr></thead><tbody>
          ${summary.domains.map(row => `<tr><td>${row.name}</td><td>${row.correct} of ${row.total}</td></tr>`).join("")}
        </tbody></table>
        <h3>Your answers (${answers.length})</h3>
        <p class="note">Green check: correct. Red circle: incorrect.</p>
        <ol class="answer-review" role="list">${answers.map(reviewQuestion).join("")}</ol>
      </section>`;
  }

  function unitsNote(g, units) {
    if (!units) return "";
    if (units.length === allUnits(g).length) return `<p class="note">Units: all.</p>`;
    const names = allUnits(g).filter(unit => units.includes(engine.unitId(unit)))
      .map(unit => unit.courseName ? `${unit.courseName} Unit ${unit.unit}` : `Grade ${unit.grade} Unit ${unit.unit}`);
    return `<p class="note">Units: ${names.join(", ")}.</p>`;
  }


  document.querySelectorAll("[data-grade]").forEach(button => button.addEventListener("click", () => pickGrade(Number(button.dataset.grade))));
  $("begin-button").addEventListener("click", startCheck);
  $("resume-button").addEventListener("click", resume);
  $("restart-button").addEventListener("click", restart);
  $("unfinished-list").addEventListener("click", event => {
    const continueButton = event.target.closest("[data-continue-grade]");
    if (continueButton) {
      pickGrade(Number(continueButton.dataset.continueGrade));
      resume();
      return;
    }
    const deleteButton = event.target.closest("[data-delete-grade]");
    if (!deleteButton) return;
    const g = Number(deleteButton.dataset.deleteGrade);
    if (!window.confirm(`Delete the unfinished Grade ${g} check? Its answers will be lost.`)) return;
    clearCheck(g);
    refreshStart();
  });
  $("back-button").addEventListener("click", () => {
    show("start-screen");
    refreshStart();
  });
  $("next-button").addEventListener("click", submit);
  $("unit-list").addEventListener("change", unitsChanged);
  for (const [id, value] of [["units-all", true], ["units-none", false]]) {
    $(id).addEventListener("click", () => {
      $("unit-list").querySelectorAll("input").forEach(input => { input.checked = value; });
      unitsChanged(true);
    });
  }
  $("pause-button").addEventListener("click", () => {
    save();
    $("pause-title").textContent = "Paused";
    $("pause-text").textContent = "Your answers are saved. Press Continue when you are ready.";
    show("pause-screen");
  });
  $("continue-button").addEventListener("click", nextQuestion);
  $("new-check-button").addEventListener("click", () => {
    if (shared) return location.assign(new URL("./", location.href).href);
    grade = null;
    show("start-screen");
    refreshStart();
  });

  const params = new URLSearchParams(location.search);
  const requested = Number(params.get("grade"));
  let pendingGrade = engine.GRADES.includes(requested) ? requested : null;
  let pendingResult = params.get("result");
  let loadingResult = false;

  function hasEarlierResults() {
    for (let index = 0; index < localStorage.length; index++) {
      if (/^math-adaptive-v2-grade[1-6]-history$/.test(localStorage.key(index) || "")) return true;
    }
    return legacyHistoryKeys().some(name => {
      const saved = load(name, []);
      return Array.isArray(saved) && saved.some(result =>
        Number.isInteger(result?.summary?.grade) && engine.GRADES.includes(result.summary.grade));
    });
  }

  function renderProfiles() {
    const rows = profiles.list().map(profile => `<li class="profile-row">
        <button type="button" class="learner profile-enter" data-profile="${escapeHtml(profile.id)}"><span class="avatar" aria-hidden="true">${escapeHtml(profile.name.charAt(0).toUpperCase())}</span><span class="learner-text"><strong>${escapeHtml(profile.name)}</strong><span class="status">Last used ${new Date(profile.lastUsed).toLocaleDateString()}</span></span></button>
        <button type="button" class="profile-remove" data-remove="${escapeHtml(profile.id)}" aria-label="Remove ${escapeHtml(profile.name)} from this browser" title="Remove ${escapeHtml(profile.name)}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
      </li>`);
    if (hasEarlierResults()) {
      rows.push(`<li class="profile-row"><button type="button" class="learner profile-enter" data-profile=""><span class="avatar" aria-hidden="true">?</span><span class="learner-text"><strong>Earlier results</strong><span class="status">Saved before profiles</span></span></button></li>`);
    }
    $("profile-list").innerHTML = rows.join("");
    $("profile-list").hidden = !rows.length;
  }

  // direct: open this app without asking which app, for example after a link from CogAT practice.
  async function enterProfile(id, direct) {
    const version = ++profileVersion;
    owner = id ? profiles.touch(id) : { id: null };
    if (!owner) {
      renderProfiles();
      return;
    }
    grade = null;
    statusText = "";
    $("profile-message").textContent = "";
    $("result-message").textContent = "";
    showShareLink();
    refreshStart();
    show(owner.id && !direct && pendingResult === null && !pendingGrade ? "app-screen" : "start-screen");
    if (pendingResult !== null) {
      const wanted = pendingResult;
      const g = pendingGrade;
      loadingResult = true;
      pendingResult = null;
      pendingGrade = null;
      if (!g || !wanted || !owner.code) {
        $("result-message").textContent = "This result link is not valid.";
        showShareLink();
        return;
      }
      $("result-message").textContent = "Opening the shared results...";
      const profile = owner;
      const rev = sync.meta(profile.id).rev;
      try {
        const online = await sync.fetchProfile(profile.code);
        if (version !== profileVersion) return;
        if (!online) {
          $("result-message").textContent = "The shared profile was not found.";
          return;
        }
        sync.store(profile.id, online.data || {}, online.etag, rev);
        refreshStart();
        loadingResult = false;
        openResult(g, wanted);
      } catch {
        if (version === profileVersion) $("result-message").textContent = "Could not open the shared results. Check the internet connection, then reload the page.";
      }
    } else if (pendingGrade) {
      pickGrade(pendingGrade);
      pendingGrade = null;
    }
    if (version === profileVersion && owner.id) sync.sync(owner);
  }

  // A profile link holds a short code. Anyone with the link can open the profile and its results.
  function profileLink(code) {
    return new URL(`./?p=${code}`, location.href).href;
  }

  // A result link shows a copy of one check. It does not open the profile.
  async function makeResultLink() {
    const area = $("result-share-area");
    const key = area.dataset.key;
    $("result-share-make").disabled = true;
    $("result-share-note").textContent = "Making the link…";
    try {
      const link = await share.create("math", key, { grade, result: { summary: completed.summary, answers: completed.answers, units: completed.units } });
      if (area.dataset.key !== key) return;
      $("result-share-make").hidden = true;
      $("result-share-ready").hidden = false;
      renderShare("result-share", link, "Scan to open this result");
    } catch {
      if (area.dataset.key !== key) return;
      $("result-share-make").disabled = false;
      $("result-share-note").textContent = "Could not make the link. Check the internet connection, then try again.";
    }
  }

  function renderShare(prefix, link, caption) {
    const input = $(`${prefix}-link`);
    const qr = $(`${prefix}-qr`);
    $(`${prefix}-copy`).disabled = $(`${prefix}-send`).disabled = !link;
    qr.hidden = !link;
    if (input.value === link) return;
    input.value = link;
    $(`${prefix}-note`).textContent = "";
    if (!link) return qr.replaceChildren();
    try {
      const code = qrcodegen.QrCode.encodeText(link, qrcodegen.QrCode.Ecc.MEDIUM);
      const size = code.size + 8;
      const cells = [];
      for (let y = 0; y < code.size; y++) {
        for (let x = 0; x < code.size; x++) {
          if (code.getModule(x, y)) cells.push(`M${x + 4},${y + 4}h1v1h-1z`);
        }
      }
      qr.innerHTML = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${caption}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff"/><path d="${cells.join("")}" fill="#000"/></svg><figcaption>${caption}</figcaption>`;
    } catch {
      qr.hidden = true;
      $(`${prefix}-note`).textContent = "The QR code could not be made. Copy or share the link instead.";
    }
  }

  function showShareLink() {
    if (shared) {
      $("share-area").hidden = $("result-share-area").hidden = true;
      return;
    }
    const url = new URL(location.href);
    url.searchParams.delete("grade");
    url.searchParams.delete("profile");
    url.searchParams.delete("p");
    if (pendingResult === null) {
      url.searchParams.delete("result");
      if (completed && owner && owner.code) {
        url.searchParams.set("grade", grade);
        url.searchParams.set("result", resultId(completed));
      }
    }
    const linked = Boolean(owner && owner.id && owner.code);
    $("share-area").hidden = !(owner && owner.id);
    renderShare("share", linked ? profileLink(owner.code) : "", "Scan to open this profile");
    const area = $("result-share-area");
    area.hidden = !(owner && completed);
    const key = owner && completed ? `${owner.id || "local"}-${grade}-${resultId(completed)}` : "";
    if (area.dataset.key !== key) {
      area.dataset.key = key;
      $("result-share-make").hidden = false;
      $("result-share-make").disabled = false;
      $("result-share-ready").hidden = true;
      renderShare("result-share", "", "");
      $("result-share-note").textContent = "";
    }
    $("result-save-status").textContent = owner && owner.id ? statusText : "These results are saved only on this browser.";
    if (linked) url.searchParams.set("p", owner.code);
    $("save-status").textContent = !owner ? "" : owner.id ? statusText : "These results are saved only on this browser.";
    if (!loadingResult && pendingResult === null && (!$("profile-screen").hidden || !$("start-screen").hidden || !$("done-screen").hidden)) window.history.replaceState(null, "", url.href);
  }

  let statusText = "";
  const SAVE_INDICATOR = {
    device: ["device", "Saved on this device"],
    saving: ["saving", "Saving online…"],
    saved: ["saved", "Saved online"],
    offline: ["offline", "Saved on this device"],
    missing: ["offline", "Saved on this device"],
    invalid: ["offline", "Saved on this device"]
  };
  function setSaveIndicator(kind) {
    const [stateName, text] = SAVE_INDICATOR[kind] || SAVE_INDICATOR.device;
    $("save-indicator").dataset.state = stateName;
    $("save-indicator").querySelector(".save-indicator-text").textContent = text;
  }

  const STATUS = {
    saving: "Saving online…",
    saved: "Saved online. The link opens this profile and its results on any device.",
    offline: "Saved on this browser. It could not be saved online yet. It will try again.",
    missing: "Saved on this browser. The online copy of this profile was not found.",
    invalid: "Saved on this browser. The online save did not accept this data."
  };

  sync.onStatus((profile, kind, updated) => {
    if (!owner || owner.id !== profile.id) return;
    owner.code = profile.code;
    statusText = STATUS[kind];
    if (SAVE_INDICATOR[kind]) setSaveIndicator(kind === "saved" && sync.pending(profile.id) ? "device" : kind);
    if (kind === "saving" && !owner.code) statusText = "Making a link for this profile…";
    showShareLink();
    if (updated && !$("start-screen").hidden) refreshStart();
  });

  function syncAgain() {
    if (owner && owner.id && document.visibilityState !== "hidden" && $("question-screen").hidden) sync.sync(owner);
  }
  window.addEventListener("online", syncAgain);
  document.addEventListener("visibilitychange", syncAgain);

  async function copyShareLink(prefix) {
    const input = $(`${prefix}-link`);
    try {
      await navigator.clipboard.writeText(input.value);
      $(`${prefix}-note`).textContent = "Link copied.";
    } catch {
      input.select();
      $(`${prefix}-note`).textContent = "Select the link and copy it.";
    }
  }

  async function shareLink(prefix) {
    if (!navigator.share) return copyShareLink(prefix);
    try {
      await navigator.share({ title: prefix === "share" ? `${owner.name} - Math profile` : `Grade ${grade} math result`, url: $(`${prefix}-link`).value });
      $(`${prefix}-note`).textContent = "Link shared.";
    } catch (error) {
      $(`${prefix}-note`).textContent = error.name === "AbortError" ? "Sharing canceled." : "The link could not be shared. Use Copy link instead.";
    }
  }

  function removeProfile(id) {
    const profile = profiles.list().find(item => item.id === id);
    if (!profile) return;
    const message = profile.code && !sync.pending(id)
      ? `Remove ${profile.name} from this browser? Their results stay saved online, and their link still opens them.`
      : `Remove ${profile.name} from this browser? Their checks saved on this browser will be deleted.`;
    if (!window.confirm(message)) return;
    profiles.remove(id, profilePrefix(id));
    sync.forget(id);
    renderProfiles();
    $("profile-name").focus();
  }

  function showProfiles(message) {
    profileVersion++;
    profiles.clearCurrent();
    owner = null;
    grade = null;
    state = null;
    current = null;
    statusText = "";
    loadingResult = false;
    showShareLink();
    renderProfiles();
    $("profile-message").textContent = message || "";
    show("profile-screen");
  }

  $("profile-list").addEventListener("click", event => {
    const remove = event.target.closest("[data-remove]");
    if (remove) return removeProfile(remove.dataset.remove);
    const enter = event.target.closest("[data-profile]");
    if (enter) enterProfile(enter.dataset.profile);
  });
  $("profile-form").addEventListener("submit", event => {
    event.preventDefault();
    const profile = profiles.add($("profile-name").value);
    if (!profile) return;
    $("profile-name").value = "";
    enterProfile(profile.id);
  });
  $("switch-profile").addEventListener("click", () => showProfiles());
  $("switch-app").addEventListener("click", () => show("app-screen"));
  $("app-math").addEventListener("click", () => {
    show("start-screen");
    refreshStart();
  });
  $("app-cogat").addEventListener("click", () => location.assign(profiles.appLink("cogat")));
  $("app-arabic").addEventListener("click", () => location.assign(profiles.appLink("arabic")));
  $("result-share-make").addEventListener("click", makeResultLink);
  for (const prefix of ["share", "result-share"]) {
    $(`${prefix}-copy`).addEventListener("click", () => copyShareLink(prefix));
    $(`${prefix}-send`).addEventListener("click", () => shareLink(prefix));
  }
  $("result-list").addEventListener("click", event => {
    const button = event.target.closest("[data-result]");
    if (button) openResult(Number(button.dataset.resultGrade), button.dataset.result);
  });

  // Open a link like ?p=7FK9Q2. Codes match without regard to case.
  async function openCode(raw) {
    const version = profileVersion;
    const code = sync.normalize(raw);
    const known = code && profiles.byCode(code);
    if (known) return enterProfile(known.id);
    if (!code) return showProfiles(`The link code "${raw}" is not valid.`);
    $("profile-message").textContent = "Opening the profile…";
    try {
      const online = await sync.fetchProfile(code);
      if (version !== profileVersion) return;
      if (!online) return showProfiles(`No profile has the code ${code}.`);
      const profile = profiles.byCode(code) || profiles.addLinked(online.name, code);
      sync.store(profile.id, online.data || {}, online.etag, sync.meta(profile.id).rev);
      enterProfile(profile.id);
    } catch {
      showProfiles("Could not open this link. Check the internet connection, then reload the page.");
    }
  }

  // Show one shared result, without opening or changing any profile on this browser.
  async function openShared(id) {
    shared = true;
    const lead = document.querySelector("#done-screen .lead");
    $("done-title").textContent = "Opening the shared result…";
    lead.textContent = "";
    $("new-check-button").textContent = "Open Math practice";
    show("done-screen");
    try {
      const data = await share.load(id, "math");
      if (!data) {
        $("done-title").textContent = "Result not found";
        lead.textContent = "This link does not open a result. Ask for a new link.";
        return;
      }
      grade = data.grade;
      completed = data.result;
      $("done-title").textContent = `Grade ${grade} math result`;
      lead.textContent = "Someone shared this check with you. You see only this check and its answers.";
      renderDone(completed.summary);
      show("done-screen");
      renderParent();
      $("parent-area").open = true;
    } catch {
      $("done-title").textContent = "Could not open the result";
      lead.textContent = "Check the internet connection, then reload the page.";
    }
  }

  const code = params.get("p");
  const sharedId = params.get("share");
  const linked = sharedId === null && !code && params.get("profile") ? profiles.open(params.get("profile")) : null;
  const signedIn = params.get("app") === "math" ? profiles.current() : null;
  if (sharedId !== null) openShared(sharedId);
  else if (code) {
    showProfiles();
    openCode(code);
  } else if (linked) enterProfile(linked.id);
  else if (signedIn) enterProfile(signedIn.id, true);
  else showProfiles();
})();
