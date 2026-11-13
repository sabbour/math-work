const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { errorsFor, validate } = require("../scripts/validate-arabic.cjs");

const root = path.resolve(__dirname, "..");
const bankPath = path.join(root, "content", "arabic", "arabic-bank-source.json");
const exceptionsPath = path.join(root, "content", "arabic", "tashkeel-exceptions.json");
const reportPath = path.join(root, "content", "arabic", "shakkelha-report.json");
const load = file => JSON.parse(fs.readFileSync(file, "utf8"));
const withoutMarks = text => text.replace(/\p{Mark}/gu, "");

test("the published Arabic source bank meets pilot counts and curriculum coverage", () => {
  const result = validate(bankPath, exceptionsPath);
  assert.deepEqual(result.errors, []);
  assert.equal(result.totals.items, 320);
  assert.equal(result.totals.passages, 32);
  assert.equal(fs.existsSync(path.join(root, "content", "arabic", "arabic-bank.json")), false);
  for (const grade of [1, 2]) {
    for (const strand of ["reading", "vocabulary", "comprehension", "grammar"]) {
      assert.deepEqual(result.counts[grade][strand], {
        total: 40, easier: 10, middle: 20, harder: 10
      });
    }
  }
  const bank = load(bankPath);
  assert.ok(bank.items.every(item => item.review.checkState === "auto-checked" && item.review.shakkelhaReportId));
  assert.ok(bank.passages.every(passage => passage.review.checkState === "auto-checked"));
  assert.equal(bank.model.commit, "2214779456a905964d764dc4921fb70aa0d0aab6");
  assert.equal(bank.model.checkpointSha256, load(reportPath).checkpointSha256);
});

test("the Shakkelha report records hashes and only source-fixed or reasoned kept differences", () => {
  const report = load(reportPath);
  assert.equal(report.model.commit, "2214779456a905964d764dc4921fb70aa0d0aab6");
  assert.match(report.checkpointSha256, /^[a-f0-9]{64}$/);
  assert.match(report.inputSha256, /^[a-f0-9]{64}$/);
  assert.equal(report.inputSha256, crypto.createHash("sha256").update(fs.readFileSync(bankPath)).digest("hex"));
  assert.equal(report.totals.fieldsChecked, 1962);
  assert.equal(load(bankPath).model.reportId, report.reportId);
  assert.equal(report.totals.flagged, report.totals.sourceFixed + report.totals.kept);
  assert.ok(report.totals.sourceFixed > 0);
  assert.ok(report.totals.kept > 0);
  assert.ok(report.differences.every(difference =>
    difference.recordId && difference.fieldId && difference.original && difference.predicted
    && ["source-fixed", "kept"].includes(difference.action)
    && difference.reason));
  assert.ok(report.differences.some(difference =>
    difference.action === "source-fixed" && difference.sourceChange?.original.includes("تَتَفِقُ")));
  assert.ok(report.differences.some(difference =>
    difference.action === "kept" && difference.original === "قَلَمٌ" && difference.predicted === "قَلَمٍ"
    && /citation form/u.test(difference.reason)));
  assert.ok(report.differences.some(difference =>
    difference.action === "kept" && difference.original === "عَمَلٌ" && difference.predicted === "عَمَلِ"
    && /citation form/u.test(difference.reason)));
  assert.ok(report.differences.some(difference =>
    difference.action === "kept" && difference.original === "مَكَانٌ لِلْجُلُوسِ"
    && difference.predicted === "مَكَان لِلْجُلُوسِ" && /parallel definition choices/u.test(difference.reason)));
  assert.ok(report.differences.some(difference =>
    difference.action === "kept" && difference.original === "أَدَاةٌ لِلْكِتَابَةِ"
    && difference.predicted === "أَدَاةً لِلْكِتَابَةِ" && /parallel definition choices/u.test(difference.reason)));
});

test("the source bank has specific explanations and keeps isolated choices in citation form", () => {
  const bank = load(bankPath);
  assert.ok(bank.items.every(item => ![
    "تُوَافِقُ هَذِهِ الْكَلِمَةُ",
    "تَتَفِقُ هَذِهِ الصِّيغَةُ",
    "تَدُلُّ هَذِهِ الْإِجَابَةُ"
  ].some(template => item.presentation.explanation.includes(template))));
  const item = id => bank.items.find(candidate => candidate.id === id);
  assert.equal(withoutMarks(item("ar-g1-reading-s01-01").presentation.explanation), "تدل كلمة «علم» على الراية.");
  assert.equal(withoutMarks(item("ar-g1-vocabulary-s01-06").presentation.explanation), "معنى «قلم» هو «أداة للكتابة».");
  const grammarExplanation = item("ar-g1-grammar-s01-01").presentation.explanation.normalize("NFD");
  const agreement = grammarExplanation.indexOf("تَت");
  assert.notEqual(agreement, -1);
  assert.ok(grammarExplanation.slice(agreement + 3).match(/^\p{Mark}*\u0651/u));
  assert.ok(withoutMarks(item("ar-g2-reading-s01-01").presentation.explanation).includes("مد بالواو"));
  assert.ok(withoutMarks(item("ar-g2-comprehension-q01").presentation.explanation).includes("يرد في النص"));
  const readingChoices = item("ar-g1-reading-s01-01").presentation.choices.map(choice => choice.text);
  assert.ok(readingChoices.includes("قَلَمٌ"));
  assert.ok(readingChoices.includes("عَمَلٌ"));
  const vocabularyChoices = item("ar-g1-vocabulary-s01-06").presentation.choices.map(choice => choice.text);
  assert.ok(vocabularyChoices.includes("مَكَانٌ لِلْجُلُوسِ"));
  assert.ok(vocabularyChoices.includes("أَدَاةٌ لِلْكِتَابَةِ"));
});

test("the app picker, route, and publish allowlist include the Arabic pilot", () => {
  for (const page of ["index.html", "cogat.html", "arabic.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /id="app-arabic"/);
    assert.match(html, /Egypt · Grades 1–2/);
  }
  const config = load(path.join(root, "staticwebapp.config.json"));
  assert.ok(config.routes.some(route => route.route === "/arabic" && route.rewrite === "/arabic.html"));
  const publish = fs.readFileSync(path.join(root, "scripts", "publish.ps1"), "utf8");
  for (const file of ["arabic.html", "arabic.js", "arabic.css", "content\\arabic\\arabic-bank-source.json", "assets\\NotoNaskhArabic.woff2"]) {
    assert.ok(publish.includes(file), `${file} is in the publish allowlist.`);
  }
});

test("the checker rejects duplicate fixed choices, hidden bidi controls, and illegal mark combinations", () => {
  const bank = load(bankPath);
  const exceptions = load(exceptionsPath);
  const duplicateChoice = structuredClone(bank);
  duplicateChoice.items[0].presentation.choices[1].text = duplicateChoice.items[0].presentation.choices[0].text;
  assert.ok(errorsFor(duplicateChoice, exceptions).errors.some(message => message.includes("choice texts must remain distinct")));

  const bidi = structuredClone(bank);
  bidi.uiLabels[0].text += "\u202e";
  assert.ok(errorsFor(bidi, exceptions).errors.some(message => message.includes("hidden bidi controls")));

  const illegalMark = structuredClone(bank);
  illegalMark.uiLabels[0].text = "بَُ";
  assert.ok(errorsFor(illegalMark, exceptions).errors.some(message => message.includes("illegal Arabic mark combination")));

  const orphanMark = structuredClone(bank);
  orphanMark.uiLabels[0].text = "\u064eبَ";
  assert.ok(errorsFor(orphanMark, exceptions).errors.some(message => message.includes("orphan Arabic mark")));

  const duplicateMark = structuredClone(bank);
  duplicateMark.uiLabels[0].text = "بَّّ";
  assert.ok(errorsFor(duplicateMark, exceptions).errors.some(message => message.includes("duplicate Arabic marks")));

  const unvocalized = structuredClone(bank);
  unvocalized.uiLabels[0].text = "كلم";
  assert.ok(errorsFor(unvocalized, exceptions).errors.some(message => message.includes("has no vocalization")));

  const decomposed = structuredClone(bank);
  decomposed.uiLabels[0].text = "ا\u0654";
  assert.ok(errorsFor(decomposed, exceptions).errors.some(message => message.includes("not Unicode NFC")));

  const unlinked = structuredClone(bank);
  const comprehension = unlinked.items.find(item => item.strand === "comprehension");
  unlinked.passages.find(passage => passage.id === comprehension.groupId).questionIds = [];
  assert.ok(errorsFor(unlinked, exceptions).errors.some(message => message.includes("must be linked from its passage group")));
});
