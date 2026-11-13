(function () {
  "use strict";

  const C = window.CogatItems;
  const profiles = window.MathProfiles;
  const sync = window.MathSync;
  const scores = window.MathScores;
  const share = window.MathShare;
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const prefix = id => `math-adaptive-v2-p${id}-`;
  const HISTORY = "cogat-history";
  const CURRENT = "cogat-current";
  const SCORES = "cogat-scores";
  const SCREENS = [...document.querySelectorAll("main > section")].map(section => section.id);
  const LETTERS = "ABCDE";
  const RUN_PHASES = ["intro", "practice", "ready", "test", "review", "break"];

  let owner = null;
  let level = null;
  let run = null;
  let viewing = null;
  let profileVersion = 0;
  let statusText = "";
  let pendingResult = params.get("result");
  let loadingResult = false;
  let timerId = null;
  let lastTick = 0;
  let lastSave = 0;
  let shared = false;

  // ---------- Safe DOM building ----------
  function el(tag, attrs = {}, ...kids) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (value === null || value === undefined || value === false) continue;
      if (name === "class") node.className = value;
      else if (name === "text") node.textContent = value;
      else node.setAttribute(name, value === true ? "" : String(value));
    }
    node.append(...kids.flat().filter(kid => kid !== null && kid !== undefined));
    return node;
  }
  // Keeps short labels like "Grade 4" or "10 minutes" on one line.
  const keep = text => String(text).replace(/ /g, "\u00a0");
  const levelTitle = lvl => `${keep(C.levelName(lvl))}\u00a0· ${keep(C.gradeName(lvl))}`;
  const NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs = {}, ...kids) {
    const node = document.createElementNS(NS, tag);
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, String(value));
    node.append(...kids);
    return node;
  }
  const clamp = (n, low, high) => Math.min(high, Math.max(low, Number(n) || 0));

  function show(id) {
    hush();
    for (const screen of SCREENS) $(screen).hidden = screen !== id;
    const chooser = id === "profile-screen" || id === "app-screen";
    const inRun = Boolean(run) && ["section-screen", "ready-screen", "question-screen", "review-screen", "break-screen"].includes(id);
    $("pause-button").hidden = !inRun;
    $("save-indicator").hidden = !inRun;
    $("switch-profile").hidden = !owner || inRun || id === "pause-screen" || id === "profile-screen";
    $("home-link").textContent = chooser ? "Practice" : "CogAT Practice";
    $("switch-app").hidden = !owner || chooser || inRun || id === "pause-screen";
    $("progress-area").hidden = !(inRun && ["question-screen", "review-screen"].includes(id));
    $("learner-name").textContent = owner ? owner.name || "" : "";
    if (!inRun) stopTimer();
    window.scrollTo(0, 0);
  }

  // ---------- Saved data ----------
  function read(part) {
    if (!owner || !owner.id) return null;
    try {
      return JSON.parse(localStorage.getItem(prefix(owner.id) + part));
    } catch {
      return null;
    }
  }
  function write(part, value) {
    if (!owner || !owner.id) return;
    const name = prefix(owner.id) + part;
    if (value === null) localStorage.removeItem(name);
    else localStorage.setItem(name, JSON.stringify(value));
    if (part === CURRENT && value !== null) setSaveIndicator("device");
    sync.changed(owner, part);
  }
  const history = () => (Array.isArray(read(HISTORY)) ? read(HISTORY).filter(item => item && item.id && Array.isArray(item.parts)) : []);
  const saveRun = () => write(CURRENT, run);

  // ---------- Pictures and shapes ----------
  const FILL = { white: "#ffffff", black: "#142536", gray: "#9aa8b6" };
  const polygon = (count, outer, inner) => {
    const points = [];
    const steps = inner ? count * 2 : count;
    for (let i = 0; i < steps; i++) {
      const radius = inner && i % 2 ? inner : outer;
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / steps;
      points.push(`${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`);
    }
    return points.join(" ");
  };
  const SHAPES = {
    circle: () => svg("circle", { cx: 50, cy: 50, r: 38 }),
    square: () => svg("rect", { x: 14, y: 14, width: 72, height: 72 }),
    triangle: () => svg("polygon", { points: "50,10 90,84 10,84" }),
    diamond: () => svg("polygon", { points: "50,6 92,50 50,94 8,50" }),
    hexagon: () => svg("polygon", { points: polygon(6, 42) }),
    star: () => svg("polygon", { points: polygon(5, 44, 19) }),
    arrow: () => svg("polygon", { points: "50,8 86,46 62,46 62,92 38,92 38,46 14,46" })
  };

  function shape(f, px) {
    const make = SHAPES[f.sh] || SHAPES.circle;
    const out = svg("svg", { viewBox: "0 0 100 100", width: px, height: px, "aria-hidden": "true" });
    const body = make();
    body.setAttribute("fill", FILL[f.fill] || FILL.white);
    body.setAttribute("stroke", "#142536");
    body.setAttribute("stroke-width", "5");
    body.setAttribute("stroke-linejoin", "round");
    const turn = clamp(f.rot, 0, 359);
    if (turn) body.setAttribute("transform", `rotate(${turn} 50 50)`);
    out.append(body);
    return out;
  }

  function describe(f) {
    const count = clamp(f.n || 1, 1, 6);
    const words = [count > 1 ? String(count) : "", f.size, FILL[f.fill] ? f.fill : "white", SHAPES[f.sh] ? f.sh : "circle"].filter(Boolean).join(" ");
    return clamp(f.rot, 0, 359) ? `${words}, turned` : words;
  }

  function figure(f) {
    const count = clamp(f.n || 1, 1, 6);
    const px = f.size === "small" ? 32 : 56;
    return el("span", { class: "cg-fig", role: "img", "aria-label": describe(f) }, Array.from({ length: count }, () => shape(f, px)));
  }

  // The paper is a 4 by 4 grid of 30 by 30 squares.
  function sheet(region, options) {
    const label = options.label;
    const out = svg("svg", { viewBox: "-8 -8 136 136", class: "cg-paper", role: "img", "aria-label": label });
    if (options.ghost) out.append(svg("rect", { x: 0, y: 0, width: 120, height: 120, fill: "none", stroke: "#c6d3e0", "stroke-dasharray": "4 4", "stroke-width": 2 }));
    const [x0, y0, x1, y1] = region.map(n => n * 30);
    out.append(svg("rect", { x: x0, y: y0, width: x1 - x0, height: y1 - y0, fill: "#fff", stroke: "#142536", "stroke-width": 2.5 }));
    if (options.fold === "v") {
      const mid = (x0 + x1) / 2;
      const half = (x1 - x0) / 2;
      const y = (y0 + y1) / 2;
      const a = mid - half * 0.6;
      const b = mid + half * 0.53;
      out.append(svg("line", { x1: mid, y1: y0, x2: mid, y2: y1, stroke: "#1f6fb2", "stroke-width": 2.5, "stroke-dasharray": "6 5" }));
      out.append(svg("path", { d: `M${a} ${y} Q${mid} ${y - 34} ${b} ${y}`, fill: "none", stroke: "#1f6fb2", "stroke-width": 3 }));
      out.append(svg("polygon", { points: `${b + 6},${y + 2} ${b - 8},${y - 4} ${b - 2},${y + 10}`, fill: "#1f6fb2" }));
    } else if (options.fold === "h") {
      const mid = (y0 + y1) / 2;
      const half = (y1 - y0) / 2;
      const x = (x0 + x1) / 2;
      const a = mid - half * 0.6;
      const b = mid + half * 0.53;
      out.append(svg("line", { x1: x0, y1: mid, x2: x1, y2: mid, stroke: "#1f6fb2", "stroke-width": 2.5, "stroke-dasharray": "6 5" }));
      out.append(svg("path", { d: `M${x} ${a} Q${x + 34} ${mid} ${x} ${b}`, fill: "none", stroke: "#1f6fb2", "stroke-width": 3 }));
      out.append(svg("polygon", { points: `${x - 2},${b + 6} ${x + 4},${b - 8} ${x - 10},${b - 2}`, fill: "#1f6fb2" }));
    }
    for (const [c, r] of options.holes || []) {
      out.append(svg("circle", { cx: clamp(c, 0, 3) * 30 + 15, cy: clamp(r, 0, 3) * 30 + 15, r: 7, fill: "#142536" }));
    }
    return out;
  }

  function paperSteps(v) {
    const folds = (Array.isArray(v.folds) ? v.folds : []).filter(f => f === "v" || f === "h").slice(0, 3);
    let region = [0, 0, 4, 4];
    const steps = [];
    folds.forEach((fold, i) => {
      steps.push(el("figure", { class: "cg-step" }, sheet(region, { fold, ghost: i > 0, label: fold === "v" ? "Fold the left side over to the right" : "Fold the top down" }), el("figcaption", { text: `${i + 1}. Fold` })));
      region = fold === "v" ? [(region[0] + region[2]) / 2, region[1], region[2], region[3]] : [region[0], (region[1] + region[3]) / 2, region[2], region[3]];
    });
    steps.push(el("figure", { class: "cg-step" }, sheet(region, { ghost: true, holes: v.holes, label: "Holes are punched in the folded paper" }), el("figcaption", { text: `${folds.length + 1}. Punch` })));
    return el("div", { class: "cg-paper-steps" }, steps);
  }

  const blank = () => el("span", { class: "cg-blank", text: "?", "aria-label": "missing" });
  const arrow = () => el("span", { class: "cg-arrow", text: "→", "aria-hidden": "true" });
  const cell = item => el("div", { class: "cg-cell" }, visual(item));

  function beadString(n, b, label) {
    const count = clamp(n, 0, 20);
    const bead = { ...(b || {}), rot: 0 };
    return el("span", { class: "cg-string", role: "img", "aria-label": `${count} ${describe(bead)} beads` },
      el("span", { class: "cg-string-beads", "aria-hidden": "true" }, Array.from({ length: count }, () => shape(bead, 16))),
      label ? el("span", { class: "cg-string-count", text: String(count), "aria-hidden": "true" }) : null);
  }
  const duo = d => el("span", { class: "cg-duo" }, (d || []).slice(0, 2).map(figure));

  function visual(v) {
    if (!v) return blank();
    switch (v.t) {
      case "text": return el("span", { class: "cg-text", text: v.s });
      case "pics": return el("span", { class: "cg-pics", text: (v.s || []).join(" ") });
      case "dots": {
        const count = clamp(v.n, 0, 20);
        return el("span", { class: "cg-dots", role: "img", "aria-label": String(count) }, Array.from({ length: count }, () => el("span", { text: v.e, "aria-hidden": "true" })));
      }
      case "grid": {
        const cells = (v.cells || []).slice(0, 4);
        return el("div", { class: "cg-grid" },
          el("div", { class: "cg-row" }, cell(cells[0]), arrow(), cell(cells[1])),
          el("div", { class: "cg-row" }, cell(cells[2]), arrow(), cell(cells[3])));
      }
      case "pairs":
        return el("div", { class: "cg-pairs" }, (v.p || []).map(([a, b]) => el("div", { class: "cg-row" },
          el("span", { class: "cg-word", text: a }), arrow(), b === null || b === undefined ? blank() : el("span", { class: "cg-word", text: b }))));
      case "words": return el("div", { class: "cg-words" }, (v.s || []).map(word => el("span", { class: "cg-word", text: word })));
      case "trains": {
        const train = (name, cars) => el("div", { class: "cg-train" }, el("span", { class: "cg-train-name", text: name }), cars.map(car => el("span", { class: "cg-car" }, car ? visual(car) : blank())));
        return el("div", { class: "cg-trains" }, train("First train", v.a || []), train("Second train", [...(v.b || []), null]));
      }
      case "beads": return el("span", { class: "cg-beads", role: "img", "aria-label": (v.b || []).map(describe).join(", ") }, (v.b || []).map(b => shape({ ...b, rot: 0 }, 34)));
      case "fig": return figure(v.f || {});
      case "figs": return el("div", { class: "cg-figs" }, (v.f || []).map(f => el("div", { class: "cg-cell" }, figure(f))));
      case "string": return beadString(v.n, v.b, v.label);
      case "strings": return el("div", { class: "cg-strings" }, (v.n || []).map(n => el("div", { class: "cg-cell" }, beadString(n, v.b, v.label))), el("div", { class: "cg-cell" }, blank()));
      case "duo": return duo(v.d);
      case "duos": return el("div", { class: "cg-figs" }, (v.d || []).map(d => el("div", { class: "cg-cell" }, duo(d))));
      case "paper": return paperSteps(v);
      case "holes": return sheet([0, 0, 4, 4], { holes: v.h || [], label: `Open paper with ${(v.h || []).length} holes` });
      default: return el("span");
    }
  }

  // ---------- Reading out loud ----------
  const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";
  function speak(words, onstart) {
    if (!canSpeak || !words) return;
    window.speechSynthesis.cancel();
    const talk = new SpeechSynthesisUtterance(words);
    talk.rate = 0.9;
    if (onstart) talk.onstart = onstart;
    window.speechSynthesis.speak(talk);
  }
  const hush = () => canSpeak && window.speechSynthesis.cancel();

  function speakOnce(words) {
    if (!run || (run.spoken || []).includes(words)) return;
    const active = run;
    speak(words, () => {
      if (run !== active) return;
      run.spoken = [...new Set([...(run.spoken || []), words])];
      saveRun();
    });
  }

  // ---------- Directions for each part (written for this app) ----------
  function directions(kind, lvl) {
    const small = C.primary(lvl);
    return {
      "picture-analogies": "Look at the two pictures on top. They go together in some way. Then look at the picture on the bottom. Pick the picture that goes with it in the same way.",
      "verbal-analogies": "The first two words go together in some way. Pick the word that goes with the third word in the same way.",
      "sentence-completion": small ? "Listen to each question. Then pick the picture that answers it." : "Read each sentence. Pick the word that fits best in the blank.",
      "picture-classification": "The pictures on top are alike in some way. Pick the picture that belongs with them.",
      "verbal-classification": "The three words are alike in some way. Pick the word that belongs with them.",
      "number-analogies": small ? "The two boxes on top go together in some way. Pick the box that goes with the bottom box in the same way." : "Each pair of numbers follows the same rule. Find the rule. Then pick the number that follows the rule for the last pair.",
      "number-puzzles": lvl <= 7 ? "The second train must carry the same number of things as the first train. Pick the car that makes them the same." : "Pick the number that should go in place of the question mark.",
      "number-series": small ? "Each string has some beads. Pick the string of beads that comes next." : lvl === 9 ? "The numbers or the strings of beads make a pattern. Pick the one that comes next." : "The numbers make a pattern. Pick the number that comes next.",
      "figure-matrices": "The two shapes on top go together in some way. Pick the shape that goes with the bottom shape in the same way.",
      "paper-folding": "A sheet of paper is folded, and then holes are punched in it. Pick the picture that shows the paper when it is opened up.",
      "figure-classification": "The shapes on top are alike in some way. Pick the shape that belongs with them."
    }[kind];
  }

  const minutes = seconds => {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  const minuteWords = seconds => {
    const m = Math.round(seconds / 60);
    return m === 1 ? "1 minute" : `${m} minutes`;
  };
  const batteryName = battery => (battery === "full" ? "Full test" : `${C.BATTERIES[battery].name} part`);
  const part = () => run.parts[run.part];

  // ---------- Profiles ----------
  function renderProfiles() {
    const rows = profiles.list().map(profile => el("li", { class: "profile-row" },
      el("button", { type: "button", class: "learner profile-enter", "data-profile": profile.id },
        el("span", { class: "avatar", "aria-hidden": "true", text: profile.name.charAt(0).toUpperCase() }),
        el("span", { class: "learner-text" }, el("strong", { text: profile.name }), el("span", { class: "status", text: `Last used ${new Date(profile.lastUsed).toLocaleDateString()}` }))),
      el("button", { type: "button", class: "profile-remove", "data-remove": profile.id, "aria-label": `Remove ${profile.name} from this browser`, title: `Remove ${profile.name}` },
        svg("svg", { viewBox: "0 0 24 24", width: 20, height: 20, "aria-hidden": "true", focusable: "false" },
          svg("path", { d: "M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3", fill: "none", stroke: "currentColor", "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" })))));
    $("profile-list").replaceChildren(...rows);
    $("profile-list").hidden = !rows.length;
  }

  function showProfiles(message) {
    profileVersion++;
    profiles.clearCurrent();
    owner = null;
    run = null;
    viewing = null;
    level = null;
    statusText = "";
    loadingResult = false;
    hush();
    renderProfiles();
    $("profile-message").textContent = message || "";
    show("profile-screen");
    showShareLink();
  }

  function removeProfile(id) {
    const profile = profiles.list().find(item => item.id === id);
    if (!profile) return;
    const message = profile.code && !sync.pending(id)
      ? `Remove ${profile.name} from this browser? Their results stay saved online, and their link still opens them.`
      : `Remove ${profile.name} from this browser? Their checks saved on this browser will be deleted.`;
    if (!window.confirm(message)) return;
    profiles.remove(id, prefix(id));
    sync.forget(id);
    renderProfiles();
    $("profile-name").focus();
  }

  async function enterProfile(id, direct) {
    const version = ++profileVersion;
    owner = profiles.touch(id);
    if (!owner) return renderProfiles();
    run = null;
    viewing = null;
    $("profile-message").textContent = "";
    $("result-message").textContent = "";
    showLevels();
    if (!direct && pendingResult === null) show("app-screen");
    if (pendingResult !== null) {
      const wanted = pendingResult;
      pendingResult = null;
      if (!wanted || !owner.code) {
        $("result-message").textContent = "This result link is not valid.";
        return;
      }
      loadingResult = true;
      $("result-message").textContent = "Opening the shared results…";
      const profile = owner;
      const rev = sync.meta(profile.id).rev;
      try {
        const online = await sync.fetchProfile(profile.code);
        if (version !== profileVersion) return;
        loadingResult = false;
        if (!online) {
          $("result-message").textContent = "The shared profile was not found.";
          return;
        }
        sync.store(profile.id, online.data || {}, online.etag, rev);
        const result = history().find(item => item.id === wanted);
        if (result) showResult(result, false);
        else {
          showLevels();
          $("result-message").textContent = "This result was not found. Only the 20 newest results are kept.";
        }
      } catch {
        loadingResult = false;
        if (version === profileVersion) $("result-message").textContent = "Could not open the shared results. Check the internet connection, then reload the page.";
      }
    }
    if (version === profileVersion) sync.sync(owner);
  }

  // Open a link like cogat.html?p=7FK9Q2. Codes match without regard to case.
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

  // ---------- Levels and parts ----------
  function showLevels() {
    run = null;
    viewing = null;
    level = null;
    hush();
    const buttons = C.LEVELS.map(lvl => el("button", { type: "button", class: "learner", "data-level": lvl },
      el("span", { class: "avatar", "aria-hidden": "true", text: lvl === 6 ? "K" : String(lvl - 6) }),
      el("span", { class: "learner-text" }, el("strong", { text: keep(C.levelName(lvl)) }), el("span", { class: "cg-grade", text: C.gradeName(lvl) }),
        el("span", { class: "status", text: C.timed(lvl) ? `Words and numbers\u00a0· ${keep("10 minutes")} for each part` : `Pictures\u00a0· ${keep("Read out loud")}\u00a0· ${keep("No time limit")}` }))));
    $("level-list").replaceChildren(...buttons);
    const current = read(CURRENT);
    const unfinished = current && Array.isArray(current.parts) && C.LEVELS.includes(current.level) ? current : null;
    $("resume-area").hidden = !unfinished;
    $("resume-text").textContent = unfinished
      ? `You have an unfinished ${batteryName(unfinished.battery).toLowerCase()} for ${C.levelName(unfinished.level)} (${C.gradeName(unfinished.level)}). Part ${unfinished.part + 1} of ${unfinished.parts.length}.`
      : "";
    renderHistory();
    show("level-screen");
    showShareLink();
  }

  function score(result) {
    let right = 0;
    let total = 0;
    for (const p of result.parts) {
      total += p.questions.length;
      p.questions.forEach((q, i) => { if (p.answers[i] === q.answer) right++; });
    }
    return { right, total };
  }

  function renderHistory() {
    const results = history();
    $("saved-results").hidden = !results.length;
    $("result-list").replaceChildren(...results.map(result => {
      const { right, total } = score(result);
      return el("li", {}, el("button", { type: "button", class: "link-button", "data-result": result.id,
        text: `${new Date(result.summary.finishedAt).toLocaleDateString()} · ${C.levelName(result.level)} · ${batteryName(result.battery)} · ${right} of ${total} right` }));
    }));
    scores.render($("score-graph"), scoreEntries(), "CogAT");
  }

  function scoreEntries() {
    const found = history().map(result => ({
      id: result.id, at: result.summary.finishedAt, ...score(result),
      label: `${C.levelName(result.level)} · ${batteryName(result.battery)}`
    }));
    const saved = read(SCORES) || [];
    const all = scores.add(saved, found);
    if (JSON.stringify(all) !== JSON.stringify(saved)) write(SCORES, all);
    return all;
  }

  function pickLevel(lvl) {
    level = lvl;
    $("part-title").textContent = levelTitle(lvl);
    $("part-lead").textContent = C.timed(lvl)
      ? "Each part starts with practice questions. Then you have a time limit. You can go back and change answers inside a part."
      : "Each part starts with practice questions. Each text is read out loud once. Press Read to me to hear it again. There is no time limit.";
    $("timer-option").hidden = !C.timed(lvl);
    renderParts();
    show("part-screen");
  }

  const chosenLength = () => (document.querySelector("input[name=length]:checked") || {}).value || "short";

  function renderParts() {
    const length = chosenLength();
    const count = kinds => kinds.reduce((sum, kind) => sum + (length === "real" ? C.realCount(level, kind) : C.SHORT_COUNT), 0);
    $("real-length-note").textContent = `${count(C.subtestsFor(level, "full"))} questions in the full test`;
    const options = ["verbal", "quantitative", "nonverbal", "full"].map(battery => {
      const kinds = C.subtestsFor(level, battery);
      const name = battery === "full" ? "Full test" : C.BATTERIES[battery].name;
      const about = battery === "full" ? "All 9 parts, with a break between parts" : kinds.map(kind => C.SUBTESTS[kind].name).join(", ");
      return el("button", { type: "button", class: "learner", "data-battery": battery },
        el("span", { class: "avatar", "aria-hidden": "true", text: name.charAt(0) }),
        el("span", { class: "learner-text" }, el("strong", { text: name }), el("span", { class: "status", text: `${about} · ${count(kinds)} questions` })));
    });
    $("part-list").replaceChildren(...options);
  }

  function startRun(battery) {
    const unfinished = read(CURRENT);
    if (unfinished && Array.isArray(unfinished.parts) && C.LEVELS.includes(unfinished.level)) {
      const oldBattery = batteryName(unfinished.battery);
      if (!window.confirm(`Start a new check? Your unfinished ${oldBattery.toLowerCase()} for ${C.levelName(unfinished.level)} will be deleted.`)) return;
    }
    const length = chosenLength();
    const useTimer = C.timed(level) && $("timer-on").checked;
    const seed = crypto.getRandomValues(new Uint32Array(1))[0];
    run = {
      id: crypto.randomUUID(),
      level,
      battery,
      length,
      timed: useTimer,
      startedAt: Date.now(),
      part: 0,
      phase: "intro",
      at: 0,
      parts: C.makeCheck(level, battery, seed, length).map(p => ({
        kind: p.kind,
        practice: p.practice,
        questions: p.questions,
        seconds: useTimer ? p.seconds : null,
        left: useTimer ? p.seconds : null,
        answers: p.questions.map(() => null),
        tries: p.practice.map(() => null),
        timedOut: false
      }))
    };
    saveRun();
    showPhase(true);
  }

  // ---------- Running a test ----------
  function showPhase(spoken) {
    const p = part();
    level = run.level;
    if (run.phase === "intro") {
      $("section-step").textContent = `Part ${run.part + 1} of ${run.parts.length} · ${C.BATTERIES[C.SUBTESTS[p.kind].battery].name}`;
      $("section-title").textContent = C.SUBTESTS[p.kind].name;
      $("section-directions").textContent = directions(p.kind, run.level);
      const rules = [`First, try ${p.practice.length} practice questions. They do not count.`];
      if (C.primary(run.level)) rules.push("Each text is read out loud once. Press Read to me to hear it again.", `Then answer ${p.questions.length} questions. There is no time limit.`);
      else if (p.seconds) rules.push(`Then you have ${minuteWords(p.seconds)} for ${p.questions.length} questions. The clock shows the time left.`, "Do not spend too long on one question. If you are stuck, skip it and come back.");
      else rules.push(`Then answer ${p.questions.length} questions. You turned off the time limit.`);
      if (!C.primary(run.level)) rules.push("You can go back and change answers inside this part.");
      $("section-rules").replaceChildren(...rules.map(rule => el("li", { text: rule })));
      $("read-directions").hidden = !canSpeak;
      show("section-screen");
      if (spoken && C.primary(run.level)) speakOnce(directions(p.kind, run.level));
      return;
    }
    if (run.phase === "ready") {
      const text = p.seconds
        ? `Now the real questions start. You have ${minuteWords(p.left)} for ${p.questions.length} questions. The clock starts when you press Start. You will see which answers are right at the end.`
        : `Now the real questions start. There are ${p.questions.length} questions. Take your time. You will see which answers are right at the end.`;
      $("ready-text").textContent = text;
      $("read-ready").hidden = !canSpeak;
      show("ready-screen");
      if (spoken && C.primary(run.level)) speakOnce(text);
      return;
    }
    if (run.phase === "practice" || run.phase === "test") return showQuestion(spoken);
    if (run.phase === "review") return showReview();
    if (run.phase === "break") {
      const done = run.parts[run.part - 1];
      $("break-text").textContent = `${done.timedOut ? "Time is up for this part. Your answers are saved." : "Good work. Take a short break if you need one."} Next is ${C.SUBTESTS[p.kind].name}.`;
      show("break-screen");
    }
  }

  function setProgress() {
    const p = part();
    const practice = run.phase === "practice";
    const total = practice ? p.practice.length : p.questions.length;
    const now = run.phase === "review" ? total : run.at + 1;
    $("progress-text").textContent = practice ? `Practice ${now} of ${total}` : run.phase === "review" ? `${C.SUBTESTS[p.kind].name} · Check your answers` : `Question ${now} of ${total}`;
    $("progress-bar").setAttribute("aria-valuemax", total);
    $("progress-bar").setAttribute("aria-valuenow", practice ? 0 : p.answers.filter(a => a !== null).length);
    $("progress-fill").style.width = practice ? "0%" : `${(100 * p.answers.filter(a => a !== null).length) / total}%`;
    $("timer").hidden = !(p.seconds && !practice);
  }

  function renderChoices(q, chosen, locked) {
    const big = C.primary(run ? run.level : level);
    const items = q.choices.map((choice, i) => {
      const input = el("input", { type: "radio", name: "answer", value: i });
      input.checked = chosen === i;
      input.disabled = locked;
      const label = el("label", { class: "choice cg-choice" }, input, el("span", { class: "bubble", "aria-hidden": "true" }),
        big ? null : el("span", { class: "cg-letter", text: LETTERS[i] }), el("span", { class: "cg-choice-body" }, visual(choice)));
      if (locked && i === q.answer) label.classList.add("right");
      if (locked && chosen === i && i !== q.answer) label.classList.add("wrong");
      return label;
    });
    $("answer-area").replaceChildren(el("legend", { class: "visually-hidden", text: "Answer choices" }), ...items);
    $("answer-area").classList.toggle("cg-few", big);
  }

  function showQuestion(spoken) {
    const p = part();
    const practice = run.phase === "practice";
    const q = practice ? p.practice[run.at] : p.questions[run.at];
    const chosen = practice ? p.tries[run.at] : p.answers[run.at];
    const checked = practice && chosen !== null && chosen !== undefined && p.checkedAt === run.at;
    $("question-kind").textContent = `${C.SUBTESTS[p.kind].name}${practice ? " · Practice" : ""}`;
    $("question-prompt").textContent = q.prompt;
    $("read-button").hidden = !canSpeak;
    $("question-visual").replaceChildren(q.stem ? visual(q.stem) : el("span"));
    $("question-visual").hidden = !q.stem;
    renderChoices(q, chosen, checked);
    $("feedback").hidden = !checked;
    if (checked) showFeedback(q, chosen);
    $("check-button").hidden = !practice || checked;
    $("check-button").disabled = chosen === null || chosen === undefined;
    $("next-button").hidden = practice && !checked;
    $("prev-button").hidden = practice || run.at === 0;
    renderStrip($("question-strip"), false);
    $("question-strip").hidden = practice;
    setProgress();
    show("question-screen");
    if (run.phase === "test") startTimer();
    if (spoken && C.primary(run.level)) speakOnce(q.say || q.prompt);
  }

  function showFeedback(q, chosen) {
    const right = chosen === q.answer;
    $("feedback").className = `cg-feedback ${right ? "good" : "try"}`;
    $("feedback").replaceChildren(el("strong", { text: right ? "That is right!" : "Not this time." }), el("span", { text: ` ${q.explain}` }));
  }

  function renderStrip(nav, big) {
    const p = part();
    nav.replaceChildren(...p.questions.map((q, i) => el("button", {
      type: "button",
      class: `cg-dot${p.answers[i] !== null ? " done" : ""}${!big && i === run.at ? " here" : ""}`,
      "data-go": i,
      "aria-label": `Question ${i + 1}${p.answers[i] !== null ? ", answered" : ", not answered"}`,
      "aria-current": !big && i === run.at ? "step" : null,
      text: String(i + 1)
    })));
  }

  function showReview() {
    const p = part();
    const answered = p.answers.filter(a => a !== null).length;
    const blankCount = p.questions.length - answered;
    $("review-text").textContent = `You answered ${answered} of ${p.questions.length} questions.${blankCount ? ` ${blankCount} ${blankCount === 1 ? "question has" : "questions have"} no answer. Press a number to go to it.` : ""}`;
    renderStrip($("review-strip"), true);
    setProgress();
    show("review-screen");
    startTimer();
  }

  function next() {
    const p = part();
    hush();
    if (run.phase === "practice") {
      p.checkedAt = null;
      if (run.at + 1 < p.practice.length) run.at++;
      else {
        run.phase = "ready";
        run.at = 0;
      }
    } else if (run.at + 1 < p.questions.length) run.at++;
    else run.phase = "review";
    saveRun();
    showPhase(true);
  }

  function finishPart(timedOut) {
    stopTimer();
    hush();
    const p = part();
    p.timedOut = Boolean(timedOut);
    if (p.left !== null) p.left = Math.max(0, p.left);
    if (run.part + 1 < run.parts.length) {
      run.part++;
      run.phase = "break";
      run.at = 0;
      saveRun();
      showPhase(false);
    } else finishRun();
  }

  function finishRun() {
    const result = {
      id: run.id,
      level: run.level,
      battery: run.battery,
      length: run.length,
      timed: run.timed,
      parts: run.parts.map(p => ({ kind: p.kind, questions: p.questions, answers: p.answers, seconds: p.seconds, left: p.left, timedOut: p.timedOut })),
      summary: { startedAt: run.startedAt, finishedAt: Date.now() }
    };
    Object.assign(result.summary, score(result));
    // Online saving keeps up to 20 results. Keep the saved list small enough for the profile.
    const results = [result, ...history().filter(item => item.id !== result.id)].slice(0, 20);
    while (results.length > 1 && JSON.stringify(results).length > 1500000) results.pop();
    write(HISTORY, results);
    scoreEntries();
    write(CURRENT, null);
    run = null;
    showResult(result, true);
  }

  // ---------- Timer ----------
  function startTimer() {
    const p = part();
    if (!p.seconds || timerId) return paintTimer();
    lastTick = Date.now();
    lastSave = lastTick;
    timerId = setInterval(tick, 250);
    paintTimer();
  }
  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }
  function tick() {
    if (!run || !["test", "review"].includes(run.phase)) return stopTimer();
    const now = Date.now();
    // Time while the page is hidden does not count, so a closed laptop does not use up the time.
    const passed = Math.min(now - lastTick, 1500) / 1000;
    lastTick = now;
    const p = part();
    p.left = Math.max(0, p.left - passed);
    paintTimer();
    if (p.left <= 0) return finishPart(true);
    if (now - lastSave > 15000) {
      lastSave = now;
      saveRun();
    }
  }
  function paintTimer() {
    const p = run && part();
    if (!p || !p.seconds) return;
    $("timer").textContent = `Time left ${minutes(p.left)}`;
    $("timer").classList.toggle("low", p.left <= 60);
  }

  // ---------- Results ----------
  function showResult(result, fresh) {
    viewing = result;
    level = result.level;
    const { right, total } = score(result);
    $("done-title").textContent = fresh ? "All done!" : "Saved results";
    const finished = new Date(result.summary.finishedAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    $("done-lead").textContent = `${owner ? `${owner.name}\u00a0· ` : ""}${keep(C.levelName(result.level))} (${keep(C.gradeName(result.level))})\u00a0· ${keep(batteryName(result.battery))}. ${keep(`${right} of ${total}`)} right. ${keep(finished)}.`;
    $("done-rows").replaceChildren(...result.parts.map(p => {
      const got = p.questions.filter((q, i) => p.answers[i] === q.answer).length;
      const note = p.timedOut ? "Time ran out" : p.seconds ? `Used ${minutes(p.seconds - p.left)} of ${minutes(p.seconds)}` : "";
      return el("tr", {}, el("td", { text: C.SUBTESTS[p.kind] ? C.SUBTESTS[p.kind].name : "" }),
        el("td", {}, `${got} of ${p.questions.length}`, note ? el("span", { class: "cg-used", text: note }) : null));
    }));
    let number = 0;
    $("review-list").replaceChildren(...result.parts.flatMap(p => p.questions.map((q, i) => {
      number++;
      const chosen = p.answers[i];
      const right = chosen === q.answer;
      return el("li", { class: `cg-review-item ${right ? "good" : "try"}` },
        el("p", { class: "cg-kind", text: `${number}. ${C.SUBTESTS[p.kind] ? C.SUBTESTS[p.kind].name : ""} · ${right ? "Right" : chosen === null ? "No answer" : "Not right"}` }),
        el("p", { class: "q-prompt", text: q.prompt }),
        q.stem ? el("div", { class: "cg-stem" }, visual(q.stem)) : null,
        el("ol", { class: "cg-review-choices", type: "A" }, q.choices.map((choice, c) => el("li", { class: `${c === q.answer ? "right" : ""}${c === chosen && !right ? " wrong" : ""}` },
          visual(choice),
          c === q.answer ? el("span", { class: "cg-tag", text: "Right answer" }) : null,
          c === chosen ? el("span", { class: "cg-tag", text: "Your answer" }) : null))),
        el("p", { class: "note", text: q.explain }));
    })));
    $("review-area").open = false;
    show("done-screen");
    showShareLink();
  }

  // ---------- Sharing ----------
  const profileLink = code => new URL(`cogat.html?p=${code}`, location.href).href;
  async function makeResultLink() {
    const area = $("result-share-area");
    const key = area.dataset.key;
    $("result-share-make").disabled = true;
    $("result-share-note").textContent = "Making the link…";
    try {
      const link = await share.create("cogat", key, { result: viewing });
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

  function renderShare(name, link, caption) {
    const input = $(`${name}-link`);
    const qr = $(`${name}-qr`);
    $(`${name}-copy`).disabled = $(`${name}-send`).disabled = !link;
    qr.hidden = !link;
    if (input.value === link) return;
    input.value = link;
    $(`${name}-note`).textContent = "";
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
      const image = svg("svg", { viewBox: `0 0 ${size} ${size}`, role: "img", "aria-label": caption, "shape-rendering": "crispEdges" },
        svg("rect", { width: size, height: size, fill: "#fff" }), svg("path", { d: cells.join(""), fill: "#000" }));
      qr.replaceChildren(image, el("figcaption", { text: caption }));
    } catch {
      qr.hidden = true;
      $(`${name}-note`).textContent = "The QR code could not be made. Copy or share the link instead.";
    }
  }

  function showShareLink() {
    if (shared) {
      $("share-area").hidden = $("result-share-area").hidden = true;
      return;
    }
    const linked = Boolean(owner && owner.id && owner.code);
    $("share-area").hidden = !owner;
    renderShare("share", linked ? profileLink(owner.code) : "", "Scan to open this profile");
    const onDone = !$("done-screen").hidden && viewing;
    const area = $("result-share-area");
    area.hidden = !(owner && onDone);
    const key = owner && onDone ? `${owner.id}-${viewing.id}` : "";
    if (area.dataset.key !== key) {
      area.dataset.key = key;
      $("result-share-make").hidden = false;
      $("result-share-make").disabled = false;
      $("result-share-ready").hidden = true;
      renderShare("result-share", "", "");
      $("result-share-note").textContent = "";
    }
    $("result-save-status").textContent = statusText;
    $("save-status").textContent = owner ? statusText : "";
    if (loadingResult || pendingResult !== null) return;
    const url = new URL(location.href);
    for (const name of ["p", "result", "profile"]) url.searchParams.delete(name);
    if (linked) url.searchParams.set("p", owner.code);
    if (linked && onDone) url.searchParams.set("result", viewing.id);
    window.history.replaceState(null, "", url.href);
  }

  const STATUS = {
    saving: "Saving online…",
    saved: "Saved online. The link opens this profile and its results on any device.",
    offline: "Saved on this browser. It will save online when it can.",
    missing: "Saved on this browser. The online copy of this profile was not found.",
    invalid: "Saved on this browser. The online save did not accept this data."
  };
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

  sync.onStatus((profile, kind, updated) => {
    if (!owner || owner.id !== profile.id) return;
    owner.code = profile.code;
    statusText = kind === "saving" && !owner.code ? "Making a link for this profile…" : STATUS[kind];
    if (SAVE_INDICATOR[kind]) setSaveIndicator(kind === "saved" && sync.pending(profile.id) ? "device" : kind);
    showShareLink();
    if (updated && !$("level-screen").hidden) showLevels();
  });
  function syncAgain() {
    if (owner && owner.id && document.visibilityState !== "hidden" && !run) sync.sync(owner);
  }
  window.addEventListener("online", syncAgain);
  document.addEventListener("visibilitychange", syncAgain);

  async function copyShareLink(name) {
    const input = $(`${name}-link`);
    try {
      await navigator.clipboard.writeText(input.value);
      $(`${name}-note`).textContent = "Link copied.";
    } catch {
      input.select();
      $(`${name}-note`).textContent = "Select the link and copy it.";
    }
  }
  async function shareLink(name) {
    if (!navigator.share) return copyShareLink(name);
    try {
      await navigator.share({ title: name === "share" ? `${owner.name} - CogAT practice profile` : "CogAT practice result", url: $(`${name}-link`).value });
      $(`${name}-note`).textContent = "Link shared.";
    } catch (error) {
      $(`${name}-note`).textContent = error.name === "AbortError" ? "Sharing canceled." : "The link could not be shared. Use Copy link instead.";
    }
  }

  // ---------- Events ----------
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
  $("app-cogat").addEventListener("click", showLevels);
  $("app-math").addEventListener("click", () => location.assign(profiles.appLink("math")));
  $("app-arabic").addEventListener("click", () => location.assign(profiles.appLink("arabic")));
  $("result-share-make").addEventListener("click", makeResultLink);
  $("level-list").addEventListener("click", event => {
    const button = event.target.closest("[data-level]");
    if (button) pickLevel(Number(button.dataset.level));
  });
  $("result-list").addEventListener("click", event => {
    const button = event.target.closest("[data-result]");
    const result = button && history().find(item => item.id === button.dataset.result);
    if (result) showResult(result, false);
  });
  $("resume-button").addEventListener("click", () => {
    const current = read(CURRENT);
    if (!current || !Array.isArray(current.parts)) return showLevels();
    run = current;
    if (!RUN_PHASES.includes(run.phase)) run.phase = "intro";
    showPhase(true);
  });
  $("discard-button").addEventListener("click", () => {
    if (!window.confirm("Delete the unfinished check? Its answers will be lost.")) return;
    write(CURRENT, null);
    showLevels();
  });
  for (const input of document.querySelectorAll("input[name=length]")) input.addEventListener("change", renderParts);
  $("part-list").addEventListener("click", event => {
    const button = event.target.closest("[data-battery]");
    if (button) startRun(button.dataset.battery);
  });
  $("back-button").addEventListener("click", showLevels);
  $("practice-button").addEventListener("click", () => {
    run.phase = "practice";
    run.at = 0;
    saveRun();
    showPhase(true);
  });
  $("read-directions").addEventListener("click", () => speak($("section-directions").textContent));
  $("read-ready").addEventListener("click", () => speak($("ready-text").textContent));
  $("start-part-button").addEventListener("click", () => {
    run.phase = "test";
    run.at = 0;
    saveRun();
    showPhase(true);
  });
  $("read-button").addEventListener("click", () => {
    const p = part();
    const q = run.phase === "practice" ? p.practice[run.at] : p.questions[run.at];
    speak(q.say || q.prompt);
  });
  $("answer-area").addEventListener("change", event => {
    if (!run || event.target.name !== "answer") return;
    const p = part();
    const choice = Number(event.target.value);
    if (run.phase === "practice") {
      p.tries[run.at] = choice;
      $("check-button").disabled = false;
    } else {
      p.answers[run.at] = choice;
      renderStrip($("question-strip"), false);
      setProgress();
    }
    saveRun();
  });
  $("check-button").addEventListener("click", () => {
    const p = part();
    p.checkedAt = run.at;
    saveRun();
    showQuestion(false);
    const q = p.practice[run.at];
    if (C.primary(run.level)) speakOnce(`${p.tries[run.at] === q.answer ? "That is right!" : "Not this time."} ${q.explain}`);
    $("next-button").focus();
  });
  $("next-button").addEventListener("click", next);
  $("prev-button").addEventListener("click", () => {
    if (run.at > 0) run.at--;
    saveRun();
    showPhase(true);
  });
  for (const nav of [$("question-strip"), $("review-strip")]) {
    nav.addEventListener("click", event => {
      const button = event.target.closest("[data-go]");
      if (!button || !run) return;
      run.phase = "test";
      run.at = Number(button.dataset.go);
      saveRun();
      showPhase(true);
    });
  }
  $("finish-part-button").addEventListener("click", () => finishPart(false));
  $("back-to-questions").addEventListener("click", () => {
    run.phase = "test";
    run.at = 0;
    saveRun();
    showPhase(false);
  });
  $("next-part-button").addEventListener("click", () => {
    run.phase = "intro";
    saveRun();
    showPhase(true);
  });
  $("pause-button").addEventListener("click", () => {
    stopTimer();
    hush();
    saveRun();
    sync.sync(owner);
    show("pause-screen");
    $("pause-button").hidden = true;
  });
  $("continue-button").addEventListener("click", () => showPhase(false));
  $("new-check-button").addEventListener("click", () => {
    if (shared) return location.assign(new URL("cogat.html", location.href).href);
    showLevels();
  });
  for (const name of ["share", "result-share"]) {
    $(`${name}-copy`).addEventListener("click", () => copyShareLink(name));
    $(`${name}-send`).addEventListener("click", () => shareLink(name));
  }

  async function openShared(id) {
    shared = true;
    $("done-title").textContent = "Opening the shared result…";
    $("done-lead").textContent = "";
    $("new-check-button").textContent = "Open CogAT practice";
    show("done-screen");
    showShareLink();
    try {
      const data = await share.load(id, "cogat");
      if (!data) {
        $("done-title").textContent = "Result not found";
        $("done-lead").textContent = "This link does not open a result. Ask for a new link.";
        return;
      }
      showResult(data.result, false);
      $("done-title").textContent = "Shared CogAT result";
      $("review-area").open = true;
    } catch {
      $("done-title").textContent = "Could not open the result";
      $("done-lead").textContent = "Check the internet connection, then reload the page.";
    }
  }

  const code = params.get("p");
  const sharedId = params.get("share");
  const signedIn = params.get("app") === "cogat" ? profiles.current() : null;
  if (sharedId !== null) openShared(sharedId);
  else if (code) {
    showProfiles();
    openCode(code);
  } else if (signedIn) enterProfile(signedIn.id, true);
  else showProfiles();
})();
