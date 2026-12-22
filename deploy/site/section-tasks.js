(function (root) {
  "use strict";

  // Section order and names follow the public IM student unit indexes.
  const outline = {
    1: [
      ["Adding, Subtracting, and Working with Data", "Add and Subtract within 10|Show Us Your Data|What Does the Data Tell Us?", "small10|dataBuild|dataCompare"],
      ["Addition and Subtraction Story Problems", "Add To and Take From Story Problems|Put Together/Take Apart Story Problems|Compare Story Problems|All Kinds of Story Problems", "change10|parts10|compare10|story10"],
      ["Adding and Subtracting within 20", "Develop Fluency with Addition and Subtraction within 10|Add and Subtract Using Ten as a Unit|Add within 20|Subtract within 20", "small10|makeTen|add20|subtract20"],
      ["Numbers to 99", "Units of Ten|Tens and Ones|Compare Numbers to 99|Different Ways to Make a Number", "tens|place99|compare99|regroup99"],
      ["Adding within 100", "Add without Making a Ten|Make a Ten: Add 1- and 2-Digit Numbers|Make a Ten: Add within 100", "addNoCarry|addCarryOne|addCarryTwo"],
      ["Length Measurements within 120 Units", "From Direct to Indirect Comparisons|Measure by Iterating up to 120 Length Units|All Kinds of Story Problems", "lengthOrder|lengthUnits|lengthStory"],
      ["Geometry and Time", "Flat and Solid Shapes|Halves and Quarters|Tell Time in Hours and Half Hours", "solidShapes|halvesQuarters|clockHalf"],
      ["Putting It All Together", "Add and Subtract within 20|Story Problems|Numbers to 120", "small20|story20|count120"]
    ],
    2: [
      ["Adding, Subtracting, and Working with Data", "Add and Subtract within 20|Ways to Represent Data|Diagrams to Compare", "small20|dataBuild|dataCompare"],
      ["Adding and Subtracting within 100", "Add and Subtract|Decompose to Subtract|Represent and Solve Story Problems", "add100|subtractBorrow|story100"],
      ["Measuring Length", "Metric Measurement|Customary Measurement|Line Plots", "metric|customary|linePlot"],
      ["Addition and Subtraction on the Number Line", "The Structure of the Number Line|Add and Subtract on a Number Line", "numberLine|lineJumps"],
      ["Numbers to 1,000", "The Values of Three Digits|Compare and Order Numbers within 1,000", "place1000|compare1000"],
      ["Geometry, Time, and Money", "Attributes of Shapes|Halves, Thirds, and Fourths|Time on the Clock|The Value of Money", "flatShapes|thirds|clockFive|money"],
      ["Adding and Subtracting within 1,000", "Add and Subtract within 1,000, without Composition or Decomposition|Add within 1,000, Using Place-Value Strategies|Subtract within 1,000, Using Place-Value Strategies", "noCarry1000|carry1000|borrow1000"],
      ["Equal Groups", "Odd and Even|Rectangular Arrays", "evenOdd|arrays"]
    ],
    3: [
      ["Introducing Multiplication", "Interpret and Represent Data in Scaled Graphs|From Graphs to Multiplication|Represent Multiplication with Arrays and the Commutative Property", "scaledGraph|equalGroups|arrays3"],
      ["Area and Multiplication", "Concepts of Area Measurement|Relate Area to Multiplication|Find the Area of a Figure Composed of Rectangles", "areaTiles|areaMultiply|areaComposite"],
      ["Wrapping Up Addition and Subtraction within 1,000", "Add within 1,000|Subtract within 1,000|Round within 1,000|Solve Two-Step Problems", "add1000|subtract1000|round3|twoStep3"],
      ["Relating Multiplication to Division", "What Is Division?|Relate Multiplication and Division|Multiplying Greater Numbers|Dividing Greater Numbers", "divideMeaning|multiplyDivide3|multiplyTens3|divideLarge3"],
      ["Fractions as Numbers", "Introduction to Fractions|Fractions on the Number Line|Equivalent Fractions|Fraction Comparisons", "unitFraction3|fractionLine3|fractionEquivalent3|fractionCompare3"],
      ["Measuring Length, Time, Liquid Volume, and Weight", "Measurement Data on Line Plots|Weight and Liquid Volume|Problems Involving Time|Measurement Problems in Context", "measureFraction3|liquidMass3|elapsedTime3|measureStory3"],
      ["Two-Dimensional Shapes and Perimeter", "Reason with Shapes|What Is Perimeter?|Expanding on Perimeter|Design with Perimeter and Area", "shapeCategory3|perimeter3|areaPerimeter3|designPerimeter3"],
      ["Putting It All Together", "Fraction Fun|Measurement and Data|Multiplication and Division Games|Create and Design", "fractionReview3|dataReview3|multiplyDivideGame3|numberTalk3"]
    ],
    4: [
      ["Factors and Multiples", "Understand Factors and Multiples|Find Factor Pairs and Multiples", "factors|factorPairs"],
      ["Fraction Equivalence and Comparison", "Size and Location of Fractions|Equivalent Fractions|Fraction Comparison", "fractionLocation|equivalent|fractionCompare"],
      ["Extending Operations to Fractions", "Equal Groups of Fractions|Addition and Subtraction of Fractions|Addition of Tenths and Hundredths", "fractionGroups|fractionSame|tenthsAdd"],
      ["From Hundredths to Hundred-Thousands", "Decimals with Tenths and Hundredths|Place Value Relationships through 1,000,000|Compare, Order, and Round|Add and Subtract", "hundredths|largePlace|roundLarge|largeAdd"],
      ["Multiplicative Comparison and Measurement", "Multiplicative Comparison|Measurement Conversion|Let’s Put It to Work", "timesCompare|convert4|measurePlan"],
      ["Multiplying and Dividing Multi-digit Numbers", "Features of Patterns|Multi-Digit Multiplication|Multi-Digit Division|Let’s Put It to Work: Problem Solving with Large Numbers", "patterns4|multiply4|divide4|largeProblem"],
      ["Angles and Angle Measurement", "Points, Lines, Segments, Rays, and Angles|The Size of an Angle|Angle Analysis", "lines|angleSize|angleParts"],
      ["Properties of Two-dimensional Shapes", "Side Lengths, Angles, and Lines of Symmetry|Reason about Attributes to Solve Problems", "symmetry|shapeReason"],
      ["Putting It All Together", "Reason with Fractions|Whole-Number Operations|Solve Problems with Multiplication and Division|Creation and Design", "fractionCompare|largeAdd|largeProblem|design4"]
    ],
    5: [
      ["Finding Volume", "Unit Cubes and Volume|Expressions for Finding Volume|Volumes of Solid Figures", "volumeCubes|volumeExpression|volumeComposite"],
      ["Fractions as Quotients and Fraction Multiplication", "Fractions as Quotients|Fractions of Whole Numbers|Area and Fractional Side Lengths", "quotientFraction|fractionWhole|fractionArea"],
      ["Multiplying and Dividing Fractions", "Fraction Multiplication|Fraction Division|Problem Solving with Fractions", "fractionMultiply|fractionDivide|fractionProblem"],
      ["Wrapping Up Multiplication and Division with Multi-digit Numbers", "Multi-digit Multiplication Using the Standard Algorithm|Multi-digit Division Using Partial Quotients|Let’s Put It to Work", "algorithm5|partialQuotient|largeProblem5"],
      ["Place Value Patterns and Decimal Operations", "Numbers to Thousandths|Add and Subtract Decimals|Multiply Decimals|Divide Decimals", "thousandths|decimalAdd|decimalMultiply|decimalDivide"],
      ["More Decimal and Fraction Operations", "Measurement Conversions and Powers of 10|Add and Subtract Fractions with Unlike Denominators|The Size of a Product", "convert5|fractionUnlike|productSize"],
      ["Shapes on the Coordinate Grid", "The Coordinate Grid|The Hierarchy of Shapes|Numerical Patterns", "coordinate|hierarchy|patterns5"],
      ["Putting It All Together", "Multiply and Divide Whole Numbers|Apply Volume Concepts|Fraction and Decimal Operations|Creation and Design", "largeProblem5|volumeApply|fractionDecimal|design5"]
    ]
  };

  const units = Object.entries(outline).flatMap(([grade, rows]) => rows.map(([title, titles, tasks], index) => ({
    grade: Number(grade), unit: index + 1, title,
    url: `https://accessim.org/k-5/grade-${grade}/unit-${index + 1}?a=student`,
    sections: titles.split("|").map((sectionTitle, sectionIndex) => ({
      id: `G${grade}-U${index + 1}-${String.fromCharCode(65 + sectionIndex)}`,
      letter: String.fromCharCode(65 + sectionIndex), title: sectionTitle, task: tasks.split("|")[sectionIndex]
    }))
  })));
  const names = ["Amir", "Zoe", "Noor", "Leo", "Sofia", "Omar", "Ella", "Kai", "Layla", "Ben", "Sara", "Jude"];
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const frac = (a, b) => `${a / gcd(a, b)}/${b / gcd(a, b)}`;
  const decimal = n => Number(n.toFixed(3));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function model(kind, alt, body, height = 160) {
    return { type: "modelSvg", kind, alt,
      svg: `<svg viewBox="0 0 420 ${height}" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g font-family="sans-serif" font-size="15" fill="none" stroke="currentColor" stroke-width="1.5">${body}</g></svg>` };
  }
  const text = (x, y, value, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="currentColor" stroke="none">${esc(value)}</text>`;
  function tape(a, b, wholeLabel, firstLabel, secondLabel) {
    const split = 30 + 350 * a / (a + b);
    return model("tape", `A tape has two parts labeled ${firstLabel} and ${secondLabel}. The whole is labeled ${wholeLabel}.`,
      text(205, 25, `Whole: ${wholeLabel}`) + `<rect x="30" y="45" width="350" height="55"/><path d="M${split} 45v55"/>`
      + text((30 + split) / 2, 78, firstLabel) + text((split + 380) / 2, 78, secondLabel), 125);
  }
  function bars(a, b, scale = 1) {
    return model("comparisonBars", `Votes: cats ${a * scale}, dogs ${b * scale}. Each block is ${scale} vote${scale === 1 ? "" : "s"}.`,
      text(25, 42, "Cats", "start") + text(25, 92, "Dogs", "start")
      + [a, b].map((count, row) => Array.from({ length: count }, (_, i) => `<rect x="${85 + i * 26}" y="${20 + row * 50}" width="26" height="32"/>`).join("")).join("")
      + text(210, 142, `Each block = ${scale} vote${scale === 1 ? "" : "s"}`));
  }
  function line(start, step, blank = -1) {
    return model("numberLine", `Equally spaced marks: ${Array.from({ length: 6 }, (_, i) => i === blank ? "unknown" : start + i * step).join(", ")}.`,
      `<path d="M35 55H385"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${35 + i * 70} 48v14"/>` + text(35 + i * 70, 88, i === blank ? "?" : start + i * step)).join(""), 110);
  }
  function area(a, b, c, d) {
    return model("areaPartition", `Area model, not to scale. Columns ${a} and ${b}; rows ${c} and ${d}. All four products are unknown.`,
      text(170, 25, a) + text(310, 25, b) + text(38, 76, c) + text(38, 126, d)
      + `<rect x="70" y="40" width="310" height="110"/><path d="M260 40v110M70 95h310"/>`
      + text(165, 74, "A") + text(320, 74, "B") + text(165, 130, "C") + text(320, 130, "D")
      + text(210, 177, "Not to scale"), 195);
  }
  function grid(rows, columns, tileArea = "one square unit") {
    return model("array", `${rows} rows of ${columns} squares. Each square has area ${tileArea}.`,
      Array.from({ length: rows }, (_, r) => Array.from({ length: columns }, (_, c) =>
        `<rect x="${55 + c * 27}" y="${15 + r * 27}" width="27" height="27"/>`).join("")).join(""), rows * 27 + 35);
  }
  function strip(n, d) {
    return model("fractionStrip", `One whole is divided into ${d} equal parts; ${n} are shaded.`,
      Array.from({ length: d }, (_, i) => `<rect x="${30 + i * 360 / d}" y="25" width="${360 / d}" height="55"${i < n ? ' class="visual-fill" fill="#bfdbd2"' : ""}/>`).join("")
      + text(210, 108, "One whole"), 125);
  }
  function clock(h, m) {
    const hand = (angle, radius) => `<path d="M210 85L${210 + Math.sin(angle) * radius} ${85 - Math.cos(angle) * radius}"/>`;
    return model("clock", `Clock: minute hand at ${m / 5 || 12}, hour hand ${m ? "between" : "at"} ${h}${m ? ` and ${h % 12 + 1}` : ""}.`,
      `<circle cx="210" cy="85" r="67"/>` + Array.from({ length: 12 }, (_, i) => {
        const angle = (i + 1) * Math.PI / 6;
        return text(210 + Math.sin(angle) * 53, 90 - Math.cos(angle) * 53, i + 1);
      }).join("") + hand(m * Math.PI / 30, 43) + hand((h + m / 60) * Math.PI / 6, 29), 165);
  }
  function prism(l, w, h) {
    return model("prism", `A rectangular prism has length ${l}, width ${w}, and height ${h}. Not to scale.`,
      `<path d="M95 60h180v90H95zM95 60l55 -35h180l-55 35M275 60l55 -35v90l-55 35"/>`
      + text(180, 175, `${l} units`) + text(340, 95, `${w}`) + text(67, 112, `${h}`), 195);
  }
  function pointGrid(x, y, second) {
    const points = [[x, y, "P"], ...(second ? [[second[0], second[1], "Q"]] : [])];
    return model("coordinateGrid", `Coordinate grid from zero to eight on both axes. ${points.map(([a, b, label]) => `${label} is ${a} units right and ${b} units up from the origin`).join(". ")}.`,
      Array.from({ length: 9 }, (_, i) => `<path class="visual-grid" d="M${90 + i * 25} 20v200M90 ${220 - i * 25}h200"/>`
      + text(90 + i * 25, 242, i) + text(73, 225 - i * 25, i)).join("")
      + text(315, 223, "x") + text(90, 12, "y")
      + points.map(([a, b, label]) => `<circle cx="${90 + a * 25}" cy="${220 - b * 25}" r="4" fill="currentColor"/>` + text(103 + a * 25, 210 - b * 25, label)).join(""), 260);
  }
  const pad2 = n => String(n).padStart(2, "0");
  const mixedNumber = (n, d) => {
    const whole = Math.floor(n / d), part = n % d;
    return part === 0 ? String(whole) : `${whole ? `${whole} ` : ""}${frac(part, d)}`;
  };
  const fractionValue = (n, d) => n % d === 0 ? n / d : frac(n, d);
  function scaledBars(labels, values, scale, topic) {
    const steps = Math.ceil(Math.max(...values) / scale), w = 270 / steps, h = labels.length * 34;
    return model("scaledBarGraph", `Bar graph of favorite ${topic}. Each grid line counts by ${scale}. ${labels.map((label, i) => `${label}: ${values[i]}`).join(". ")}.`,
      Array.from({ length: steps + 1 }, (_, k) => `<path class="visual-grid" d="M${115 + k * w} 15V${h + 20}"/>` + text(115 + k * w, h + 40, k * scale)).join("")
      + labels.map((label, i) => text(107, 41 + i * 34, label, "end")
        + `<rect x="115" y="${24 + i * 34}" width="${values[i] / scale * w}" height="22" class="visual-fill" fill="#bfdbd2"/>`).join(""), h + 55);
  }
  function groups(count, size) {
    const w = 400 / count, r = Math.min(w / 2 - 4, 40);
    return model("equalGroups", `${count} circles. Each circle has ${size} dots.`,
      Array.from({ length: count }, (_, g) => `<circle cx="${10 + w * (g + 0.5)}" cy="70" r="${r}"/>`
        + Array.from({ length: size }, (_, i) => `<circle cx="${10 + w * (g + 0.5) + (i % 3 - 1) * 11}" cy="${70 + (Math.floor(i / 3) - (Math.ceil(size / 3) - 1) / 2) * 13}" r="4" fill="currentColor"/>`).join("")).join(""), 140);
  }
  function rectangle(l, w, top, side) {
    const W = 80 + 200 * l / Math.max(l, w), H = 30 + 90 * w / Math.max(l, w);
    return model("rectangle", `A rectangle, not to scale. The top side is labeled ${top}. The left side is labeled ${side}.`,
      `<rect x="${220 - W / 2}" y="35" width="${W}" height="${H}"/>` + text(220, 25, top) + text(210 - W / 2, 40 + H / 2, side, "end"), H + 55);
  }
  function lShape(labels) {
    const spots = { top: [130, 30, "middle"], left: [50, 115, "end"], right: [370, 150, "start"], bottomA: [130, 202, "middle"], bottomB: [280, 202, "middle"], bottom: [210, 202, "middle"] };
    const sideNames = { top: "top side", left: "left side", right: "right side", bottomA: "bottom left side", bottomB: "bottom right side", bottom: "whole bottom side" };
    return model("compositeArea", `An L-shaped figure made of a tall rectangle and a short rectangle, not to scale. ${Object.entries(labels).map(([key, value]) => `The ${sideNames[key]} is ${value}`).join(". ")}.`,
      `<path d="M60 40H200V110H360V180H60Z"/><path d="M200 110V180" stroke-dasharray="5 4"/>`
      + Object.entries(labels).map(([key, value]) => text(spots[key][0], spots[key][1], value, spots[key][2])).join(""), 215);
  }
  function fractionLine(d, wholes, point, pointLabel = "?") {
    const n = d * wholes, dx = 340 / n;
    return model("fractionNumberLine", `Number line from 0 to ${wholes}. Each whole has ${d} equal parts. A point is ${point} parts from 0. The point is labeled ${pointLabel}.`,
      `<path d="M40 60H380"/>` + Array.from({ length: n + 1 }, (_, i) => `<path d="M${40 + i * dx} ${i % d ? 52 : 46}v${i % d ? 16 : 28}"/>`
        + (i % d ? "" : text(40 + i * dx, 98, i / d))).join("")
      + `<circle cx="${40 + point * dx}" cy="60" r="6" fill="currentColor"/>` + text(40 + point * dx, 35, pointLabel), 115);
  }
  function clockMinute(h, m) {
    const hand = (angle, radius) => `<path d="M210 85L${210 + Math.sin(angle) * radius} ${85 - Math.cos(angle) * radius}"/>`;
    return model("clock", `Clock: hour hand ${m ? `between ${h} and ${h % 12 + 1}` : `at ${h}`}. Minute hand ${m} small marks after the 12.`,
      `<circle cx="210" cy="85" r="67"/>` + Array.from({ length: 60 }, (_, i) => {
        const angle = i * Math.PI / 30, inner = i % 5 ? 63 : 60;
        return `<path d="M${210 + Math.sin(angle) * inner} ${85 - Math.cos(angle) * inner}L${210 + Math.sin(angle) * 67} ${85 - Math.cos(angle) * 67}"/>`;
      }).join("") + Array.from({ length: 12 }, (_, i) => {
        const angle = (i + 1) * Math.PI / 6;
        return text(210 + Math.sin(angle) * 49, 90 - Math.cos(angle) * 49, i + 1);
      }).join("") + hand(m * Math.PI / 30, 45) + hand((h + m / 60) * Math.PI / 6, 28), 165);
  }
  function task(prompt, answer, solution, extra = {}) {
    return { prompt, answer, answerType: typeof answer === "number" ? Number.isInteger(answer) ? "integer" : "decimal" : "fraction",
      hint: "Identify what is known and what is missing. Use a model or a related calculation.",
      solution, structure: "word problem", unknownPosition: "result", representation: "story-equation",
      reasoningAction: "model", context: "applied", ...extra };
  }
  function choose(prompt, labels, answers, solution, multiple = false) {
    return task(prompt + (multiple ? " Select all that apply." : " Choose one answer."),
      multiple ? answers.map(i => String.fromCharCode(65 + i)) : String.fromCharCode(65 + answers[0]), solution,
      { answerType: multiple ? "letter-set" : "text", structure: "reasoning", reasoningAction: "compare",
        representation: "statements", unknownPosition: "relationship", choiceMode: multiple ? "multiple" : "single",
        choices: labels.map((label, i) => ({ value: String.fromCharCode(65 + i), label })) });
  }
  function arithmetic(a, b, mode, name, noun = "beads") {
    if (mode === 0) return task(`${name} has some ${noun}. After getting ${b} more, there are ${a + b}. How many were there at first?`,
      a, `${a + b} - ${b} = ${a}. Check: ${a} + ${b} = ${a + b}.`, { unknownPosition: "start", visual: tape(a, b, a + b, "?", b) });
    if (mode === 1) return task(`${name} has ${a + b} ${noun}. ${a} are red and the rest are blue. How many are blue?`, b,
      `${a + b} - ${a} = ${b}. The two parts make the whole.`, { unknownPosition: "part" });
    if (mode === 2) return choose(`${name} needs to find ${a} + ${b}. Which method gives the same total?`,
      [`Add ${a + 1} and ${b - 1}.`, `Add ${a + 1} and ${b + 1}.`, `Subtract ${b} from ${a + 1}.`], [0],
      `Moving one from one addend to the other keeps the sum ${a + b}.`);
    return task(`${name} has ${a} ${noun}. A friend has ${a + b}. How many fewer does ${name} have?`, b,
      `${a + b} - ${a} = ${b}. Compare the amounts, not their sum.`, { unknownPosition: "difference" });
  }
  function shapeTask(key, form, bank) {
    const decks = {
      solidShapes: [
        ["A cube and a ball are on a table. Which one has flat faces?", ["The cube", "The ball"], [0], "A cube has flat square faces. A ball has a curved surface."],
        ["Which objects have the shape of a cylinder?", ["A soup can", "A ball", "A straight round tube"], [0, 2], "A cylinder has two circular faces and a curved surface."],
        ["Which flat shapes can cover all the faces of a cube?", ["Six equal squares", "Six circles"], [0], "Each of a cube's six faces is a square."],
        ["A solid has one circular flat face and a pointed top. Which solid is it?", ["A cone", "A cylinder"], [0], "A cone has one circular base and a pointed top."],
        ["Which solid can roll in every direction and has no flat face?", ["A sphere", "A cube"], [0], "A sphere has one curved surface and no flat face."],
        ["Two equal squares join along one whole side. What outline do they make?", ["A rectangle", "A triangle"], [0], "Their outside boundary has four sides and four square corners."],
        ["A square is cut along one diagonal. What shape is each piece?", ["A triangle", "A rectangle"], [0], "Each piece has three straight sides, so each is a triangle."],
        ["A box has six rectangular faces. Which solid describes the box?", ["A rectangular prism", "A cone"], [0], "A rectangular prism has six rectangular faces."],
        ["Which pair can both stand on a flat circular face?", ["A cone and a cylinder", "A cube and a sphere"], [0], "Cones and cylinders have circular bases."],
        ["Which objects have only flat faces?", ["A cube", "A rectangular box", "A ball"], [0, 1], "Cubes and rectangular prisms have only flat faces."],
        ["A square is cut along a diagonal. Which shapes are made?", ["Two triangles", "Two circles"], [0], "Each half has three straight sides."],
        ["A cylinder is standing upright. Which shape is its top face?", ["A circle", "A square"], [0], "The two flat faces of a cylinder are circles."]
      ],
      hierarchy: [
        ["Which statements are always true?", ["Every square is a rectangle.", "Every rectangle is a square.", "Every square is a rhombus."], [0, 2], "Squares have four right angles and four equal sides."],
        ["A quadrilateral has four equal sides but no right angles. Which name must fit?", ["Rhombus", "Rectangle"], [0], "A rhombus has four equal sides. It need not have right angles."],
        ["A shape belongs to both the rectangle group and the rhombus group. What must it be?", ["A square", "A triangle"], [0], "It must have four right angles and four equal sides."],
        ["Which groups must contain every rectangle?", ["Quadrilaterals", "Parallelograms", "Rhombuses"], [0, 1], "Rectangles have four sides and two pairs of parallel sides, but their sides need not all be equal."],
        ["Which is a counterexample to 'every parallelogram is a rectangle'?", ["A slanted parallelogram with no right angles", "A square"], [0], "A parallelogram without right angles is not a rectangle."],
        ["Which property distinguishes a square from a rectangle that is not a square?", ["All four sides are equal.", "It has four right angles."], [0], "Both have four right angles. Only the square must have four equal sides."],
        ["A shape is a rhombus. Which extra fact proves it is also a square?", ["It has a right angle.", "It has four sides."], [0], "A rhombus with a right angle has four right angles and is a square."],
        ["Which statements about triangles are always true?", ["An equilateral triangle is isosceles.", "Every isosceles triangle is equilateral."], [0], "Using 'at least two equal sides' for isosceles, an equilateral triangle meets that definition."],
        ["Which group is contained entirely inside the parallelogram group?", ["Rectangles", "All quadrilaterals"], [0], "Every rectangle has two pairs of parallel sides. Some quadrilaterals do not."],
        ["Which attributes are shared by every square and every rhombus?", ["Four equal sides", "Two pairs of parallel sides", "Four right angles"], [0, 1], "A rhombus need not have right angles."],
        ["A rectangle has side lengths 3, 5, 3, and 5. Which group does it NOT belong to?", ["Rhombuses", "Parallelograms"], [0], "Its four sides are not equal, so it is not a rhombus."],
        ["Which condition is enough to classify a quadrilateral as a rectangle?", ["Four right angles", "One pair of equal sides"], [0], "Four right angles define a rectangle."]
      ]
    };
    const unitDecks = {
      solidShapes: [
        ["A triangle and a square touch at one corner. How many sides does the triangle still have?", ["Three", "Four"], [0], "Touching another shape does not change the triangle's three sides."],
        ["A square turns so that one corner points up. What is its name now?", ["A square", "A triangle"], [0], "Turning a shape does not change its sides or corners."],
        ["Which shapes can make a rectangle when two equal copies join along a whole side?", ["Squares", "Circles"], [0], "Two equal squares can join side by side to make a rectangle."],
        ["A cone and a cube stand on a table. Which has a pointed top?", ["The cone", "The cube"], [0], "A cone has a point above its circular base."],
        ["Which solids can leave a circular print when a flat face is pressed onto paper?", ["A cylinder", "A cone", "A cube"], [0, 1], "A cylinder and a cone have circular flat faces."],
        ["A shape has three straight sides. You make every side longer without adding any sides. What shape is it?", ["A triangle", "A rectangle"], [0], "A triangle keeps three sides when its size changes."],
        ["Two equal half-circles join along their straight sides. Which shape do they make?", ["A circle", "A square"], [0], "Two matching half-circles make one whole circle."],
        ["A cube is turned onto a different face. What changes?", ["Which face touches the table", "The number of faces"], [0], "Turning a cube changes its position, not its six faces."],
        ["A rectangle is cut across its middle, parallel to a short side. What shapes are the two pieces?", ["Rectangles", "Triangles"], [0], "Each piece has four straight sides and four square corners."],
        ["Which change keeps a triangle a triangle?", ["Turning it upside down", "Adding a fourth side"], [0], "Turning changes position, not the three sides."],
        ["Which pair has the same number of corners?", ["A square and a rectangle", "A square and a triangle"], [0], "A square and a rectangle each have four corners."],
        ["Which solid has a curved surface and two flat faces, but no pointed top?", ["A cylinder", "A cone"], [0], "A cylinder has two flat circular faces and one curved surface."]
      ],
      hierarchy: [
        ["A parallelogram has adjacent sides of 5 cm and 8 cm. Can it be a rhombus?", ["No", "Yes"], [0], "A rhombus needs all four sides equal, but these adjacent sides differ."],
        ["A rhombus has a 60-degree angle. Can it be a rectangle?", ["No", "Yes"], [0], "Every angle of a rectangle is 90 degrees."],
        ["A quadrilateral has four 90-degree angles and adjacent sides of 6 cm and 9 cm. Which names fit?", ["Rectangle", "Parallelogram", "Square"], [0, 1], "Four right angles make it a rectangle and a parallelogram, but unequal adjacent sides rule out a square."],
        ["Which extra fact turns a rectangle into a square?", ["Its adjacent sides have equal lengths.", "Its opposite sides have equal lengths."], [0], "Rectangles already have equal opposite sides. Equal adjacent sides make all four sides equal."],
        ["A triangle has sides of 4 cm, 4 cm, and 6 cm. Which name fits?", ["Isosceles", "Equilateral"], [0], "Exactly two of these side lengths are equal."],
        ["A triangle has three sides of 7 cm. Which groups contain it?", ["Equilateral triangles", "Isosceles triangles", "Quadrilaterals"], [0, 1], "Three equal sides also meet the definition of at least two equal sides."],
        ["A shape has five sides. Which group must it belong to?", ["Pentagons", "Parallelograms"], [0], "A pentagon has five sides. Parallelograms have four."],
        ["A rectangle has perimeter 28 cm and one side of 7 cm. What more specific name also fits?", ["Square", "Triangle"], [0], "Two sides use 14 cm, leaving 14 cm for two equal sides. All four sides are 7 cm."],
        ["A quadrilateral has only one pair of parallel sides. Which group can it NOT belong to?", ["Parallelograms", "Quadrilaterals"], [0], "A parallelogram requires two pairs of parallel sides."],
        ["Which property must be shared by a rectangle and a rhombus?", ["Opposite sides are parallel.", "All angles are right angles."], [0], "Both are parallelograms, but a rhombus need not have right angles."],
        ["A square has perimeter 36 cm. What is each side length?", ["9 cm", "18 cm"], [0], "Its four equal sides each measure 36 divided by 4, or 9 cm."],
        ["A triangle has sides of 5 cm, 6 cm, and 7 cm. Which description fits?", ["No sides have equal length.", "At least two sides have equal length."], [0], "All three side lengths differ."]
      ]
    };
    const rows = bank === "unit" ? unitDecks[key] : decks[key];
    const row = rows[form % rows.length];
    return { ...choose(row[0], row[1], row[2], row[3], row[2].length > 1), taskForm: form % rows.length };
  }
  // Adaptive-check geometry: questions are composed from shape attributes, not picked from a fixed list.
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffledChoice(prompt, right, wrong, solution, random) {
    const labels = [...right, ...wrong].map((label, i) => ({ label, right: i < right.length }));
    for (let i = labels.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [labels[i], labels[j]] = [labels[j], labels[i]];
    }
    const answers = labels.flatMap((item, i) => item.right ? [i] : []);
    return choose(prompt, labels.map(item => item.label), answers, solution, right.length > 1);
  }
  const solids = [
    { name: "cube", objects: ["a number cube", "an ice cube", "a toy block"], flat: 6, curved: false, point: false, face: "square" },
    { name: "sphere", objects: ["a ball", "an orange", "a marble"], flat: 0, curved: true, point: false, face: null },
    { name: "cylinder", objects: ["a soup can", "a drum", "a glue stick"], flat: 2, curved: true, point: false, face: "circle" },
    { name: "cone", objects: ["an ice cream cone", "a party hat", "a traffic cone"], flat: 1, curved: true, point: true, face: "circle" },
    { name: "rectangular prism", objects: ["a cereal box", "a brick", "a shoe box"], flat: 6, curved: false, point: false, face: "rectangle" }
  ];
  const solidTraits = [
    ["only flat faces", s => !s.curved], ["a curved surface", s => s.curved], ["a pointed top", s => s.point],
    ["a flat face shaped like a circle", s => s.face === "circle"], ["no flat faces", s => s.flat === 0], ["exactly 2 flat faces", s => s.flat === 2]
  ];
  const polygons = [["triangle", 3], ["square", 4], ["rectangle", 4], ["pentagon", 5], ["hexagon", 6]];
  const quads = {
    square: ["four sides", "two pairs of parallel sides", "four right angles", "four equal sides"],
    rectangle: ["four sides", "two pairs of parallel sides", "four right angles"],
    rhombus: ["four sides", "two pairs of parallel sides", "four equal sides"],
    parallelogram: ["four sides", "two pairs of parallel sides"],
    quadrilateral: ["four sides"]
  };
  const quadNames = Object.keys(quads);
  const article = word => /^[aeiou]/.test(word) ? `an ${word}` : `a ${word}`;
  const isA = (a, b) => quads[b].every(p => quads[a].includes(p));
  const symmetryShapes = [["square", 4], ["rectangle that is not a square", 2], ["equilateral triangle", 3], ["regular hexagon", 6],
    ["regular pentagon", 5], ["rhombus that is not a square", 2], ["isosceles triangle that is not equilateral", 1], ["triangle with three different side lengths", 0]];
  function generatedShape(key, seed) {
    const random = rng(seed);
    const pick = list => list[Math.floor(random() * list.length)];
    const int = (min, max) => min + Math.floor(random() * (max - min + 1));
    const sample = (list, count) => {
      const copy = [...list];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, count);
    };
    const name = pick(names);
    const kind = Math.floor(random() * 4);
    if (key === "solidShapes") {
      if (kind === 0) {
        const [trait, test] = pick(solidTraits);
        const right = pick(solids.filter(test)), wrong = pick(solids.filter(s => !test(s)));
        return shuffledChoice(`Which solid has ${trait}?`, [`A ${right.name}`], [`A ${wrong.name}`],
          `A ${right.name} has ${trait}. A ${wrong.name} does not.`, random);
      }
      if (kind === 1) {
        const right = pick(solids), object = pick(right.objects);
        const wrong = sample(solids.filter(s => s !== right), 2);
        return shuffledChoice(`${name} holds ${object}. Which solid has the same shape?`, [`A ${right.name}`], wrong.map(s => `A ${s.name}`),
          `${object[0].toUpperCase()}${object.slice(1)} has the shape of a ${right.name}.`, random);
      }
      if (kind === 2) {
        const right = pick(solids), other = pick(solids.filter(s => s !== right));
        const objects = sample(right.objects, 2);
        return shuffledChoice(`Which objects have the shape of a ${right.name}?`, objects, [pick(other.objects)],
          `${objects.join(" and ")} have the shape of a ${right.name}.`, random);
      }
      const [shape, sides] = pick(polygons.filter(p => p[1] <= 6));
      const count = int(2, 4);
      return task(`${name} draws ${count} ${shape}s. How many ${random() < 0.5 ? "sides" : "corners"} do the ${shape}s have altogether?`,
        count * sides, `Each ${shape} has ${sides}. ${Array(count).fill(sides).join(" + ")} = ${count * sides}.`, { representation: "attributes" });
    }
    if (key === "flatShapes") {
      if (kind < 2) {
        const [shape, sides] = pick(polygons);
        const wrong = pick(polygons.filter(p => p[1] !== sides));
        return shuffledChoice(`A closed flat shape has ${sides} straight sides and ${sides} corners. What could it be?`, [article(shape)], [article(wrong[0])],
          `${article(shape)[0].toUpperCase()}${article(shape).slice(1)} has ${sides} sides.`, random);
      }
      const a = pick(polygons), b = pick(polygons.filter(p => p !== a));
      const countA = int(1, 3), countB = int(1, 3);
      return task(`${name} uses ${countA} ${a[0]}${countA > 1 ? "s" : ""} and ${countB} ${b[0]}${countB > 1 ? "s" : ""}. How many sides is that altogether?`,
        countA * a[1] + countB * b[1], `${countA} × ${a[1]} + ${countB} × ${b[1]} = ${countA * a[1] + countB * b[1]}.`, { representation: "attributes" });
    }
    if (key === "lines") {
      if (kind < 2) {
        const degrees = pick([int(10, 85), 90, int(95, 175)]);
        const type = degrees < 90 ? "acute" : degrees === 90 ? "right" : "obtuse";
        return shuffledChoice(`An angle measures ${degrees} degrees. What kind of angle is it?`, [`${type[0].toUpperCase()}${type.slice(1)}`],
          ["Acute", "Right", "Obtuse"].filter(t => t.toLowerCase() !== type), `Acute is less than 90 degrees, right is 90, and obtuse is between 90 and 180.`, random);
      }
      const figures = [["a line", 0], ["a ray", 1], ["a line segment", 2]];
      const ends = int(0, 2);
      return shuffledChoice(`Which figure has exactly ${ends === 0 ? "no endpoints" : ends === 1 ? "one endpoint" : "two endpoints"}?`,
        [figures[ends][0][2].toUpperCase() + figures[ends][0].slice(3)], figures.filter(f => f[1] !== ends).map(f => f[0][2].toUpperCase() + f[0].slice(3)),
        "A line has no endpoints, a ray has one, and a line segment has two.", random);
    }
    if (key === "symmetry") {
      const [shape, lines] = pick(symmetryShapes);
      if (kind < 2) return task(`How many lines of symmetry does ${article(shape)} have?`, lines,
        `${article(shape)[0].toUpperCase()}${article(shape).slice(1)} has ${lines} line${lines === 1 ? "" : "s"} of symmetry.`, { representation: "attributes" });
      const right = symmetryShapes.filter(s => s[1] === lines).map(s => article(s[0]));
      const wrong = sample(symmetryShapes.filter(s => s[1] !== lines), 2).map(s => article(s[0]));
      return shuffledChoice(`Which shapes have exactly ${lines} line${lines === 1 ? "" : "s"} of symmetry?`, right, wrong,
        `Count the folds that make matching halves.`, random);
    }
    // hierarchy and shapeReason
    if (kind === 0) {
      const a = pick(quadNames), b = pick(quadNames.filter(n => n !== a));
      return shuffledChoice(`Is every ${a} also ${article(b)}?`, [isA(a, b) ? "Yes" : "No"], [isA(a, b) ? "No" : "Yes"],
        `${article(b)[0].toUpperCase()}${article(b).slice(1)} must have ${quads[b].join(", ")}. ${isA(a, b) ? `Every ${a} has these.` : `Not every ${a} does.`}`, random);
    }
    if (kind === 1) {
      const a = pick(quadNames.slice(0, 4));
      const props = ["two pairs of parallel sides", "four right angles", "four equal sides"];
      const right = props.filter(p => quads[a].includes(p)), wrong = props.filter(p => !quads[a].includes(p));
      if (!wrong.length) wrong.push("exactly one pair of parallel sides");
      return shuffledChoice(`Which properties must every ${a} have?`, right, wrong, `Every ${a} has ${quads[a].join(", ")}.`, random);
    }
    if (kind === 2 && key === "hierarchy") {
      const side = int(3, 15), shape = pick(["square", "rhombus"]);
      return task(`${article(shape)[0].toUpperCase()}${article(shape).slice(1)} has a perimeter of ${side * 4} cm. How long is each side, in centimeters?`, side,
        `All four sides of ${article(shape)} are equal. ${side * 4} ÷ 4 = ${side}.`, { representation: "attributes" });
    }
    if (kind === 2) {
      const long = int(6, 15), short = int(2, long - 1);
      return task(`A rectangle has a perimeter of ${2 * (long + short)} cm. One side is ${long} cm. How long is the side next to it, in centimeters?`, short,
        `Opposite sides are equal. ${2 * (long + short)} - 2 × ${long} = ${2 * short}, and ${2 * short} ÷ 2 = ${short}.`, { representation: "attributes" });
    }
    const sides = pick([[int(3, 9), "all"], [int(3, 9), "two"], [int(4, 6), "none"]]);
    const s = sides[0];
    const lengths = sides[1] === "all" ? [s, s, s] : sides[1] === "two" ? [s, s, s + int(1, Math.min(3, s - 1))] : [s, s + 1, s + 2 + int(0, 2)];
    const labels = { all: "All three sides are equal.", two: "Exactly two sides are equal.", none: "No sides are equal." };
    return shuffledChoice(`A triangle has sides of ${lengths.join(" cm, ")} cm. Which description fits?`, [labels[sides[1]]],
      Object.entries(labels).filter(([k]) => k !== sides[1]).map(([, v]) => v), `Compare the three side lengths: ${lengths.join(", ")}.`, random);
  }
  const generatedShapeKeys = ["solidShapes", "flatShapes", "lines", "symmetry", "hierarchy", "shapeReason"];
  function generatedTask(key, seed, grade) {
    const random = rng(seed);
    const pick = list => list[Math.floor(random() * list.length)];
    const int = (min, max) => min + Math.floor(random() * (max - min + 1));
    const name = pick(names), other = pick(names.filter(value => value !== name));
    const noun = pick(["shells", "cards", "beads", "stickers", "buttons", "counters"]);
    const mode = int(0, 3);
    const choice = (prompt, right, wrong, solution) => shuffledChoice(prompt, [right], wrong, solution, random);
    const story = (a, b, kind = mode, object = noun) => {
      const total = a + b;
      if (kind === 0) return task(`${name} had some ${object}. After getting ${b} more, there are ${total}. How many were there at first?`, a,
        `${total} - ${b} = ${a}. Check: ${a} + ${b} = ${total}.`, { unknownPosition: "start", visual: tape(a, b, total, "?", b) });
      if (kind === 1) return task(`${name} has ${total} ${object}. ${a} are red. The rest are blue. How many are blue?`, b,
        `${total} - ${a} = ${b}.`, { unknownPosition: "part" });
      if (kind === 2) return task(`${name} has ${a} ${object}. ${other} has ${total}. How many more does ${other} have?`, b,
        `${total} - ${a} = ${b}.`, { unknownPosition: "difference" });
      return task(`${name} has ${a} ${object} and gets ${b} more. How many are there now?`, total,
        `${a} + ${b} = ${total}.`, { visual: tape(a, b, "?", a, b) });
    };
    let a, b, c, d;
    function fractionComparison() {
      const form = key === "fractionReview3" ? int(0, 3) : mode, dens = [2, 3, 4, 6, 8];
      let n1, d1, n2, d2;
      if (form % 2 === 0) { d1 = d2 = pick(dens); n1 = int(1, d1 + 2); n2 = int(1, d1 + 2); while (n2 === n1) n2 = int(1, d1 + 2); }
      else { n1 = n2 = int(1, 5); d1 = pick(dens); d2 = pick(dens.filter(value => value !== d1)); }
      const more = n1 * d2 > n2 * d1, sign = more ? ">" : "<";
      const why = d1 === d2 ? `The parts are the same size. ${n1} ${n1 === 1 ? "part" : "parts"} is ${more ? "more" : "less"} than ${n2}.`
        : `Both have ${n1} ${n1 === 1 ? "part" : "parts"}. A part of 1/${Math.min(d1, d2)} is larger than a part of 1/${Math.max(d1, d2)}.`;
      if (form < 2) return choice(`${name} compares ${n1}/${d1} and ${n2}/${d2}. Which statement is true?`, `${n1}/${d1} ${sign} ${n2}/${d2}`,
        [`${n1}/${d1} ${more ? "<" : ">"} ${n2}/${d2}`, `${n1}/${d1} = ${n2}/${d2}`], why);
      const food = pick(["pizza", "pie", "cake", "sandwich", "granola bar"]);
      return choice(`${name} eats ${n1}/${d1} of a ${food}. ${other} eats ${n2}/${d2} of a ${food} of the same size. Who eats more?`,
        more ? name : other, [more ? other : name], why);
    }
    if (generatedShapeKeys.includes(key)) {
      if (key === "lines") {
        const labels = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "Q", "R", "S", "T"];
        const first = pick(labels), second = pick(labels.filter(label => label !== first));
        const kind = int(0, 2), kinds = ["line", "ray", "line segment"];
        const endpoints = ["no endpoints", `one endpoint at ${first}`, `two endpoints at ${first} and ${second}`];
        return choice(`${name} draws through points ${first} and ${second}. The drawing has ${endpoints[kind]}. What figure is it?`,
          kinds[kind], kinds.filter((_, i) => i !== kind), "A line has no endpoints. A ray has one. A line segment has two.");
      }
      if (key === "symmetry") {
        const index = int(0, symmetryShapes.length - 1), [shape, count] = symmetryShapes[index];
        const second = pick(symmetryShapes.filter((_, i) => i !== index));
        return task(`${name} draws ${article(shape)}. ${other} draws ${article(second[0])}. How many lines of symmetry do they have altogether?`, count + second[1],
          `${shape}: ${count}. ${second[0]}: ${second[1]}. ${count} + ${second[1]} = ${count + second[1]}.`, { representation: "attributes" });
      }
      const result = generatedShape(key, seed);
      result.prompt = `${name} studies shapes. ${result.prompt.replace("What could it be?", "What shape is it?")}`;
      return result;
    }
    switch (key) {
      case "small10": case "small20": case "change10": case "story10": case "story20": case "parts10": case "compare10":
        c = ["small20", "story20"].includes(key) ? 20 : 10;
        a = int(1, c - 1); b = int(c === 20 ? Math.max(1, 11 - a) : 1, c - a);
        if (key === "parts10" && mode % 2) return shuffledChoice(`${name} has ${a + b} ${noun}. ${a} are red. Which equations find the blue amount?`,
          [`${a} + ? = ${a + b}`, `${a + b} - ${a} = ?`], [`${a + b} + ${a} = ?`], `${a + b} - ${a} = ${b}.`, random);
        if (key === "compare10") return story(a, b, mode % 2 ? 3 : 2);
        if (["change10", "story10", "story20"].includes(key) && mode % 2) return task(`${name} had ${a + b} ${noun}. Some were given away. Now there are ${a}. How many were given away?`, b,
          `${a + b} - ${a} = ${b}.`, { unknownPosition: "change" });
        return story(a, b, key === "parts10" ? 1 : mode);
      case "makeTen": case "add20":
        a = int(5, 9); b = int(11 - a, 9);
        return mode % 2 ? task(`${name} finds ${a} + ${b} by making ten. Split ${b} into ${10 - a} and what number?`, b - (10 - a),
          `${a} + ${10 - a} = 10. ${b} - ${10 - a} = ${b - (10 - a)}.`, { unknownPosition: "part" })
          : task(`${name} uses ten to find ${a} + ${b}. What is the sum?`, a + b,
            `${a} + ${10 - a} = 10. 10 + ${b - (10 - a)} = ${a + b}.`);
      case "subtract20":
        a = int(11, 19); b = int(a - 9, Math.min(14, a - 1));
        return task(`${name} has ${a} ${noun} and removes ${b}. Subtract through ten. How many remain?`, a - b,
          `${a} - ${a - 10} = 10. Then subtract ${b - (a - 10)}: ${a - b}.`);
      case "dataBuild": case "dataCompare":
        a = int(1, grade === 1 ? 10 : 12); b = int(1, grade === 1 ? 10 : 12);
        if (key === "dataBuild") return choice(`${name} records ${a} cat votes and ${b} dog votes. Which record is correct?`,
          `Cats: ${"|".repeat(a)}. Dogs: ${"|".repeat(b)}`, [`Cats: ${"|".repeat(a + 1)}. Dogs: ${"|".repeat(b)}`, `Cats: ${"|".repeat(a)}. Dogs: ${"|".repeat(b + 1)}`],
          `Count one mark per vote: ${a} for cats and ${b} for dogs.`);
        return task(mode % 2 ? `${name} compares the votes. How many more votes does the larger group have?` : `${name} counts the votes. How many votes are there altogether?`,
          mode % 2 ? Math.abs(a - b) : a + b, mode % 2 ? `${Math.max(a, b)} - ${Math.min(a, b)} = ${Math.abs(a - b)}.` : `${a} + ${b} = ${a + b}.`,
          { visual: bars(a, b), representation: "bar-graph", unknownPosition: mode % 2 ? "difference" : "total" });
      case "tens":
        a = int(1, 9); b = int(0, a);
        return mode % 2 ? task(`${name} has ${a} bundles of ten ${noun}. How many ${noun} are there?`, a * 10, `${a} tens = ${a * 10}.`)
          : task(`${name} has ${a} bundles of ten ${noun}. ${b} bundles are used. How many ${noun} remain?`, (a - b) * 10,
            `${a} - ${b} = ${a - b} tens. That is ${(a - b) * 10}.`);
      case "place99": case "regroup99":
        a = int(1, 9); b = int(0, 9); c = int(1, a);
        return mode % 2 ? task(`${name} has ${a - c} tens and ${b + 10 * c} ones. Write the number.`, a * 10 + b,
          `${b + 10 * c} ones make ${c} tens and ${b} ones. ${a} tens and ${b} ones = ${a * 10 + b}.`)
          : task(`${name} shows ${a * 10 + b} with ${a - c} tens and some ones. How many ones are needed?`, b + c * 10,
            `Trade ${c} tens for ${c * 10} ones. ${b} + ${c * 10} = ${b + c * 10}.`, { unknownPosition: "representation" });
      case "compare99": case "compare1000":
        d = key === "compare99" ? 99 : 999; a = int(10, d); b = int(10, d); c = int(10, d);
        if (mode % 2) return choice(`${name} compares ${a} and ${b}. Which statement is true?`, a === b ? `${a} = ${b}` : `${Math.max(a, b)} > ${Math.min(a, b)}`,
          [a === b ? `${a} > ${b}` : `${Math.min(a, b)} > ${Math.max(a, b)}`], "Compare the highest place where the digits differ.");
        return task(`Order ${a}, ${b}, and ${c} from least to greatest. What is the middle number?`, [a, b, c].sort((x, y) => x - y)[1],
          `The order is ${[a, b, c].sort((x, y) => x - y).join(", ")}.`);
      case "addNoCarry": case "addCarryOne": case "addCarryTwo": case "add100":
        if (key === "addNoCarry") { a = int(1, 7) * 10 + int(0, 8); b = int(1, 9 - Math.floor(a / 10)) * 10 + int(0, 9 - a % 10); }
        else { a = int(1, 7) * 10 + int(1, 9); b = (key === "addCarryOne" ? 0 : int(1, 8 - Math.floor(a / 10)) * 10) + int(10 - a % 10, 9); }
        return mode % 2 ? task(`${name} adds ${a} + ${b}. How many tens are in the total?`, Math.floor((a + b) / 10),
          `${a} + ${b} = ${a + b}. This is ${Math.floor((a + b) / 10)} tens and ${(a + b) % 10} ones.`) : story(a, b, 3);
      case "subtractBorrow":
        a = int(3, 9) * 10 + int(0, 8); b = int(1, Math.floor(a / 10) - 1) * 10 + int(a % 10 + 1, 9);
        return mode % 2 ? task(`${name} solves ${a} - ${b}. Trade one ten for ones. How many ones are available now?`, a % 10 + 10,
          `${a} becomes ${Math.floor(a / 10) - 1} tens and ${a % 10 + 10} ones.`)
          : task(`${name} has ${a} ${noun} and uses ${b}. How many remain?`, a - b, `Trade one ten for ones. ${a} - ${b} = ${a - b}.`);
      case "story100": case "lengthStory":
        a = int(10, key === "lengthStory" ? 100 : 80); b = int(1, (key === "lengthStory" ? 120 : 100) - a);
        return story(a, b, mode, key === "lengthStory" ? "centimeter tiles" : noun);
      case "lengthOrder":
        {
          const objects = ["ribbon", "pencil", "rope", "stick", "key", "crayon", "brush", "scarf"];
          const first = pick(objects), second = pick(objects.filter(x => x !== first)), third = pick(objects.filter(x => x !== first && x !== second));
          return shuffledChoice(`${name} compares lengths. A ${first} is longer than a ${second}. The ${second} is longer than a ${third}. Which statements are true?`,
            [`The ${first} is longer than the ${third}.`, `The ${third} is shorter than the ${second}.`], [`The ${second} is longer than the ${first}.`],
            `From shortest to longest: ${third}, ${second}, ${first}.`, random);
        }
      case "lengthUnits":
        a = int(1, 110); b = int(1, Math.min(10, 120 - a));
        return mode % 2 ? task(`${name} measures a ribbon with ${a + b} equal clips. ${a} clips are in place. How many more are needed?`, b,
          `${a + b} - ${a} = ${b}. Place equal clips end to end without gaps.`)
          : task(`${name}'s ribbon is ${a} cubes long. Another ribbon is ${b} cubes longer. How long is the other ribbon?`, a + b, `${a} + ${b} = ${a + b} cubes.`);
      case "count120":
        a = int(1, 110); b = int(1, Math.min(10, 119 - a));
        return mode % 2 ? task(`${name} starts at ${a}. Count on ${b}, then count back one. Where does the count stop?`, a + b - 1, `${a} + ${b} - 1 = ${a + b - 1}.`)
          : task(`${name}'s chart shows ${a}, ?, ${a + 2}, ${a + 3}. What number is missing?`, a + 1, `Count by ones: ${a + 1}.`);
      case "halvesQuarters": case "thirds":
        d = key === "thirds" ? pick([2, 3, 4]) : pick([2, 4]); a = int(1, d - 1);
        c = pick(["sandwich", "square", "circle", "rectangle", "piece of paper", "pizza"]);
        if (mode % 2) return choice(`${name} cuts a ${c} into ${d} equal parts. What is one part called?`,
          d === 2 ? "One half" : d === 3 ? "One third" : "One fourth", [d === 2 ? "One fourth" : "One half", "One whole"], `One of ${d} equal parts is 1/${d} of the whole.`);
        return task(`${name} divides a ${c} into ${d} equal parts and shades ${a}. How many parts remain unshaded?`, d - a,
          `${d} - ${a} = ${d - a}.`, { visual: strip(a, d), representation: "equal-parts" });
      case "clockHalf": case "clockFive":
        a = int(1, 12); b = key === "clockHalf" ? pick([0, 30]) : int(0, 11) * 5; c = `${a}:${String(b).padStart(2, "0")}`;
        return { ...choice(`${name} looks at the clock before ${pick(["lunch", "school", "art", "music", "a game", "reading", "a walk", "dinner"])}. What time is shown?`, c,
          [`${a % 12 + 1}:${String(b).padStart(2, "0")}`, `${a}:${String((b + 30) % 60).padStart(2, "0")}`], `The hour is ${a}. The minutes are ${b}.`), visual: clock(a, b) };
      case "metric": case "customary":
        a = int(0, 20); b = int(1, key === "metric" ? 90 : 36); c = key === "metric" ? "centimeters" : "inches";
        return task(`${name} measures a ${pick(["ribbon", "pencil", "stick", "rope", "strip"])}. It starts at ${a} and ends at ${a + b} on a ruler. What is its length in ${c}?`, b,
          `${a + b} - ${a} = ${b} ${c}. Measure the distance between the marks.`);
      case "linePlot":
        a = int(1, 15); c = [int(1, 5), int(1, 5), int(1, 5)]; b = int(0, 1);
        d = mode % 2 ? c.slice(b + 1) : c;
        return task(mode % 2 ? `${name} measures pencils. How many pencils are longer than ${a + b} centimeters?` : `${name} measures pencils. How many pencils are shown in the plot?`,
          d.reduce((x, y) => x + y, 0), `Count the marks ${mode % 2 ? `above lengths greater than ${a + b}` : "at all lengths"}: ${d.join(" + ")} = ${d.reduce((x, y) => x + y, 0)}.`,
          { visual: model("linePlot", c.map((count, i) => `${a + i} cm: ${count} pencils`).join(". ") + ".",
            `<path d="M70 150H350"/>` + c.map((count, i) => text(110 + i * 100, 175, a + i) + Array.from({ length: count }, (_, j) => text(110 + i * 100, 135 - j * 25, "X")).join("")).join(""), 200) });
      case "numberLine":
        a = int(0, 70); b = pick([1, 2, 5, 10]); c = int(1, 4);
        return task(`${name} reads the number line. What number belongs at the question mark?`, a + b * c,
          `Each interval is ${b}. ${a} + ${c} × ${b} = ${a + b * c}.`, { visual: line(a, b, c), representation: "number-line" });
      case "lineJumps":
        a = int(1, 70); b = int(1, 2) * 10; c = int(1, 9);
        return mode % 2 ? task(`${name} starts at ${a + b + c} on a number line. Jump left ${b}, then left ${c}. Where does the point end?`, a,
          `${a + b + c} - ${b} - ${c} = ${a}.`)
          : task(`${name} jumps from ${a} to ${a + b + c}. First jump right ${b}. How long is the last jump?`, c,
            `${a + b + c} - ${a} = ${b + c}. ${b + c} - ${b} = ${c}.`);
      case "place1000":
        a = int(1, 9); b = int(0, 9); c = int(0, 9);
        return mode % 2 ? task(`${name} shows ${a * 100 + b * 10 + c} with ${a - 1} hundreds and ${c} ones. How many tens are needed?`, b + 10,
          `Trade one hundred for ten tens. ${b} + 10 = ${b + 10} tens.`)
          : task(`A number has ${a} hundreds, ${b} tens, and ${c} ones. What number is 100 less?`, a * 100 + b * 10 + c - 100,
            `${a * 100 + b * 10 + c} - 100 = ${a * 100 + b * 10 + c - 100}.`);
      case "money":
        a = int(0, 7); b = int(1, 8); c = int(0, 9); d = a * 10 + b * 5 + c;
        if (mode % 2) { const price = int(1, d); return task(`${name} has ${a} dimes, ${b} nickels, and ${c} pennies. A sticker costs ${price} cents. How many cents remain?`, d - price,
          `The coins total ${a} × 10 + ${b} × 5 + ${c} = ${d} cents. ${d} - ${price} = ${d - price}.`); }
        return task(`${name} has ${a} dimes, ${b} nickels, and ${c} pennies. How many cents is that?`, d, `${a} × 10 + ${b} × 5 + ${c} = ${d} cents.`);
      case "noCarry1000": case "carry1000": case "borrow1000":
        if (key === "noCarry1000") {
          a = int(1, 7) * 100 + int(0, 8) * 10 + int(0, 8);
          b = int(1, 9 - Math.floor(a / 100)) * 100 + int(0, 9 - Math.floor(a / 10) % 10) * 10 + int(0, 9 - a % 10);
        } else if (key === "carry1000") {
          a = int(1, 6) * 100 + int(5, 9) * 10 + int(1, 9);
          b = int(1, 8 - Math.floor(a / 100)) * 100 + int(9 - Math.floor(a / 10) % 10, 9) * 10 + int(10 - a % 10, 9);
        } else {
          a = int(3, 9) * 100 + int(1, 9) * 10 + int(0, 8);
          b = int(1, Math.floor(a / 100) - 1) * 100 + int(0, Math.floor(a / 10) % 10 - 1) * 10 + int(a % 10 + 1, 9);
          if (mode % 2) return task(`${name} solves ${a} - ${b}. Trade one ten for ones. Give the new tens and ones counts, in order.`,
            [Math.floor(a / 10) % 10 - 1, a % 10 + 10], `${a} becomes ${Math.floor(a / 100)} hundreds, ${Math.floor(a / 10) % 10 - 1} tens, and ${a % 10 + 10} ones.`, { answerType: "multipart", unknownPosition: "regrouping" });
          return task(`${name} has ${a} ${noun} and uses ${b}. How many remain?`, a - b, `${a} - ${b} = ${a - b}. Trade one ten for ones.`);
        }
        return mode % 2 ? task(`${name} adds ${a} + ${b}. How many hundreds are in the total?`, Math.floor((a + b) / 100),
          `${a} + ${b} = ${a + b}. There are ${Math.floor((a + b) / 100)} hundreds.`) : story(a, b, 3);
      case "evenOdd":
        a = int(1, 20); b = int(1, 20);
        return mode % 2 ? choice(`${name} puts ${a} ${noun} into pairs. Is ${a} odd or even?`, a % 2 ? "Odd" : "Even", [a % 2 ? "Even" : "Odd"],
          `${Math.floor(a / 2)} pairs use ${a - a % 2} counters. ${a % 2} remains.`)
          : choice(`${name} adds ${a} and ${b}. Is the sum odd or even?`, (a + b) % 2 ? "Odd" : "Even", [(a + b) % 2 ? "Even" : "Odd"], `${a} + ${b} = ${a + b}. The sum is ${(a + b) % 2 ? "odd" : "even"}.`);
      case "arrays":
        a = int(2, 4); b = int(2, 5); c = pick(["buttons", "tiles", "stickers", "counters"]);
        return task(`${name} arranges ${c} in the shown rows. ${mode % 2 ? "Add one row" : "Remove one row"}. How many ${c} are there now?`, (a + (mode % 2 ? 1 : -1)) * b,
          `${a + (mode % 2 ? 1 : -1)} rows of ${b} make ${(a + (mode % 2 ? 1 : -1)) * b}.`, { visual: grid(a, b) });
      case "factors": case "factorPairs":
        a = int(2, 10); b = int(2, Math.floor(100 / a)); c = a * b;
        if (mode % 2) {
          d = int(2, c - 1); while (c % d === 0) d = int(2, c - 1);
          return choice(`${name} finds factor pairs of ${c}. Which pair has product ${c}?`, `${a} and ${b}`, [`${d} and ${Math.floor(c / d)}`, `${a} and ${b + 1}`],
            `${a} × ${b} = ${c}. Both numbers are factors of ${c}.`);
        }
        return task(`${name} puts ${c} chairs in ${a} equal rows with none left over. How many chairs are in each row?`, b,
          `${c} ÷ ${a} = ${b}. ${a} and ${b} form a factor pair.`);
      case "fractionLocation":
        d = pick([2, 3, 4, 5, 6, 8, 10, 12]); a = int(1, d * 2 - 1);
        if (mode % 2) return task(`${name} marks ${d} equal intervals from 0 to 1 on a number line. What fraction is ${a} intervals from zero?`, frac(a, d),
          `Each interval is 1/${d}. ${a} intervals give ${frac(a, d)}.`);
        a = int(1, d - 1);
        return task(`${name} shades part of a whole. What fraction remains unshaded?`, frac(d - a, d),
          `${d} - ${a} = ${d - a} parts remain. The fraction is ${frac(d - a, d)}.`, { visual: strip(a, d) });
      case "equivalent":
        d = pick([2, 3, 4, 5, 6, 8, 10, 12]); a = int(1, d - 1); b = int(2, 10);
        return task(`${name} completes ${a}/${d} = ?/${d * b}. What is the missing numerator?`, a * b,
          `Multiply both numerator and denominator by ${b}. ${a} × ${b} = ${a * b}.`);
      case "fractionCompare":
        b = pick([2, 3, 4, 5, 6, 8, 10, 12]); d = pick([2, 3, 4, 5, 6, 8, 10, 12]); a = int(1, b); c = int(1, d);
        return choice(`${name} compares ${a}/${b} and ${c}/${d}. Which statement is true?`,
          `${a}/${b} ${a * d === c * b ? "=" : a * d > c * b ? ">" : "<"} ${c}/${d}`,
          [`${a}/${b} ${a * d === c * b ? ">" : a * d > c * b ? "<" : ">"} ${c}/${d}`, `${a}/${b} ${a * d === c * b ? "<" : "="} ${c}/${d}`],
          `Use equal-sized parts: ${a * d}/${b * d} and ${c * b}/${b * d}. Compare the numerators.`);
      case "fractionGroups": case "fractionSame":
        d = pick([2, 3, 4, 5, 6, 8, 10, 12]); a = int(1, d - 1); b = int(2, 9);
        if (key === "fractionGroups") return mode % 2 ? task(`${name} fills ${b} equal bottles with ${frac(a * b, d)} liters altogether. How many liters are in each bottle?`, frac(a, d),
          `${b} × ${a}/${d} = ${frac(a * b, d)}. Each bottle holds ${frac(a, d)} liters.`)
          : task(`${name} fills ${b} bottles with ${a}/${d} liter each. How many liters is that altogether?`, frac(a * b, d), `${b} × ${a}/${d} = ${frac(a * b, d)}.`);
        c = int(1, d * 2); a = int(c, d * 3);
        return task(`${name} has ${a}/${d} meters of string and uses ${c}/${d} meters. How much remains? Give a fraction.`, frac(a - c, d),
          `Subtract the numerators: (${a} - ${c})/${d} = ${frac(a - c, d)}.`);
      case "tenthsAdd":
        a = int(1, 9); b = int(1, 99);
        return mode % 2 ? task(`${name} completes ${a}/10 + ?/100 = ${a * 10 + b}/100. What is the missing numerator?`, b,
          `${a}/10 = ${a * 10}/100. ${a * 10 + b} - ${a * 10} = ${b}.`)
          : task(`${name} adds ${a}/10 and ${b}/100. Give the sum as a fraction.`, frac(a * 10 + b, 100), `${a}/10 = ${a * 10}/100. The sum is ${frac(a * 10 + b, 100)}.`);
      case "hundredths": case "thousandths":
        d = key === "hundredths" ? 100 : 1000; a = int(1, d * 9);
        return mode % 2 ? task(`How many ${d === 100 ? "hundredths" : "thousandths"} are in ${decimal(a / d)}?`, a, `${decimal(a / d)} = ${a}/${d}.`)
          : task(`Write ${a}/${d} as a decimal.`, decimal(a / d), `${a} ÷ ${d} = ${decimal(a / d)}.`);
      case "largePlace":
        b = pick([10, 100]); a = int(1000, Math.floor(999999 / b));
        return task(`${name} multiplies ${a} by ${b}. What is the new number?`, a * b,
          `Each shift left multiplies a digit value by ten. ${a} × ${b} = ${a * b}.`);
      case "roundLarge":
        a = int(10000, 999999); b = pick([10, 100, 1000, 10000]);
        return task(`A town has ${a} people. Round this number to the nearest ${b}.`, Math.round(a / b) * b,
          `${a} rounds to ${Math.round(a / b) * b}. Check the digit just right of the rounding place.`);
      case "largeAdd":
        a = int(10000, 700000); b = int(1000, 999999 - a); return story(a, b, mode, "tickets");
      case "timesCompare":
        a = int(2, 90); b = int(2, 12);
        return mode % 2 ? task(`${name} has ${a * b} ${noun}, ${b} times as many as ${other}. How many does ${other} have?`, a,
          `${a * b} ÷ ${b} = ${a}.`, { unknownPosition: "referent" })
          : task(`${name}'s ribbon is ${a * b} cm long. ${other}'s is ${a} cm long. How many times as long is the first?`, b,
            `${a * b} ÷ ${a} = ${b}.`, { unknownPosition: "multiplier" });
      case "convert4": case "convert5":
        a = key === "convert4" ? int(1, 30) : int(1, 300) / 10; b = int(1, Math.floor(a * 100));
        return mode % 2 ? task(`${name}'s ribbon is ${decimal(a * 1000)} millimeters long. What is its length in meters?`, a, `${decimal(a * 1000)} ÷ 1000 = ${a} meters.`)
          : task(`${name}'s ribbon is ${a} meters long. Cut off ${b} centimeters. How many centimeters remain?`, decimal(a * 100 - b),
            `${a} m = ${decimal(a * 100)} cm. ${decimal(a * 100)} - ${b} = ${decimal(a * 100 - b)} cm.`);
      case "measurePlan": case "design4":
        a = int(3, 30); b = int(2, 20); c = int(1, b);
        return mode % 2 ? task(`${name}'s garden is ${a} m long and ${b} m wide. A ${c} m gate needs no fence. How many meters of fence are needed?`, 2 * (a + b) - c,
          `Perimeter: 2 × (${a} + ${b}) = ${2 * (a + b)}. Subtract the gate: ${2 * (a + b) - c}.`)
          : task(`${name}'s rectangular display has area ${a * b} square meters and width ${b} meters. What is its length?`, a, `${a * b} ÷ ${b} = ${a} meters.`);
      case "patterns4":
        a = int(1, 100); b = int(1, 20); c = int(2, 15);
        return task(`${name}'s pattern starts at ${a} and adds ${b} each step. What is the value after ${c} steps?`, a + b * c, `${a} + ${c} × ${b} = ${a + b * c}.`);
      case "multiply4": case "algorithm5":
        a = int(key === "multiply4" ? 12 : 102, key === "multiply4" ? 99 : 499); b = int(12, 49);
        if (mode % 2) return task(`${name} uses the standard algorithm for ${a} × ${b}. What partial product comes from the tens digit of ${b}?`, a * (b - b % 10),
          `The tens digit represents ${b - b % 10}. ${a} × ${b - b % 10} = ${a * (b - b % 10)}.`, { unknownPosition: "partial-product", representation: "algorithm" });
        return task("Use the area model to find the whole product.", a * b,
          `${a - a % 10} × ${b - b % 10} + ${a % 10} × ${b - b % 10} + ${a - a % 10} × ${b % 10} + ${a % 10} × ${b % 10} = ${a * b}.`,
          { visual: area(a - a % 10, a % 10, b - b % 10, b % 10), representation: "area-model" });
      case "divide4": case "partialQuotient":
        a = int(21, 99); b = key === "divide4" ? int(2, 9) : int(12, 49); c = Math.floor(a / 10) * 10;
        return mode % 2 ? task(`${name} divides ${a * b} by ${b}. Subtract ${c * b}, giving a partial quotient of ${c}. What partial quotient remains?`, a - c,
          `${a * b} - ${c * b} = ${(a - c) * b}. ${(a - c) * b} ÷ ${b} = ${a - c}.`, { unknownPosition: "partial-quotient" })
          : task(`${name} packs ${a * b} tiles in boxes of ${b}. How many boxes are filled?`, a, `${c * b} makes ${c} groups. ${(a - c) * b} makes ${a - c} more. Total: ${a}.`);
      case "largeProblem": case "largeProblem5":
        a = int(21, 99); b = key === "largeProblem" ? int(2, 9) : int(12, 49); c = int(1, b - 1); d = int(1, a - 1);
        return mode % 2 ? task(`${name} plans buses for ${a * b + c} students. Each bus holds ${b}. What is the fewest number of buses needed?`, a + 1,
          `${a} buses hold ${a * b}. ${c} students remain, so one more bus is needed.`)
          : task(`${name} has ${a} boxes of ${b} books. ${d * b} books are donated. How many remain?`, (a - d) * b, `${a} × ${b} - ${d * b} = ${(a - d) * b}.`);
      case "angleSize":
        a = int(1, 179); b = int(1, 30);
        return choice(`${name} draws an angle of ${a} degrees. One ray becomes ${b} cm longer without turning. What is the angle measure now?`, `${a} degrees`,
          [`${a + b} degrees`, `${a + 1} degrees`].filter((value, i, list) => list.indexOf(value) === i), `Ray length does not change the turn. The angle remains ${a} degrees.`);
      case "angleParts":
        c = pick([90, 180]); a = int(1, c - 1);
        return task(`${name} draws two adjacent angles making ${c} degrees. One angle is ${a} degrees. How many degrees is the other?`, c - a, `${c} - ${a} = ${c - a} degrees.`);
      case "volumeApply": case "design5":
        a = int(2, 9); b = int(2, 9); c = int(2, 12);
        return mode % 2 ? task(`${name} designs a box with volume ${a * b * c} cubic units, length ${a}, and width ${b}. What height is needed?`, c,
          `${a * b * c} ÷ (${a} × ${b}) = ${c} units.`, { visual: prism(a, b, "?"), unknownPosition: "height" })
          : task(`${name}'s box is ${a} by ${b} by ${c} units. Only the height doubles. How many more unit cubes fit?`, a * b * c,
            `The extra height is ${c} units. ${a} × ${b} × ${c} = ${a * b * c} more cubes.`, { visual: prism(a, b, c) });
      case "volumeCubes": case "volumeExpression":
        a = int(2, 9); b = int(2, 9); c = int(2, 12);
        if (mode % 2) return task(`${name}'s prism has ${a * b} cubes in each layer and volume ${a * b * c} cubic units. How many layers are there?`, c,
          `${a * b * c} ÷ ${a * b} = ${c} layers.`, { visual: prism(a, b, "?"), unknownPosition: "height" });
        if (key === "volumeExpression") return { ...shuffledChoice("Which expressions give the volume of this prism?", [`(${a} × ${b}) × ${c}`, `${a} × (${b} × ${c})`],
          [`${a} + ${b} + ${c}`], `Multiply the three dimensions. The volume is ${a * b * c} cubic units.`, random), visual: prism(a, b, c) };
        return task(`${name}'s prism has ${c} full layers. This drawing shows one layer. How many unit cubes fill the prism?`, a * b * c,
          `${a} × ${b} = ${a * b} cubes per layer. ${a * b} × ${c} = ${a * b * c}.`, { visual: grid(a, b) });
      case "volumeComposite":
        a = [int(2, 10), int(2, 10), int(2, 10)]; b = [int(2, 10), int(2, 10), int(2, 10)]; c = a.reduce((x, y) => x * y, 1); d = b.reduce((x, y) => x * y, 1);
        return task(`Two prisms join without overlap. Their dimensions are ${a.join(" by ")} and ${b.join(" by ")} units. Find the total volume.`, c + d,
          `${a.join(" × ")} = ${c}. ${b.join(" × ")} = ${d}. Add: ${c} + ${d} = ${c + d}.`);
      case "quotientFraction":
        a = int(1, 12); b = int(2, 12);
        return task(`${name} shares ${a} ${pick(["sandwiches", "pizzas", "loaves"])} equally among ${b} children. What fraction of one whole does each child get?`, frac(a, b), `${a} ÷ ${b} = ${frac(a, b)}.`);
      case "fractionWhole":
        b = int(2, 12); a = int(1, b - 1); c = int(2, 20);
        return task(`${name} has ${b * c} ${noun}. ${a}/${b} are red. How many are red?`, a * c, `${b * c} ÷ ${b} = ${c}. ${c} × ${a} = ${a * c}.`);
      case "fractionArea": case "fractionMultiply":
        b = int(2, 12); d = int(2, 12); a = int(1, b - 1); c = int(1, d + 3);
        return task(`${name}'s rectangle is ${a}/${b} meter long and ${c}/${d} meter wide. What is its area in square meters?`, frac(a * c, b * d), `${a}/${b} × ${c}/${d} = ${frac(a * c, b * d)}.`);
      case "fractionDivide":
        b = int(2, 12); a = int(2, 12);
        return mode % 2 ? task(`${name} shares 1/${b} liter equally among ${a} cups. How many liters go in each cup? Give a fraction.`, frac(1, a * b), `1/${b} ÷ ${a} = 1/${a * b}.`)
          : task(`${name} cuts ${a} meters of ribbon into 1/${b}-meter pieces. How many pieces are made?`, a * b, `${a} ÷ (1/${b}) = ${a * b}.`);
      case "fractionProblem":
        a = int(2, 12); b = int(2, 12); c = int(1, a - 1); d = int(2, 8);
        return mode % 2 ? task(`${name} has ${a} liters of soup and uses ${c} liters. The rest fills 1/${b}-liter bowls. How many bowls are filled?`, (a - c) * b,
          `${a} - ${c} = ${a - c}. ${a - c} ÷ (1/${b}) = ${(a - c) * b}.`)
          : task(`${name}'s recipe uses 1/${b} cup of oil. Make 1/${d} of the recipe. How many cups of oil are needed?`, frac(1, b * d), `1/${d} × 1/${b} = 1/${b * d}.`);
      case "decimalAdd":
        a = int(100, 999); b = int(1, a); c = decimal(a / 100); d = decimal(b / 100);
        return mode % 2 ? task(`${name} has ${c} liters and uses ${d} liters. How many liters remain?`, decimal((a - b) / 100), `${c} - ${d} = ${decimal((a - b) / 100)}.`)
          : task(`${name}'s ropes are ${c} meters and ${d} meters long. What is their total length?`, decimal((a + b) / 100), `${c} + ${d} = ${decimal((a + b) / 100)}.`);
      case "decimalMultiply":
        a = int(11, 99); b = int(1, 9);
        return task(`Fabric costs ${(a / 10).toFixed(2)} per meter. ${name} buys ${b / 10} meter. What is the cost in dollars?`, decimal(a * b / 100), `${a / 10} × ${b / 10} = ${decimal(a * b / 100)}.`);
      case "decimalDivide":
        a = int(2, 30); b = int(1, 19);
        return mode % 2 ? task(`${name} fills ${a} bottles equally with ${decimal(a * b / 10)} liters. How many liters are in each bottle?`, b / 10, `${decimal(a * b / 10)} ÷ ${a} = ${b / 10}.`)
          : task(`${name} cuts ${decimal(a * b / 10)} meters of ribbon into ${b / 10}-meter pieces. How many pieces are made?`, a, `${decimal(a * b / 10)} ÷ ${b / 10} = ${a}.`);
      case "fractionUnlike":
        b = int(2, 12); d = int(2, 12); while (d === b) d = int(2, 12); a = int(1, b - 1); c = int(1, d - 1);
        if (mode % 2 && a * d < c * b) { [a, c] = [c, a]; [b, d] = [d, b]; }
        return task(`${name} ${mode % 2 ? "subtracts" : "adds"} ${mode % 2 ? `${c}/${d} from ${a}/${b}` : `${a}/${b} and ${c}/${d}`}. Give the result as a fraction.`, frac(a * d + (mode % 2 ? -1 : 1) * c * b, b * d),
          `Use denominator ${b * d}. ${a * d}/${b * d} ${mode % 2 ? "-" : "+"} ${c * b}/${b * d} = ${frac(a * d + (mode % 2 ? -1 : 1) * c * b, b * d)}.`);
      case "productSize":
        a = int(2, 30); b = int(2, 12); c = int(1, b - 1); d = int(b + 1, b * 2);
        return shuffledChoice(`${name} compares products without multiplying. Which products are less than ${a}?`, [`${a} × ${c}/${b}`, `${a} × 1/${b}`].filter((x, i, list) => list.indexOf(x) === i),
          [`${a} × ${d}/${b}`, `${a} × 1`], "A positive factor less than one makes a positive number smaller.", random);
      case "coordinate":
        a = int(0, 7); b = int(0, 7); c = int(1, 8 - a); d = int(1, 8 - b);
        return mode % 2 ? task(`Point P moves ${c} units right and ${d} units up. Give the new ordered pair.`, [a + c, b + d],
          `Add ${c} to x and ${d} to y. The new point is (${a + c}, ${b + d}).`, { answerType: "multipart", visual: pointGrid(a, b), unknownPosition: "transformed-point" })
          : task("Travel from P to Q using only right and up moves. How many unit moves are needed?", c + d, `${c} right + ${d} up = ${c + d} moves.`, { visual: pointGrid(a, b, [a + c, b + d]) });
      case "patterns5":
        a = int(1, 12); b = int(2, 5); c = int(2, 20);
        return task(`Two patterns start at zero. A adds ${a}. B adds ${a * b}. When A is ${a * c}, what is B?`, a * b * c, `B is ${b} times A. ${a * c} × ${b} = ${a * b * c}.`);
      case "fractionDecimal":
        a = int(1, 12); b = pick([2, 4, 5, 10]); c = int(1, 99);
        return task(`${name} adds ${a}/${b} and ${c / 100}. Give the sum as a decimal.`, decimal(a / b + c / 100),
          `${a}/${b} = ${decimal(a / b)}. ${decimal(a / b)} + ${c / 100} = ${decimal(a / b + c / 100)}.`);
      case "scaledGraph": case "dataReview3": {
        const [topic, labels] = pick([["fruits", ["Apples", "Bananas", "Grapes", "Pears"]], ["pets", ["Cats", "Dogs", "Fish", "Birds"]],
          ["sports", ["Soccer", "Tennis", "Swimming", "Running"]], ["colors", ["Red", "Blue", "Green", "Yellow"]], ["snacks", ["Popcorn", "Pretzels", "Carrots", "Crackers"]]]);
        if (key === "dataReview3" && mode >= 2) {
          a = int(3, 9); b = int(2, 8);
          if (mode === 2) {
            c = int(1, a * b - 1);
            return task(`${name} designs a tiny house room. It is ${a} feet long and ${b} feet wide. A rug covers ${c} square feet. How many square feet are not covered?`,
              a * b - c, `The room has ${a} × ${b} = ${a * b} square feet. ${a * b} - ${c} = ${a * b - c}.`, { visual: rectangle(a, b, `${a} ft`, `${b} ft`) });
          }
          c = int(2, 6); d = int(2, 6);
          return task(`${name} plans a tiny house with two rooms. One room is ${a} by ${b} feet. The other is ${c} by ${d} feet. What is the total area in square feet?`,
            a * b + c * d, `${a} × ${b} = ${a * b}. ${c} × ${d} = ${c * d}. ${a * b} + ${c * d} = ${a * b + c * d}.`);
        }
        c = key === "scaledGraph" ? pick([2, 5, 10]) : pick([5, 10, 20]);
        const values = labels.map(() => int(1, 9) * c);
        const i = int(0, 3); let j = int(0, 2); if (j >= i) j++;
        while (values[j] === values[i]) values[j] = int(1, 9) * c;
        const [hi, lo] = values[i] > values[j] ? [i, j] : [j, i];
        const extra = { visual: scaledBars(labels, values, c, topic), representation: "bar-graph" };
        const intro = `${name} asks ${key === "scaledGraph" ? "a class" : "the whole school"} about favorite ${topic}. Each grid line counts by ${c}.`;
        if (mode === 0) return task(`${intro} How many students chose ${labels[i].toLowerCase()}?`, values[i], `The ${labels[i]} bar ends at ${values[i]}.`, extra);
        if (mode === 1) return task(`${intro} How many more students chose ${labels[hi].toLowerCase()} than ${labels[lo].toLowerCase()}?`, values[hi] - values[lo],
          `${values[hi]} - ${values[lo]} = ${values[hi] - values[lo]}.`, { ...extra, unknownPosition: "difference" });
        if (mode === 2) return task(`${intro} How many students chose ${labels[i].toLowerCase()} or ${labels[j].toLowerCase()}?`, values[i] + values[j],
          `${values[i]} + ${values[j]} = ${values[i] + values[j]}.`, extra);
        return task(`${intro} How many students answered in all?`, values.reduce((x, y) => x + y, 0),
          `${values.join(" + ")} = ${values.reduce((x, y) => x + y, 0)}.`, extra);
      }
      case "equalGroups": case "divideMeaning": {
        const [box, item] = pick([["bags", "apples"], ["boxes", "crayons"], ["plates", "cookies"], ["vases", "flowers"], ["packs", "stickers"], ["cups", "straws"], ["bowls", "grapes"]]);
        a = int(2, mode === 3 ? 8 : 9); b = int(2, mode === 3 ? 6 : 10); c = a * b;
        if (key === "equalGroups") {
          if (mode === 0) return task(`${name} has ${a} ${box}. Each one holds ${b} ${item}. How many ${item} are there in all?`, c,
            `${a} groups of ${b} is ${a} × ${b} = ${c}.`, { representation: "equal-groups" });
          if (mode === 1) return choice(`${name} has ${a} ${box} with ${b} ${item} in each. Which expression shows the total?`, `${a} × ${b}`,
            [`${a} + ${b}`, `${a + b} × ${b}`], `There are ${a} groups of ${b}. That is ${a} × ${b}.`);
          if (mode === 2) return choice(`${name} writes ${a} × ${b} for ${pick(["apples", "crayons", "cookies", "stickers"])} in ${box}. What does ${a} × ${b} mean here?`,
            `${a} groups of ${b}`, [`${a} more than ${b}`, `${a + b} groups of ${b}`], `The first factor counts the groups. The second factor tells how many are in each group.`);
          return task(`${name} draws equal groups of dots. How many dots are there in all?`, c, `${a} groups of ${b} is ${a} × ${b} = ${c}.`,
            { visual: groups(a, b), representation: "equal-groups" });
        }
        if (mode === 0) return task(`${name} puts ${c} ${item} into ${a} ${box} equally. How many ${item} go in each one?`, b,
          `${c} ÷ ${a} = ${b}. Check: ${a} × ${b} = ${c}.`, { unknownPosition: "group-size" });
        if (mode === 1) return task(`${name} has ${c} ${item}. Each of the ${box} gets ${b}. How many ${box} are filled?`, a,
          `${c} ÷ ${b} = ${a}. Check: ${a} × ${b} = ${c}.`, { unknownPosition: "groups" });
        if (mode === 2) return choice(`${name} shares ${c} ${item} equally among ${a} friends. Which expression finds each share?`, `${c} ÷ ${a}`,
          [`${c} × ${a}`, `${c} - ${a}`], `Sharing equally is division. ${c} ÷ ${a} = ${b}.`);
        return { ...choice(`${name} puts ${c} dots into equal groups. Which equation matches the drawing?`, `${c} ÷ ${a} = ${b}`,
          [`${c} ÷ ${a} = ${b + 1}`, `${c} + ${a} = ${b}`], `There are ${a} groups with ${b} dots in each. ${c} ÷ ${a} = ${b}.`), visual: groups(a, b) };
      }
      case "arrays3":
        a = int(2, 9); b = int(2, 10); while (b === a) b = int(2, 10);
        if (mode === 0) return task(`${name} puts ${pick(["chairs", "tiles", "stamps", "counters", "cupcakes", "plants"])} in this array. How many are there in all?`, a * b,
          `${a} rows of ${b} is ${a} × ${b} = ${a * b}.`, { visual: grid(a, b), representation: "array" });
        if (mode === 1) return { ...shuffledChoice(`${name} looks at this array. Which expressions describe it?`, [`${a} × ${b}`, `${b} × ${a}`], [`${a} + ${b}`],
          `There are ${a} rows of ${b} and ${b} columns of ${a}. Both products are ${a * b}.`, random), visual: grid(a, b) };
        if (mode === 2) return task(`${name} sets up ${a} rows of ${b} chairs. Then ${name} makes ${b} equal rows instead. How many chairs are in each row?`, a,
          `The total is ${a * b}. ${a * b} ÷ ${b} = ${a}. Turning an array does not change the total.`, { unknownPosition: "factor" });
        return task(`${name} knows ${a} × ${b} = ${a * b}. What is ${b} × ${a}?`, a * b,
          `Changing the order of the factors does not change the product. ${b} × ${a} = ${a * b}.`, { representation: "equation" });
      case "areaTiles":
        a = int(mode === 3 ? 3 : 2, 8); b = int(2, 10);
        if (mode === 0) return task(`${name} covers a rectangle with square tiles. There are no gaps or overlaps. What is the area in square units?`, a * b,
          `${a} rows of ${b} tiles is ${a * b} square units.`, { visual: grid(a, b) });
        if (mode === 1) return task(`${name} builds a rectangle with ${a} rows of square tiles. Each row has ${b} tiles. What is the area in square units?`, a * b,
          `${a} × ${b} = ${a * b} square units.`);
        if (mode === 2) {
          c = int(2, 8); d = int(2, 10); while (c * d === a * b) d = int(2, 10);
          return choice(`${name} builds Rectangle A with ${a} rows of ${b} tiles. Rectangle B has ${c} rows of ${d} tiles. Which has the greater area?`,
            a * b > c * d ? "Rectangle A" : "Rectangle B", [a * b > c * d ? "Rectangle B" : "Rectangle A"], `A has ${a * b} square units. B has ${c * d} square units.`);
        }
        return task(`${name} has ${a} rows of ${b} square tiles. ${name} removes one row. What is the new area in square units?`, (a - 1) * b,
          `${a - 1} rows of ${b} tiles is ${(a - 1) * b} square units.`, { visual: grid(a, b) });
      case "areaMultiply": {
        a = int(2, 10); b = int(2, 10); const unit = pick(["centimeters", "meters", "inches", "feet"]);
        if (mode === 0) return task(`${name} draws a rectangle that is ${a} ${unit} long and ${b} ${unit} wide. What is its area in square ${unit}?`, a * b,
          `Area = length × width. ${a} × ${b} = ${a * b} square ${unit}.`, { visual: rectangle(a, b, `${a} ${unit}`, `${b} ${unit}`) });
        if (mode === 1) return task(`${name} has a rectangle with an area of ${a * b} square ${unit}. One side is ${a} ${unit}. How long is the other side, in ${unit}?`, b,
          `${a} × ? = ${a * b}. ${a * b} ÷ ${a} = ${b}.`, { visual: rectangle(a, b, `${a} ${unit}`, "?"), unknownPosition: "factor" });
        if (mode === 2) return { ...choice(`${name} wants the area of this rectangle in square ${unit}. Which expression gives the area?`, `${a} × ${b}`,
          [`${a} + ${b}`, `${a} + ${b} + ${a} + ${b}`], `Multiply the side lengths. ${a} × ${b} = ${a * b}.`), visual: rectangle(a, b, `${a} ${unit}`, `${b} ${unit}`) };
        return task(`${name} covers a floor with square tiles. Each tile is 1 foot on each side. The floor is ${a} feet by ${b} feet. How many tiles are needed?`, a * b,
          `${a} rows of ${b} tiles is ${a} × ${b} = ${a * b} tiles.`);
      }
      case "areaComposite": {
        a = int(2, 6); b = int(2, 6); c = int(4, 9); d = int(1, c - 1);
        const [word, unit] = pick([["centimeters", "cm"], ["meters", "m"], ["feet", "ft"], ["inches", "in"]]);
        const both = { left: `${c} ${unit}`, right: `${d} ${unit}`, bottomA: `${a} ${unit}`, bottomB: `${b} ${unit}` };
        const missing = { top: `${a} ${unit}`, left: `${c} ${unit}`, right: `${d} ${unit}`, bottom: `${a + b} ${unit}` };
        const steps = `${a} × ${c} = ${a * c}. ${b} × ${d} = ${b * d}.`;
        if (mode === 0) return task(`${name} splits this figure into two rectangles. What is the area of the figure in square ${word}?`, a * c + b * d,
          `${steps} ${a * c} + ${b * d} = ${a * c + b * d}.`, { visual: lShape(both), representation: "area-model" });
        if (mode === 1) return task(`${name} finds the missing side first. What is the area of the figure in square ${word}?`, a * c + b * d,
          `The short rectangle is ${a + b} - ${a} = ${b} ${word} wide. ${steps} The total is ${a * c + b * d}.`, { visual: lShape(missing), representation: "area-model" });
        if (mode === 2) return { ...choice(`${name} wants the area of this figure. Which expression gives the area in square ${word}?`, `${a} × ${c} + ${b} × ${d}`,
          [`${a + b} × ${c}`, `${a} × ${d} + ${b} × ${c}`], `Split the figure into two rectangles. ${steps}`), visual: lShape(both) };
        return task(`${name} looks at the short rectangle on the right. What is its area in square ${word}?`, b * d,
          `Its width is ${a + b} - ${a} = ${b} ${word}. ${b} × ${d} = ${b * d}.`, { visual: lShape(missing), representation: "area-model" });
      }
      case "add1000":
        a = int(100, 800); b = int(100, 999 - a);
        if (mode === 0) return task(`${name} reads ${a} pages one month and ${b} pages the next month. How many pages is that in all?`, a + b,
          `${a} + ${b} = ${a + b}. Add hundreds, tens, and ones.`);
        if (mode === 1) return story(a, b, 3, pick(["tickets", "beads", "stamps", "seeds", "points"]));
        if (mode === 2) return task(`${name} adds ${a} + ${b} with the standard algorithm. What is the sum?`, a + b,
          `${a} + ${b} = ${a + b}. Regroup when a place has ten or more.`, { representation: "algorithm" });
        return task(`${name} solves ${a} + ? = ${a + b}. What is the missing number?`, b, `${a + b} - ${a} = ${b}.`, { unknownPosition: "change" });
      case "subtract1000":
        a = int(200, 999); b = int(100, a - 1);
        if (mode === 0) return task(`${name} has ${a} ${noun}. ${name} gives away ${b}. How many ${noun} are left?`, a - b,
          `${a} - ${b} = ${a - b}. Check: ${a - b} + ${b} = ${a}.`);
        if (mode === 1) return story(b, a - b, 2, pick(["points", "stamps", "steps", "tickets"]));
        if (mode === 2) return task(`${name} subtracts ${a} - ${b} with the standard algorithm. What is the difference?`, a - b,
          `${a} - ${b} = ${a - b}. Decompose a ten or a hundred when needed.`, { representation: "algorithm" });
        return task(`${name} solves ${a} - ? = ${a - b}. What is the missing number?`, b, `${a} - ${a - b} = ${b}.`, { unknownPosition: "change" });
      case "round3": {
        a = int(10, 98) * 10 + int(1, 9);
        const context = pick([`A school has ${a} students.`, `A farm has ${a} chickens.`, `A theater has ${a} seats.`, `A book has ${a} pages.`, `A jar holds ${a} beads.`]);
        const ten = Math.round(a / 10) * 10, hundred = Math.round(a / 100) * 100, low = Math.floor(a / 100) * 100;
        if (mode === 0) return task(`${context} ${name} rounds ${a} to the nearest ten. What number does ${name} get?`, ten,
          `${a} is between ${Math.floor(a / 10) * 10} and ${Math.floor(a / 10) * 10 + 10}. It is closer to ${ten}.`);
        if (mode === 1) return task(`${context} ${name} rounds ${a} to the nearest hundred. What number does ${name} get?`, hundred,
          `${a} is between ${low} and ${low + 100}. It is closer to ${hundred}.`);
        if (mode === 2) return task(`${context} Between which two multiples of 100 is ${a}? Give the smaller one first.`, [low, low + 100],
          `${low} < ${a} < ${low + 100}.`, { answerType: "multipart", unknownPosition: "interval" });
        return choice(`${context} ${name} rounds ${a} to the nearest hundred. Which answer is correct?`, String(hundred),
          [String(low === hundred ? hundred + 100 : hundred - 100), String(ten)].filter(value => value !== String(hundred)),
          `${a} is between ${low} and ${low + 100}. It is closer to ${hundred}.`);
      }
      case "twoStep3":
        if (mode === 0) {
          a = int(10, 200); b = int(2, 9); c = int(2, 10);
          return task(`${name} has ${a} ${noun}. ${name} buys ${b} packs with ${c} ${noun} in each pack. How many ${noun} does ${name} have now?`, a + b * c,
            `${b} × ${c} = ${b * c}. ${a} + ${b * c} = ${a + b * c}.`, { structure: "two-step" });
        }
        if (mode === 1) {
          a = int(2, 9); b = int(2, 10); c = int(5, 50);
          return task(`${name} has ${a * b + c} ${noun}. ${name} keeps ${c} and shares the rest equally with ${a} friends. How many does each friend get?`, b,
            `${a * b + c} - ${c} = ${a * b}. ${a * b} ÷ ${a} = ${b}.`, { structure: "two-step" });
        }
        if (mode === 2) {
          a = int(2, 9); b = int(2, 10); c = int(1, a * b - 1);
          return task(`A store has ${a} boxes with ${b} ${pick(["eggs", "cups", "plates", "jars"])} in each box. ${c} of them break. How many are not broken?`, a * b - c,
            `${a} × ${b} = ${a * b}. ${a * b} - ${c} = ${a * b - c}.`, { structure: "two-step" });
        }
        a = int(2, 9); b = int(2, 10); c = int(1, a * b - 1);
        return task(`${name} earns ${b} dollars each week for ${a} weeks. Then ${name} spends ${c} dollars. How many dollars are left?`, a * b - c,
          `${a} × ${b} = ${a * b}. ${a * b} - ${c} = ${a * b - c}.`, { structure: "two-step" });
      case "multiplyDivide3": case "multiplyDivideGame3":
        a = int(2, 10); b = int(2, 10); c = a * b;
        if (key === "multiplyDivideGame3" && mode === 2) {
          const pairs = [];
          for (let x = 2; x <= 10; x++) for (let y = x; y <= 10; y++) if (x * y === c) pairs.push(`${x} × ${y}`);
          return shuffledChoice(`${name} plays a card game. Which facts have a product of ${c}?`, pairs.slice(0, 3), [`${a} × ${b + 1}`],
            `${pairs.slice(0, 3).join(" and ")} make ${c}. ${a} × ${b + 1} = ${a * (b + 1)}.`, random);
        }
        if (key === "multiplyDivideGame3") {
          if (mode === 0) return task(`${name} flips two cards in a game. The cards show ${a} and ${b}. What is their product?`, c, `${a} × ${b} = ${c}.`, { representation: "equation" });
          if (mode === 1) return task(`${name} draws the card ${c} ÷ ${a}. What is the quotient?`, b, `${a} × ${b} = ${c}. So ${c} ÷ ${a} = ${b}.`, { representation: "equation" });
          return task(`${name} sets out ${a} rows of cards. Each row has ${b} cards. How many cards are there?`, c, `${a} × ${b} = ${c}.`);
        }
        if (mode === 0) return task(`${name} solves ${a} × ? = ${c}. What is the missing number?`, b, `${c} ÷ ${a} = ${b}. Check: ${a} × ${b} = ${c}.`,
          { unknownPosition: "factor", representation: "equation" });
        if (mode === 1) return task(`${name} solves ? × ${b} = ${c}. What is the missing number?`, a, `${c} ÷ ${b} = ${a}. Check: ${a} × ${b} = ${c}.`,
          { unknownPosition: "factor", representation: "equation" });
        if (mode === 2) return task(`${name} thinks of a multiplication fact to find ${c} ÷ ${a}. What is the quotient?`, b,
          `${a} × ${b} = ${c}. So ${c} ÷ ${a} = ${b}.`, { representation: "equation" });
        return choice(`${name} wants to find ${c} ÷ ${a}. Which multiplication fact helps?`, `${a} × ${b} = ${c}`,
          [`${a} × ${b + 1} = ${a * (b + 1)}`, `${a} + ${b} = ${a + b}`], `Division asks for a missing factor. ${a} × ${b} = ${c}, so ${c} ÷ ${a} = ${b}.`);
      case "multiplyTens3":
        a = int(2, 9); b = int(2, 9);
        if (mode === 0) return task(`${name} solves ${a} × ${b * 10}. What is the product?`, a * b * 10,
          `${a} × ${b} tens = ${a * b} tens. That is ${a * b * 10}.`, { representation: "equation" });
        if (mode === 1) {
          c = int(11, 19);
          return task(`${name} finds ${a} × ${c} by splitting ${c} into 10 and ${c - 10}. What is the product?`, a * c,
            `${a} × 10 = ${a * 10}. ${a} × ${c - 10} = ${a * (c - 10)}. ${a * 10} + ${a * (c - 10)} = ${a * c}.`);
        }
        if (mode === 2) return task(`${name} buys ${a} boxes of ${pick(["pencils", "crayons", "beads", "cards"])}. Each box has ${b * 10}. How many are there in all?`, a * b * 10,
          `${a} × ${b * 10} = ${a * b * 10}.`);
        return choice(`${name} thinks about ${a} × ${b * 10}. Which statement is true?`, `It equals ${a * b} tens.`,
          [`It equals ${a * b} ones.`, `It equals ${a * b * 10} tens.`], `${a} × ${b} tens = ${a * b} tens, or ${a * b * 10}.`);
      case "divideLarge3":
        d = int(2, 6); c = int(11, Math.floor(99 / d)); a = d * c;
        if (mode === 0) return task(`${name} shares ${a} ${noun} equally among ${d} friends. How many ${noun} does each friend get?`, c,
          `${d} × ${c} = ${a}. So ${a} ÷ ${d} = ${c}.`, { unknownPosition: "group-size" });
        if (mode === 1) return task(`${name} packs ${a} ${noun} into bags of ${d}. How many bags are filled?`, c,
          `${d} × ${c} = ${a}. So ${a} ÷ ${d} = ${c} bags.`, { unknownPosition: "groups" });
        if (mode === 2) return task(`${name} finds ${a} ÷ ${d}. First, ${d * 10} ÷ ${d} = 10. What is ${a - d * 10} ÷ ${d}?`, c - 10,
          `${a - d * 10} ÷ ${d} = ${c - 10}. The full quotient is 10 + ${c - 10} = ${c}.`, { unknownPosition: "partial-quotient" });
        return task(`${name} solves ${a} ÷ ${d}. What is the quotient?`, c, `${d} × ${c} = ${a}. So ${a} ÷ ${d} = ${c}.`, { representation: "equation" });
      case "unitFraction3": {
        d = pick([2, 3, 4, 6, 8]); a = int(1, d - 1);
        const food = pick(["pizza", "sandwich", "granola bar", "pie", "paper strip", "cake"]);
        if (mode === 0) return task(`${name} shades part of this strip. What fraction of the whole is shaded?`, frac(a, d),
          `There are ${d} equal parts. ${a} ${a === 1 ? "is" : "are"} shaded. That is ${a}/${d}.`, { visual: strip(a, d), representation: "equal-parts" });
        if (mode === 1) return task(`${name} builds ${a}/${d} from unit fractions. How many parts of 1/${d} are needed?`, a,
          `${a}/${d} is ${a} parts of size 1/${d}.`, { visual: strip(a, d), representation: "equal-parts" });
        if (mode === 2) return choice(`${name} cuts a ${food} into ${d} equal parts. What fraction is one part?`, `1/${d}`,
          [`1/${d === 8 ? 6 : d + 1}`, `${d}/1`], `One of ${d} equal parts is 1/${d} of the whole.`);
        return task(`A ${food} is cut into ${d} equal parts. ${name} eats ${a} of them. What fraction of the ${food} does ${name} eat?`, frac(a, d),
          `${a} of ${d} equal parts is ${a}/${d}.`);
      }
      case "fractionLine3": case "fractionReview3": {
        d = pick([2, 3, 4, 6, 8]); const wholes = d >= 6 && key === "fractionLine3" ? 1 : pick([1, 2]);
        a = int(1, d * wholes - 1); while (a % d === 0) a = int(1, d * wholes - 1);
        if (key === "fractionReview3" && mode === 0) {
          d = pick([3, 4, 6, 8]); a = int(1, d - 1); while (a * 2 === d) a = int(1, d - 1);
          return { ...choice(`${name} marks ${a}/${d} on a number line. Is ${a}/${d} closer to 0 or to 1?`, a * 2 < d ? "Closer to 0" : "Closer to 1",
            [a * 2 < d ? "Closer to 1" : "Closer to 0"], `${a}/${d} is ${a * 2 < d ? "less" : "more"} than 1/2. So it is closer to ${a * 2 < d ? 0 : 1}.`), visual: fractionLine(d, 1, a, `${a}/${d}`) };
        }
        if (key === "fractionReview3" && mode === 3) {
          c = int(1, 4);
          return task(`${name} cuts ${c} whole ${c === 1 ? "ribbon" : "ribbons"} into pieces of 1/${d} meter. How many pieces are made?`, c * d,
            `Each whole has ${d} pieces of 1/${d}. ${c} × ${d} = ${c * d}.`);
        }
        if (mode === 0 || key === "fractionReview3" && mode === 1) return task(`${name} marks a point on this number line. What number is at the point?`, frac(a, d),
          `Each whole has ${d} equal parts. The point is ${a} ${a === 1 ? "part" : "parts"} from 0. That is ${a}/${d}.`, { visual: fractionLine(d, wholes, a), representation: "number-line" });
        if (key === "fractionReview3") return fractionComparison();
        if (mode === 1) return task(`${name} looks at this number line. Into how many equal parts is the space from 0 to 1 split?`, d,
          `Count the spaces between 0 and 1. There are ${d}.`, { visual: fractionLine(d, wholes, a), representation: "number-line" });
        if (mode === 2) return task(`${name} labels a point ${a}/${d}. How many jumps of 1/${d} go from 0 to the point?`, a,
          `${a}/${d} is ${a} jumps of 1/${d}.`, { visual: fractionLine(d, wholes, a, `${a}/${d}`), representation: "number-line" });
        c = int(1, d * wholes - a);
        return task(`${name} moves the point ${c} more ${c === 1 ? "part" : "parts"} to the right. What number is the point at now?`, fractionValue(a + c, d),
          `${a}/${d} + ${c}/${d} = ${a + c}/${d}. That is ${mixedNumber(a + c, d)}.`, { visual: fractionLine(d, wholes, a, `${a}/${d}`), representation: "number-line" });
      }
      case "fractionEquivalent3": {
        const [small, big] = pick([[2, 4], [2, 6], [2, 8], [3, 6], [4, 8]]); const k = big / small;
        a = int(1, mode === 3 ? small - 1 : small * 2 - 1);
        if (mode === 0) return task(`${name} completes ${a}/${small} = ?/${big}. What is the missing numerator?`, a * k,
          `Each 1/${small} is ${k} parts of 1/${big}. ${a} × ${k} = ${a * k}.`, { representation: "equation" });
        if (mode === 1) return choice(`${name} looks for a fraction equal to ${a}/${small}. Which fraction is equivalent?`, `${a * k}/${big}`,
          [`${a * k + 1}/${big}`, `${a}/${big}`], `Each 1/${small} is ${k} parts of 1/${big}. So ${a}/${small} = ${a * k}/${big}.`);
        if (mode === 2) {
          c = int(1, 5);
          return task(`${name} writes the whole number ${c} as a fraction with denominator ${big}. What is the numerator?`, c * big,
            `Each whole has ${big} parts of 1/${big}. ${c} × ${big} = ${c * big}.`, { representation: "equation" });
        }
        return task(`${name} shades this strip. The same amount is ?/${small}. What is the missing numerator?`, a,
          `${a * k}/${big} = ${a}/${small}. Every ${k} small parts make one part of 1/${small}.`, { visual: strip(a * k, big), representation: "equal-parts" });
      }
      case "fractionCompare3":
        return fractionComparison();
      case "measureFraction3": {
        const step = pick([2, 4]), start = int(2, 8) * 4, size = 4 / step;
        const marks = Array.from({ length: 5 }, (_, i) => start + i * size), counts = marks.map(() => int(1, 4));
        const [things] = pick([["pencils"], ["leaves"], ["crayons"], ["shells"], ["ribbons"], ["twigs"]]);
        const label = q => mixedNumber(q, 4);
        const visual = model("linePlot", `Line plot of ${things} lengths in inches. ${marks.map((q, i) => `${label(q)} inches: ${counts[i]}`).join(". ")}.`,
          `<path d="M40 150H380"/>` + marks.map((q, i) => `<path d="M${70 + i * 70} 144v12"/>` + text(70 + i * 70, 175, label(q))
            + Array.from({ length: counts[i] }, (_, j) => text(70 + i * 70, 135 - j * 25, "X")).join("")).join(""), 200);
        const intro = `${name} measures ${things} to the nearest ${step === 2 ? "half" : "fourth"} inch.`;
        const k = int(0, 3), sum = list => list.reduce((x, y) => x + y, 0);
        if (mode === 0) return task(`${intro} How many ${things} are shown on the line plot?`, sum(counts), `${counts.join(" + ")} = ${sum(counts)}.`, { visual, representation: "line-plot" });
        if (mode === 1) return task(`${intro} How many ${things} are longer than ${label(marks[k])} inches?`, sum(counts.slice(k + 1)),
          `Count the marks to the right of ${label(marks[k])}. ${counts.slice(k + 1).length > 1 ? `${counts.slice(k + 1).join(" + ")} = ` : "The total is "}${sum(counts.slice(k + 1))}.`, { visual, representation: "line-plot" });
        if (mode === 2) {
          const j = int(k + 1, 4);
          return task(`${intro} How many inches longer is ${label(marks[j])} inches than ${label(marks[k])} inches?`, fractionValue((j - k) * size, 4),
            `${label(marks[j])} - ${label(marks[k])} = ${label((j - k) * size)}.`, { visual, representation: "line-plot", unknownPosition: "difference" });
        }
        return task(`${intro} How many ${things} are shorter than ${label(marks[k + 1])} inches?`, sum(counts.slice(0, k + 1)),
          `Count the marks to the left of ${label(marks[k + 1])}. ${k > 0 ? `${counts.slice(0, k + 1).join(" + ")} = ` : "The total is "}${sum(counts.slice(0, k + 1))}.`, { visual, representation: "line-plot" });
      }
      case "liquidMass3":
        if (mode === 0) {
          a = int(100, 450); b = int(100, 450);
          return task(`${name} weighs two bags. The rice has a mass of ${a} grams. The beans have a mass of ${b} grams. What is the total mass in grams?`, a + b,
            `${a} + ${b} = ${a + b} grams.`);
        }
        if (mode === 1) {
          a = int(50, 500); b = int(10, a - 1);
          return task(`A tank holds ${a} liters of water. ${name} drains ${b} liters. How many liters are left in the tank?`, a - b, `${a} - ${b} = ${a - b} liters.`);
        }
        if (mode === 2) {
          a = int(2, 10); b = int(2, 10);
          return task(`${name} fills ${a} buckets with water. Each bucket holds ${b} liters. How many liters is that in all?`, a * b, `${a} × ${b} = ${a * b} liters.`);
        }
        {
          const [thing, unit] = pick([["the mass of a paper clip", "Grams"], ["the mass of a grape", "Grams"], ["the mass of a pencil", "Grams"], ["the mass of an apple", "Grams"],
            ["the mass of a dog", "Kilograms"], ["the mass of a bike", "Kilograms"], ["the mass of a bag of potatoes", "Kilograms"], ["the mass of a desk", "Kilograms"],
            ["the water in a bathtub", "Liters"], ["the juice in a big jug", "Liters"], ["the water in a fish tank", "Liters"], ["the water in a pool", "Liters"]]);
          return choice(`${name} wants to measure ${thing}. Which unit fits best?`, unit, ["Grams", "Kilograms", "Liters"].filter(value => value !== unit),
            unit === "Liters" ? "Liters measure liquid volume." : unit === "Grams" ? "Grams measure the mass of light objects." : "Kilograms measure the mass of heavy objects.");
        }
      case "elapsedTime3": {
        a = int(1, 12); b = int(0, 59); c = int(5, 55);
        const start = `${a}:${pad2(b)}`, endH = b + c >= 60 ? a % 12 + 1 : a, endM = (b + c) % 60, end = `${endH}:${pad2(endM)}`;
        const activity = pick(["reading", "soccer practice", "art class", "a piano lesson", "a bike ride", "a movie", "swimming"]);
        if (mode === 0) return { ...choice(`${name} looks at the clock before ${activity}. What time is shown?`, start,
          [`${a % 12 + 1}:${pad2(b)}`, `${a}:${pad2((b + 10) % 60)}`], `The hour hand is ${b ? `past ${a}` : `at ${a}`}. The minute hand shows ${b} minutes.`), visual: clockMinute(a, b) };
        if (mode === 1) return task(`${name} starts ${activity} at ${start}. It ends at ${end}. How many minutes long is it?`, c,
          `From ${start} to ${end} is ${c} minutes.`, { unknownPosition: "change", representation: "number-line" });
        if (mode === 2) return choice(`${name} starts ${activity} at ${start}. It lasts ${c} minutes. What time does it end?`, end,
          [`${endH}:${pad2((endM + 10) % 60)}`, `${endH === a ? a % 12 + 1 : a}:${pad2(endM)}`], `${start} plus ${c} minutes is ${end}.`);
        d = int(5, 45);
        return task(`${name} spends ${c} minutes on ${activity} and ${d} minutes on homework. How many minutes is that in all?`, c + d, `${c} + ${d} = ${c + d} minutes.`);
      }
      case "measureStory3":
        a = int(2, 10); b = int(2, 10);
        if (mode === 0) return task(`${name} buys ${a} bags of flour at the fair. Each bag has a mass of ${b} kilograms. What is the total mass in kilograms?`, a * b,
          `${a} × ${b} = ${a * b} kilograms.`);
        if (mode === 1) return task(`A fair ride lasts ${b} minutes. ${name} rides it ${a} times. How many minutes does ${name} spend on the ride?`, a * b,
          `${a} × ${b} = ${a * b} minutes.`);
        if (mode === 2) return task(`${name} has ${a * b} liters of lemonade. ${name} pours it equally into ${a} jugs. How many liters are in each jug?`, b,
          `${a * b} ÷ ${a} = ${b} liters.`);
        a = int(5, 60); b = int(2, 30);
        return task(`At the fair, pumpkin A has a mass of ${a} kilograms. Pumpkin B is ${b} kilograms heavier. What is the total mass of both pumpkins?`, 2 * a + b,
          `Pumpkin B is ${a} + ${b} = ${a + b} kilograms. ${a} + ${a + b} = ${2 * a + b}.`, { structure: "two-step" });
      case "shapeCategory3": {
        const s = int(2, 12), t = s + int(1, 8), kind = int(0, 2);
        const desc = [`four sides of ${s} cm and four right angles`, `sides of ${s} cm, ${t} cm, ${s} cm, and ${t} cm, and four right angles`, `four sides of ${s} cm and no right angles`][kind];
        if (mode === 0) return choice(`${name} draws a shape with ${desc}. Which name fits it best?`, ["Square", "Rectangle", "Rhombus"][kind],
          ["Square", "Rectangle", "Rhombus"].filter((_, i) => i !== kind), ["A square has four equal sides and four right angles.",
            "A rectangle has four right angles. Its sides are not all equal, so it is not a square.", "A rhombus has four equal sides. It has no right angles, so it is not a square."][kind]);
        if (mode === 3) {
          const right = [["Square", "Rectangle", "Rhombus"], ["Rectangle", "Quadrilateral"], ["Rhombus", "Quadrilateral"]][kind];
          const wrong = [["Triangle"], ["Square", "Rhombus"], ["Square", "Rectangle"]][kind];
          return shuffledChoice(`${name} draws a shape with ${desc}. Which names fit?`, right, wrong, `The shape has ${desc}. ${right.join(" and ")} fit.`, random);
        }
        if (mode === 1) {
          const quads3 = { square: ["four sides", "four right angles", "four equal sides"], rectangle: ["four sides", "four right angles"],
            rhombus: ["four sides", "four equal sides"], quadrilateral: ["four sides"] };
          const shapes = Object.keys(quads3), x = pick(shapes), y = pick(shapes.filter(value => value !== x));
          const yes = quads3[y].every(value => quads3[x].includes(value));
          return choice(`${name} sorts shapes. Is every ${x} also ${article(y)}?`, yes ? "Yes" : "No", [yes ? "No" : "Yes"],
            `${article(y)[0].toUpperCase()}${article(y).slice(1)} has ${quads3[y].join(" and ")}. ${yes ? `Every ${x} has these.` : `Not every ${x} has these.`}`);
        }
        const first = pick(polygons), second = pick(polygons.filter(value => value !== first)), x = int(2, 5), y = int(2, 5);
        return task(`${name} draws ${x} ${first[0]}s and ${y} ${second[0]}s. How many sides are there in all?`, x * first[1] + y * second[1],
          `${x} × ${first[1]} + ${y} × ${second[1]} = ${x * first[1] + y * second[1]}.`, { representation: "attributes" });
      }
      case "perimeter3":
        if (mode === 0) {
          a = int(2, 20); b = int(2, 20);
          return task(`${name} walks around this rectangle. What is its perimeter in centimeters?`, 2 * (a + b),
            `${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm.`, { visual: rectangle(a, b, `${a} cm`, `${b} cm`) });
        }
        if (mode === 1) {
          const [shape, count] = pick([["triangle", 3], ["quadrilateral", 4], ["pentagon", 5], ["hexagon", 6]]);
          const sides = Array.from({ length: count }, () => int(2, 15));
          while (Math.max(...sides) * 2 >= sides.reduce((x, y) => x + y, 0)) sides[sides.indexOf(Math.max(...sides))] = int(2, 15);
          const total = sides.reduce((x, y) => x + y, 0);
          return task(`${name} draws a ${shape} with sides of ${sides.slice(0, -1).join(" cm, ")} cm, and ${sides[count - 1]} cm. What is its perimeter in centimeters?`, total,
            `${sides.join(" + ")} = ${total} cm.`);
        }
        if (mode === 2) {
          a = int(2, 25);
          return task(`${name} makes a square with a perimeter of ${4 * a} centimeters. How long is each side, in centimeters?`, a,
            `A square has four equal sides. ${4 * a} ÷ 4 = ${a} cm.`, { unknownPosition: "side" });
        }
        a = int(3, 20); b = int(3, 20); c = int(Math.abs(a - b) + 1, a + b - 1);
        return task(`${name} draws a triangle with a perimeter of ${a + b + c} cm. Two sides are ${a} cm and ${b} cm. How long is the third side, in centimeters?`, c,
          `${a} + ${b} = ${a + b}. ${a + b + c} - ${a + b} = ${c} cm.`, { unknownPosition: "side" });
      case "areaPerimeter3":
        a = int(2, 10); b = int(2, 10);
        if (mode === 0) return task(`${name} measures this rectangle in meters. Give the area in square meters, then the perimeter in meters.`, [a * b, 2 * (a + b)],
          `Area: ${a} × ${b} = ${a * b}. Perimeter: ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}.`, { answerType: "multipart", visual: rectangle(a, b, `${a} m`, `${b} m`) });
        if (mode === 1) {
          c = a + b; d = int(1, c - 1); while (d === a || d === b) d = int(1, c - 1);
          const big = a * b > d * (c - d);
          return choice(`${name} draws Rectangle A, ${a} m by ${b} m. Rectangle B is ${d} m by ${c - d} m. Both have perimeter ${2 * c} m. Which has the greater area?`,
            big ? "Rectangle A" : "Rectangle B", [big ? "Rectangle B" : "Rectangle A"], `A has area ${a * b} square meters. B has area ${d * (c - d)} square meters.`);
        }
        if (mode === 2) return task(`${name} has a rectangle with an area of ${a * b} square meters. One side is ${a} meters. What is the perimeter in meters?`, 2 * (a + b),
          `${a * b} ÷ ${a} = ${b}. ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)}.`, { structure: "two-step" });
        return task(`${name} has a rectangle with a perimeter of ${2 * (a + b)} meters. One side is ${a} meters. What is the area in square meters?`, a * b,
          `${2 * (a + b)} - ${a} - ${a} = ${2 * b}. The other side is ${b}. ${a} × ${b} = ${a * b}.`, { structure: "two-step" });
      case "designPerimeter3": {
        const place = pick(["chicken pen", "garden", "play area", "sandbox", "dog run", "park"]);
        a = int(3, 12); b = int(2, 10);
        if (mode === 0) {
          c = int(1, b);
          return task(`${name} puts a fence around a ${place} that is ${a} m long and ${b} m wide. A ${c} m gate has no fence. How many meters of fence are needed?`,
            2 * (a + b) - c, `The perimeter is ${2 * (a + b)} m. ${2 * (a + b)} - ${c} = ${2 * (a + b) - c} m.`, { structure: "two-step", visual: rectangle(a, b, `${a} m`, `${b} m`) });
        }
        if (mode === 1) {
          a = int(2, 9); b = int(2, 9); c = pick([2, 3, 4, 5]);
          return task(`${name} covers a ${place} that is ${a} m by ${b} m with grass. Grass costs ${c} dollars for each square meter. What is the cost in dollars?`,
            a * b * c, `The area is ${a} × ${b} = ${a * b} square meters. ${a * b} × ${c} = ${a * b * c} dollars.`, { structure: "two-step" });
        }
        if (mode === 2) return task(`${name} uses ${2 * (a + b)} m of fence for a rectangular ${place}. One side is ${a} m. How long is the side next to it, in meters?`, b,
          `${2 * (a + b)} - ${a} - ${a} = ${2 * b}. ${2 * b} ÷ 2 = ${b} m.`, { unknownPosition: "side" });
        return task(`${name} plans a square ${place}. Each side is ${a} m long. How many meters of border are needed to go around it?`, 4 * a,
          `A square has four equal sides. 4 × ${a} = ${4 * a} m.`);
      }
      case "numberTalk3":
        if (mode === 0) {
          a = int(1, 4); b = int(1, 4); c = int(2, 10);
          return task(`${name} sees ${a} ${a === 1 ? "row" : "rows"} of ${c} dots and ${b} more ${b === 1 ? "row" : "rows"} of ${c}. How many dots are there in all?`, (a + b) * c,
            `${a} × ${c} = ${a * c}. ${b} × ${c} = ${b * c}. ${a * c} + ${b * c} = ${(a + b) * c}.`, { visual: grid(a + b, c) });
        }
        if (mode === 1) {
          a = int(2, 9); b = int(2, 10);
          return task(`${name} knows ${a} × ${b} = ${a * b}. Use this fact to find ${a + 1} × ${b}.`, (a + 1) * b,
            `${a + 1} × ${b} is one more group of ${b}. ${a * b} + ${b} = ${(a + 1) * b}.`, { representation: "equation" });
        }
        if (mode === 2) {
          a = int(10, 89) * 10 + int(1, 9); b = int(10, 98 - Math.floor(a / 10)) * 10 + int(1, 9);
          return task(`${name} estimates ${a} + ${b} by rounding each number to the nearest hundred. What is the estimate?`, Math.round(a / 100) * 100 + Math.round(b / 100) * 100,
            `${a} rounds to ${Math.round(a / 100) * 100}. ${b} rounds to ${Math.round(b / 100) * 100}. The estimate is ${Math.round(a / 100) * 100 + Math.round(b / 100) * 100}.`);
        }
        c = int(2, 10); d = int(2, 10);
        return task(`${name} counts by ${c}s, starting at ${c}. What is the ${["second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"][d - 2]} number ${name} says?`, c * d,
          `The numbers are multiples of ${c}. ${d} × ${c} = ${c * d}.`);
      default: throw new Error(`No adaptive task constructor for ${key}`);
    }
  }
  function makeTask(key, seed, form, grade, bank) {
    if (bank === "adaptive") return generatedTask(key, seed, grade);
    const unitPractice = bank === "unit";
    const mode = form % 4;
    const n = unitPractice ? 7 + seed % (grade === 5 ? 5 : 3) : 2 + seed % 5;
    const rawB = unitPractice && grade === 5 ? 6 + Math.floor(seed / 3) % 4 : 2 + Math.floor(seed / 5) % 4;
    const b = ["parts10", "compare10", "change10", "story10"].includes(key) ? Math.min(rawB, 10 - n) : rawB;
    const name = names[seed % names.length], other = names[(seed + 5) % names.length];
    const choice = (prompt, right, wrong, reason) => mode % 2
      ? choose(prompt, [wrong, right], [1], reason) : choose(prompt, [right, wrong], [0], reason);
    let a, c, d;
    switch (key) {
      case "small10": return arithmetic(n, Math.min(b, 10 - n), mode, name);
      case "small20": return arithmetic(8 + n, Math.min(b, 12 - n), mode, name);
      case "change10": case "story10": case "story20":
        a = key === "story20" ? n + 7 : n;
        c = Math.min(b, (key === "story20" ? 20 : 10) - a);
        if (mode % 2) return task(`${name} had ${a + c} shells. Some were given away. Now there are ${a}. How many shells were given away?`, c, `${a + c} - ${a} = ${c}.`, { unknownPosition: "change" });
        return arithmetic(a, c, 0, name, "shells");
      case "parts10":
        return mode % 2 ? choose(`There are ${n + b} birds. ${n} are on a branch. Which equation finds the number on the ground?`,
          [`${n} + ? = ${n + b}`, `${n + b} + ${n} = ?`, `${n + b} - ? = ${n}`], [0, 2],
          `Both ${n} + ${b} = ${n + b} and ${n + b} - ${b} = ${n} describe the two parts.`, true)
          : arithmetic(n, b, 1, name, "birds");
      case "compare10":
        return mode % 2 ? task(`${name} has ${n} cards. ${other} has ${b} more cards. How many does ${other} have?`, n + b, `${n} + ${b} = ${n + b}.`)
          : arithmetic(n, b, 3, name, "cards");
      case "dataBuild":
        a = unitPractice ? 7 + seed % 3 : 3 + seed % 4; c = 2 + (unitPractice ? Math.floor(seed / 3) : seed) % 3;
        return mode % 2 ? choose(`A survey has ${a} cat votes and ${c} dog votes. Which display records every vote once?`,
          [`Cats: ${"|".repeat(a)}. Dogs: ${"|".repeat(c)}`, `Cats: ${"|".repeat(a + 1)}. Dogs: ${"|".repeat(c)}`, `Cats: ${"|".repeat(a)}. Dogs: ${"|".repeat(c + 1)}`], [0],
          `Each vote gets one mark: ${a} for cats and ${c} for dogs.`)
          : task(`A survey has ${a} cat votes and ${c} dog votes. ${name} recorded only ${a - 1} cat marks. How many marks are missing from the whole survey?`,
            c + 1, `One cat mark and ${c} dog marks are missing: ${c + 1} marks.`);
      case "dataCompare":
        a = n + 2; c = unitPractice ? 2 + Math.floor(seed / 3) % 7 : n - 1;
        return task(mode % 2 ? "How many more dog votes make the two groups equal?" : "How many students voted altogether?",
          mode % 2 ? a - c : a + c, mode % 2 ? `${a} - ${c} = ${a - c} more dog votes.` : `${a} + ${c} = ${a + c} votes.`,
          { visual: bars(a, c), representation: "bar-graph", unknownPosition: mode % 2 ? "difference" : "total" });
      case "makeTen": case "add20":
        a = (unitPractice ? 6 : 8) + seed % 2; c = unitPractice ? 4 + Math.floor(seed / 2) % 4 : 3 + seed % 5;
        return mode % 2 ? task(`${name} splits ${c} to find ${a} + ${c}. First, ${10 - a} is added to make 10. How much is still left to add?`,
          c - (10 - a), `${c} - ${10 - a} = ${c - (10 - a)}. So ${a} + ${c} = 10 + ${c - (10 - a)}.`, { unknownPosition: "part" })
          : task(`Use ten to find ${a} + ${c}. What is the sum?`, a + c, `${a} + ${10 - a} = 10. Then 10 + ${c - (10 - a)} = ${a + c}.`, { representation: "equation", structure: "conceptual" });
      case "subtract20":
        a = unitPractice ? 19 + seed % 2 : 12 + seed % 7; c = a - 10 + b;
        return mode % 2 ? choice(`${name} solves ${a} - ${c}. Which plan is valid?`, `Subtract ${a - 10}, then subtract ${b}.`, `Subtract ${a - 10}, then subtract ${c}.`,
          `The parts ${a - 10} and ${b} add to ${c}. The result is ${a - c}.`)
          : task(`There are ${a} counters. Remove ${c} by first getting to ten. How many remain?`, a - c, `${a} - ${a - 10} = 10. Then 10 - ${b} = ${a - c}.`);
      case "tens":
        if (unitPractice && mode % 2) {
          a = 7 + seed % 2;
          return task(`${name} has ${a} bundles of ten sticks. How many more sticks are needed for 9 bundles?`,
            (9 - a) * 10, `${9 - a} more tens are needed. That is ${(9 - a) * 10} sticks.`);
        }
        return mode % 2 ? task(`${name} has ${n} bundles of ten sticks. How many more sticks are needed for ${n + 2} bundles?`, 20, `Two more tens are needed. 10 + 10 = 20.`)
          : task(`${n * 10} sticks are bundled in tens. ${b <= n ? b : 1} bundles are used. How many sticks remain?`,
            (n - (b <= n ? b : 1)) * 10, `${n} tens minus ${b <= n ? b : 1} tens leaves ${n - (b <= n ? b : 1)} tens.`);
      case "place99": case "regroup99":
        return mode % 2 ? task(`${name} has ${n - 1} tens and ${b + 10} ones. Write the number.`, n * 10 + b, `${b + 10} ones make one ten and ${b} ones. The number is ${n * 10 + b}.`)
          : task(`A number is ${n * 10 + b}. It is shown with ${n - 1} tens. How many ones are needed?`, b + 10, `Trade one ten for ten ones: ${b} + 10 = ${b + 10} ones.`, { unknownPosition: "representation" });
      case "compare99": case "compare1000":
        a = key === "compare99" ? n * 10 + b : n * 100 + b * 10 + 7;
        c = key === "compare99" ? b * 10 + n : n * 100 + (b + 1) * 10 + 2;
        if (a === c) c += 1;
        return mode % 2 ? choice(`Which statement about ${a} and ${c} is true?`, `${Math.max(a, c)} is greater.`, `${Math.min(a, c)} is greater.`,
          `Compare the highest place where the digits differ: ${Math.max(a, c)} > ${Math.min(a, c)}.`)
          : task(`Order ${a}, ${c}, and ${a + 100 * (grade === 2 ? 1 : 0) + 1} from least to greatest. What is the middle number?`,
            [a, c, a + 100 * (grade === 2 ? 1 : 0) + 1].sort((x, y) => x - y)[1], `The ordered list is ${[a, c, a + 100 * (grade === 2 ? 1 : 0) + 1].sort((x, y) => x - y).join(", ")}.`);
      case "addNoCarry": case "addCarryOne": case "addCarryTwo": case "add100":
        a = unitPractice ? (key === "addNoCarry" ? 72 + seed % 5 : 76 + seed % 4) : n * 10 + (key === "addNoCarry" ? 2 : 8);
        c = key === "addNoCarry" ? unitPractice ? 10 + Math.floor(seed / 5) % 3 : 13
          : (key === "addCarryOne" ? 0 : 10) + (unitPractice ? Math.max(b, 10 - a % 10) : b);
        return mode % 2 ? task(`${name} adds ${a} + ${c}. After combining the ones, how many tens are in the total?`,
          Math.floor((a + c) / 10), `${a} + ${c} = ${a + c}, which has ${Math.floor((a + c) / 10)} tens and ${(a + c) % 10} ones.`)
          : task(`A class has ${a} pencils and gets ${c} more. How many pencils are there now?`, a + c,
            `Add the tens and ones: ${a} + ${c} = ${a + c}.`, { visual: tape(a, c, "?", a, c) });
      case "lengthOrder":
        {
          if (unitPractice) {
            const lengths = [7 + seed % 3, 12 + seed % 4, 17 + seed % 3];
            if (form % 3 === 0) return task(`A red strip is ${lengths[0]} cubes long. A blue strip is ${lengths[1]} cubes long. A green strip is ${lengths[2]} cubes long. How many cubes longer is the longest strip than the shortest?`,
              lengths[2] - lengths[0], `${lengths[2]} - ${lengths[0]} = ${lengths[2] - lengths[0]} cubes.`);
            if (form % 3 === 1) return choice(`A ribbon is ${lengths[1]} cubes long. A pencil is ${lengths[0]} cubes long. Both start at the same mark. Which ends farther from the mark?`,
              "The ribbon", "The pencil", `${lengths[1]} is greater than ${lengths[0]}, so the ribbon reaches farther.`);
            return task(`A short strip is ${lengths[0]} cubes long. A long strip is ${lengths[1]} cubes long. How many cubes must join the short strip to match the long strip?`,
              lengths[1] - lengths[0], `${lengths[1]} - ${lengths[0]} = ${lengths[1] - lengths[0]} cubes.`);
          }
          const objects = [["ribbon", "pencil", "key"], ["rope", "stick", "crayon"], ["bench", "desk", "book"], ["scarf", "brush", "eraser"]][Math.floor(form / 3) % 4];
          const [long, middle, short] = objects;
          if (form % 3 === 0) return choose(`A ${long} is longer than a ${middle}. The ${middle} is longer than a ${short}. Which statements must be true?`,
            [`The ${long} is longer than the ${short}.`, `The ${short} is longer than the ${middle}.`, `The ${middle} is shorter than the ${long}.`], [0, 2],
            `From shortest to longest: ${short}, ${middle}, ${long}.`, true);
          if (form % 3 === 1) return choice(`A ${middle} reaches farther than a ${short} when their left ends line up. What happens to the ${short}'s length if it is slid to the right?`,
            "Its length stays the same.", "It becomes longer.", "Moving an object does not change its length. Line up the starting ends to compare.");
          return choice(`A ${long} is longer than a ${middle}. A ${short} is also longer than the ${middle}. Can you tell which is longer, the ${long} or the ${short}?`,
            "No, compare them with each other.", `Yes, the ${long} must be longer.`, "Being longer than the same object does not tell which of the other two is longer.");
        }
      case "lengthUnits":
        a = unitPractice ? 101 + seed % 14 : 40 + n * 10;
        if (unitPractice && mode % 2) return task(`A strip needs ${n} equal clips to cover its length. Only ${b} clips are in place, end to end. How many more clips are needed?`,
          n - b, `${n} - ${b} = ${n - b} more clips.`);
        return mode % 2 ? choice(`${name} measures a strip using equal paper clips. There are gaps between the clips. How can this measurement be fixed?`,
          "Place the clips end to end with no gaps.", "Leave the gaps and count more carefully.", "Equal units must cover the length without gaps or overlaps.")
          : task(`A ribbon is ${a} cubes long. A second ribbon is ${b} cubes longer. How many cubes measure the second ribbon?`, a + b, `${a} + ${b} = ${a + b} cubes.`);
      case "lengthStory": return arithmetic(unitPractice ? 80 + n : 30 + n * 10, 10 + b, mode, name, "centimeter tiles");
      case "count120":
        a = unitPractice ? mode % 2 ? 80 + seed % 10 : 111 + seed % 7 : 90 + seed % 21;
        return mode % 2 ? task(`Start at ${a}. Count on ten, then count back one. Where do you stop?`, a + 9, `${a} + 10 - 1 = ${a + 9}.`)
          : task(`A chart shows ${a}, ?, ${a + 2}, ${a + 3}. What number is missing?`, a + 1, `Count by ones. The missing number is ${a + 1}.`);
      case "solidShapes":
        return shapeTask(key, form, bank);
      case "halvesQuarters": case "thirds":
        d = key === "thirds" ? 3 : mode % 2 ? 4 : 2;
        if (unitPractice) {
          if (mode === 0) return { ...choice(`${name} shades one of four equal parts of a square. How many more parts make half of the square shaded?`,
            "One more part", "Three more parts", "Half of four equal parts is two parts. One is already shaded."), visual: strip(1, 4) };
          if (mode === 1) return choice(`${name} joins two equal halves of the same circle. What fraction of the circle is formed?`,
            "One whole", "One fourth", "Two halves make one whole.");
          if (mode === 2) return choice(`${name} folds a rectangle into four equal parts. How many of these parts cover one half?`,
            "Two parts", "One part", "Two fourths cover the same area as one half.");
          return choice(`${name} shades half of a large square and half of a small square. Are the shaded areas necessarily equal?`,
            "No, the whole squares have different areas.", "Yes, all halves have the same area.", "A half depends on the size of its whole.");
        }
        return mode < 2 ? task(`One whole sandwich is cut into ${d} equal shares. ${name} eats one share. How many shares remain?`, d - 1,
          `${d} equal shares minus one leaves ${d - 1}.`, { visual: strip(1, d), representation: "equal-parts" })
          : mode === 2 ? choice(`${name} cuts a rectangle into ${d} pieces of different sizes. Are these ${d === 2 ? "halves" : d === 3 ? "thirds" : "fourths"}?`,
            "No, the pieces must be equal in area.", "Yes, only the number of pieces matters.", "Fraction names require equal shares of the same whole.")
          : choice(`${name} shares one sandwich equally among ${d} children and another identical sandwich equally among ${d * 2} children. Who gets a larger share?`,
            `A child in the group of ${d}.`, `A child in the group of ${d * 2}.`, "With identical wholes, fewer equal shares means each share is larger.");
      case "clockHalf": case "clockFive":
        a = key === "clockHalf" ? (unitPractice ? 7 : 1) + seed % 6 : 1 + seed % 11;
        c = key === "clockHalf" ? mode % 2 * 30 : (1 + seed % 11) * 5;
        return mode < 2 ? { ...choice("Which schedule entry matches the clock?", `${a}:${String(c).padStart(2, "0")}`, `${a % 12 + 1}:${String(c).padStart(2, "0")}`, `The hour is ${a} and the minutes are ${c}.`), visual: clock(a, c) }
          : mode === 2 ? task(`The clock shows ${a}:${String(c).padStart(2, "0")}. What time will it show ${key === "clockHalf" ? 30 : 5} minutes later? Write hour:minutes.`,
            `${(a + Math.floor((c + (key === "clockHalf" ? 30 : 5)) / 60) - 1) % 12 + 1}:${String((c + (key === "clockHalf" ? 30 : 5)) % 60).padStart(2, "0")}`,
            `Move the minute hand forward ${key === "clockHalf" ? "half a turn" : "one number"}. Move to the next hour if it reaches 12.`, { answerType: "text" })
          : task(`At ${a}:${String(c).padStart(2, "0")}, how many minutes remain until ${a % 12 + 1}:00?`, 60 - c, `An hour has 60 minutes. Subtract ${c}: 60 - ${c} = ${60 - c}.`);
      case "subtractBorrow":
        a = 30 + n * 10 + 2; c = 10 + b + 3;
        return mode % 2 ? task(`To solve ${a} - ${c}, trade one ten for ones. How many ones are available after the trade?`, 12,
          `${a} becomes ${Math.floor(a / 10) - 1} tens and 12 ones.`)
          : task(`${name} has ${a} stickers and gives away ${c}. How many remain?`, a - c, `Trade a ten: ${a} - ${c} = ${a - c}.`);
      case "story100": return arithmetic(30 + n * 5, 10 + b, mode, name, "tickets");
      case "metric": case "customary":
        a = n + 2; c = key === "metric" ? "centimeters" : "inches";
        return mode % 2 ? choice(`The same desk is measured in ${c} and ${key === "metric" ? "meters" : "feet"}. Which measurement uses more units?`,
          c, key === "metric" ? "meters" : "feet", "A smaller unit must be repeated more times to cover the same length.")
          : task(`A pencil starts at ${b} on a ruler and ends at ${a + b}. How long is it in ${c}?`, a, `${a + b} - ${b} = ${a} ${c}. Measure the distance, not the endpoint.`);
      case "linePlot":
        a = 2 + seed % 3;
        return task(mode % 2 ? `The plot shows pencil lengths in centimeters. How many pencils are longer than ${a + 1} cm?`
          : "How many pencils were measured?", mode % 2 ? 3 : 6, mode % 2 ? `There are 3 marks above ${a + 2}, so 3 pencils are longer than ${a + 1} cm.` : "Count every mark: 1 + 2 + 3 = 6.",
        { visual: model("linePlot", `${a} cm: one pencil; ${a + 1} cm: two pencils; ${a + 2} cm: three pencils.`,
          `<path d="M70 120H350"/>` + [1, 2, 3].map((count, i) => text(110 + i * 100, 145, a + i)
          + Array.from({ length: count }, (_, j) => text(110 + i * 100, 103 - j * 25, "X")).join("")).join("")) });
      case "numberLine":
        a = n * 10; c = mode % 2 ? 5 : 1;
        return task("What number belongs at the question mark? Use the spacing between marks.", a + 3 * c,
          `Each interval is ${c}. Three intervals after ${a} is ${a + 3 * c}.`, { visual: line(a, c, 3), representation: "number-line" });
      case "lineJumps":
        a = n * 10 + b;
        return mode % 2 ? task(`A point starts at ${a + 23} and moves left 20, then left 3. Where does it end?`, a, `${a + 23} - 20 - 3 = ${a}.`)
          : task(`A point moves from ${a} to ${a + 23}. First it jumps right 20. How long is the last jump?`, 3, `The total change is 23. After 20, another 3 is needed.`);
      case "place1000":
        a = n * 100 + b * 10 + 7;
        return mode % 2 ? task(`${a} is shown with ${n - 1} hundreds, some tens, and 7 ones. How many tens are needed?`, b + 10,
          `Trade one hundred for ten tens: ${b} + 10 = ${b + 10} tens.`)
          : task(`A number has ${n} hundreds, ${b} tens, and 7 ones. What number is 100 less?`, a - 100, `${a} - 100 = ${a - 100}.`);
      case "flatShapes":
        return mode % 2 ? choose("Which shapes must have four sides?", ["A rectangle", "A hexagon", "A square"], [0, 2], "Rectangles and squares have four sides. Hexagons have six.", true)
          : choice("A closed flat shape has five straight sides. What is it?", "A pentagon", "A hexagon", "A pentagon has five sides and five vertices.");
      case "money":
        return mode % 2 ? task(`${name} has ${n} dimes and ${b} nickels. A sticker costs ${n * 10 + b * 5 - 7} cents. How many cents remain?`, 7,
          `${n} dimes and ${b} nickels are ${n * 10 + b * 5} cents. Subtract the price to get 7 cents.`)
          : task(`A toy costs ${n * 10 + b * 5} cents. ${name} pays with ${n} dimes. How many nickels are still needed?`, b,
            `The dimes cover ${n * 10} cents. The remaining ${b * 5} cents need ${b} nickels.`);
      case "noCarry1000": case "carry1000": case "borrow1000":
        a = n * 100 + (key === "noCarry1000" ? 23 : 82); c = 100 + (key === "noCarry1000" ? 14 : 49);
        if (key === "borrow1000") return mode % 2
          ? task(`To solve ${a} - ${c}, trade one ten for ones. How many tens and ones are in the last two places after the trade? Give tens, then ones.`, [7, 12],
            `${a} becomes ${n} hundreds, 7 tens, and 12 ones.`, { answerType: "multipart", unknownPosition: "regrouping" })
          : task(`${name} has ${a} tickets and uses ${c}. How many tickets remain?`, a - c, `Trade a ten for ones: ${a} - ${c} = ${a - c}.`);
        if (key === "carry1000" && mode % 2) return task(`Find the sum ${a} + ${c}. How many hundreds are in the result?`,
          Math.floor((a + c) / 100), `${a} + ${c} = ${a + c}. Regroup ten ones and then ten tens. The result has ${Math.floor((a + c) / 100)} hundreds.`);
        return mode % 2 ? task(`Find the missing amount: ? + ${c} = ${a}.`, a - c, `${a} - ${c} = ${a - c}. Check by adding.`)
          : task(`A library has ${a} books and receives ${c} more. How many books does it have?`, a + c, `${a} + ${c} = ${a + c}. Add ones, tens, then hundreds.`);
      case "evenOdd":
        a = n * 2 + mode % 2;
        return mode < 2 ? task(`${a} counters are put into pairs. How many counters are left without a partner?`, a % 2, `${Math.floor(a / 2)} pairs use ${a - a % 2} counters. The remainder is ${a % 2}.`)
          : choice(`Two odd numbers are added. What can you say about the sum?`, "It is even.", "It is odd.", "The two leftover counters form one more pair.");
      case "arrays":
        a = 2 + seed % 3;
        c = 2 + Math.floor(seed / 7) % 4;
        return mode % 2 ? task(`An array has ${a} rows of ${c} tiles. One more row is added. How many tiles are there now?`, (a + 1) * c,
          `${a + 1} groups of ${c} make ${(a + 1) * c}.`, { visual: grid(a, c) })
          : task("One row of tiles is removed from this array. How many tiles remain?", (a - 1) * c,
            `There are ${a - 1} rows left. Add ${c} once for each row to get ${(a - 1) * c}.`, { visual: grid(a, c) });
      case "factors": case "factorPairs":
        a = [12, 18, 24, 30, 36][seed % 5];
        return mode % 2 ? choose(`Which numbers are factors of ${a}?`, ["2", "3", String(a - 1)], [0, 1],
          `${a} divides evenly by 2 and 3, but not by ${a - 1}.`, true)
          : task(`${a} chairs form equal rows with no chairs left over. There are ${a / 3} rows. How many chairs are in each row?`,
            3, `${a / 3} × 3 = ${a}. The pair (${a / 3}, 3) is a factor pair.`);
      case "fractionLocation":
        return mode % 2 ? task(`A number line has ${b} equal intervals from 0 to 1. A point is ${b + 1} intervals from 0. Give its value as a fraction.`,
          frac(b + 1, b), `Each interval is 1/${b}. After ${b + 1} intervals the value is ${frac(b + 1, b)}.`)
          : task(`How much more of this whole must be shaded to make one whole? Give a fraction.`, frac(b - 1, b),
            `One part is shaded. ${b - 1} of ${b} parts remain.`, { visual: strip(1, b) });
      case "equivalent":
        return mode % 2 ? task(`Complete the equivalent fractions: ${b - 1}/${b} = ?/${b * n}. Give the missing numerator.`, (b - 1) * n,
          `Multiply the denominator and numerator by ${n}: ${(b - 1) * n}/${b * n}.`)
          : choice(`Every part of a ${b}-part strip is split into ${n} equal smaller parts. What happens to the shaded fraction?`,
            "Its value stays the same.", "Its value is multiplied by the number of new parts.", "The whole and shaded area do not change. Only the part size changes.");
      case "fractionCompare":
        return mode % 2 ? choice(`Which fraction is greater: ${b - 1}/${b} or ${b - 1}/${b + 2}?`, `${b - 1}/${b}`, `${b - 1}/${b + 2}`,
          "The numerators match. The smaller denominator makes larger parts of the same whole.")
          : choice(`Ribbon A is ${2 * b - 1}/${2 * b} meter long. Ribbon B is 1/2 meter long. Which ribbon is longer?`,
            "Ribbon A", "Ribbon B", `One half equals ${b}/${2 * b}. Compare ${2 * b - 1} parts with ${b} parts of the same size.`);
      case "fractionGroups": case "fractionSame":
        return key === "fractionGroups" ? mode % 2
          ? task(`${n} servings use ${frac(n, b)} cup of oats altogether. Each serving uses the same amount. How much does one serving use?`, frac(1, b), `${n} × 1/${b} = ${frac(n, b)} cup.`)
          : task(`Each of ${n} bottles holds 1/${b} liter. How many liters do they hold altogether?`, frac(n, b), `${n} groups of 1/${b} make ${frac(n, b)} liters.`)
          : mode % 2 ? task(`${name} has ${b + 2}/${b} meters of string and uses ${b - 1}/${b} meter. How much remains?`, frac(3, b), `Subtract the numerators: (${b + 2} - ${b - 1})/${b} = ${frac(3, b)}.`)
            : task(`A path is ${b + 2}/${b} kilometers long. ${name} walks ${b - 1}/${b} kilometer. How much farther is the end?`, frac(3, b), `${b + 2}/${b} - ${b - 1}/${b} = ${frac(3, b)}.`);
      case "tenthsAdd":
        return mode % 2 ? task(`Complete: ${n}/10 + ?/100 = ${n * 10 + b}/100. Give the missing numerator.`, b,
          `${n}/10 = ${n * 10}/100, leaving ${b}/100.`)
          : task(`Add ${n}/10 and ${b}/100. Give a fraction.`, frac(n * 10 + b, 100), `${n}/10 = ${n * 10}/100. The sum is ${frac(n * 10 + b, 100)}.`);
      case "hundredths": case "thousandths":
        d = key === "hundredths" ? 100 : 1000;
        return mode % 2 ? task(`How many ${d === 100 ? "hundredths" : "thousandths"} are in ${decimal(n / 10)}?`, n * d / 10,
          `${decimal(n / 10)} = ${n * d / 10}/${d}.`)
          : task(`A number is ${n} tenths plus ${b} ${d === 100 ? "hundredths" : "thousandths"}. Write it as a decimal.`, decimal(n / 10 + b / d),
            `${n}/10 + ${b}/${d} = ${decimal(n / 10 + b / d)}.`);
      case "largePlace":
        a = (n * 10 + b) * 1000;
        return mode % 2 ? task(`In ${a}, move the digit ${n} one place right. The original digit value is how many times the new value?`, 10, "Each place is ten times the place to its right.")
          : task(`A number is ${a}. What number has every digit shifted one place to the left, with a zero in the ones place?`, a * 10, `${a} × 10 = ${a * 10}.`);
      case "roundLarge":
        a = n * 10000 + b * 100 + 67;
        return mode % 2 ? task(`A town reports ${a} people. Round to the nearest thousand.`, Math.round(a / 1000) * 1000,
          `${a} is closer to ${Math.round(a / 1000) * 1000} than the other neighboring thousand.`)
          : task(`The numbers ${a}, ${a + 1200}, and ${a - 200} label three towns. What is the difference between the greatest and least?`, 1400,
            `${a + 1200} - ${a - 200} = 1400.`);
      case "largeAdd":
        a = 20000 + n * 1234; c = 7000 + b * 137;
        return arithmetic(a, c, mode, name, "museum tickets");
      case "timesCompare":
        return mode % 2 ? task(`${name} has ${n * b} cards, which is ${b} times as many as ${other}. How many cards does ${other} have?`, n,
          `${n * b} ÷ ${b} = ${n}.`, { unknownPosition: "referent" })
          : task(`${name}'s ribbon is ${n * b} cm long. ${other}'s is ${n} cm long. How many times as long is the first ribbon?`, b, `${n * b} ÷ ${n} = ${b}.`, { unknownPosition: "multiplier" });
      case "convert4": case "convert5":
        a = key === "convert4" ? n : n + b / 10;
        return mode % 2 ? task(`A ribbon is ${a * 1000} millimeters long. What is its length in meters?`, a, `${a * 1000} ÷ 1000 = ${a} meters.`)
          : task(`A ribbon is ${a} meters long. ${b * 10} centimeters are cut off. How many centimeters remain?`, decimal(a * 100 - b * 10),
            `${a} m = ${a * 100} cm. Subtract ${b * 10} cm to get ${decimal(a * 100 - b * 10)} cm.`);
      case "measurePlan": case "design4":
        a = n + 5; c = b + 2;
        return mode % 2 ? task(`A rectangular garden is ${a} m long and ${c} m wide. A gate leaves ${b} m of its boundary unfenced. How many meters of fence are needed?`,
          2 * (a + c) - b, `Perimeter is 2 × (${a} + ${c}) = ${2 * (a + c)}. Remove ${b} for the gate.`)
          : task(`A rectangular display must have area ${a * c} square meters and width ${c} meters. What length meets these requirements?`, a,
            `${a * c} ÷ ${c} = ${a} meters. Check the area by multiplying.`);
      case "patterns4":
        a = n + b;
        return mode % 2 ? choice(`A pattern starts at ${a} and adds ${2 * b} each time. What stays true?`,
          a % 2 ? "Every term is odd." : "Every term is even.", a % 2 ? "The terms alternate odd and even." : "Every term is odd.",
          "Adding an even number preserves whether the starting number is odd or even.")
          : task(`A pattern starts at ${a} and adds ${b}. What is the term after ${n} steps?`, a + b * n, `${a} + ${n} × ${b} = ${a + b * n}.`);
      case "multiply4": case "algorithm5":
        a = key === "multiply4" ? 30 + n : 120 + n; c = 10 + b;
        return mode % 2 ? task(`In the standard algorithm for ${a} × ${c}, what is the partial product from the tens digit of ${c}?`,
          a * 10, `The tens digit represents 10, so its partial product is ${a} × 10 = ${a * 10}.`, { unknownPosition: "partial-product", representation: "algorithm" })
          : task(`Use the area model to find the whole product.`, a * c, `Add all four partial products: ${(a - a % 10) * 10} + ${a % 10 * 10} + ${(a - a % 10) * b} + ${a % 10 * b} = ${a * c}.`,
            { visual: area(a - a % 10, a % 10, 10, b), representation: "area-model" });
      case "divide4": case "partialQuotient":
        c = key === "divide4" ? b : 10 + b; a = 20 + n;
        return mode % 2 ? task(`To divide ${a * c} by ${c}, ${name} subtracts ${20 * c}. What partial quotient is still needed?`, n,
          `${a * c} - ${20 * c} = ${n * c}. This is ${n} more groups of ${c}.`, { unknownPosition: "partial-quotient" })
          : task(`${a * c} tiles fill boxes of ${c}. How many boxes are filled? Use partial quotients.`, a, `${20 * c} makes 20 groups. Another ${n * c} makes ${n} more. Total: ${a}.`);
      case "largeProblem": case "largeProblem5":
        c = key === "largeProblem5" ? 12 + b : b; a = 30 + n;
        return mode % 2 ? task(`A school has ${a * c + 1} students. Each bus holds ${c}. What is the fewest number of buses needed?`, a + 1,
          `${a} buses hold ${a * c}, leaving one student. One more bus is needed.`)
          : task(`${a} boxes each contain ${c} books. ${n * c} books are donated. How many remain?`, (a - n) * c,
            `${a} × ${c} - ${n * c} = ${(a - n) * c}.`);
      case "lines":
        return mode % 2 ? choose("Which descriptions name figures that extend forever in at least one direction?", ["A ray", "A line segment", "A line"], [0, 2],
          "A ray extends in one direction. A line extends in both. A segment has two endpoints.", true)
          : choice("Two straight roads meet at a right angle. How are their center lines related?", "They are perpendicular.", "They are parallel.", "Perpendicular lines meet at 90 degrees.");
      case "angleSize":
        a = 30 + n * 10;
        return mode % 2 ? task(`A full turn is split into ${b + 1} equal angles. How many degrees are in one angle?`, 360 / (b + 1), `360 ÷ ${b + 1} = ${360 / (b + 1)} degrees.`)
          : choice(`An angle measures ${a} degrees. One ray is drawn longer without changing its direction. What is the new measure?`,
            `${a} degrees`, `${a + 10} degrees`, "Angle measure depends on the turn, not ray length.");
      case "angleParts":
        a = 20 + n * 5; c = mode % 2 ? 180 : 90;
        return task(`Two adjacent angles make a ${c === 180 ? "straight" : "right"} angle. One measures ${a} degrees. Find the other.`, c - a,
          `${c} - ${a} = ${c - a} degrees.`);
      case "symmetry":
        return mode % 2 ? choice("A rectangle is not a square. Which fold always matches its two halves?", "A line through the midpoints of opposite sides.", "A diagonal.",
          "A non-square rectangle has two lines of symmetry through opposite side midpoints, not its diagonals.")
          : choose("Which attributes must every square have?", ["Four right angles", "Four equal sides", "Exactly one line of symmetry"], [0, 1],
            "A square has four equal sides, four right angles, and four lines of symmetry.", true);
      case "hierarchy": return shapeTask(key, form, bank);
      case "shapeReason":
        return mode % 2 ? choice("A quadrilateral has four equal sides but no right angles. Which name must fit?", "Rhombus", "Rectangle",
          "Four equal sides make a rhombus. A rectangle requires four right angles.")
          : choose("Which statements are always true?", ["Every square is a rectangle.", "Every rectangle is a square.", "Every square is a rhombus."], [0, 2],
            "Squares meet both definitions: four right angles and four equal sides.", true);
      case "volumeCubes": case "volumeExpression":
        return mode % 2 ? task(`A prism has ${n * b} cubes in each layer and volume ${n * b * 3} cubic units. How many layers are there?`, 3,
          `${n * b * 3} ÷ ${n * b} = 3 layers.`, { unknownPosition: "height" })
          : key === "volumeExpression" ? {
              ...choose("Which expressions give the volume of this prism?", [`(${n} × ${b}) × 3`, `${n} + ${b} + 3`, `${n} × (${b} × 3)`], [0, 2], `Both products equal ${n * b * 3} cubic units.`, true), visual: prism(n, b, 3)
            }
            : task(`This drawing shows the bottom layer of a prism. There are 3 full layers. How many unit cubes fill the prism?`, n * b * 3,
              `${n} × ${b} = ${n * b} cubes in a layer. Three layers use ${n * b * 3} cubes.`, { visual: grid(n, b) });
      case "volumeComposite":
        return mode % 2 ? task(`Two non-overlapping prisms make a solid of volume ${n * b * 3 + b * 2 * 2}. One prism has dimensions ${n} by ${b} by 3. What is the other prism's volume?`,
          b * 4, `Subtract ${n} × ${b} × 3 = ${n * b * 3} from ${n * b * 3 + b * 4}, leaving ${b * 4} cubic units.`)
          : task(`A solid joins two prisms without overlap. Their dimensions are ${n} by ${b} by 3 and 2 by ${b} by 2. Find the total volume.`,
            n * b * 3 + b * 4, `${n * b * 3} + ${b * 4} = ${n * b * 3 + b * 4} cubic units.`);
      case "quotientFraction":
        return mode % 2 ? task(`${n} liters of juice are shared equally among ${b + 3} pitchers. How much goes in each pitcher? Give a fraction.`, frac(n, b + 3),
          `${n} ÷ ${b + 3} = ${frac(n, b + 3)} liter.`)
          : task(`${n} identical sandwiches are shared equally by ${b + 3} children. What fraction of a sandwich does each child get?`, frac(n, b + 3),
            `Each sandwich gives each child 1/${b + 3}. From ${n} sandwiches, each gets ${frac(n, b + 3)}.`);
      case "fractionWhole":
        return mode % 2 ? task(`${name} says ${b - 1}/${b} of ${n * b} is ${n * b - 1}. Find the correct value.`, n * (b - 1),
          `First find 1/${b}: ${n * b} ÷ ${b} = ${n}. Then multiply by ${b - 1}: ${n * (b - 1)}.`)
          : task(`${b - 1}/${b} of ${n * b} students choose art. How many students choose art?`, n * (b - 1), `${n * b} × ${b - 1}/${b} = ${n * (b - 1)}.`);
      case "fractionArea": case "fractionMultiply":
        if (key === "fractionArea" && mode % 2) return task(`A rectangle is tiled with squares that each have area 1/${b * b} square meter. There are ${b - 1} rows of ${n} tiles. Find the area of the rectangle.`,
          frac((b - 1) * n, b * b), `There are ${(b - 1) * n} tiles. Their total area is ${frac((b - 1) * n, b * b)} square meter.`, { visual: grid(b - 1, n, `1/${b * b} square meter`), representation: "area-tiles" });
        return mode % 2 ? task(`A strip has ${b - 1}/${b} shaded. ${n - 1}/${n} of that shaded part is crosshatched. What fraction of the original whole is crosshatched?`, frac((b - 1) * (n - 1), b * n),
          `${n - 1}/${n} × ${b - 1}/${b} = ${frac((b - 1) * (n - 1), b * n)}.`)
          : task(`A rectangle is ${b - 1}/${b} meter long and ${n}/2 meters wide. What is its area in square meters?`, frac((b - 1) * n, b * 2),
            `${b - 1}/${b} × ${n}/2 = ${frac((b - 1) * n, b * 2)}.`);
      case "fractionDivide":
        return mode % 2 ? task(`1/${b} liter is shared equally among ${n} cups. How much goes in each cup? Give a fraction.`, frac(1, b * n),
          `1/${b} ÷ ${n} = 1/${b * n} liter.`)
          : task(`${n} meters of ribbon are cut into pieces of length 1/${b} meter. How many pieces are made?`, n * b,
            `There are ${b} pieces per meter. ${n} × ${b} = ${n * b} pieces.`);
      case "fractionProblem":
        return mode % 2 ? task(`${name} has ${n} liters of soup. After using 1 liter, the rest fills 1/${b}-liter bowls. How many bowls are filled?`, (n - 1) * b,
          `(${n} - 1) ÷ (1/${b}) = ${(n - 1) * b}.`)
          : task(`A recipe uses 1/${b} cup of oil. ${name} makes half a recipe. How many cups of oil are needed?`, frac(1, b * 2), `1/2 × 1/${b} = 1/${b * 2} cup.`);
      case "decimalAdd":
        a = n + 0.37; c = b / 10 + 0.08;
        return mode % 2 ? task(`A jug contains ${a} liters. Some is poured out, leaving ${decimal(a - c)} liters. How much was poured out?`, decimal(c),
          `${a} - ${decimal(a - c)} = ${decimal(c)} liter.`)
          : task(`Two ropes are ${a} meters and ${decimal(c)} meter long. What is their combined length?`, decimal(a + c), `${a} + ${decimal(c)} = ${decimal(a + c)} meters.`);
      case "decimalMultiply":
        a = n + 0.4; c = b / 10;
        return mode % 2 ? task(`A calculator shows ${n * b * 4} for ${n * 4} × ${b}. What is ${n * 4 / 10} × ${b / 10}?`, decimal(n * b * 4 / 100),
          `Both factors are divided by 10, so the product is divided by 100.`)
          : task(`Fabric costs $${a.toFixed(2)} per meter. What is the cost of ${c} meter, in dollars?`, decimal(a * c), `${a} × ${c} = ${decimal(a * c)} dollars.`);
      case "decimalDivide":
        return mode % 2 ? task(`${decimal(n * b / 10)} liters fill ${n} equal bottles. How many liters are in each bottle?`, b / 10,
          `${decimal(n * b / 10)} ÷ ${n} = ${b / 10}.`)
          : task(`How many ${b / 10}-meter pieces fit in ${decimal(n * b / 10)} meters of ribbon?`, n, `${decimal(n * b / 10)} ÷ ${b / 10} = ${n}.`);
      case "fractionUnlike":
        d = 2 * (b + n);
        return mode % 2 ? task(`A walk is 1/2 mile. ${name} has walked 1/${d} mile. How much remains?`, frac(d / 2 - 1, d),
          `1/2 = ${d / 2}/${d}. Subtract 1/${d} to get ${frac(d / 2 - 1, d)}.`)
          : task(`Add 1/2 and 1/${d}. Give a fraction.`, frac(d / 2 + 1, d), `Use denominator ${d}: (${d / 2} + 1)/${d} = ${frac(d / 2 + 1, d)}.`);
      case "productSize":
        return mode % 2 ? choose(`Which products are less than ${n}?`, [`${n} × 3/4`, `${n} × 1`, `${n} × 2/3`], [0, 2],
          "Multiplying a positive number by a positive factor less than one makes it smaller.", true)
          : choice(`Without multiplying, compare ${n} × ${b + 1}/${b} with ${n}.`, "The product is greater.", "The product is less.",
            `${b + 1}/${b} is greater than one, so the product is greater than ${n}.`);
      case "coordinate":
        a = unitPractice ? 5 : 1 + seed % 4; c = unitPractice ? Math.floor(seed / 4) % 7 : 1 + Math.floor(seed / 4) % 4;
        return mode % 2 ? task("Point P moves 2 units right and 1 unit up. Give the new ordered pair.", [a + 2, c + 1],
          `Add 2 to the x-coordinate and 1 to the y-coordinate: (${a + 2}, ${c + 1}).`, { answerType: "multipart", visual: pointGrid(a, c), unknownPosition: "transformed-point" })
          : task("Travel from P to Q using only right and up moves on grid lines. How many unit moves are needed?", 5,
            "Move 3 units right and 2 units up: 3 + 2 = 5.", { visual: pointGrid(a, c, [a + 3, c + 2]) });
      case "patterns5":
        return mode % 2 ? task(`Two patterns start at 0. Pattern A adds ${b}. Pattern B adds ${b * 2}. At one step, A is ${n * b}. What is B at that step?`, n * b * 2,
          `B is twice A at every step: 2 × ${n * b} = ${n * b * 2}.`)
          : task(`Two patterns start at ${n}. A adds ${b} each step. B adds ${b + 2}. How far apart are their values after ${n} steps?`, n * 2,
            `The gap grows by 2 each step. After ${n} steps, the gap is ${n * 2}.`);
      case "volumeApply": case "design5":
        return mode % 2 ? task(`Design a box with volume ${n * b * 4} cubic units, length ${n}, and width ${b}. What height meets these requirements?`, 4,
          `${n * b * 4} ÷ (${n} × ${b}) = 4 units.`)
          : task(`A box is ${n} by ${b} by 4 units. A designer doubles only its height. How many additional unit cubes will fit?`, n * b * 4,
            `The extra height is 4 units, so the additional volume is ${n} × ${b} × 4 = ${n * b * 4}.`);
      case "fractionDecimal":
        return mode % 2 ? task(`A bottle holds ${n + 0.75} liters. ${n + 0.25} liters are used. Give the remaining amount as a fraction of a liter.`, "1/2",
          `${n + 0.75} - ${n + 0.25} = 0.5 = 1/2 liter.`)
          : task(`Add ${n}/2 and 0.25. Give a decimal.`, decimal(n / 2 + 0.25), `${n}/2 = ${n / 2}. Add 0.25 to get ${decimal(n / 2 + 0.25)}.`);
      default: throw new Error(`No section task constructor for ${key}`);
    }
  }

  function create(unit, section, seed, form, bank = "mixed") {
    const content = makeTask(section.task, seed, form, unit.grade, bank);
    return { ...content, grade: unit.grade, gradeLabel: `Grade ${unit.grade}`, skill: section.id,
      skillName: section.title, focusArea: section.title,
      family: `${section.task}:${content.representation}:${content.unknownPosition}:${content.reasoningAction}`,
      taskForm: content.taskForm ?? form % 4, imSection: { id: section.id, grade: unit.grade, unit: unit.unit, letter: section.letter, title: section.title, unitTitle: unit.title, url: unit.url },
      likelyMisconception: "Using a visible number without checking what the question asks.",
      followUp: "Use a second example of this skill. Ask the learner to explain the relationship.",
      acceptableAlternatives: content.choices ? content.choiceMode === "multiple" ? "Select every correct choice." : "Select one choice."
        : content.answerType === "fraction" ? "Equivalent fractions are accepted." : content.answerType === "multipart" ? "Give the requested values in order, separated by a comma." : "Give the exact value.",
      manual: false };
  }
  const standardGroups = {
    "1.OA.A.1": "change10 parts10 compare10 story10 story20 lengthStory",
    "1.OA.C.6": "small10 makeTen add20 subtract20 small20",
    "1.MD.C.4": "dataBuild dataCompare",
    "1.NBT.B.2": "tens place99 regroup99",
    "1.NBT.B.3": "compare99", "1.NBT.C.4": "addNoCarry addCarryOne addCarryTwo",
    "1.MD.A.1": "lengthOrder", "1.MD.A.2": "lengthUnits",
    "1.NBT.A.1": "count120", "1.G.A.2": "solidShapes",
    "1.G.A.3": "halvesQuarters", "1.MD.B.3": "clockHalf",
    "2.NBT.B.5": "add100 subtractBorrow story100",
    "2.MD.A.1": "metric customary", "2.MD.D.9": "linePlot",
    "2.MD.B.6": "numberLine lineJumps", "2.NBT.A.1": "place1000",
    "2.NBT.A.4": "compare1000", "2.G.A.1": "flatShapes",
    "2.G.A.3": "thirds", "2.MD.C.7": "clockFive", "2.MD.C.8": "money",
    "2.NBT.B.7": "noCarry1000 carry1000 borrow1000",
    "2.OA.C.3": "evenOdd", "2.OA.C.4": "arrays",
    "3.MD.B.3": "scaledGraph dataReview3", "3.OA.A.1": "equalGroups", "3.OA.B.5": "arrays3",
    "3.MD.C.6": "areaTiles", "3.MD.C.7": "areaMultiply areaComposite",
    "3.NBT.A.2": "add1000 subtract1000", "3.NBT.A.1": "round3", "3.OA.D.8": "twoStep3",
    "3.OA.A.2": "divideMeaning", "3.OA.B.6": "multiplyDivide3", "3.NBT.A.3": "multiplyTens3",
    "3.OA.A.3": "divideLarge3", "3.NF.A.1": "unitFraction3", "3.NF.A.2": "fractionLine3",
    "3.NF.A.3": "fractionEquivalent3 fractionCompare3 fractionReview3", "3.MD.B.4": "measureFraction3",
    "3.MD.A.2": "liquidMass3 measureStory3", "3.MD.A.1": "elapsedTime3", "3.G.A.1": "shapeCategory3",
    "3.MD.D.8": "perimeter3 areaPerimeter3 designPerimeter3", "3.OA.C.7": "multiplyDivideGame3", "3.OA.D.9": "numberTalk3",
    "4.OA.B.4": "factors factorPairs", "4.NF.A.1": "equivalent fractionLocation",
    "4.NF.A.2": "fractionCompare", "4.NF.B.4": "fractionGroups",
    "4.NF.B.3": "fractionSame", "4.NF.C.5": "tenthsAdd",
    "4.NF.C.6": "hundredths", "4.NBT.A.1": "largePlace",
    "4.NBT.A.3": "roundLarge", "4.NBT.B.4": "largeAdd",
    "4.OA.A.2": "timesCompare", "4.MD.A.1": "convert4",
    "4.MD.A.3": "measurePlan design4", "4.OA.C.5": "patterns4",
    "4.NBT.B.5": "multiply4", "4.NBT.B.6": "divide4",
    "4.OA.A.3": "largeProblem", "4.G.A.1": "lines",
    "4.MD.C.5": "angleSize", "4.MD.C.7": "angleParts",
    "4.G.A.3": "symmetry", "4.G.A.2": "shapeReason",
    "5.MD.C.4": "volumeCubes", "5.MD.C.5": "volumeExpression volumeComposite volumeApply design5",
    "5.NF.B.3": "quotientFraction", "5.NF.B.4": "fractionWhole fractionArea fractionMultiply",
    "5.NF.B.7": "fractionDivide fractionProblem", "5.NBT.B.5": "algorithm5",
    "5.NBT.B.6": "partialQuotient largeProblem5",
    "5.NBT.A.3": "thousandths", "5.NBT.B.7": "decimalAdd decimalMultiply decimalDivide fractionDecimal",
    "5.MD.A.1": "convert5", "5.NF.A.1": "fractionUnlike",
    "5.NF.B.5": "productSize", "5.G.A.2": "coordinate",
    "5.G.B.4": "hierarchy", "5.OA.B.3": "patterns5"
  };
  const taskStandards = Object.fromEntries(Object.entries(standardGroups).flatMap(([standard, keys]) => keys.split(" ").map(key => [key, standard])));
  function standardFor(unit, section) {
    if (unit.grade === 2 && section.task === "small20") return "2.OA.B.2";
    if (unit.grade === 2 && ["dataBuild", "dataCompare"].includes(section.task)) return "2.MD.D.10";
    const code = taskStandards[section.task];
    if (!code) throw new Error(`No standard for ${section.id}`);
    return code;
  }
  function calculationKey(q) {
    const source = [q.prompt.replace(/ Explain your reasoning and check your result\.$/, ""), q.visual?.alt || "", ...(q.choices || []).map(c => c.label)].join(" ");
    const values = source.match(/\d+(?:\.\d+)?/g);
    const concept = source.replace(new RegExp(`\\b(${names.join("|")})\\b`, "g"), "learner");
    return `${q.family}|${values ? values.sort((a, b) => Number(a) - Number(b)).join(",") : concept}`;
  }
  function buildProfile(profile, fastFact) {
    const assignedGrades = profile.id === "grade1" ? [1, 2] : [4, 5];
    const mainGrade = profile.id === "grade1" ? 1 : 5;
    const profileUnits = units.filter(unit => assignedGrades.includes(unit.grade));
    const sectionsByGrade = Object.fromEntries(assignedGrades.map(grade => [grade,
      profileUnits.filter(unit => unit.grade === grade).flatMap(unit => unit.sections.map(section => ({ unit, section }))) ]));
    const occurrences = Object.fromEntries(assignedGrades.map(grade => [grade, 0]));
    const standards = {}, skillNames = {}, skillGuidance = {};
    for (const unit of profileUnits) for (const section of unit.sections) {
      const code = standardFor(unit, section);
      const [g, domain, cluster, item] = code.split(".");
      standards[code] = { code, summary: section.title, url: `https://www.thecorestandards.org/Math/Content/${g}/${domain}/${cluster}/${item}/` };
      skillNames[section.id] = section.title;
      skillGuidance[section.id] = { guidance: "Use a model to connect the known values with the unknown value.", misconception: "Using an operation without checking the relationship.", followUp: "Ask for a second method or a check." };
    }
    function question(entry, occurrence, id, number, position, sectionName, bank, variation = 0) {
      const seed = (profile.fixedSeed + occurrence * 7919 + number * 104729 + position * 1543 + variation * 47) >>> 0;
      const q = create(entry.unit, entry.section, seed, occurrence, bank);
      return { ...q, id, profileId: profile.id, session: number, position, section: sectionName, bank,
        standard: standardFor(entry.unit, entry.section), difficultyBand: "practice", difficulty: { level: 6, label: "Steady practice" },
        repairKey: q.skill };
    }
    function explain(q) {
      const { choices, choiceMode, ...rest } = q;
      return { ...rest, prompt: `${q.prompt}${choices ? ` Options: ${choices.map(c => `${c.value}) ${c.label}`).join("; ")}.` : ""} Explain your reasoning and check your result.`,
        manual: true, manualKind: "explanation", answerType: "manual", answer: null, structure: "explanation",
        reasoningAction: "explain", rubric: ["Answers the stated question.", "Uses accurate mathematical steps or relationships.", "Checks the result using the model or another method."],
        solution: `Example response: ${q.solution}` };
    }
    function sessionObject(number, id, core, fastFacts, extra = {}) {
      return { id, number, profileId: profile.id, title: `Mixed practice ${number}`, week: Math.ceil(number / 2),
        difficulty: { level: 6, label: "Steady practice" }, grades: [...new Set([...core, ...fastFacts].map(q => q.grade))].sort(),
        focus: "cumulative", checkpoint: number % 2 === 0, standards: [...new Set([...core, ...fastFacts].map(q => q.standard))],
        core, additional: [], fastFacts, ...extra };
    }
    const sessions = Array.from({ length: 24 }, (_, index) => {
      const number = index + 1;
      const grades = profile.id === "grade1" ? [...Array(19).fill(1), ...Array(3).fill(2)] : [...Array(18).fill(5), ...Array(4).fill(4)];
      const core = grades.map((grade, position) => {
        const occurrence = occurrences[grade]++;
        const entries = sectionsByGrade[grade];
        return question(entries[occurrence % entries.length], Math.floor(occurrence / entries.length),
          `${profile.prefix}-S${String(number).padStart(2, "0")}-C${String(position + 1).padStart(2, "0")}`, number, position + 1, "core", "mixed");
      });
      const manualIndex = core.findIndex((q, i) => i >= 10 && q.grade === mainGrade && !q.choices);
      core[manualIndex] = explain(core[manualIndex]);
      const facts = Array.from({ length: 8 }, (_, i) => {
        const grade = profile.id === "grade1" ? 1 : i < 2 ? 4 : 5;
        const operation = profile.id === "grade1" ? ["addition", "subtraction"][i % 2] : ["addition", "subtraction", "multiplication", "division"][i % 4];
        const content = fastFact(operation, grade, profile.fixedSeed + number * 53 + i * 19, (number + i) % 8);
        const code = grade === 1 ? "1.OA.C.6" : `${grade}.NBT.B.${operation === "multiplication" ? 5 : operation === "division" ? 6 : grade === 5 ? 7 : 4}`;
        const skill = `facts-${grade}-${operation}`;
        skillNames[skill] = `Grade ${grade} ${operation} facts`;
        skillGuidance[skill] = { guidance: "Use a related fact or a place-value relationship.", misconception: "Mixing up inverse operations.", followUp: "Practise the related fact family." };
        standards[code] ||= { code, summary: skillNames[skill], url: `https://www.thecorestandards.org/Math/Content/${grade}/NBT/` };
        return { ...content, id: `${profile.prefix}-S${String(number).padStart(2, "0")}-F${String(i + 1).padStart(2, "0")}`,
          profileId: profile.id, session: number, section: "fastFacts", position: i + 1, bank: "mixed",
          grade, gradeLabel: `Grade ${grade}`, standard: code, skill, skillName: skillNames[skill], manual: false,
          family: `${skill}-${content.factForm}`, representation: "equation", context: "pure-math", repairKey: skill,
          acceptableAlternatives: "Give the exact value.", likelyMisconception: "Using the wrong inverse operation.", followUp: "Use the related fact family." };
      });
      return sessionObject(number, `${profile.prefix}-S${String(number).padStart(2, "0")}`, core, facts);
    });
    const mixedCalculations = new Set(sessions.flatMap(s => s.core).map(calculationKey));
    const unitSessions = profileUnits.filter(unit => unit.grade === mainGrade).flatMap(unit => [1, 2].map(part => {
      const number = (unit.unit - 1) * 2 + part;
      const used = new Set();
      const core = Array.from({ length: 15 }, (_, i) => {
        const section = unit.sections[i % unit.sections.length];
        const occurrence = Math.floor(i / unit.sections.length) + (part - 1) * 11;
        for (let variation = 0; variation < 100; variation++) {
          const q = question({ unit, section }, occurrence, `${profile.prefix}-U${String(unit.unit).padStart(2, "0")}-S${part}-Q${String(i + 1).padStart(2, "0")}`,
            number, i + 1, "core", "unit", variation);
          const fingerprint = q.prompt + JSON.stringify(q.visual || null);
          if (used.has(fingerprint) || mixedCalculations.has(calculationKey(q))) continue;
          used.add(fingerprint);
          return q;
        }
        throw new Error(`Insufficient distinct tasks for ${section.id}, practice ${part}`);
      });
      const manualIndex = core.findIndex((q, i) => i >= 10 && !q.choices);
      core[manualIndex] = explain(core[manualIndex]);
      return sessionObject(number, `${profile.prefix}-U${String(unit.unit).padStart(2, "0")}-S${part}`, core, [],
        { bank: "unit", unit: unit.unit, unitPart: part, unitTitle: unit.title, title: `Unit ${unit.unit}: ${unit.title} · Practice ${part}`, week: null, checkpoint: false });
    }));
    const repairs = Array.from({ length: 32 }, (_, i) => {
      const grade = profile.id === "grade1" ? i < 29 ? 1 : 2 : i < 26 ? 5 : 4;
      const entries = sectionsByGrade[grade];
      return question(entries[i % entries.length], i + 9, `${profile.prefix}-R${String(i + 1).padStart(2, "0")}`, 0, i + 1, "repair", "repair");
    });
    const weeks = Array.from({ length: 12 }, (_, i) => ({
      week: i + 1, sessions: [i * 2 + 1, i * 2 + 2], checkpoint: i * 2 + 2,
      difficulty: { level: 6, label: "Steady practice" }, grades: assignedGrades,
      factOperations: profile.id === "grade1" ? ["addition", "subtraction"] : ["addition", "subtraction", "multiplication", "division"]
    }));
    return { id: profile.id, name: profile.name, title: profile.title,
      curriculumLabel: profile.id === "grade1" ? "90% Grade 1 · 10% Grade 2 · Grade 1 unit practice" : "80% Grade 5 · 20% Grade 4 · Grade 5 unit practice",
      version: "7.1.0", timerLimitSeconds: 1800, generation: { fixedSeed: profile.fixedSeed, idPrefix: profile.prefix, templateBankVersion: 4 },
      standardsSource: "https://www.thecorestandards.org/Math/", standards, skillNames, skillGuidance,
      weeks, sessions, unitSessions, units: profileUnits.filter(unit => unit.grade === mainGrade), coverageUnits: profileUnits, repairs };
  }
  const api = { units, create, buildProfile, calculationKey, standardFor };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MathSectionTasks = api;
})(typeof window !== "undefined" ? window : globalThis);
