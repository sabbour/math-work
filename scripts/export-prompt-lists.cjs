"use strict";
const fs = require("node:fs");
const path = require("node:path");
const catalog = require("../curriculum.js");
const root = path.join(__dirname, "..");
const out = path.join(root, "coverage");
fs.mkdirSync(out, { recursive: true });
const coverage = {};
for (const id of catalog.profileOrder) {
  const data = catalog.profiles[id];
  const all = [...data.sessions, ...data.unitSessions].flatMap(s => [...s.core, ...s.additional, ...s.fastFacts]);
  const line = q => `${q.id} | Grade ${q.grade} | ${q.imSection?.id || "Facts"} | ${q.standard} | ${q.prompt}${q.choices ? " " + q.choices.map(c => `${c.value}) ${c.label}`).join(" | ") : ""}`;
  fs.writeFileSync(path.join(out, `${id}-prompts.txt`), all.map(line).join("\n") + "\n");
  for (const q of [...all, ...data.repairs]) {
    if (!q.imSection) continue;
    const section = coverage[q.imSection.id] ||= { ...q.imSection, taskFamilies: [], questionIds: [] };
    if (!section.taskFamilies.includes(q.family)) section.taskFamilies.push(q.family);
    section.questionIds.push(q.id);
  }
  if (id === "grade1") for (const week of [1, 8]) {
    const qs = data.sessions.filter(s => s.week === week).flatMap(s => [...s.core, ...s.additional, ...s.fastFacts]);
    fs.writeFileSync(path.join(root, `grade1-week-${week}-prompts.txt`), qs.map(line).join("\n") + "\n");
  }
}
fs.writeFileSync(path.join(out, "im-sections.json"), JSON.stringify(Object.values(coverage), null, 2) + "\n");
console.log(`Exported both prompt banks and ${Object.keys(coverage).length} named-section mappings to coverage.`);
