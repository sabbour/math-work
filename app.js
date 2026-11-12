(function () {
  "use strict";

  const catalog = window.MathFoundationProfiles;
  const checkAnswer = window.MathAnswerChecker.checkAnswer;
  const parentAccess = window.MathParentAccess;
  const activeProfileKey = "math-foundations-active-profile";
  const requestedProfileId = new URLSearchParams(location.search).get("profile");
  let profileId = catalog.profiles[requestedProfileId]
    ? requestedProfileId
    : catalog.profiles[localStorage.getItem(activeProfileKey)] ? localStorage.getItem(activeProfileKey) : catalog.defaultProfileId;
  let data = catalog.getProfile(profileId);
  let storageKey = storageKeyFor(profileId);
  let timerLimit = data.timerLimitSeconds;
  let state = loadState();
  let selectedBank = state.selectedBank === "unit" ? "unit" : "mixed";
  let selectedSession = Math.min(sessionCollection().length, Math.max(1, Number(state.selectedSession) || 1));
  let timerHandle = null;
  let pendingAccess = null;

  const elements = {
    studentView: document.querySelector("#student-view"),
    parentView: document.querySelector("#parent-view"),
    sessionList: document.querySelector("#session-list"),
    weekOverview: document.querySelector("#week-overview"),
    parentWeekOverview: document.querySelector("#parent-week-overview"),
    sessionHeading: document.querySelector("#session-heading"),
    sessionMeta: document.querySelector("#session-meta"),
    sessionNote: document.querySelector("#session-note"),
    progressLabel: document.querySelector("#session-progress-label"),
    progressBar: document.querySelector("#session-progress-bar"),
    questions: document.querySelector("#questions"),
    repairPanel: document.querySelector("#repair-panel"),
    timerDisplay: document.querySelector("#timer-display"),
    timerToggle: document.querySelector("#timer-toggle"),
    timerReset: document.querySelector("#timer-reset"),
    timerNotice: document.querySelector("#timer-notice"),
    skillProgress: document.querySelector("#skill-progress"),
    manualReview: document.querySelector("#manual-review"),
    skillGuidance: document.querySelector("#skill-guidance"),
    repairBank: document.querySelector("#repair-bank"),
    standardsList: document.querySelector("#standards-list"),
    parentMessage: document.querySelector("#parent-message"),
    resetDialog: document.querySelector("#reset-dialog"),
    accessDialog: document.querySelector("#access-dialog"),
    accessForm: document.querySelector("#access-form"),
    accessPassword: document.querySelector("#access-password"),
    accessError: document.querySelector("#access-error"),
    lockParent: document.querySelector("#lock-parent"),
    printLinks: document.querySelector("#print-links"),
    notSureSetting: document.querySelector("#show-not-sure-setting"),
    profileSelect: document.querySelector("#profile-select"),
    profileCurriculum: document.querySelector("#profile-curriculum"),
    studentPdfLink: document.querySelector("#student-pdf-link"),
    weeklyStudentPdfLink: document.querySelector("#weekly-student-pdf-link"),
    parentSummary: document.querySelector("#parent-summary"),
    resetCopy: document.querySelector("#reset-copy"),
    mobileSessionSelect: document.querySelector("#mobile-session-select"),
    cancelAccess: document.querySelector("#cancel-access")
  };
  function defaultState() {
    return { version: 20, profileId, selectedBank: "mixed", selectedSession: 1, bankPositions: {}, attempts: {}, drafts: {}, manual: {}, timers: {}, repairs: {}, settings: { showNotSure: false } };
  }

  function storageKeyFor(id) {
    return `math-foundations-progress-v20-${id}`;
  }

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey));
      if (!parsed || !parsed.attempts || !parsed.timers) return defaultState();
      parsed.version = defaultState().version;
      parsed.profileId = profileId;
      parsed.drafts ||= {};
      parsed.manual ||= {};
      parsed.repairs ||= {};
      parsed.settings = { showNotSure: parsed.settings?.showNotSure === true };
      delete parsed.selectedQuestion;
      delete parsed.selectedSection;
      delete parsed.reflections;
      for (const collection of [parsed.attempts, parsed.repairs]) {
        Object.values(collection).forEach(attempts => attempts.forEach(attempt => {
          attempt.status ||= attempt.correct === true ? "correct" : attempt.correct === false ? "incorrect" : "manual";
        }));
      }
      return parsed;
    } catch (error) {
      console.warn("The app cannot read stored progress.", error);
      return defaultState();
    }
  }

  function saveState() {
    state.profileId = profileId;
    state.selectedSession = selectedSession;
    state.selectedBank = selectedBank;
    state.bankPositions ||= {};
    state.bankPositions[selectedBank] = selectedSession;
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function currentSessionData() {
    return sessionCollection()[selectedSession - 1];
  }

  function sessionCollection() {
    return selectedBank === "unit" ? data.unitSessions : data.sessions;
  }

  function allSessions() {
    return [...data.sessions, ...data.unitSessions];
  }

  function currentQuestions() {
    const session = currentSessionData();
    return [...session.core, ...session.additional, ...session.fastFacts];
  }

  function latestFrom(collection, id) {
    const attempts = collection[id] || [];
    return attempts[attempts.length - 1];
  }

  function latestAttempt(id) {
    return latestFrom(state.attempts, id);
  }

  function hasAttempt(id) {
    return Boolean(latestAttempt(id));
  }

  function recordAttempt(question, response, status, source) {
    const target = source === "repair" ? state.repairs : state.attempts;
    target[question.id] ||= [];
    target[question.id].push({
      response,
      status,
      correct: status === "correct" ? true : status === "incorrect" ? false : null,
      at: new Date().toISOString(),
      skill: question.skill
    });
    delete state.drafts[question.id];
    saveState();
  }

  function isParentUnlocked() {
    return parentAccess.isUnlocked(sessionStorage);
  }

  function clearParentContent() {
    for (const element of [elements.skillProgress, elements.manualReview, elements.skillGuidance, elements.repairBank, elements.standardsList, elements.parentWeekOverview]) {
      element.replaceChildren();
    }
  }

  function renderPrintLinks() {
    const files = pdfFiles();
    const weekly = weeklyPdfFiles();
    elements.printLinks.innerHTML = `<a href="${files.student}">All mixed practice — ${escapeHTML(data.name)} (PDF)</a> | <a href="${weekly.student}">${weekly.label}</a>${isParentUnlocked()
      ? ` | <a href="${files.parent}" data-parent-pdf>Mixed answer key — ${escapeHTML(data.name)} (PDF)</a> | <a href="${weekly.parent}" data-parent-pdf>${weekly.label} answer key</a>`
      : ""}`;
  }

  function weeklyPdfFiles() {
    const prefix = profileId === "laila" ? "laila-math-foundations" : "math-foundations";
    if (selectedBank === "unit") {
      const unit = currentSessionData().unit;
      const path = `print-packets/${prefix}-unit-${String(unit).padStart(2, "0")}`;
      return { label: `Unit ${unit}, both practice sessions`, student: `${path}-student.pdf`, parent: `${path}-parent-key.pdf` };
    }
    const week = Math.ceil(selectedSession / 2);
    const path = `print-packets/${prefix}-week-${String(week).padStart(2, "0")}`;
    return { week, start: (week - 1) * 2 + 1, end: week * 2, label: `Week ${week} of 12 (sessions ${(week - 1) * 2 + 1}–${week * 2})`,
      student: `${path}-student.pdf`, parent: `${path}-parent-key.pdf` };
  }

  function pdfFiles() {
    return profileId === "laila"
      ? { student: "laila-math-foundations-student.pdf", parent: "laila-math-foundations-parent-key.pdf" }
      : { student: "math-foundations-student.pdf", parent: "math-foundations-parent-key.pdf" };
  }

  function renderProfileChrome() {
    const files = pdfFiles();
    elements.profileSelect.value = profileId;
    elements.profileCurriculum.textContent = data.curriculumLabel;
    elements.studentPdfLink.href = files.student;
    elements.studentPdfLink.textContent = `Practice sheets — ${data.name} (PDF)`;
    elements.parentSummary.textContent = `Review ${data.name}'s latest work and open the next practice question.`;
    elements.resetCopy.textContent = `This removes drafts, answers, reviews, timer values, and settings for ${data.name}.`;
    document.title = data.title;
  }

  function selectProfile(nextProfileId) {
    if (nextProfileId === profileId || !catalog.profiles[nextProfileId]) return;
    const parentWasVisible = !elements.parentView.hidden;
    stopTimer();
    saveState();
    profileId = nextProfileId;
    localStorage.setItem(activeProfileKey, profileId);
    data = catalog.getProfile(profileId);
    storageKey = storageKeyFor(profileId);
    timerLimit = data.timerLimitSeconds;
    state = loadState();
    selectedBank = state.selectedBank === "unit" ? "unit" : "mixed";
    selectedSession = Math.min(sessionCollection().length, Math.max(1, Number(state.selectedSession) || 1));
    clearParentContent();
    renderProfileChrome();
    renderStudent();
    renderPrintLinks();
    if (parentWasVisible && isParentUnlocked()) showParentView();
  }

  function showStudentView() {
    document.querySelectorAll("[data-view]").forEach(button => {
      const active = button.dataset.view === "student";
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    elements.studentView.hidden = false;
    elements.parentView.hidden = true;
  }

  function showParentView() {
    if (!isParentUnlocked()) {
      requestParentAccess("parent");
      return;
    }
    document.querySelectorAll("[data-view]").forEach(button => {
      const active = button.dataset.view === "parent";
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    elements.studentView.hidden = true;
    elements.parentView.hidden = false;
    renderParent();
  }

  function syncParentAccess() {
    const unlocked = isParentUnlocked();
    elements.lockParent.hidden = !unlocked;
    renderPrintLinks();
    if (!unlocked) {
      clearParentContent();
      if (!elements.parentView.hidden) showStudentView();
    }
    return unlocked;
  }

  function requestParentAccess(action, questionId) {
    pendingAccess = { action, questionId };
    elements.accessError.hidden = true;
    elements.accessPassword.value = "";
    elements.accessDialog.showModal();
    elements.accessPassword.focus();
  }

  function completeProtectedAction() {
    const pending = pendingAccess;
    pendingAccess = null;
    syncParentAccess();
    if (pending?.action === "parent") showParentView();
    if (pending?.action === "solution") renderProtectedFeedback(pending.questionId);
    if (pending?.action === "parent-pdf") location.href = pdfFiles().parent;
  }

  function lockParentAccess() {
    parentAccess.lock(sessionStorage);
    pendingAccess = null;
    clearParentContent();
    showStudentView();
    renderStudent();
    syncParentAccess();
  }

  function answerLabel(question) {
    if (question.answerType === "manual") return "Your explanation";
    if (question.answerType === "letter-set") return "All correct letters";
    if (question.answerType === "fraction") {
      if (question.requiredDenominator) return `Your fraction with denominator ${question.requiredDenominator}`;
      return question.requireSimplest ? "Your answer in simplest form" : "Your answer";
    }
    if (question.answerType === "unit") return "Your answer with its unit";
    if (question.answerType === "multipart") return "Your two values, separated by a comma";
    return "Your answer";
  }

  function renderWeekOverview() {
    const compact = selectedBank === "unit" ? data.units.map(unit =>
      `<button type="button" class="week-summary ${unit.unit === currentSessionData().unit ? "active" : ""}" data-unit="${unit.unit}"><strong>Unit ${unit.unit}</strong><span>${escapeHTML(unit.title)}</span></button>`).join("") : data.weeks.map(week =>
      `<button type="button" class="week-summary ${week.week === currentSessionData().week ? "active" : ""}" data-week="${week.week}" aria-current="${week.week === currentSessionData().week ? "true" : "false"}">
        <strong>Week ${week.week}</strong> <span>Sessions ${week.sessions[0]}\u2013${week.sessions.at(-1)}</span>
      </button>`).join("");
    elements.weekOverview.innerHTML = compact;
    elements.parentWeekOverview.innerHTML = data.weeks.map(week =>
      `<div class="parent-week-summary"><strong>Week ${week.week}</strong> <span>Sessions ${week.sessions[0]}\u2013${week.sessions.at(-1)}</span></div>`
    ).join("");
  }

  function renderSessions() {
    document.querySelector("#bank-select").value = selectedBank;
    document.querySelector("#rail-heading").innerHTML = selectedBank === "unit" ? "<span>8 units · no weekly assignment</span><strong>2 sessions per unit</strong>" : "<span>12 weeks · 2 per week</span><strong>24 mixed sessions</strong>";
    elements.sessionList.innerHTML = sessionCollection().map(session => {
      const attempted = [...session.core, ...session.additional, ...session.fastFacts].filter(question => hasAttempt(question.id)).length;
      const questionCount = session.core.length + session.additional.length + session.fastFacts.length;
      return `<button type="button" class="session-tab ${session.number === selectedSession ? "active" : ""} ${session.checkpoint ? "checkpoint" : ""}" data-session="${session.number}" aria-current="${session.number === selectedSession ? "page" : "false"}">
        <span>${String(session.number).padStart(2, "0")}</span>
        <span>${escapeHTML(session.title)}</span>
        <small>${attempted}/${questionCount}${session.checkpoint ? " · Checkpoint" : ""}</small>
      </button>`;
    }).join("");
    elements.mobileSessionSelect.innerHTML = sessionCollection().map(session =>
      `<option value="${session.number}" ${session.number === selectedSession ? "selected" : ""}>${session.bank === "unit" ? `Unit ${session.unit} · Practice ${session.unitPart}` : `Week ${session.week} · Session ${session.number}`}${session.checkpoint ? " · Checkpoint" : ""}</option>`
    ).join("");
  }

  function renderSessionHeader() {
    const session = currentSessionData();
    const questionCount = currentQuestions().length;
    const attempted = [...session.core, ...session.additional, ...session.fastFacts].filter(question => hasAttempt(question.id)).length;
    elements.sessionMeta.textContent = selectedBank === "unit" ? `Grade ${session.grades[0]} | Unit ${session.unit} | Practice ${session.unitPart} of 2` : `Week ${session.week} of 12 | Session ${session.number}${session.checkpoint ? " | Checkpoint" : ""}`;
    elements.sessionHeading.textContent = selectedBank === "unit" ? session.unitTitle : `Session ${session.number}`;
    elements.sessionNote.textContent = selectedBank === "unit" ? "Use two unit-practice days each week. Choose the unit separately from your mixed sessions." : "Two mixed sessions and two separate unit-practice days each week.";
    elements.progressLabel.textContent = `${attempted} of ${questionCount} answered`;
    elements.progressBar.style.width = `${attempted / questionCount * 100}%`;
  }

  function feedbackHTML(question, attempt) {
    if (question.manual) {
      const reviewed = state.manual[question.id]?.reviewed;
      return `<div class="feedback manual">${reviewed ? "Parent review is complete." : "Notes saved. Keep your paper for parent review."}</div>`;
    }
    if (attempt.status === "not-sure") {
      return `<div class="feedback not-sure">Not sure.</div>`;
    }
    const solution = isParentUnlocked()
      ? `<div class="solution worked-solution"><strong>Worked solution</strong>${escapeHTML(question.solution)}</div>`
      : `<button type="button" class="show-solution" data-show-solution="${question.id}">Show worked solution</button>`;
    return `<div class="feedback ${attempt.status}">${attempt.status === "correct" ? "Correct." : "Not correct yet. Try again, or show a hint."}</div>${solution}`;
  }

  function visualHTML(question) {
    const visual = question.visual;
    if (!visual) return "";
    if (visual.type === "clock") {
      const minuteAngle = visual.minute * 6;
      const hourAngle = (visual.hour % 12) * 30 + visual.minute / 2;
      return `<figure class="math-visual" aria-label="Analog clock showing ${visual.hour}:${String(visual.minute).padStart(2, "0")}">
        <svg viewBox="0 0 120 120" role="img" aria-hidden="true"><circle cx="60" cy="60" r="52"/><path d="M60 8v8M112 60h-8M60 112v-8M8 60h8"/><line x1="60" y1="60" x2="60" y2="28" transform="rotate(${minuteAngle} 60 60)"/><line class="hour-hand" x1="60" y1="60" x2="60" y2="38" transform="rotate(${hourAngle} 60 60)"/><circle cx="60" cy="60" r="3"/></svg>
      </figure>`;
    }
    if (visual.type === "bar") {
      const max = Math.max(...visual.values.map(([, value]) => value));
      return `<figure class="math-visual bar-visual" aria-label="${visual.values.map(([label, value]) => `${label}: ${value}`).join(", ")}">${visual.values.map(([label, value]) =>
        `<div><span>${escapeHTML(label)}</span><i style="--bar:${value / max * 100}%"></i><strong>${value}</strong></div>`).join("")}</figure>`;
    }
    const label = escapeHTML(visual.alt || "Math diagram");
    if (visual.type === "modelSvg") return `<figure class="math-visual wide-visual compact-model" aria-label="${label}">${visual.svg}</figure>`;
    if (visual.type === "linePlot") {
      const marks = visual.values.map(([, count], index) =>
        Array.from({ length: count }, (_, row) => `<text x="${35 + index * 50}" y="${64 - row * 13}" text-anchor="middle">X</text>`).join("")).join("");
      const labels = visual.values.map(([length], index) =>
        `<path d="M${35 + index * 50} 72v6"/><text x="${35 + index * 50}" y="95" text-anchor="middle">${length}</text>`).join("");
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 220 104" role="img" aria-hidden="true"><path d="M15 72H205"/>${marks}${labels}<text x="202" y="100">${escapeHTML(visual.unit || "cm")}</text></svg></figure>`;
    }
    if (visual.type === "shape") {
      const shape = visual.shape === "triangle" ? `<polygon points="60,12 108,102 12,102"/>` : `<rect x="18" y="28" width="84" height="64"/>`;
      return `<figure class="math-visual" aria-label="${escapeHTML(visual.shape)}"><svg viewBox="0 0 120 120" role="img" aria-hidden="true">${shape}</svg></figure>`;
    }
    if (visual.type === "angle") {
      return `<figure class="math-visual" aria-label="A right angle split into ${visual.part} degrees and an unknown angle"><svg viewBox="0 0 140 110" role="img" aria-hidden="true"><path d="M20 90H120M20 90V10M20 90L95 28"/><text x="55" y="70">${visual.part}°</text><text x="30" y="34">?</text></svg></figure>`;
    }
    if (visual.type === "cubeGrid") return `<figure class="math-visual wide-visual" aria-label="${label}">${visual.svg}</figure>`;
    if (visual.type === "ruler") {
      const ticks = Array.from({ length: visual.end - visual.start + 1 }, (_, index) => {
        const value = visual.start + index;
        const x = 12 + index * 20;
        return `<path d="M${x} 24v18"/><text x="${x}" y="60" text-anchor="middle">${value}</text>`;
      }).join("");
      const objectX = 12 + (visual.objectStart - visual.start) * 20;
      const objectWidth = (visual.objectEnd - visual.objectStart) * 20;
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 ${24 + (visual.end - visual.start) * 20} 72" role="img" aria-hidden="true"><path d="M12 42H${12 + (visual.end - visual.start) * 20}"/>${ticks}<path class="visual-accent" d="M${objectX} 15h${objectWidth}"/></svg></figure>`;
    }
    if (visual.type === "array") {
      const dots = Array.from({ length: visual.rows }, (_, row) => Array.from({ length: visual.columns }, (_, column) =>
        `<circle cx="${24 + column * 24}" cy="${24 + row * 24}" r="6"/>`).join("")).join("");
      return `<figure class="math-visual" aria-label="${label}"><svg viewBox="0 0 ${48 + (visual.columns - 1) * 24} ${48 + (visual.rows - 1) * 24}" role="img" aria-hidden="true">${dots}</svg></figure>`;
    }
    if (visual.type === "fractionBar") {
      const totalWidth = 180;
      const widths = visual.unequal
        ? Array.from({ length: visual.parts }, (_, index) => index === 0 ? totalWidth * .42 : totalWidth * .58 / (visual.parts - 1))
        : Array(visual.parts).fill(totalWidth / visual.parts);
      let x = 10;
      const parts = widths.map((width, index) => {
        const rect = `<rect class="${index < visual.shaded ? "visual-fill" : ""}" x="${x}" y="18" width="${width}" height="54"/>`;
        x += width;
        return rect;
      }).join("");
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 200 90" role="img" aria-hidden="true">${parts}</svg></figure>`;
    }
    if (visual.type === "numberLine") {
      const span = visual.max - visual.min || 1;
      const tickCount = Math.min(20, Math.max(1, visual.divisions));
      const ticks = Array.from({ length: tickCount + 1 }, (_, index) => {
        const x = 18 + index * 184 / tickCount;
        return `<path d="M${x} 42v12"/>`;
      }).join("");
      const points = (visual.points || []).map(point => {
        const x = 18 + (point.value - visual.min) / span * 184;
        return `<circle class="visual-fill" cx="${x}" cy="42" r="5"/><text x="${x}" y="28" text-anchor="middle">${escapeHTML(point.label)}</text>`;
      }).join("");
      const endpointLabels = visual.endpointLabels || [visual.min, visual.max];
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 220 74" role="img" aria-hidden="true"><path d="M18 42H202"/>${ticks}${points}<text x="18" y="70" text-anchor="middle">${escapeHTML(endpointLabels[0])}</text><text x="202" y="70" text-anchor="middle">${escapeHTML(endpointLabels[1])}</text></svg></figure>`;
    }
    if (visual.type === "rectangles") {
      return `<figure class="math-visual wide-visual" aria-label="${label}"><svg viewBox="0 0 240 115" role="img" aria-hidden="true">${visual.shapes.map((shape, index) => {
        const width = 18 * shape.length;
        const height = 12 * shape.width;
        const x = index ? 130 : 10;
        return `<rect x="${x}" y="${85 - height}" width="${width}" height="${height}"/><text x="${x}" y="105">${shape.label}: ${shape.length} × ${shape.width}</text>`;
      }).join("")}</svg></figure>`;
    }
    if (visual.type === "coordinate") {
      const scale = 160 / visual.max;
      const grid = Array.from({ length: visual.max + 1 }, (_, index) => {
        const offset = 20 + index * scale;
        return `<path class="visual-grid" d="M${offset} 20V180M20 ${180 - index * scale}H180"/>`;
      }).join("");
      return `<figure class="math-visual" aria-label="${label}"><svg viewBox="0 0 200 200" role="img" aria-hidden="true">${grid}<path d="M20 180H188M20 180V12"/><circle class="visual-fill" cx="${20 + visual.x * scale}" cy="${180 - visual.y * scale}" r="6"/><text x="${28 + visual.x * scale}" y="${172 - visual.y * scale}">A</text></svg></figure>`;
    }
    if (visual.type === "prism") {
      return `<figure class="math-visual" aria-label="${label}"><svg viewBox="0 0 200 140" role="img" aria-hidden="true"><path d="M25 45h105v65H25zM130 45l35-25v65l-35 25M25 45L60 20h105M60 20v25"/><text x="60" y="130">${visual.length}</text><text x="145" y="118">${visual.width}</text><text x="8" y="80">${visual.height ?? "?"}</text></svg></figure>`;
    }
    return "";
  }

  function renderQuestionCard(question, index, questionCount) {
    const attempt = latestAttempt(question.id);
    const savedManual = state.manual[question.id];
    const draft = state.drafts[question.id];
    const response = draft !== undefined ? draft : savedManual?.response || attempt?.response || "";
    const inputId = `answer-input-${question.id}`;
    const helpId = `answer-help-${question.id}`;
    const errorId = `answer-error-${question.id}`;
    const input = question.manual
      ? `<textarea id="${inputId}" data-answer-input="${question.id}" aria-describedby="${helpId} ${errorId}">${escapeHTML(response)}</textarea>`
      : question.choices ? MathQuestionControls.choices(question, response, `${helpId} ${errorId}`)
      : `<input id="${inputId}" data-answer-input="${question.id}" inputmode="${question.answerType === "integer" || question.answerType === "decimal" ? "decimal" : "text"}" value="${escapeHTML(response)}" autocomplete="off" aria-describedby="${helpId} ${errorId}">`;
    const actionButtons = question.manual
      ? `<button type="submit">Save response notes</button>`
      : `<button type="submit">Submit answer</button>${state.settings.showNotSure ? `<button type="button" class="not-sure-button" data-not-sure="${question.id}">Not sure</button>` : ""}`;
    return `<article class="question-card" data-question-id="${question.id}" aria-labelledby="question-title-${question.id}">
      <p class="question-number"><strong>Question ${index + 1} of ${questionCount}</strong><span>${escapeHTML(question.gradeLabel)} · ${escapeHTML(question.focusArea.replace(/^Fast facts:\s*/i, ""))}</span></p>
      <h2 id="question-title-${question.id}">${escapeHTML(question.prompt)}</h2>
      ${visualHTML(question)}
      <details class="question-details"><summary>Question details</summary><p>${question.id} · ${question.standard} · ${escapeHTML(question.structure)}</p></details>
      <form class="answer-form" data-answer-form="${question.id}">
        ${question.choices ? "" : `<label for="${inputId}">${answerLabel(question)}</label>`}
        ${input}
        <span id="${helpId}">${question.manual ? "Save your explanation and keep your paper for parent review." : question.choices ? "Select your answer, then submit it." : state.settings.showNotSure ? "Enter an answer or select “Not sure.”" : "Enter an answer, then submit it."}</span>
        <span id="${errorId}" class="field-error" role="alert" hidden></span>
        <div class="answer-actions">
          ${actionButtons}
          <button type="button" class="hint-button" data-show-hint="${question.id}">Show hint</button>
        </div>
      </form>
      <div id="hint-${question.id}" class="solution" hidden><strong>Hint</strong>${escapeHTML(question.hint)}</div>
      <div data-question-feedback="${question.id}">${attempt ? feedbackHTML(question, attempt) : ""}</div>
    </article>`;
  }

  function renderQuestions() {
    const questions = currentQuestions();
    elements.questions.innerHTML = questions.map((question, index) => renderQuestionCard(question, index, questions.length)).join("");
    elements.repairPanel.hidden = true;
  }

  function renderQuestionFeedback(questionId) {
    const question = findQuestion(questionId);
    const target = elements.questions.querySelector(`[data-question-feedback="${questionId}"]`);
    const attempt = latestAttempt(questionId);
    if (question && target) target.innerHTML = attempt ? feedbackHTML(question, attempt) : "";
  }

  function renderProtectedFeedback(questionId) {
    const repair = data.repairs.find(question => question.id === questionId);
    if (!repair) {
      renderQuestionFeedback(questionId);
      return;
    }
    const target = document.querySelector("#repair-feedback");
    const attempt = latestFrom(state.repairs, questionId);
    if (target && attempt) target.innerHTML = feedbackHTML(repair, attempt);
  }

  function renderRepair(sourceQuestion) {
    const candidates = data.repairs.filter(question => question.skill === sourceQuestion.skill)
      .sort((left, right) => {
        const score = question =>
          Number(question.repairKey === sourceQuestion.repairKey) * 8
          + Number(question.standard === sourceQuestion.standard) * 4
          + Number(question.representation === sourceQuestion.representation) * 2
          + Number(question.reasoningAction === sourceQuestion.reasoningAction)
          + Number(question.factOperation === sourceQuestion.factOperation);
        return score(right) - score(left);
      });
    const repair = candidates.find(question => latestFrom(state.repairs, question.id)?.status !== "correct") || candidates[0];
    if (!repair) {
      elements.repairPanel.hidden = false;
      elements.repairPanel.innerHTML = `<p>No separate repair question is available for this skill. Review the worked example with a parent, then retry the original question.</p>`;
      return;
    }
    const latest = latestFrom(state.repairs, repair.id);
    elements.repairPanel.hidden = false;
    elements.repairPanel.innerHTML = `
      <p class="child-meta">${escapeHTML(repair.gradeLabel)} · ${escapeHTML(repair.focusArea)}</p>
      <h3>Try a smaller example</h3>
      <p class="repair-prompt">${escapeHTML(repair.prompt)}</p>
      ${visualHTML(repair)}
      <details class="question-details"><summary>Practice details</summary><p>${repair.id} · ${repair.standard}</p></details>
      <form id="repair-form" class="answer-form">
        ${repair.choices ? MathQuestionControls.choices(repair, state.drafts[repair.id] ?? latest?.response ?? "")
          : `<label for="repair-input">${answerLabel(repair)}</label><input id="repair-input" autocomplete="off" value="${escapeHTML(state.drafts[repair.id] ?? latest?.response ?? "")}">`}
        <div class="answer-actions"><button type="submit">Submit answer</button>${state.settings.showNotSure ? `<button type="button" id="repair-not-sure" class="not-sure-button">Not sure</button>` : ""}</div>
      </form>
      <div id="repair-feedback">${latest ? feedbackHTML(repair, latest) : ""}</div>`;
    document.querySelector("#repair-form").addEventListener("submit", event => {
      event.preventDefault();
      const response = MathQuestionControls.read(event.target, repair);
      if (!response) {
        document.querySelector("#repair-feedback").innerHTML = `<div class="feedback incorrect">Enter an answer first.</div>`;
        return;
      }
      const status = checkAnswer(repair, response) ? "correct" : "incorrect";
      recordAttempt(repair, response, status, "repair");
      document.querySelector("#repair-feedback").innerHTML = feedbackHTML(repair, latestFrom(state.repairs, repair.id));
      renderParent();
    });
    document.querySelector("#repair-form").addEventListener("input", event => {
      state.drafts[repair.id] = MathQuestionControls.read(event.currentTarget, repair);
      saveState();
    });
    document.querySelector("#repair-not-sure")?.addEventListener("click", () => {
      recordAttempt(repair, "", "not-sure", "repair");
      document.querySelector("#repair-feedback").innerHTML = feedbackHTML(repair, latestFrom(state.repairs, repair.id));
    });
  }

  function renderStudent() {
    renderWeekOverview();
    renderSessions();
    renderSessionHeader();
    renderQuestions();
    renderTimer();
    const weekly = weeklyPdfFiles();
    elements.weeklyStudentPdfLink.href = weekly.student;
    elements.weeklyStudentPdfLink.textContent = `${weekly.label} — ${data.name} (PDF)`;
    renderPrintLinks();
  }

  function questionStatesForSkill(skill) {
    const questions = allSessions().flatMap(session => [...session.core, ...session.additional, ...session.fastFacts]).filter(question => !question.manual && question.skill === skill);
    const counts = { correct: 0, incorrect: 0, "not-sure": 0, "not-reached": 0 };
    questions.forEach(question => {
      const status = latestAttempt(question.id)?.status || "not-reached";
      counts[status] += 1;
    });
    return counts;
  }

  function renderParent() {
    if (!isParentUnlocked()) {
      clearParentContent();
      return;
    }
    elements.notSureSetting.checked = state.settings.showNotSure;
    const attemptedSkills = Object.entries(data.skillNames).filter(([skill]) => {
      const counts = questionStatesForSkill(skill);
      return counts.correct + counts.incorrect + counts["not-sure"] > 0;
    });
    elements.skillProgress.innerHTML = attemptedSkills.length ? attemptedSkills.map(([skill, name]) => {
      const counts = questionStatesForSkill(skill);
      return `<div class="skill-row">
        <header><strong>${escapeHTML(name)}</strong><span>${counts.correct} correct · ${counts.incorrect} incorrect · ${counts["not-sure"]} not sure</span></header>
      </div>`;
    }).join("") : `<div class="empty">No answers yet.</div>`;

    const manualItems = Object.entries(state.manual).filter(([, item]) => !item.reviewed);
    elements.manualReview.innerHTML = manualItems.length ? manualItems.map(([id, item]) => {
      const question = findQuestion(id);
      if (!question) return "";
      return `<article class="review-item">
        <strong>${id}<br><small>${escapeHTML(question.skillName)}</small></strong>
        <div><p>${escapeHTML(question.prompt)}</p><p><strong>Latest notes:</strong> ${escapeHTML(item.response)}</p><p><strong>${escapeHTML(question.solution)}</strong></p><ul>${question.rubric.map(rubric => `<li>${escapeHTML(rubric)}</li>`).join("")}</ul></div>
        <button type="button" data-review-id="${id}">Mark reviewed</button>
      </article>`;
    }).join("") : `<div class="empty">No written answers to review.</div>`;

    const practiceSkills = attemptedSkills.filter(([skill]) => {
      const counts = questionStatesForSkill(skill);
      return counts.incorrect + counts["not-sure"] > 0;
    });
    const repairGroups = practiceSkills.map(([skill, name]) => {
      const repairs = data.repairs.filter(question => question.skill === skill);
      const counts = questionStatesForSkill(skill);
      return `<article><h3>${escapeHTML(name)}</h3><p>Latest answers: ${counts.correct} correct, ${counts.incorrect} incorrect, ${counts["not-sure"]} not sure.</p><p>${escapeHTML(data.skillGuidance[skill].followUp)}</p>${repairs.length ? `<button type="button" data-open-repair="${skill}">Open practice question</button>` : "<p>Review the worked example together, then retry the original question. No separate repair question is available for this skill.</p>"}</article>`;
    }).join("");
    elements.repairBank.innerHTML = repairGroups || `<div class="empty">No extra practice is needed yet.</div>`;

    elements.standardsList.innerHTML = Object.values(data.standards).map(standard =>
      `<div class="standard-item"><strong><a href="${standard.url}" target="_blank" rel="noreferrer">${standard.code}</a></strong><span>${escapeHTML(standard.summary)}</span></div>`
    ).join("");
    renderPrintLinks();
    renderWeekOverview();
  }

  function findQuestion(id) {
    for (const session of allSessions()) {
      const found = [...session.core, ...session.additional, ...session.fastFacts].find(question => question.id === id);
      if (found) return found;
    }
    return data.repairs.find(question => question.id === id);
  }

  function renderTimer() {
    const elapsed = Math.min(timerLimit, Number(state.timers[currentSessionData().id]) || 0);
    const remaining = timerLimit - elapsed;
    const minutes = Math.floor(remaining / 60);
    elements.timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
    elements.timerToggle.textContent = timerHandle ? "Pause" : elapsed >= timerLimit ? "Limit reached" : "Start";
    elements.timerToggle.disabled = elapsed >= timerLimit;
    elements.timerNotice.hidden = elapsed < timerLimit;
    elements.timerNotice.textContent = elapsed >= timerLimit
      ? "The timer stopped at 0:00. Work stays on the page."
      : "";
  }

  function stopTimer() {
    if (timerHandle) clearInterval(timerHandle);
    timerHandle = null;
    renderTimer();
  }

  function showParentMessage(text, isError) {
    elements.parentMessage.hidden = false;
    elements.parentMessage.textContent = text;
    elements.parentMessage.classList.toggle("error", Boolean(isError));
  }

  function selectSession(number) {
    stopTimer();
    selectedSession = Math.min(sessionCollection().length, Math.max(1, Number(number) || 1));
    saveState();
    renderStudent();
  }

  document.addEventListener("click", event => {
    const solutionButton = event.target.closest("[data-show-solution]");
    if (solutionButton) {
      if (isParentUnlocked()) renderProtectedFeedback(solutionButton.dataset.showSolution);
      else requestParentAccess("solution", solutionButton.dataset.showSolution);
      return;
    }
    const parentPdf = event.target.closest("[data-parent-pdf]");
    if (parentPdf && !isParentUnlocked()) {
      event.preventDefault();
      syncParentAccess();
      requestParentAccess("parent-pdf");
      return;
    }
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      const parent = viewButton.dataset.view === "parent";
      if (parent) showParentView();
      else showStudentView();
      return;
    }
    const sessionButton = event.target.closest("[data-session]");
    if (sessionButton) {
      selectSession(sessionButton.dataset.session);
      return;
    }
    const weekButton = event.target.closest("[data-week]");
    if (weekButton) {
      selectSession((Number(weekButton.dataset.week) - 1) * 2 + 1);
      return;
    }
    const unitButton = event.target.closest("[data-unit]");
    if (unitButton) {
      selectSession((Number(unitButton.dataset.unit) - 1) * 2 + 1);
      return;
    }
    const practice = event.target.closest("[data-open-repair]");
    if (practice) {
      showStudentView();
      renderRepair({ skill: practice.dataset.openRepair });
      elements.repairPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      elements.repairPanel.querySelector("input")?.focus();
      return;
    }
    const review = event.target.closest("[data-review-id]");
    if (review) {
      const item = state.manual[review.dataset.reviewId];
      item.reviewed = !item.reviewed;
      saveState();
      renderParent();
    }
  });

  elements.questions.addEventListener("click", event => {
    const hintButton = event.target.closest("[data-show-hint]");
    if (hintButton) {
      document.querySelector(`#hint-${hintButton.dataset.showHint}`).hidden = false;
      return;
    }
    const notSureButton = event.target.closest("[data-not-sure]");
    if (notSureButton) {
      const question = findQuestion(notSureButton.dataset.notSure);
      recordAttempt(question, "", "not-sure", "session");
      renderSessions();
      renderSessionHeader();
      renderQuestionFeedback(question.id);
      renderRepair(question);
    }
  });
  elements.questions.addEventListener("input", event => {
    if (!event.target.matches("[data-answer-input]")) return;
    const question = findQuestion(event.target.dataset.answerInput);
    state.drafts[question.id] = MathQuestionControls.read(event.target.closest("form"), question);
    saveState();
  });
  elements.questions.addEventListener("submit", event => {
    event.preventDefault();
    const form = event.target.closest("[data-answer-form]");
    if (!form) return;
    const question = findQuestion(form.dataset.answerForm);
    const input = form.querySelector("[data-answer-input]");
    const error = form.querySelector(".field-error");
    const response = MathQuestionControls.read(form, question);
    if (!response) {
      error.textContent = question.choices ? "Select an answer first." : "Enter an answer first.";
      error.hidden = false;
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    error.hidden = true;
    input.removeAttribute("aria-invalid");
    if (question.manual) {
      state.manual[question.id] = { response, reviewed: state.manual[question.id]?.reviewed || false };
      recordAttempt(question, response, "manual", "session");
    } else {
      recordAttempt(question, response, checkAnswer(question, response) ? "correct" : "incorrect", "session");
    }
    renderSessions();
    renderSessionHeader();
    if (!question.choices) input.value = response;
    renderQuestionFeedback(question.id);
    if (!question.manual && latestAttempt(question.id).status === "incorrect") renderRepair(question);
  });
  elements.mobileSessionSelect.addEventListener("change", event => selectSession(event.target.value));
  document.querySelector("#bank-select").addEventListener("change", event => {
    stopTimer();
    saveState();
    selectedBank = event.target.value;
    selectedSession = Math.min(sessionCollection().length, Math.max(1, Number(state.bankPositions[selectedBank]) || 1));
    saveState();
    renderStudent();
  });

  elements.timerToggle.addEventListener("click", () => {
    if (timerHandle) {
      stopTimer();
      saveState();
      return;
    }
    if ((Number(state.timers[currentSessionData().id]) || 0) >= timerLimit) return;
    timerHandle = setInterval(() => {
      const id = currentSessionData().id;
      state.timers[id] = Math.min(timerLimit, (Number(state.timers[id]) || 0) + 1);
      if (state.timers[id] >= timerLimit) {
        stopTimer();
        saveState();
      } else {
        renderTimer();
        if (state.timers[id] % 10 === 0) saveState();
      }
    }, 1000);
    renderTimer();
  });
  elements.timerReset.addEventListener("click", () => {
    stopTimer();
    state.timers[currentSessionData().id] = 0;
    saveState();
    renderTimer();
  });

  document.querySelector("#export-progress").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${profileId}-math-progress-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    showParentMessage("The progress file was downloaded.");
  });
  document.querySelector("#import-progress").addEventListener("change", async event => {
    try {
      if (!event.target.files[0]) return;
      const imported = JSON.parse(await event.target.files[0].text());
      if (!Number.isInteger(imported.version) || imported.version < 1 || imported.version > defaultState().version || !imported.attempts || !imported.manual || !imported.timers || !imported.repairs) {
        throw new Error("The file does not contain Math Foundations progress.");
      }
      if (imported.profileId && imported.profileId !== profileId) {
        throw new Error(`This progress file belongs to ${catalog.getProfile(imported.profileId).name}. Select that learner before import.`);
      }
      if (imported.version !== defaultState().version) {
        throw new Error(`This progress file uses an earlier curriculum for ${data.name}. It cannot be imported.`);
      }
      stopTimer();
      Object.assign(state, defaultState(), imported, { version: defaultState().version, profileId });
      delete state.selectedQuestion;
      delete state.selectedSection;
      state.settings = { showNotSure: imported.settings?.showNotSure === true };
      delete state.reflections;
      selectedBank = state.selectedBank === "unit" ? "unit" : "mixed";
      selectedSession = Math.min(sessionCollection().length, Math.max(1, Number(state.selectedSession) || 1));
      saveState();
      renderStudent();
      renderParent();
      showParentMessage("The progress file was imported.");
    } catch (error) {
      showParentMessage(error.message || "The app cannot import the progress file.", true);
    } finally {
      event.target.value = "";
    }
  });

  document.querySelector("#reset-progress").addEventListener("click", () => elements.resetDialog.showModal());
  elements.resetDialog.addEventListener("close", () => {
    if (elements.resetDialog.returnValue !== "reset") return;
    stopTimer();
    localStorage.removeItem(storageKey);
    localStorage.removeItem(`math-foundations-progress-v16-${profileId}`);
    localStorage.removeItem(`math-foundations-progress-v18-${profileId}`);
    localStorage.removeItem(`math-foundations-progress-v4-${profileId}`);
    if (profileId === "moustafa") {
      localStorage.removeItem("math-foundations-progress-v15-moustafa");
      localStorage.removeItem("math-foundations-progress-v14-moustafa");
      localStorage.removeItem("math-foundations-progress-v13-moustafa");
      localStorage.removeItem("math-foundations-progress-v12-moustafa");
      localStorage.removeItem("math-foundations-progress-v11-moustafa");
      localStorage.removeItem("math-foundations-progress-v10-moustafa");
      localStorage.removeItem("math-foundations-progress-v9-moustafa");
      localStorage.removeItem("math-foundations-progress-v8-moustafa");
      localStorage.removeItem("math-foundations-progress-v7-moustafa");
      localStorage.removeItem("math-foundations-progress-v6-moustafa");
      localStorage.removeItem("math-foundations-progress-v5-moustafa");
      localStorage.removeItem("math-foundations-progress-v1");
      localStorage.removeItem("math-foundations-progress-v2");
    } else {
      localStorage.removeItem("math-foundations-progress-v14-laila");
      localStorage.removeItem("math-foundations-progress-v13-laila");
      localStorage.removeItem("math-foundations-progress-v12-laila");
      localStorage.removeItem("math-foundations-progress-v11-laila");
      localStorage.removeItem("math-foundations-progress-v10-laila");
      localStorage.removeItem("math-foundations-progress-v9-laila");
      localStorage.removeItem("math-foundations-progress-v8-laila");
      localStorage.removeItem("math-foundations-progress-v7-laila");
      localStorage.removeItem("math-foundations-progress-v6-laila");
      localStorage.removeItem("math-foundations-progress-v5-laila");
    }
    Object.keys(state).forEach(key => delete state[key]);
    Object.assign(state, defaultState());
    selectedBank = "mixed";
    selectedSession = 1;
    renderStudent();
    renderParent();
    showParentMessage("All saved work was deleted.");
  });

  elements.accessForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!parentAccess.unlock(sessionStorage, elements.accessPassword.value)) {
      elements.accessError.hidden = false;
      elements.accessPassword.select();
      return;
    }
    elements.accessDialog.close();
    completeProtectedAction();
  });
  elements.accessDialog.addEventListener("close", () => {
    elements.accessPassword.value = "";
    elements.accessError.hidden = true;
  });
  elements.cancelAccess.addEventListener("click", () => {
    pendingAccess = null;
    elements.accessDialog.close();
  });
  elements.lockParent.addEventListener("click", lockParentAccess);
  elements.profileSelect.addEventListener("change", event => selectProfile(event.target.value));
  elements.notSureSetting.addEventListener("change", () => {
    if (!isParentUnlocked()) {
      elements.notSureSetting.checked = state.settings.showNotSure;
      requestParentAccess("parent");
      return;
    }
    state.settings.showNotSure = elements.notSureSetting.checked;
    saveState();
    renderStudent();
    renderParent();
    showParentMessage(`The “Not sure” button is now ${state.settings.showNotSure ? "shown" : "hidden"}.`);
  });
  window.addEventListener("focus", syncParentAccess);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncParentAccess();
  });
  setInterval(syncParentAccess, 60000);

  window.MathFoundationCheckAnswer = checkAnswer;
  window.MathParentGate = { isUnlocked: isParentUnlocked, lock: lockParentAccess, sync: syncParentAccess };
  window.MathProfileApp = { selectProfile, getProfileId: () => profileId, storageKeyFor };
  window.addEventListener("beforeunload", saveState);
  renderProfileChrome();
  saveState();
  renderStudent();
  syncParentAccess();
  if (new URLSearchParams(location.search).get("unlock") === "parent-pdf") requestParentAccess("parent-pdf");
})();
