"use strict";
const assert = require("node:assert/strict");
const catalog = require("../curriculum.js");
const { checkAnswer } = require("../answer-checker.js");
const inventory = require("../coverage/im-source-sections.json");
const { calculationKey } = require("../section-tasks.js");
const questionsFor = session => [...session.core, ...session.additional, ...session.fastFacts];
const canonical = q => q.answerType === "unit" ? `${q.answer.value} ${q.answer.unit}`
  : q.answerType === "text" && Array.isArray(q.answer) ? q.answer[0]
  : Array.isArray(q.answer) ? q.answer.join(",") : String(q.answer);
const ids = new Set();
const coverage = {};
const sum = { family: "add20:equation:result:model", prompt: "Amir adds 6 + 7." };
assert.equal(calculationKey(sum), calculationKey({ ...sum, prompt: "Zoe adds 7 + 6. Explain your reasoning and check your result." }));
assert.notEqual(calculationKey(sum), calculationKey({ ...sum, prompt: "Amir adds 6 + 8." }));

for (const profileId of catalog.profileOrder) {
  const data = catalog.profiles[profileId];
  const mainGrade = profileId === "grade1" ? 1 : 5;
  const gradeCounts = profileId === "grade1" ? { 1: 648, 2: 72 } : { 4: 144, 5: 576 };
  const expectedPrefix = profileId === "grade1" ? "G1P" : "G5P";
  assert.equal(data.id, profileId);
  assert.equal(data.name, profileId === "grade1" ? "Grade 1 practice" : "Grade 5 practice");
  assert.equal(data.generation.idPrefix, expectedPrefix);
  assert.equal(data.version, "7.1.0");
  assert.equal(data.sessions.length, 24);
  assert.equal(data.unitSessions.length, 16);
  assert.equal(data.repairs.length, 32);
  assert.equal(data.weeks.length, 12);
  const mixed = data.sessions.flatMap(questionsFor);
  const mixedCalculations = new Set(mixed.map(calculationKey));
  for (const question of data.unitSessions.flatMap(questionsFor)) {
    assert.ok(!mixedCalculations.has(calculationKey(question)), `${question.id} repeats a mixed-bank calculation`);
  }
  assert.equal(mixed.length, 720);
  for (const [grade, count] of Object.entries(gradeCounts)) {
    assert.equal(mixed.filter(q => q.grade === Number(grade)).length, count);
  }
  for (let week = 1; week <= 12; week++) assert.equal(data.sessions.filter(s => s.week === week).length, 2);
  for (const session of [...data.sessions, ...data.unitSessions]) {
    const questions = questionsFor(session);
    assert.equal(questions.length, session.bank === "unit" ? 15 : 30, session.id);
    assert.equal(questions.filter(q => q.manual).length, 1, `${session.id} explanation`);
    assert.equal(session.fastFacts.length, session.bank === "unit" ? 0 : 8);
    const fingerprints = questions.filter(q => q.section !== "fastFacts").map(q => q.prompt + JSON.stringify(q.visual || null));
    assert.equal(new Set(fingerprints).size, fingerprints.length, `${session.id} repeated problem`);
    if (session.bank === "unit") {
      assert.equal(session.week, null);
      assert.ok(questions.every(q => q.grade === mainGrade && q.imSection.unit === session.unit));
      const unit = data.units.find(u => u.unit === session.unit);
      for (const section of unit.sections) assert.ok(questions.some(q => q.imSection.id === section.id), `${session.id} missing ${section.id}`);
    }
  }
  for (const q of [...mixed, ...data.unitSessions.flatMap(questionsFor), ...data.repairs]) {
    assert.ok(q.id.startsWith(`${expectedPrefix}-`), `${q.id} profile prefix`);
    assert.ok(!ids.has(q.id), `duplicate ID ${q.id}`);
    ids.add(q.id);
    assert.ok(Object.hasOwn(gradeCounts, q.grade), `${q.id} unassigned grade`);
    assert.ok(data.standards[q.standard], `${q.id} standard`);
    for (const field of ["prompt", "hint", "solution", "family", "skill", "representation", "reasoningAction"]) assert.ok(q[field], `${q.id} ${field}`);
    if (!q.manual) assert.ok(checkAnswer(q, canonical(q)), `${q.id} rejects canonical ${canonical(q)}`);
    assert.doesNotMatch(q.prompt, /Choose ONE incorrect statement|Enter (?:the )?letter/i);
    if (q.choices) {
      assert.ok(q.choices.length >= 2 && q.choices.length <= 4);
      assert.equal(new Set(q.choices.map(c => c.value)).size, q.choices.length);
      const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
      assert.ok(answers.every(a => q.choices.some(c => c.value === a)));
      assert.equal(q.answerType, q.choiceMode === "multiple" ? "letter-set" : "text");
      assert.equal(q.choiceMode, answers.length > 1 ? "multiple" : "single");
    }
    if (q.visual) {
      assert.ok(q.visual.alt, `${q.id} visual alternative`);
      assert.match(q.visual.svg, /^<svg\b/);
      assert.doesNotMatch(q.visual.svg, /NaN|undefined|Infinity|<script|onload=/);
      if (q.visual.kind === "coordinateGrid") {
        for (const point of q.visual.svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)) {
          assert.ok(Number(point[1]) >= 90 && Number(point[1]) <= 290 && Number(point[2]) >= 20 && Number(point[2]) <= 220, `${q.id} point outside grid`);
        }
      }
      if (q.visual.kind === "array") {
        for (const rectangle of q.visual.svg.matchAll(/<rect\b[^>]*width="([^"]+)"[^>]*height="([^"]+)"/g)) {
          assert.equal(rectangle[1], rectangle[2], `${q.id} square tiles must render square`);
        }
        if (q.grade === 1 && q.bank === "unit") {
          const family = q.family.split(":")[0];
          if (["addNoCarry", "addCarryOne", "addCarryTwo"].includes(family)) {
            const operands = q.prompt.match(/adds (\d+) \+ (\d+)|has (\d+) pencils and gets (\d+)/);
            assert.ok(operands, `${q.id} addition operands`);
            const [a, b] = operands.slice(1).filter(Boolean).map(Number);
            assert.ok(a + b <= 100, `${q.id} addition within 100`);
            assert.equal(a % 10 + b % 10 >= 10, family !== "addNoCarry", `${q.id} regrouping matches section`);
          }
          if (family === "tens") {
            assert.ok([...q.prompt.matchAll(/\d+/g)].every(match => Number(match[0]) <= 99), `${q.id} quantities within 99`);
          }
          if (family === "lengthUnits" || family === "count120") {
            assert.ok(Number(q.answer) <= 120 || q.manual, `${q.id} within 120`);
          }
        }
        if (q.representation === "area-tiles") {
          const tileArea = q.prompt.match(/each have area (1\/\d+) square meter/);
          assert.ok(tileArea, `${q.id} fractional tile area`);
          assert.ok(q.visual.alt.includes(`${tileArea[1]} square meter`), `${q.id} tile area alternative`);
        }
      }
    }
    if (q.imSection) {
      const meta = q.imSection;
      const source = inventory.find(u => u.grade === q.grade && u.unit === meta.unit);
      assert.ok(source, `${q.id} unknown source unit`);
      assert.equal(source.sections.find(s => s.letter === meta.letter)?.title, meta.title);
      assert.equal(source.url, meta.url);
      (coverage[meta.id] ||= []).push(q.id);
    } else assert.equal(q.section, "fastFacts", `${q.id} missing section mapping`);
    if (profileId === "grade1") assert.doesNotMatch(q.prompt, /\bdraw\b/i);
  }
  for (const unit of data.coverageUnits) for (const section of unit.sections) {
    assert.ok(mixed.some(q => q.imSection?.id === section.id), `mixed bank missing ${section.id}`);
  }
}
assert.equal(ids.size, 1984);
assert.equal(Object.keys(coverage).length, inventory.reduce((sum, u) => sum + u.sections.length, 0));
console.log(`Validated ${ids.size} questions, exact grade quotas, 80 sessions, and ${Object.keys(coverage).length} named sections.`);
