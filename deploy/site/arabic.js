(function () {
  "use strict";

  const profiles = window.MathProfiles;
  const sync = window.MathSync;
  const scores = window.MathScores;
  const share = window.MathShare;
  const $ = id => document.getElementById(id);
  const PREFIX = id => `math-adaptive-v2-p${id}-`;
  const CURRENT = "arabic-current";
  const HISTORY = "arabic-history";
  const SCORE_KEY = "arabic-scores";
  const CONTENT_VERSION = "ar-eg-2025-26-v1.1.0";
  const POLICY_VERSION = "arabic-random-v1";
  const STRANDS = ["reading", "vocabulary", "comprehension", "grammar"];
  const STRAND_LABELS = {
    reading: "Reading",
    vocabulary: "Vocabulary",
    comprehension: "Comprehension",
    grammar: "Grammar"
  };
  const SCREENS = [...document.querySelectorAll("main > section")].map(section => section.id);
  let owner = null;
  let grade = null;
  let state = null;
  let bank = null;
  let lastResult = null;
  let readOnly = false;
  let profileVersion = 0;
  let statusText = "";

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (value === null || value === undefined || value === false) continue;
      if (name === "class") node.className = value;
      else if (name === "text") node.textContent = value;
      else node.setAttribute(name, value === true ? "" : String(value));
    }
    node.append(...children.flat().filter(child => child !== null && child !== undefined));
    return node;
  }

  function show(id, focus = true) {
    for (const screen of SCREENS) $(screen).hidden = screen !== id;
    const chooser = id === "profile-screen" || id === "app-screen";
    const testing = id === "question-screen";
    $("progress-area").hidden = !testing && id !== "pause-screen";
    $("pause-button").hidden = !testing;
    $("save-indicator").hidden = !testing && id !== "pause-screen";
    $("switch-profile").hidden = !owner || !["app-screen", "start-screen", "intro-screen", "example-screen", "done-screen"].includes(id);
    $("switch-app").hidden = !owner || !["start-screen", "intro-screen", "example-screen", "done-screen"].includes(id);
    $("home-link").textContent = chooser ? "Practice" : "Arabic Practice";
    $("learner-name").replaceChildren(owner ? el("bdi", { dir: "auto", text: owner.name || "Earlier results" }) : document.createTextNode(""));
    const heading = $(id).querySelector("h1");
    if (focus && heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  function read(part, fallback = null) {
    if (!owner || !owner.id) return fallback;
    try {
      const saved = JSON.parse(localStorage.getItem(PREFIX(owner.id) + part));
      return saved === null ? fallback : saved;
    } catch {
      return fallback;
    }
  }

  function write(part, value) {
    if (!owner || !owner.id) return false;
    const key = PREFIX(owner.id) + part;
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      statusText = "Could not save this check on this device. Free space before continuing.";
      $("start-message").textContent = statusText;
      $("result-save-status").textContent = statusText;
      return false;
    }
    if (part === CURRENT && value !== null) setSaveIndicator("device");
    sync.changed(owner, part);
    return true;
  }

  function resultId(result) {
    return result?.id || String(result?.finishedAt || "");
  }

  function history() {
    const saved = read(HISTORY, []);
    return Array.isArray(saved) ? saved.filter(result => result && result.id && Array.isArray(result.questions)) : [];
  }

  function practiceName(value) {
    return value.mode === "fixed" ? `Fixed practice · Set ${value.formIndex + 1}` : "Random practice";
  }

  function modeLabel(value) {
    return value.mode === "fixed" ? "Fixed" : "Random";
  }

  function scoresForHistory() {
    const found = history().map(result => ({
      id: result.id,
      at: result.finishedAt,
      right: result.right,
      total: result.total,
      label: `Grade ${result.grade} · ${modeLabel(result)}`,
      grade: result.grade,
      mode: result.mode,
      contentVersion: result.contentVersion,
      policyVersion: result.policyVersion,
      bandsByStrand: result.bandsByStrand
    }));
    const saved = read(SCORE_KEY, []);
    const merged = scores.add(saved, found).filter(entry => ["fixed", "random"].includes(entry.mode) && entry.grade >= 1 && entry.grade <= 6);
    if (JSON.stringify(merged) !== JSON.stringify(saved)) write(SCORE_KEY, merged);
    return merged;
  }

  function countByBand(questions) {
    return Object.fromEntries(STRANDS.map(strand => [strand, Object.fromEntries(["easier", "middle", "harder"].map(bandName => [
      bandName, questions.filter(question => question.strand === strand && question.difficultyBand === bandName).length
    ]))]));
  }

  function refreshStart() {
    const current = read(CURRENT);
    const unfinished = current && !current.finished && Array.isArray(current.questions) ? current : null;
    $("unfinished-area").hidden = !unfinished;
    $("unfinished-text").textContent = unfinished
      ? `Grade ${unfinished.grade} · ${practiceName(unfinished)} · Question ${unfinished.currentIndex + 1} of ${unfinished.questions.length}`
      : "";
    $("grade-list").querySelectorAll("[data-grade]").forEach(button => {
      const g = Number(button.dataset.grade);
      const status = button.querySelector(`[data-status="${g}"]`);
      if (!status) return;
      const past = history().find(result => result.grade === g);
      status.textContent = unfinished?.grade === g
        ? `Paused at question ${unfinished.currentIndex + 1} of 20`
        : past ? `Last check ${new Date(past.finishedAt).toLocaleDateString()}` : "Ready to start";
    });
    const results = history().slice().sort((a, b) => b.finishedAt - a.finishedAt);
    $("saved-results").hidden = results.length === 0;
    $("result-list").replaceChildren(...results.map(result => {
      const button = el("button", { type: "button", class: "link-button", "data-result": result.id },
        `Grade ${result.grade} · ${modeLabel(result)} · ${new Date(result.finishedAt).toLocaleString()} · ${result.right} of ${result.total}`);
      return el("li", {}, button);
    }));
    scores.render($("score-graph"), scoresForHistory(), "Arabic practice");
  }

  function renderProfiles() {
    const rows = profiles.list().map(profile => el("li", { class: "profile-row" },
      el("button", { type: "button", class: "learner profile-enter", "data-profile": profile.id },
        el("span", { class: "avatar", "aria-hidden": "true", text: profile.name.charAt(0).toUpperCase() }),
        el("span", { class: "learner-text" }, el("strong", { text: profile.name }), el("span", { class: "status", text: `Last used ${new Date(profile.lastUsed).toLocaleDateString()}` }))),
      el("button", { type: "button", class: "profile-remove", "data-remove": profile.id, "aria-label": `Remove ${profile.name} from this browser`, title: `Remove ${profile.name}` },
        el("svg", { viewBox: "0 0 24 24", width: 20, height: 20, "aria-hidden": "true", focusable: "false" },
          el("path", { d: "M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3", fill: "none", stroke: "currentColor", "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" })))));
    $("profile-list").replaceChildren(...rows);
    $("profile-list").hidden = !rows.length;
  }

  function showProfiles(message = "") {
    profileVersion++;
    profiles.clearCurrent();
    owner = null;
    state = null;
    readOnly = false;
    renderProfiles();
    $("profile-message").textContent = message;
    show("profile-screen");
  }

  function removeProfile(id) {
    const profile = profiles.list().find(item => item.id === id);
    if (!profile) return;
    const prompt = profile.code && !sync.pending(id)
      ? `Remove ${profile.name} from this browser? Results stay saved online.`
      : `Remove ${profile.name} from this browser? Local Arabic checks will be deleted.`;
    if (!window.confirm(prompt)) return;
    profiles.remove(id, PREFIX(id));
    sync.forget(id);
    renderProfiles();
    $("profile-name").focus();
  }

  async function enterProfile(id, direct = false) {
    const version = ++profileVersion;
    owner = profiles.touch(id);
    if (!owner) return showProfiles();
    state = null;
    readOnly = false;
    $("profile-message").textContent = "";
    $("start-message").textContent = "";
    refreshStart();
    show(direct ? "start-screen" : "app-screen");
    sync.sync(owner);
    if (version !== profileVersion) return;
  }

  async function openCode(raw) {
    const version = profileVersion;
    const code = sync.normalize(raw);
    const known = code && profiles.byCode(code);
    if (known) return enterProfile(known.id);
    if (!code) return showProfiles(`The profile code "${raw}" is not valid.`);
    $("profile-message").textContent = "Opening the profile…";
    try {
      const online = await sync.fetchProfile(code);
      if (version !== profileVersion) return;
      if (!online) return showProfiles(`No profile has the code ${code}.`);
      const profile = profiles.byCode(code) || profiles.addLinked(online.name, code);
      sync.store(profile.id, online.data || {}, online.etag, sync.meta(profile.id).rev);
      enterProfile(profile.id);
    } catch {
      showProfiles("Could not open this profile link. Check the internet connection, then reload.");
    }
  }

  function loadSavedCurrent() {
    const saved = read(CURRENT);
    return saved && !saved.finished && Array.isArray(saved.questions) && saved.questions.length === 20 ? saved : null;
  }

  function questionFor(item) {
    return {
      id: item.id,
      revision: item.revision,
      strand: item.strand,
      type: item.type,
      difficultyBand: item.difficultyBand,
      groupId: item.groupId || null,
      questionOrder: item.questionOrder ?? null,
      prompt: item.presentation.prompt,
      image: item.presentation.image || null,
      imageAlt: item.presentation.imageDescription || null,
      choices: item.presentation.choices.map(choice => ({ id: choice.id, text: choice.text })),
      correctChoiceId: item.presentation.correctChoiceId,
      explanation: item.presentation.explanation
    };
  }

  function makeSeed() {
    const value = new Uint32Array(1);
    crypto.getRandomValues(value);
    return value[0];
  }

  function randomFrom(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6D2B79F5;
      let n = value;
      n = Math.imul(n ^ n >>> 15, n | 1);
      n ^= n + Math.imul(n ^ n >>> 7, n | 61);
      return ((n ^ n >>> 14) >>> 0) / 4294967296;
    };
  }

  function shuffleChoices(questions, seed) {
    const random = randomFrom(seed);
    return questions.map(question => {
      const choices = question.choices.slice();
      for (let index = choices.length - 1; index > 0; index--) {
        const target = Math.floor(random() * (index + 1));
        [choices[index], choices[target]] = [choices[target], choices[index]];
      }
      return { ...question, choices };
    });
  }

  function createCheck(selectedGrade) {
    const seed = makeSeed();
    const random = randomFrom(seed);
    const pick = candidates => {
      if (!candidates.length) throw new Error("This grade does not have enough questions for a practice.");
      return candidates[Math.floor(random() * candidates.length)];
    };
    const items = bank.items.filter(item => item.grade === selectedGrade);
    const byId = new Map(items.map(item => [item.id, item]));
    const availableGroups = bank.passages.filter(group => group.grade === selectedGrade);
    const firstGroup = pick(availableGroups.filter(group => group.questionIds.length === 2));
    const secondGroup = pick(availableGroups.filter(group => group.questionIds.length === 3 && group.text !== firstGroup.text));
    const groups = [firstGroup, secondGroup];
    const ordered = [];
    const addStrand = strand => {
      const strandItems = items.filter(item => item.strand === strand);
      const skills = [...new Set(strandItems.map(item => item.skillId))].sort();
      if (skills.length !== 5) throw new Error("This grade does not have five skills in each strand.");
      ordered.push(...skills.map(skill => pick(strandItems.filter(item => item.skillId === skill))));
    };
    addStrand("reading");
    addStrand("vocabulary");
    const passageRecords = groups.map(group => ({ groupId: group.id, text: group.text, difficultyBand: group.difficultyBand, questionIds: group.questionIds }));
    for (const group of groups) {
      const linked = group.questionIds.map(id => byId.get(id)).filter(Boolean);
      ordered.push(...linked);
    }
    addStrand("grammar");
    if (ordered.length !== 20 || STRANDS.some(strand => ordered.filter(item => item.strand === strand).length !== 5) || groups.length !== 2) {
      throw new Error("This grade does not have 20 questions and two passage groups for a practice.");
    }
    const questions = shuffleChoices(ordered.map(questionFor), seed);
    return {
      schemaVersion: 1,
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${seed}`,
      grade: selectedGrade,
      mode: "random",
      formIndex: null,
      seed,
      contentVersion: bank.contentVersion,
      modelVersion: "not-reviewed",
      startedAt: Date.now(),
      currentIndex: 0,
      selectedChoiceId: null,
      finished: false,
      questions,
      passages: passageRecords.map(({ groupId, text, difficultyBand, questionIds }) => ({ groupId, text, difficultyBand, questionIds })),
      answers: Array.from({ length: 20 }, () => null),
      groupFeedback: []
    };
  }

  function chooseGrade(selectedGrade) {
    if (!Number.isInteger(selectedGrade) || selectedGrade < 1 || selectedGrade > 6) return;
    if (!bank) {
      $("start-message").textContent = "Arabic practice is still loading. Try again in a moment.";
      return;
    }
    grade = selectedGrade;
    $("intro-grade").textContent = String(grade);
    $("intro-message").textContent = "";
    show("intro-screen");
  }

  function groupItems(groupId) {
    return state.questions.map((question, index) => ({ question, answer: state.answers[index], index }))
      .filter(row => row.question.groupId === groupId);
  }

  function groupIsComplete(groupId) {
    const members = groupItems(groupId);
    return members.length > 0 && members.every(row => row.answer && row.answer.firstChoiceId);
  }

  function groupResult(groupId) {
    const members = groupItems(groupId);
    return {
      groupId,
      right: members.filter(row => row.answer.firstChoiceId === row.question.correctChoiceId).length,
      total: members.length
    };
  }

  function setProgress() {
    const index = state.currentIndex;
    const progress = index + 1;
    $("progress-text").textContent = `Question ${progress} of ${state.questions.length}`;
    $("progress-bar").setAttribute("aria-valuemax", String(state.questions.length));
    $("progress-bar").setAttribute("aria-valuenow", String(progress));
    $("progress-fill").style.width = `${100 * progress / state.questions.length}%`;
  }

  function renderChoiceSet(container, question, selectedId, disabled = false) {
    const legend = el("legend", { class: "visually-hidden", text: "Answer choices" });
    container.replaceChildren(legend, ...question.choices.map(choice => {
      const input = el("input", {
        type: "radio",
        name: container.id,
        value: choice.id,
        checked: choice.id === selectedId,
        disabled
      });
      input.checked = choice.id === selectedId;
      const text = el("span", { lang: "ar", dir: "rtl", text: choice.text });
      return el("label", { lang: "ar", dir: "rtl" }, input, text);
    }));
  }

  function renderIllustration(image, question) {
    const valid = typeof question.image === "string" && /^[a-z][a-z0-9-]{0,39}$/.test(question.image)
      && typeof question.imageAlt === "string" && question.imageAlt.length > 0 && question.imageAlt.length <= 256;
    image.hidden = !valid;
    if (valid) {
      image.src = `content/arabic/illustrations/${question.image}.svg`;
      image.alt = question.imageAlt;
    } else {
      image.removeAttribute("src");
      image.alt = "";
    }
  }

  function standaloneFeedback(question, answer) {
    const correct = answer.firstChoiceId === question.correctChoiceId;
    const feedback = $("feedback");
    feedback.hidden = false;
    feedback.classList.toggle("is-wrong", !correct);
    feedback.replaceChildren(
      el("p", { lang: "ar", dir: "rtl", text: correct ? "إِجَابَةٌ صَحِيحَةٌ." : "إِجَابَةٌ غَيْرُ صَحِيحَةٍ." }),
      el("p", { lang: "ar", dir: "rtl", text: question.explanation })
    );
  }

  function renderQuestion(focusHeading = false) {
    if (!state || !state.questions[state.currentIndex]) return;
    const question = state.questions[state.currentIndex];
    const response = state.answers[state.currentIndex];
    const selected = response?.selectedChoiceId || state.selectedChoiceId || null;
    $("question-heading").textContent = `Question ${state.currentIndex + 1} of ${state.questions.length} · ${STRAND_LABELS[question.strand]}`;
    $("practice-label").textContent = bank.uiLabels.find(label => label.id === "practice-label")?.text || "";
    const group = question.groupId && state.passages.find(passage => passage.groupId === question.groupId);
    $("passage-panel").hidden = !group;
    $("passage-text").textContent = group?.text || "";
    $("question-prompt").textContent = question.prompt;
    $("question-prompt").setAttribute("lang", "ar");
    $("question-prompt").setAttribute("dir", "rtl");
    renderIllustration($("question-image"), question);
    $("answer-area").setAttribute("aria-label", "Answer choices");
    const submitted = Boolean(response?.firstChoiceId);
    renderChoiceSet($("answer-area"), question, selected, submitted);
    $("feedback").hidden = true;
    $("feedback").replaceChildren();
    if (submitted) standaloneFeedback(question, response);
    $("next-button").textContent = submitted
      ? state.currentIndex === state.questions.length - 1 ? "See results" : "Next question"
      : "Next";
    $("next-button").disabled = !selected;
    setProgress();
    show("question-screen", false);
    if (focusHeading) $("question-heading").focus({ preventScroll: true });
  }

  function saveState() {
    if (state) write(CURRENT, state);
  }

  function submitAnswer() {
    if (!state || state.answers[state.currentIndex]?.firstChoiceId) return;
    const question = state.questions[state.currentIndex];
    const selected = state.selectedChoiceId;
    if (!selected) return;
    state.answers[state.currentIndex] = {
      selectedChoiceId: selected,
      firstChoiceId: selected,
      correct: selected === question.correctChoiceId,
      submittedAt: Date.now()
    };
    if (question.groupId && groupIsComplete(question.groupId)
      && !state.groupFeedback.some(item => item.groupId === question.groupId)) {
      state.groupFeedback.push(groupResult(question.groupId));
    }
    saveState();
    renderQuestion(false);
    $("next-button").focus();
  }

  function makeResult(saved) {
    const finishedAt = Date.now();
    const answers = saved.questions.map((question, index) => {
      const answer = saved.answers[index];
      return {
        id: question.id,
        revision: question.revision,
        strand: question.strand,
        type: question.type,
        difficultyBand: question.difficultyBand,
        groupId: question.groupId,
        questionOrder: question.questionOrder,
        prompt: question.prompt,
        image: question.image ?? null,
        imageAlt: question.imageAlt ?? null,
        choices: question.choices,
        correctChoiceId: question.correctChoiceId,
        explanation: question.explanation,
        selectedChoiceId: answer.selectedChoiceId,
        firstChoiceId: answer.firstChoiceId,
        correct: answer.firstChoiceId === question.correctChoiceId
      };
    });
    return {
      id: crypto.randomUUID ? crypto.randomUUID() : `${finishedAt}-${saved.seed}`,
      grade: saved.grade,
      mode: saved.mode,
      formIndex: saved.formIndex,
      contentVersion: saved.contentVersion,
      modelVersion: saved.modelVersion,
      policyVersion: saved.mode === "fixed" ? "arabic-fixed-v1" : POLICY_VERSION,
      seed: saved.seed,
      startedAt: saved.startedAt,
      finishedAt,
      total: answers.length,
      right: answers.filter(answer => answer.correct).length,
      questions: answers,
      passages: saved.passages,
      groupFeedback: saved.groupFeedback,
      bandsByStrand: countByBand(saved.questions)
    };
  }

  function finishCheck() {
    if (state.answers.some(answer => !answer || !answer.firstChoiceId)) return;
    const result = makeResult(state);
    const nextHistory = [result, ...history().filter(item => item.id !== result.id)].slice(0, 20);
    lastResult = result;
    write(HISTORY, nextHistory);
    const compact = {
      id: result.id,
      at: result.finishedAt,
      right: result.right,
      total: result.total,
      label: `Grade ${result.grade} · ${modeLabel(result)}`,
      grade: result.grade,
      mode: result.mode,
      contentVersion: result.contentVersion,
      policyVersion: result.policyVersion,
      bandsByStrand: result.bandsByStrand
    };
    write(SCORE_KEY, scores.add(read(SCORE_KEY, []), [compact]));
    write(CURRENT, null);
    state = null;
    refreshStart();
    showResult(result, false);
  }

  function renderResult(result, sharedResult) {
    $("done-title").textContent = sharedResult ? "Shared Arabic result" : "All done!";
    $("done-lead").textContent = `Grade ${result.grade} · ${practiceName(result)} · ${result.right} of ${result.total} first answers correct`;
    const bandRows = STRANDS.map(strand => {
      const band = result.bandsByStrand?.[strand] || {};
      return el("tr", {},
        el("th", { scope: "row", text: STRAND_LABELS[strand] }),
        el("td", { text: `${band.easier || 0} easier · ${band.middle || 0} middle · ${band.harder || 0} harder` }));
    });
    const table = el("table", { class: "arabic-result-table" },
      el("caption", { text: `Difficulty bands in this Grade ${result.grade} check` }),
      el("thead", {}, el("tr", {}, el("th", { scope: "col", text: "Strand" }), el("th", { scope: "col", text: "Questions by band" }))),
      el("tbody", {}, bandRows));
    $("result-summary").replaceChildren(
      el("p", { class: "note", text: `Content ${result.contentVersion} · Check ${new Date(result.finishedAt).toLocaleString()}` }),
      table
    );
    const passages = new Map((result.passages || []).map(passage => [passage.groupId, passage]));
    const details = [];
    let shownGroup = "";
    result.questions.forEach((question, index) => {
      if (question.groupId && question.groupId !== shownGroup) {
        shownGroup = question.groupId;
        const passage = passages.get(question.groupId);
        if (passage) details.push(el("section", { class: "arabic-result-passage", lang: "ar", dir: "rtl" },
          el("h3", { text: "نَصُّ الْقِرَاءَةِ" }),
          el("p", { text: passage.text })));
      }
      const selected = question.choices.find(choice => choice.id === question.selectedChoiceId)?.text || "No answer";
      const first = question.choices.find(choice => choice.id === question.firstChoiceId)?.text || "No answer";
      const answer = question.choices.find(choice => choice.id === question.correctChoiceId)?.text || "";
      const illustration = el("img", { class: "arabic-illustration", alt: "" });
      renderIllustration(illustration, question);
      details.push(el("section", { class: "arabic-result-answer" },
        el("h3", { text: `Question ${index + 1} · ${STRAND_LABELS[question.strand]} · ${question.difficultyBand}` }),
        el("div", { class: "arabic-prompt-row", lang: "ar", dir: "rtl" },
          el("p", { text: question.prompt }), illustration),
        el("p", { lang: "ar", dir: "rtl", text: `Your first answer: ${first}` }),
        selected !== first ? el("p", { lang: "ar", dir: "rtl", text: `Your selected answer: ${selected}` }) : null,
        el("p", { lang: "ar", dir: "rtl", text: `Answer: ${answer}` }),
        el("p", { lang: "ar", dir: "rtl", text: question.explanation }),
        el("p", { text: question.correct ? "First answer was correct." : "First answer was incorrect." })));
    });
    $("result-details").replaceChildren(...details);
    $("detail-area").open = sharedResult;
    $("result-share-area").hidden = sharedResult;
    $("result-share-ready").hidden = true;
    $("result-share-note").textContent = "";
    $("result-save-status").textContent = sharedResult ? "Read-only shared result. No profile data is shown." : statusText;
    $("new-check-button").textContent = sharedResult ? "Open Arabic practice" : "Back to grades";
    $("new-check-button").dataset.shared = String(sharedResult);
    $("result-share-make").disabled = sharedResult;
    show("done-screen");
  }

  function showResult(result, sharedResult = false) {
    readOnly = sharedResult;
    lastResult = result;
    renderResult(result, sharedResult);
  }

  async function openShared(id) {
    readOnly = true;
    owner = null;
    $("done-title").textContent = "Opening the shared result…";
    $("done-lead").textContent = "";
    show("done-screen");
    try {
      const data = await share.load(id, "arabic");
      if (!data) {
        $("done-title").textContent = "Result not found";
        $("done-lead").textContent = "This link does not open a result. Ask for a new link.";
        return;
      }
      showResult(data.result, true);
    } catch {
      $("done-title").textContent = "Could not open the result";
      $("done-lead").textContent = "Check the internet connection, then reload the page.";
    }
  }

  async function makeShareLink() {
    if (!lastResult || readOnly) return;
    $("result-share-note").textContent = "Making a read-only link…";
    try {
      const url = await share.create("arabic", resultId(lastResult), { result: lastResult });
      $("result-share-link").value = url;
      $("result-share-ready").hidden = false;
      $("result-share-note").textContent = "Read-only link is ready.";
    } catch {
      $("result-share-note").textContent = "Could not make a link. Check the internet connection and try again.";
    }
  }

  async function copyResultLink() {
    const input = $("result-share-link");
    try {
      await navigator.clipboard.writeText(input.value);
      $("result-share-note").textContent = "Link copied.";
    } catch {
      input.select();
      $("result-share-note").textContent = "Select the link and copy it.";
    }
  }

  function setSaveIndicator(kind) {
    const values = {
      device: ["device", "Saved on this device"],
      saving: ["saving", "Saving online…"],
      saved: ["saved", "Saved online"],
      offline: ["offline", "Saved on this device"],
      missing: ["offline", "Saved on this device"],
      invalid: ["offline", "Saved on this device"]
    };
    const [stateName, label] = values[kind] || values.device;
    $("save-indicator").dataset.state = stateName;
    $("save-indicator").querySelector(".save-indicator-text").textContent = label;
    if (kind === "saving") statusText = owner?.code ? "Saving online…" : "Making a link for this profile…";
    else if (kind === "saved") statusText = "Saved online.";
    else if (kind === "offline") statusText = "Saved on this device. It will sync online when available.";
    else if (kind === "invalid") statusText = "Saved on this device. The online save did not accept this data.";
    else if (kind === "missing") statusText = "Saved on this device. The online profile was not found.";
    else statusText = "Saved on this device.";
    $("result-save-status").textContent = statusText;
  }

  sync.onStatus((profile, kind, updated) => {
    if (!owner || owner.id !== profile.id) return;
    owner.code = profile.code;
    setSaveIndicator(kind);
    if (updated && !$("start-screen").hidden) refreshStart();
  });
  function syncAgain() {
    if (owner?.id && document.visibilityState !== "hidden" && !state) sync.sync(owner);
  }
  window.addEventListener("online", syncAgain);
  document.addEventListener("visibilitychange", syncAgain);

  async function loadBank() {
    try {
      const response = await fetch("content/arabic/arabic-bank-source.json", { cache: "no-store" });
      if (!response.ok) throw new Error("The Arabic practice bank could not be loaded.");
      const loaded = await response.json();
      if (!loaded || loaded.schemaVersion !== 1 || !Array.isArray(loaded.items) || !Array.isArray(loaded.passages)) {
        throw new Error("The Arabic practice bank is not valid.");
      }
      bank = loaded;
      if (owner) refreshStart();
    } catch (error) {
      $("start-message").textContent = error.message || "The Arabic practice bank could not be loaded.";
    }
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
  $("app-math").addEventListener("click", () => location.assign(profiles.appLink("math")));
  $("app-cogat").addEventListener("click", () => location.assign(profiles.appLink("cogat")));
  $("app-arabic").addEventListener("click", () => {
    refreshStart();
    show("start-screen");
  });
  $("grade-list").addEventListener("click", event => {
    const button = event.target.closest("[data-grade]");
    if (button && !button.disabled) chooseGrade(Number(button.dataset.grade));
  });
  $("back-button").addEventListener("click", () => {
    refreshStart();
    show("start-screen");
  });
  $("begin-button").addEventListener("click", () => {
    if (!owner || !bank) return;
    const existing = loadSavedCurrent();
    if (existing && !window.confirm("Start a new check and replace the unfinished one?")) return;
    try {
      state = createCheck(grade);
      if (write(CURRENT, state)) renderQuestion(true);
    } catch (error) {
      state = null;
      $("intro-message").textContent = error.message || "This practice is not available.";
    }
  });
  $("example-button").addEventListener("click", () => {
    if (!bank) return;
    const example = bank.items.find(item => item.grade === grade && item.strand === "reading");
    if (!example) return;
    const question = questionFor(example, null);
    $("example-prompt").textContent = question.prompt;
    renderIllustration($("example-image"), question);
    renderChoiceSet($("example-choices"), question, null);
    $("example-feedback").hidden = true;
    $("example-feedback").replaceChildren();
    $("example-check").disabled = false;
    show("example-screen");
  });
  $("example-back").addEventListener("click", () => show("intro-screen"));
  $("example-check").addEventListener("click", () => {
    const selected = $("example-choices").querySelector("input:checked");
    if (!selected) return;
    const item = bank.items.find(entry => entry.grade === grade && entry.strand === "reading");
    const correct = selected.value === item.presentation.correctChoiceId;
    $("example-feedback").hidden = false;
    $("example-feedback").replaceChildren(
      el("p", { lang: "ar", dir: "rtl", text: correct ? "إِجَابَةٌ صَحِيحَةٌ." : "إِجَابَةٌ غَيْرُ صَحِيحَةٍ." }),
      el("p", { lang: "ar", dir: "rtl", text: item.presentation.explanation })
    );
    $("example-check").disabled = true;
  });
  $("answer-area").addEventListener("change", event => {
    if (!state || event.target.name !== "answer-area" || state.answers[state.currentIndex]?.firstChoiceId) return;
    state.selectedChoiceId = event.target.value;
    $("next-button").disabled = false;
    saveState();
  });
  $("next-button").addEventListener("click", () => {
    if (!state) return;
    if (!state.answers[state.currentIndex]?.firstChoiceId) return submitAnswer();
    if (state.currentIndex === state.questions.length - 1) return finishCheck();
    state.currentIndex++;
    state.selectedChoiceId = state.answers[state.currentIndex]?.selectedChoiceId || null;
    saveState();
    renderQuestion(true);
  });
  $("resume-button").addEventListener("click", () => {
    state = loadSavedCurrent();
    if (!state) return refreshStart();
    renderQuestion(true);
  });
  $("discard-button").addEventListener("click", () => {
    if (!window.confirm("Delete the unfinished check? Its answers will be lost.")) return;
    write(CURRENT, null);
    state = null;
    refreshStart();
  });
  $("pause-button").addEventListener("click", () => {
    saveState();
    sync.sync(owner);
    show("pause-screen");
    setSaveIndicator("device");
  });
  $("continue-button").addEventListener("click", () => {
    state = loadSavedCurrent();
    if (state) renderQuestion(true);
    else {
      refreshStart();
      show("start-screen");
    }
  });
  $("exit-button").addEventListener("click", () => {
    saveState();
    sync.sync(owner);
    refreshStart();
    show("app-screen");
  });
  $("result-list").addEventListener("click", event => {
    const button = event.target.closest("[data-result]");
    const result = button && history().find(item => item.id === button.dataset.result);
    if (result) showResult(result, false);
  });
  $("new-check-button").addEventListener("click", () => {
    if (readOnly || $("new-check-button").dataset.shared === "true") {
      location.assign(new URL("arabic.html", location.href).href);
      return;
    }
    refreshStart();
    show("start-screen");
  });
  $("result-share-make").addEventListener("click", makeShareLink);
  $("result-share-copy").addEventListener("click", copyResultLink);

  const params = new URLSearchParams(location.search);
  const sharedId = params.get("share");
  const profileCode = params.get("p");
  const directProfile = params.get("app") === "arabic" ? profiles.current() : null;
  loadBank();
  if (sharedId !== null) openShared(sharedId);
  else if (profileCode) {
    showProfiles();
    openCode(profileCode);
  } else if (directProfile) enterProfile(directProfile.id, true);
  else showProfiles();
})();
