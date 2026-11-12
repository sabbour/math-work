(function (root) {
  "use strict";

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return Math.abs(a);
  }

  function parseFraction(input) {
    const text = String(input).trim();
    const mixed = text.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (mixed && Number(mixed[3])) {
      const sign = Number(mixed[1]) < 0 ? -1 : 1;
      return { value: sign * (Math.abs(Number(mixed[1])) + Number(mixed[2]) / Number(mixed[3])), numerator: null, denominator: null };
    }
    const simple = text.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
    if (simple && Number(simple[2])) {
      return { value: Number(simple[1]) / Number(simple[2]), numerator: Number(simple[1]), denominator: Number(simple[2]) };
    }
    const numeric = Number(text.replace(/,/g, ""));
    return { value: numeric, numerator: null, denominator: null };
  }

  function normalizeUnit(unit) {
    return unit.toLowerCase().trim()
      .replace(/\./g, "")
      .replace(/°/g, " degrees")
      .replace(/¢/g, " cents")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/\bcentimeters?\b/, "cm")
      .replace(/\bsquare\s+meters?\b|\bsquare\s+metres?\b|\bm\s*(?:\^\s*)?2\b/, "m^2")
      .replace(/\bcubic\s+meters?\b|\bcubic\s+metres?\b|\bm\s*(?:\^\s*)?3\b/, "m^3")
      .replace(/\bmeters?\b/, "m")
      .replace(/\bminutes?\b/, "min")
      .replace(/\bcents?\b/, "cents")
      .replace(/\bdegrees?\b/, "degrees")
      .replace(/\bcubic\s*units?\b/, "cubic units")
      .replace(/\bsq(?:uare)?\s*units?\b/, "square units")
      .replace(/\s+/g, " ")
      .trim();
  }

  function checkAnswer(question, response) {
    if (question.answerType === "manual") return null;
    if (question.answerType === "letter-set") {
      const input = String(response).trim().toUpperCase();
      if (!/^[A-D](?:\s*(?:,|&|\bAND\b)?\s*[A-D])*$/i.test(input)) return false;
      const letters = input.replace(/\bAND\b/g, ",").match(/[A-D]/g) || [];
      return letters.length === question.answer.length
        && new Set(letters).size === letters.length
        && letters.every(letter => question.answer.includes(letter));
    }
    if (question.answerType === "text") {
      const normalize = value => String(value).trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      const accepted = Array.isArray(question.answer) ? question.answer : [question.answer];
      return accepted.some(answer => normalize(answer) === normalize(response));
    }
    if (question.answerType === "integer" || question.answerType === "decimal") {
      const number = Number(String(response).replace(/,/g, "").trim());
      return Number.isFinite(number) && Math.abs(number - Number(question.answer)) < 1e-9;
    }
    if (question.answerType === "fraction") {
      const expected = parseFraction(question.answer);
      const actual = parseFraction(response);
      if (!Number.isFinite(actual.value) || Math.abs(actual.value - expected.value) >= 1e-9) return false;
      if (question.requiredDenominator && actual.denominator !== question.requiredDenominator) return false;
      if (!question.requireSimplest) return true;
      return actual.numerator !== null && gcd(actual.numerator, actual.denominator) === 1;
    }
    if (question.answerType === "unit") {
      const match = String(response).trim().match(/^(-?\d+(?:\.\d+)?(?:\s+\d+\/\d+|\/\d+)?)\s*(.+)$/);
      if (!match) return false;
      return Math.abs(parseFraction(match[1]).value - Number(question.answer.value)) < 1e-9
        && normalizeUnit(match[2]) === normalizeUnit(question.answer.unit);
    }
    if (question.answerType === "multipart") {
      const parts = String(response).trim().replace(/^\(|\)$/g, "").split(/\s*(?:,|;|\band\b|\bremainder\b|r)\s*/i).filter(Boolean).map(Number);
      return parts.length === question.answer.length && parts.every((value, index) => value === question.answer[index]);
    }
    return false;
  }

  // Phone keyboard hints. Number keypads on iPhone have no minus sign, so course questions
  // (which can have negative answers) and answers with "/", units, or commas use the text keyboard.
  function inputAttributes(question, enterKey = "done") {
    const course = Boolean(question.course);
    const mode = question.answerType === "integer" && !course ? "numeric"
      : question.answerType === "decimal" && !course ? "decimal"
      : "text";
    const capitalize = question.answerType === "letter-set" ? "characters" : "off";
    return `inputmode="${mode}" enterkeyhint="${enterKey}" autocomplete="off" autocorrect="off" autocapitalize="${capitalize}" spellcheck="false"`;
  }

  const api = { checkAnswer, parseFraction, normalizeUnit, inputAttributes };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MathAnswerChecker = api;
})(typeof window !== "undefined" ? window : globalThis);
