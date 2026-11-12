const test = require("node:test");
const assert = require("node:assert/strict");
const C = require("../cogat-items.js");

const SEEDS = 200;
const key = value => JSON.stringify(value);
const value = choice => Number(choice.s);

// Each solver returns true when a choice is a right answer, given the question.
const solvers = {
  "picture-analogies": q => {
    const [top0, top1, bottom0] = q.stem.cells.map(cell => cell && cell.s[0]);
    const relations = Object.values(C.PICTURE_PAIRS).filter(pairs => pairs.some(p => p[0] === top0 && p[1] === top1));
    return choice => relations.some(pairs => pairs.some(p => p[0] === bottom0 && p[1] === choice.s[0]));
  },
  "verbal-analogies": q => {
    const [[top0, top1], [bottom0]] = q.stem.p;
    const relations = Object.values(C.WORD_PAIRS).filter(r => r.pairs.some(p => p[0] === top0 && p[1] === top1));
    return choice => relations.some(r => r.pairs.some(p => p[0] === bottom0 && p[1] === choice.s));
  },
  "picture-classification": q => {
    const groups = Object.values(C.PICTURE_GROUPS).filter(g => q.stem.s.every(s => g.includes(s)));
    return choice => groups.some(g => g.includes(choice.s[0]));
  },
  "verbal-classification": q => {
    const groups = Object.values(C.WORD_GROUPS).filter(g => q.stem.s.every(s => g.words.includes(s)));
    return choice => groups.some(g => g.words.includes(choice.s));
  },
  "number-analogies": (q, level) => {
    if (C.primary(level)) {
      const [a, out, b] = q.stem.cells.map(cell => cell && cell.n);
      const rules = [x => x + 1, x => x + 2, x => x - 1, x => x - 2, x => x * 2].filter(rule => rule(a) === out);
      return choice => rules.some(rule => rule(b) === choice.n);
    }
    const [[x1, y1], [x2, y2], [x3]] = q.stem.p.map(pair => pair.map(Number));
    const slope = (y2 - y1) / (x2 - x1);
    return choice => value(choice) === slope * x3 + (y1 - slope * x1);
  },
  "number-puzzles": (q, level) => {
    if (q.stem.t === "trains") {
      const total = q.stem.a.reduce((s, d) => s + d.n, 0);
      return choice => q.stem.b[0].n + choice.n === total;
    }
    const math = s => s.replace(/−/g, "-").replace(/×/g, "*");
    const m = q.stem.s.match(/^If (.+), then (.+)$/);
    let sum = q.stem.s;
    if (m) {
      // Put each shape's number in place of the shape, in order, then do the same in the sum.
      const known = {};
      const fill = s => s.replace(/[■●▲]/g, sym => `(${known[sym]})`);
      for (const part of m[1].split(" and ")) {
        const [sym, expr] = part.split(" = ");
        known[sym] = Function(`return ${math(fill(expr))}`)();
      }
      sum = fill(m[2]);
    }
    const [left, right] = math(sum).split("=");
    return choice => Function(`return ${left.replace("?", choice.s)} === ${right}`)();
  },
  "number-series": (q, level) => {
    if (q.stem.t === "strings") {
      // Every simple rule that fits the strings must agree on the next one.
      const n = q.stem.n;
      const last = n.length - 1;
      const diffs = n.slice(1).map((x, i) => x - n[i]);
      const seconds = diffs.slice(1).map((x, i) => x - diffs[i]);
      const same = list => list.every(x => x === list[0]);
      const next = new Set();
      if (same(diffs)) next.add(n[last] + diffs[0]);
      if (n.every((x, i) => i === 0 || x === n[0] * (n[1] / n[0]) ** i)) next.add(n[last] * (n[1] / n[0]));
      if (n.every((x, i) => i < 2 || x === n[i - 2])) next.add(n[last - 1]);
      if (diffs.every((x, i) => i < 2 || x === diffs[i - 2])) next.add(n[last] + diffs[diffs.length - 2]);
      if (seconds.length > 1 && same(seconds)) next.add(n[last] + diffs[diffs.length - 1] + seconds[0]);
      return choice => next.has(choice.n) && key(choice.b) === key(q.stem.b);
    }
    return choice => choice.s === q.explain.match(/next number is (\d+)/)[1];
  },
  "figure-matrices": q => {
    const [a, a2, b] = q.stem.cells.map(cell => cell && cell.f);
    const expect = { ...b };
    if (a.fill !== a2.fill) expect.fill = b.fill === "white" ? "black" : "white";
    if (a.size !== a2.size) expect.size = b.size === "small" ? "big" : "small";
    if (a.sh !== a2.sh) expect.sh = a2.sh;
    expect.rot = (b.rot + a2.rot - a.rot + 360) % 360;
    expect.n = b.n + a2.n - a.n;
    return choice => key(choice.f) === key(expect);
  },
  "paper-folding": q => choice => key(choice.h) === key(C.unfold(q.stem.holes, q.stem.folds)),
  "figure-classification": q => {
    if (q.stem.t === "duos") {
      const kind = ([x, y]) => (x.sh === y.sh && x.fill !== y.fill ? "sh" : x.fill === y.fill && x.sh !== y.sh ? "fill" : "none");
      const want = kind(q.stem.d[0]);
      return choice => want !== "none" && q.stem.d.every(d => kind(d) === want) && kind(choice.d) === want;
    }
    const shared = ["sh", "fill", "size"].filter(k => new Set(q.stem.f.map(f => f[k])).size === 1);
    return choice => shared.every(k => choice.f[k] === q.stem.f[0][k]);
  }
};

for (const level of C.LEVELS) {
  for (const kind of C.subtestsFor(level, "full")) {
    test(`${kind} at ${C.levelName(level)} has exactly one right answer`, () => {
      for (let seed = 1; seed <= SEEDS; seed++) {
        const q = C.makeQuestion(kind, level, seed);
        const where = `${kind} level ${level} seed ${seed}: ${key(q)}`;
        assert.equal(q.kind, kind, where);
        assert.equal(q.choices.length, level === 8 && kind === "number-puzzles" ? 4 : C.primary(level) ? 3 : 5, where);
        assert.equal(new Set(q.choices.map(key)).size, q.choices.length, where);
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length, where);
        assert.ok(q.prompt && q.explain, where);
        const solve = solvers[kind];
        if (!solve) continue;
        const right = q.choices.map(solve(q, level));
        assert.deepEqual(right.map((ok, i) => (ok ? i : -1)).filter(i => i >= 0), [q.answer], where);
      }
    });
  }
}

test("each part has practice questions, the right count, no repeats, and the right time", () => {
  for (const level of C.LEVELS) {
    for (const length of ["short", "real"]) {
      for (const seed of [1, 42, 99]) {
        const parts = C.makeCheck(level, "full", seed, length);
        assert.deepEqual(parts.map(p => p.kind), C.subtestsFor(level, "full"));
        for (const part of parts) {
          const where = `${part.kind} level ${level} ${length} seed ${seed}`;
          const want = length === "real" ? C.realCount(level, part.kind) : C.SHORT_COUNT;
          assert.equal(part.practice.length, C.PRACTICE_COUNT, where);
          assert.equal(part.questions.length, want, where);
          const all = [...part.practice, ...part.questions].map(q => key([q.prompt, q.stem, q.choices[q.answer]]));
          assert.equal(new Set(all).size, all.length, where);
          if (C.primary(level)) assert.equal(part.seconds, null, where);
          else if (length === "real") assert.equal(part.seconds, 600, where);
          else assert.ok(part.seconds >= 120 && part.seconds < 600, where);
        }
      }
    }
  }
});

test("the same seed makes the same question", () => {
  assert.deepEqual(C.makeQuestion("paper-folding", 10, 7), C.makeQuestion("paper-folding", 10, 7));
});

test("unfolding mirrors the holes", () => {
  assert.deepEqual(C.unfold([[2, 1]], ["v"]), [[1, 1], [2, 1]]);
  assert.deepEqual(C.unfold([[3, 3]], ["v", "h"]), [[0, 0], [3, 0], [0, 3], [3, 3]]);
  assert.equal(C.unfold([[3, 3]], ["v", "v", "h"]).length, 8);
});
