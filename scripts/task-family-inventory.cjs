"use strict";

const catalog = require("../curriculum.js");
module.exports = Object.fromEntries(catalog.profileOrder.map(id => {
  const data = catalog.profiles[id];
  const families = {};
  const questions = [...data.sessions, ...data.unitSessions].flatMap(s => [...s.core, ...s.additional, ...s.fastFacts]);
  for (const question of [...questions, ...data.repairs]) {
    const values = families[question.skill] ||= [];
    if (!values.includes(question.family)) values.push(question.family);
  }
  for (const values of Object.values(families)) values.sort();
  return [id, families];
}));
