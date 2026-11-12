(async function () {
  "use strict";
  const frame = document.querySelector("#app");
  const sampleFrame = document.querySelector("#sample");
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const loaded = target => new Promise(resolve => target.addEventListener("load", resolve, { once: true }));
  const reload = async target => { const promise = loaded(target); target.contentWindow.location.reload(); await promise; };
  const assert = (condition, label) => { if (!condition) throw new Error(label); };
  const questions = session => [...session.core, ...session.additional, ...session.fastFacts];
  const password = () => {
    const date = new Date();
    return String(Number(`${String(date.getDate()).padStart(2, "0")}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getFullYear()).slice(-2)}`) * 20);
  };
  try {
    await Promise.all([frame, sampleFrame].map(f => f.contentDocument?.readyState === "complete" ? Promise.resolve() : loaded(f)));
    let win = frame.contentWindow, doc = win.document;
    for (const key of Object.keys(win.localStorage)) if (key.startsWith("math-foundations-")) win.localStorage.removeItem(key);
    const old = { version: 19, profileId: "grade5", selectedSession: 5, attempts: {}, drafts: {}, manual: {}, timers: {}, repairs: {} };
    win.localStorage.setItem("math-foundations-progress-v19-grade5", JSON.stringify(old));
    win.sessionStorage.clear();
    const refresh = async () => { await reload(frame); win = frame.contentWindow; doc = win.document; };
    await refresh();
    const click = selector => { assert(doc.querySelector(selector), `missing ${selector}`); doc.querySelector(selector).click(); };
    const select = (selector, value) => {
      const input = doc.querySelector(selector);
      input.value = value;
      input.dispatchEvent(new win.Event("change", { bubbles: true }));
    };
    const card = q => doc.querySelector(`[data-question-id="${q.id}"]`);
    const form = q => card(q).querySelector("form");
    const response = q => win.MathQuestionControls.read(form(q), q);
    const type = (q, value) => {
      const input = form(q).querySelector("input, textarea");
      input.value = value;
      input.dispatchEvent(new win.Event("input", { bubbles: true }));
    };
    const submit = q => form(q).requestSubmit();
    const state = id => JSON.parse(win.localStorage.getItem(`math-foundations-progress-v20-${id}`));
    const importState = async value => {
      const input = doc.querySelector("#import-progress");
      const transfer = new win.DataTransfer();
      transfer.items.add(new win.File([JSON.stringify(value)], "progress.json", { type: "application/json" }));
      input.files = transfer.files;
      doc.querySelector("#parent-message").textContent = "";
      input.dispatchEvent(new win.Event("change", { bubbles: true }));
      for (let i = 0; i < 50 && !doc.querySelector("#parent-message").textContent; i++) await wait(20);
      return doc.querySelector("#parent-message");
    };
    const unlock = () => {
      click("[data-view='parent']");
      if (doc.querySelector("#access-dialog").open) {
        doc.querySelector("#access-password").value = password();
        doc.querySelector("#access-form").requestSubmit();
      }
    };
    const catalog = win.MathFoundationProfiles;
    const grade5Profile = catalog.profiles.grade5, grade1Profile = catalog.profiles.grade1;
    const grade5Questions = questions(grade5Profile.sessions[0]), grade1Questions = questions(grade1Profile.sessions[0]);
    assert(doc.querySelector("#profile-select").value === "grade5", "default profile");
    assert(doc.querySelector("#session-heading").textContent === "Session 1", "old state ignored");
    assert(win.localStorage.getItem("math-foundations-progress-v19-grade5"), "old state preserved");
    assert(doc.querySelector("#profile-curriculum").textContent === grade5Profile.curriculumLabel, "curriculum label");
    assert(doc.querySelectorAll(".question-card").length === 30, "30 visible questions");
    assert(parseFloat(win.getComputedStyle(doc.querySelector(".question-card h2")).fontSize) <= 20, "compact desktop question text");
    assert([...doc.querySelectorAll(".question-number strong")].every((el, i) => el.textContent === `Question ${i + 1} of 30`), "question numbering");
    assert(doc.querySelectorAll(".week-summary").length === 12, "12 mixed weeks");
    assert([...doc.querySelectorAll(".week-summary")].every(el => el.getBoundingClientRect().height >= 44), "week touch targets");

    const draft = grade5Questions.find(q => !q.choices && !q.manual);
    const wrong = grade5Questions.find(q => !q.choices && !q.manual && q.id !== draft.id && grade5Profile.repairs.some(r => r.skill === q.skill));
    type(draft, "Grade 5 draft");
    card(draft).querySelector("[data-show-hint]").click();
    assert(!card(draft).querySelector(".solution").hidden && card(wrong).querySelector(".solution").hidden, "independent hints");
    type(wrong, "-999999");
    const scroll = win.scrollY;
    submit(wrong);
    assert(card(wrong).querySelector(".feedback.incorrect") && response(draft) === "Grade 5 draft", "independent drafts and submission");
    assert(win.scrollY === scroll, "submit preserves scroll");
    assert(!doc.querySelector("#repair-panel").hidden && doc.querySelector("#repair-form"), "matching repair offered");
    click(".week-summary[data-week='2']");
    assert(doc.querySelector("#session-heading").textContent === "Session 3", "two sessions per week");
    click("#timer-toggle"); await wait(1100); click("#timer-toggle");
    const mixedTime = doc.querySelector("#timer-display").textContent;
    assert(mixedTime === "29:59", "timer saved");
    select("#bank-select", "unit");
    assert(doc.querySelectorAll("#session-list [data-session]").length === 16, "16 unit sessions");
    assert(doc.querySelectorAll(".question-card").length === 15, "15 visible unit questions");
    assert([...doc.querySelectorAll(".question-number strong")].every((el, i) => el.textContent === `Question ${i + 1} of 15`), "unit question numbering");
    assert(doc.querySelector("#session-progress-label").textContent === "0 of 15 answered", "unit progress total");
    assert(doc.querySelector("#session-list [data-session='1'] small").textContent === "0/15", "unit tab progress total");
    assert(doc.querySelector("#weekly-student-pdf-link").getAttribute("href").includes("unit-01-student"), "unit PDF link");
    assert(doc.querySelector("#timer-display").textContent === "30:00", "unit timer isolation");
    const unitQuestion = questions(grade5Profile.unitSessions[0]).find(q => !q.choices && !q.manual);
    type(unitQuestion, "Unit draft");
    select("#bank-select", "mixed");
    assert(doc.querySelector("#session-heading").textContent === "Session 3" && doc.querySelector("#timer-display").textContent === mixedTime, "mixed position and timer restored");
    select("#bank-select", "unit");
    assert(response(unitQuestion) === "Unit draft", "unit draft restored");
    click("[data-session='16']");
    assert(doc.querySelector("#weekly-student-pdf-link").getAttribute("href").includes("unit-08-student"), "last unit link");
    select("#bank-select", "mixed");
    click("[data-session='24']");
    assert(doc.querySelector("#weekly-student-pdf-link").getAttribute("href").includes("week-12-student"), "last week link");
    click("[data-session='1']");

    for (const mode of ["single", "multiple"]) {
      const session = grade5Profile.sessions.find(s => questions(s).some(q => q.choiceMode === mode));
      click(`[data-session='${session.number}']`);
      const q = questions(session).find(q => q.choiceMode === mode);
      const inputs = [...form(q).querySelectorAll("input")];
      assert(inputs.every(input => input.type === (mode === "single" ? "radio" : "checkbox") && doc.querySelector(`label[for="${input.id}"]`)), `${mode} accessible controls`);
      submit(q);
      assert(!form(q).querySelector(".field-error").hidden, `${mode} empty answer error`);
      const correct = Array.isArray(q.answer) ? q.answer : [q.answer];
      for (const value of correct) form(q).querySelector(`input[value="${value}"]`).click();
      const chosen = response(q);
      await refresh();
      assert(response(q) === chosen, `${mode} draft reload`);
      submit(q);
      assert(card(q).querySelector(".feedback.correct"), `${mode} checked correctly`);
      select("#profile-select", "grade1");
      select("#profile-select", "grade5");
      assert(response(q) === chosen, `${mode} saved response restored`);
    }

    select("#profile-select", "grade1");
    assert(doc.querySelector("#session-heading").textContent === "Session 1", "profile position isolation");
    const grade1Draft = grade1Questions.find(q => !q.manual && !q.choices);
    const grade1ManualQuestion = grade1Questions.find(q => q.manual);
    type(grade1Draft, "Grade 1 draft");
    type(grade1ManualQuestion, "I checked the groups.");
    submit(grade1ManualQuestion);
    click("[data-view='parent']");
    assert(doc.querySelector("#access-dialog").open, "parent gated");
    doc.querySelector("#access-password").value = "invalid";
    doc.querySelector("#access-form").requestSubmit();
    assert(!doc.querySelector("#access-error").hidden, "wrong password rejected");
    doc.querySelector("#access-password").value = password();
    doc.querySelector("#access-form").requestSubmit();
    assert(!doc.querySelector("#parent-view").hidden, "parent unlocked");
    assert(doc.querySelector("#manual-review").textContent.includes("I checked the groups."), "manual notes visible");
    click(`[data-review-id="${grade1ManualQuestion.id}"]`);
    assert(state("grade1").manual[grade1ManualQuestion.id].reviewed, "manual review persisted");
    click("#show-not-sure-setting");
    const grade1Export = state("grade1");
    assert(grade1Export.version === 20 && grade1Export.settings.showNotSure, "current export settings");
    assert((await importState({ ...old, profileId: "grade1" })).textContent.includes("earlier curriculum"), "old import rejected");
    select("#profile-select", "grade5");
    assert(!doc.querySelector("#show-not-sure-setting").checked && !doc.querySelector("#manual-review").textContent.includes("I checked the groups."), "parent profile isolation");
    assert((await importState(grade1Export)).classList.contains("error"), "cross-profile import rejected");
    assert(!(await importState(state("grade5"))).classList.contains("error"), "current import accepted");
    select("#profile-select", "grade1");
    assert(!(await importState(grade1Export)).classList.contains("error"), "Grade 1 import accepted");
    click("[data-view='student']");
    assert(response(grade1Draft) === "Grade 1 draft", "draft import");
    card(grade1Draft).querySelector("[data-not-sure]").click();
    assert(card(grade1Draft).querySelector(".feedback.not-sure"), "not sure saved");
    type(grade1Draft, "Grade 1 revised draft");
    await refresh();
    assert(response(grade1Draft) === "Grade 1 revised draft" && card(grade1Draft).querySelector(".feedback.not-sure"), "draft and attempt reload independently");

    for (const width of [390, 320]) {
      frame.style.width = `${width}px`;
      await wait(50);
      assert(doc.documentElement.scrollWidth <= win.innerWidth + 1, `${width}px no horizontal overflow`);
      assert(parseFloat(win.getComputedStyle(doc.querySelector(".question-card h2")).fontSize) <= 18.5, `${width}px compact question text`);
    }
    frame.style.width = "780px";
    doc.documentElement.style.fontSize = "200%";
    await wait(50);
    assert(doc.documentElement.scrollWidth <= win.innerWidth + 1, "200% text no overflow");
    doc.documentElement.style.fontSize = "";
    frame.style.width = "390px";
    unlock();
    assert(doc.documentElement.scrollWidth <= win.innerWidth + 1, "parent mobile width");
    click("[data-view='student']");
    type(grade1Draft, "-999999");
    submit(grade1Draft);
    click("#lock-parent");
    assert(doc.querySelector("#parent-view").hidden && !doc.querySelector("[data-parent-pdf]"), "parent locked");
    click("[data-show-solution]");
    assert(doc.querySelector("#access-dialog").open, "solution gated");
    click("#cancel-access");
    assert(!doc.querySelector("#access-dialog").open, "access canceled");

    for (const profile of [grade5Profile, grade1Profile]) {
      const promise = loaded(sampleFrame);
      sampleFrame.src = `../sample-session.html?profile=${profile.id}`;
      await promise;
      const sample = sampleFrame.contentDocument;
      assert(sample.querySelectorAll("[data-question-id]").length === 30, "sample count");
      assert(parseFloat(sampleFrame.contentWindow.getComputedStyle(sample.querySelector("[data-question-id] h3")).fontSize) <= 18.5, "compact sample question text");
      assert(sample.querySelector("[data-question-id]").dataset.questionId === questions(profile.sessions[0])[0].id, "sample profile");
      assert(sample.querySelectorAll(".answer-choices").length === questions(profile.sessions[0]).filter(q => q.choices).length, "sample choices rendered");
      for (const question of questions(profile.sessions[0]).filter(q => q.visual?.type === "modelSvg")) {
        const diagram = sample.querySelector(`[data-question-id="${question.id}"] .math-model`);
        assert(diagram?.querySelector("svg") && diagram.getAttribute("aria-label") === question.visual.alt, "sample model diagram rendered");
        assert(diagram.getBoundingClientRect().width > 0 && diagram.getBoundingClientRect().right <= sample.documentElement.clientWidth, "sample model fits page");
      }
    }
    unlock();
    select("#bank-select", "unit");
    const grade5SavedBeforeReset = win.localStorage.getItem("math-foundations-progress-v20-grade5");
    assert(grade5SavedBeforeReset !== null, "Grade 5 saved work exists before a Grade 1 reset");
    click("#reset-progress");
    doc.querySelector("#reset-dialog").close("reset");
    await wait(0);
    assert(doc.querySelector("#bank-select").value === "mixed", "reset returns to mixed");
    assert(!win.localStorage.getItem("math-foundations-progress-v20-grade1"), "reset clears current saved work");
    assert(win.localStorage.getItem("math-foundations-progress-v20-grade5") === grade5SavedBeforeReset, "reset preserves the other grade's saved work");

    win.MathParentAccess.unlock(win.sessionStorage, password());
    const printFrame = document.createElement("iframe");
    printFrame.style.cssText = "width:7.6in;height:1000px;border:0";
    document.body.appendChild(printFrame);
    let layouts = 0;
    for (const profile of ["grade5", "grade1"]) for (const edition of ["student", "parent"]) {
      for (const filter of ["", ...Array.from({ length: 12 }, (_, i) => `&week=${i + 1}`), ...Array.from({ length: 8 }, (_, i) => `&unit=${i + 1}`)]) {
        const promise = loaded(printFrame);
        printFrame.src = `../print-${edition}.html?profile=${profile}${filter}`;
        await promise;
        const print = printFrame.contentDocument;
        const pages = [...print.querySelectorAll(".print-page")];
        const label = `${profile}-${edition}${filter || "-full"}`;
        assert(print.documentElement.dataset.ready === "true" && pages.length, `${label} rendered`);
        for (const [index, page] of pages.entries()) {
          const footer = page.querySelector(".page-foot").getBoundingClientRect();
          const last = [...page.children].filter(el => !el.classList.contains("page-foot")).at(-1);
          const overflow = last.getBoundingClientRect().bottom - footer.top;
          assert(overflow <= 0, `${label} page ${index + 1}: ${overflow.toFixed(1)}px footer overlap`);
        }
        if (edition === "student") for (const q of print.querySelectorAll(".question.manual")) {
          assert(q.parentElement.querySelectorAll(".question").length === 1, `${label} dedicated explanation page`);
        }
        layouts++;
      }
    }
    assert(layouts === 84, "84 print layouts");
    printFrame.remove();
    document.body.dataset.result = "passed";
    document.body.textContent = "PASS: profiles, banks, choices, drafts, imports, parent access, samples, and 84 print layouts.";
  } catch (error) {
    document.body.dataset.result = "failed";
    document.body.textContent = `FAIL: ${error.stack}`;
  }
})();
