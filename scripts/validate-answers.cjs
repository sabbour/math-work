"use strict";

const assert = require("node:assert");
const { checkAnswer } = require("../answer-checker.js");

assert.equal(checkAnswer({ answerType: "integer", answer: 1234 }, "1,234"), true);
assert.equal(checkAnswer({ answerType: "decimal", answer: 0.6 }, "0.60"), true);
assert.equal(checkAnswer({ answerType: "fraction", answer: "1/2" }, "2/4"), true);
assert.equal(checkAnswer({ answerType: "fraction", answer: "1/2", requireSimplest: true }, "2/4"), false);
assert.equal(checkAnswer({ answerType: "fraction", answer: "1/2", requireSimplest: true }, "1/2"), true);
assert.equal(checkAnswer({ answerType: "fraction", answer: "1/2", requiredDenominator: 4 }, "2/4"), true);
assert.equal(checkAnswer({ answerType: "fraction", answer: "1/2", requiredDenominator: 4 }, "1/2"), false);
assert.equal(checkAnswer({ answerType: "fraction", answer: "1/2", requiredDenominator: 4 }, "0.5"), false);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 300, unit: "cm" } }, "300 centimeters"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 45, unit: "min" } }, "45 minutes"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 75, unit: "cents" } }, "75 cents"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 35, unit: "cents" } }, "35¢"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 30, unit: "degrees" } }, "30°"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 20, unit: "m^2" } }, "20 square meters"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 20, unit: "m²" } }, "20 m2"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 20, unit: "m2" } }, "20 m^2"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 20, unit: "square meters" } }, "20 m²"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 20, unit: "m^2" } }, "20 m3"), false);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 12, unit: "m^3" } }, "12 cubic meters"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 12, unit: "m³" } }, "12 m3"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 12, unit: "cubic meters" } }, "12 m^3"), true);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 12, unit: "m3" } }, "12 m2"), false);
assert.equal(checkAnswer({ answerType: "multipart", answer: [12, 3] }, "12, remainder 3"), true);
assert.equal(checkAnswer({ answerType: "multipart", answer: [12, 3] }, "12, 4"), false);
assert.equal(checkAnswer({ answerType: "unit", answer: { value: 24, unit: "cubic units" } }, "24 cubic units"), true);
assert.equal(checkAnswer({ answerType: "multipart", answer: [4, 3] }, "(4, 3)"), true);
assert.equal(checkAnswer({ answerType: "text", answer: ["square", "the square"] }, "The square"), true);
assert.equal(checkAnswer({ answerType: "text", answer: "circle" }, "triangle"), false);
const selected = { answerType: "letter-set", answer: ["A", "C"] };
for (const response of ["A,C", "C A", "C and A", "AC", "ca"]) assert.equal(checkAnswer(selected, response), true);
for (const response of ["A", "B,C", "A,B,C", "A,A,C", "A,C,C", "A;C", "A and E"]) assert.equal(checkAnswer(selected, response), false);

console.log({ answerChecks: 40, simplestFractionRule: "passed", requiredDenominatorRule: "passed", unitAliasRule: "passed", dimensionRule: "passed", textAnswerRule: "passed", letterSetRule: "passed" });
