const test = require("node:test");
const assert = require("node:assert");
const catalog = require("../curriculum.js");
const tasks = require("../section-tasks.js");
const engine = require("../adaptive-engine.js");
const sixPlus = require("../math6plus-tasks.js");
const checker = require("../answer-checker.js");

const full = question => JSON.stringify([question.prompt, question.visual?.alt || "", question.visual?.svg || "", question.choices || []]);
const bankFor = grade => engine.createBank(grade, tasks, catalog.makeFastFact);

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function keyResponse(question) {
  const answer = question.answer;
  if (Array.isArray(answer)) return answer.join(", ");
  if (answer && typeof answer === "object") return `${answer.value} ${answer.unit}`;
  return String(answer);
}

function run(grade, ability, random) {
  const bank = bankFor(grade);
  const state = engine.startState(bank);
  const prompts = new Set();
  while (!state.finished) {
    const item = engine.pickNext(state, bank, random);
    assert.ok(item, "a question is always made");
    const key = `${item.question.prompt}|${item.question.visual?.alt || ""}`;
    assert.ok(!prompts.has(key), "no repeated question in one check");
    prompts.add(key);
    engine.recordAnswer(state, item, keyResponse(item.question), item.level <= ability, bank);
  }
  return { bank, state, summary: engine.summarize(state) };
}

for (const grade of engine.GRADES) {
  test(`Grade ${grade}: the check includes the chosen grade and its neighboring grades`, () => {
    const bank = bankFor(grade);
    const actual = [...new Set(bank.sections.map(slot => slot.grade))].sort((a, b) => a - b);
    // Grade 6 (Math 6+) is never added to a Grade 5 check.
    const expected = engine.GRADES.filter(value => Math.abs(value - grade) <= 1 && (value < 6 || grade === 6));
    assert.deepStrictEqual(actual, expected);
    assert.strictEqual(engine.startState(bank).grade, grade);
  });

  test(`Grade ${grade}: generated questions from every slot have a key that passes the checker`, () => {
    const bank = bankFor(grade);
    let seed = 1;
    for (const slot of [...bank.sections, ...bank.facts]) {
      for (let i = 0; i < 300; i++, seed += 7919) {
        const item = engine.makeQuestion(bank, slot, seed, i);
        if (item.question.answerType === "manual" || item.question.manual) continue;
        assert.ok(item.question.prompt, item.id);
        assert.ok(item.question.standard, `${item.id} has a standard`);
        assert.strictEqual(checker.checkAnswer(item.question, keyResponse(item.question)), true, `${item.id}: ${item.question.prompt}`);
        // iPhone number keypads have only digits (numeric) or digits and a point (decimal).
        const keypad = checker.inputAttributes(item.question).match(/inputmode="(\w+)"/)[1];
        if (keypad !== "text") assert.match(keyResponse(item.question), keypad === "numeric" ? /^\d+$/ : /^\d*\.?\d+$/, `${item.id}: ${item.question.prompt}`);
      }
    }
  });

  test(`Grade ${grade}: two checks get different questions`, () => {
    const first = run(grade, 6, seeded(11)).state.answers.map(answer => full(answer.question));
    const second = run(grade, 6, seeded(12)).state.answers.map(answer => full(answer.question));
    const shared = first.filter(prompt => second.includes(prompt)).length;
    assert.ok(shared < first.length / 3, `only ${shared} of ${first.length} questions shared`);
  });

  test(`Grade ${grade}: difficulty climbs, falls, and settles near ability`, () => {
    const random = seeded(99);
    const top = run(grade, 99, random);
    const range = top.bank.range;
    assert.strictEqual(top.summary.correct, top.summary.total);
    assert.ok(top.summary.theta >= range.max - 0.5);
    const bottom = run(grade, -99, random);
    assert.strictEqual(bottom.summary.correct, 0);
    assert.ok(bottom.summary.theta <= range.min + 0.5);
    const middle = Math.round((range.min + range.max) / 2);
    const mid = run(grade, middle, random);
    assert.ok(Math.abs(mid.summary.theta - middle) <= 1.5, `estimate ${mid.summary.theta} near ${middle}`);
    assert.ok(mid.summary.domains.length >= 3, "covers several math areas");
  });

  test(`Grade ${grade}: each answer keeps the exact question and response`, () => {
    const { state } = run(grade, 5, seeded(3));
    for (const answer of state.answers) {
      assert.ok(answer.question && answer.question.prompt && answer.question.answer !== undefined);
      assert.strictEqual(answer.response, keyResponse(answer.question));
    }
    const copy = JSON.parse(JSON.stringify(state));
    assert.deepStrictEqual(copy.answers[0].question, state.answers[0].question);
  });
}

test("a check limited to one unit makes different questions from that unit", () => {
  const unit = tasks.units.find(item => item.grade === 5);
  const bank = engine.createBank(5, tasks, catalog.makeFastFact, [engine.unitId(unit)]);
  assert.deepStrictEqual(bank.units, [engine.unitId(unit)]);
  const state = engine.startState(bank);
  const random = seeded(5);
  while (!state.finished) {
    const item = engine.pickNext(state, bank, random);
    assert.ok(item, "a question is always made");
    if (item.question.imSection) assert.strictEqual(item.question.imSection.unit, unit.unit);
    engine.recordAnswer(state, item, "x", false, bank);
  }
  assert.ok(state.answers.length >= engine.MIN_LENGTH && state.answers.length <= engine.TEST_LENGTH);
  assert.strictEqual(new Set(state.answers.map(answer => full(answer.question))).size, state.answers.length);
});

test("Grade 3 facts use the matching math standards", () => {
  const bank = bankFor(3);
  const standards = { addition: "3.NBT.A.2", subtraction: "3.NBT.A.2", multiplication: "3.OA.C.7", division: "3.OA.C.7" };
  const slots = bank.facts.filter(item => item.grade === 3);
  assert.strictEqual(slots.length, 4);
  for (const slot of slots) {
    assert.strictEqual(engine.makeQuestion(bank, slot, 123, 0).question.standard, standards[slot.operation]);
  }
});

test("model updates survive reload and restore an older paused check", () => {
  const bank = bankFor(1);
  const state = engine.startState(bank);
  const random = seeded(6);
  for (let index = 0; index < 12; index++) {
    const item = engine.pickNext(state, bank, random);
    engine.recordAnswer(state, item, "1", index % 3 !== 0, bank);
  }
  const copy = JSON.parse(JSON.stringify(state));
  delete copy.model;
  delete copy.posterior;
  delete copy.ability;
  copy.theta = 99;
  copy.stepSize = 0.5;
  engine.restoreState(copy, bank);
  assert.ok(Math.abs(copy.theta - state.theta) < 1e-10);
  assert.ok(Math.abs(copy.standardError - state.standardError) < 1e-10);
  assert.strictEqual(copy.stepSize, undefined);
  const item = engine.pickNext(state, bank, random);
  engine.recordAnswer(state, item, "1", true, bank);
  engine.recordAnswer(copy, item, "1", true, bank);
  assert.deepStrictEqual(copy.posterior, state.posterior);
});

test("a check never stops before 25 answers and always stops by 30", () => {
  const bank = bankFor(5);
  const state = engine.startState(bank);
  const random = seeded(22);
  while (!state.finished) {
    const item = engine.pickNext(state, bank, random);
    const before = state.ability;
    const correct = state.answers.length % 2 === 0;
    engine.recordAnswer(state, item, "1", correct, bank);
    assert.ok(correct ? state.ability > before : state.ability < before);
    if (state.answers.length < engine.MIN_LENGTH) assert.strictEqual(state.finished, false);
    assert.ok(state.answers.length <= engine.TEST_LENGTH);
  }
  assert.ok(Number.isFinite(state.standardError));
});

test("geometry questions in the adaptive check are generated, not picked from the practice list", () => {
  const unit = tasks.units.find(item => item.sections.some(section => section.task === "hierarchy"));
  const section = unit.sections.find(item => item.task === "hierarchy");
  const prompts = new Set();
  for (let seed = 1; seed <= 60; seed++) prompts.add(tasks.create(unit, section, seed * 104729, seed, "adaptive").prompt);
  assert.ok(prompts.size >= 30, `${prompts.size} different prompts`);
  const practice = tasks.create(unit, section, 5, 1, "mixed").prompt;
  assert.strictEqual(practice, tasks.create(unit, section, 5, 1, "mixed").prompt, "practice questions stay the same");
});

test("Math 6+ course has 8 units, 26 sections, and a standard for each section", () => {
  assert.strictEqual(sixPlus.units.length, 8);
  const sections = sixPlus.units.flatMap(unit => unit.sections);
  assert.strictEqual(sections.length, 26);
  assert.strictEqual(new Set(sections.map(section => section.id)).size, 26);
  for (const unit of sixPlus.units) {
    assert.strictEqual(unit.grade, 6);
    assert.match(engine.unitId(unit), /^M6P-U[1-8]$/);
    for (const section of unit.sections) {
      assert.match(section.standard, /^[67]\.(RP|NS|EE|G|SP)\./, section.id);
      assert.strictEqual(unit.topGrade >= Number(section.standard[0]), true, section.id);
    }
  }
  assert.ok(sections.some(section => section.standard.startsWith("7.")), "Grade 7 standard topics are included");
});

test("Grade 6 bank uses Math 6+ and Grade 5 units, with Grade 5 facts only", () => {
  const bank = bankFor(6);
  assert.ok(bank.units.includes("M6P-U1") && bank.units.includes("G5-U1"));
  assert.ok(bank.facts.length > 0 && bank.facts.every(slot => slot.grade === 5));
  assert.strictEqual(bank.range.max, 3 * 6 + 2, "Grade 7 standard topics reach Grade 7 difficulty");
  for (const grade of [1, 2, 3, 4, 5]) assert.ok(!bankFor(grade).units.some(id => id.startsWith("M6P")));
  const unit = sixPlus.units.find(item => item.unit === 7);
  const item = engine.makeQuestion(bank, { kind: "section", grade: 6, unit, section: unit.sections[1] }, 77, 1);
  assert.strictEqual(item.question.levelGrade, 7);
  assert.strictEqual(item.level, 3 * 6 + engine.step(item.question));
  assert.strictEqual(item.domain, "NS");
});

test("a Math 6+ only check has no fact slots and still makes questions", () => {
  const ids = sixPlus.units.map(engine.unitId);
  const bank = engine.createBank(6, tasks, catalog.makeFastFact, ids);
  assert.deepStrictEqual(bank.units, ids);
  assert.strictEqual(bank.facts.length, 0);
  const state = engine.startState(bank);
  const random = seeded(8);
  while (!state.finished) {
    const item = engine.pickNext(state, bank, random);
    assert.ok(item, "a question is always made");
    assert.ok(item.question.course, "every question comes from Math 6+");
    engine.recordAnswer(state, item, keyResponse(item.question), true, bank);
  }
  const mixed = engine.createBank(6, tasks, catalog.makeFastFact, ["M6P-U2", "G5-U1"]);
  assert.deepStrictEqual(mixed.units.sort(), ["G5-U1", "M6P-U2"]);
});
