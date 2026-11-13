"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const BANK_PATH = path.join(ROOT, "content", "arabic", "arabic-bank-source.json");
const EXCEPTIONS_PATH = path.join(ROOT, "content", "arabic", "tashkeel-exceptions.json");
const STRANDS = ["reading", "vocabulary", "comprehension", "grammar"];
const BANDS = ["easier", "middle", "harder"];

function isArabicLetter(value) {
  return /\p{Script=Arabic}/u.test(value) && /\p{Letter}/u.test(value);
}

function errorsFor(bank, exceptions) {
  exceptions = exceptions || {};
  const errors = [];
  const error = (where, message) => errors.push(`${where}: ${message}`);
  const seen = new Set();
  const vocalExceptions = new Set((exceptions.vocalizationExceptions || []).map(item => `${item.fieldId}\u0000${item.word}`));
  const standaloneExceptions = exceptions.standaloneChoiceExceptions || [];
  const markExceptions = exceptions.markExceptions || [];
  const allTextFields = new Set();

  function checkText(value, fieldId) {
    allTextFields.add(fieldId);
    if (typeof value !== "string" || !value.trim()) {
      error(fieldId, "text must be a non-empty string");
      return;
    }
    if (value !== value.normalize("NFC")) error(fieldId, "text is not Unicode NFC");
    if (/[\uFB50-\uFDFF\uFE70-\uFEFF]/u.test(value)) error(fieldId, "Arabic presentation forms are not allowed");
    if (/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/u.test(value)) error(fieldId, "hidden bidi controls are not allowed");
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u.test(value)) error(fieldId, "unsupported control character");

    const characters = [...value];
    for (let index = 0; index < characters.length; index++) {
      const character = characters[index];
      const code = character.codePointAt(0);
      if (/\p{Mark}/u.test(character)) {
        let previousIndex = index - 1;
        while (previousIndex >= 0 && /\p{Mark}/u.test(characters[previousIndex])) previousIndex--;
        if (previousIndex < 0 || !isArabicLetter(characters[previousIndex])) error(fieldId, `orphan Arabic mark U+${code.toString(16).toUpperCase()}`);
        const marks = [];
        for (let cursor = index; cursor < characters.length && /\p{Mark}/u.test(characters[cursor]); cursor++) marks.push(characters[cursor]);
        const markCodes = marks.map(mark => mark.codePointAt(0));
        if (new Set(markCodes).size !== markCodes.length) error(fieldId, "duplicate Arabic marks");
        const allowed = new Set([0x64b, 0x64c, 0x64d, 0x64e, 0x64f, 0x650, 0x651, 0x652, 0x653, 0x654, 0x655]);
        if (markCodes.some(mark => !allowed.has(mark))) error(fieldId, "unsupported Arabic mark combination");
        const vowels = markCodes.filter(mark => mark >= 0x64b && mark <= 0x650);
        const hamzaMarks = markCodes.filter(mark => mark >= 0x653 && mark <= 0x655);
        if (vowels.length > 1 || hamzaMarks.length > 1 || hamzaMarks.length && markCodes.length > hamzaMarks.length) {
          error(fieldId, "illegal Arabic mark combination");
        }
      }
    }

    for (let index = 0; index < characters.length;) {
      if (!isArabicLetter(characters[index])) {
        index++;
        continue;
      }
      const start = index;
      let hasMark = false;
      while (index < characters.length && (isArabicLetter(characters[index]) || /\p{Mark}/u.test(characters[index]))) {
        if (/\p{Mark}/u.test(characters[index])) hasMark = true;
        index++;
      }
      const baseWord = characters.slice(start, index).filter(isArabicLetter).join("");
      if (!hasMark && !vocalExceptions.has(`${fieldId}\u0000${baseWord}`)) {
        error(fieldId, `Arabic word "${baseWord}" has no vocalization or reviewed exception`);
      }
    }
  }

  if (!bank || typeof bank !== "object" || Array.isArray(bank)) return ["bank: expected an object"];
  if (bank.schemaVersion !== 1) error("bank.schemaVersion", "must be 1");
  if (!/^[a-z0-9][a-z0-9.-]{2,63}$/i.test(bank.contentVersion || "")) error("bank.contentVersion", "invalid version");
  if (bank.curriculum?.country !== "Egypt" || bank.curriculum?.objectiveBaseline !== "2025-26") error("bank.curriculum", "must target Egyptian 2025-26 objectives");
  if (bank.model?.commit !== "2214779456a905964d764dc4921fb70aa0d0aab6"
    || !/^[a-f0-9]{64}$/.test(bank.model?.checkpointSha256 || "")
    || !bank.model?.reportId) error("bank.model", "pinned Shakkelha model and report metadata are required");
  if (!Array.isArray(bank.sourceRegister) || !bank.sourceRegister.length) error("bank.sourceRegister", "must list the objective sources");
  if (JSON.stringify(bank.approvedCoverage) !== JSON.stringify({ grades: [1, 2], strands: STRANDS })) {
    error("bank.approvedCoverage", "pilot coverage must be Grades 1–2 and all four strands");
  }
  if (!Array.isArray(bank.skills) || !Array.isArray(bank.items) || !Array.isArray(bank.passages) || !Array.isArray(bank.uiLabels)) {
    error("bank", "skills, items, passages, and uiLabels must be arrays");
    return errors;
  }

  const skills = new Map();
  for (const skill of bank.skills) {
    const key = skill && skill.id;
    if (!key || skills.has(key)) error(`skill:${key || "missing"}`, "missing or duplicate skill ID");
    else skills.set(key, skill);
  }
  const itemMap = new Map();
  for (const item of bank.items) {
    if (!item || typeof item !== "object") {
      error("item", "expected an object");
      continue;
    }
    if (!item.id || seen.has(item.id)) error(`item:${item.id || "missing"}`, "missing or duplicate ID");
    else {
      seen.add(item.id);
      itemMap.set(item.id, item);
    }
    const where = `item:${item.id || "missing"}`;
    if (!Number.isInteger(item.revision) || item.revision < 1) error(where, "revision must be a positive integer");
    if (![1, 2].includes(item.grade)) error(where, "pilot item grade must be 1 or 2");
    if (!STRANDS.includes(item.strand)) error(where, "unknown strand");
    if (!skills.has(item.skillId)) error(where, "skillId does not reference a bank skill");
    else if (skills.get(item.skillId).grade !== item.grade || skills.get(item.skillId).strand !== item.strand) error(where, "skill grade or strand does not match");
    if (!BANDS.includes(item.difficultyBand)) error(where, "unknown difficulty band");
    if (!item.objectiveReference || item.review?.objectiveReference !== item.objectiveReference) error(where, "objective references are required and must match review");
    if (!item.review || item.review.originalContent !== true) error(where, "review must declare original content");
    if (item.review?.checkState !== "auto-checked") error(where, "review check state is invalid");
    if (item.review?.shakkelhaReportId !== bank.model.reportId) error(where, "Shakkelha report ID must match the bank model metadata");

    const presentation = item.presentation;
    if (!presentation || typeof presentation !== "object") {
      error(where, "presentation is required");
      continue;
    }
    checkText(presentation.prompt, `${item.id}.presentation.prompt`);
    checkText(presentation.explanation, `${item.id}.presentation.explanation`);
    if (presentation.imageDescription) checkText(presentation.imageDescription, `${item.id}.presentation.imageDescription`);
    if (!Array.isArray(presentation.choices) || presentation.choices.length < 2 || presentation.choices.length > 5) {
      error(where, "questions need two to five choices");
      continue;
    }
    const choiceIds = new Set();
    const choiceText = new Set();
    for (const choice of presentation.choices) {
      if (!choice || !choice.id || choiceIds.has(choice.id)) error(where, "choice IDs must be unique");
      else choiceIds.add(choice.id);
      checkText(choice?.text, `${item.id}.presentation.choices.${choice?.id || "missing"}.text`);
      if (choice?.text) {
        const normalized = choice.text.normalize("NFC");
        if (choiceText.has(normalized)) error(where, "choice texts must remain distinct after fixes");
        choiceText.add(normalized);
      }
    }
    if (!choiceIds.has(presentation.correctChoiceId)) error(where, "correctChoiceId is not one of the choices");
    if (item.strand === "comprehension") {
      if (!item.groupId) error(where, "comprehension item must reference a passage group");
    } else if (item.groupId) error(where, "only comprehension items can reference a passage group");
  }

  for (const label of bank.uiLabels) {
    if (!label || !label.id || seen.has(label.id)) error(`label:${label?.id || "missing"}`, "missing or duplicate label ID");
    else seen.add(label.id);
    checkText(label?.text, `label:${label?.id || "missing"}`);
  }

  const groups = new Map();
  for (const group of bank.passages) {
    if (!group || !group.id || seen.has(group.id)) error(`passage:${group?.id || "missing"}`, "missing or duplicate passage ID");
    else seen.add(group.id);
    const where = `passage:${group?.id || "missing"}`;
    checkText(group?.text, `${group?.id || "missing"}.passage`);
    if (!Number.isInteger(group.grade) || ![1, 2].includes(group.grade)) error(where, "grade must be 1 or 2");
    if (!BANDS.includes(group.difficultyBand)) error(where, "unknown difficulty band");
    if (group.review?.checkState !== "auto-checked") error(where, "review check state is invalid");
    if (group.review?.shakkelhaReportId !== bank.model.reportId) error(where, "Shakkelha report ID must match the bank model metadata");
    if (group.review?.originalContent !== true) error(where, "review must declare original content");
    if (!Array.isArray(group.questionIds) || ![2, 3].includes(group.questionIds.length)) error(where, "passage groups need two or three linked questions");
    if (groups.has(group.id)) error(where, "duplicate passage group ID");
    else groups.set(group.id, group);
    for (const [order, id] of (group.questionIds || []).entries()) {
      const item = itemMap.get(id);
      if (!item) error(where, `missing linked question ${id}`);
      else if (item.grade !== group.grade || item.strand !== "comprehension" || item.groupId !== group.id || item.questionOrder !== order) error(where, `invalid linked question ${id}`);
    }
  }
  for (const item of bank.items) {
    if (item.strand !== "comprehension") continue;
    const group = groups.get(item.groupId);
    if (!group || !Array.isArray(group.questionIds) || !group.questionIds.includes(item.id)) {
      error(`item:${item.id}`, "comprehension item must be linked from its passage group");
    }
  }

  const skillsCoverage = new Map();
  for (const skill of bank.skills) skillsCoverage.set(skill.id, new Set());
  for (const item of bank.items) skillsCoverage.get(item.skillId)?.add(item.id);
  for (const [id, skill] of skills) {
    if (skill.releaseSkill && (skillsCoverage.get(id)?.size || 0) < 2) error(`skill:${id}`, "release skills need at least two distinct questions");
  }

  const counts = {};
  for (const grade of [1, 2]) {
    counts[grade] = {};
    for (const strand of STRANDS) {
      const items = bank.items.filter(item => item.grade === grade && item.strand === strand);
      const bands = Object.fromEntries(BANDS.map(band => [band, items.filter(item => item.difficultyBand === band).length]));
      counts[grade][strand] = { total: items.length, ...bands };
      if (items.length !== 40 || bands.easier !== 10 || bands.middle !== 20 || bands.harder !== 10) {
        error(`grade:${grade}/${strand}`, "expected 40 questions: 10 easier, 20 middle, and 10 harder");
      }
    }
    const passages = bank.passages.filter(group => group.grade === grade);
    const two = passages.filter(group => group.questionIds?.length === 2);
    const three = passages.filter(group => group.questionIds?.length === 3);
    for (const [size, groups] of [[2, two], [3, three]]) {
      const bandCounts = Object.fromEntries(BANDS.map(band => [band, groups.filter(group => group.difficultyBand === band).length]));
      if (groups.length !== 8 || bandCounts.easier !== 2 || bandCounts.middle !== 4 || bandCounts.harder !== 2) {
        error(`grade:${grade}/passages-${size}`, "expected eight groups with 2 easier, 4 middle, and 2 harder groups");
      }
    }
    if (passages.length !== 16) error(`grade:${grade}/passages`, "expected 16 original passage groups");
  }
  if (bank.items.length !== 320) error("bank.items", "expected 320 scored questions");
  if (bank.passages.length !== 32) error("bank.passages", "expected 32 passage groups");

  for (const entry of exceptions.vocalizationExceptions || []) {
    const field = allTextFields.has(entry.fieldId);
    if (!field || !entry.word || !entry.reason) error("tashkeel-exceptions", `invalid vocalization exception ${entry.fieldId}`);
    const text = textForField(bank, entry.fieldId);
    const baseText = text && [...text].filter(character => !/\p{Mark}/u.test(character)).join("");
    if (text && baseText.includes(entry.word)) continue;
    if (text) error("tashkeel-exceptions", `vocalization exception no longer matches ${entry.fieldId}: ${entry.word}`);
  }
  const exceptionIds = new Set();
  for (const entry of markExceptions) {
    if (!entry.fieldId || !entry.reason || exceptionIds.has(entry.fieldId)) error("tashkeel-exceptions", "mark exceptions need unique field IDs and reasons");
    exceptionIds.add(entry.fieldId);
    if (!allTextFields.has(entry.fieldId)) error("tashkeel-exceptions", `unknown mark exception field ${entry.fieldId}`);
  }
  const standaloneIds = new Set();
  for (const entry of standaloneExceptions) {
    if (!entry.fieldId || !entry.reason || standaloneIds.has(entry.fieldId)) error("tashkeel-exceptions", "standalone-choice exceptions need unique field IDs and reasons");
    standaloneIds.add(entry.fieldId);
    if (!allTextFields.has(entry.fieldId)) error("tashkeel-exceptions", `unknown standalone-choice exception field ${entry.fieldId}`);
  }
  if (!exceptions.defaultKeepReason) error("tashkeel-exceptions", "a default keep reason is required");
  if (!exceptions.sourceFixReasons?.specificExplanation || !exceptions.sourceFixReasons?.grammarExplanation) {
    error("tashkeel-exceptions", "source-fix reasons are required for specific explanations");
  }

  return { errors, counts, totals: { items: bank.items.length, passages: bank.passages.length, labels: bank.uiLabels.length } };
}

function textForField(bank, fieldId) {
  for (const item of bank.items || []) {
    const prefix = `${item.id}.`;
    if (fieldId === `${item.id}.presentation.prompt`) return item.presentation.prompt;
    if (fieldId === `${item.id}.presentation.explanation`) return item.presentation.explanation;
    if (fieldId === `${item.id}.presentation.imageDescription`) return item.presentation.imageDescription;
    const match = fieldId.startsWith(`${item.id}.presentation.choices.`) && fieldId.endsWith(".text")
      ? fieldId.slice(`${item.id}.presentation.choices.`.length, -".text".length) : null;
    if (match) return item.presentation.choices.find(choice => choice.id === match)?.text;
    if (fieldId.startsWith(prefix)) return null;
  }
  const passage = (bank.passages || []).find(item => fieldId === `${item.id}.passage`);
  if (passage) return passage.text;
  const label = (bank.uiLabels || []).find(item => fieldId === `label:${item.id}`);
  return label?.text;
}

function validate(bankPath = BANK_PATH, exceptionsPath = EXCEPTIONS_PATH) {
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  const exceptions = JSON.parse(fs.readFileSync(exceptionsPath, "utf8"));
  return errorsFor(bank, exceptions);
}

if (require.main === module) {
  try {
    const result = validate();
    if (result.errors.length) {
      console.error(`Arabic bank validation failed with ${result.errors.length} error(s):`);
      for (const message of result.errors.slice(0, 100)) console.error(`- ${message}`);
      process.exitCode = 1;
    } else {
      console.log(`Arabic bank validation passed: ${result.totals.items} questions, ${result.totals.passages} passage groups, ${result.totals.labels} labels.`);
      console.log(JSON.stringify(result.counts));
    }
  } catch (error) {
    console.error(`Arabic bank validation could not run: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { errorsFor, textForField, validate, STRANDS, BANDS };
