"use strict";

const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const text = max => value => typeof value === "string" && value.length <= max;
const number = (min, max) => value => Number.isFinite(value) && value >= min && value <= max;
const integer = (min, max) => value => Number.isInteger(value) && value >= min && value <= max;
const boolean = value => typeof value === "boolean";
const oneOf = (...values) => value => values.includes(value);
const either = (...checks) => value => checks.some(check => check(value));
const nullable = check => either(oneOf(null), check);
const list = (check, max, min = 0) => value => Array.isArray(value) && value.length >= min && value.length <= max && value.every(check);
const object = (fields, required = Object.keys(fields)) => value => isObject(value)
  && required.every(key => Object.hasOwn(value, key))
  && Object.keys(value).every(key => Object.hasOwn(fields, key) && fields[key](value[key]));
const time = integer(0, 8640000000000000);
const id = value => typeof value === "string" && /^[A-Za-z0-9-]{1,80}$/.test(value);
const grade = integer(1, 6);
const domain = oneOf("OA", "NBT", "NF", "MD", "G", "RP", "NS", "EE", "SP");
const units = list(value => typeof value === "string" && /^(?:G[1-6]-U[1-9]\d?|M6P-U[1-9]\d?)$/.test(value), 40);
const answerValue = either(number(-1e12, 1e12), text(256));
const mathQuestion = object({
  id, prompt: text(1024), answerType: text(40),
  answer: either(answerValue, list(answerValue, 16), object({ value: answerValue, unit: text(40) })),
  hint: text(1024), solution: text(1024), structure: text(40), unknownPosition: text(40),
  representation: text(40), reasoningAction: text(80), context: text(80),
  visual: nullable(object({ type: text(40), kind: text(80), alt: text(1024), svg: text(16384) })),
  grade: integer(1, 12), levelGrade: integer(1, 12), gradeLabel: text(80),
  skill: text(80), skillName: text(160), focusArea: text(160), family: text(160), taskForm: integer(0, 100000),
  imSection: object({
    id: text(40), grade: integer(0, 12), unit: integer(1, 20), letter: text(4),
    title: text(160), unitTitle: text(160), url: text(256)
  }),
  course: object({
    id: text(40), name: text(80), version: text(40), unit: integer(1, 20),
    unitTitle: text(160), sectionId: text(40), sectionTitle: text(160), url: text(256)
  }),
  likelyMisconception: text(1024), followUp: text(1024), acceptableAlternatives: text(1024),
  manual: boolean, standard: text(40), generated: object({ seed: integer(0, 4294967295), form: integer(0, 100000), slot: text(80) }),
  choiceMode: oneOf("single", "multiple"), choices: list(object({ value: text(40), label: text(512) }), 16),
  factPractice: boolean, factOperation: oneOf("addition", "subtraction", "multiplication", "division"),
  factForm: text(40), difficultyBand: text(40)
}, ["prompt", "answer", "answerType"]);
const mathAnswer = object({
  id, level: number(0, 36), domain, response: text(256), correct: boolean,
  thetaBefore: number(-36, 36), question: mathQuestion
});
const mathItem = object({ id, level: number(0, 36), domain, question: mathQuestion });
const mathSummary = object({
  grade, startedAt: time, finishedAt: nullable(time), total: integer(0, 30), correct: integer(0, 30),
  theta: number(-36, 36),
  estimate: object({ grade: integer(1, 12), part: oneOf("early", "middle", "late"), text: text(80) }),
  domains: list(object({ domain, name: text(80), correct: integer(0, 30), total: integer(0, 30) }), 9),
  path: list(number(-36, 36), 31)
});
const mathResultShape = object({
  id, summary: mathSummary, answers: list(mathAnswer, 30), units: nullable(units)
}, ["summary", "answers"]);
const mathResult = value => mathResultShape(value) && value.summary.total === value.answers.length && value.summary.correct <= value.summary.total;
const mathState = object({
  version: oneOf(1, 2), model: oneOf("rasch-practice-v1"), grade, startedAt: time, finishedAt: time,
  theta: number(-36, 36), ability: number(-6, 12), standardError: number(0, 12),
  posterior: list(number(0, 1), 181, 181), stepSize: number(0, 36),
  answers: list(mathAnswer, 30), current: nullable(mathItem), length: integer(1, 30),
  finished: boolean, units, draft: text(256)
}, ["version", "grade", "startedAt", "theta", "answers", "current", "length", "finished"]);

const kind = oneOf("picture-analogies", "verbal-analogies", "sentence-completion", "picture-classification",
  "verbal-classification", "number-analogies", "number-puzzles", "number-series", "figure-matrices", "paper-folding", "figure-classification");
const level = integer(6, 12);
const battery = oneOf("full", "verbal", "quantitative", "nonverbal");
const shape = object({
  sh: oneOf("circle", "square", "triangle", "star", "diamond", "hexagon", "arrow"),
  fill: oneOf("white", "black", "gray"), size: oneOf("small", "big"), rot: integer(0, 359), n: integer(1, 10)
});
const bead = object({ sh: oneOf("circle", "square", "triangle", "star", "diamond", "hexagon", "arrow"), fill: oneOf("white", "black", "gray") });
const drawing = (type, fields) => object({ t: oneOf(type), ...fields });
const dots = drawing("dots", { n: integer(0, 100), e: text(8) });
const tile = either(
  drawing("pics", { s: list(text(8), 16) }),
  drawing("text", { s: text(256) }),
  dots,
  drawing("fig", { f: shape })
);
const point = list(integer(0, 3), 2, 2);
const display = nullable(either(tile,
  drawing("grid", { cells: list(nullable(tile), 4, 4) }),
  drawing("trains", { a: list(dots, 4), b: list(dots, 4) }),
  drawing("strings", { n: list(integer(0, 100), 8), b: bead, label: boolean }),
  drawing("string", { n: integer(0, 100), b: bead, label: boolean }),
  drawing("beads", { b: list(bead, 16, 1) }),
  drawing("paper", { folds: list(oneOf("v", "h"), 3), holes: list(point, 16) }),
  drawing("holes", { h: list(point, 16) }),
  drawing("figs", { f: list(shape, 4) }),
  drawing("words", { s: list(text(80), 4) }),
  drawing("pairs", { p: list(list(nullable(text(80)), 2, 2), 3, 2) }),
  drawing("duos", { d: list(list(shape, 2, 2), 4) }),
  drawing("duo", { d: list(shape, 2, 2) })
));
const cogatQuestion = object({
  kind, prompt: text(512), stem: display, explain: text(512), say: text(512),
  choices: list(value => value !== null && display(value), 5, 3), answer: integer(0, 4)
}, ["kind", "prompt", "stem", "explain", "choices", "answer"]);
const cogatPart = current => {
  const fields = {
    kind, questions: list(cogatQuestion, 24, 1), answers: list(nullable(integer(0, 4)), 24),
    seconds: nullable(integer(0, 600)), left: nullable(number(0, 600)), timedOut: boolean
  };
  if (current) Object.assign(fields, { practice: list(cogatQuestion, 2), tries: list(nullable(integer(0, 4)), 2), checkedAt: nullable(integer(0, 24)) });
  const check = object(fields, Object.keys(fields).filter(key => key !== "checkedAt"));
  return value => check(value) && value.answers.length === value.questions.length
    && value.questions.every((q, index) => q.kind === value.kind && q.answer < q.choices.length
      && (value.answers[index] === null || value.answers[index] < q.choices.length))
    && (!current || (value.tries.length === value.practice.length
      && value.practice.every((q, index) => q.kind === value.kind && q.answer < q.choices.length
        && (value.tries[index] === null || value.tries[index] < q.choices.length))));
};
const cogatResult = object({
  id, level, battery, length: oneOf("short", "real"), timed: boolean,
  parts: list(cogatPart(false), 9, 1),
  summary: object({ startedAt: time, finishedAt: time, right: integer(0, 216), total: integer(0, 216) })
}, ["id", "level", "battery", "parts", "summary"]);
const cogatState = object({
  id, level, battery, length: oneOf("short", "real"), timed: boolean, startedAt: time,
  part: integer(0, 8), phase: oneOf("intro", "practice", "ready", "test", "review", "break"), at: integer(0, 24),
  parts: list(cogatPart(true), 9, 1), spoken: list(text(1024), 500)
}, ["id", "level", "battery", "length", "timed", "startedAt", "part", "phase", "at", "parts"]);
const score = object({ id, at: time, right: integer(0, 216), total: integer(1, 216), label: text(80) });
const scores = list(value => score(value) && value.right <= value.total, 1000);
const arabicMode = oneOf("fixed", "random");
const arabicBand = oneOf("easier", "middle", "harder");
const arabicStrand = oneOf("reading", "vocabulary", "comprehension", "grammar");
const arabicBandCounts = object({
  easier: integer(0, 5), middle: integer(0, 5), harder: integer(0, 5)
});
const arabicBands = object({
  reading: arabicBandCounts,
  vocabulary: arabicBandCounts,
  comprehension: arabicBandCounts,
  grammar: arabicBandCounts
});
const arabicChoice = object({ id, text: text(2048) });
const arabicPassage = object({
  groupId: id, text: text(8192), difficultyBand: arabicBand,
  questionIds: list(id, 3, 2)
});
const arabicQuestionFields = {
  id, revision: integer(1, 100000), strand: arabicStrand, type: text(80),
  difficultyBand: arabicBand, groupId: nullable(id), questionOrder: nullable(integer(0, 2)),
  prompt: text(2048), choices: list(arabicChoice, 5, 2), correctChoiceId: id,
  explanation: text(2048),
  image: nullable(value => typeof value === "string" && /^[a-z][a-z0-9-]{0,39}$/.test(value)),
  imageAlt: nullable(value => typeof value === "string" && value.length > 0 && value.length <= 256)
};
const requiredArabicQuestionFields = Object.keys(arabicQuestionFields).filter(key => key !== "image" && key !== "imageAlt");
const arabicIllustrationPair = value => (value.image == null && value.imageAlt == null)
  || (typeof value.image === "string" && typeof value.imageAlt === "string");
const arabicQuestionShape = object(arabicQuestionFields, requiredArabicQuestionFields);
const arabicQuestion = value => arabicQuestionShape(value) && arabicIllustrationPair(value);
const arabicAnswer = object({
  selectedChoiceId: id, firstChoiceId: id, correct: boolean
});
const arabicDraftAnswer = object({
  selectedChoiceId: id, firstChoiceId: id, correct: boolean, submittedAt: time
});
const arabicGroupResult = object({ groupId: id, right: integer(0, 3), total: integer(2, 3) });
const arabicResultQuestionFields = {
  ...arabicQuestionFields,
  selectedChoiceId: id,
  firstChoiceId: id,
  correct: boolean
};
const arabicResultQuestionShape = object(arabicResultQuestionFields,
  [...requiredArabicQuestionFields, "selectedChoiceId", "firstChoiceId", "correct"]);
const arabicResultShape = object({
  id, grade: integer(1, 6), mode: arabicMode, formIndex: nullable(integer(0, 7)),
  contentVersion: text(64), modelVersion: text(100), policyVersion: text(80),
  seed: integer(0, 4294967295), startedAt: time, finishedAt: time,
  total: integer(20, 20), right: integer(0, 20),
  questions: list(value => arabicResultQuestionShape(value) && arabicIllustrationPair(value), 20, 20),
  passages: list(arabicPassage, 2, 2),
  groupFeedback: list(arabicGroupResult, 2),
  bandsByStrand: arabicBands
});
const arabicResult = value => arabicResultShape(value)
  && value.right === value.questions.filter(question => question.correct).length
  && value.questions.every(question => question.choices.some(choice => choice.id === question.correctChoiceId)
    && question.choices.some(choice => choice.id === question.selectedChoiceId)
    && question.choices.some(choice => choice.id === question.firstChoiceId)
    && question.correct === (question.firstChoiceId === question.correctChoiceId))
  && value.questions.every(question => !question.groupId
    || value.passages.some(passage => passage.groupId === question.groupId && passage.questionIds.includes(question.id)))
  && value.passages.every(passage => passage.questionIds.length === value.questions.filter(question => question.groupId === passage.groupId).length)
  && Object.entries(value.bandsByStrand).every(([strand, bands]) => {
    const inStrand = value.questions.filter(question => question.strand === strand);
    return inStrand.length === 5 && Object.entries(bands).every(([band, count]) =>
      count === inStrand.filter(question => question.difficultyBand === band).length);
  });
const arabicState = object({
  schemaVersion: oneOf(1), id, grade: integer(1, 6), mode: arabicMode, formIndex: nullable(integer(0, 7)),
  seed: integer(0, 4294967295), contentVersion: text(64), modelVersion: text(100),
  startedAt: time, currentIndex: integer(0, 19), selectedChoiceId: nullable(id), finished: boolean,
  questions: list(arabicQuestion, 20, 20), passages: list(arabicPassage, 2, 2),
  answers: list(nullable(arabicDraftAnswer), 20, 20), groupFeedback: list(arabicGroupResult, 2)
});
const arabicScore = object({
  id, at: time, right: integer(0, 20), total: integer(1, 20), label: text(80),
  grade: integer(1, 6), mode: arabicMode, contentVersion: text(64), policyVersion: text(80),
  bandsByStrand: arabicBands
});
const arabicScores = list(value => arabicScore(value) && value.right <= value.total, 1000);

function profileData(value) {
  if (!isObject(value)) return false;
  return Object.entries(value).every(([key, item]) => {
    let check;
    if (key === "math-scores" || key === "cogat-scores") check = scores;
    else if (key === "arabic-scores") check = arabicScores;
    else if (key === "cogat-history") check = list(cogatResult, 20);
    else if (key === "cogat-current") check = cogatState;
    else if (key === "arabic-history") check = list(arabicResult, 20);
    else if (key === "arabic-current") check = arabicState;
    else {
      const match = /^grade([1-6])-(history|current|units)$/.exec(key);
      if (!match) return false;
      check = match[2] === "history" ? list(mathResult, 20) : match[2] === "current" ? mathState : units;
    }
    return object({ v: nullable(check), at: time })(item);
  });
}

module.exports = { profileData, mathResult, cogatResult, arabicResult };
