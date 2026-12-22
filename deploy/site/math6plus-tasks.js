(function (root) {
  "use strict";

  // Grade 6 Math 6+ course. Unit and section names follow the public Desmos Math Accelerated 6 outline.
  // All questions are original. Some sections teach topics with Grade 7 standards.
  const COURSE = { id: "math6plus", name: "Math 6+", grade: 6, version: "math6plus-v1",
    source: "https://classroom.amplify.com/collection/6435db21026f99dcb032337b",
    school: "https://ims.lwsd.org/academics/math-pathways" };
  const outline = [
    ["Area and Surface Area", "6436df7877235965342df263", [["Area", "area", "6.G.A.1"], ["Surface Area", "surface", "6.G.A.4"]]],
    ["Introducing Ratios and Rates", "6436e02f79cbe8dc0a435e77", [["Introducing Ratios", "ratioIntro", "6.RP.A.1"],
      ["Solving Problems With Ratios", "ratioProblems", "6.RP.A.3"], ["Unit Rates", "unitRates", "6.RP.A.2"]]],
    ["Fractions and Decimals", "6436e70a3462b3aa94745ef2", [["Dividing Fractions", "fractionDivide", "6.NS.A.1"],
      ["Adding and Subtracting Decimals", "decimalAddSub", "6.NS.B.3"], ["Multiplying and Dividing Decimals", "decimalMulDiv", "6.NS.B.3"]]],
    ["Expressions and Equations", "6436e9ad1b14f7145ac7aff8", [["Solving Equations", "equations", "6.EE.B.7"],
      ["Equivalent Expressions", "equivalent", "6.EE.A.3"], ["Exponents", "exponents", "6.EE.A.1"],
      ["Introduction to Representing Relationships", "relationships", "6.EE.C.9"]]],
    ["Proportional Relationships", "6436ea620c160a030ad2af45", [["Introducing Proportional Relationships", "propIntro", "7.RP.A.2"],
      ["Proportional Relationships in Graphs", "propGraphs", "7.RP.A.2"], ["Using Proportional Relationships", "propUsing", "7.RP.A.2"],
      ["Proportional Relationships in Circles", "circles", "7.G.B.4"]]],
    ["Percentages", "6436eb330270e08a9b3ab294", [["Introduction to Percentages", "percentIntro", "6.RP.A.3"],
      ["Percentages as Proportional Relationships", "percentProp", "6.RP.A.3"], ["Applying Percentages", "percentApply", "7.RP.A.3"]]],
    ["Positive and Negative Numbers", "6436ec0481a2fd8c23fbf49c", [["Negative Numbers and Absolute Values", "negatives", "6.NS.C.7"],
      ["Adding and Subtracting", "signedAddSub", "7.NS.A.1"], ["Multiplying and Dividing", "signedMulDiv", "7.NS.A.2"],
      ["The Coordinate Plane", "plane", "6.NS.C.8"]]],
    ["Data Sets and Distributions", "6436ecf1ec4276980cca1c7b", [["Describing and Measuring Data", "data", "6.SP.B.5"],
      ["Sampling", "sampling", "7.SP.A.2"], ["Probability", "probability", "7.SP.C.7"]]]
  ];
  const units = outline.map(([title, collection, sections], index) => ({
    grade: 6, course: COURSE.id, courseName: COURSE.name, unit: index + 1, key: `M6P-U${index + 1}`, title,
    url: `https://classroom.amplify.com/collection/${collection}`,
    topGrade: Math.max(...sections.map(row => Number(row[2][0]))),
    sections: sections.map(([sectionTitle, task, standard], sectionIndex) => ({
      id: `M6P-U${index + 1}-${String.fromCharCode(65 + sectionIndex)}`, letter: String.fromCharCode(65 + sectionIndex),
      title: sectionTitle, task, standard }))
  }));

  const names = ["Amir", "Zoe", "Noor", "Leo", "Sofia", "Omar", "Ella", "Kai", "Layla", "Ben", "Sara", "Jude"];
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const num = n => Number(n.toFixed(4));
  const money = n => n.toFixed(2);
  const signed = n => n < 0 ? `(${n})` : String(n);
  function fraction(n, d) {
    const g = gcd(n, d);
    return d / g === 1 ? n / g : `${n / g}/${d / g}`;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const text = (x, y, value, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="currentColor" stroke="none">${esc(value)}</text>`;
  function model(kind, alt, body, height = 160) {
    return { type: "modelSvg", kind, alt,
      svg: `<svg viewBox="0 0 420 ${height}" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g font-family="sans-serif" font-size="15" fill="none" stroke="currentColor" stroke-width="1.5">${body}</g></svg>` };
  }

  function rng(seed, form) {
    let s = (seed ^ Math.imul(form + 1, 0x9E3779B1)) >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function task(prompt, answer, solution, extra = {}) {
    const type = typeof answer === "number" ? Number.isInteger(answer) ? "integer" : "decimal" : Array.isArray(answer) ? "multipart" : "fraction";
    // Bare calculations are the easier step of a skill. Stories and reasoning are harder.
    const bare = /^(Find |Solve |What is the value of |What is \||What is -?\d|Write |-?\d+(\.\d+)? is \d+% of |What percent of \d|The (equation|relationship) y = )/.test(prompt);
    return { prompt, answer, answerType: type, hint: "Find what is known and what is missing. Use a model or a related fact.",
      solution, structure: bare ? "fluency" : "word problem", unknownPosition: "result", representation: bare ? "equation" : "story-equation",
      reasoningAction: bare ? "calculate" : "model", context: bare ? "pure-math" : "applied", ...extra };
  }

  function makeTask(key, r, form) {
    const int = (a, b) => a + Math.floor(r() * (b - a + 1));
    const pick = list => list[Math.floor(r() * list.length)];
    const name = pick(names);
    const mode = form % 4;
    function choose(prompt, options, solution) {
      // options: [label, correct]. Shuffled so the correct choice moves.
      const order = options.map((option, index) => [option, r() + index * 0]).sort((a, b) => a[1] - b[1]).map(row => row[0]);
      const letters = order.map((_, i) => String.fromCharCode(65 + i));
      const correct = letters.filter((_, i) => order[i][1]);
      const multiple = correct.length !== 1;
      return task(prompt + (multiple ? " Select all that apply." : " Choose one answer."), multiple ? correct : correct[0], solution,
        { answerType: multiple ? "letter-set" : "text", structure: "reasoning", reasoningAction: "compare", representation: "statements",
          unknownPosition: "relationship", choiceMode: multiple ? "multiple" : "single",
          choices: order.map(([label], i) => ({ value: letters[i], label })) });
    }
    let a, b, c, d, k, n;
    switch (key) {
      case "area":
        a = int(4, 24); b = int(3, 16);
        if (mode === 0) return task("Find the area of the parallelogram in square centimeters.", a * b,
          `Area = base × height = ${a} × ${b} = ${a * b} square centimeters. The slanted side is not the height.`,
          { visual: model("parallelogram", `A parallelogram. The base is ${a} cm. The height is ${b} cm. A slanted side is ${b + 2} cm.`,
            `<path d="M110 130H330L290 40H70Z"/><path d="M110 130V40" stroke-dasharray="5 4"/>`
            + text(220, 152, `${a} cm`) + text(104, 90, `${b} cm`, "end") + text(326, 82, `${b + 2} cm`, "start"), 165) });
        if (mode === 1) return task("Find the area of the triangle in square meters.", num(a * b / 2),
          `Area = 1/2 × base × height = 1/2 × ${a} × ${b} = ${num(a * b / 2)} square meters.`,
          { visual: model("triangle", `A triangle. The base is ${a} m. The height from the top corner to the base is ${b} m.`,
            `<path d="M80 130H340L250 30Z"/><path d="M250 30V130" stroke-dasharray="5 4"/>`
            + text(210, 152, `${a} m`) + text(258, 85, `${b} m`, "start"), 165) });
        c = a + int(2, 12);
        if (mode === 2) return task(`A trapezoid has parallel sides ${a} cm and ${c} cm. Its height is ${b} cm. What is its area in square centimeters?`,
          num((a + c) * b / 2), `Cut it into two triangles. Area = (${a} + ${c}) × ${b} ÷ 2 = ${num((a + c) * b / 2)} square centimeters.`);
        return task(`A parallelogram has an area of ${a * b} square inches. Its base is ${a} inches. What is its height in inches?`, b,
          `Area = base × height, so height = ${a * b} ÷ ${a} = ${b} inches.`, { unknownPosition: "factor" });
      case "surface":
        a = int(2, 12); b = int(2, 10); c = int(1, 9);
        if (mode === 0) return task(`A box is a rectangular prism. It is ${a} cm long, ${b} cm wide, and ${c} cm tall. What is its surface area in square centimeters?`,
          2 * (a * b + a * c + b * c), `There are three pairs of faces: 2 × (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)}.`);
        if (mode === 1) return task(`A cube has edges that are ${a} inches long. What is its surface area in square inches?`, 6 * a * a,
          `Each of the 6 faces has area ${a}² = ${a * a}. So 6 × ${a * a} = ${6 * a * a}.`);
        if (mode === 2) return task(`A square pyramid has a base with sides of ${a} m. Each triangle face has height ${b + c} m. What is the surface area in square meters?`,
          num(a * a + 2 * a * (b + c)), `Base: ${a} × ${a} = ${a * a}. Four triangles: 4 × 1/2 × ${a} × ${b + c} = ${2 * a * (b + c)}. Total: ${num(a * a + 2 * a * (b + c))}.`);
        return task(`A net for a cube has six squares. The total area of the net is ${6 * a * a} square feet. How long is one edge in feet?`, a,
          `One face has area ${6 * a * a} ÷ 6 = ${a * a}. The edge is ${a} feet because ${a} × ${a} = ${a * a}.`, { unknownPosition: "start" });
      case "ratioIntro":
        a = int(2, 9); b = int(2, 9); if (a === b) b += 1; k = int(2, 12);
        if (mode === 0) return task(`A recipe uses ${a} cups of oats for every ${b} cups of milk. How many cups of milk go with ${a * k} cups of oats?`, b * k,
          `${a * k} is ${k} times ${a}. Multiply ${b} by ${k} too: ${b * k} cups.`);
        if (mode === 1) return task(`The ratio ${a} : ${b} is equivalent to ? : ${b * k}. What number is missing?`, a * k,
          `${b} × ${k} = ${b * k}, so ${a} × ${k} = ${a * k}.`, { unknownPosition: "part" });
        if (mode === 2) return choose(`Which ratios are equivalent to ${a} : ${b}?`,
          [[`${a * k} : ${b * k}`, true], [`${a + k} : ${b + k}`, false], [`${b} : ${a}`, false], [`${a * (k + 1)} : ${b * (k + 1)}`, true]],
          "Equivalent ratios multiply both numbers by the same value. Adding the same value does not keep the ratio.");
        n = int(2, 6);
        return task(`A double number line shows that ${a} red tiles go with ${b} blue tiles. How many blue tiles go with ${a * n} red tiles?`, b * n,
          `Each step on the line adds ${a} red and ${b} blue. After ${n} steps there are ${b * n} blue tiles.`,
          { visual: model("doubleNumberLine", `Double number line. Red tiles: 0, ${a}, ${2 * a}, ${3 * a}. Blue tiles: 0, ${b}, ${2 * b}, ${3 * b}.`,
            `<path d="M60 50H380M60 110H380"/>` + [0, 1, 2, 3].map(i => `<path d="M${60 + i * 90} 42v16M${60 + i * 90} 102v16"/>`
              + text(60 + i * 90, 33, a * i) + text(60 + i * 90, 140, b * i)).join("") + text(20, 55, "Red", "start") + text(20, 115, "Blue", "start"), 155) });
      case "ratioProblems":
        a = int(1, 7); b = int(2, 8); if (a === b) a += 1; k = int(2, 11);
        if (mode === 0) return task(`A class has ${a} cats for every ${b} dogs in a pet survey. There are ${(a + b) * k} pets in all. How many are cats?`, a * k,
          `Each group has ${a + b} pets. There are ${(a + b) * k} ÷ ${a + b} = ${k} groups, so ${a} × ${k} = ${a * k} cats.`);
        if (mode === 1) {
          c = a + 1; d = b;
          return choose(`Paint A mixes ${a * k} cups of blue with ${b * k} cups of white. Paint B mixes ${c} cups of blue with ${d} cups of white. Which paint is bluer?`,
            [["Paint B", true], ["Paint A", false], ["They are the same color.", false]],
            `Paint A uses ${a} blue for every ${b} white. Paint B has more blue for the same ${b} white.`);
        }
        if (mode === 2) {
          n = int(3, 9);
          return task(`A table of equivalent ratios has the rows ${a}, ${a * k} and ${b}, ${b * k}. What number goes with ${n} in the second column?`, n * k,
            `Each second-column value is ${k} times the first. So ${n} × ${k} = ${n * k}.`, { representation: "table" });
        }
        a = b + int(1, 5);
        return task(`Juice and water are mixed in a ratio of ${a} : ${b}. There are ${(a - b) * k} more cups of juice than water. How many cups of juice are there?`, a * k,
          `Each group has ${a - b} more juice. There are ${(a - b) * k} ÷ ${a - b} = ${k} groups, so ${a} × ${k} = ${a * k} cups.`);
      case "unitRates":
        n = int(3, 12); k = int(2, 15);
        if (mode === 0) {
          c = int(15, 95) / 100 + int(0, 4);
          return task(`${n} notebooks cost $${money(n * c)}. What is the cost of one notebook in dollars?`, num(c),
            `Unit price = ${money(n * c)} ÷ ${n} = ${money(c)} dollars per notebook.`);
        }
        if (mode === 1) return task(`${name} walks ${n} km in ${n * k} minutes at a steady speed. How many minutes does ${name} take for each km?`, k,
          `${n * k} ÷ ${n} = ${k} minutes per km. The other unit rate is 1/${k} km per minute.`);
        if (mode === 2) {
          a = int(3, 8); b = a + int(1, 5); c = int(2, 9); d = c + int(1, 3);
          const first = a * c, second = b * d;
          return choose(`Store A sells ${a} pens for $${first}. Store B sells ${b} pens for $${second}. Which store has the lower price per pen?`,
            [[`Store A, at $${c} per pen`, true], [`Store B, at $${d} per pen`, false]],
            `Store A: ${first} ÷ ${a} = ${c}. Store B: ${second} ÷ ${b} = ${d}. $${c} is less.`);
        }
        a = int(2, 6);
        return task(`A train goes ${n * a * 10} miles in ${a} hours at a steady speed. How far does it go in ${k} hours?`, n * 10 * k,
          `The unit rate is ${n * a * 10} ÷ ${a} = ${n * 10} miles per hour. Then ${n * 10} × ${k} = ${n * 10 * k} miles.`);
      case "fractionDivide":
        b = int(2, 9); a = int(1, b - 1); d = int(2, 9); c = int(1, d - 1);
        if (mode === 0) return task(`Find ${a}/${b} ÷ ${c}/${d}. Give a fraction or a whole number.`, fraction(a * d, b * c),
          `Multiply by the reciprocal: ${a}/${b} × ${d}/${c} = ${a * d}/${b * c} = ${fraction(a * d, b * c)}.`);
        if (mode === 1) {
          n = int(1, 9);
          return task(`How many ${c}/${d}-cup servings are in ${n * c} cup${n * c === 1 ? "" : "s"} of rice?`, fraction(n * c * d, c),
            `${n * c} ÷ ${c}/${d} = ${n * c} × ${d}/${c} = ${fraction(n * c * d, c)} servings.`);
        }
        if (mode === 2) {
          n = int(2, 15);
          return task(`${c}/${d} of a tank holds ${n} liters. How many liters does the full tank hold?`, fraction(n * d, c),
            `Full tank = ${n} ÷ ${c}/${d} = ${n} × ${d}/${c} = ${fraction(n * d, c)} liters.`);
        }
        return task(`A rectangle has an area of ${a}/${b} square meter. One side is ${c}/${d} meter. How long is the other side in meters?`, fraction(a * d, b * c),
          `Other side = ${a}/${b} ÷ ${c}/${d} = ${fraction(a * d, b * c)} meter.`);
      case "decimalAddSub":
        a = int(100, 9999) / 100; b = int(1, 999) / 10; c = int(1, 900) / 1000;
        if (mode === 0) return task(`Find ${a} + ${c}.`, num(a + c), `Line up the decimal points: ${a} + ${c} = ${num(a + c)}.`);
        if (mode === 1) return task(`Find ${num(a + b)} - ${b}.`, a, `Line up the decimal points: ${num(a + b)} - ${b} = ${a}.`);
        if (mode === 2) return task(`${name} pays with a $100 bill for items that cost $${money(a)}. How much change does ${name} get in dollars?`, num(100 - a),
          `100.00 - ${money(a)} = ${money(100 - a)} dollars.`);
        return task(`A board is ${num(a + b)} cm long. ${name} cuts off ${b} cm and then ${c} cm. How long is the board now in cm?`, num(a - c),
          `${num(a + b)} - ${b} - ${c} = ${num(a - c)} cm.`);
      case "decimalMulDiv":
        a = int(11, 99) / 10; b = int(2, 99) / 100; n = int(2, 19);
        if (mode === 0) return task(`Find ${a} × ${b}.`, num(a * b), `${a * 10} × ${b * 100} = ${num(a * b * 1000)}. Move the decimal point 3 places: ${num(a * b)}.`);
        if (mode === 1) return task(`Find ${num(a * n)} ÷ ${n}.`, a, `${num(a * n)} ÷ ${n} = ${a}. Check: ${a} × ${n} = ${num(a * n)}.`);
        if (mode === 2) return task(`Find ${num(a * n / 10)} ÷ ${n / 10}.`, a, `Multiply both numbers by 10: ${num(a * n)} ÷ ${n} = ${a}.`);
        c = int(2, 12) * 0.5;
        return task(`Grapes cost $${money(a)} per kilogram. What is the cost of ${c} kilograms in dollars?`, num(a * c), `${a} × ${c} = ${num(a * c)} dollars.`);
      case "equations":
        a = int(2, 15); b = int(3, 40);
        if (mode === 0) { c = int(1, 99) / 10; return task(`Solve x + ${c} = ${num(b + c)}.`, b, `Subtract ${c} from both sides: x = ${num(b + c)} - ${c} = ${b}.`, { unknownPosition: "start", representation: "equation" }); }
        if (mode === 1) return task(`Solve ${a}x = ${a * b}.`, b, `Divide both sides by ${a}: x = ${a * b} ÷ ${a} = ${b}.`, { unknownPosition: "factor", representation: "equation" });
        if (mode === 2) return task(`Solve x/${a} = ${b}.`, a * b, `Multiply both sides by ${a}: x = ${b} × ${a} = ${a * b}.`, { unknownPosition: "start", representation: "equation" });
        return task(`${a} identical boxes weigh ${a * b} kg in total. Solve ${a}w = ${a * b} to find w, the weight of one box in kg.`, b,
          `w = ${a * b} ÷ ${a} = ${b} kg.`, { unknownPosition: "factor" });
      case "equivalent":
        a = int(2, 9); b = int(2, 12); c = int(2, 9);
        if (mode === 0) return choose(`Which expressions are equivalent to ${a}(x + ${b})?`,
          [[`${a}x + ${a * b}`, true], [`${a}x + ${b}`, false], [`${a} + x + ${b}`, false], [`${a * b} + ${a}x`, true]],
          `Use the distributive property: ${a} × x + ${a} × ${b} = ${a}x + ${a * b}. Order of terms does not matter.`);
        if (mode === 1) return task(`${a}(x + ${b}) is equivalent to ${a}x + n. What is n?`, a * b, `Distribute: ${a} × ${b} = ${a * b}.`, { representation: "expression" });
        if (mode === 2) return task(`${a * c}x + ${a * b} = ${a}(${c}x + n). What is n?`, b, `Factor out ${a}: ${a * b} ÷ ${a} = ${b}.`, { representation: "expression" });
        return task(`${a}x + ${b} + ${c}x simplifies to nx + ${b}. What is n?`, a + c, `Combine like terms: ${a}x + ${c}x = ${a + c}x.`, { representation: "expression" });
      case "exponents": {
        const sup = ["⁰", "¹", "²", "³", "⁴", "⁵"];
        a = int(2, 9); n = a <= 3 ? int(2, 5) : int(2, 3); b = int(1, 20); c = int(2, 6);
        if (mode === 0) return task(`What is the value of ${a}${sup[n]}?`, a ** n, `${a}${sup[n]} means ${Array(n).fill(a).join(" × ")} = ${a ** n}.`);
        if (mode === 1) return task(`Find ${b} + ${a}² × ${c}.`, b + a * a * c, `Exponents first: ${a}² = ${a * a}. Then ${a * a} × ${c} = ${a * a * c}. Then add ${b}: ${b + a * a * c}.`);
        if (mode === 2) { d = int(2, 5); return task(`What is the value of (${1}/${d})${sup[n]}? Give a fraction.`, fraction(1, d ** n), `Multiply ${n} copies of 1/${d}: 1/${d ** n}.`); }
        if (a === 2 && n === 2) n = 3;
        return choose(`Which expressions equal ${a}${sup[n]}?`,
          [[`${Array(n).fill(a).join(" × ")}`, true], [`${a} × ${n}`, false], [String(a + n), false], [String(a ** n), true]],
          `${a}${sup[n]} means ${n} factors of ${a}. That equals ${a ** n}, not ${a} × ${n}.`);
      }
      case "relationships":
        k = int(2, 12); n = int(2, 25); b = int(2, 30);
        if (mode === 0) return task(`Tickets cost $${k} each. The total cost is t = ${k}n for n tickets. What is t when n = ${n}?`, k * n,
          `t = ${k} × ${n} = ${k * n} dollars.`, { representation: "equation" });
        if (mode === 1) return task(`In a table, x = 1, 2, 3 gives y = ${k}, ${2 * k}, ${3 * k}. The rule is y = kx. What is k?`, k,
          `Each y is ${k} times x, so k = ${k}.`, { representation: "table" });
        if (mode === 2) return choose(`A plant grows ${k} cm each week. Its height h depends on the number of weeks w. Which is the independent variable?`,
          [["w, the number of weeks", true], ["h, the height", false]], "The weeks change on their own. The height depends on the weeks.");
        return task(`The rule y = x + ${b} matches a graph. What is x when y = ${b + n}?`, n, `${b + n} - ${b} = ${n}.`, { representation: "equation", unknownPosition: "start" });
      case "propIntro":
        k = int(2, 15) / (r() < 0.5 ? 1 : 2); n = int(2, 9);
        if (mode === 0) return task(`A table shows x = ${n}, ${n + 2}, ${n + 5} and y = ${num(k * n)}, ${num(k * (n + 2))}, ${num(k * (n + 5))}. What is the constant of proportionality?`,
          num(k), `y ÷ x is the same each time: ${num(k * n)} ÷ ${n} = ${num(k)}.`, { representation: "table" });
        if (mode === 1) return choose(`One table pairs x = 1, 2, 3 with y = ${k + 3}, ${k + 6}, ${k + 9}. Is this a proportional relationship?`,
          [["No, y ÷ x is not the same in every row.", true], ["Yes, y grows by the same amount each time.", false]],
          `${k + 3} ÷ 1 = ${k + 3}, but ${k + 6} ÷ 2 = ${num((k + 6) / 2)}. The quotients differ.`);
        if (mode === 2) return task(`The equation y = ${num(k)}x is proportional. What is y when x = ${n + 7}?`, num(k * (n + 7)), `y = ${num(k)} × ${n + 7} = ${num(k * (n + 7))}.`, { representation: "equation" });
        return task(`${n} pounds of apples cost $${money(k * n)}. Cost is proportional to weight. What is the cost per pound in dollars?`, num(k),
          `${money(k * n)} ÷ ${n} = ${money(k)} dollars per pound.`);
      case "propGraphs":
        k = int(1, 5); n = int(1, 4); a = int(5, 12);
        if (mode === 0 || mode === 3) {
          const sx = 22, sy = 200 / (k * 8);
          const visual = model("proportionalGraph", `A straight line starts at the origin and passes through the point (${n}, ${n * k}). The x axis goes from 0 to 8.`,
            Array.from({ length: 9 }, (_, i) => `<path class="visual-grid" d="M${100 + i * sx} 20V220"/>` + text(100 + i * sx, 240, i)).join("")
            + `<path d="M100 220H290M100 220V20"/><path d="M100 220L${100 + 8 * sx} ${220 - 8 * k * sy}"/>`
            + `<circle cx="${100 + n * sx}" cy="${220 - n * k * sy}" r="4" fill="currentColor"/>` + text(108 + n * sx, 214 - n * k * sy, `(${n}, ${n * k})`, "start"), 255);
          if (mode === 0) return task("The graph shows a proportional relationship. What is the constant of proportionality?", k,
            `The line goes through (${n}, ${n * k}). ${n * k} ÷ ${n} = ${k}.`, { visual, representation: "graph" });
          return task(`The graph shows a proportional relationship. What is y when x = ${a}?`, a * k,
            `The constant is ${n * k} ÷ ${n} = ${k}. So y = ${k} × ${a} = ${a * k}.`, { visual, representation: "graph" });
        }
        if (mode === 1) return choose(`A graph of cost against hours passes through (1, ${k * 8}). What does this point tell you?`,
          [[`One hour costs $${k * 8}.`, true], [`${k * 8} hours cost $1.`, false], ["The line does not start at the origin.", false]],
          `x is hours and y is cost. The point (1, ${k * 8}) shows the unit rate.`);
        return choose(`Which graphs show a proportional relationship between x and y? One graph passes through (2, ${2 * k}).`,
          [[`A straight line through (0, 0) and (2, ${2 * k})`, true], [`A straight line through (0, ${a}) and (2, ${2 * k + a})`, false], ["A curve through (0, 0)", false]],
          "A proportional graph is a straight line through the origin.");
      case "propUsing":
        k = int(2, 9); n = int(2, 20); a = int(2, 9);
        if (mode === 0) return task(`The relationship y = ${k}x is proportional. What is x when y = ${k * n}?`, n, `x = ${k * n} ÷ ${k} = ${n}.`, { representation: "equation", unknownPosition: "start" });
        if (mode === 1) return task(`On a map, 1 cm stands for ${a * 5} km. Two towns are ${n} cm apart on the map. How far apart are they in km?`, a * 5 * n,
          `${n} × ${a * 5} = ${a * 5 * n} km.`);
        if (mode === 2) return task(`A recipe uses ${a} eggs for ${k} people. How many eggs are needed for ${k * n} people?`, a * n,
          `${k * n} people is ${n} times as many. ${a} × ${n} = ${a * n} eggs.`);
        b = k + int(1, 4);
        return choose(`Car A follows d = ${k}t. Car B follows d = ${b}t. Here t is in minutes and d is in km. Which car is faster?`,
          [["Car B", true], ["Car A", false], ["They have the same speed.", false]],
          `Car B goes ${b} km each minute. Car A goes only ${k} km each minute.`);
      case "circles":
        n = int(2, 75);
        if (mode === 0) return task(`A circle has a diameter of ${n} cm. Use 3.14 for pi. What is its circumference in cm?`, num(3.14 * n),
          `C = pi × d = 3.14 × ${n} = ${num(3.14 * n)} cm.`);
        if (mode === 1) return task(`A circle has a radius of ${n} m. Use 3.14 for pi. What is its circumference in meters?`, num(3.14 * 2 * n),
          `The diameter is 2 × ${n} = ${2 * n}. C = 3.14 × ${2 * n} = ${num(6.28 * n)} m.`);
        if (mode === 2) return task(`A circle has a radius of ${n} inches. Use 3.14 for pi. What is its area in square inches?`, num(3.14 * n * n),
          `A = pi × r² = 3.14 × ${n * n} = ${num(3.14 * n * n)} square inches.`);
        if (form % 8 === 3) return choose(`One circle has radius ${n} cm. Another has radius ${2 * n} cm. Which statements are true?`,
          [["The larger circumference is twice the smaller one.", true], ["The larger area is four times the smaller one.", true], ["The larger area is twice the smaller one.", false]],
          `Circumference is proportional to radius. Area grows with r², so doubling r gives 4 times the area.`);
        return task(`A wheel has a circumference of ${num(3.14 * n)} cm. Use 3.14 for pi. What is its diameter in cm?`, n,
          `d = C ÷ pi = ${num(3.14 * n)} ÷ 3.14 = ${n} cm.`, { unknownPosition: "start" });
      case "percentIntro":
        n = int(1, 99);
        if (mode === 0) return task(`A grid has 100 equal squares. ${n} squares are shaded. What percent of the grid is shaded?`, n,
          `${n} out of 100 is ${n}%.`);
        if (mode === 1) {
          d = pick([2, 4, 5, 10, 20, 25, 50]); a = int(1, d - 1);
          return task(`Write ${a}/${d} as a percent. Give the number only.`, num(a * 100 / d), `${a}/${d} = ${a * (100 / d)}/100 = ${num(a * 100 / d)}%.`);
        }
        if (mode === 2) { a = pick([10, 20, 25, 50, 75]); b = int(2, 40) * 4; return task(`What is ${a}% of ${b}?`, num(a * b / 100), `${a}% is ${a}/100. ${a}/100 × ${b} = ${num(a * b / 100)}.`); }
        d = pick([20, 25, 50, 200, 500]); a = int(1, d - 1);
        return task(`${name} answered ${a} of ${d} questions. What percent did ${name} answer?`, num(a * 100 / d), `${a} ÷ ${d} × 100 = ${num(a * 100 / d)}%.`);
      case "percentProp":
        a = pick([5, 10, 15, 20, 25, 30, 40, 60, 75, 80]); b = int(1, 30) * 20;
        if (mode === 0) return task(`Find ${a}% of ${b}.`, num(a * b / 100), `${a}% of ${b} = ${a} × ${b} ÷ 100 = ${num(a * b / 100)}.`);
        if (mode === 1) return task(`${num(a * b / 100)} is ${a}% of what number?`, b, `${num(a * b / 100)} ÷ ${a} × 100 = ${b}.`, { unknownPosition: "start" });
        if (mode === 2) return task(`What percent of ${b} is ${num(a * b / 100)}?`, a, `${num(a * b / 100)} ÷ ${b} × 100 = ${a}%.`, { unknownPosition: "factor" });
        return task(`A double number line shows that ${a}% matches ${num(a * b / 100)} people. How many people match 100%?`, b,
          `Divide by ${a} to find 1%, then multiply by 100: ${b} people.`);
      case "percentApply":
        b = int(4, 80) * 5; a = pick([5, 10, 15, 20, 25, 30, 40]);
        if (mode === 0) return task(`A jacket costs $${b}. It is on sale for ${a}% off. What is the sale price in dollars?`, num(b * (100 - a) / 100),
          `The discount is ${num(a * b / 100)} dollars. ${b} - ${num(a * b / 100)} = ${num(b * (100 - a) / 100)}.`);
        if (mode === 1) return task(`A meal costs $${b}. ${name} adds a ${a}% tip. What is the total in dollars?`, num(b * (100 + a) / 100),
          `Tip = ${num(a * b / 100)}. Total = ${b} + ${num(a * b / 100)} = ${num(b * (100 + a) / 100)} dollars.`);
        if (mode === 2) return task(`A shirt costs $${b}. Sales tax is ${a / 5}%. How much is the tax in dollars?`, num(b * a / 500),
          `${a / 5}% of ${b} = ${a / 5} × ${b} ÷ 100 = ${num(b * a / 500)} dollars.`);
        return task(`A town grew from ${b} people to ${num(b * (100 + a) / 100)} people. What was the percent increase?`, a,
          `The change is ${num(a * b / 100)}. ${num(a * b / 100)} ÷ ${b} × 100 = ${a}%.`, { unknownPosition: "factor" });
      case "negatives":
        a = int(1, 40); b = int(1, 40); if (a === b) b += 1;
        if (mode === 0) return task(`What is |-${a}|?`, a, `Absolute value is the distance from 0. -${a} is ${a} units from 0.`);
        if (mode === 1) return choose(`Which temperature is colder: -${a}°C or -${b}°C?`,
          [[`-${Math.max(a, b)}°C`, true], [`-${Math.min(a, b)}°C`, false]],
          `-${Math.max(a, b)} is farther below 0, so it is colder.`);
        if (mode === 2) return task(`What number is the opposite of the opposite of -${a}?`, -a, `The opposite of -${a} is ${a}. The opposite of ${a} is -${a}.`);
        return choose(`Which statements are true?`,
          [[`-${Math.max(a, b)} < -${Math.min(a, b)}`, true], [`|-${Math.max(a, b)}| > |-${Math.min(a, b)}|`, true], [`-${Math.max(a, b)} > ${Math.min(a, b)}`, false]],
          `A negative number is less than a positive number. ${Math.max(a, b)} is farther from 0 than ${Math.min(a, b)}.`);
      case "signedAddSub":
        a = int(-20, 20); b = int(-20, 20); if (!b) b = -7;
        if (mode === 0) return task(`Find ${a} + ${signed(b)}.`, a + b, `${a} + ${signed(b)} = ${a + b}.`);
        if (mode === 1) return task(`Find ${a} - ${signed(b)}.`, a - b, `Subtracting ${signed(b)} is the same as adding ${-b}. ${a} + ${signed(-b)} = ${a - b}.`);
        if (mode === 2) { a = int(-15, 10); b = int(3, 18); return task(`The temperature was ${a}°F. It dropped ${b} degrees. What is the new temperature in °F?`, a - b, `${a} - ${b} = ${a - b}°F.`); }
        a = int(5, 90); b = int(5, 60);
        return task(`A bird is ${a} m above sea level. A fish is ${b} m below sea level. What is the distance between them in meters?`, a + b,
          `${a} - (-${b}) = ${a} + ${b} = ${a + b} m.`);
      case "signedMulDiv":
        a = int(-12, 12) || 3; b = int(-12, 12) || -4;
        if (mode === 0) return task(`Find ${a} × ${signed(b)}.`, a * b, `${a} × ${signed(b)} = ${a * b}.`);
        if (mode === 1) return task(`Find ${a * b} ÷ ${signed(b)}.`, a, `${a * b} ÷ ${signed(b)} = ${a}. Check: ${a} × ${signed(b)} = ${a * b}.`);
        if (mode === 2) { a = int(2, 9); b = int(2, 8); return task(`A diver goes down ${a} m each minute. What is the change in depth after ${b} minutes in meters? Use a negative number for down.`, -a * b, `${b} × (-${a}) = ${-a * b} m.`); }
        n = int(2, 6);
        return choose(`What is the sign of the product of ${n} negative numbers?`,
          [[n % 2 ? "Negative" : "Positive", true], [n % 2 ? "Positive" : "Negative", false]],
          `Each pair of negative factors makes a positive product. With ${n} factors, the sign is ${n % 2 ? "negative" : "positive"}.`);
      case "plane": {
        a = int(-6, 6); b = int(-6, 6); c = int(-6, 6); if (b === c) c = b === 6 ? -6 : b + 1;
        const plot = points => model("coordinatePlane", `Coordinate plane from -6 to 6 on both axes. ${points.map(([x, y, l]) => `Point ${l} is at (${x}, ${y})`).join(". ")}.`,
          Array.from({ length: 13 }, (_, i) => `<path class="visual-grid" d="M${60 + i * 25} 10V310M60 ${10 + i * 25}H360"/>`).join("")
          + `<path d="M210 10V310M60 160H360"/>` + text(215, 25, "y", "start") + text(350, 155, "x") + text(203, 175, "0", "end")
          + points.map(([x, y, l]) => `<circle cx="${210 + x * 25}" cy="${160 - y * 25}" r="4" fill="currentColor"/>` + text(218 + x * 25, 154 - y * 25, l, "start")).join(""), 320);
        if (mode === 0) return task(`Point A is at (${a}, ${b}). Point B is at (${a}, ${c}). How many units apart are they?`, Math.abs(b - c),
          `They share the x-coordinate. Distance = |${b} - ${signed(c)}| = ${Math.abs(b - c)}.`, { visual: plot([[a, b, "A"], [a, c, "B"]]) });
        if (mode === 1) return task(`Reflect the point (${a}, ${b}) across the x-axis. Give the new ordered pair.`, [a, -b],
          `Reflecting across the x-axis changes the sign of y: (${a}, ${-b}).`, { answerType: "multipart", unknownPosition: "transformed-point" });
        if (mode === 2) {
          a = int(1, 6) * (r() < 0.5 ? -1 : 1); b = int(1, 6) * (r() < 0.5 ? -1 : 1);
          const quadrant = a > 0 ? b > 0 ? "I" : "IV" : b > 0 ? "II" : "III";
          return choose(`Which quadrant contains the point (${a}, ${b})?`,
            ["I", "II", "III", "IV"].map(q => [`Quadrant ${q}`, q === quadrant]),
            `x is ${a > 0 ? "positive" : "negative"} and y is ${b > 0 ? "positive" : "negative"}. That is Quadrant ${quadrant}.`, { visual: plot([[a, b, "P"]]) });
        }
        a = int(-6, -1); b = int(1, 6); c = int(-6, -1); d = int(1, 6);
        return task(`A rectangle has corners at (${a}, ${c}), (${b}, ${c}), (${b}, ${d}), and (${a}, ${d}). What is its perimeter in units?`, 2 * (b - a + d - c),
          `Width = ${b} - ${signed(a)} = ${b - a}. Height = ${d} - ${signed(c)} = ${d - c}. Perimeter = 2 × (${b - a} + ${d - c}) = ${2 * (b - a + d - c)}.`,
          { visual: plot([[a, c, "A"], [b, c, "B"], [b, d, "C"], [a, d, "D"]]) });
      }
      case "data": {
        n = pick([5, 7]);
        const values = Array.from({ length: n }, () => int(1, 12)).sort((x, y) => x - y);
        const total = values.reduce((s, v) => s + v, 0);
        if (mode === 0) {
          values[n - 1] += (n - total % n) % n; values.sort((x, y) => x - y);
          const sum = values.reduce((s, v) => s + v, 0);
          return task(`${name} counted books read by ${n} friends: ${values.join(", ")}. What is the mean?`, sum / n,
            `Add the values to get ${sum}. Divide by ${n}: ${sum} ÷ ${n} = ${sum / n}.`);
        }
        if (mode === 1) {
          const counts = {};
          for (const v of values) counts[v] = (counts[v] || 0) + 1;
          return task("The dot plot shows how many pets each student has. What is the median?", values[(n - 1) / 2],
            `Order the ${n} values. The middle value is ${values[(n - 1) / 2]}.`,
            { visual: model("dotPlot", `Dot plot from 0 to 12. ${Object.entries(counts).map(([v, c]) => `${c} dot${c > 1 ? "s" : ""} at ${v}`).join(". ")}.`,
              `<path d="M40 120H380"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${40 + i * 28} 114v12"/>` + text(40 + i * 28, 145, i)).join("")
              + Object.entries(counts).map(([v, c]) => Array.from({ length: c }, (_, j) => `<circle cx="${40 + v * 28}" cy="${104 - j * 16}" r="6" fill="currentColor"/>`).join("")).join(""), 160) });
        }
        if (mode === 2) return task(`The data set is ${values.join(", ")}. What is the range?`, values[n - 1] - values[0],
          `Range = greatest - least = ${values[n - 1]} - ${values[0]} = ${values[n - 1] - values[0]}.`);
        a = int(2, 9); b = int(1, 5);
        const set = [a - b, a - b, a, a + b, a + b];
        return task(`The data set is ${set.join(", ")}. The mean is ${a}. What is the mean absolute deviation (MAD)?`, num(4 * b / 5),
          `The distances from ${a} are ${b}, ${b}, 0, ${b}, ${b}. Their mean is ${4 * b} ÷ 5 = ${num(4 * b / 5)}.`);
      }
      case "sampling":
        n = pick([20, 25, 40, 50]); k = int(1, n - 1); a = int(2, 30) * 20;
        if (mode === 0) return task(`In a random sample of ${n} students, ${k} like soccer best. About how many of ${a * n / 20} students like soccer best?`,
          num(k * a / 20), `${k} out of ${n} is the sample rate. ${k}/${n} × ${a * n / 20} = ${num(k * a / 20)} students.`);
        if (mode === 1) return choose(`A school has ${a * n / 20} students. ${name} wants to know their favorite lunch. Which sample is most representative?`,
          [[`${n} students chosen at random from the whole school`, true], [`${n} students from ${name}'s own class`, false], [`The first ${n} students in the lunch line`, false]],
          "A random sample from the whole population gives every student the same chance to be chosen.");
        if (mode === 2) return task(`In a random sample of ${n} light bulbs, ${k} are broken. What percent of the sample is broken?`, num(k * 100 / n),
          `${k} ÷ ${n} × 100 = ${num(k * 100 / n)}%.`);
        b = int(2, 9);
        return task(`A random sample of ${n} fish has ${k} tagged fish. The lake has ${b * 10 * n} fish. About how many fish are tagged?`, b * 10 * k,
          `${k}/${n} of the fish are tagged. ${k}/${n} × ${b * 10 * n} = ${b * 10 * k}.`);
      case "probability":
        a = int(1, 9); b = int(1, 9); c = int(0, 9);
        if (mode === 0) return task(`A bag has ${a} red, ${b} blue, and ${c} green marbles. One marble is picked at random. What is the probability it is red?`,
          fraction(a, a + b + c), `There are ${a + b + c} marbles and ${a} are red. P(red) = ${a}/${a + b + c} = ${fraction(a, a + b + c)}.`);
        if (mode === 1) { k = int(1, 5); return task(`A fair number cube has sides 1 to 6. What is the probability of rolling a number greater than ${k}?`, fraction(6 - k, 6),
          `${6 - k} of the 6 numbers are greater than ${k}. P = ${fraction(6 - k, 6)}.`); }
        if (mode === 2) { d = pick([2, 4, 5, 8, 10]); k = int(1, d - 1); n = d * int(4, 30);
          return task(`A spinner has ${d} equal parts. ${k} parts are blue. About how many times will it land on blue in ${n} spins?`, n * k / d,
            `P(blue) = ${k}/${d}. ${k}/${d} × ${n} = ${n * k / d}.`); }
        k = pick([0, 0.1, 0.5, 0.9, 1]);
        return choose(`${name} draws a card from ${a + b + c + 1} cards. An event has probability ${k}. Which word best describes it?`,
          [["Impossible", k === 0], ["Unlikely", k === 0.1], ["Equally likely as not", k === 0.5], [k === 1 ? "Certain" : "Likely", k >= 0.9]],
          "A probability of 0 is impossible. A probability of 1 is certain. Values near 1 are likely.");
      default: throw new Error(`No Math 6+ task for ${key}`);
    }
  }

  function create(unit, section, seed, form) {
    const content = makeTask(section.task, rng(seed >>> 0, form), form);
    const levelGrade = Number(section.standard[0]);
    return { ...content, grade: 6, levelGrade, gradeLabel: `Grade 6 · ${COURSE.name}`, skill: section.id,
      skillName: section.title, focusArea: section.title,
      family: `${section.task}:${content.representation}:${content.unknownPosition}:${content.reasoningAction}`,
      taskForm: form % 4,
      course: { id: COURSE.id, name: COURSE.name, version: COURSE.version, unit: unit.unit, unitTitle: unit.title,
        sectionId: section.id, sectionTitle: section.title, url: unit.url },
      likelyMisconception: "Using a visible number without checking what the question asks.",
      followUp: "Try a second example of this skill. Ask the learner to explain the relationship.",
      acceptableAlternatives: content.choices ? content.choiceMode === "multiple" ? "Select every correct choice." : "Select one choice."
        : content.answerType === "fraction" ? "Equivalent fractions and decimals are accepted." : content.answerType === "multipart" ? "Give the values in order, separated by a comma." : "Give the exact value.",
      manual: false };
  }

  function standardFor(unit, section) {
    return section.standard;
  }

  const api = { course: COURSE, units, create, standardFor };
  for (const unit of units) Object.defineProperty(unit, "provider", { value: api, enumerable: false });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MathSixPlus = api;
})(typeof window !== "undefined" ? window : globalThis);
