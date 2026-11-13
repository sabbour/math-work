const test = require("node:test");
const assert = require("node:assert/strict");
const profiles = require("../api/profiles");
const results = require("../api/results");
const validation = require("../api/shared/validation");
const engine = require("../adaptive-engine");
const tasks = require("../section-tasks");
const catalog = require("../curriculum");
const cogat = require("../cogat-items");

function arabicCheck() {
  const questions = [];
  for (const strand of ["reading", "vocabulary", "comprehension", "grammar"]) {
    const count = strand === "comprehension" ? 5 : 5;
    for (let item = 0; item < count; item++) {
      const index = questions.length;
      const group = index === 10 || index === 11 ? ["ar-g1-comp-p01", index - 10]
        : index >= 12 && index <= 14 ? ["ar-g1-comp-p09", index - 12] : null;
      const id = `ar-q${String(index + 1).padStart(2, "0")}`;
      const choices = [
        { id: `${id}-c1`, text: "قَلَمٌ" },
        { id: `${id}-c2`, text: "كِتَابٌ" }
      ];
      questions.push({
        id, revision: 1, strand, type: `${strand}-choice`, difficultyBand: "middle",
        groupId: group?.[0] || null, questionOrder: group?.[1] ?? null,
        prompt: "اِخْتَرِ الْإِجَابَةَ الصَّحِيحَةَ.",
        choices, correctChoiceId: choices[0].id,
        explanation: "هَذِهِ إِجَابَةٌ صَحِيحَةٌ.",
        selectedChoiceId: choices[0].id, firstChoiceId: choices[0].id, correct: true
      });
    }
  }
  const passages = [
    { groupId: "ar-g1-comp-p01", text: "قَرَأَ عُمَرُ كِتَابًا.", difficultyBand: "easier", questionIds: ["ar-q11", "ar-q12"] },
    { groupId: "ar-g1-comp-p09", text: "ذَهَبَتْ مَرْيَمُ إِلَى الْمَكْتَبَةِ.", difficultyBand: "middle", questionIds: ["ar-q13", "ar-q14", "ar-q15"] }
  ];
  const bandsByStrand = Object.fromEntries(["reading", "vocabulary", "comprehension", "grammar"].map(strand => [
    strand, { easier: 0, middle: 5, harder: 0 }
  ]));
  return {
    id: "arabic-check", grade: 1, mode: "fixed", formIndex: 0,
    contentVersion: "ar-eg-2025-26-v1.0.0", modelVersion: "shakkelha-test",
    policyVersion: "arabic-fixed-v1", seed: 1, startedAt: 1, finishedAt: 2,
    total: 20, right: 20, questions, passages,
    groupFeedback: [
      { groupId: "ar-g1-comp-p01", right: 2, total: 2 },
      { groupId: "ar-g1-comp-p09", right: 3, total: 3 }
    ],
    bandsByStrand
  };
}

function arabicCurrent(result = arabicCheck()) {
  return {
    schemaVersion: 1, id: "arabic-current", grade: result.grade, mode: result.mode,
    formIndex: result.formIndex, seed: result.seed, contentVersion: result.contentVersion,
    modelVersion: result.modelVersion, startedAt: result.startedAt, currentIndex: 0,
    selectedChoiceId: null, finished: false,
    questions: result.questions.map(({ selectedChoiceId, firstChoiceId, correct, ...question }) => question),
    passages: result.passages, answers: Array(20).fill(null), groupFeedback: []
  };
}

function mathCheck(grade = 3) {
  const bank = engine.createBank(grade, tasks, catalog.makeFastFact);
  const state = engine.startState(bank, 1);
  state.units = bank.units;
  const item = engine.makeQuestion(bank, bank.sections[0], 123, 0);
  engine.recordAnswer(state, item, String(item.question.answer), true, bank);
  state.finishedAt = 2;
  return { id: "math-check", summary: engine.summarize(state), answers: state.answers, units: state.units };
}

function cogatRun(level = 9, length = "real") {
  return {
    id: "cogat-check", level, battery: "full", length, timed: cogat.timed(level),
    startedAt: 1, part: 0, at: 0, phase: "intro",
    parts: cogat.makeCheck(level, "full", 123, length).map(part => ({
      ...part, left: part.seconds, timedOut: false,
      answers: part.questions.map(() => null), tries: part.practice.map(() => null)
    }))
  };
}

function finishCogat(run) {
  const { startedAt, part, at, phase, ...result } = run;
  result.parts = result.parts.map(({ practice, tries, ...value }) => value);
  result.summary = { startedAt, finishedAt: 2, right: 0, total: result.parts.reduce((sum, p) => sum + p.questions.length, 0) };
  return result;
}

test("a CogAT check in progress keeps its practice check, and older bead questions still save", () => {
  const run = cogatRun(7, "short");
  run.phase = "practice";
  run.parts[0].tries[0] = 0;
  run.parts[0].checkedAt = 0;
  assert.ok(validation.profileData({ "cogat-current": { v: run, at: 2 } }));
  run.parts[0].checkedAt = null;
  assert.ok(validation.profileData({ "cogat-current": { v: run, at: 2 } }));
  run.parts[0].checkedAt = "0";
  assert.ok(!validation.profileData({ "cogat-current": { v: run, at: 2 } }));

  const result = finishCogat(cogatRun(7, "short"));
  const beads = b => ({ t: "beads", b });
  const part = result.parts.find(p => p.kind === "number-series");
  part.questions[0] = {
    ...part.questions[0],
    stem: beads([{ sh: "circle", fill: "white" }, { sh: "star", fill: "gray" }, { sh: "circle", fill: "white" }]),
    choices: [beads([{ sh: "star", fill: "gray" }]), beads([{ sh: "circle", fill: "black" }]), beads([{ sh: "square", fill: "white" }])],
    answer: 0
  };
  part.answers[0] = null;
  assert.ok(validation.cogatResult(result));
  assert.ok(validation.profileData({ "cogat-history": { v: [result], at: 2 } }));
  part.questions[0].stem = beads([{ sh: "circle", fill: "white", extra: 1 }]);
  assert.ok(!validation.cogatResult(result));
});

test("saved Math states accept questions from every grade, section, fact type, and task form", () => {
  for (const grade of engine.GRADES) {
    const bank = engine.createBank(grade, tasks, catalog.makeFastFact);
    const state = engine.startState(bank, 1);
    state.units = bank.units;
    state.draft = "2/3";
    for (const slot of [...bank.sections, ...bank.facts]) {
      for (let form = 0; form < 16; form++) {
        state.current = engine.makeQuestion(bank, slot, form * 7919 + 1, form);
        assert.ok(validation.profileData({ [`grade${grade}-current`]: { v: state, at: 2 } }), `${grade} ${slot.section?.id || slot.operation} form ${form}`);
      }
    }
    const result = mathCheck(grade);
    assert.ok(validation.mathResult(result));
    assert.ok(validation.profileData({
      [`grade${grade}-history`]: { v: Array(20).fill(result), at: 2 },
      [`grade${grade}-units`]: { v: bank.units, at: 2 }
    }));
  }
});

test("all CogAT levels and lengths accept full runs, results, and profile history", () => {
  for (const level of cogat.LEVELS) {
    for (const length of ["short", "real"]) {
      const current = cogatRun(level, length);
      current.spoken = ["Choose an answer."];
      const result = finishCogat(current);
      delete result.spoken;
      assert.ok(validation.profileData({ "cogat-current": { v: current, at: 2 } }), `${level} ${length} run`);
      assert.ok(validation.cogatResult(result), `${level} ${length} result`);
      assert.ok(validation.profileData({ "cogat-history": { v: Array(20).fill(result), at: 2 } }));
    }
  }
  const score = { id: "a", at: 2, right: 1, total: 2, label: "Grade 3" };
  assert.ok(validation.profileData({
    "math-scores": { v: Array(1000).fill(score), at: 2 },
    "cogat-scores": { v: [], at: 2 }, "cogat-current": { v: null, at: 2 },
    "grade6-current": { v: null, at: 2 }, "grade1-units": { v: [], at: 2 }
  }));
});

test("Arabic fixed checks, deduplicated passages, history, and compact scores use strict profile schemas", () => {
  const result = arabicCheck();
  const current = arabicCurrent(result);
  const score = {
    id: result.id, at: result.finishedAt, right: result.right, total: result.total,
    label: "Grade 1 · Fixed", grade: 1, mode: "fixed",
    contentVersion: result.contentVersion, policyVersion: result.policyVersion,
    bandsByStrand: result.bandsByStrand
  };
  assert.ok(validation.arabicResult(result));
  assert.ok(validation.profileData({
    "arabic-current": { v: current, at: 1 },
    "arabic-history": { v: [result], at: 2 },
    "arabic-scores": { v: [score], at: 2 }
  }));
  const invalidGrade = structuredClone(result);
  invalidGrade.grade = 3;
  assert.ok(!validation.arabicResult(invalidGrade));
  const duplicateGroup = structuredClone(result);
  duplicateGroup.passages[0].questionIds.push(duplicateGroup.passages[0].questionIds[0]);
  assert.ok(!validation.arabicResult(duplicateGroup));
  const wrongStrand = structuredClone(result);
  wrongStrand.questions[0].strand = "grammar";
  assert.ok(!validation.arabicResult(wrongStrand));
  const wrongBands = structuredClone(result);
  wrongBands.bandsByStrand.reading = { easier: 1, middle: 4, harder: 0 };
  assert.ok(!validation.arabicResult(wrongBands));
  const badScore = { ...score, grade: 3 };
  assert.ok(!validation.profileData({ "arabic-scores": { v: [badScore], at: 2 } }));
  assert.ok(!validation.profileData({ "arabic-current": { v: { ...current, unexpected: true }, at: 1 } }));
});

test("profile creation and updates reject unexpected fields, types, and excessive values without writing", async () => {
  let writes = 0;
  const store = { read: async () => ({ text: '{"name":"Ana","data":{}}', etag: '"1"' }), write: async () => { writes++; return '"2"'; } };
  const wrapped = v => ({ "grade3-history": { v: [v], at: 2 } });
  const good = mathCheck();
  const extra = structuredClone(good);
  extra.answers[0].question.generated.payload = "a".repeat(100);
  const longResponse = structuredClone(good);
  longResponse.answers[0].response = "a".repeat(257);
  const longSvg = structuredClone(good);
  longSvg.answers[0].question.visual.svg = "a".repeat(16385);
  const wrongType = structuredClone(good);
  wrongType.answers[0].response = { payload: "anything" };
  const invalid = [
    { payload: { v: "a".repeat(1000), at: 2 } }, wrapped(extra), wrapped(longResponse), wrapped(longSvg), wrapped(wrongType),
    { "grade3-history": { v: Array(21).fill(good), at: 2 } },
    { "grade3-units": { v: ["not-a-unit"], at: 2 } },
    { "grade3-current": { v: {}, at: 2 } },
    { "grade3-current": { v: null, at: "later" } },
    { "grade3-current": { v: null, at: 2, payload: "anything" } },
    JSON.parse('{"__proto__":{"v":null,"at":2}}'),
    { "math-scores": { v: [{ id: "a", at: 2, right: 3, total: 2, label: "Grade 3" }], at: 2 } }
  ];
  for (const method of ["POST", "PUT"]) {
    for (const data of invalid) {
      const response = await profiles.handle({
        method, params: method === "PUT" ? { code: "ABC234" } : {}, headers: { "if-match": '"1"' },
        rawBody: JSON.stringify({ name: "Ana", data })
      }, store);
      assert.equal(response.status, 400);
    }
  }
  assert.equal(writes, 0);
});

test("shared results reject nested payloads, wrong types, excessive lists, and long text without creating files", async () => {
  const store = { create: async () => assert.fail("Invalid results must not be stored") };
  const math = mathCheck();
  const check = finishCogat(cogatRun());
  const cases = [];
  for (const app of ["math", "cogat"]) {
    const result = structuredClone(app === "math" ? math : check);
    result.summary.payload = "a".repeat(1000);
    cases.push({ app, grade: 3, result });
  }
  const arabic = arabicCheck();
  arabic.unexpected = "a".repeat(1000);
  cases.push({ app: "arabic", result: arabic });
  const mutate = change => {
    const result = structuredClone(check);
    change(result);
    cases.push({ app: "cogat", result });
  };
  mutate(result => { result.parts[0].questions[0].stem = { t: "text", s: "a".repeat(257) }; });
  mutate(result => { result.parts[0].questions[0].choices[0] = { t: "text", s: "text", payload: "anything" }; });
  mutate(result => { result.parts[0].questions[0].choices[0] = null; });
  mutate(result => { result.parts[0].answers[0] = "A"; });
  mutate(result => { result.parts[0].questions.push(...Array(25).fill(result.parts[0].questions[0])); });
  mutate(result => { result.parts[0].answers[0] = 5; });
  mutate(result => { result.level = 99; });
  for (const body of cases) {
    const response = await results.handle({ method: "POST", params: {}, rawBody: JSON.stringify(body) }, store);
    assert.equal(response.status, 400);
  }
});

test("valid generated shared results can be created and read back for all apps", async () => {
  const files = new Map();
  const store = {
    create: async (id, text) => { files.set(id, text); return true; },
    read: async id => files.get(id)
  };
  for (const body of [
    { app: "math", grade: 3, result: mathCheck() },
    { app: "cogat", result: finishCogat(cogatRun()) },
    { app: "arabic", result: arabicCheck() }
  ]) {
    const made = await results.handle({ method: "POST", params: {}, rawBody: JSON.stringify(body) }, store);
    assert.equal(made.status, 201, body.app);
    const read = await results.handle({ method: "GET", params: JSON.parse(made.body) }, store);
    assert.equal(read.status, 200);
    const saved = JSON.parse(read.body).result;
    assert.deepEqual(saved.answers || saved.parts || saved.questions, body.result.answers || body.result.parts || body.result.questions);
  }
});

test("the profile body limit counts UTF-8 bytes rather than characters", async () => {
  const rawBody = JSON.stringify({ name: "Ana", data: {}, unused: "\u00e9".repeat(2 * 1024 * 1024) });
  assert.ok(rawBody.length < 4 * 1024 * 1024);
  const response = await profiles.handle({ method: "POST", params: {}, rawBody }, { write: async () => assert.fail("Oversized data must not be stored") });
  assert.equal(response.status, 413);
});
