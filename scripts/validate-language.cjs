"use strict";

const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const catalog = require("../curriculum.js");

const root = path.join(__dirname, "..");
const bannedWords = /\b(?:should|would|could|might|may|however|therefore|basically|simply|obviously|seamless|robust|comprehensive|leverage|delve|utilize)\b/i;
const contractions = /\b(?:it|you|we|they|he|she|that|there|what|who|do|does|did|is|are|was|were|can|will|has|have|had|must|let)['’](?:s|re|ve|d|ll|t|m)\b/i;
const filler = /\b(?:in order to|at this point in time|it is important to note|as a matter of fact)\b/i;

function sentences(text) {
  return String(text).replace(/https?:\/\/\S+/g, "URL").split(/(?<=[.!?])\s+/).filter(Boolean);
}

function validateText(label, text, limit) {
  assert.doesNotMatch(text, bannedWords, `${label} contains a banned modal or filler word.`);
  assert.doesNotMatch(text, contractions, `${label} contains a contraction.`);
  assert.doesNotMatch(text, filler, `${label} contains vague filler.`);
  assert.ok(!text.includes(";"), `${label} contains a semicolon.`);
  for (const sentence of sentences(text)) {
    const words = sentence.match(/\S+/g) || [];
    assert.ok(words.length <= limit, `${label} has ${words.length} words: ${sentence}`);
  }
}

const questions = catalog.profileOrder.flatMap(profileId => {
  const data = catalog.profiles[profileId];
  return [...[...data.sessions, ...data.unitSessions].flatMap(session => [...session.core, ...session.additional, ...session.fastFacts]), ...data.repairs];
});

for (const question of questions) {
  validateText(`${question.id} prompt`, question.prompt, 20);
  validateText(`${question.id} hint`, question.hint, 20);
  validateText(`${question.id} solution`, question.solution, 25);
  validateText(`${question.id} acceptable answers`, question.acceptableAlternatives, 25);
  validateText(`${question.id} common error`, question.likelyMisconception, 25);
  validateText(`${question.id} next step`, question.followUp, 25);
  for (const choice of question.choices || []) validateText(`${question.id} choice ${choice.value}`, choice.label, 20);
  for (const [index, item] of (question.rubric || []).entries()) validateText(`${question.id} rubric ${index + 1}`, item, 25);
}

for (const profileId of catalog.profileOrder) {
  for (const [skill, item] of Object.entries(catalog.profiles[profileId].skillGuidance)) {
    validateText(`${profileId} ${skill} guidance`, item.guidance, 20);
    validateText(`${profileId} ${skill} common error`, item.misconception, 25);
    validateText(`${profileId} ${skill} next step`, item.followUp, 20);
  }
}

function visibleHtmlText(file) {
  const source = fs.readFileSync(path.join(root, file), "utf8")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "");
  return [...source.matchAll(/>([^<>]+)</g)].map(match => match[1].trim()).filter(Boolean);
}

function sourceText(file, source) {
  const values = [
    ...source.matchAll(/"((?:\\.|[^"\\])*)"/g),
    ...source.matchAll(/`([^`]*)`/gs)
  ].map(match => match[1].replace(/\$\{[^}]*\}/g, "VALUE"));
  let count = 0;
  for (const value of values) {
    const parts = value.includes("<")
      ? [...value.matchAll(/>([^<>]+)</g)].map(match => match[1])
      : [value];
    for (let text of parts) {
      text = text.replace(/&[a-z]+;/gi, "").replace(/\s+/g, " ").trim();
      if (!/[A-Za-z]{2}\s+[A-Za-z]{2}/.test(text)) continue;
      if (/^(?:data-|aria-|math-foundations-|application\/|https?:|The file does not contain Math Foundations progress\.)/.test(text)) {
        if (!text.startsWith("The file")) continue;
      }
      validateText(`${file} source text ${count += 1}`, text, 25);
    }
  }
}

for (const file of ["index.html", "practice-sessions.html", "sample-session.html", "print-student.html", "print-parent.html"]) {
  for (const [index, text] of visibleHtmlText(file).entries()) validateText(`${file} text ${index + 1}`, text, 25);
}

for (const file of ["README.md", "PRODUCT.md"]) {
  const source = fs.readFileSync(path.join(root, file), "utf8")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]+`/g, "CODE")
    .replace(/^#+\s+/gm, "")
    .replace(/^[-*]\s+/gm, "");
  for (const [index, paragraph] of source.split(/\n+/).map(text => text.trim()).filter(Boolean).entries()) {
    validateText(`${file} paragraph ${index + 1}`, paragraph, 25);
  }
}

const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");
const printSource = fs.readFileSync(path.join(root, "print.js"), "utf8");
const sampleSource = fs.readFileSync(path.join(root, "sample-session.html"), "utf8");
const combinedSource = `${appSource}\n${printSource}\n${sampleSource}`;
sourceText("app.js", appSource);
sourceText("print.js", printSource);
sourceText("sample-session.html", [...sampleSource.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(match => match[1]).join("\n"));
assert.doesNotMatch(combinedSource, /(?:Check answer|Check repair answer|Recommendation:|Follow-up:|Watch for:|Likely misconception:|Accept:)/i, "UI terms must stay consistent.");
assert.match(combinedSource, /Submit answer/, "The app must use Submit answer.");
assert.match(combinedSource, /Worked solution/, "The app and PDFs must use Worked solution.");
assert.match(combinedSource, /Common error/, "The parent text must use Common error.");
assert.match(combinedSource, /Next practice/, "The parent text must use Next practice.");

console.log(JSON.stringify({
  generatedQuestions: questions.length,
  checkedQuestionFields: questions.length * 6,
  checkedGuidanceSets: catalog.profileOrder.reduce((total, profileId) => total + Object.keys(catalog.profiles[profileId].skillGuidance).length, 0),
  staticFiles: 6,
  sentenceLimits: { student: 20, descriptive: 25 },
  bannedLanguage: "none"
}, null, 2));
