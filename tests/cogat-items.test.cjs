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
    const s = q.stem.s;
    const m = s.match(/^If ■ = (\d+) and ▲ = (.+), then \? = (.+)$/);
    if (m) {
      const square = Number(m[1]);
      const triangle = Function("s", `return ${m[2].replace("■", "s").replace("×", "*")}`)(square);
      const result = Function("s", "t", `return ${m[3].replace("▲", "t").replace("■", "s").replace("×", "*").replace("−", "-")}`)(square, triangle);
      return choice => value(choice) === result;
    }
    const [left, right] = s.replace(/−/g, "-").replace(/×/g, "*").split("=");
    return choice => Function(`return ${left.replace("?", choice.s)} === ${right}`)();
  },
  "number-series": (q, level) => {
    if (C.primary(level)) {
      const beads = q.stem.b.map(key);
      const period = [1, 2, 3, 4].find(p => beads.every((b, i) => i < p || b === beads[i - p]));
      return choice => key(choice.b[0]) === beads[beads.length - period];
    }
    return choice => choice.s === q.explain.match(/next number is (\d+)/)[1];
  },
  "figure-matrices": q => {
    const [a, a2, b] = q.stem.cells.map(cell => cell && cell.f);
    const expect = { ...b };
    if (a.fill !== a2.fill) expect.fill = b.fill === "white" ? "black" : "white";
    if (a.size !== a2.size) expect.size = b.size === "small" ? "big" : "small";
    expect.rot = (b.rot + a2.rot - a.rot + 360) % 360;
    expect.n = b.n + a2.n - a.n;
    return choice => key(choice.f) === key(expect);
  },
  "paper-folding": q => choice => key(choice.h) === key(C.unfold(q.stem.holes, q.stem.folds)),
  "figure-classification": q => {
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
        assert.equal(q.choices.length, C.primary(level) ? 3 : 5, where);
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
});
