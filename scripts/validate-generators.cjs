"use strict";

const assert = require("node:assert/strict");
const catalog = require("../curriculum.js");
const tasks = require("../section-tasks.js");
const engine = require("../adaptive-engine.js");
const checker = require("../answer-checker.js");

const banned = /\b(?:should|would|could|might|may|however|therefore|basically|simply|obviously|seamless|robust|comprehensive|leverage|delve|utilize)\b/i;
const contractions = /\b(?:it|you|we|they|he|she|that|there|what|who|do|does|did|is|are|was|were|can|will|has|have|had|must|let)['’](?:s|re|ve|d|ll|t|m)\b/i;
const filler = /\b(?:in order to|at this point in time|it is important to note|as a matter of fact)\b/i;
const response = q => Array.isArray(q.answer) ? q.answer.join(", ")
  : q.answer && typeof q.answer === "object" ? `${q.answer.value} ${q.answer.unit}` : String(q.answer);

function checkNumber(value, integer, label, signed = false) {
  assert.ok(Number.isFinite(value) && (signed || value >= 0), label);
  if (integer) assert.ok(Number.isInteger(value), label);
}

function checkQuestion(q) {
  const label = `${q.id}: ${q.prompt}`;
  if (q.manual || q.answerType === "manual") return;
  assert.equal(checker.checkAnswer(q, response(q)), true, label);
  // Math 6+ (Grade 6) covers negative numbers, so its answers may be signed.
  const signed = Boolean(q.course);
  if (typeof q.answer === "number") checkNumber(q.answer, q.answerType === "integer", label, signed);
  if (q.answerType === "multipart") q.answer.forEach(value => checkNumber(value, !signed, label, signed));
  if (q.answerType === "fraction") {
    assert.match(q.answer, signed ? /^-?\d+\/[1-9]\d*$/ : /^\d+\/[1-9]\d*$/, label);
    const [numerator, denominator] = q.answer.split("/").map(Number);
    checkNumber(numerator, true, label, signed);
    checkNumber(denominator, true, label);
    assert.ok(denominator > 0, label);
  }
  if (q.choices) assert.equal(new Set(q.choices.map(item => item.label)).size, q.choices.length, label);
  if (q.visual) assert.doesNotMatch(q.visual.svg || "", /NaN|Infinity|undefined/, label);
  for (const value of [q.prompt, q.hint, q.solution, ...(q.choices || []).map(item => item.label)]) {
    assert.doesNotMatch(value, banned, label);
    assert.doesNotMatch(value, contractions, label);
    assert.doesNotMatch(value, filler, label);
    assert.ok(!value.includes(";"), label);
    for (const sentence of value.split(/(?<=[.!?])\s+/)) {
      assert.ok((sentence.match(/\S+/g) || []).length <= 20, `${label}: ${sentence}`);
    }
  }
}

let checked = 0;
let state = 20261111;
function random() {
  state = (state + 0x6D2B79F5) >>> 0;
  let value = Math.imul(state ^ state >>> 15, 1 | state);
  value = (value + Math.imul(value ^ value >>> 7, 61 | value)) ^ value;
  return ((value ^ value >>> 14) >>> 0) / 4294967296;
}
for (const grade of engine.GRADES) {
  const bank = engine.createBank(grade, tasks, catalog.makeFastFact);
  const rows = [];
  for (const slot of [...bank.sections, ...bank.facts]) {
    const label = slot.kind === "fact" ? `fact ${slot.grade} ${slot.operation}` : slot.section.id;
    const distinct = new Set();
    for (let i = 0; i < 400; i++) {
      const seed = Math.floor(random() * 4294967296) >>> 0;
      const form = Math.floor(random() * 16);
      const practice = slot.kind === "section" && slot.grade !== 3 && !slot.unit.provider && i < 300
        ? ["mixed", "unit"].map(kind => JSON.stringify(tasks.create(slot.unit, slot.section, seed, form, kind))) : null;
      const q = engine.makeQuestion(bank, slot, seed, form).question;
      if (i < 300) {
        checkQuestion(q);
        checked++;
        if (practice) assert.deepEqual(["mixed", "unit"].map(kind => JSON.stringify(tasks.create(slot.unit, slot.section, seed, form, kind))), practice, label);
      }
      distinct.add(`${q.prompt}|${q.visual?.alt || ""}|${(q.visual?.svg || "").length}|${JSON.stringify(q.choices || "")}`);
    }
    assert.ok(distinct.size >= 150, `${label}: only ${distinct.size} distinct questions`);
    rows.push([label, distinct.size]);
  }
  rows.sort((a, b) => a[1] - b[1]);
  console.log(`Grade ${grade}: every slot has at least ${rows[0][1]}/400 distinct questions (${rows[0][0]}).`);
}
console.log(`${checked} generated answer keys, numeric types, choices, visuals, and language checks passed.`);
