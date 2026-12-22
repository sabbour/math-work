(function (root) {
  "use strict";

  // Difficulty scale: each grade has three steps (0 = easier, 1 = middle, 2 = harder).
  // Grade g, step t => level 3 * (g - 1) + t.
  const STEPS_PER_GRADE = 3;
  const MIN_LENGTH = 25;
  const TEST_LENGTH = 30;
  const CANDIDATES = 80;
  const MODEL = "rasch-practice-v1";
  const GRID = Array.from({ length: 181 }, (_, index) => -6 + index / 10);
  const DOMAINS = {
    OA: "Operations and algebraic thinking",
    NBT: "Number and operations in base ten",
    NF: "Fractions",
    MD: "Measurement and data",
    G: "Geometry",
    RP: "Ratios and proportional relationships",
    NS: "The number system",
    EE: "Expressions and equations",
    SP: "Statistics and probability"
  };
  const GRADES = [1, 2, 3, 4, 5, 6];
  const COURSE_GRADE = 6;
  const sixPlus = () => root.MathSixPlus || (typeof require === "function" ? require("./math6plus-tasks.js") : null);
  const factOperations = grade => grade <= 2 ? ["addition", "subtraction"] : ["addition", "subtraction", "multiplication", "division"];

  function step(question) {
    if (question.factPractice || question.structure === "fluency") return 0;
    if (question.structure === "reasoning" || question.answerType === "letter-set" || question.answerType === "multipart") return 2;
    return 1;
  }

  function level(question) {
    return STEPS_PER_GRADE * ((question.levelGrade || question.grade) - 1) + step(question);
  }

  function domain(question) {
    const code = String(question.standard || "").split(".")[1] || "OA";
    return DOMAINS[code] ? code : "OA";
  }

  function factStandard(grade, operation) {
    if (grade === 1) return "1.OA.C.6";
    if (grade === 2) return "2.NBT.B.5";
    if (grade === 3) return operation === "addition" || operation === "subtraction" ? "3.NBT.A.2" : "3.OA.C.7";
    return `${grade}.NBT.B.${operation === "multiplication" ? 5 : operation === "division" ? 6 : grade === 5 ? 7 : 4}`;
  }

  // A bank holds the rules for making questions (one per curriculum section and fact type), not the questions.
  // include: optional list of unit IDs like "G5-U2". Empty or missing means all units.
  function unitId(unit) {
    return unit.key || `G${unit.grade}-U${unit.unit}`;
  }

  // A check covers the chosen grade and the grades just below and above it.
  // Grade 6 uses the Math 6+ course units plus Grade 5 units for review.
  function gradeUnits(grade, tasks) {
    const base = tasks.units.filter(unit => unit.grade < COURSE_GRADE && Math.abs(unit.grade - grade) <= 1);
    if (grade < COURSE_GRADE) return base;
    const course = sixPlus();
    if (!course) throw new Error("The Math 6+ course file is not loaded.");
    return base.concat(course.units);
  }

  function createBank(grade, tasks, fastFact, include) {
    const all = gradeUnits(grade, tasks);
    const chosen = include && include.length ? all.filter(unit => include.includes(unitId(unit))) : [];
    const units = chosen.length ? chosen : all;
    const grades = [...new Set(units.map(unit => unit.grade))].sort((a, b) => a - b);
    const sections = units.flatMap(unit => unit.sections.map(section => ({ kind: "section", grade: unit.grade, unit, section })));
    const facts = grades.filter(g => g < COURSE_GRADE).flatMap(g => factOperations(g).map(operation => ({ kind: "fact", grade: g, operation })));
    return {
      grade, units: units.map(unitId), prefix: `G${grade}`, tasks, fastFact, sections, facts,
      range: { min: STEPS_PER_GRADE * (grades[0] - 1), max: STEPS_PER_GRADE * (Math.max(...units.map(unit => unit.topGrade || unit.grade)) - 1) + 2 }
    };
  }

  function makeQuestion(bank, slot, seed, form) {
    let question;
    if (slot.kind === "fact") {
      const content = bank.fastFact(slot.operation, slot.grade, seed, form);
      const skill = `facts-${slot.grade}-${slot.operation}`;
      question = { ...content, grade: slot.grade, gradeLabel: `Grade ${slot.grade}`, standard: factStandard(slot.grade, slot.operation),
        skill, skillName: `Grade ${slot.grade} ${slot.operation} facts`, family: `${skill}-${content.factForm}`, manual: false };
    } else {
      const provider = slot.unit.provider || bank.tasks;
      question = { ...provider.create(slot.unit, slot.section, seed, form, "adaptive"), standard: provider.standardFor(slot.unit, slot.section) };
    }
    question.id = `${bank.prefix}-A-${seed.toString(36).toUpperCase()}-${form}`;
    question.generated = { seed, form, slot: slot.kind === "fact" ? `${slot.grade}-${slot.operation}` : slot.section.id };
    return { id: question.id, level: level(question), domain: domain(question), question };
  }

  function generateItem(bank, random = Math.random) {
    const list = bank.facts.length && random() < 0.25 ? bank.facts : bank.sections;
    const slot = list[Math.floor(random() * list.length)];
    return makeQuestion(bank, slot, Math.floor(random() * 4294967296) >>> 0, Math.floor(random() * 16));
  }

  function fingerprint(question) {
    return `${question.prompt}|${question.visual?.alt || ""}`;
  }

  function clamp(value, range) {
    return Math.min(range.max, Math.max(range.min, value));
  }

  function startState(bank, now = Date.now()) {
    const theta = clamp(STEPS_PER_GRADE * (bank.grade - 1) + 1, bank.range);
    const state = { version: 2, model: MODEL, grade: bank.grade, startedAt: now, theta, answers: [], current: null, length: TEST_LENGTH, finished: false };
    state.posterior = GRID.map(value => Math.exp(-0.5 * ((value - theta / STEPS_PER_GRADE) / 1.5) ** 2));
    updateEstimate(state, bank);
    return state;
  }

  // Grade bands set question difficulty.
  function probability(ability, itemLevel) {
    return 1 / (1 + Math.exp(itemLevel / STEPS_PER_GRADE - ability));
  }

  function updateEstimate(state, bank) {
    const total = state.posterior.reduce((sum, weight) => sum + weight, 0);
    state.posterior = state.posterior.map(weight => weight / total);
    state.ability = GRID.reduce((sum, value, index) => sum + value * state.posterior[index], 0);
    state.standardError = Math.sqrt(GRID.reduce((sum, value, index) => sum + (value - state.ability) ** 2 * state.posterior[index], 0));
    state.theta = clamp(state.ability * STEPS_PER_GRADE, bank.range);
  }

  function updatePosterior(state, itemLevel, correct, bank) {
    state.posterior = state.posterior.map((weight, index) => {
      const p = probability(GRID[index], itemLevel);
      return weight * (correct ? p : 1 - p);
    });
    updateEstimate(state, bank);
  }

  function restoreState(state, bank) {
    if (state.model === MODEL) return state;
    const fresh = startState(bank, state.startedAt);
    state.posterior = fresh.posterior;
    state.ability = fresh.ability;
    state.theta = fresh.theta;
    state.standardError = fresh.standardError;
    for (const answer of state.answers) {
      if (!Number.isFinite(answer.level) || typeof answer.correct !== "boolean") {
        throw new Error("The saved check contains an invalid answer.");
      }
      answer.thetaBefore = state.theta;
      updatePosterior(state, answer.level, answer.correct, bank);
    }
    state.model = MODEL;
    state.length = TEST_LENGTH;
    delete state.stepSize;
    return state;
  }

  // Choose randomly from ten well-matched fresh questions, with coverage across the selected math areas.
  function pickNext(state, bank, random = Math.random) {
    restoreState(state, bank);
    const used = new Set(state.answers.filter(answer => answer.question).map(answer => fingerprint(answer.question)));
    const domainCounts = {};
    for (const answer of state.answers) domainCounts[answer.domain] = (domainCounts[answer.domain] || 0) + 1;
    const lastDomain = state.answers.length ? state.answers[state.answers.length - 1].domain : null;
    const candidates = [];
    const seen = new Set(used);
    for (let i = 0; i < CANDIDATES; i++) {
      const item = generateItem(bank, random);
      const key = fingerprint(item.question);
      if (item.question.manual || item.question.answerType === "manual" || seen.has(key)) continue;
      seen.add(key);
      const p = probability(state.ability, item.level);
      const score = p * (1 - p) / (1 + 0.08 * (domainCounts[item.domain] || 0) + (item.domain === lastDomain ? 0.1 : 0));
      candidates.push({ item, score });
    }
    candidates.sort((a, b) => b.score - a.score);
    const count = Math.min(10, candidates.length);
    return count ? candidates[Math.floor(random() * count)].item : null;
  }

  function recordAnswer(state, item, response, correct, bank) {
    restoreState(state, bank);
    state.answers.push({ id: item.id, level: item.level, domain: item.domain, response, correct, thetaBefore: state.theta, question: item.question });
    updatePosterior(state, item.level, correct, bank);
    state.current = null;
    const boundaryMass = state.posterior[0] + state.posterior[1] + state.posterior.at(-1) + state.posterior.at(-2);
    if (state.answers.length >= TEST_LENGTH || (state.answers.length >= MIN_LENGTH && state.standardError <= 0.4 && boundaryMass < 0.01)) state.finished = true;
    return state;
  }

  function describeLevel(theta) {
    const rounded = Math.round(theta);
    const grade = Math.floor(rounded / STEPS_PER_GRADE) + 1;
    const part = ["early", "middle", "late"][((rounded % STEPS_PER_GRADE) + STEPS_PER_GRADE) % STEPS_PER_GRADE];
    return { grade, part, text: `${part[0].toUpperCase()}${part.slice(1)} Grade ${grade}` };
  }

  function summarize(state) {
    const byDomain = {};
    for (const answer of state.answers) {
      const row = byDomain[answer.domain] || (byDomain[answer.domain] = { domain: answer.domain, name: DOMAINS[answer.domain], correct: 0, total: 0 });
      row.total += 1;
      if (answer.correct) row.correct += 1;
    }
    const correct = state.answers.filter(answer => answer.correct).length;
    const path = state.answers.map(answer => answer.thetaBefore).concat(state.theta);
    const estimateLevel = state.theta;
    return {
      grade: state.grade,
      startedAt: state.startedAt,
      finishedAt: state.finishedAt || null,
      total: state.answers.length,
      correct,
      theta: estimateLevel,
      estimate: describeLevel(estimateLevel),
      domains: Object.values(byDomain),
      path
    };
  }

  const api = { MIN_LENGTH, TEST_LENGTH, DOMAINS, GRADES, step, level, domain, unitId, gradeUnits, createBank, makeQuestion, generateItem, startState, restoreState, pickNext, recordAnswer, describeLevel, summarize };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MathAdaptive = api;
})(typeof window !== "undefined" ? window : globalThis);
