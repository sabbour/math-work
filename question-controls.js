(function (root) {
  "use strict";
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function choices(question, response = "", helpId = "") {
    if (!question.choices) return "";
    const selected = String(response).toUpperCase().split(/[\s,]+/);
    return `<fieldset class="answer-choices"${helpId ? ` aria-describedby="${helpId}"` : ""}>
      <legend>${question.choiceMode === "multiple" ? "Select all that apply" : "Choose one answer"}</legend>
      ${question.choices.map(choice => `<label class="answer-choice" for="${question.id}-choice-${choice.value}">
        <input type="${question.choiceMode === "multiple" ? "checkbox" : "radio"}" name="${question.id}-choice"
          id="${question.id}-choice-${choice.value}" data-answer-input="${question.id}" value="${choice.value}" ${selected.includes(choice.value) ? "checked" : ""}>
        <span><span class="choice-letter">${choice.value}.</span> ${escapeHTML(choice.label)}</span>
      </label>`).join("")}
    </fieldset>`;
  }
  function read(form, question) {
    if (question.choices) return [...form.querySelectorAll("input:checked")].map(input => input.value).join(", ");
    return form.querySelector("input, textarea").value.trim();
  }
  function print(question) {
    return question.choices ? `<div class="print-choices">${question.choices.map(choice =>
      `<p><span class="choice-marker" aria-hidden="true">${question.choiceMode === "multiple" ? "□" : "○"}</span> <strong>${choice.value}.</strong> ${escapeHTML(choice.label)}</p>`).join("")}</div>` : "";
  }
  root.MathQuestionControls = { choices, read, print };
})(typeof window !== "undefined" ? window : globalThis);
