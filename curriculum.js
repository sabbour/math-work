(function (root) {
  "use strict";

  const standards = {
    "1.OA.A.1": ["Solve addition and subtraction word problems within 20.", "https://www.thecorestandards.org/Math/Content/1/OA/A/1/"],
    "1.OA.A.2": ["Solve addition problems with three whole-number addends.", "https://www.thecorestandards.org/Math/Content/1/OA/A/2/"],
    "1.OA.C.6": ["Add and subtract within 20 with fluent strategies.", "https://www.thecorestandards.org/Math/Content/1/OA/C/6/"],
    "1.OA.D.7": ["Understand the meaning of the equal sign.", "https://www.thecorestandards.org/Math/Content/1/OA/D/7/"],
    "1.NBT.B.2": ["Understand tens and ones in two-digit numbers.", "https://www.thecorestandards.org/Math/Content/1/NBT/B/2/"],
    "1.NBT.B.3": ["Compare two-digit numbers by tens and ones.", "https://www.thecorestandards.org/Math/Content/1/NBT/B/3/"],
    "1.NBT.C.5": ["Find 10 more or 10 less than a two-digit number.", "https://www.thecorestandards.org/Math/Content/1/NBT/C/5/"],
    "1.MD.A.1": ["Order three objects by length and compare lengths indirectly.", "https://www.thecorestandards.org/Math/Content/1/MD/A/1/"],
    "1.MD.A.2": ["Measure length by iterating equal-size length units without gaps or overlaps.", "https://www.thecorestandards.org/Math/Content/1/MD/A/2/"],
    "1.MD.B.3": ["Tell and write time to the hour and half-hour.", "https://www.thecorestandards.org/Math/Content/1/MD/B/3/"],
    "1.MD.C.4": ["Organize and interpret data with up to three categories.", "https://www.thecorestandards.org/Math/Content/1/MD/C/4/"],
    "1.G.A.1": ["Distinguish shapes by their defining attributes.", "https://www.thecorestandards.org/Math/Content/1/G/A/1/"],
    "1.G.A.3": ["Divide circles and rectangles into equal shares.", "https://www.thecorestandards.org/Math/Content/1/G/A/3/"],
    "2.OA.A.1": ["Solve one- and two-step addition and subtraction word problems.", "https://www.thecorestandards.org/Math/Content/2/OA/A/1/"],
    "2.OA.C.3": ["Determine whether a group of objects has an even or odd number.", "https://www.thecorestandards.org/Math/Content/2/OA/C/3/"],
    "2.OA.C.4": ["Use addition to find totals in rectangular arrays.", "https://www.thecorestandards.org/Math/Content/2/OA/C/4/"],
    "2.OA.B.2": ["Fluently add and subtract within 20.", "https://www.thecorestandards.org/Math/Content/2/OA/B/2/"],
    "2.NBT.A.1": ["Understand hundreds, tens, and ones.", "https://www.thecorestandards.org/Math/Content/2/NBT/A/1/"],
    "2.NBT.A.4": ["Compare three-digit numbers using hundreds, tens, and ones.", "https://www.thecorestandards.org/Math/Content/2/NBT/A/4/"],
    "2.NBT.B.5": ["Add and subtract within 100.", "https://www.thecorestandards.org/Math/Content/2/NBT/B/5/"],
    "2.NBT.B.8": ["Mentally add or subtract 10 or 100.", "https://www.thecorestandards.org/Math/Content/2/NBT/B/8/"],
    "2.MD.A.1": ["Measure length with standard tools and units.", "https://www.thecorestandards.org/Math/Content/2/MD/A/1/"],
    "2.MD.B.6": ["Represent whole numbers and sums on a number line.", "https://www.thecorestandards.org/Math/Content/2/MD/B/6/"],
    "2.MD.C.7": ["Tell and write time to the nearest five minutes.", "https://www.thecorestandards.org/Math/Content/2/MD/C/7/"],
    "2.MD.C.8": ["Solve word problems with coins and dollar bills.", "https://www.thecorestandards.org/Math/Content/2/MD/C/8/"],
    "2.MD.D.9": ["Use a line plot to display and interpret lengths.", "https://www.thecorestandards.org/Math/Content/2/MD/D/9/"],
    "2.MD.D.10": ["Draw and use picture graphs and single-unit bar graphs.", "https://www.thecorestandards.org/Math/Content/2/MD/D/10/"],
    "2.G.A.1": ["Recognize and draw shapes with specified attributes.", "https://www.thecorestandards.org/Math/Content/2/G/A/1/"],
    "2.G.A.3": ["Partition circles and rectangles into halves, thirds, and fourths.", "https://www.thecorestandards.org/Math/Content/2/G/A/3/"],
    "3.OA.A.3": ["Solve multiplication and division word problems within 100.", "https://www.thecorestandards.org/Math/Content/3/OA/A/3/"],
    "3.OA.A.4": ["Determine an unknown whole number in a multiplication or division equation.", "https://www.thecorestandards.org/Math/Content/3/OA/A/4/"],
    "3.OA.C.7": ["Multiply and divide fluently within 100.", "https://www.thecorestandards.org/Math/Content/3/OA/C/7/"],
    "3.OA.D.9": ["Identify and explain arithmetic patterns.", "https://www.thecorestandards.org/Math/Content/3/OA/D/9/"],
    "3.NBT.A.2": ["Fluently add and subtract within 1000.", "https://www.thecorestandards.org/Math/Content/3/NBT/A/2/"],
    "3.NF.A.1": ["Understand fractions as numbers made from unit fractions.", "https://www.thecorestandards.org/Math/Content/3/NF/A/1/"],
    "3.NF.A.3": ["Explain equivalent fractions and compare fractions.", "https://www.thecorestandards.org/Math/Content/3/NF/A/3/"],
    "3.MD.A.1": ["Solve problems with time intervals in minutes.", "https://www.thecorestandards.org/Math/Content/3/MD/A/1/"],
    "3.MD.C.7": ["Relate rectangle area to multiplication and addition.", "https://www.thecorestandards.org/Math/Content/3/MD/C/7/"],
    "3.MD.D.8": ["Solve perimeter problems.", "https://www.thecorestandards.org/Math/Content/3/MD/D/8/"],
    "3.MD.B.3": ["Draw and solve problems with scaled picture and bar graphs.", "https://www.thecorestandards.org/Math/Content/3/MD/B/3/"],
    "4.OA.A.1": ["Interpret multiplication equations as comparisons.", "https://www.thecorestandards.org/Math/Content/4/OA/A/1/"],
    "4.OA.A.3": ["Solve multistep whole-number problems and interpret remainders.", "https://www.thecorestandards.org/Math/Content/4/OA/A/3/"],
    "4.OA.B.4": ["Find factor pairs and classify numbers as prime or composite.", "https://www.thecorestandards.org/Math/Content/4/OA/B/4/"],
    "4.OA.C.5": ["Generate and analyze number patterns.", "https://www.thecorestandards.org/Math/Content/4/OA/C/5/"],
    "4.NBT.A.1": ["Explain the value of each digit in a multi-digit number.", "https://www.thecorestandards.org/Math/Content/4/NBT/A/1/"],
    "4.NBT.A.2": ["Read, write, and compare multi-digit whole numbers.", "https://www.thecorestandards.org/Math/Content/4/NBT/A/2/"],
    "4.NBT.A.3": ["Use place value to round multi-digit whole numbers.", "https://www.thecorestandards.org/Math/Content/4/NBT/A/3/"],
    "4.NBT.B.4": ["Fluently add and subtract multi-digit whole numbers.", "https://www.thecorestandards.org/Math/Content/4/NBT/B/4/"],
    "4.NBT.B.5": ["Multiply multi-digit whole numbers.", "https://www.thecorestandards.org/Math/Content/4/NBT/B/5/"],
    "4.NBT.B.6": ["Find whole-number quotients and remainders.", "https://www.thecorestandards.org/Math/Content/4/NBT/B/6/"],
    "4.NF.A.2": ["Compare fractions with different numerators and denominators.", "https://www.thecorestandards.org/Math/Content/4/NF/A/2/"],
    "4.NF.A.1": ["Explain why equivalent fractions are equivalent.", "https://www.thecorestandards.org/Math/Content/4/NF/A/1/"],
    "4.NF.B.3": ["Add and subtract fractions with like denominators.", "https://www.thecorestandards.org/Math/Content/4/NF/B/3/"],
    "4.NF.B.4": ["Multiply a fraction by a whole number.", "https://www.thecorestandards.org/Math/Content/4/NF/B/4/"],
    "4.NF.C.6": ["Use decimal notation for tenths and hundredths.", "https://www.thecorestandards.org/Math/Content/4/NF/C/6/"],
    "4.MD.A.1": ["Know relative sizes of measurement units and convert units.", "https://www.thecorestandards.org/Math/Content/4/MD/A/1/"],
    "4.MD.A.3": ["Apply area and perimeter formulas for rectangles.", "https://www.thecorestandards.org/Math/Content/4/MD/A/3/"],
    "4.MD.C.5": ["Understand and measure angles.", "https://www.thecorestandards.org/Math/Content/4/MD/C/5/"],
    "4.MD.C.7": ["Use addition and subtraction to find unknown angles.", "https://www.thecorestandards.org/Math/Content/4/MD/C/7/"],
    "4.G.A.3": ["Recognize and draw lines of symmetry.", "https://www.thecorestandards.org/Math/Content/4/G/A/3/"],
    "5.OA.A.1": ["Use parentheses and brackets in numerical expressions.", "https://www.thecorestandards.org/Math/Content/5/OA/A/1/"],
    "5.OA.B.3": ["Generate and analyze two numerical patterns.", "https://www.thecorestandards.org/Math/Content/5/OA/B/3/"],
    "5.NBT.A.2": ["Explain patterns when multiplying by powers of ten.", "https://www.thecorestandards.org/Math/Content/5/NBT/A/2/"],
    "5.NBT.A.3": ["Read, write, and compare decimals to thousandths.", "https://www.thecorestandards.org/Math/Content/5/NBT/A/3/"],
    "5.NBT.B.5": ["Fluently multiply multi-digit whole numbers.", "https://www.thecorestandards.org/Math/Content/5/NBT/B/5/"],
    "5.NBT.B.6": ["Find whole-number quotients with two-digit divisors.", "https://www.thecorestandards.org/Math/Content/5/NBT/B/6/"],
    "5.NBT.B.7": ["Add, subtract, multiply, and divide decimals to hundredths.", "https://www.thecorestandards.org/Math/Content/5/NBT/B/7/"],
    "5.MD.A.1": ["Convert among standard measurement units within one system.", "https://www.thecorestandards.org/Math/Content/5/MD/A/1/"],
    "5.MD.C.3": ["Recognize volume as an attribute of solid figures.", "https://www.thecorestandards.org/Math/Content/5/MD/C/3/"],
    "5.NF.A.1": ["Add and subtract fractions with unlike denominators.", "https://www.thecorestandards.org/Math/Content/5/NF/A/1/"],
    "5.NF.B.4": ["Multiply fractions and whole numbers by fractions.", "https://www.thecorestandards.org/Math/Content/5/NF/B/4/"],
    "5.NF.B.5": ["Interpret multiplication as scaling by a fraction.", "https://www.thecorestandards.org/Math/Content/5/NF/B/5/"],
    "5.NF.B.7": ["Divide unit fractions and whole numbers in real contexts.", "https://www.thecorestandards.org/Math/Content/5/NF/B/7/"],
    "5.MD.B.2": ["Interpret measurements to fractions on a line plot.", "https://www.thecorestandards.org/Math/Content/5/MD/B/2/"],
    "5.MD.C.5": ["Relate volume to multiplication and addition.", "https://www.thecorestandards.org/Math/Content/5/MD/C/5/"],
    "5.G.A.1": ["Use ordered pairs in the coordinate plane.", "https://www.thecorestandards.org/Math/Content/5/G/A/1/"],
    "5.G.B.3": ["Classify two-dimensional figures by their properties.", "https://www.thecorestandards.org/Math/Content/5/G/B/3/"]
  };

  const skillInfo = {
    g1Add: ["Addition and subtraction", "1.OA.A.1", "Use counters or a number line. Ask whether the story adds to or takes from.", "The student reverses addition and subtraction.", "Practice with objects and a missing-part equation."],
    g1Place: ["Tens and ones", "1.NBT.B.2", "Build the number with bundled tens and single ones.", "The student reads each digit as a separate count.", "Return to a tens-and-ones model."],
    g1Compare: ["Comparing two-digit numbers", "1.NBT.B.3", "Compare tens first. Compare ones only when the tens are equal.", "The student compares only the ones digits.", "Compare two numbers with the same tens digit."],
    g1Measure: ["Length measurement and comparison", "1.MD.A.1", "Count every same-size unit without gaps. For comparisons, order all three lengths.", "The student counts only one group of tiles or does not align objects for comparison.", "Count both tile groups, then order three measured lengths."],
    g1Time: ["Hours and half-hours", "1.MD.B.3", "Read the short hour hand first. Then read the minute hand.", "The student confuses the hour hand and minute hand.", "Match clock faces to hour and half-hour times."],
    g1Data: ["Category data", "1.MD.C.4", "Count each category. Then compare or combine the counts.", "The student uses the wrong category count from the table.", "Use a three-category table with small counts."],
    g1Shapes: ["Defining shape attributes", "1.G.A.1", "Use sides and corners to identify the shape.", "The student uses color or direction instead of defining attributes.", "Sort shapes by the number of sides."],
    g2Place: ["Hundreds, tens, and ones", "2.NBT.A.1", "Ask the student to name each digit value before computing.", "The student confuses a digit with its place value.", "Use expanded form and a place-value chart."],
    g2Add: ["Place-value operations", "2.NBT.B.5", "Split numbers into tens and ones. Then combine the parts.", "The student combines unlike places.", "Use an open number line or partial sums."],
    g2Measure: ["Length measurement", "2.MD.A.1", "Align the object with zero. Then name the unit.", "The student counts ruler marks instead of spaces.", "Measure a short object from a zero mark."],
    g2Time: ["Time", "2.MD.C.7", "Count by fives around the clock. Then name the hour.", "The student confuses the hour hand with the minute hand.", "Use a clock face and count minute intervals."],
    g2Money: ["Money", "2.MD.C.8", "Name each coin value. Then find the total.", "The student counts coins instead of coin values.", "Sort the coins by value. Then count the cents."],
    g2Data: ["Data interpretation", "2.MD.D.10", "Read the title, labels, and scale. Then use the values.", "The student ignores the graph scale.", "Use a small table or a one-unit bar graph."],
    g2Shapes: ["Shape attributes", "2.G.A.1", "Use the sides, vertices, and angles to identify the shape.", "The student uses only the position of a shape.", "Sort the shapes by one stated attribute."],
    g2Groups: ["Equal groups and arrays", "2.OA.C.4", "Add the same group size for each row or column.", "The student adds the row count and group size.", "Build a small array and write its repeated-addition equation."],
    g3Multiply: ["Multiplication", "3.OA.A.3", "Connect equal groups, arrays, and multiplication facts.", "The student adds the two factors.", "Build or draw an array for the next question."],
    g3Division: ["Division", "3.OA.C.7", "Identify the unknown. It is the group size or the number of groups.", "The student divides in the wrong direction.", "Use a related multiplication fact."],
    g3Patterns: ["Arithmetic patterns", "3.OA.D.9", "List several terms. Then state the repeated rule.", "The student continues a pattern without stating its rule.", "Use a shorter sequence with one operation."],
    g3Fraction: ["Fraction meaning", "3.NF.A.1", "Identify the whole, equal parts, numerator, and denominator.", "The student counts dividing lines instead of parts.", "Use a fraction strip with equal parts."],
    g3Time: ["Elapsed time", "3.MD.A.1", "Break the interval at an hour or half-hour.", "The student subtracts clock digits as whole numbers.", "Use a time line with one intermediate stop."],
    g3Area: ["Area", "3.MD.C.7", "Connect rows and columns to square units.", "The student adds the side lengths.", "Tile a small rectangle or draw its rows."],
    g3Perimeter: ["Perimeter", "3.MD.D.8", "Trace the outside edge. Then add every side.", "The student uses the area formula.", "Label and add the four sides of a rectangle."],
    g3Data: ["Scaled graphs", "3.MD.B.3", "Read the scale before finding or comparing category values.", "The student counts symbols or blocks without using the scale.", "Use two categories and a small scale."],
    g4Place: ["Multi-digit place value", "4.NBT.A.2", "Compare or round from the highest applicable place.", "The student uses the wrong adjacent digit.", "Use expanded form or a number line for rounding."],
    g4Multiply: ["Multi-digit multiplication", "4.NBT.B.5", "Use partial products. Connect them to an area model.", "The student omits a partial product.", "Split the larger factor into place-value parts."],
    g4Division: ["Division with remainders", "4.NBT.B.6", "Estimate the quotient. Multiply and subtract.", "The student uses a remainder that is not less than the divisor.", "Use a smaller related quotient. Then multiply to check the answer."],
    g4Fraction: ["Fraction operations", "4.NF.B.3", "Keep the common denominator. Combine the numerator counts.", "The student adds the denominators.", "Use fraction strips with a common denominator."],
    g4Decimal: ["Decimal notation", "4.NF.C.6", "Connect tenths and hundredths to place value.", "The student reads 0.4 as four hundredths.", "Use a hundred grid or expanded decimal form."],
    g4Measure: ["Unit conversion", "4.MD.A.1", "Write the unit relationship. Then multiply or divide.", "The student reverses the conversion direction.", "Use one conversion step with a labeled equation."],
    g4Geometry: ["Angle measure", "4.MD.C.5", "Use benchmark angles of 90 degrees and 180 degrees.", "The student connects angle size to ray length.", "Compose or separate one benchmark angle."],
    g4Factors: ["Factors and multiples", "4.OA.B.4", "List factor pairs in order. Check each pair by multiplication.", "The student lists a multiple instead of a factor.", "Use a smaller number and list every factor pair."],
    g5Place: ["Decimal place value", "5.NBT.A.3", "Read decimals by place. Compare them from left to right.", "The student treats a longer decimal as a larger decimal.", "Use a place-value chart through thousandths."],
    g5Multiply: ["Multi-digit multiplication", "5.NBT.B.5", "Estimate first. Then use partial products or the standard algorithm.", "The student misaligns place values in partial products.", "Use a smaller two-digit product. Compare it with an estimate."],
    g5Division: ["Two-digit divisor division", "5.NBT.B.6", "Estimate the quotient. Then use multiplication to check it.", "The student divides by only one digit of the divisor.", "Use compatible numbers before the exact problem."],
    g5FractionAdd: ["Unlike-denominator fractions", "5.NF.A.1", "Make common denominators. Then add or subtract.", "The student adds unlike denominators.", "Use equivalent fractions with a small common denominator."],
    g5FractionMultiply: ["Fraction multiplication", "5.NF.B.4", "Show multiplication as a fraction of a quantity or area.", "The student adds instead of multiplying.", "Use a fraction of a set or an area model."],
    g5Volume: ["Volume", "5.MD.C.5", "Connect layers, rows, and columns to cubic units.", "The student uses area instead of volume.", "Build a small rectangular prism from unit cubes."],
    g5Coordinate: ["Coordinate plane", "5.G.A.1", "Read the horizontal coordinate first. Then read the vertical coordinate.", "The student reverses the x-coordinate and y-coordinate.", "Plot a point from the origin. Move on one axis at a time."],
    g5Expressions: ["Expressions and patterns", "5.OA.A.1", "Evaluate grouped operations in order and compare the resulting patterns.", "The student ignores grouping or applies a rule inconsistently.", "Use smaller values with the same grouping or pattern rule."]
  };

  const skillNames = Object.fromEntries(Object.entries(skillInfo).map(([key, value]) => [key, value[0]]));
  const standardForSkill = Object.fromEntries(Object.entries(skillInfo).map(([key, value]) => [key, value[1]]));
  const gradeForSkill = Object.fromEntries(Object.keys(skillInfo).map(skill => [skill, Number(skill[1])]));
  const skillGuidance = Object.fromEntries(Object.entries(skillInfo).map(([key, value]) => [key, {
    guidance: value[2], misconception: value[3], followUp: value[4]
  }]));

  const templateBank = Object.freeze({
    structures: Object.freeze(["fluency", "conceptual", "word problem", "reasoning"]),
    moustafaSkillsByGrade: Object.freeze({
      3: Object.freeze(["g3Time"]),
      4: Object.freeze(["g4Place", "g4Multiply", "g4Division", "g4Fraction", "g4Decimal", "g4Measure", "g4Geometry", "g4Factors"]),
      5: Object.freeze(["g5Place", "g5Multiply", "g5Division", "g5FractionAdd", "g5FractionMultiply", "g5Volume", "g5Coordinate", "g5Expressions"])
    }),
    factForms: Object.freeze(["direct", "unknown-left", "unknown-right", "inverse", "mixed", "factor", "multiple", "reasoning"])
  });

  const lailaGrade2Tasks = Object.freeze({
    1: [[2, "g2Groups"]], 2: [[4, "g2Money"]], 3: [[10, "g2Data"], [14, "g2Add"]],
    4: [[8, "g2Time"]], 5: [[2, "g2Measure"]], 6: [[14, "g2Groups"], [16, "g2Shapes"]],
    7: [[8, "g2Place"]], 8: [[14, "g2Add"], [16, "g2Shapes"]],
    9: [[16, "g2Place"], [4, "g2Money"]],
    10: [[8, "g2Data"]], 11: [[2, "g2Measure"]], 12: [[8, "g2Time"], [2, "g2Groups"]],
    13: [[8, "g2Shapes"]], 14: [[14, "g2Money"], [8, "g2Add"]], 15: [[8, "g2Place"]],
    16: [[8, "g2Data"]], 17: [[8, "g2Money"], [10, "g2Time"]], 18: [[8, "g2Measure"]],
    19: [[8, "g2Add"], [10, "g2Shapes"]], 20: [[2, "g2Groups"]], 21: [[8, "g2Data"]],
    22: [[10, "g2Data"], [14, "g2Groups"]], 23: [[16, "g2Place"], [8, "g2Measure"]],
    24: [[8, "g2Time"]]
  });

  const profileDefinitions = Object.freeze({
    moustafa: Object.freeze({
      id: "moustafa",
      prefix: "MOU",
      name: "Moustafa",
      title: "Moustafa Math Practice",
      curriculumLabel: "Grades 3-5",
      fixedSeed: 5102026,
      skillsByGrade: templateBank.moustafaSkillsByGrade,
      sessionGradeSlots: Object.freeze([5, 3, 4, 5, 5, 4, 4, 5, 4, 3, 4, 5, 5, 4, 4, 5]),
      factGradeSlots: Object.freeze([4, 4, 4, 4, 5, 5, 5, 5]),
      repairCount: 32
    }),
    laila: Object.freeze({
      id: "laila",
      prefix: "LAI",
      name: "Laila",
      title: "Laila Math Practice",
      curriculumLabel: "Grade 1 focus, plus Grade 2",
      fixedSeed: 9202026,
      skillsByGrade: Object.freeze({
        1: Object.freeze(["g1Add", "g1Place", "g1Compare", "g1Measure", "g1Time", "g1Data", "g1Shapes"]),
        2: Object.freeze(["g2Place", "g2Add", "g2Measure", "g2Time", "g2Money", "g2Data", "g2Shapes", "g2Groups"])
      }),
      sessionGradeSlots: Object.freeze(Array(16).fill(1)),
      factGradeSlots: Object.freeze(Array(8).fill(1)),
      repairGradeSlots: Object.freeze(Array.from({ length: 32 }, (_, index) => [7, 18, 29].includes(index) ? 2 : 1)),
      repairCount: 32
    })
  });

  const structures = templateBank.structures;
  const practiceLevel = 6;
  const practiceLabel = "Steady practice";
  const factStandards = {
    addition: { 1: "1.OA.C.6", 2: "2.OA.B.2", 3: "3.NBT.A.2", 4: "4.NBT.B.4", 5: "5.NBT.B.7" },
    subtraction: { 1: "1.OA.C.6", 2: "2.OA.B.2", 3: "3.NBT.A.2", 4: "4.NBT.B.4", 5: "5.NBT.B.7" },
    multiplication: { 3: "3.OA.C.7", 4: "4.NBT.B.5", 5: "5.NBT.B.5" },
    division: { 3: "3.OA.C.7", 4: "4.NBT.B.6", 5: "5.NBT.B.6" }
  };
  const factSkills = {
    addition: { 1: "g1Add", 2: "g2Add", 3: "g3Patterns", 4: "g4Place", 5: "g5Place" },
    subtraction: { 1: "g1Add", 2: "g2Add", 3: "g3Patterns", 4: "g4Place", 5: "g5Place" },
    multiplication: { 3: "g3Multiply", 4: "g4Multiply", 5: "g5Multiply" },
    division: { 3: "g3Division", 4: "g4Division", 5: "g5Division" }
  };

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return Math.abs(a);
  }

  function fraction(n, d) {
    const factor = gcd(n, d);
    return `${n / factor}/${d / factor}`;
  }

  function cubeGrid(segments, width) {
    const side = 20, depthX = width * 8, depthY = width * 6, base = 140;
    let offset = 14;
    const shapes = segments.map(({ length, height, label }, index) => {
      const x = offset, top = base - height * side, right = x + length * side;
      offset = right;
      const front = `<rect x="${x}" y="${top}" width="${length * side}" height="${height * side}"/>`
        + Array.from({ length: length - 1 }, (_, n) => `<path class="visual-grid" d="M${x + (n + 1) * side} ${top}V${base}"/>`).join("")
        + Array.from({ length: height - 1 }, (_, n) => `<path class="visual-grid" d="M${x} ${top + (n + 1) * side}H${right}"/>`).join("");
      const roof = `<polygon class="visual-fill" points="${x},${top} ${right},${top} ${right + depthX},${top - depthY} ${x + depthX},${top - depthY}"/>`
        + Array.from({ length: length - 1 }, (_, n) => `<path class="visual-grid" d="M${x + (n + 1) * side} ${top}l${depthX} -${depthY}"/>`).join("")
        + Array.from({ length: width - 1 }, (_, n) => `<path class="visual-grid" d="M${x + (n + 1) * 8} ${top - (n + 1) * 6}h${length * side}"/>`).join("");
      const last = index === segments.length - 1;
      const face = last ? `<polygon points="${right},${top} ${right + depthX},${top - depthY} ${right + depthX},${base - depthY} ${right},${base}"/>`
        + Array.from({ length: width - 1 }, (_, n) => `<path class="visual-grid" d="M${right + (n + 1) * 8} ${top - (n + 1) * 6}v${height * side}"/>`).join("")
        + Array.from({ length: height - 1 }, (_, n) => `<path class="visual-grid" d="M${right} ${top + (n + 1) * side}l${depthX} -${depthY}"/>`).join("") : "";
      return `${roof}${face}${front}${label ? `<text x="${x + length * side / 2}" y="${base + 19}" text-anchor="middle">${label}</text>` : ""}`;
    }).join("");
    return { type: "cubeGrid", segments, width, svg: `<svg viewBox="0 0 ${offset + depthX + 14} 168" role="img" aria-hidden="true">${shapes}</svg>`,
      alt: segments.map(({ label, length, height }) => `${label || "Prism"}: ${length} cube columns, ${height} cube layers, ${width} cubes deep`).join(". ") + "." };
  }

  function tapeModel(start, added, total, unit) {
    const split = 20 + 180 * start / total;
    return { type: "modelSvg", kind: "tape", values: { start, added, total },
      alt: `A tape diagram for ${total} ${unit}. The first part is unknown. The second part is ${added} ${unit}.`,
      svg: `<svg viewBox="0 0 220 83" role="img" aria-hidden="true"><text x="110" y="17" text-anchor="middle">Whole: ${total}</text><rect x="20" y="31" width="${split - 20}" height="32"/><rect class="visual-fill" x="${split}" y="31" width="${200 - split}" height="32"/><text x="${(20 + split) / 2}" y="53" text-anchor="middle">?</text><text x="${(split + 200) / 2}" y="53" text-anchor="middle">${added}</text></svg>` };
  }

  function unitTileModel(first, second) {
    const total = first + second;
    return { type: "modelSvg", kind: "unitTiles", values: { first, second },
      alt: `${first} red 1 cm tiles and ${second} blue 1 cm tiles touch end to end with no gaps or overlaps.`,
      svg: `<svg viewBox="0 0 ${total * 16 + 30} 68" role="img" aria-hidden="true"><text x="${15 + first * 8}" y="15" text-anchor="middle">red</text><text x="${15 + (total + first) * 8}" y="15" text-anchor="middle">blue</text>${Array.from({ length: total }, (_, index) =>
        `<rect class="${index < first ? "visual-red" : "visual-fill"}" x="${15 + index * 16}" y="20" width="16" height="24"/>`).join("")}<text x="15" y="61">Each tile = 1 cm</text></svg>` };
  }

  function baseTenModel(tens, ones) {
    const row = (countTens, countOnes, y, label) =>
      `<text x="4" y="${y + 30}">${label}</text>`
      + Array.from({ length: countTens }, (_, index) => `<rect class="visual-fill" x="${24 + index * 17}" y="${y}" width="11" height="40"/>${Array.from({ length: 9 }, (_, line) =>
        `<path class="visual-grid" d="M${24 + index * 17} ${y + (line + 1) * 4}h11"/>`).join("")}`).join("")
      + Array.from({ length: countOnes }, (_, index) => `<rect x="${155 + (index % 10) * 12}" y="${y + Math.floor(index / 10) * 12}" width="9" height="9"/>`).join("");
    return { type: "modelSvg", kind: "baseTen", values: { tens, ones },
      alt: `Row A shows ${tens} tens and ${ones + 10} ones. Row B shows ${tens + 1} tens and ${ones} ones. Each rod contains ten unit squares.`,
      svg: `<svg viewBox="0 0 300 148" role="img" aria-hidden="true"><text x="24" y="16">tens</text><text x="155" y="16">ones</text>${row(tens, ones + 10, 23, "A")}${row(tens + 1, ones, 89, "B")}</svg>` };
  }

  function fractionPairModel(numerator, first, second) {
    const row = (parts, y) => Array.from({ length: parts }, (_, index) =>
      `<rect class="${index < numerator ? "visual-fill" : ""}" x="${20 + index * 192 / parts}" y="${y}" width="${192 / parts}" height="29"/>`).join("");
    return { type: "modelSvg", kind: "fractionPair", values: { numerator, first, second },
      alt: `Two equal-length strips. One has ${first} equal parts with ${numerator} shaded. The other has ${second} equal parts with ${numerator} shaded.`,
      svg: `<svg viewBox="0 0 232 108" role="img" aria-hidden="true"><text x="20" y="18">${numerator}/${first}</text>${row(first, 26)}<text x="20" y="72">${numerator}/${second}</text>${row(second, 80)}</svg>` };
  }

  function fractionOfFractionModel(numerator, denominator) {
    const cells = Array.from({ length: denominator }, (_, index) =>
      `<rect class="${index < numerator ? "visual-fill" : ""}" x="${20 + index * 192 / denominator}" y="37" width="${192 / denominator}" height="26"/>`
      + `<rect x="${20 + index * 192 / denominator}" y="63" width="${192 / denominator}" height="26"/>`).join("");
    return { type: "modelSvg", kind: "fractionOfFraction", values: { numerator, denominator },
      alt: `One whole strip has ${denominator} equal parts, each split in half. The top half of ${numerator} parts is shaded.`,
      svg: `<svg viewBox="0 0 232 106" role="img" aria-hidden="true"><text x="20" y="24">original whole</text>${cells}</svg>` };
  }

  function areaModel(tens, ones, factor, factorOnes) {
    const four = factorOnes !== undefined;
    const top = four
      ? `<path d="M20 64h200M145 30v72"/><text x="8" y="56">10</text><text x="3" y="89">${factorOnes}</text><text x="81" y="55">${tens} × 10</text><text x="153" y="55">${ones} × 10</text><text x="81" y="86">${tens} × ${factorOnes}</text><text x="172" y="88">?</text>`
      : `<path d="M145 30v72"/><text x="5" y="72">${factor}</text><text x="75" y="72">${factor} × ${tens}</text><text x="175" y="72">?</text>`;
    return { type: "modelSvg", kind: "areaPartition", values: { tens, ones, factor, factorOnes },
      alt: four
        ? `Area model, not to scale. Columns: ${tens} and ${ones}. Rows: 10 and ${factorOnes}. The lower right product is unknown.`
        : `Area model, not to scale. Columns: ${tens} and ${ones}. Row: ${factor}. The right product is unknown.`,
      svg: `<svg viewBox="0 0 235 125" role="img" aria-hidden="true"><text x="18" y="14">not to scale</text><text x="80" y="27">${tens}</text><text x="170" y="27">${ones}</text><rect x="20" y="30" width="200" height="72"/>${top}</svg>` };
  }

  function auto(structure, prompt, answerType, answer, hint, solution, extra) {
    return { structure, prompt, answerType, answer, hint, solution, ...(extra || {}) };
  }

  function authored(structure, family, unknownPosition, representation, reasoningAction, context, prompt, answerType, answer, hint, solution, extra) {
    const additions = { family, unknownPosition, representation, reasoningAction, context, ...(extra || {}) };
    Object.keys(additions).forEach(key => additions[key] === undefined && delete additions[key]);
    return auto(structure, prompt, answerType, answer, hint, solution, additions);
  }

  function elapsedStartMinute(seed, variant) {
    const minutes = variant % 2 ? [40, 45, 50, 55] : [5, 10, 15, 20, 25, 30, 35, 40];
    return minutes[seed % minutes.length];
  }

  function makeAuthoredTask(skill, seed, variant, difficultyLevel, form) {
    const authoredOnly = skill === "g3Data" || skill === "g4Factors" || skill === "g5Expressions";
    let mode = variant % (authoredOnly ? 3 : 6);
    if (mode > 2 && form === 3 && !["g5Place", "g5FractionAdd", "g5FractionMultiply"].includes(skill)) mode = 2;
    if (mode > 2) return null;
    const structure = structures[form];
    const growth = difficultyLevel - 1;
    const smallA = 5 + growth + seed % 5;
    const smallB = 2 + (seed + variant) % 5;
    const total = Math.min(20, smallA + smallB);

    if (skill === "g1Add") {
      if (mode === 0) {
        const start = total - smallB;
        return authored(structure, "add-to-start-unknown", "start", "story-equation", "solve", "collections",
          `Some counters were in a cup. ${smallB} more were added. Now there are ${total}. How many were there at first?`,
          "integer", start, "Use the total and added part to find the start.", `${start} + ${smallB} = ${total}.`, { standard: "1.OA.A.1" });
      }
      if (mode === 1) {
        const first = 2 + seed % 5, second = 2 + variant % 4, third = 1 + (seed + variant) % 4;
        return authored(structure, "three-addend-total", "result", "story-equation", "combine", "classroom",
          `Three boxes hold ${first}, ${second}, and ${third} crayons. How many crayons are there in all?`,
          "integer", first + second + third, "Make a ten first when possible.", `${first} + ${second} + ${third} = ${first + second + third}.`, { standard: "1.OA.A.2" });
      }
      const leftA = 4 + seed % 5, leftB = 2 + variant % 4, rightA = leftA + 1, rightB = leftB - 1;
      return authored(structure, "equivalent-equations-true-false", "none", "equation", "evaluate", "pure-math",
        `True or false: ${leftA} + ${leftB} = ${rightA} + ${rightB}.`, "text", ["true"],
        "Find both totals or notice how one addend changes.", `Both sides equal ${leftA + leftB}, so the equation is true.`, { standard: "1.OA.D.7" });
    }

    if (skill === "g1Place") {
      const number = 20 + growth * 5 + seed % 30;
      if (mode === 0) return authored(structure, "ten-more-ten-less", "result", "equation", "transform", "pure-math",
        `What number is 10 ${seed % 2 ? "less" : "more"} than ${number}?`, "integer", seed % 2 ? number - 10 : number + 10,
        "Change the tens digit by 1. Keep the ones digit.", `${number} ${seed % 2 ? "-" : "+"} 10 = ${seed % 2 ? number - 10 : number + 10}.`, { standard: "1.NBT.C.5" });
      if (mode === 1) {
        const tens = 2 + seed % 6, ones = 1 + variant % 8;
        return authored(structure, "tens-ones-exchange", "part", "base-ten-description", "represent", "bundles",
          `There are ${tens} tens and ${ones} ${ones === 1 ? "one" : "ones"}. Exchange 1 ten for 10 ones. How many ones are there now?`, "integer", ones + 10,
          "Only one ten is exchanged.", `${ones} + 10 = ${ones + 10} ones.`);
      }
      const tens = 1 + seed % 8, ones = variant % 10;
      return authored(structure, "representation-match", "result", "expanded-form", "match", "pure-math",
        `Which number matches ${tens} ${tens === 1 ? "ten" : "tens"} and ${ones} ${ones === 1 ? "one" : "ones"}?`, "integer", tens * 10 + ones,
        "Write the tens value before the ones value.", `${tens} ${tens === 1 ? "ten" : "tens"} and ${ones} ${ones === 1 ? "one" : "ones"} make ${tens * 10 + ones}.`);
    }

    if (skill === "g1Compare") {
      const left = 20 + seed % 50, right = left + (seed % 2 ? 10 : -1);
      return authored(structure, mode === 0 ? "compare-reasoning" : "comparison-counterexample", "none", "equation", mode === 0 ? "compare" : "counterexample", "pure-math",
        mode === 0
          ? `Which is greater: ${left} or ${right}?`
          : `Sam says the number with more ones is always greater. Compare ${left} and ${right}. Which number proves Sam wrong?`,
        "integer", Math.max(left, right), "Compare tens before ones.", `${Math.max(left, right)} is greater. Compare tens first. Compare ones only when the tens are equal.`);
    }

    if (skill === "g1Measure" || skill === "g2Measure") {
      const start = 2 + seed % 5, length = skill === "g1Measure" ? 7 + variant % 6 : 6 + growth * 2 + variant % 7, end = start + length;
      if (skill === "g2Measure" && mode !== 2) return authored(structure, "ruler-start-unknown", "start", "ruler", "solve", "measurement",
        `A ribbon ends at the ${end} cm mark on a ruler. It measures ${length} cm. At which centimeter mark did it start?`,
        "integer", start, "The starting mark plus the length gives the ending mark.", `${end} - ${length} = ${start} cm.`);
      if (skill === "g1Measure") return authored(structure, "unit-tile-total-error", "result", "unit-tiles", mode === 2 ? "correct-error" : "measure", "measurement",
        mode === 2
          ? `A ribbon has ${start} red and ${length} blue 1 cm tiles. The tiles touch with no gaps. Sam counts only the blue tiles. What is its full length?`
          : `A ribbon has ${start} red and ${length} blue 1 cm tiles. The tiles touch with no gaps. What is its full length?`,
        "unit", { value: end, unit: "cm" }, "Count the tiles of both colors. Each tile is 1 cm long.",
        `${start} + ${length} = ${end} tiles, so the ribbon is ${end} cm long.`, { standard: "1.MD.A.2", visual: unitTileModel(start, length) });
      return authored(structure, "ruler-interval-error", "result", "ruler", mode === 2 ? "correct-error" : "measure", "measurement",
        mode === 2
          ? `A ribbon starts at ${start} cm and ends at ${end} cm. Sam says it is ${end} cm long. What is its actual length?`
          : `A ribbon starts at ${start} cm and ends at ${end} cm. How long is it?`,
        "unit", { value: length, unit: "cm" }, "Subtract the start mark from the end mark.", `${end} - ${start} = ${length} cm.`, {
          visual: { type: "ruler", start: 0, end: end + 1, objectStart: start, objectEnd: end, unit: "cm", alt: `A ruler from 0 to ${end + 1} centimeters. A ribbon runs from ${start} to ${end} centimeters.` }
        });
    }

    if (skill === "g1Time" || skill === "g2Time") {
      const step = skill === "g1Time" ? (seed % 2 ? 0 : 30) : 5 * (1 + seed % 11);
      const hour = 1 + variant % 11;
      return authored(structure, "clock-representation-match", "result", "clock", mode === 2 ? "match" : "read", "schedule",
        mode === 2 ? `Which written time matches the clock?` : `Write the time shown on the clock.`,
        "text", [`${hour}:${String(step).padStart(2, "0")}`], "Read the hour hand. Then count minutes by fives.", `The clock shows ${hour}:${String(step).padStart(2, "0")}.`, {
          visual: { type: "clock", hour, minute: step, alt: `An analog clock showing ${hour}:${String(step).padStart(2, "0")}.` }
        });
    }

    if (skill === "g1Data" || skill === "g2Data" || skill === "g3Data") {
      const scale = skill === "g3Data" ? 2 + seed % 4 : 1;
      const cats = (3 + seed % 4) * scale, dogs = (2 + variant % 4) * scale;
      return authored(structure, scale === 1 ? "single-unit-graph" : "scaled-graph", "result", "bar-graph", mode === 0 ? "combine" : mode === 1 ? "compare" : "interpret-key", "survey",
        mode === 0 ? "How many votes are shown in all?" : mode === 1 ? "How many more votes did cats receive than dogs?" : `The graph key is 1 block = ${scale} ${scale === 1 ? "vote" : "votes"}. How many cat votes are shown?`,
        "integer", mode === 0 ? cats + dogs : mode === 1 ? Math.abs(cats - dogs) : cats,
        `Read the graph scale: 1 block represents ${scale} ${scale === 1 ? "vote" : "votes"}.`, mode === 0 ? `${cats} + ${dogs} = ${cats + dogs}.` : mode === 1 ? `The difference is ${Math.abs(cats - dogs)}.` : `${cats / scale} blocks represent ${cats} votes.`, {
          visual: { type: "bar", scale, values: [["Cats", cats], ["Dogs", dogs]], alt: `Bar graph. Key: one block represents ${scale} ${scale === 1 ? "vote" : "votes"}. Cats: ${cats}. Dogs: ${dogs}.` }
        });
    }

    if (skill === "g1Shapes" || skill === "g2Shapes") {
      const parts = skill === "g1Shapes" ? (seed % 2 ? 2 : 4) : [2, 3, 4][seed % 3], shaded = 1;
      const name = parts === 2 ? "half" : parts === 3 ? "third" : "fourth";
      const whole = ["paper strip", "granola bar", "garden plan", "ribbon card"][seed % 4];
      return authored(structure, mode === 2 ? "unequal-shares-check" : "equal-shares-representation",
        "part", "fraction-bar", mode === 2 ? "evaluate" : "name", "sharing",
        mode === 2 ? `A ${whole} has ${parts} parts, but one part is larger. Are the parts equal shares?` : `A ${whole} is divided into ${parts} equal shares. What fraction name describes the shaded share?`,
        "text", mode === 2 ? ["no"] : [name, `one ${name}`, `1/${parts}`],
        mode === 2 ? "Equal shares must have the same size." : `The whole has ${parts} equal shares.`, mode === 2 ? "The parts are not equal, so they are not equal shares." : `The shaded part is one ${name}.`, {
          standard: skill === "g1Shapes" ? "1.G.A.3" : "2.G.A.3",
          visual: { type: "fractionBar", parts, shaded, unequal: mode === 2, alt: mode === 2 ? `A rectangle divided into ${parts} parts of unequal sizes.` : `A rectangle divided into ${parts} equal parts with one part shaded.` }
        });
    }

    if (skill === "g2Place") {
      const number = 120 + growth * 40 + seed % 300;
      if (mode === 0) return authored(structure, "ten-hundred-more-less", "result", "equation", "transform", "pure-math",
        `What number is ${seed % 2 ? "100 less" : "10 more"} than ${number}?`, "integer", seed % 2 ? number - 100 : number + 10,
        "Change only the named place.", `${number} ${seed % 2 ? "-" : "+"} ${seed % 2 ? 100 : 10} = ${seed % 2 ? number - 100 : number + 10}.`, { standard: "2.NBT.B.8" });
      const hundreds = 2 + seed % 6, tens = 1 + variant % 8, ones = seed % 9;
      return authored(structure, "place-value-exchange", "part", "base-ten-description", "represent", "bundles",
        `A number has ${hundreds} hundreds, ${tens} ${tens === 1 ? "ten" : "tens"}, and ${ones} ${ones === 1 ? "one" : "ones"}. Exchange 1 hundred for 10 tens. How many tens are there now?`,
        "integer", tens + 10, "One hundred is 10 tens.", `${tens} + 10 = ${tens + 10} tens.`);
    }

    if (skill === "g2Add") {
      const start = 25 + growth * 4 + seed % 15, added = 8 + variant % 12;
      let removed = 3 + seed % 7;
      if (removed === added) removed = removed === 9 ? 7 : removed + 1;
      if (mode === 0) return authored(structure, "two-step-add-subtract", "result", "story-equation", "solve-two-step", "library",
        `A shelf has ${start} books. ${added} are added, then ${removed} are borrowed. How many books remain?`,
        "integer", start + added - removed, "Add first. Then subtract.", `${start} + ${added} - ${removed} = ${start + added - removed}.`, { standard: "2.OA.A.1" });
      if (mode === 1) {
        const final = start + added;
        return authored(structure, "change-unknown-addition", "change", "story-equation", "solve", "collections",
          `A jar had ${start} beads. More beads were added. Now it has ${final}. How many were added?`,
          "integer", added, "Subtract the start from the final amount.", `${final} - ${start} = ${added}.`);
      }
      const leftA = 20 + seed % 30, leftB = 10 + variant % 15, rightA = leftA + 10, rightB = leftB - 10;
      return authored(structure, "equivalent-equations", "none", "equation", "evaluate", "pure-math",
        `True or false: ${leftA} + ${leftB} = ${rightA} + ${rightB}.`, "text", ["true"],
        "One addend rises by 10 while the other falls by 10.", `Both sides equal ${leftA + leftB}.`);
    }

    if (skill === "g2Money") {
      const quarters = 1 + seed % 3, dimes = 1 + variant % 4, nickels = 1 + (seed + variant) % 3;
      const value = quarters * 25 + dimes * 10 + nickels * 5;
      const coinList = `${quarters} ${quarters === 1 ? "quarter" : "quarters"}, ${dimes} ${dimes === 1 ? "dime" : "dimes"}, and ${nickels} ${nickels === 1 ? "nickel" : "nickels"}`;
      return authored(structure, "coin-combination", "result", "coin-list", mode === 2 ? "show-another-way" : "compose", "shopping",
        mode === 2 ? `A toy costs ${value} cents. Do ${coinList} pay exactly that cost?` : `Find the value of ${coinList}.`,
        mode === 2 ? "text" : "unit", mode === 2 ? ["yes"] : { value, unit: "cents" },
        "Use 25 cents for each quarter, 10 for each dime, and 5 for each nickel.", `${quarters * 25} + ${dimes * 10} + ${nickels * 5} = ${value} cents.${mode === 2 ? " The coins pay the exact cost." : ""}`);
    }

    if (skill === "g2Groups") {
      const rows = 2 + seed % 4, columns = 2 + variant % 4, product = rows * columns;
      return authored(structure, mode === 0 ? "array-total" : mode === 1 ? "array-equation-match" : "group-size-vs-group-count", mode === 2 ? "group-size" : "result", "array", mode === 1 ? "match" : mode === 2 ? "distinguish" : "solve", "objects",
        mode === 0 ? `How many objects are in the array?` : mode === 1 ? `Write a repeated-addition equation for the array.` : `The array has ${rows} rows and ${product} objects. How many objects are in each row?`,
        mode === 1 ? "text" : "integer", mode === 0 ? product : mode === 1 ? [Array(rows).fill(columns).join(" + ") + ` = ${product}`] : columns,
        mode === 2 ? "Use the total and row count to find the row size." : "Count equal rows or add the row size repeatedly.", mode === 0 ? `${rows} rows of ${columns} make ${product}.` : mode === 1 ? `${Array(rows).fill(columns).join(" + ")} = ${product}.` : `${product} / ${rows} = ${columns}.`, {
          visual: { type: "array", rows, columns, alt: `An array with ${rows} rows and ${columns} objects in each row.` }
        });
    }

    if (skill === "g3Multiply") {
      const groups = 3 + seed % 7, size = 2 + variant % 8, product = groups * size;
      return authored(structure, mode === 0 ? "groups-vs-group-size" : mode === 1 ? "missing-factor" : "additive-vs-multiplicative", mode === 0 ? "group-count" : mode === 1 ? "factor" : "result", mode === 2 ? "comparison" : "array-equation", mode === 2 ? "compare" : "solve", "collections",
        mode === 0 ? `${groups} boxes hold ${size} markers each. Which number is the group count?` : mode === 1 ? `${groups} x __ = ${product}. Find the missing factor.` : `Mia has ${groups} times as many cards as Leo. Leo has ${size}. How many cards does Mia have?`,
        "integer", mode === 0 ? groups : mode === 1 ? size : product,
        mode === 2 ? "Multiply for “times as many.”" : mode === 0 ? "The group count tells how many boxes there are." : "Use groups x group size.", mode === 0 ? `There are ${groups} groups. The group size is ${size}.` : `${groups} x ${size} = ${product}.`, { standard: mode === 1 ? "3.OA.A.4" : "3.OA.A.3" });
    }

    if (skill === "g3Division") {
      const groups = 3 + seed % 7, size = 2 + variant % 8, product = groups * size;
      return authored(structure, mode === 0 ? "group-size-unknown" : mode === 1 ? "group-count-unknown" : "equation-story-match", mode === 0 ? "group-size" : mode === 1 ? "group-count" : "none", "story-equation", mode === 2 ? "match" : "solve", "sharing",
        mode === 0 ? `${product} tiles are shared equally among ${groups} trays. How many tiles go on each tray?` : mode === 1 ? `${product} tiles are put in groups of ${size}. How many groups are made?` : `${product} tiles are shared equally among ${groups} trays. In ${product} / ${groups} = ${size}, what does ${groups} represent?`,
        mode === 2 ? "text" : "integer", mode === 2 ? ["the number of trays", "number of trays", "trays"] : mode === 0 ? size : groups,
        "Decide whether the divisor is the group count or group size.", mode === 2 ? `${groups} is the number of trays.` : `${product} / ${mode === 0 ? groups : size} = ${mode === 0 ? size : groups}.`);
    }

    if (skill === "g3Fraction" || skill === "g4Fraction") {
      const denominator = skill === "g3Fraction" ? [2, 3, 4, 6, 8][seed % 5] : 5 + seed % 5;
      const numerator = 1 + variant % (denominator - 1);
      if (mode === 0) return authored(structure, "fraction-number-line", "point", "number-line", "locate", "pure-math",
        `What fraction is marked on the number line?`, "fraction", `${numerator}/${denominator}`,
        `The interval from 0 to 1 has ${denominator} equal parts.`, `The marked point is ${numerator}/${denominator}.`, {
          visual: { type: "numberLine", min: 0, max: 1, divisions: denominator, points: [{ value: numerator / denominator, label: "?" }], alt: `A number line from 0 to 1 divided into ${denominator} equal parts. The point at ${numerator}/${denominator} is marked.` }
        });
      const equivalentNumerator = numerator * 2, equivalentDenominator = denominator * 2;
      return authored(structure, mode === 1 ? "fraction-equivalence" : "fraction-comparison", "none", "fraction-bar", mode === 1 ? "justify-equivalence" : "compare", "pure-math",
        mode === 1 ? `True or false: ${numerator}/${denominator} = ${equivalentNumerator}/${equivalentDenominator}.` : `Which is greater: ${numerator}/${denominator} or ${numerator}/${denominator + 1}?`,
        mode === 1 ? "text" : "fraction", mode === 1 ? ["true"] : `${numerator}/${denominator}`,
        mode === 1 ? "Both numerator and denominator are scaled by the same factor." : "With the same numerator, fewer equal parts make larger parts.", mode === 1 ? `The fractions are equivalent because both parts were multiplied by 2.` : `${numerator}/${denominator} is greater.`, {
          standard: skill === "g4Fraction" ? mode === 1 ? "4.NF.A.1" : "4.NF.A.2" : "3.NF.A.3",
          visual: { type: "fractionBar", parts: denominator, shaded: numerator, alt: `A fraction bar divided into ${denominator} equal parts with ${numerator} shaded.` }
        });
    }

    if (skill === "g3Time") {
      const startHour = 8 + seed % 3, startMinute = elapsedStartMinute(seed, variant), elapsed = 25 + 5 * (seed % 11);
      const startTotal = startHour * 60 + startMinute, endTotal = startTotal + elapsed;
      const endHour = Math.floor(endTotal / 60), endMinute = endTotal % 60;
      return authored(structure, "elapsed-time-line", "change", "number-line", "solve-two-step", "schedule",
        `A ${mode === 1 ? "game" : mode === 2 ? "reading session" : "lesson"} starts at ${startHour}:${String(startMinute).padStart(2, "0")} and ends at ${endHour}:${String(endMinute).padStart(2, "0")}. How long does it last?`,
        "unit", { value: elapsed, unit: "min" }, "Count to the next hour, then count to the end time.", `${elapsed} minutes pass.`, {
          visual: { type: "numberLine", min: startTotal, max: endTotal, divisions: Math.max(1, elapsed / 5), endpointLabels: [`${startHour}:${String(startMinute).padStart(2, "0")}`, `${endHour}:${String(endMinute).padStart(2, "0")}`], points: [], alt: `A time line from ${startHour}:${String(startMinute).padStart(2, "0")} to ${endHour}:${String(endMinute).padStart(2, "0")}.` }
        });
    }

    if (skill === "g3Area" || skill === "g3Perimeter") {
      const lengthA = 3 + seed % 5, widthA = 2 + variant % 4, perimeter = 2 * (lengthA + widthA);
      const lengthB = lengthA + 1, widthB = widthA - 1 > 0 ? widthA - 1 : widthA + 1;
      const samePerimeter = 2 * (lengthB + widthB) === perimeter;
      return authored(structure, "same-perimeter-different-area", "construction", "rectangle-model", mode === 2 ? "construct" : "compare", "garden",
        mode === 2 ? `Rectangle A is ${lengthA} cm by ${widthA} cm. Rectangle B is ${lengthB} cm by ${widthB} cm. What is the difference between their areas in square centimeters?` : `Rectangle A is ${lengthA} cm by ${widthA} cm. Rectangle B is ${lengthB} cm by ${widthB} cm. Do they have the same perimeter?`,
        mode === 2 ? "integer" : "text", mode === 2 ? Math.abs(lengthA * widthA - lengthB * widthB) : [samePerimeter ? "yes" : "no"],
        "Use 2 x (length + width) for each rectangle.", mode === 2 ? `The areas are ${lengthA * widthA} and ${lengthB * widthB} square centimeters, so the difference is ${Math.abs(lengthA * widthA - lengthB * widthB)}.` : `Their perimeters are ${perimeter} cm and ${2 * (lengthB + widthB)} cm.`, {
          standard: "3.MD.D.8",
          visual: { type: "rectangles", shapes: [{ length: lengthA, width: widthA, label: "A" }, { length: lengthB, width: widthB, label: "B" }], alt: `Rectangle A is ${lengthA} centimeters by ${widthA} centimeters. Rectangle B is ${lengthB} centimeters by ${widthB} centimeters.` }
        });
    }

    if (skill === "g3Patterns" || skill === "g5Expressions") {
      const start = 2 + seed % 5, firstRule = 2 + variant % 4, secondRule = firstRule + 1 + variant % 2, steps = 3 + seed % 4;
      if (skill === "g5Expressions" && mode === 0) {
        const a = 3 + seed % 5, b = 2 + variant % 4, c = 2 + (seed + variant) % 4;
        return authored(structure, "grouped-expression", "result", "expression", "evaluate", "pure-math",
          `Evaluate ${a} x (${b} + ${c}).`, "integer", a * (b + c), "Evaluate the parentheses first.", `${b} + ${c} = ${b + c}. Then ${a} x ${b + c} = ${a * (b + c)}.`, { standard: "5.OA.A.1" });
      }
      return authored(structure, "paired-patterns", "relationship", "table", mode === 2 ? "generalize" : "extend", "pure-math",
        `Pattern A starts at ${start} and adds ${firstRule}. Pattern B starts at ${start} and adds ${secondRule}. After ${steps} steps, how much greater is B than A?`,
        "integer", steps * (secondRule - firstRule), "Compare the amount added at each step.", `Pattern B gains ${secondRule - firstRule} extra each step. After ${steps} steps, it is ${steps * (secondRule - firstRule)} greater.`, { standard: skill === "g5Expressions" ? "5.OA.B.3" : "3.OA.D.9" });
    }

    if (skill === "g4Multiply" || skill === "g5Multiply") {
      const factor = skill === "g4Multiply" ? 6 + seed % 4 : 12 + seed % 8;
      const tens = skill === "g4Multiply" ? 30 + (variant % 5) * 10 : 200 + (variant % 5) * 100;
      const ones = 2 + seed % 7, full = tens + ones, product = factor * full;
      return authored(structure, "partial-products-step-analysis", "result", "partial-products", mode === 2 ? "correct-step" : "compose", "pure-math",
        mode === 2 ? `To find ${factor} x ${full}, a student finds ${factor * tens} and ${factor * ones}. What value comes after the student adds these partial products?` : `Use partial products to find ${factor} x ${full}.`,
        "integer", product, "Add both partial products.", `${factor} x ${tens} + ${factor} x ${ones} = ${factor * tens} + ${factor * ones} = ${product}.`,
        { visual: areaModel(tens, ones, factor) });
    }

    if (skill === "g4Division" || skill === "g5Division") {
      const divisor = skill === "g4Division" ? 6 + seed % 3 : 12 + seed % 8;
      const quotient = 20 + growth * 5 + variant % 12, remainder = 1 + seed % (divisor - 1), dividend = divisor * quotient + remainder;
      if (mode === 0) return authored(structure, "meaningful-remainder", "result", "story-equation", "interpret-remainder", "transport",
        `${dividend} people ride in vans that hold ${divisor}. How many vans are needed?`, "integer", quotient + 1,
        "A van is still needed for the remaining people.", `${dividend} = ${divisor} x ${quotient} + ${remainder}, so ${quotient + 1} vans are needed.`, { standard: "4.OA.A.3" });
      return authored(structure, "partial-quotient-step-analysis", "quotient", "partial-quotients", mode === 2 ? "correct-step" : "solve", "pure-math",
        `For ${divisor * quotient} / ${divisor}, a student subtracts ${divisor * 10} first. What quotient remains to be found?`,
        "integer", quotient - 10, "Subtract the known partial quotient from the full quotient.", `${quotient} - 10 = ${quotient - 10}.`);
    }

    if (skill === "g4Factors") {
      const number = [24, 30, 36, 40, 48][seed % 5];
      if (mode === 0) return authored(structure, "factor-constraint", "factor", "equation", "construct", "pure-math",
        `Give the smallest factor of ${number} that is greater than 3 and less than 10.`, "integer", [4, 5, 6, 8].find(value => number % value === 0),
        "Test factors in increasing order.", `The smallest factor of ${number} in the stated range is ${[4, 5, 6, 8].find(value => number % value === 0)}.`);
      if (mode === 1) {
        const candidate = 5 + variant % 7;
        return authored(structure, "factor-counterexample", "none", "equation", "evaluate", "pure-math",
          `True or false: ${candidate} is a factor of ${number}.`, "text", [number % candidate === 0 ? "true" : "false"],
          "A factor divides with no remainder.", `${number} ${number % candidate === 0 ? "is" : "is not"} divisible by ${candidate}.`);
      }
      const candidate = [25, 29, 31, 35, 49][seed % 5];
      const prime = !Array.from({ length: Math.floor(Math.sqrt(candidate)) - 1 }, (_, index) => index + 2).some(value => candidate % value === 0);
      const factor = Array.from({ length: Math.floor(Math.sqrt(candidate)) - 1 }, (_, index) => index + 2).find(value => candidate % value === 0);
      return authored(structure, "prime-composite-classification", "none", "factor-list", "classify", "pure-math",
        `Is ${candidate} prime or composite?`, "text", [prime ? "prime" : "composite"],
        "Look for a factor other than 1 and the number.", prime ? `${candidate} is prime. It has no factor other than 1 and ${candidate}.` : `${candidate} is composite because ${factor} x ${candidate / factor} = ${candidate}.`);
    }

    if (skill === "g4Decimal" || skill === "g5Place") {
      const hundredths = 10 + seed % 89, decimal = hundredths / 100;
      if (mode === 0) return authored(structure, "fraction-decimal-translation", "result", "fraction-decimal", "translate", "measurement",
        `Write ${hundredths}/100 as a decimal.`, "decimal", decimal,
        "Hundredths use two decimal places.", `${hundredths}/100 = ${decimal.toFixed(2)}.`);
      const longer = Number((decimal + 0.005).toFixed(3)), shorter = Number(decimal.toFixed(2));
      return authored(structure, mode === 1 ? "decimal-comparison" : "decimal-counterexample", "none", "place-value-chart", mode === 2 ? "counterexample" : "compare", "measurement",
        mode === 1 ? `Which is greater: ${shorter.toFixed(2)} or ${longer.toFixed(3)}?` : `True or false: a decimal with more written digits is always greater. Compare ${shorter.toFixed(2)} and ${(shorter - 0.001).toFixed(3)}.`,
        mode === 1 ? "decimal" : "text", mode === 1 ? Math.max(shorter, longer) : ["false"],
        "Compare digits by place, not by length.", mode === 1 ? `${Math.max(shorter, longer).toFixed(3)} is greater.` : `${shorter.toFixed(2)} is greater than ${(shorter - 0.001).toFixed(3)}, so the claim is false.`);
    }

    if (skill === "g4Measure") {
      const meters = 2 + seed % 8;
      return authored(structure, "conversion-equation-match", "result", "equation", mode === 2 ? "match" : "convert", "measurement",
        mode === 2 ? `Complete the equation: ${meters} meters = __ centimeters.` : `Convert ${meters} meters to centimeters.`,
        "unit", { value: meters * 100, unit: "cm" }, "One meter is 100 centimeters.", `${meters} x 100 = ${meters * 100} cm.`);
    }

    if (skill === "g4Geometry") {
      if (mode === 0) {
        const part = 20 + 10 * (seed % 6);
        return authored(structure, "unknown-angle", "part", "angle-diagram", "solve", "geometry",
          `A right angle is split into ${part} degrees and an unknown angle. Find the unknown angle.`, "unit", { value: 90 - part, unit: "degrees" },
          "A right angle measures 90 degrees.", `90 - ${part} = ${90 - part} degrees.`, { standard: "4.MD.C.7", visual: { type: "angle", part, alt: `A right angle divided into an angle of ${part} degrees and an unknown angle.` } });
      }
      return authored(structure, "line-symmetry", "none", "shape", mode === 2 ? "counterexample" : "classify", "geometry",
        mode === 2 ? seed % 2 ? "Give a quadrilateral that has no line of symmetry." : "Name a kind of quadrilateral that can have no line of symmetry." : "How many lines of symmetry does a non-square rectangle have?",
        mode === 2 ? "text" : "integer", mode === 2 ? ["parallelogram"] : 2,
        "A line of symmetry splits a figure into matching halves.", mode === 2 ? "A slanted parallelogram can have no line of symmetry." : "A non-square rectangle has one vertical and one horizontal line of symmetry.", { standard: "4.G.A.3" });
    }

    if (skill === "g5FractionAdd") {
      const d1 = 3 + seed % 4, d2 = d1 + 1 + variant % 3, n1 = 1 + seed % (d1 - 1), n2 = 1 + variant % (d2 - 1), common = d1 * d2;
      const result = fraction(n1 * d2 + n2 * d1, common);
      return authored(structure, mode === 0 ? "unlike-denominator-operation" : "fraction-step-analysis", "result", "equation", mode === 2 ? "correct-step" : "solve", "pure-math",
        mode === 2 ? `For ${n1}/${d1} + ${n2}/${d2}, a student adds the denominators. What must the fractions have before their numerators can be added?` : `Add ${n1}/${d1} + ${n2}/${d2}. Give the answer in simplest form.`,
        mode === 2 ? "text" : "fraction", mode === 2 ? ["a common denominator", "common denominator", "the same denominator", "same denominator"] : result,
        "Rename both fractions with a common denominator.", mode === 2 ? `The fractions need a common denominator.` : `${n1}/${d1} + ${n2}/${d2} = ${result}.`, mode === 2 ? undefined : { requireSimplest: true });
    }

    if (skill === "g5FractionMultiply") {
      const numerator = 2 + seed % 4, denominator = numerator + 2 + variant % 4, whole = 2 + growth;
      const scaleNumerator = mode === 1 ? denominator + numerator : numerator;
      const answer = mode === 1 ? "yes" : "no";
      return authored(structure, "fraction-scaling-prediction", "none", "equation", mode === 2 ? "justify-without-calculation" : "predict", "measurement",
        `Without calculating the exact product, is ${whole} x ${scaleNumerator}/${denominator} greater than ${whole}?`,
        "text", [answer], scaleNumerator > denominator ? "A factor greater than 1 makes the product greater." : "A positive factor less than 1 makes the product smaller.", `${scaleNumerator}/${denominator} is ${scaleNumerator > denominator ? "greater" : "less"} than 1, so the answer is ${answer}.`, { standard: "5.NF.B.5" });
    }

    if (skill === "g5Volume") {
      const length = 4 + seed % 5, width = 3 + variant % 4, height = 2 + growth, volume = length * width * height;
      if (mode === 0) return authored(structure, "missing-volume-dimension", "dimension", "prism-model", "solve", "packing",
        `A rectangular prism has volume ${volume} cubic units. Its base is ${length} by ${width}. Find its height.`,
        "integer", height, "Divide the volume by the base area.", `${volume} / (${length} x ${width}) = ${height}.`, { visual: { type: "prism", length, width, height: null, volume, alt: `A rectangular prism with length ${length}, width ${width}, unknown height, and volume ${volume} cubic units.` } });
      const secondHeight = 1 + seed % 3, composite = volume + length * width * secondHeight;
      return authored(structure, "composite-volume", "result", "dimension-list", "decompose", "building",
        `Two prisms share a base that is ${length} by ${width}. Their heights are ${height} and ${secondHeight}. Find the total volume.`,
        "unit", { value: composite, unit: "cubic units" }, "Find each prism volume, then add.", `${length * width * height} + ${length * width * secondHeight} = ${composite} cubic units.`);
    }

    if (skill === "g5Coordinate") {
      const x = 1 + seed % 8, y = 1 + variant % 8;
      if (mode === 0) return authored(structure, "coordinate-translation", "coordinate", "coordinate-grid", "translate", "map",
        `Point A is at (${x}, ${y}). It moves 3 units right and 2 units up. Give the new ordered pair.`,
        "multipart", [x + 3, y + 2], "Change x for horizontal movement and y for vertical movement.", `The new point is (${x + 3}, ${y + 2}).`, { visual: { type: "coordinate", x, y, max: Math.max(x + 4, y + 3, 10), alt: `A first-quadrant coordinate grid with point A at (${x}, ${y}).` } });
      return authored(structure, "shape-classification", "none", "property-list", mode === 2 ? "counterexample" : "classify", "geometry",
        mode === 2 ? seed % 2 ? "True or false: every rectangle is a square." : `True or false: a ${3 + seed % 5} by ${8 + seed % 5} rectangle is a square.` : "A figure has 4 right angles and opposite sides equal. Which broad class must include it?",
        "text", mode === 2 ? ["false"] : ["quadrilateral"],
        "Use properties that must always be true.", mode === 2 ? "Example response: a 3 by 5 rectangle is not a square." : "The figure must be a quadrilateral.", {
          standard: "5.G.B.3"
        });
    }

    return null;
  }

  function makeFastFact(operation, grade, seed, form, difficultyBand = "challenge", difficultyLevel = 4) {
    const scheduledForm = templateBank.factForms[form % templateBank.factForms.length];
    const factForm = operation === "addition" || operation === "subtraction"
      ? { factor: "unknown-left", multiple: "unknown-right" }[scheduledForm] || scheduledForm
      : scheduledForm;
    const common = {
      structure: "fluency",
      factPractice: true,
      factOperation: operation,
      factForm,
      unknownPosition: factForm === "unknown-left" ? ["addition", "subtraction"].includes(operation) ? "start" : "factor"
        : factForm === "unknown-right" ? "part" : factForm === "factor" ? "factor" : "result",
      reasoningAction: factForm === "inverse" ? "invert" : factForm.startsWith("unknown-") ? "complete-equation"
        : factForm === "factor" ? "identify-factor" : factForm === "multiple" ? "scale"
          : ["mixed", "reasoning"].includes(factForm) ? "derive" : "calculate",
      difficultyBand,
      focusArea: `Fast facts: ${operation[0].toUpperCase()}${operation.slice(1)}`
    };
    const growth = grade <= 2 ? difficultyLevel - 1 : 0;

    if (operation === "addition" || operation === "subtraction") {
      const basic = grade === 1 || (grade === 2 && difficultyLevel < 4);
      const left = basic
        ? grade === 1 ? 5 + seed % 10 : Math.min(18, 6 + seed % 12 + Math.floor(growth / 2))
        : grade === 2 ? 21 + growth * 3 + seed % 13
        : grade === 5 ? Number((1 + (seed % 8) / 10 + growth / 10).toFixed(1))
          : grade === 3 ? 320 + growth * 20 + seed % 12 * 10 + 6 + seed % 4
            : 2400 + growth * 260 + seed % 150 * 10 + 6 + seed % 4;
      const initialRight = basic
        ? Math.max(1, Math.min(20 - left, 2 + (grade === 1 ? Math.floor(seed / 13) + growth : seed + growth) % 9))
        : grade === 2 ? 11 + growth * 2 + (seed * 7) % 11
        : grade === 5 ? Number((0.1 * (1 + seed % 5)).toFixed(1))
          : grade === 3 ? 130 + growth * 10 + (seed * 7) % 8 * 10 + 5 + seed % 5
            : 350 + growth * 30 + seed % 70 * 10 + 6 + seed % 4;
      const right = initialRight === left ? initialRight === 1 ? 2 : initialRight - 1 : initialRight;
      const total = Number((left + right).toFixed(2));
      const decimal = grade === 5;
      const format = value => decimal ? Number(value).toFixed(1) : String(value);
      const answerType = decimal ? "decimal" : "integer";

      if (operation === "addition") {
        if (factForm === "unknown-left") return auto("fluency", `__ + ${format(right)} = ${format(total)}. Find the missing addend.`, answerType, left, "Use the related subtraction fact.", `${format(total)} - ${format(right)} = ${format(left)}.`, common);
        if (factForm === "unknown-right") return auto("fluency", `${format(left)} + __ = ${format(total)}. Find the missing addend.`, answerType, right, "Subtract the known addend from the total.", `${format(total)} - ${format(left)} = ${format(right)}.`, common);
        if (factForm === "inverse") return auto("fluency", `Complete ${format(left)} + ${format(right)} = __ using an inverse operation.`, answerType, total, "Use the same three numbers.", `${format(left)} + ${format(right)} = ${format(total)}.`, common);
        if (factForm === "mixed" || factForm === "reasoning") return auto("fluency", `Find ${format(left)} + ${format(right)} using a fact or place-value pattern.`, answerType, total, basic ? "Use make-ten, doubles, or near doubles." : "Use the matching basic fact and place value.", `${format(left)} + ${format(right)} = ${format(total)}.`, common);
        return auto("fluency", `Find ${format(left)} + ${format(right)}.`, answerType, total, basic ? "Make ten or use a doubles fact." : "Use place value.", `${format(left)} + ${format(right)} = ${format(total)}.`, common);
      }

      if (factForm === "unknown-left") return auto("fluency", `__ - ${format(right)} = ${format(left)}. Find the starting number.`, answerType, total, "Use addition to rebuild the starting number.", `${format(left)} + ${format(right)} = ${format(total)}.`, common);
      if (factForm === "unknown-right") return auto("fluency", `${format(total)} - __ = ${format(left)}. Find the missing amount.`, answerType, right, "Find the difference between the total and result.", `${format(total)} - ${format(left)} = ${format(right)}.`, common);
      if (factForm === "inverse") return auto("fluency", `Find ${format(total)} - ${format(right)} using an inverse operation.`, answerType, left, "Use the inverse relationship.", `${format(total)} - ${format(right)} = ${format(left)}.`, common);
      if (factForm === "mixed" || factForm === "reasoning") return auto("fluency", `Find ${format(total)} - ${format(right)} using a related addition fact.`, answerType, left, "Use the same three numbers in an addition equation.", `${format(left)} + ${format(right)} = ${format(total)}, so ${format(total)} - ${format(right)} = ${format(left)}.`, common);
      return auto("fluency", `Find ${format(total)} - ${format(right)}.`, answerType, left, basic ? "Use a related addition fact." : "Use place value.", `${format(total)} - ${format(right)} = ${format(left)}.`, common);
    }

    const baseA = 2 + (seed % 8);
    let baseB = grade === 3 ? 2 + Math.floor(seed / 8) % 8 : 2 + ((seed * 3 + growth) % 8);
    if (baseA === baseB) baseB = baseB === 9 ? 8 : baseB + 1;
    let factorA = grade === 3 ? baseA
      : grade === 4 ? operation === "division" ? 3 + seed % 7 : 22 + growth * 3 + seed % 17
        : operation === "division" ? 19 + growth * 3 + seed % 17 : 123 + growth * 19 + seed % 93;
    if (operation === "division" && grade === 5 && factorA % 10 === 0) factorA += 1;
    let factorB = grade === 3 ? baseB
      : grade === 4 ? operation === "division" ? 43 + growth * 8 + seed * 3 % 37 : 19 + growth * 2 + seed * 3 % 13
        : operation === "division" ? 83 + growth * 12 + seed * 7 % 47 : 18 + growth * 3 + seed * 7 % 18;
    if (operation === "multiplication" && grade >= 4) {
      if (factorA % 10 === 0) factorA += 1;
      if (factorB % 10 === 0) factorB += 1;
    }
    if (operation === "division" && factorA * factorB % 10 === 0) factorB += 1;
    const product = factorA * factorB;

    if (operation === "multiplication") {
      if (factForm === "unknown-left") return auto("fluency", `__ x ${factorB} = ${product}. Find the missing factor.`, "integer", factorA, "Use the related division fact.", `${factorA} x ${factorB} = ${product}.`, common);
      if (factForm === "unknown-right") return auto("fluency", `${factorA} x __ = ${product}. Find the missing factor.`, "integer", factorB, "Use the related division fact.", `${factorA} x ${factorB} = ${product}.`, common);
      if (factForm === "inverse") return auto("fluency", `Complete ${factorA} x ${factorB} = __ using division to check.`, "integer", product, "Use the same fact family.", `${factorA} x ${factorB} = ${product}.`, common);
      if (factForm === "factor") return auto("fluency", `One factor of ${product} is ${factorA}. What is the other factor?`, "integer", factorB, "Divide the product by the known factor.", `${factorA} x ${factorB} = ${product}.`, common);
      if (factForm === "multiple") return auto("fluency", `Find ${factorA} x ${factorB} by breaking apart a factor.`, "integer", product, "Break apart the larger factor.", `${factorA} x ${factorB} = ${product}.`, common);
      if (factForm === "mixed" || factForm === "reasoning") return auto("fluency", `Find ${factorA} x ${factorB} using a related fact.`, "integer", product, "Break apart a factor.", `${factorA} x ${factorB} = ${product}.`, common);
      return auto("fluency", `Find ${factorA} x ${factorB}.`, "integer", product, grade === 3 ? "Use a known multiplication fact." : "Break apart the larger factor.", `${factorA} x ${factorB} = ${product}.`, common);
    }

    if (factForm === "unknown-left") return auto("fluency", `__ / ${factorA} = ${factorB}. Find the dividend.`, "integer", product, "Multiply the divisor and quotient.", `${factorA} x ${factorB} = ${product}.`, common);
    if (factForm === "unknown-right") return auto("fluency", `${product} / __ = ${factorB}. Find the divisor.`, "integer", factorA, "Use the related multiplication fact.", `${factorA} x ${factorB} = ${product}.`, common);
    if (factForm === "inverse") return auto("fluency", `Find ${product} / ${factorA} using multiplication to check.`, "integer", factorB, "Use the inverse relationship.", `${factorA} x ${factorB} = ${product}, so ${product} / ${factorA} = ${factorB}.`, common);
    if (factForm === "factor") return auto("fluency", `${factorA} is a factor of ${product}. What other factor completes the pair?`, "integer", factorB, "Divide the product by the known factor.", `${factorA} x ${factorB} = ${product}.`, common);
    if (factForm === "multiple") return auto("fluency", `Find ${product} / ${factorA} using a related multiplication fact.`, "integer", factorB, "Use multiplication to check the quotient.", `${factorA} x ${factorB} = ${product}, so ${product} / ${factorA} = ${factorB}.`, common);
    if (factForm === "mixed" || factForm === "reasoning") return auto("fluency", `Find ${product} / ${factorA} using multiplication to check.`, "integer", factorB, "Multiply the divisor and quotient to check.", `${factorA} x ${factorB} = ${product}, so ${product} / ${factorA} = ${factorB}.`, common);
    return auto("fluency", `Find ${product} / ${factorA}.`, "integer", factorB, "Use the related multiplication fact.", `${factorA} x ${factorB} = ${product}, so ${product} / ${factorA} = ${factorB}.`, common);
  }

  function deterministicIndex(seed, length) {
    let value = seed >>> 0;
    value = Math.imul(value ^ value >>> 16, 0x45d9f3b);
    value = Math.imul(value ^ value >>> 16, 0x45d9f3b);
    return ((value ^ value >>> 16) >>> 0) % length;
  }

  function fixedSessionSeed(profile, sessionNumber) {
    return profile.fixedSeed + sessionNumber * 7919;
  }

  function taskFingerprint(question) {
    const prompt = question.prompt.toLowerCase()
      .replace(/-?\d[\d,.]*(?:\/\d+)?/g, "#")
      .replace(/\b(?:granola bar|paper strip|garden plan|ribbon card|reading session|story|game|lesson|activity|string|ribbon|rope|strip|box|basket|cart|books|cards|counters|shells|cans|children|pencils|tiles|crackers|cups|trays|plants|apples|oranges)\b/g, "object")
      .replace(/\s+/g, " ").trim();
    return `${prompt}|${question.visual?.type || ""}`;
  }

  function sessionSkillPlan(profile, sessionNumber) {
    const gradeSlots = number => profile.id === "laila"
      ? profile.sessionGradeSlots.map((_, index) => (lailaGrade2Tasks[number].some(([position]) => position === index + 1) ? 2 : 1))
      : profile.sessionGradeSlots;
    const originalPlan = number => {
      const usedByGrade = {};
      return gradeSlots(number).map((grade, index) => {
        if (profile.id === "laila" && grade === 2) return lailaGrade2Tasks[number].find(([position]) => position === index + 1)[1];
        const skills = profile.skillsByGrade[grade];
        const occurrence = usedByGrade[grade] || 0;
        usedByGrade[grade] = occurrence + 1;
        const start = deterministicIndex(fixedSessionSeed(profile, number) + (grade + 1) * 101, skills.length);
        return skills[(start + occurrence * 3 + index) % skills.length];
      });
    };
    const firstSession = Math.floor((sessionNumber - 1) / 3) * 3 + 1;
    const plans = Array.from({ length: 3 }, (_, offset) => originalPlan(firstSession + offset));
    const occupied = new Set();
    for (let day = 0; day < 3; day += 1) {
      const number = firstSession + day;
      for (const [index, skill] of profile.id === "moustafa"
        ? [[2, "g4Fraction"], [5, "g4Multiply"], [10, "g4Division"], [11, "g5Volume"],
          ...(number % 2 === 0 ? [[4, "g5Volume"]] : [])]
        : [[2, "g1Add"], [5, "g1Add"], [10, "g1Place"], [11, "g1Add"]]) {
        plans[day][index] = skill;
        occupied.add(`${day}:${index}`);
      }
      if (profile.id === "laila") for (const [position, skill] of lailaGrade2Tasks[number]) {
        plans[day][position - 1] = skill;
        occupied.add(`${day}:${position - 1}`);
      }
      if (profile.id === "laila" && number === 1) {
        plans[day][4] = "g1Shapes";
        occupied.add(`${day}:4`);
      }
    }
    for (const grade of profile.id === "laila" ? [1] : [4, 5]) {
      const covered = new Set(plans.flatMap((plan, day) => plan.filter((skill, index) =>
        gradeSlots(firstSession + day)[index] === grade && occupied.has(`${day}:${index}`))));
      const missing = profile.skillsByGrade[grade].filter(skill => !covered.has(skill));
      for (const skill of missing) {
        const slots = plans.flatMap((plan, day) => plan.map((current, index) => ({
          current, day, index, reserved: occupied.has(`${day}:${index}`),
          grade: gradeSlots(firstSession + day)[index]
        }))).filter(slot => !slot.reserved && slot.grade === grade);
        const slot = slots.find(item => item.current === skill) || slots.find(item =>
          !covered.has(item.current)) || slots[0];
        if (!slot) throw new Error(`No weekly slot for ${skill} in week ${Math.ceil(sessionNumber / 3)}`);
        plans[slot.day][slot.index] = skill;
        occupied.add(`${slot.day}:${slot.index}`);
        covered.add(skill);
      }
    }
    return plans[sessionNumber - firstSession];
  }

  function automaticSkillOccurrence(profile, sessionNumber, planIndex, skill) {
    let occurrence = 0;
    for (let number = 1; number <= sessionNumber; number += 1) {
      const plan = sessionSkillPlan(profile, number);
      const limit = number === sessionNumber ? planIndex : plan.length;
      for (let index = 0; index < limit; index += 1) {
        if (index !== 10 && index !== 11 && plan[index] === skill) occurrence += 1;
      }
    }
    return occurrence;
  }

  function makeAuto(skill, seed, variant, difficultyLevel = 4, forcedForm) {
    const form = forcedForm ?? variant % 4;
    const structure = structures[form];
    const growth = difficultyLevel - 1;
    const a = 2 + Math.min(8, Math.floor(growth / 2) + ((seed * 3 + variant) % 6));
    const b = 2 + Math.min(7, Math.floor(growth / 2) + ((seed + variant * 2) % 5));
    const context = ["trail markers", "shells", "paper stars", "seed packets", "wooden tiles", "library cards"][variant % 6];
    const authoredTask = makeAuthoredTask(skill, seed, variant, difficultyLevel, form);
    if (authoredTask) return authoredTask;

    if (skill === "g1Add") {
      const x = 5 + growth + (seed % 4);
      const y = Math.min(20 - x, 2 + Math.floor(growth / 2) + variant % 3);
      const total = x + y;
      if (form === 0) return auto(structure, `Find ${x} + ${y}.`, "integer", total, "Count on from the larger number.", `${x} + ${y} = ${total}.`);
      if (form === 1) return auto(structure, `What number makes ${x} + __ = ${total}?`, "integer", y, "Think about the missing part.", `${x} + ${y} = ${total}, so the missing number is ${y}.`);
      if (form === 2) return seed % 2
        ? auto(structure, `You have ${total} ${context} and give away ${y}. How many remain?`, "integer", x, "The amount gets smaller, so subtract.", `${total} - ${y} = ${x}.`)
        : auto(structure, `You have ${x} ${context} and get ${y} more. How many do you have now?`, "integer", total, "The amount grows, so add.", `${x} + ${y} = ${total}.`);
      return auto(structure, `A box holds ${total} counters. ${y} are removed. How many counters remain?`, "integer", x, "Subtract the removed part from the total.", `${total} - ${y} = ${x}.`);
    }
    if (skill === "g1Place") {
      const tens = 1 + Math.min(8, growth + seed % 3), ones = (variant + growth) % 10, number = tens * 10 + ones;
      const tensLabel = tens === 1 ? "ten" : "tens";
      const onesLabel = ones === 1 ? "one" : "ones";
      if (form === 0) return auto(structure, `Write the number with ${tens} ${tensLabel} and ${ones} ${onesLabel}.`, "integer", number, "Combine tens and ones.", `${tens * 10} + ${ones} = ${number}.`);
      if (form === 1) return auto(structure, `How many tens are in ${number}?`, "integer", tens, "Read the tens digit.", `${number} has ${tens} ${tens === 1 ? "ten" : "tens"}.`);
      if (form === 2) return auto(structure, `A bundle box has ${tens} ${tens === 1 ? "bundle" : "bundles"} of ten sticks and ${ones} single ${ones === 1 ? "stick" : "sticks"}. How many sticks are there?`, "integer", number, "Each bundle is ten.", `${tens} ${tensLabel} and ${ones} ${onesLabel} make ${number}.`);
      return auto(structure, `Sam says ${number} has ${ones} ${ones === 1 ? "ten" : "tens"}. How many tens does it actually have?`, "integer", tens, "Look at the digit left of the ones place.", `The tens digit is ${tens}.`);
    }
    if (skill === "g1Compare") {
      const tens = 1 + Math.min(8, growth + seed % 3), left = tens * 10 + (variant % 9), right = tens * 10 + ((variant + 3 + growth) % 10);
      if (form === 0) return auto(structure, `Which number is greater: ${left} or ${right}?`, "integer", Math.max(left, right), "The tens are equal, so compare the ones.", `${Math.max(left, right)} has more ones.`);
      if (form === 1) return auto(structure, `Give the smaller number: ${left} or ${right}.`, "integer", Math.min(left, right), "Compare tens first, then ones.", `${Math.min(left, right)} is smaller.`);
      if (form === 2) return auto(structure, `One jar has ${left} beads. Another has ${right}. How many beads are in the fuller jar?`, "integer", Math.max(left, right), "Compare the two-digit counts.", `The fuller jar has ${Math.max(left, right)} beads.`);
      return auto(structure, `A student compares only the tens in ${left} and ${right}. Which number is greater?`, "integer", Math.max(left, right), "When tens are equal, compare ones.", `${Math.max(left, right)} is greater.`);
    }
    if (skill === "g1Measure") {
      const lengths = [4 + growth + seed % 4, 7 + growth + variant % 4, 10 + growth + (seed + variant) % 4].sort((x, y) => x - y);
      const lengthList = `${lengths[0]} cubes, ${lengths[1]} cubes, and ${lengths[2]} cubes`;
      if (form === 0) return auto(structure, `Three strips are ${lengthList} long. What is the longest length?`, "integer", lengths[2], "Compare all three lengths.", `${lengths[2]} cubes is the longest.`);
      if (form === 1) return auto(structure, `Three strips are ${lengthList} long. What is the shortest length?`, "integer", lengths[0], "The smallest count is shortest.", `${lengths[0]} cubes is the shortest.`);
      if (form === 2) return auto(structure, `Three pencils are ${lengthList} long. What is the middle length?`, "integer", lengths[1], "Order the lengths first.", `The middle length is ${lengths[1]} cubes.`);
      return auto(structure, `A student orders ${lengths[2]} cubes, ${lengths[1]} cubes, and ${lengths[0]} cubes from shortest to longest. What length must come first?`, "integer", lengths[0], "Start with the smallest length.", `${lengths[0]} cubes must come first.`);
    }
    if (skill === "g1Time") {
      const hour = 1 + (seed % 11), half = variant % 2 === 1;
      if (form === 0) return auto(structure, "Write the time shown on the clock.", "text", [`${hour}${half ? ":30" : ":00"}`, `${hour}${half ? " 30" : " 00"}`], "Read the hour hand first. Then read the minute hand.", `The clock shows ${hour}${half ? ":30" : ":00"}.`, { visual: { type: "clock", hour, minute: half ? 30 : 0 } });
      if (form === 1) return auto(structure, `A clock shows ${hour}${half ? ":30" : ":00"}. How many minutes past the hour is that?`, "unit", { value: half ? 30 : 0, unit: "min" }, "Read the minute part.", `The minute value is ${half ? 30 : 0} min.`);
      if (form === 2) return auto(structure, `Lunch begins at ${hour}${half ? ":30" : ":00"}. How many minutes past the hour does lunch begin?`, "unit", { value: half ? 30 : 0, unit: "min" }, "Read the minute part.", `Lunch begins ${half ? 30 : 0} min past the hour.`);
      return auto(structure, `A clock shows ${hour}:30. What minute value does the minute hand show?`, "unit", { value: 30, unit: "min" }, "The minute hand points to the 30-minute mark.", "The minute value is 30 min.", { visual: { type: "clock", hour, minute: 30 } });
    }
    if (skill === "g1Data") {
      const first = 3 + growth + (seed % 4), second = 2 + growth + (variant % 4), third = 1 + growth + ((seed + variant) % 4);
      const table = `Red: ${first}, Blue: ${second}, Green: ${third}`;
      if (form === 0) return auto(structure, `A data table lists ${table}. How many red items are listed?`, "integer", first, "Read the named category.", `The red category has ${first} items.`);
      if (form === 1) return auto(structure, `A data table lists Cats: ${first}, Dogs: ${second}, Birds: ${third}. How many cats and dogs are listed in all?`, "integer", first + second, "Use the cat and dog counts.", `${first} + ${second} = ${first + second}.`);
      if (form === 2) return auto(structure, `A survey lists Apples: ${first}, Pears: ${second}, Oranges: ${third}. What is the difference between the apple and pear votes?`, "integer", Math.abs(first - second), "Use only the apple and pear counts.", `The difference is ${Math.abs(first - second)}.`);
      return auto(structure, `A data table lists ${table}. How many items are in the green category?`, "integer", third, "Read the green category value.", `The green category has ${third} items.`);
    }
    if (skill === "g1Shapes") {
      const shape = variant % 2 ? ["triangle", 3] : ["rectangle", 4];
      const colors = [["blue", "red"], ["green", "yellow"], ["purple", "orange"]][seed % 3];
      if (form === 0) return auto(structure, `How many sides define a ${shape[0]}?`, "integer", shape[1], "Use defining attributes.", `A ${shape[0]} has ${shape[1]} sides.`);
      if (form === 1) return auto(structure, `A ${colors[0]} ${shape[0]} and ${/^[aeiou]/.test(colors[1]) ? "an" : "a"} ${colors[1]} ${shape[0]} have how many sides each?`, "integer", shape[1], "Color does not change the shape.", `Each shape has ${shape[1]} sides.`);
      if (form === 2) {
        const shares = seed % 2 ? 2 : 4;
        const names = shares === 2 ? ["half", "one half", "1/2"] : ["fourth", "one fourth", "quarter", "1/4"];
        const partitionShape = seed % 3 ? "rectangle" : "circle";
        return auto(structure, `A ${partitionShape} is divided into ${shares} equal shares. What fraction name describes one share?`, "text", names, `${shares} equal shares are called ${shares === 2 ? "halves" : "fourths"}.`, `One equal share is one ${shares === 2 ? "half" : "fourth"}.`, { standard: "1.G.A.3" });
      }
      return auto(structure, `Look at the ${shape[0]}. How many straight sides does it have?`, "integer", shape[1], "Count each straight side once.", `The ${shape[0]} has ${shape[1]} straight sides${shape[0] === "rectangle" ? " and 4 square corners" : ""}.`, { visual: { type: "shape", shape: shape[0] } });
    }
    if (skill === "g2Place") {
      const h = 1 + Math.min(8, growth + seed % 3), t = (seed + variant * 3 + growth) % 10, o = (seed * 2 + variant + growth) % 10, number = h * 100 + t * 10 + o;
      const hundredsLabel = h === 1 ? "hundred" : "hundreds";
      const tensLabel = t === 1 ? "ten" : "tens";
      const onesLabel = o === 1 ? "one" : "ones";
      if (form === 0) return auto(structure, `Write ${h * 100} + ${t * 10} + ${o} as one number.`, "integer", number, "Place each value in its column.", `${h * 100} + ${t * 10} + ${o} = ${number}.`);
      if (form === 1) return auto(structure, `What is the value of the tens digit in ${number}?`, "integer", t * 10, "A tens digit names groups of ten.", `${t} ${t === 1 ? "ten has" : "tens have"} a value of ${t * 10}.`);
      if (form === 2) return auto(structure, `There are ${h} ${h === 1 ? "bag" : "bags"} of 100 tokens, ${t} ${t === 1 ? "bundle" : "bundles"} of 10 tokens, and ${o} loose ${o === 1 ? "token" : "tokens"}. How many tokens are there?`, "integer", number, "Combine hundreds, tens, and ones.", `${h * 100} + ${t * 10} + ${o} = ${number}.`);
      const other = number + 10;
      return auto(structure, `Which number is greater: ${number} or ${other}?`, "integer", other, "Compare hundreds, then tens.", `${other} has one more ten, so it is greater.`);
    }
    if (skill === "g2Add") {
      const x = 20 + growth * 5 + ((seed * 7 + variant) % 10);
      const y = 10 + growth * 2 + ((seed * 3 + variant) % 8);
      const total = x + y;
      if (form === 0) return seed % 2
        ? auto(structure, `Compute ${total} - ${y}.`, "integer", x, "Subtract ones, then tens.", `${total} - ${y} = ${x}.`)
        : auto(structure, `Compute ${x} + ${y}.`, "integer", total, "Add tens, then ones.", `${x} + ${y} = ${total}.`);
      if (form === 1) return auto(structure, `What number makes ${x} + __ = ${total}?`, "integer", y, "Use subtraction or count up.", `${total} - ${x} = ${y}.`);
      if (form === 2) return seed % 2
        ? auto(structure, `A shelf held ${total} books. ${y} books were borrowed. How many remain?`, "integer", x, "Subtract the borrowed books.", `${total} - ${y} = ${x}.`)
        : auto(structure, `One shelf has ${x} books and another has ${y}. How many books are on both shelves?`, "integer", total, "Combine the two amounts.", `${x} + ${y} = ${total}.`);
      return auto(structure, `Find ${x} + ${y}. Use ${x} + ${y + 1}, then adjust by 1.`, "integer", total, `Add ${y + 1}, then subtract 1.`, `${x} + ${y + 1} = ${total + 1}. ${total + 1} - 1 = ${total}.`);
    }
    if (skill === "g2Measure") {
      const length = 10 + growth * 6 + ((seed * 4 + variant * 3) % 12);
      if (form === 0) return auto(structure, `A segment runs from 0 cm to ${length} cm. Give its length with the unit.`, "unit", { value: length, unit: "cm" }, "Subtract the start mark from the end mark.", `${length} - 0 = ${length} cm.`);
      if (form === 1) return auto(structure, `A pencil begins at 3 cm and ends at ${length + 3} cm. How long is it? Include the unit.`, "unit", { value: length, unit: "cm" }, "The ruler does not start at zero.", `${length + 3} - 3 = ${length} cm.`);
      if (form === 2) return auto(structure, `A ribbon is ${length} cm long. A second ribbon is 5 cm longer. How long is the second ribbon?`, "unit", { value: length + 5, unit: "cm" }, "Add the extra length.", `${length} + 5 = ${length + 5} cm.`);
      return auto(structure, `A student counts ${length + 1} ruler marks from 0 through ${length}. How many centimeter spaces are there?`, "integer", length, "Measure spaces, not marks.", `There are ${length} one-centimeter spaces.`);
    }
    if (skill === "g2Time") {
      const hour = 1 + (seed % 10), minute = 5 * (1 + (variant % 11));
      if (form === 0) return auto(structure, "Write the time shown on the clock.", "text", [`${hour}:${String(minute).padStart(2, "0")}`], "Read the hour hand. Count the minute marks by fives.", `The clock shows ${hour}:${String(minute).padStart(2, "0")}.`, { visual: { type: "clock", hour, minute } });
      if (form === 1) return auto(structure, `A clock shows ${hour}:${String(minute).padStart(2, "0")}. How many minutes have passed since ${hour}:00?`, "unit", { value: minute, unit: "min" }, "Read the minute value.", `${minute} minutes have passed.`);
      if (form === 2) return auto(structure, `Reading starts at ${hour}:00 and ends at ${hour}:${String(minute).padStart(2, "0")}. How many minutes does reading last?`, "unit", { value: minute, unit: "min" }, "Count forward by fives from the start time.", `${minute} minutes pass.`);
      return auto(structure, `A clock shows ${hour}:${String(minute).padStart(2, "0")}. What minute value does the minute hand show?`, "unit", { value: minute, unit: "min" }, "Count by fives around the clock.", `The minute hand shows ${minute} min.`, { visual: { type: "clock", hour, minute } });
    }
    if (skill === "g2Money") {
      const quarters = 1 + Math.min(3, Math.floor(growth / 2) + seed % 2), dimes = 1 + Math.min(5, Math.floor(growth / 2) + variant % 3), cents = quarters * 25 + dimes * 10;
      const quarterLabel = quarters === 1 ? "quarter" : "quarters";
      const dimeLabel = dimes === 1 ? "dime" : "dimes";
      if (form === 0) return auto(structure, `Find the value of ${quarters} ${quarterLabel} and ${dimes} ${dimeLabel}. Include cents.`, "unit", { value: cents, unit: "cents" }, "Count quarters by 25 and dimes by 10.", `${quarters * 25} + ${dimes * 10} = ${cents} cents.`);
      if (form === 1) return auto(structure, `How many cents are in ${quarters} ${quarterLabel}?`, "unit", { value: quarters * 25, unit: "cents" }, "Recall the value of one quarter, then multiply.", `${quarters} x 25 = ${quarters * 25} cents.`);
      if (form === 2) {
        const cost = Math.max(5, cents - 20);
        return auto(structure, `You have ${quarters} ${quarterLabel} and ${dimes} ${dimeLabel}. A notebook costs ${cost} cents. How much money remains?`, "unit", { value: cents - cost, unit: "cents" }, "Find the coin total. Then subtract the cost.", `${cents} - ${cost} = ${cents - cost} cents.`);
      }
      return auto(structure, `Sam counts ${quarters} ${quarterLabel} as ${quarters} ${quarters === 1 ? "cent" : "cents"}. What is the actual value?`, "unit", { value: quarters * 25, unit: "cents" }, "Count coin value, not coin count.", `${quarters} ${quarterLabel} ${quarters === 1 ? "equals" : "equal"} ${quarters * 25} cents.`);
    }
    if (skill === "g2Data") {
      const cats = 3 + growth * 2 + (seed % 5), dogs = 2 + growth * 2 + (variant % 5), total = cats + dogs;
      if (form === 0) return auto(structure, "The graph shows cats and dogs. How many pets are shown in all?", "integer", total, "Read each bar. Then add the values.", `${cats} + ${dogs} = ${total}.`, { visual: { type: "bar", values: [["Cats", cats], ["Dogs", dogs]] } });
      if (form === 1) return auto(structure, `A data table lists Cats: ${cats} and Dogs: ${dogs}. What is the difference between the counts?`, "integer", Math.abs(cats - dogs), "Subtract the smaller value from the larger value.", `The difference is ${Math.abs(cats - dogs)}.`);
      if (form === 2) return auto(structure, `A book table lists Fiction: ${cats} and Nonfiction: ${dogs}. How many books are listed?`, "integer", total, "Add the two table values.", `${cats} + ${dogs} = ${total}.`);
      return auto(structure, `A data table lists Red: ${cats} and Blue: ${dogs}. Which count is greater?`, "integer", Math.max(cats, dogs), "Compare the two listed values.", `${Math.max(cats, dogs)} is greater.`);
    }
    if (skill === "g2Shapes") {
      const sides = 3 + (seed % 4);
      if (form === 0) return auto(structure, `How many sides does a ${sides === 3 ? "triangle" : sides === 4 ? "quadrilateral" : sides === 5 ? "pentagon" : "hexagon"} have?`, "integer", sides, "Count straight sides.", `The shape has ${sides} sides.`);
      if (form === 1) return auto(structure, `A closed shape has ${sides} straight sides. How many corners must it have?`, "integer", sides, "Each pair of connected sides meets at one corner.", `A closed ${sides}-sided polygon has ${sides} corners.`);
      if (form === 2) {
        const shares = [2, 3, 4][seed % 3];
        const names = shares === 2 ? ["half", "one half", "1/2"] : shares === 3 ? ["third", "one third", "1/3"] : ["fourth", "one fourth", "quarter", "1/4"];
        const plural = shares === 2 ? "halves" : shares === 3 ? "thirds" : "fourths";
        return auto(structure, `A rectangle is divided into ${shares} equal shares. What fraction name describes one share?`, "text", names, `${shares} equal shares are called ${plural}.`, `One equal share is one ${names[0]}.`, { standard: "2.G.A.3" });
      }
      return auto(structure, `A square is turned on one corner. How many sides does it still have?`, "integer", 4, "Turning a shape does not change its attributes.", `The square still has 4 sides.`);
    }
    if (skill === "g2Groups") {
      const rows = 2 + (seed % 4), each = 2 + (variant % 4), total = rows * each;
      if (form === 0) return auto(structure, `An array has ${rows} rows with ${each} objects in each row. How many objects are there?`, "integer", total, "Add the same group size for every row.", `${each} added ${rows} times equals ${total}.`);
      if (form === 1) return auto(structure, `Complete the repeated addition: ${Array(rows).fill(each).join(" + ")} = __.`, "integer", total, "Add each equal group.", `The total is ${total}.`);
      if (form === 2) return auto(structure, `${rows} plates hold ${each} crackers each. How many crackers are there?`, "integer", total, `Add ${each} once for each plate.`, `${rows} equal groups of ${each} make ${total}.`);
      return auto(structure, `An array has ${rows} rows of ${each} dots. Sam adds ${rows} + ${each}. How many dots are in the array?`, "integer", total, `Add ${each} once for each row.`, `${Array(rows).fill(each).join(" + ")} = ${total} dots.`);
    }
    if (skill === "g3Multiply") {
      const product = a * b;
      if (form === 0) return auto(structure, `Compute ${a} x ${b}.`, "integer", product, "Use a known fact or break apart a factor.", `${a} x ${b} = ${product}.`);
      if (form === 1) return auto(structure, `What missing factor makes ${a} x __ = ${product}?`, "integer", b, "Use the related division fact.", `${product} / ${a} = ${b}.`);
      if (form === 2) return auto(structure, `${a} rows each hold ${b} ${context}. How many items are there?`, "integer", product, "Multiply rows by items per row.", `${a} x ${b} = ${product}.`);
      return auto(structure, `A student solves ${a} x ${b} by adding ${a} + ${b}. What is the correct product?`, "integer", product, "Multiplication combines equal groups.", `${a} groups of ${b} make ${product}.`);
    }
    if (skill === "g3Division") {
      const total = a * b;
      if (form === 0) return auto(structure, `Compute ${total} / ${a}.`, "integer", b, "Use a related multiplication fact.", `${a} x ${b} = ${total}, so ${total} / ${a} = ${b}.`);
      if (form === 1) return auto(structure, `What number makes __ x ${a} = ${total}?`, "integer", b, "Division finds a missing factor.", `The missing factor is ${b}.`);
      if (form === 2) return auto(structure, `${total} ${context} are shared among ${a} equal groups. How many are in each group?`, "integer", b, "Divide the total by the group count.", `${total} / ${a} = ${b}.`);
      return auto(structure, `A student says ${total} / ${a} = ${b + 1}. What is the correct quotient?`, "integer", b, "Multiply the proposed quotient by the divisor.", `${a} x ${b} = ${total}.`);
    }
    if (skill === "g3Patterns") {
      const start = 2 + (seed % 6), step = 2 + (variant % 5), fourth = start + step * 3;
      if (form === 0) return auto(structure, `Continue the pattern: ${start}, ${start + step}, ${start + step * 2}, __.`, "integer", fourth, "Add the same amount each time.", `The rule is add ${step}, so the next term is ${fourth}.`);
      if (form === 1) return auto(structure, `The rule is add ${step}. What is the third term after ${start}?`, "integer", fourth, "Apply the rule three times.", `${start} + ${step * 3} = ${fourth}.`);
      if (form === 2) return auto(structure, `A plant grows ${step} cm each week. It starts at ${start} cm. How tall is it after 3 weeks?`, "unit", { value: fourth, unit: "cm" }, "Add the weekly growth three times.", `${start} + 3 x ${step} = ${fourth} cm.`);
      return auto(structure, `A student says the pattern ${start}, ${start + step}, ${start + step * 2} uses add ${step + 1}. What number actually gets added?`, "integer", step, "Find the difference between consecutive terms.", `Each difference is ${step}.`);
    }
    if (skill === "g3Fraction") {
      const denominators = [2, 3, 4, 6, 8], d = denominators[(seed + variant) % denominators.length], n = 1 + ((seed + variant) % (d - 1));
      if (form === 0) return auto(structure, `Write the fraction for ${n} of ${d} equal parts.`, "fraction", `${n}/${d}`, "Numerator counts selected parts.", `${n} of ${d} parts is ${n}/${d}.`);
      if (form === 1) return auto(structure, `What fraction names one part when a whole is split into ${d} equal parts?`, "fraction", `1/${d}`, "A unit fraction has numerator 1.", `One equal part is 1/${d}.`);
      if (form === 2) return auto(structure, `A trail is split into ${d} equal sections. You walk ${n}. What fraction did you walk?`, "fraction", `${n}/${d}`, "The whole trail is the denominator.", `You walked ${n}/${d}.`);
      return auto(structure, `A student says ${n}/${d} means ${d} selected parts out of ${n}. What is the correct fraction?`, "fraction", `${n}/${d}`, "The numerator is selected parts.", `The correct fraction is ${n}/${d}.`);
    }
    if (skill === "g3Time") {
      const start = (8 + seed % 4) * 60 + elapsedStartMinute(seed, variant);
      const elapsed = 25 + 5 * (seed % 11), end = start + elapsed;
      const clock = minutes => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
      const prompt = form === 0 ? `How many minutes pass from ${clock(start)} to ${clock(end)}?`
        : form === 1 ? `An activity starts at ${clock(start)} and ends at ${clock(end)}. How many minutes does it last?`
          : form === 2 ? `A lesson starts at ${clock(start)} and ends at ${clock(end)}. How long does it last?`
            : `A student says the time from ${clock(start)} to ${clock(end)} is ${elapsed + 5} minutes. How many minutes actually pass?`;
      return auto(structure, prompt, "unit", { value: elapsed, unit: "min" },
        "Count to the next hour, then count on to the end time.", `${elapsed} min pass.`);
    }
    if (skill === "g3Area") {
      const width = 3 + Math.floor(growth / 2) + (seed % 5), height = 2 + Math.floor(growth / 2) + (variant % 4), area = width * height;
      if (form === 0) return auto(structure, `Find the area of a ${width}-unit by ${height}-unit rectangle. Include square units.`, "unit", { value: area, unit: "square units" }, "Multiply side lengths.", `${width} x ${height} = ${area} square units.`);
      if (form === 1) return auto(structure, `An array has ${width} columns and ${height} rows. How many unit squares cover it?`, "integer", area, "Rows times columns gives the count.", `${width} x ${height} = ${area}.`);
      if (form === 2) return auto(structure, `A garden bed is ${width} m long and ${height} m wide. What is its area in square meters?`, "unit", { value: area, unit: "m^2" }, "Multiply the side lengths. Keep the square-meter unit.", `${width} x ${height} = ${area} square meters.`);
      return auto(structure, `A student adds ${width} + ${height} to find rectangle area. What is the correct area? Include square units.`, "unit", { value: area, unit: "square units" }, "Area uses multiplication.", `${width} x ${height} = ${area} square units.`);
    }
    if (skill === "g3Perimeter") {
      const width = 3 + growth + (seed % 5), height = 2 + growth + (variant % 4), perimeter = 2 * (width + height);
      if (form === 0) return auto(structure, `Find the perimeter of a rectangle with sides ${width} cm and ${height} cm.`, "unit", { value: perimeter, unit: "cm" }, "Add all four sides.", `${width} + ${height} + ${width} + ${height} = ${perimeter} cm.`);
      if (form === 1) return auto(structure, `A rectangle has perimeter ${perimeter} cm. Two sides are ${width} cm each. What is the combined length of the other two sides?`, "unit", { value: height * 2, unit: "cm" }, "Subtract the known sides from the perimeter.", `${perimeter} - ${width * 2} = ${height * 2} cm.`);
      if (form === 2) return auto(structure, `A frame is ${width} cm by ${height} cm. How much trim goes around it?`, "unit", { value: perimeter, unit: "cm" }, "Trim follows the outside edge.", `The perimeter is ${perimeter} cm.`);
      return auto(structure, `A rectangle is ${width} cm long and ${height} cm wide. Sam multiplies ${width} x ${height} to find its perimeter. Find the correct perimeter.`, "unit", { value: perimeter, unit: "cm" }, "Add all four side lengths.", `${width} + ${height} + ${width} + ${height} = ${perimeter} cm.`);
    }
    if (skill === "g4Place") {
      const magnitude = 1000 * 10 ** Math.floor(growth / 3);
      const number = magnitude + ((seed * 7919 + variant * 1237) % (magnitude * 8)), rounded = Math.round(number / 1000) * 1000;
      if (form === 0) return auto(structure, `Round ${number.toLocaleString("en-US")} to the nearest thousand.`, "integer", rounded, "Inspect the hundreds digit.", `The rounded value is ${rounded.toLocaleString("en-US")}.`, { standard: "4.NBT.A.3" });
      if (form === 1) {
        const placeNumber = Math.max(10000, number);
        return auto(structure, `What is the value of the digit in the ten-thousands place of ${placeNumber.toLocaleString("en-US")}?`, "integer", Math.floor(placeNumber / 10000) % 10 * 10000, "Find the ten-thousands digit.", `Its place value is ${(Math.floor(placeNumber / 10000) % 10) * 10000}.`);
      }
      if (form === 2) return auto(structure, `A town reports ${number.toLocaleString("en-US")} visitors. Round this count to the nearest thousand.`, "integer", rounded, "Use the hundreds digit to round.", `The estimate is ${rounded.toLocaleString("en-US")}.`, { standard: "4.NBT.A.3" });
      return auto(structure, `Which is greater: ${number.toLocaleString("en-US")} or ${(number + 1000).toLocaleString("en-US")}?`, "integer", number + 1000, "Compare from the largest place.", `${(number + 1000).toLocaleString("en-US")} is greater.`);
    }
    if (skill === "g4Multiply") {
      const x = 20 + growth * 18 + ((seed * 11 + variant * 7) % 30), y = 3 + Math.floor(growth / 2) + ((seed + variant) % 5), product = x * y;
      if (form === 0) return auto(structure, `Compute ${x} x ${y}.`, "integer", product, "Use partial products.", `${x} x ${y} = ${product}.`);
      if (form === 1) return auto(structure, `Complete the equation: ${x} x ${y} = (${Math.floor(x / 10) * 10} x ${y}) + (__ x ${y}).`, "integer", x % 10, "Split the larger factor into tens and ones.", `The missing ones factor is ${x % 10}.`);
      if (form === 2) return auto(structure, `A printer makes ${x} cards in each of ${y} batches. How many cards are made?`, "integer", product, "Multiply cards per batch by batches.", `${x} x ${y} = ${product}.`);
      return auto(structure, `A student records ${x} x ${y} as ${product - y}. What is the correct product?`, "integer", product, "Check with partial products.", `The correct product is ${product}.`);
    }
    if (skill === "g4Division") {
      const divisor = 3 + Math.floor(growth / 2) + ((seed + variant) % 5), quotient = 10 + growth * 7 + ((seed * 5 + variant) % 12), remainder = (seed + variant * 2) % divisor, dividend = divisor * quotient + remainder;
      if (form === 0) return auto(structure, `Divide ${dividend} by ${divisor}. Give the quotient and remainder. Separate them with a comma.`, "multipart", [quotient, remainder], "Multiply. Then subtract.", `${divisor} x ${quotient} = ${divisor * quotient}. The remainder is ${remainder}.`);
      if (form === 1) return auto(structure, `Complete ${dividend} = ${divisor} x __ + ${remainder}.`, "integer", quotient, "Use the division relationship.", `The missing quotient is ${quotient}.`);
      if (form === 2) return auto(structure, `${dividend} cards go into packs of ${divisor}. Give the full packs and leftover cards, separated by a comma.`, "multipart", [quotient, remainder], "The leftover amount is the remainder.", `There are ${quotient} packs and ${remainder} left.`);
      return auto(structure, `A student gives remainder ${divisor} when dividing by ${divisor}. What is the largest possible remainder?`, "integer", divisor - 1, "A remainder must be less than the divisor.", `The largest possible remainder is ${divisor - 1}.`);
    }
    if (skill === "g4Fraction") {
      const denominators = [4, 5, 6, 8, 10, 12].slice(0, 3 + Math.ceil(difficultyLevel / 3));
      const d = denominators[(seed + variant) % denominators.length], n1 = 1 + (seed % Math.max(2, Math.floor(d / 2))), n2 = 1 + (variant % Math.max(2, Math.floor(d / 2))), sum = n1 + n2;
      if (form === 0) return auto(structure, `Add ${n1}/${d} + ${n2}/${d}. Give the answer in simplest form.`, "fraction", fraction(sum, d), "Add numerators, then simplify.", `${n1}/${d} + ${n2}/${d} = ${sum}/${d} = ${fraction(sum, d)}.`, { requireSimplest: true });
      if (form === 1) {
        const simplest = fraction(n1, d);
        return auto(structure, `Write a fraction equivalent to ${simplest} with denominator ${d}.`, "fraction", `${n1}/${d}`, "Scale numerator and denominator by the same factor.", `${n1}/${d} is equivalent to ${simplest}.`, { requiredDenominator: d, standard: "4.NF.A.1" });
      }
      if (form === 2) return auto(structure, `You walk ${n1}/${d} mile, then ${n2}/${d} mile. How far do you walk? Give a fraction.`, "fraction", fraction(sum, d), "The denominators are alike.", `The distance is ${sum}/${d}, equivalent to ${fraction(sum, d)}.`);
      return auto(structure, `A student adds ${n1}/${d} + ${n2}/${d} and changes the denominator to ${d * 2}. What is the correct sum?`, "fraction", fraction(sum, d), "Keep the common denominator.", `The sum is ${sum}/${d}, equivalent to ${fraction(sum, d)}.`);
    }
    if (skill === "g4Decimal") {
      const hundredths = 10 + ((seed * 9 + variant * 7) % 89), decimal = hundredths / 100;
      if (form === 0) return auto(structure, `Write ${hundredths}/100 as a decimal.`, "decimal", decimal, "Hundredths use two decimal places.", `${hundredths}/100 = ${decimal.toFixed(2)}.`);
      if (form === 1) return auto(structure, `What digit is in the hundredths place of ${decimal.toFixed(2)}?`, "integer", hundredths % 10, "The hundredths place is second after the decimal.", `The hundredths digit is ${hundredths % 10}.`);
      if (form === 2) return auto(structure, `A strip measures ${decimal.toFixed(2)} meter. Write the measure as a fraction with denominator 100.`, "fraction", `${hundredths}/100`, "Read the decimal as hundredths.", `${decimal.toFixed(2)} = ${hundredths}/100.`, { requiredDenominator: 100 });
      const other = variant % 3 === 0 ? Number((decimal + 0.01).toFixed(2)) : variant % 3 === 1 ? Number((decimal - 0.01).toFixed(2)) : Number(decimal.toFixed(1));
      const greater = Math.max(decimal, other);
      return auto(structure, `Which is greater: ${decimal.toFixed(2)} or ${other.toFixed(2)}?`, "decimal", greater, "Compare tenths, then hundredths.", `${greater.toFixed(2)} is greater.`);
    }
    if (skill === "g4Measure") {
      const meters = 2 + growth * 2 + ((seed + variant) % 5), centimeters = meters * 100;
      if (form === 0) return auto(structure, `Convert ${meters} meters to centimeters. Include the unit.`, "unit", { value: centimeters, unit: "cm" }, "Use 1 m = 100 cm.", `${meters} x 100 = ${centimeters} cm.`);
      if (form === 1) return auto(structure, `How many groups of 100 cm are in ${centimeters} cm?`, "integer", meters, "Divide by 100.", `${centimeters} / 100 = ${meters}.`);
      if (form === 2) return auto(structure, `A rope is ${meters} m long. What is its length in centimeters?`, "unit", { value: centimeters, unit: "cm" }, "Convert each meter to 100 centimeters.", `The rope is ${centimeters} cm.`);
      return auto(structure, `A student converts ${meters} m to ${meters + 100} cm. What is the correct conversion?`, "unit", { value: centimeters, unit: "cm" }, "Multiply, do not add, by 100.", `${meters} m = ${centimeters} cm.`);
    }
    if (skill === "g4Geometry") {
      const part = 20 + 5 * ((seed + variant) % 9), other = 90 - part;
      if (form === 0) return auto(structure, `A right angle is split into ${part} degrees and another angle. Find the other angle.`, "unit", { value: other, unit: "degrees" }, "A right angle is 90 degrees.", `90 - ${part} = ${other} degrees.`, { standard: "4.MD.C.7", visual: { type: "angle", part } });
      if (form === 1) return auto(structure, `How many degrees must be added to ${part} degrees to make a right angle?`, "unit", { value: other, unit: "degrees" }, "Find the missing part of 90.", `${part} + ${other} = 90 degrees.`, { standard: "4.MD.C.7", visual: { type: "angle", part } });
      if (form === 2) return auto(structure, `A square corner is divided. One part is ${part} degrees. What is the other part?`, "unit", { value: other, unit: "degrees" }, "A square corner is a right angle.", `The other part is ${other} degrees.`, { standard: "4.MD.C.7", visual: { type: "angle", part } });
      return auto(structure, `A student says a right angle measures 100 degrees. What is its actual measure?`, "unit", { value: 90, unit: "degrees" }, "Recall the right-angle benchmark.", `A right angle measures 90 degrees.`);
    }
    if (skill === "g5Place") {
      const thousandths = 100 + ((seed * 37 + variant * 19) % 899), decimal = thousandths / 1000;
      if (form === 0) return auto(structure, `Write ${thousandths}/1000 as a decimal.`, "decimal", decimal, "Thousandths use three decimal places.", `${thousandths}/1000 = ${decimal.toFixed(3)}.`);
      if (form === 1) return auto(structure, `What digit is in the thousandths place of ${decimal.toFixed(3)}?`, "integer", thousandths % 10, "The thousandths place is third after the decimal.", `The thousandths digit is ${thousandths % 10}.`);
      if (form === 2) {
        if (variant % 2 === 0) return auto(structure, `A sensor reads ${decimal.toFixed(3)} meter. Write the reading as a fraction with denominator 1000.`, "fraction", `${thousandths}/1000`, "Read all three decimal places.", `${decimal.toFixed(3)} = ${thousandths}/1000.`, { requiredDenominator: 1000 });
        const addend = Number((0.1 + (seed % 8) / 100).toFixed(2));
        const sum = Number((decimal + addend).toFixed(3));
        return auto(structure, `Add ${decimal.toFixed(3)} + ${addend.toFixed(2)}.`, "decimal", sum, "Align the decimal points before adding.", `${decimal.toFixed(3)} + ${addend.toFixed(2)} = ${sum.toFixed(3)}.`, { standard: "5.NBT.B.7" });
      }
      if (difficultyLevel >= 6) {
        const addend = Number((0.1 + (seed % 8) / 100).toFixed(2));
        const sum = Number((decimal + addend).toFixed(3));
        return auto(structure, `Add ${decimal.toFixed(3)} + ${addend.toFixed(2)}.`, "decimal", sum, "Align the decimal points before adding.", `${decimal.toFixed(3)} + ${addend.toFixed(2)} = ${sum.toFixed(3)}.`, { standard: "5.NBT.B.7" });
      }
      const other = variant % 3 === 0 ? Number((decimal + 0.001).toFixed(3)) : variant % 3 === 1 ? Number((decimal - 0.01).toFixed(3)) : Number(decimal.toFixed(1));
      const greater = Math.max(decimal, other);
      return auto(structure, `Which is greater: ${decimal.toFixed(3)} or ${other.toFixed(3)}?`, "decimal", greater, "Write both numbers to thousandths, then compare.", `${greater.toFixed(3)} is greater.`);
    }
    if (skill === "g5Multiply") {
      const x = 120 + growth * 110 + ((seed * 17 + variant * 11) % 180), y = 12 + growth * 3 + ((seed + variant * 3) % 10), product = x * y;
      if (form === 0) return auto(structure, `Compute ${x} x ${y}.`, "integer", product, "Estimate, then use place-aligned partial products.", `${x} x ${y} = ${product}.`);
      if (form === 1) return auto(structure, `Complete ${x} x ${y} = ${x} x ${Math.floor(y / 10) * 10} + ${x} x __.`, "integer", y % 10, "Split the two-digit factor into tens and ones.", `The missing ones factor is ${y % 10}.`);
      if (form === 2) return auto(structure, `A warehouse packs ${x} bolts in each of ${y} crates. How many bolts are packed?`, "integer", product, "Multiply the count per crate by the crate count.", `${x} x ${y} = ${product}.`);
      return auto(structure, `An estimate for ${x} x ${y} is ${Math.round(x / 100) * 100 * Math.round(y / 10) * 10}. What is the exact product?`, "integer", product, "Use the estimate to check the exact algorithm.", `The exact product is ${product}.`);
    }
    if (skill === "g5Division") {
      const divisor = 12 + growth * 3 + ((seed + variant) % 10), quotient = 20 + growth * 9 + ((seed * 3 + variant) % 20), dividend = divisor * quotient;
      if (form === 0) return auto(structure, `Compute ${dividend} / ${divisor}.`, "integer", quotient, "Estimate the quotient, then check by multiplication.", `${divisor} x ${quotient} = ${dividend}.`);
      if (form === 1) return auto(structure, `Complete ${dividend} = ${divisor} x __.`, "integer", quotient, "Division finds the missing factor.", `The missing factor is ${quotient}.`);
      if (form === 2) return auto(structure, `${dividend} pages are divided equally among ${divisor} binders. How many pages go in each binder?`, "integer", quotient, "Divide the total by the two-digit group count.", `${dividend} / ${divisor} = ${quotient}.`);
      return auto(structure, `A student divides ${dividend} by only the tens digit of ${divisor}. What is the correct whole-number quotient?`, "integer", quotient, "Use the complete two-digit divisor.", `The correct quotient is ${quotient}.`);
    }
    if (skill === "g5FractionAdd") {
      const range = Math.min(4, 2 + Math.floor(growth / 2));
      const d1 = [2, 3, 4, 5].slice(0, range)[(seed + variant) % range], d2 = [3, 4, 5, 6].slice(0, range)[(seed * 2 + variant) % range], n1 = 1 + seed % Math.max(1, d1 - 1), n2 = 1 + variant % Math.max(1, d2 - 1), numerator = n1 * d2 + n2 * d1, denominator = d1 * d2, sum = fraction(numerator, denominator);
      if (form === 0) return auto(structure, `Add ${n1}/${d1} + ${n2}/${d2}. Give the answer in simplest form.`, "fraction", sum, "Create a common denominator, then simplify.", `${n1}/${d1} + ${n2}/${d2} = ${numerator}/${denominator} = ${sum}.`, { requireSimplest: true });
      if (form === 1) {
        const firstNumerator = d1 - 1;
        const secondNumerator = 1;
        const difference = fraction(firstNumerator * d2 - secondNumerator * d1, denominator);
        return auto(structure, `Subtract ${secondNumerator}/${d2} from ${firstNumerator}/${d1}. Give the answer in simplest form.`, "fraction", difference, "Use a common denominator before subtracting.", `${firstNumerator}/${d1} - ${secondNumerator}/${d2} = ${difference}.`, { requireSimplest: true });
      }
      if (form === 2) return auto(structure, `A recipe uses ${n1}/${d1} cup of oats and ${n2}/${d2} cup of seeds. How much is used in all?`, "fraction", sum, "Rename the fractions with a common denominator.", `The total is ${sum} cups.`);
      if (difficultyLevel >= 6) {
        const mixedSum = fraction(denominator + numerator, denominator);
        return auto(structure, `Add 1 ${n1}/${d1} + ${n2}/${d2}. Give the answer as a fraction in simplest form.`, "fraction", mixedSum, "Rename the fractions with a common denominator. Include the whole.", `1 ${n1}/${d1} + ${n2}/${d2} = ${mixedSum}.`, { requireSimplest: true });
      }
      return auto(structure, `Sam adds ${n1}/${d1} + ${n2}/${d2} by adding both denominators. Find the correct sum.`, "fraction", sum, "Use equivalent fractions with a common denominator.", `The correct sum is ${sum}.`);
    }
    if (skill === "g5FractionMultiply") {
      const d1 = 2 + ((seed + growth) % 4), d2 = 3 + ((variant + growth) % 4), n1 = 1 + seed % (d1 - 1), n2 = 1 + variant % (d2 - 1), product = fraction(n1 * n2, d1 * d2);
      if (form === 0) return auto(structure, `Multiply ${n1}/${d1} x ${n2}/${d2}. Give the answer in simplest form.`, "fraction", product, "Multiply the numerators and denominators. Then simplify.", `${n1}/${d1} x ${n2}/${d2} = ${n1 * n2}/${d1 * d2} = ${product}.`, { requireSimplest: true });
      if (form === 1) return auto(structure, `A rectangle is ${n1}/${d1} m long and ${n2}/${d2} m wide. Find its area in square meters.`, "unit", { value: n1 * n2 / (d1 * d2), unit: "m^2" }, "Multiply the side lengths.", `${n1}/${d1} x ${n2}/${d2} = ${product} square meters.`);
      if (form === 2) return auto(structure, `Find ${n1}/${d1} of ${n2 * d1} objects.`, "integer", n1 * n2, "Divide into equal parts, then take the required number of parts.", `${n2 * d1} / ${d1} x ${n1} = ${n1 * n2}.`);
      if (difficultyLevel >= 6) return auto(structure, `How many 1/${d1}-cup servings are in ${n2} cups?`, "integer", n2 * d1, `Each cup contains ${d1} one-${d1 === 2 ? "half" : d1 === 3 ? "third" : d1 === 4 ? "fourth" : "fifth"} servings.`, `${n2} / (1/${d1}) = ${n2 * d1}.`, { standard: "5.NF.B.7" });
      return auto(structure, `Without multiplying, decide whether ${n1}/${d1} x ${n2}/${d2} is less than 1. Enter 1 for yes or 0 for no.`, "integer", 1, "Both positive factors are less than 1.", `The product ${product} is less than 1.`);
    }
    if (skill === "g5Volume") {
      const length = 2 + growth + (seed % 4), width = 2 + Math.floor(growth / 2) + (variant % 4), height = 2 + Math.floor(growth / 2) + ((seed + variant) % 3), volume = length * width * height;
      if (form === 0) return auto(structure, `Find the volume of a ${length} by ${width} by ${height} rectangular prism. Include cubic units.`, "unit", { value: volume, unit: "cubic units" }, "Multiply length, width, and height.", `${length} x ${width} x ${height} = ${volume} cubic units.`);
      if (form === 1) return auto(structure, `A prism has ${height} layers with ${length * width} cubes in each layer. How many unit cubes fill it?`, "integer", volume, "Multiply cubes per layer by layers.", `${length * width} x ${height} = ${volume}.`);
      if (form === 2) return auto(structure, `A box is ${length} units long, ${width} units wide, and ${height} units high. What is its volume?`, "unit", { value: volume, unit: "cubic units" }, "Volume measures three dimensions.", `The volume is ${volume} cubic units.`);
      return auto(structure, `A prism is ${length} units long, ${width} units wide, and ${height} units high. A student multiplies only ${length} x ${width}. What is the correct volume? Include cubic units.`, "unit", { value: volume, unit: "cubic units" }, "Include the height.", `${length} x ${width} x ${height} = ${volume} cubic units.`);
    }
    if (skill === "g5Coordinate") {
      const x = 1 + growth + (seed % 5), y = 1 + growth + (variant % 5);
      if (form === 0) return auto(structure, `Write the ordered pair for a point ${x} units right and ${y} units up from the origin. Separate the coordinates with a comma.`, "multipart", [x, y], "The horizontal coordinate comes first.", `The ordered pair is (${x}, ${y}).`);
      if (form === 1) return auto(structure, `A point is at (${x}, ${y}). What is its x-coordinate?`, "integer", x, "The x-coordinate is first.", `The x-coordinate is ${x}.`);
      if (form === 2) return auto(structure, `A map point is ${x} blocks east and ${y} blocks north of the origin. Give its ordered pair.`, "multipart", [x, y], "East is horizontal and comes first.", `The point is (${x}, ${y}).`);
      return auto(structure, `A student writes (${y}, ${x}) for a point ${x} units right and ${y} units up. Give the correct ordered pair.`, "multipart", [x, y], "Do not reverse x and y.", `The correct ordered pair is (${x}, ${y}).`);
    }
    throw new Error(`Unknown skill: ${skill}`);
  }

  function visualDescription(visual) {
    if (!visual) return undefined;
    if (visual.alt) return visual.alt;
    if (visual.type === "clock") return `An analog clock showing ${visual.hour}:${String(visual.minute).padStart(2, "0")}.`;
    if (visual.type === "bar") return `Bar graph. ${visual.values.map(([label, value]) => `${label}: ${value}`).join(". ")}.`;
    if (visual.type === "shape") return `A ${visual.shape}.`;
    if (visual.type === "angle") return `A right angle divided into ${visual.part} degrees and an unknown angle.`;
    return "A math diagram with the values stated in the question.";
  }

  function enrich(question, skill) {
    const guidance = skillGuidance[skill];
    const structureReasoning = {
      fluency: "calculate",
      conceptual: "represent",
      "word problem": "model",
      reasoning: "justify",
      drawing: "represent",
      explanation: "explain"
    };
    const representation = question.representation
      || (question.visual ? question.visual.type : question.structure === "word problem" ? "story-equation" : question.structure === "fluency" ? "equation" : "text");
    const family = question.family || `${skill}-${question.structure.replace(/\s+/g, "-")}`;
    const unknownPosition = question.unknownPosition || (question.answerType === "manual"
      ? "construction"
      : question.structure === "conceptual"
        ? "part"
        : question.structure === "word problem"
          ? "change"
          : question.structure === "reasoning"
            ? "relationship"
            : "result");
    const reasoningAction = question.reasoningAction || structureReasoning[question.structure] || "solve";
    const context = question.context || (question.structure === "word problem" ? "applied" : "pure-math");
    const repairKey = question.repairKey || `${skill}:${family}:${unknownPosition}`;
    const visual = question.visual ? { ...question.visual, alt: visualDescription(question.visual) } : undefined;
    const acceptableAlternatives = question.manual
      ? "The drawing or explanation must meet all rubric items. A parent must score it."
      : question.answerType === "letter-set" ? "Enter all correct letters in any order. Separate them with commas, spaces, or the word and. Do not repeat letters."
      : question.answerType === "text" ? "Capitalization and a leading article are optional."
      : question.answerType === "fraction"
        ? question.requireSimplest ? "The fraction must be equivalent and in simplest form." : "An equivalent fraction is accepted. Simplest form is not necessary."
        : question.answerType === "decimal" ? "An equivalent decimal is accepted. Trailing zeros are permitted."
        : question.answerType === "unit" ? `Give the stated value. Use the standard unit name or abbreviation for ${question.answer.unit}.`
        : question.answerType === "multipart" ? skill === "g5Coordinate"
          ? "Give the ordered pair with a comma. Spaces and parentheses are permitted."
          : "Give the quotient and remainder. Use a comma, a semicolon, or the word remainder."
        : "Give the exact whole number. Thousands separators are permitted.";
    return {
      ...question,
      family,
      unknownPosition,
      representation,
      reasoningAction,
      context,
      repairKey,
      ...(visual ? { visual } : {}),
      acceptableAlternatives,
      likelyMisconception: question.factPractice
        ? "The student uses an unrelated fact or misses the inverse operation."
        : question.likelyMisconception || guidance.misconception,
      followUp: question.factPractice
        ? `Practice the ${question.factOperation} fact family. Use one direct fact, one unknown, and one inverse fact.`
        : guidance.followUp
    };
  }

  function makeDiagnosticTask(skill, seed, variant, supported) {
    const n = 2 + seed % 4, m = 3 + variant % 4;
    const make = (family, prompt, right, wrong, reason, plan, standard, values, extra = {}) => {
      const reversed = seed % 2 === 0;
      const findError = variant % 2 === 1;
      const options = reversed ? [wrong, right] : [right, wrong];
      const choice = reversed !== findError ? "B" : "A";
      return authored(findError ? "reasoning" : "conceptual", `${skill}-${family}`, "relationship", "comparison", "diagnose", "pure-math",
        `${prompt} Choose ONE ${findError ? "incorrect" : "correct"} statement: A) ${options[0]} B) ${options[1]} Enter letter.`,
        "text", [choice],
        supported ? `Read: Find what is unknown. Plan: ${plan} Solve: Compare both choices. Check: Does your choice answer the question?`
          : `${plan} Check that the choice answers the question.`,
        `${choice} is the ${findError ? "incorrect" : "correct"} statement. ${reason}`,
        { ...(standard ? { standard } : {}), ...extra, practiceReasoning: family, practiceValues: values,
          likelyMisconception: findError
            ? `The student chooses the valid statement instead of the error. ${reason}`
            : `The student chooses the invalid statement. ${reason}` });
    };
    if (variant >= 120 && variant <= 167) {
      const mode = Math.floor((variant - 120) / 2), alternate = variant % 2 === 1;
      if (mode === 0) {
        const hour = 8 + seed % 3, startMinute = alternate ? 40 : 35, endMinute = alternate ? 50 : 45;
        return authored("reasoning", "g3Time-mixed-hour-minute-duration", "duration",
          "clock", "decompose", "schedule",
          `A trip starts at ${hour}:${startMinute} and ends at ${hour + 1}:${endMinute}. How many minutes does it last?`,
          "unit", { value: 70, unit: "min" },
          supported ? "Read: Find the time between the clocks. Plan: Count one hour and ten minutes. Solve: Convert to minutes. Check: Does it cross an hour?"
            : "Count one hour and ten minutes. Check the answer is in minutes.",
          `One hour and ten minutes make 70 minutes.`,
          { standard: "3.MD.A.1", auditValues: { hour, startMinute, endMinute, duration: 70 } });
      }
      if (mode === 1) {
        const hour = 8 + seed % 3, startMinute = alternate ? 40 : 45, endMinute = alternate ? 10 : 15;
        return authored("reasoning", "g3Time-minute-hand-interval", "duration",
          "clock", "analyze", "schedule",
          `A clock reads ${hour}:${startMinute}, then ${hour + 1}:${String(endMinute).padStart(2, "0")}. How many minutes passed, not clock numbers?`,
          "unit", { value: 30, unit: "min" },
          supported ? "Read: Find the elapsed minutes. Plan: Count by fives around the clock. Solve: Add each interval. Check: Minutes, not clock numbers."
            : "Count six five-minute spaces around the clock. Check the elapsed minutes.",
          `The minute hand moves six five-minute spaces. Six times five is 30 minutes.`,
          { standard: "3.MD.A.1", auditValues: { hour, startMinute, endMinute, duration: 30 },
            visual: { type: "clock", hour, minute: startMinute } });
      }
      if (mode === 2) {
        const whole = alternate ? 1 : 2, numerator = 3, denominator = 4;
        return make("mixed-fraction-recomposition",
          `Which equation renames ${whole} ${numerator}/${denominator} using fourths?`,
          `${whole} + ${numerator}/${denominator} = ${(whole * denominator + numerator)}/${denominator}`,
          `${whole} + ${numerator}/${denominator} = ${(whole + numerator)}/${denominator}`,
          `Each whole is ${denominator}/${denominator}. Count ${whole * denominator + numerator} fourths.`,
          "Rename each whole as fourths, then count all fourths.",
          "4.NF.B.3", { whole, numerator, denominator });
      }
      if (mode === 3) {
        const a = alternate ? [5, 5] : [6, 4], b = alternate ? [4, 6] : [8, 3];
        return make(alternate ? "equal-perimeter-different-areas" : "equal-area-different-perimeters",
          `Rectangle A is ${a[0]} by ${a[1]}. Rectangle B is ${b[0]} by ${b[1]}. Which comparison is correct?`,
          alternate ? "Same perimeter, different areas" : "Same area, different perimeters",
          "Same area and same perimeter",
          `Their areas are ${a[0] * a[1]} and ${b[0] * b[1]} square units. Their perimeters are ${2 * (a[0] + a[1])} and ${2 * (b[0] + b[1])} units.`,
          "Find each area and perimeter separately. Check the units.",
          "4.MD.A.3", { a, b });
      }
      if (mode === 4) {
        const angle = alternate ? 80 : 60;
        return make("angle-ray-invariance",
          alternate
            ? `A ${angle}-degree angle is rotated on a page. Which statement is true?`
            : `A ${angle}-degree angle has both rays extended. Which statement is true?`,
          `The angle stays ${angle} degrees`, `The angle becomes ${angle * 2} degrees`,
          "Turning the page or extending rays does not change the opening between them.",
          "Compare the opening, not the ray lengths or direction.",
          "4.MD.C.5", { angle });
      }
      if (mode === 5) {
        const total = 43, size = 8, quotient = 5, remainder = 3;
        return make("same-division-different-answer",
          alternate
            ? `${total} apples go into crates holding ${size} each. How many FULL crates are packed?`
            : `${total} people ride in vans holding ${size} each. How many vans seat EVERYONE?`,
          alternate ? `${quotient} full crates` : `${quotient + 1} vans`,
          alternate ? `${quotient + 1} full crates` : `${quotient} vans`,
          `${total} = ${size} x ${quotient} + ${remainder}. ${alternate ? "Only complete crates count." : "The remaining people need another van."}`,
          "Read what the question counts. Decide what happens to the remainder.",
          "4.OA.A.3", { total, size, quotient, remainder, fullOnly: alternate });
      }
      if (mode === 6) {
        const box = alternate ? [5, 5, 2] : [6, 4, 2], solid = alternate ? [10, 5, 1] : [8, 3, 2];
        return make("equal-volume-not-fit",
          `A box is ${box.join(" by ")} units inside. A solid is ${solid.join(" by ")}. Both have equal volume. Must it fit?`,
          "Equal volume does not guarantee a fit", "Equal volume guarantees a fit",
          `Both volumes are ${box.reduce((a, b) => a * b)} cubic units. The solid's longest edge exceeds the box's inside diagonal.`,
          "Check all three dimensions, not only total cubes.",
          "5.MD.C.5", { box, solid },
          { visual: { type: "prism", length: box[0], width: box[1], height: box[2],
            alt: `The container has inside dimensions ${box.join(" by ")} units.` } });
      }
      if (mode === 7) {
        const factor = 12 + seed % 4, near = alternate ? 98 : 99, gap = 100 - near;
        return make("near-hundred-compensation",
          `Which expression finds ${factor} x ${near} by adjusting from ${factor} x 100?`,
          `${factor} x (100 - ${gap})`, `${factor} x (100 + ${gap})`,
          `${near} is ${gap} less than 100, so subtract ${factor * gap} from ${factor * 100}.`,
          "Compare the factor with 100. Check whether the correction adds or subtracts.",
          "5.NBT.B.5", { factor, near, gap });
      }
      if (mode === 8) {
        const cups = alternate ? 3 : 2, parts = 4;
        return make("division-serving-story",
          `A pitcher holds ${cups} cups. Each serving is 1/${parts} cup. Which equation counts the servings?`,
          `${cups} / (1/${parts}) = ${cups * parts}`, `${cups} x (1/${parts}) = ${cups}/${parts}`,
          `Each cup holds ${parts} servings, so ${cups} cups hold ${cups * parts}.`,
          "Decide whether to count servings or find a fraction of the pitcher.",
          "5.NF.B.7", { cups, parts });
      }
      if (mode === 9) {
        const digits = alternate ? [2, 3, 4, 5] : [1, 2, 3, 4], [a, b, c, d] = digits;
        return make("greatest-two-factor-product",
          `Use each digit ${digits.join(", ")} once to make two 2-digit factors. Which product is greatest?`,
          `${d}${a} x ${c}${b}`, `${d}${b} x ${c}${a}`,
          `The balanced factors ${d}${a} and ${c}${b} give the greatest product.`,
          "Compare candidate products, not only the largest single factor.",
          "5.NBT.B.5", { digits });
      }
      if (mode === 10) {
        return make("shape-class-inclusion",
          alternate ? "Which statement about triangle types is always true?"
            : "Which statement about squares and rectangles is always true?",
          alternate ? "An equilateral triangle is isosceles" : "Every square is a rectangle",
          alternate ? "An isosceles triangle is equilateral" : "Every rectangle is a square",
          "A more specific shape keeps the attributes of its broader class.",
          "Check the defining attributes in both directions.",
          "5.G.B.3", { alternate });
      }
      if (mode === 11) {
        const step = alternate ? 8 : 6;
        return make("multiple-pattern-next",
          `The pattern is ${step}, ${step * 2}, ${step * 3}, __. Which number comes next?`,
          `Next is ${step * 4}`, `Next is ${step * 3 + 3}`,
          `Each step adds ${step}, so the next multiple is ${step * 4}.`,
          "Find the repeated change before extending the pattern.",
          "4.OA.C.5", { step });
      }
      if (mode === 12) {
        const start = alternate ? 0.49 : 0.29, end = alternate ? 0.9 : 0.7, first = 0.01, second = 0.4;
        return make("decimal-count-up-difference",
          `Count up from ${start.toFixed(2)} to ${end.toFixed(2)}. Which two jumps find the difference?`,
          "0.01 then 0.40", "0.01 then 0.41",
          `${start.toFixed(2)} + 0.01 + 0.40 = ${end.toFixed(2)}. The difference is 0.41.`,
          "First reach the next tenth. Check that both jumps total the difference.",
          "5.NBT.B.7", { start, end, first, second });
      }
      if (mode === 13) {
        const quarters = alternate ? 3 : 1;
        return make("measuring-cup-combination",
          `A recipe needs ${quarters === 1 ? "3/4" : "5/4"} cup. Which combination of measuring cups gives exactly that amount?`,
          `1/2 cup and ${quarters} quarter-cup ${quarters === 1 ? "measure" : "measures"}`,
          `1/2 cup and ${quarters + 1} quarter-cup measures`,
          `Two quarter-cups make 1/2 cup. The total is ${(2 + quarters)}/4 cup.`,
          "Count both halves and quarters in fourths. Check the target.",
          "4.NF.B.3", { quarters });
      }
      if (mode === 14) {
        return make("fraction-pieces-once",
          "Use the pieces 1/2, 1/4, 1/8, 1/8 once EACH. Which equation makes one whole?",
          "1/2+1/4+1/8+1/8=1", "1/2+1/4+1/8-1/8=1",
          "Four eighths, two eighths, and two eighths make eight eighths.",
          "Use every given fraction exactly once. Check the total equals one.",
          "4.NF.B.3", { pieces: [4, 2, 1, 1], denominator: 8 }, { reasoningAction: "evaluate" });
      }
      if (mode === 15) {
        const target = alternate ? 36 : 24;
        const choices = alternate ? [[3, 3, 4], [1, 6, 6], [3, 3, 3], [2, 4, 5]]
          : [[2, 3, 4], [1, 4, 6], [2, 2, 5], [3, 3, 3]];
        return authored("reasoning", "g5Volume-fixed-volume-dimension-choices", "dimension",
          "dimension-list", "classify", "geometry",
          `Choose ALL dimension sets with volume ${target}: A) ${choices[0].join("x")} B) ${choices[1].join("x")} C) ${choices[2].join("x")} D) ${choices[3].join("x")}. Enter letters.`,
          "letter-set", ["A", "B"],
          supported ? "Read: Choose ALL valid sets. Plan: Multiply each triple. Solve: Record every match. Check: Both the volume and the full list."
            : "Multiply each set of three dimensions. Check every option before choosing all matches.",
          `A and B each have volume ${target} cubic units. C and D do not.`,
          { standard: "5.MD.C.5", auditValues: { target, choices } });
      }
      if (mode === 16) {
        const cups = alternate ? 3 : 2;
        return make("division-story-match",
          `Which story matches ${cups} / (1/4)?`,
          `${cups} cups split into quarter-cup servings`, `1/4 cup shared among ${cups} people`,
          `There are ${cups * 4} quarter-cup servings in ${cups} cups.`,
          "Identify the whole amount and the size of each serving.",
          "5.NF.B.7", { cups, parts: 4 });
      }
      if (mode === 17) {
        const counts = alternate ? [1, 1, 2] : [2, 1, 2];
        const quarters = counts[0] + 2 * counts[1] + 3 * counts[2];
        return authored("reasoning", "g5FractionAdd-fraction-line-plot-total", "result",
          "line-plot", "combine", "measurement",
          "The line plot shows ribbon lengths in meters. Add ALL the lengths. Give a fraction in simplest form.",
          "fraction", fraction(quarters, 4),
          supported ? "Read: Add ALL lengths. Plan: Count each stack. Solve: Use common fourths. Check: Each mark counts once."
            : "Count each stack. Convert to fourths and check every mark.",
          `The marks total ${quarters}/4 = ${fraction(quarters, 4)} meters.`,
          { standard: "5.MD.B.2", requireSimplest: true, auditValues: { counts, quarters },
            visual: { type: "linePlot", unit: "m", values: [["1/4", counts[0]], ["1/2", counts[1]], ["3/4", counts[2]]],
              alt: `Ribbon lengths in meters. 1/4: ${counts[0]} marks. 1/2: ${counts[1]} mark. 3/4: ${counts[2]} marks.` } });
      }
      if (mode === 18) {
        const xStep = alternate ? 3 : 2, yStep = alternate ? 2 : 3;
        return make("paired-coordinate-rule",
          `Points are (${xStep}, ${yStep}), (${2 * xStep}, ${2 * yStep}), (${3 * xStep}, ${3 * yStep}). Which pair comes next?`,
          `(${4 * xStep}, ${4 * yStep})`, `(${4 * yStep}, ${4 * xStep})`,
          `Each x grows by ${xStep} and each y grows by ${yStep}.`,
          "Track the x- and y-patterns separately before combining them.",
          "5.OA.B.3", { xStep, yStep });
      }
      if (mode === 19) {
        const length = alternate ? 7 : 8, width = alternate ? 6 : 5, perimeter = 2 * (length + width);
        return make("perimeter-missing-side",
          `A rectangle has perimeter ${perimeter} units and one side ${length} units. Which equation finds the other side?`,
          `2 x (${length} + __) = ${perimeter}`, `${length} x __ = ${perimeter}`,
          `Two lengths and two widths make ${perimeter}. The other side is ${width} units.`,
          "Perimeter follows the outside edge. Check both pairs of sides.",
          "4.MD.A.3", { length, width, perimeter });
      }
      if (mode === 20) {
        const start = alternate ? 3 : 12, end = start + 3;
        return make("clock-quarter-turn-angle",
          `A clock hand turns clockwise from ${start} to ${end}. Which angle did it turn through?`,
          "A 90-degree angle", "A 15-degree angle",
          "Three hour spaces make a quarter turn, which is 90 degrees.",
          "Measure the turn, not the number of clock minutes.",
          "4.MD.C.5", { start, end, angle: 90 });
      }
      if (mode === 21) {
        const holes = alternate ? 3 : 2;
        return make("unfolded-symmetry-count",
          `Paper is folded in half. ${holes} holes are punched through BOTH layers away from the fold. How many appear unfolded?`,
          `${holes * 2} holes`, `${holes} holes`,
          `Each punch makes a matching hole on both halves: ${holes * 2} holes.`,
          "Account for both layers. Check each hole has a reflected match.",
          "4.G.A.3", { holes });
      }
      if (mode === 22) {
        const factor = alternate ? 4 : 3, other = alternate ? 0.4 : 0.3, area = factor * 0.2;
        return make("same-decimal-area-products",
          `Which pair of side-length products BOTH gives ${area.toFixed(1)} square units of area?`,
          `0.2 x ${factor}, ${other.toFixed(1)} x 2`, `0.2 x ${factor}, 0.2 x 2`,
          `Both correct products equal ${area.toFixed(1)}. Changing only one dimension changes the other area.`,
          "Multiply both side-length pairs. Check the two areas match.",
          "5.NBT.B.7", { factor, other, area });
      }
      const numerator = 3, denominator = 4, secondNumerator = alternate ? 3 : 1, secondDenominator = alternate ? 4 : 2;
      return make("fraction-area-half-benchmark",
        `A rectangle measures ${numerator}/${denominator} by ${secondNumerator}/${secondDenominator} meter. Is its area above or below 1/2 square meter?`,
        alternate ? "Above 1/2 square meter" : "Below 1/2 square meter",
        alternate ? "Below 1/2 square meter" : "Above 1/2 square meter",
        `The area is ${numerator * secondNumerator}/${denominator * secondDenominator} square meter.`,
        "Estimate from half, then multiply to check the area.",
        "5.NF.B.5", { numerator, denominator, secondNumerator, secondDenominator });
    }
    if (skill === "g1Add" || skill === "g2Add") {
      if ((variant === 108 || variant === 109) && skill === "g1Add") {
        const first = 8 + seed % 2, second = 5 + seed % 2, toTen = 10 - first;
        return make("make-ten-step", `To add ${first} + ${second}, which expression makes ten first?`,
          `${first} + ${toTen} + ${second - toTen}`,
          `${first} + ${second} + ${toTen}`,
          `Split ${second} into ${toTen} and ${second - toTen}. Then ${first} + ${toTen} makes ten.`,
          "Split the second number to complete ten.", "1.OA.C.6", { first, second, toTen });
      }
      if ((variant === 108 || variant === 109) && skill === "g2Add") {
        const start = 20 + seed % 5 * 5, jump = 20, end = start + jump;
        return make("number-line-jumps", `Start at ${start} on the number line. Move two jumps of ten right. Which equation finds the landing point?`,
          `${start} + 20 = ${end}`, `${start} - 20 = ${start - jump}`,
          `Two moves right add 20, so the point is ${end}.`,
          "Read the start, count the jumps, then check their direction.", "2.MD.B.6",
          { start, jump, end },
          { visual: { type: "numberLine", min: 0, max: 100, divisions: 10,
            points: [{ value: start, label: "Start" }],
            alt: `A number line from 0 to 100 in steps of 10. Start is at ${start}.` } });
      }
      const start = skill === "g1Add" ? 7 + seed % 5 : 34 + seed % 18;
      return make("unknown-story", `${start} tokens were in a box. ${n} were taken out. How many are left? Which equation finds the amount left?`,
        `${start} - ${n} = __`, `${start} + ${n} = __`, "Taking out makes the amount smaller.", "Match the change in the story to an operation.",
        skill === "g1Add" ? "1.OA.A.1" : "2.OA.A.1", { start, change: n },
        skill === "g1Add" ? { visual: tapeModel(start - n, n, start, "tokens") } : undefined);
    }
    if (skill === "g1Place" || skill === "g2Place") {
      if (skill === "g2Place" && (variant === 108 || variant === 109)) {
        const hundreds = 2 + seed % 5, tens = 4 + seed % 4;
        const greater = hundreds * 100 + tens * 10 + 1, smaller = hundreds * 100 + (tens - 1) * 10 + 9;
        return make("three-digit-comparison",
          `Compare ${greater} and ${smaller}. Which reason identifies the greater number?`,
          `${greater} has more tens`, `${smaller} has more ones`,
          `Both have ${hundreds} hundreds. ${greater} has one more ten than ${smaller}.`,
          "Compare hundreds, then tens, before looking at ones.",
          "2.NBT.A.4", { hundreds, tens, greater, smaller });
      }
      const tens = 3 + seed % 5, ones = 2 + variant % 6, value = 10 * tens + ones;
      if (skill === "g2Place") {
        const hundreds = 2 + seed % 5;
        if (ones % 2) return make("hundred-rebundle-model",
          `A number has ${hundreds - 1} ${hundreds === 2 ? "hundred" : "hundreds"}, ${tens + 10} tens, and ${ones} ones. Ten tens become one hundred. Which description keeps its value?`,
          `${hundreds} hundreds, ${tens} tens, ${ones} ones`,
          `${hundreds - 1} ${hundreds === 2 ? "hundred" : "hundreds"}, ${tens} tens, ${ones} ones`,
          "Ten tens become one hundred, so the value does not change.",
          "Remove ten tens when you add one hundred.", "2.NBT.A.1",
          { hundreds, tens, ones, value: 100 * hundreds + value });
        return make("hundred-exchange-model",
          `A number has ${hundreds} hundreds, ${tens} tens, and ${ones} ones. One hundred becomes ten tens. Which description keeps its value?`,
          `${hundreds - 1} ${hundreds === 2 ? "hundred" : "hundreds"}, ${tens + 10} tens, ${ones} ones`,
          `${hundreds} hundreds, ${tens + 10} tens, ${ones} ones`,
          "One hundred and ten tens have the same value.",
          "Remove one hundred when you add ten tens.", "2.NBT.A.1",
          { hundreds, tens, ones, value: 100 * hundreds + value });
      }
      if (skill === "g1Place" && seed % 3 === 0) {
        return make("exchange-missing-ones",
          `A number has ${tens} tens and ${ones} ones. After one ten is exchanged, how many loose ones are there?`,
          `${ones + 10} ones`, `${ones} ones`,
          `The ${ones} loose ones join ten ones from the traded ten. There are ${ones + 10} loose ones.`,
          "Trade one ten for ten ones. Count all loose ones after the trade.",
          "1.NBT.B.2", { tens, ones, value });
      }
      return make("exchange-model", `A collection has ${tens} tens and ${ones} ones. One ten becomes ten ones. Which description has the SAME value?`,
        `${tens - 1} tens and ${ones + 10} ones`, `${tens} tens and ${ones + 10} ones`,
        "Exchanging one ten for ten ones keeps the total unchanged.", "Remove one ten when ten ones are added.",
        skill === "g1Place" ? "1.NBT.B.2" : "2.NBT.A.1", { tens, ones, value });
    }
    if (skill === "g1Compare" || skill === "g5Place" || skill === "g4Decimal") {
      if (skill === "g5Place" && (variant === 114 || variant === 115)) {
        const grams = variant === 114 ? 750 : 850, kilograms = (grams / 1000).toFixed(2);
        return make("kilograms-to-grams",
          `A bag weighs ${kilograms} kg. One kg is 1000 g. Which expression gives its mass in grams?`,
          `${kilograms} x 1000`, `${kilograms} x 100`,
          `${kilograms} x 1000 = ${grams} grams.`,
          "Read the units, then choose the factor. Check the converted mass.",
          "5.MD.A.1", { grams, kilograms });
      }
      if (skill === "g5Place" && [110, 111, 112, 113].includes(variant)) {
        if (variant <= 111) {
          const cents = 20 + seed % 6, measure = (cents / 100).toFixed(2);
          return make("decimal-equal-lengths",
            `Four ribbons are each ${measure} meter long. Which expression finds their total length?`,
            `${measure} x 4`, `${measure} + 4`,
            `Four equal lengths total ${(cents * 4 / 100).toFixed(2)} meters.`,
            "Count equal ribbons. Check whether the result needs multiplication.", "5.NBT.B.7",
            { cents, measure, groups: 4 });
        }
        const cents = seed % 2 ? 84 : 96, total = (cents / 100).toFixed(2);
        return make("decimal-equal-shares",
          `${total} liter is shared equally among 4 cups. Which expression finds the amount in ONE cup?`,
          `${total} / 4`, `${total} x 4`,
          `Each cup gets ${(cents / 400).toFixed(2)} liter.`,
          "Share the whole among four cups. Check the answer is smaller.", "5.NBT.B.7",
          { cents, total, groups: 4 });
      }
      if (skill === "g5Place" && (variant === 108 || variant === 109)) {
        const tenths = 12 + seed % 5, value = (tenths / 10).toFixed(1), scaled = tenths * 10;
        return make("power-of-ten-place-shift",
          `Which equation shows what happens when ${value} is multiplied by 100?`,
          `${value} x 100 = ${scaled}`, `${value} x 100 = ${tenths}`,
          `Multiplying by 100 makes each digit worth 100 times as much. The result is ${scaled}.`,
          "Track one digit through two place-value shifts.", "5.NBT.A.2", { tenths, value, scaled });
      }
      if (skill === "g1Compare") {
        const a = 40 + 10 * (seed % 3) + 8, b = a + 10 - n;
        if (b % 10 === 4) return make("ones-vs-tens-error",
          `Mina says ${a} is greater than ${b} because ${a} has more ones. Which place decides the greater number?`,
          "The tens place", "The ones place",
          `${b} is greater because its tens digit is larger, even though ${a} has more ones.`,
          "Compare tens before ones.", "1.NBT.B.3", { a, b });
        return make("place-comparison", `Mina compares ${a} and ${b}. Which reason shows the greater number?`,
          `${b} has more tens`, `${a} has more ones`, `The greater number is ${b} because its tens count is larger.`,
          "Compare the highest place first.", "1.NBT.B.3", { a, b });
      }
      const a = (30 + seed % 40) / 100, b = a - 0.001;
      if (skill === "g4Decimal") {
        const hundredths = 30 + seed % 40;
        if (hundredths % 5 <= 1) return make("hundredths-equivalence",
          `Mina writes ${Math.floor(hundredths / 10) / 10} as ${Math.floor(hundredths / 10) / 10}0. Which statement about the zeros is true?`,
          "They are equal", "The extra zero increases the value",
          "A trailing zero does not change the number of tenths.", "Count the tenths in each decimal.",
          "4.NF.C.6", { tenths: Math.floor(hundredths / 10) });
        return make("hundredths-comparison",
          `Which decimal is greater: ${(hundredths / 100).toFixed(2)} or ${((hundredths - 1) / 100).toFixed(2)}?`,
          `${(hundredths / 100).toFixed(2)} has more hundredths`,
          `${((hundredths - 1) / 100).toFixed(2)} has more hundredths`,
          `${hundredths} hundredths is greater than ${hundredths - 1} hundredths.`,
          "Compare the hundredths after aligning the decimal places.",
          "4.NF.C.6", { hundredths });
      }
      return make("decimal-place-comparison", `Compare ${a.toFixed(2)} and ${b.toFixed(3)}. Which comparison is correct?`,
        `${a.toFixed(2)} is greater`, `${b.toFixed(3)} is greater because it has more digits`,
        `${a.toFixed(2)} equals ${a.toFixed(3)}, which is greater than ${b.toFixed(3)}.`,
        "Align the decimal places.", skill === "g5Place" ? "5.NBT.A.3" : "4.NF.C.6", { a, b });
    }
    if (skill === "g1Measure" || skill === "g2Measure") {
      if (skill === "g1Measure" && (variant === 108 || variant === 109)) {
        const [first, middle, last] = seed % 2 ? ["Red", "Blue", "Gold"] : ["Green", "Purple", "Orange"];
        return make("indirect-length-order",
          `The ${first} ribbon is longer than the ${middle} ribbon. The ${middle} ribbon is longer than the ${last} ribbon. Which is shortest?`,
          `The ${last} ribbon`, `The ${middle} ribbon`,
          `${last} is shorter than ${middle}, which is shorter than ${first}.`,
          "Compare both statements before choosing the shortest ribbon.",
          "1.MD.A.1", { first, middle, last });
      }
      const start = 2 + seed % 4, end = start + 7 + variant % 6;
      if (skill === "g1Measure" && seed % 3 === 0) {
        return make("unit-tile-error",
          `A strip has ${start} red and ${end - start} blue 1 cm tiles touching end to end. Someone counts only the blue tiles. Which check finds the FULL length?`,
          `Count all ${end} tiles`, `Count just ${end - start} blue tiles`,
          `All ${end} tiles cover the strip. Both colors count.`,
          "Read: both groups cover the strip. Plan: count every 1 cm tile. Check: no tile is skipped.",
          "1.MD.A.2", { start, end }, { visual: unitTileModel(start, end - start) });
      }
      if (skill === "g1Measure") return make("unit-tile-count",
        `A strip has ${start} red and ${end - start} blue 1 cm tiles touching end to end. Which method finds its FULL length?`,
        `Add ${start} and ${end - start} tiles`, `Count just ${end - start} blue tiles`,
        `Both colors cover the strip. ${start} + ${end - start} = ${end} cm.`,
        "Read: each tile is 1 cm. Plan: count both groups. Check: all tiles touch, with no gaps.",
        "1.MD.A.2", { start, end }, { visual: unitTileModel(start, end - start) });
      return make("ruler-spaces", `A strip begins at ruler mark ${start} cm and ends at ${end} cm. Which method finds its length?`,
        `Subtract ${start} from ${end}`, `Count all the marks from 0 through ${end}`,
        `The distance from ${start} to ${end} is ${end - start} cm, not the number of ruler marks.`,
        "Count spaces between the endpoints.", "2.MD.A.1",
        { start, end });
    }
    if (skill === "g1Time" || skill === "g2Time") {
      const hour = 2 + seed % 8, minutes = skill === "g1Time" ? 30 : 5 * (2 + variant % 7);
      return make("time-hands", `A clock reads ${hour}:${String(minutes).padStart(2, "0")}. Which hand shows ${minutes} minutes?`,
        "The minute hand", "The hour hand", "The minute hand measures minutes past the hour.",
        "Use the minute value, not the hour number.", skill === "g1Time" ? "1.MD.B.3" : "2.MD.C.7",
        { hour, minutes }, { visual: { type: "clock", hour, minute: minutes } });
    }
    if (skill === "g1Data" || skill === "g2Data" || skill === "g3Data") {
      if (skill === "g1Data" && variant === 101) {
        const apples = 3 + seed % 3, pears = 2 + seed % 2;
        return make("graph-transfer-total",
          `A chart shows ${apples} apple votes and ${pears} pear votes. One pear vote moves to apples. Which total stays the SAME?`,
          `${apples + pears} votes in all`, `${apples + pears + 1} votes in all`,
          "Moving a vote between categories does not add a vote to the chart.",
          "Count all votes before and after the move.",
          "1.MD.C.4", { apples, pears, total: apples + pears },
          { visual: { type: "bar", scale: 1, values: [["Apples", apples], ["Pears", pears]] } });
      }
      if ((variant === 108 || variant === 109) && skill === "g2Data") {
        const atFour = 3 + seed % 2 + Number(variant === 109), atFive = 1 + seed % 2, difference = atFour - atFive;
        return make("line-plot-comparison",
          "Each X on the line plot marks one length. Which statement compares the 4 cm and 5 cm lengths?",
          `4 cm has ${difference} more marks`, `5 cm has ${difference} more marks`,
          `Count each stack of X marks. ${atFour} - ${atFive} = ${difference}.`,
          "Read both stacks before comparing. Check which length has more marks.",
          "2.MD.D.9", { atFour, atFive, difference },
          { visual: { type: "linePlot", values: [[3, 2], [4, atFour], [5, atFive], [6, 2]],
            alt: `Line plot of lengths in centimeters. 3 cm: 2 marks. 4 cm: ${atFour} marks. 5 cm: ${atFive} marks. 6 cm: 2 marks.` } });
      }
      const scale = skill === "g3Data" ? 2 + seed % 3 : 1, bars = 3 + variant % 4;
      return make("graph-key", `A graph shows ${bars} blocks for red. Its key says each block means ${scale} ${scale === 1 ? "vote" : "votes"}. Which count is red?`,
        `${bars * scale} votes`, `${bars + scale} votes`, `${bars} blocks each mean ${scale} votes, so red has ${bars * scale}.`,
        "Apply the key to each block.", skill === "g3Data" ? "3.MD.B.3" : skill === "g2Data" ? "2.MD.D.10" : "1.MD.C.4",
        { bars, scale }, { visual: { type: "bar", scale, values: [["Red", bars * scale], ["Blue", (bars - 1) * scale]] } });
    }
    if (skill === "g1Shapes" || skill === "g2Shapes") {
      if (skill === "g1Shapes" && variant === 101) {
        return make("unequal-halves-evidence",
          "Someone calls the narrow piece one half because there are two pieces. Which statement checks the claim?",
          "The two pieces must have equal size", "Two pieces always make halves",
          "The parts have different areas, so neither is one half of the whole.",
          "Check size, not only the number of pieces.",
          "1.G.A.3", { parts: 2 },
          { visual: { type: "fractionBar", parts: 2, shaded: 1, unequal: true } });
      }
      if ((variant === 108 || variant === 109) && skill === "g1Shapes") {
        return make("shape-defining-attribute",
          variant === 108 ? "Which attribute identifies a triangle?" : "A triangle is turned on its side. Which attribute stays the same?",
          "It has three straight sides", "It has four straight sides",
          "Turning a triangle does not change its three straight sides.",
          "Count straight sides, not the direction the shape faces.",
          "1.G.A.1", { sides: 3 });
      }
      if ((variant === 108 || variant === 109) && skill === "g2Shapes") {
        const sides = variant === 108 ? 5 : 6;
        return make("polygon-attribute-match",
          `A shape has ${sides} straight sides and ${sides} corners. Which name matches those attributes?`,
          sides === 5 ? "A pentagon" : "A hexagon", sides === 5 ? "A hexagon" : "A pentagon",
          `A ${sides === 5 ? "pentagon" : "hexagon"} has ${sides} straight sides.`,
          "Count sides and corners before naming the shape.",
          "2.G.A.1", { sides });
      }
      const parts = skill === "g1Shapes" ? seed % 2 ? 2 : 4 : 3 + seed % 2;
      if (skill === "g1Shapes" && seed % 3 === 0) {
        return make("equal-shares-repair",
          `This rectangle has ${parts} unequal pieces. Which change makes equal shares?`,
          "Make the pieces equal in size", `Call each piece one ${parts === 2 ? "half" : "fourth"}`,
          "Naming the pieces does not make their sizes equal.",
          "Compare the size of every piece before naming a share.",
          "1.G.A.3", { parts },
          { visual: { type: "fractionBar", parts, shaded: 1, unequal: true } });
      }
      return make("equal-shares", `A rectangle has ${parts} pieces. One piece is wider than the others. Which statement is correct?`,
        "The pieces are not equal shares", `Each piece is one ${parts === 2 ? "half" : parts === 3 ? "third" : "fourth"}`,
        "Shares must have equal area, not just the same whole.", "Compare the size of every piece.",
        skill === "g1Shapes" ? "1.G.A.3" : "2.G.A.3", { parts },
        { visual: { type: "fractionBar", parts, shaded: 1, unequal: true } });
    }
    if (skill === "g2Money") {
      const quarters = 1 + seed % 3, dimes = 1 + (seed + variant) % 3;
      if (variant % 3 === 0) {
        const paid = quarters * 25 + dimes * 10, change = seed % 2 ? 10 : 20, price = paid - change;
        return make("coin-change-plan",
          `A snack costs ${price} cents. You pay with ${quarters} ${quarters === 1 ? "quarter" : "quarters"} and ${dimes} ${dimes === 1 ? "dime" : "dimes"}. Which plan finds your change?`,
          `Find ${paid} - ${price}`, `Find ${price} - ${paid}`,
          `The coins are worth ${paid} cents. Subtract the price to get ${change} cents change.`,
          "Value the coins, then subtract the price from that value.", "2.MD.C.8",
          { quarters, dimes, paid, price, change });
      }
      if (variant % 3 === 1) {
        const exchangedDimes = 2 + (seed + variant) % 3;
        return make("equal-value-exchange",
          `A purse has ${exchangedDimes} dimes. Replace them with nickels. Which choice has the SAME value?`,
          `${exchangedDimes * 2} nickels`, `${exchangedDimes} nickels`,
          `Each dime has the same value as two nickels. ${exchangedDimes} dimes equal ${exchangedDimes * 2} nickels.`,
          "Compare coin values, not coin counts.", "2.MD.C.8",
          { dimes: exchangedDimes, nickels: exchangedDimes * 2 },
          { representation: "coin-exchange", reasoningAction: "exchange", context: "coins" });
      }
      return make("coin-values", `A purse has ${quarters} ${quarters === 1 ? "quarter" : "quarters"} and ${dimes} ${dimes === 1 ? "dime" : "dimes"}. Which expression gives the total cents?`,
        `${quarters} x 25 + ${dimes} x 10`, `${quarters} + ${dimes}`,
        `Each quarter is 25 cents and each dime is 10 cents, so the total is ${quarters * 25 + dimes * 10} cents.`,
        "Use the value of each coin, not the count of coins.", "2.MD.C.8", { quarters, dimes });
    }
    if (skill === "g2Groups" || skill === "g3Multiply" || skill === "g3Division") {
      if (skill === "g2Groups" && (variant === 108 || variant === 109)) {
        const pairs = 5 + seed % 3, left = variant - 108, total = pairs * 2 + left;
        return make("odd-even-pair-check",
          `Arrange ${total} counters in pairs. Which statement describes them?`,
          left ? `${total} is odd: one leftover` : `${total} is even: no leftovers`,
          left ? `${total} is even: no leftovers` : `${total} is odd: one leftover`,
          `${total} makes ${pairs} pairs${left ? " and one left over" : " with none left over"}.`,
          "Match counters in pairs. Check whether one is left.", "2.OA.C.3",
          { pairs, left, total });
      }
      const groups = skill === "g2Groups" ? 3 + seed % 3 : 3 + seed % 4;
      const each = 2 + variant % (skill === "g2Groups" ? 4 : 5), total = groups * each;
      if (skill === "g2Groups") return make("array-equation", `${groups} rows have ${each} objects in each row. Which equation counts ALL the objects?`,
        `${Array(groups).fill(each).join("+")} = __`, `${groups} + ${each} = __`,
        `${groups} equal rows of ${each} make ${total} objects.`, "Add the same row size once per row.",
        "2.OA.C.4", { groups, each, total });
      return make("groups-model", `${total} objects are shared evenly among ${groups} trays. Which equation finds the number in each tray?`,
        `${total} / ${groups} = __`, `${total} x ${groups} = __`,
        `Dividing ${total} into ${groups} equal groups gives ${each} in each tray.`,
        "Identify the total, group count, and unknown group size.",
        skill === "g2Groups" ? "2.OA.C.4" : skill === "g3Multiply" ? "3.OA.A.3" : "3.OA.A.3",
        { groups, each, total });
    }
    if (skill === "g3Patterns" || skill === "g5Expressions") {
      const first = 2 + seed % 4, second = first + 2, steps = 3 + variant % 4;
      return make("pattern-difference", `Two patterns start at ${n}. Pattern A adds ${first} each step. Pattern B adds ${second}. After ${steps} steps, how far apart are they?`,
        `${steps} x (${second} - ${first})`, `${second} - ${first}`,
        `The difference grows by ${second - first} at each step, so it is ${steps * (second - first)}.`,
        "Compare one step, then count all steps.", skill === "g3Patterns" ? "3.OA.D.9" : "5.OA.B.3",
        { first, second, steps });
    }
    if (skill === "g3Fraction" || skill === "g4Fraction") {
      const d = skill === "g3Fraction" ? 4 + seed % 3 : 6 + seed % 3, numerator = 2 + variant % 2;
      if (skill === "g4Fraction" && variant % 3 === 0) {
        const count = 2 + seed % 3;
        return make("fraction-times-whole",
          `${count} equal ribbon pieces measure ${numerator}/${d} meter each. Which expression finds their TOTAL length?`,
          `${count} x ${numerator}/${d}`, `${count} + ${numerator}/${d}`,
          `Add ${count} equal fraction lengths: ${count} x ${numerator}/${d} = ${count * numerator}/${d} meters.`,
          "Count the equal pieces, then multiply by the length of one piece.",
          "4.NF.B.4", { count, numerator, d });
      }
      return make("fraction-same-whole", `Two SAME-size strips show ${numerator}/${d} and ${numerator}/${d + 1}. Which comparison is correct?`,
        `${numerator}/${d} is greater`, `${numerator}/${d + 1} is greater because ${d + 1} is larger`,
        `The same whole divided into ${d} parts has larger parts than one divided into ${d + 1}.`,
        "Compare the size of one equal part.", skill === "g3Fraction" ? "3.NF.A.3" : "4.NF.A.2",
        { numerator, d }, { visual: fractionPairModel(numerator, d, d + 1) });
    }
    if (skill === "g3Time") {
      const h = 8 + seed % 3, start = 40 + variant % 4 * 5, end = (start + 35) % 60;
      return make("hour-crossing", `An activity runs from ${h}:${start} to ${h + 1}:${String(end).padStart(2, "0")}. Which plan finds its duration?`,
        `Count ${60 - start} to ${h + 1}:00 and ${end} more`, `Subtract ${start} from ${end}`,
        `Crossing the hour gives ${60 - start} + ${end} = ${60 - start + end} minutes.`,
        "Bridge to the next hour.", "3.MD.A.1", { h, start, end });
    }
    if (skill === "g3Area" || skill === "g3Perimeter") {
      const length = 5 + seed % 4, width = 3 + variant % 3;
      return make("area-or-perimeter", `A ${length} by ${width} rectangle needs ${skill === "g3Area" ? "square tiles to cover its surface" : "trim around its outside edge"}. Which model finds the amount?`,
        skill === "g3Area" ? `${length} x ${width} square units` : `${length} + ${width} + ${length} + ${width} units`,
        skill === "g3Area" ? `${length} + ${width} units` : `${length} x ${width} square units`,
        skill === "g3Area" ? `Rows times columns give ${length * width} square units.` : `All four outer sides total ${2 * (length + width)} units.`,
        skill === "g3Area" ? "Count covering tiles." : "Trace the whole outside edge.",
        skill === "g3Area" ? "3.MD.C.7" : "3.MD.D.8", { length, width });
    }
    if (skill === "g4Place") {
      if (variant === 108 || variant === 109) {
        const digit = 2 + seed % 6, value = digit * 100000 + ([2, 4].includes(digit) ? 35000 : 42000);
        return make("hundred-thousands-value",
          `In ${value}, what value does the digit ${digit} have?`,
          `${digit * 100000}`, `${digit * 10000}`,
          `The ${digit} is in the hundred-thousands place, so its value is ${digit * 100000}.`,
          "Name the place before finding the digit's value.", "4.NBT.A.1", { digit, value });
      }
      const value = 12300 + seed % 6500, rounded = Math.round(value / 1000) * 1000;
      return make("rounding-neighbor", `A count is ${value}. Which pair of thousands brackets it when rounding to the nearest thousand?`,
        `${Math.floor(value / 1000) * 1000} and ${Math.ceil(value / 1000) * 1000}`,
        `${rounded} and ${rounded + 2000}`,
        `The adjacent thousands are ${Math.floor(value / 1000) * 1000} and ${Math.ceil(value / 1000) * 1000}.`,
        "Find the thousands immediately below and above.", "4.NBT.A.3", { value, rounded });
    }
    if (skill === "g4Multiply" || skill === "g5Multiply") {
      const factor = skill === "g4Multiply" ? 6 + seed % 4 : 12 + seed % 6;
      const tens = skill === "g4Multiply" ? 30 + variant % 4 * 10 : 200 + variant % 4 * 100, ones = n;
      return make("partial-product", `The expected total is ${factor * (tens + ones)} for ${factor} x (${tens} + ${ones}). A learner writes ${factor} x ${tens}. Which product is still missing?`,
        `${factor} x ${ones}`, `${tens} x ${ones}`,
        `Both parts of ${tens + ones} must multiply ${factor}. The missing product is ${factor * ones}.`,
        "Look for the part not yet multiplied.", skill === "g4Multiply" ? "4.NBT.B.5" : "5.NBT.B.5",
        { factor, tens, ones }, { visual: areaModel(tens, ones, factor) });
    }
    if (skill === "g4Division" || skill === "g5Division") {
      const size = skill === "g4Division" ? 6 + seed % 3 : 14 + seed % 5, full = skill === "g4Division" ? 12 + variant % 9 : 75 + variant % 21, left = 2 + seed % 3;
      const total = size * full + left;
      return make("remainder-in-context", `${total} people need rides in vehicles with ${size} seats. Which plan seats EVERYONE?`,
        `${full + 1} vehicles, one for ${left} people`, `Only ${full} vehicles`,
        `The ${left} remaining people need one more vehicle, so ${full + 1} are needed.`,
        "Decide what the remainder means in this story.", skill === "g4Division" ? "4.OA.A.3" : "5.NBT.B.6",
        { size, full, left, total });
    }
    if (skill === "g4Measure") {
      const meters = 3 + seed % 6, centimeters = meters * 100 + n * 10;
      if (variant % 3 === 0) {
        const extra = n * 10;
        if (meters >= 5) return make("mixed-unit-error",
          `A rope is ${meters} m and ${extra} cm long. A student adds ${meters} + ${extra} for centimeters. Which correction is right?`,
          `Use ${meters * 100} + ${extra}`, `Use ${meters} + ${extra}`,
          `Convert ${meters} meters to ${meters * 100} centimeters before adding.`,
          "Identify the units before adding.", "4.MD.A.1",
          { meters, extra, centimeters: meters * 100 + extra });
        return make("mixed-units-model", `A rope measures ${meters} m and ${extra} cm. Which expression gives its length in centimeters? One meter is 100 cm.`,
          `${meters} x 100 + ${extra}`, `${meters} + ${extra}`,
          `${meters} m equals ${meters * 100} cm. Add the remaining ${extra} cm.`,
          "Convert meters into centimeters before adding.", "4.MD.A.1",
          { meters, extra, centimeters: meters * 100 + extra });
      }
      return make("conversion-comparison", `One rope is ${meters} m. Another is ${centimeters} cm. Which is longer? One meter is 100 cm.`,
        "The rope in centimeters", "The rope in meters",
        `${meters} m is ${meters * 100} cm, which is less than ${centimeters} cm.`,
        "Convert both measures to the same unit.", "4.MD.A.1", { meters, centimeters });
    }
    if (skill === "g4Geometry") {
      const part = 20 + seed % 5 * 10;
      return make("angle-composition", `A right angle has a ${part}-degree part. Which equation finds the missing part?`,
        `${part} + __ = 90`, `${part} x __ = 90`,
        `The two parts add to 90 degrees, so the missing angle is ${90 - part} degrees.`,
        "Use the total angle, not the ray length.", "4.MD.C.7", { part });
    }
    if (skill === "g4Factors") {
      const a = 4 + seed % 4, b = 5 + variant % 4, product = a * b;
      return make("factor-vs-multiple", `A rectangle has ${a} rows and ${b} tiles in each row. Which statement about ${product} is true?`,
        `${a} is a factor of ${product}`, `${product + 1} is a factor of ${product}`,
        `${a} x ${b} = ${product}, so ${a} is a factor.`,
        "A factor divides the total without a remainder.", "4.OA.B.4", { a, b, product });
    }
    if (skill === "g5FractionAdd") {
      const a = 1 + seed % 2, d = 3 + variant % 3;
      return make("fraction-common-parts", `To add ${a}/${d} + 1/${d + 1}, which step makes the parts comparable?`,
        `Use common denominator ${d * (d + 1)}`, `Add denominators to get ${2 * d + 1}`,
        `The common denominator ${d * (d + 1)} lets the numerators count equal-sized parts.`,
        "Make equal-sized parts before adding.", "5.NF.A.1", { a, d });
    }
    if (skill === "g5FractionMultiply") {
      const numerator = 1 + seed % 2, denominator = 3 + variant % 3, whole = denominator * m;
      if (variant % 4 === 1) {
        const people = 2 + seed % 3;
        return make("unit-fraction-shared",
          `Share 1/${denominator} cup equally among ${people} people. Which expression gives EACH person's share?`,
          `1/(${denominator} x ${people}) cup`, `${people}/${denominator} cup`,
          `One ${denominator === 3 ? "third" : denominator === 4 ? "fourth" : "fifth"} divided into ${people} equal parts is 1/${denominator * people} cup.`,
          "Divide the unit fraction. Do not multiply its size.",
          "5.NF.B.7", { denominator, people });
      }
      if (variant % 4 === 3) {
        return make("fractional-rectangle-area",
          `A rectangle measures 1/${denominator} meter by 1/${denominator + 1} meter. Which expression finds its AREA?`,
          `1/${denominator} x 1/${denominator + 1}`, `1/${denominator} + 1/${denominator + 1}`,
          `Multiply the two side lengths to get 1/${denominator * (denominator + 1)} square meters.`,
          "Area uses multiplication, not addition of side lengths.",
          "5.NF.B.4", { denominator });
      }
      if (whole % 3 === 0 || numerator === 2) return make("fraction-of-fraction-original",
        `A ${numerator}/${denominator} piece is cut from a strip. Half that piece is colored. Which fraction of the ORIGINAL strip is colored?`,
        `${numerator}/${denominator * 2}`, `${numerator}/${denominator}`,
        `Half of ${numerator}/${denominator} is ${numerator}/${denominator * 2} of the original strip.`,
        "Keep the original strip as the whole.", "5.NF.B.4", { numerator, denominator, whole },
        { visual: fractionOfFractionModel(numerator, denominator) });
      return make("fraction-of-whole", `A strip is ${whole} units long. Which expression finds ${numerator}/${denominator} OF the ORIGINAL strip?`,
        `${whole} / ${denominator} x ${numerator}`, `${whole} / ${numerator} x ${denominator}`,
        `Each of ${denominator} equal parts is ${whole / denominator} units. ${numerator} ${numerator === 1 ? "part" : "parts"} make ${(whole / denominator) * numerator} units.`,
        "Divide the original whole into equal parts first.", "5.NF.B.4", { numerator, denominator, whole });
    }
    if (skill === "g5Volume") {
      const length = 4 + seed % 3, width = 2 + variant % 3, height = 3 + seed % 2;
      return make("layer-vs-face", `A prism has ${height} layers. Each layer is ${length} by ${width} cubes. Which expression gives its volume?`,
        `${height} x (${length} x ${width})`, `${height} + ${length} x ${width}`,
        `Each layer has ${length * width} cubes and ${height} layers have ${length * width * height} cubes.`,
        "Count cubes per layer, then the number of layers.", "5.MD.C.5", { length, width, height });
    }
    if (skill === "g5Coordinate") {
      const x = 2 + seed % 5, candidateY = 3 + variant % 4, y = candidateY === x ? candidateY + 1 : candidateY;
      return make("axis-order", `From the origin, a point is ${x} right and ${y} up. Which ordered pair names it?`,
        `(${x}, ${y})`, `(${y}, ${x})`,
        `The horizontal x-coordinate is ${x}, and the vertical y-coordinate is ${y}.`,
        "Name the horizontal coordinate first.", "5.G.A.1", { x, y });
    }
    throw new Error(`No diagnostic task for ${skill}.`);
  }

  function makeManual(skill, seed, difficultyLevel, week, source) {
    const name = skill === "g2Groups" ? "equal groups" : skillNames[skill].toLowerCase();
    const base = source || makeWeeklyFocusTask(skill, seed + 43, seed % 31, 3, week)
      || makeAuto(skill, seed + 43, seed % 31, difficultyLevel, 3);
    const workedSolution = base.solution.replace(/^Example response: /, "");
    return enrich({
      structure: "explanation",
      family: base.family,
      unknownPosition: base.unknownPosition,
      representation: base.representation,
      reasoningAction: "explain",
      context: base.context,
      repairKey: base.repairKey,
      ...(base.standard ? { standard: base.standard } : {}),
      visual: base.visual,
      manual: true,
      manualKind: "explanation",
      prompt: `Solve this ${name} problem. Explain and check your work: ${base.prompt}`,
      answerType: "manual",
      answer: null,
      hint: base.hint,
      solution: `Example response: ${workedSolution}`,
      rubric: ["The response answers the stated problem.", "The steps use accurate mathematics.", `The check supports this exemplar: ${workedSolution}`]
    }, skill);
  }

  function makeIllustrativeTask(profile, sessionNumber, position, seed) {
    const week = Math.ceil(sessionNumber / 3);
    const day = (sessionNumber - 1) % 3;
    const names = ["Mina", "Omar", "Ana", "Sam", "Nora", "Leo", "Ivy", "Kai"];
    const name = names[week - 1];
    const manual = position === 12;
    const sourceUnit = profile.id === "laila"
      ? { 3: "grade-1/unit-2", 6: "grade-1/unit-2", 11: "grade-1/unit-4", 12: "grade-1/unit-2" }[position]
      : { 3: "grade-4/unit-2", 5: "grade-5/unit-1", 6: "grade-4/unit-6", 8: "grade-4/unit-6", 11: "grade-4/unit-6", 12: "grade-5/unit-1" }[position];
    const task = (skill, category, family, unknown, representation, context, prompt, type, answer, hint, solution, extra = {}) => ({
      skill,
      content: authored(manual ? "explanation" : "reasoning", family, unknown, representation,
        manual ? "explain" : category, context, prompt, type, answer, hint, solution,
        { manual, ...(manual ? { manualKind: "explanation" } : {}),
          imReasoning: category, imInspiration: `https://accessim.org/k-5/${sourceUnit}?a=family`, ...extra })
    });
    if (profile.id === "laila") {
      if (position === 3) {
        const start = 6 + seed % 6, joined = 3 + seed % 4, total = start + joined;
        const correct = day === 2 ? `${total} - ${joined} = __` : `__ + ${joined} = ${total}`;
        const incorrect = `${total} + ${joined} = __`;
        const choices = day === 1 ? [correct, incorrect] : [incorrect, correct];
        const choice = day === 1 ? "A" : "B";
        const story = [
          `${name} had some shells. ${joined} more shells were found. Now there are ${total}.`,
          `${joined} children joined a game. Now ${total} children play. The starting number is unknown.`,
          `A jar ended with ${total} beads after ${joined} beads were added.`,
          `${name} put ${joined} new cards with an unknown number of old cards. There are ${total} cards.`,
          `A group grew by ${joined} and has ${total} members now.`,
          `After ${joined} more blocks went into a box, the box held ${total} blocks.`,
          `The last count was ${total} stickers. ${joined} stickers arrived after the first count.`,
          `The class has ${total} pencils now. ${joined} pencils came after the first count.`
        ][week - 1];
        return task("g1Add", "story-equation", "im-unknown-start-equation", "start", "story-equation", "collections",
          `${story} Which equation finds the start: A) ${choices[0]} or B) ${choices[1]}? Enter A or B.`,
          "text", [choice], "The start and the added part make the final count.",
          `Choice ${choice} fits. ${start} + ${joined} = ${total}. Adding ${joined} to the final count counts the new objects twice.`, { standard: "1.OA.A.1",
            imValues: { start, joined, total, choice, correct, incorrect }, visual: tapeModel(start, joined, total, "objects") });
      }
      if (position === 6) {
        const first = 8 + seed % 2, second = 5 + Math.floor(seed / 2) % 2;
        const toTen = 10 - first, rest = second - toTen;
        return task("g1Add", "strategy-error", "im-make-ten-correct-step", "part", "story-equation", "collections",
          `${[
            `${name} adds ${first} + ${second}.`,
            `${name} groups ${first} shells with ${second} more.`,
            `${name} counts ${first} cards, then ${second} new cards.`
          ][day]} ${name} uses ${toTen} of the ${second} to make ten, then adds all ${second}. What part remains to add?`,
          "integer", rest, "Read: Which part made ten? Plan: Split the second number. Solve, then check no part is counted twice.",
          `${second} is ${toTen} + ${rest}. After making ten, add only ${rest} to get ${first + second}.`,
          { standard: "1.OA.C.6", imValues: { first, second, toTen, rest } });
      }
      if (position === 11) {
        const tens = 3 + seed % 4, ones = 2 + seed % 5;
        const lead = [
          `${name} has ${tens} tens and ${ones + 10} ones. A friend has ${tens + 1} tens and ${ones} ones.`,
          `One box holds ${tens} bundles of ten and ${ones + 10} single sticks. Another holds ${tens + 1} bundles and ${ones} sticks.`,
          `${name} writes ${tens} tens plus ${ones + 10} ones. A classmate writes ${tens + 1} tens plus ${ones} ones.`,
          `A tray has ${tens} groups of ten beads and ${ones + 10} loose beads. A second tray has ${tens + 1} groups and ${ones} loose beads.`,
          `${name} shows a number using ${tens} tens and ${ones + 10} ones. Another student uses ${tens + 1} tens and ${ones} ones.`,
          `One collection has ${tens} packs of ten and ${ones + 10} singles. A second collection has ${tens + 1} packs and ${ones} singles.`,
          `${name} trades one bundle of ten for loose sticks, then has ${tens} bundles and ${ones + 10} loose sticks. Before the trade there were ${tens + 1} bundles and ${ones} loose sticks.`,
          `A child counts ${tens} tens and ${ones + 10} ones. Another child counts ${tens + 1} tens and ${ones} ones.`
        ][week - 1];
        return task("g1Place", "model-equivalence", "im-tens-ones-same-value", "none", "base-ten-description", "bundles",
          `${lead} ${[
            "Which has more: the first, the second, or neither?",
            "After exchanging ten ones for one ten, which collection has more: the first, the second, or neither?",
            "If the loose ones are bundled in tens, which has more: the first, the second, or neither?"
          ][day]}`,
          "text", ["neither", "the same", "same", "equal"], "Trade ten ones for one ten without changing the total.",
          `${tens} tens and ${ones + 10} ones equal ${tens + 1} tens and ${ones} ones. Both are ${10 * (tens + 1) + ones}.`,
          { standard: "1.NBT.B.2", imValues: { tens, ones }, visual: baseTenModel(tens, ones) });
      }
      const first = 8 + seed % 2, second = 5 + Math.floor(seed / 2) % 2;
      const toTen = 10 - first, rest = second - toTen, total = first + second;
      return task("g1Add", "strategy-explanation", "im-explain-make-ten", "part", "story-equation", "collections",
        `${[
          `${name} adds ${first} + ${second}. A friend uses ${toTen} of the ${second} to make ten, then adds all ${second}.`,
          `${name} uses ${toTen} of ${second} to make ten from ${first}, then adds all ${second} again.`,
          `${name}'s classmate solves ${first} + ${second} as 10 + ${second} by moving ${toTen} from the ${second}.`
        ][day]} Explain why this counts some objects twice. Find the correct total.`,
        "manual", null, "Read: Which part moved to make ten? Plan: Count only the remaining part. Solve, then check the total.",
        `Example response: ${toTen} was already counted in ten. ${second} - ${toTen} = ${rest} remains. 10 + ${rest} = ${total}.`,
        { standard: "1.OA.C.6", imValues: { first, second, toTen, rest, total },
          rubric: [`The response gives ${total} as the total.`, `The response says ${toTen} was counted twice.`, `The response adds ${rest} to ten, not ${second}.`] });
    }
    if (position === 5) {
      const mode = (sessionNumber / 2 - 1) % 6;
      const length = 3 + seed % 3, width = 2 + seed % 2, height = 2 + Math.floor(seed / 3) % 3;
      const support = (scaffold, direct) => week <= 4 ? scaffold : direct;
      if (mode === 0) return task("g5Volume", "solid-classification", "im-cube-is-prism", "none", "property-list", "geometry",
        week <= 4
          ? "Choose ONE rectangular prism: A) a flat rectangle, B) a cube, C) a circle, D) a line segment. Enter one letter."
          : "Choose ONE solid with length, width, and height: A) a rectangle, B) a cube, C) a triangle, D) a line. Enter one letter.",
        "text", ["B"], support("Read: Choose ONE. Plan: Find a 3D shape. Solve: Pick its letter. Check: A cube has depth.",
          "A cube has three dimensions, but a flat rectangle does not."),
        "B is correct. A cube is a rectangular prism with all three dimensions equal.",
        { standard: "5.MD.C.3", imValues: { choice: "B" } });
      if (mode === 1) return task("g5Volume", "solid-select-all", "im-select-all-prisms", "none", "property-list", "geometry",
        week <= 4
          ? "Choose ALL rectangular prisms: A) a cube, B) a shoe-box shape, C) a flat rectangle, D) a ball. Enter all correct letters."
          : "Choose ALL rectangular prisms: A) a cube, B) a book-shaped box, C) a flat card, D) a sphere. Enter all correct letters.",
        "letter-set", ["A", "B"], support("Read: Choose ALL. Plan: Check each object's faces and depth. Solve: List letters. Check: Include the cube.",
          "A cube and a non-cube rectangular prism both have rectangular faces and volume."),
        "A and B are rectangular prisms. A cube qualifies. Flat shapes and balls do not.",
        { standard: "5.MD.C.3", imValues: { choices: ["A", "B"] } });
      if (mode === 2) return task("g5Volume", "grid-layers", "im-count-cube-layers", "part", "cube-grid", "packing",
        week <= 4 ? "Find the number of complete cube layers shown in the grid. Enter one number."
          : "Count from the bottom to the top of the gridded solid. How many full layers are there?",
        "integer", height, support("Read: Find layers. Plan: Count vertical cube rows. Solve: Give one number. Check: Top to bottom.",
          "Count the complete vertical layers in the grid."),
        `There are ${height} horizontal layers. Each has ${length} x ${width} unit cubes.`,
        { visual: cubeGrid([{ length, height }], width), imValues: { length, width, height } });
      if (mode === 3) {
        const product = length * width * height;
        return task("g5Volume", "expression-set", "im-equivalent-volume-expressions", "none", "equation", "pure-math",
          `${week <= 4 ? `A prism measures ${length} by ${width} by ${height} units.` : `A ${length} by ${width} by ${height} prism is built from unit cubes.`} Choose ALL expressions for its volume. A) ${length} x ${width} x ${height}. B) ${length} x ${width} + ${height}. C) ${height} x (${length} x ${width}). D) (${length} + ${width}) x ${height}. Enter all correct letters.`,
          "letter-set", ["A", "C"], support("Read: Choose ALL. Plan: Compare products with layers. Solve: List letters. Check: Each gives cubic units.",
            "Volume is layers multiplied by the unit cubes in each layer."),
          `A and C both give ${product} cubic units. B and D do not multiply all three dimensions.`,
          { imValues: { length, width, height } });
      }
      if (mode === 4) {
        const first = 2 + seed % 2, second = 2 + Math.floor(seed / 2) % 2;
        const tall = height + 1, total = width * (first * tall + second * height);
        return task("g5Volume", "composite-grid", "im-stepped-prisms-without-overlap", "result", "cube-grid", "packing",
          week <= 4
            ? "Blocks A and B touch but do not overlap. Find the total volume shown in the grid. Include cubic units."
            : "The stepped solid has blocks A and B. Count each block once. Find their combined volume in cubic units.",
          "unit", { value: total, unit: "cubic units" }, support(
            "Read: Find total cubic units. Plan: Split at A and B. Solve: Add volumes. Check: No cube is counted twice.",
            "Split at the shared face. Add the volumes of A and B once each."),
          `A: ${first} x ${width} x ${tall} = ${first * width * tall}. B: ${second} x ${width} x ${height} = ${second * width * height}. Total: ${total} cubic units.`,
          { visual: cubeGrid([{ label: "A", length: first, height: tall }, { label: "B", length: second, height }], width),
            imValues: { first, second, width, tall, height } });
      }
      const volume = length * width * height;
      return task("g5Volume", "missing-length-grid", "im-grid-check-missing-length", "dimension", "cube-grid", "packing",
        week <= 4
          ? `The gridded prism has volume ${volume} cubic units. Its width is ${width} units and height is ${height} units. Find its length.`
          : `A gridded solid holds ${volume} unit cubes. It is ${width} units deep and has ${height} layers. Find the number of cubes across its front.`,
        "integer", length, support("Read: Find length. Plan: Count cubes in one layer. Solve: Divide volume by width and height. Check: Count front columns.",
          "Divide the total cubes by the number in each cross-section. Check against the grid."),
        `${volume} / (${width} x ${height}) = ${length} units long. The front grid shows ${length} columns.`,
        { visual: cubeGrid([{ length, height }], width), imValues: { length, width, height, volume } });
    }
    if (position === 8) {
      const shelves = 12 + seed % 4, rounded = 200 + seed % 3 * 10, extra = 3 + seed % 4;
      return task("g5Multiply", "interpret-model", "im-equal-groups-missing-part", "part", "partial-products", "library",
        `${name} counts ${shelves} shelves with ${rounded + extra} books on each. A classmate multiplies ${shelves} x ${rounded} and stops. How many books did the classmate miss by leaving out the ${extra} books on each shelf?`,
        "integer", shelves * extra, "The extra books occur on every shelf, not just one shelf.",
        `${shelves} x (${rounded} + ${extra}) = ${shelves} x ${rounded} + ${shelves} x ${extra}. The missing part is ${shelves * extra} books.`,
        { standard: "5.NBT.B.5", imValues: { shelves, rounded, extra } });
    }
    if (position === 3) {
      const numerator = 2 + seed % 3, small = 6, large = 8;
      const context = [
        `${name} splits two same-size ribbons into sixths and eighths.`,
        `Two equal-sized paper strips are split into sixths and eighths by ${name}.`,
        `${name} compares portions of two identical loaves cut into sixths and eighths.`,
        `A class uses two equal-length strips marked in sixths and eighths.`,
        `${name} shares two same-size bars, one in sixths and one in eighths.`,
        `Two identical garden beds are divided into sixths and eighths.`,
        `${name} compares equal-sized tiles partitioned into sixths and eighths.`,
        `A baker cuts two equal cakes into sixths and eighths.`
      ][week - 1];
      return task("g4Fraction", "compare-models", "im-same-whole-fraction-comparison", "none", "fraction-bar", "sharing",
        `${context} ${[
          `${name} claims ${numerator}/8 is greater than ${numerator}/6 because 8 is greater than 6. Which fraction covers more of the same whole?`,
          `Both show ${numerator} pieces of one whole. Which is larger, ${numerator}/6 or ${numerator}/8?`,
          `${name} picks ${numerator}/8 as the larger share. Which fraction, ${numerator}/8 or ${numerator}/6, actually covers more?`
        ][day]}`,
        "fraction", `${numerator}/${small}`, "With equal wholes, sixths are larger pieces than eighths.",
        `${numerator} sixths cover more than ${numerator} eighths of the same whole.`,
        { standard: "4.NF.A.2", imValues: { numerator, small, large },
          visual: fractionPairModel(numerator, small, large) });
    }
    if (position === 6) {
      const tens = 20 + seed % 4 * 10, ones = 3 + seed % 4, factor = 12 + seed % 5;
      const tensFactor = 10, onesFactor = factor - 10, missing = ones * onesFactor;
      const total = factor * (tens + ones);
      if (day === 1) return task("g4Multiply", "partial-product-total", "im-check-partial-total",
        "result", "partial-products", "pure-math",
        `${name} multiplies ${tens + ones} x ${factor}. Three partial products are ${tens} x 10, ${tens} x ${onesFactor}, and ${ones} x 10. Find the FULL product.`,
        "integer", total, "Find the fourth partial product before adding all four.",
        `The missing part is ${ones} x ${onesFactor} = ${missing}. All four parts sum to ${total}.`,
        { standard: "4.NBT.B.5", imValues: { tens, ones, factor },
          visual: areaModel(tens, ones, factor, onesFactor) });
      if (day === 2) return task("g4Multiply", "partial-product-pair", "im-identify-missing-pair",
        "part", "partial-products", "pure-math",
        `${name} breaks ${tens + ones} x ${factor} into four partial products. The list has ${tens} x 10, ${tens} x ${onesFactor}, and ${ones} x 10. Which multiplication PAIR is missing?`,
        "text", [`${ones} x ${onesFactor}`],
        "Match each part of the first factor with each part of the second.",
        `The missing pair is ${ones} x ${onesFactor}. It contributes ${missing} to the total.`,
        { standard: "4.NBT.B.5", imValues: { tens, ones, factor },
          visual: areaModel(tens, ones, factor, onesFactor) });
      const start = [
        `${name} multiplies ${tens + ones} by ${factor} using four partial products.`,
        `A rectangle is ${tens + ones} units long and ${factor} units wide. ${name} splits both sides into tens and ones.`,
        `${name} finds ${tens + ones} x ${factor} by splitting each factor by place value.`,
        `For ${tens + ones} x ${factor}, ${name} lists the areas of the four smaller rectangles.`,
        `${name} breaks ${tens + ones} into ${tens} and ${ones}, and breaks ${factor} into ${tensFactor} and ${onesFactor}.`,
        `A tile rectangle measures ${tens + ones} by ${factor}. ${name} calculates the four parts.`,
        `To multiply ${tens + ones} x ${factor}, ${name} finds three of the four partial products.`,
        `${name} records an incomplete place-value multiplication for ${tens + ones} x ${factor}.`
      ][week - 1];
      return task("g4Multiply", "missing-strategy-step", "im-fourth-partial-product", "part", "partial-products", "pure-math",
        `${start} ${[
          `The known parts are ${tens} x 10, ${tens} x ${onesFactor}, and ${ones} x 10. What is the missing fourth product?`,
          `Three regions have areas ${tens} x 10, ${tens} x ${onesFactor}, and ${ones} x 10. What area completes the multiplication?`,
          `The list includes ${tens} x 10, ${ones} x 10, and ${tens} x ${onesFactor}. What is the unlisted partial product?`
        ][day]}`,
        "integer", missing, "Each part of the first factor pairs with each part of the second factor.",
        `The omitted pair is ${ones} x ${onesFactor} = ${missing}.`,
        { standard: "4.NBT.B.5", imValues: { tens, ones, factor },
          visual: areaModel(tens, ones, factor, onesFactor) });
    }
    if (position === 11) {
      const seats = 12 + seed % 5, full = 7 + seed % 4, left = 2 + seed % 5, people = seats * full + left;
      if (day === 1) return task("g4Division", "full-groups-remainder", "im-count-full-crates",
        "group-count", "story-equation", "packing",
        `${people} ${["jars", "cans", "seedlings", "cards", "bottles", "eggs", "crayons", "tiles"][week - 1]} go in crates holding ${seats} each. How many crates can be filled COMPLETELY? Do not count a partly filled crate.`,
        "integer", full, "Separate the full crates from the leftover jars.",
        `${seats} x ${full} = ${seats * full}, leaving ${left} jars. Only ${full} crates are completely full.`,
        { standard: "4.OA.A.3", imValues: { seats, full, left, people } });
      if (day === 2) return task("g4Division", "complete-next-group", "im-fill-final-crate",
        "remainder", "story-equation", "packing",
        `${people} ${["pencils", "marbles", "erasers", "sticks", "markers", "shells", "blocks", "buttons"][week - 1]} go in crates holding ${seats} each. After ${full} crates are full, ${left} start another crate. Find how many are STILL NEEDED to fill it.`,
        "integer", seats - left, "Subtract the jars in the final crate from its capacity.",
        `The last crate has ${left} jars and needs ${seats - left} more to hold ${seats}.`,
        { standard: "4.OA.A.3", imValues: { seats, full, left, people } });
      const setting = [
        `${people} students need a seat on a bus.`,
        `A club must move ${people} members in vans.`,
        `${people} children are going to a museum in minibuses.`,
        `A team needs seats for ${people} players in vans.`,
        `${people} visitors need places on shuttles.`,
        `A school sends ${people} pupils on small buses.`,
        `A trip takes ${people} people in vans.`,
        `${people} people need to travel in minibuses.`
      ][week - 1];
      return task("g4Division", "interpret-remainder", "im-contextual-extra-vehicle", "group-count", "story-equation", "travel",
        `${setting} ${[
          `Each vehicle holds ${seats}. ${name} says ${full} vehicles are enough because ${people} / ${seats} has quotient ${full}. How many vehicles are needed to seat everyone?`,
          `Each vehicle seats ${seats}. After ${full} vehicles fill up, ${left} people still need seats. How many vehicles must be booked in all?`,
          `${name} books ${full} vehicles with ${seats} seats each. ${left} people have no seat. How many vehicles must the group use instead?`
        ][day]}`,
        "integer", full + 1, "A leftover person needs a seat in another vehicle.",
        `${people} = ${seats} x ${full} + ${left}. The ${left} remaining people need one more vehicle: ${full + 1}.`,
        { standard: "4.OA.A.3", imValues: { seats, full, left, people } });
    }
    const length = 3 + seed % 3, extra = 2 + seed % 2, width = 3, height = 4 + seed % 2;
    const total = (length + extra) * width * height;
    if (day === 2) {
      const multiplier = 5 + seed % 4, target = multiplier * 24;
      const setting = [
        `Two display boxes together hold ${target} unit cubes.`,
        `A store packs ${target} unit cubes into two rectangular boxes.`,
        `Two toy boxes must hold exactly ${target} identical unit cubes in total.`,
        `A maker divides ${target} unit cubes between two rectangular boxes.`,
        `A museum needs two boxes with room for ${target} unit cubes altogether.`,
        `Two separate bins hold ${target} unit cubes together.`,
        `A builder uses two rectangular containers for ${target} unit cubes.`,
        `Two packages have space for ${target} unit cubes in all.`
      ][week - 1];
      return task("g5Volume", "volume-construction", "im-two-box-dimensions", "construction", "dimensions", "packing",
        `${setting} Give one possible positive whole-number length, width, and height for EACH box. Find both volumes. Check their sum.`,
        "manual", null, week <= 4
          ? "Read: Give dimensions for BOTH boxes. Plan: Split the total. Solve: Multiply each set. Check: Add both volumes."
          : "Find two positive whole-number dimension sets. Add their separate volumes to check the total.",
        `Example response: Box A is 2 by 3 by 4 units (${24} cubic units). Box B is 4 by 6 by ${multiplier - 1} units (${target - 24} cubic units). Their sum is ${target} cubic units. Other positive whole-number dimensions work if both volumes add to ${target}.`,
        { imValues: { target, multiplier }, rubric: [
          "Each box has three positive whole-number dimensions, and both boxes have a positive volume.",
          `The two products add to ${target} cubic units. Accept every pair of positive whole-number dimension sets that meets this condition.`,
          "The response shows each product and checks their sum. The example dimensions are not required."
        ] });
    }
    if (day === 1) {
      const lower = height - 1, totalComposite = width * (length * height + extra * lower);
      const setting = [
        "Blocks A and B touch along a face.",
        "Two gridded blocks form a stepped solid.",
        "A builder joins blocks A and B face to face.",
        "Blocks A and B meet, but no cube belongs to both.",
        "A stepped stack has sections A and B.",
        "Two prism sections connect along one flat face.",
        "A maker puts block B next to block A without overlap.",
        "The shown solid has a taller block A beside block B."
      ][week - 1];
      return task("g5Volume", "composite-explanation", "im-split-step-without-overlap", "result", "cube-grid", "packing",
        `${setting} Explain where to split the gridded solid without counting cubes twice. Find its total volume in cubic units.`,
        "manual", null, week <= 4
          ? "Read: Explain and find volume. Plan: Split A and B. Solve: Multiply each block. Check: Add without overlap."
          : "Split the blocks at their shared face. Count each cube once. Check the total.",
        `Example response: Split at the face between A and B. A has ${length} x ${width} x ${height} = ${length * width * height} cubes. B has ${extra} x ${width} x ${lower} = ${extra * width * lower} cubes. They do not overlap, so the total is ${totalComposite} cubic units.`,
        { visual: cubeGrid([{ label: "A", length, height }, { label: "B", length: extra, height: lower }], width),
          imValues: { length, extra, width, height, lower }, rubric: [
            "The response splits A from B at the shared face without counting any cube twice.",
            `The response finds the total ${totalComposite} cubic units by adding both prism volumes.`,
            "The response identifies length, width, and height for each prism or counts equivalent cube layers."
          ] });
    }
    return task("g5Volume", "strategy-explanation", "im-joined-prism-methods", "result", "prism-model", "packing",
      `${[
        `${name} joins two rectangular prisms. Both are ${width} units wide and ${height} units high. Their lengths are ${length} and ${extra} units.`,
        `Two prisms each have width ${width} units and height ${height} units. ${name} joins their sides of length ${length} and ${extra} units.`,
        `${name} makes a solid from prisms measuring ${length} by ${width} by ${height} units and ${extra} by ${width} by ${height} units. They meet along a face.`
      ][day]} One student adds their volumes. Another multiplies (${length} + ${extra}) x ${width} x ${height}. Explain why both methods count the same cubes. Give the total volume in cubic units.`,
      "manual", null, week <= 4
        ? "Read: Explain both methods. Plan: Count layers. Solve: Compare the products. Check: Both totals match."
        : "Count cubes in each layer. Check that both methods give the same total.",
      `Example response: Each layer has ${length * width} + ${extra * width} = ${(length + extra) * width} cubes. There are ${height} layers, so both methods give ${total} cubic units.`,
      { standard: "5.MD.C.5", imValues: { length, extra, width, height },
        rubric: [`The response gives ${total} cubic units as the total volume.`, "The response identifies the shared width and height or the cubes in each layer.", "The response links adding the two prism volumes to multiplying the combined length."] });
  }

  function gradeLabel(grade) {
    return `Grade ${grade}`;
  }

  function scheduledStructureForm(profile, sessionNumber, position, variant) {
    return profile.id === "laila" ? (sessionNumber + position) % 4 : variant % 4;
  }

  function scheduledFactForm(sessionNumber, position) {
    const forms = [
      [0, 1, 4, 2, 3, 0, 5, 6],
      [4, 2, 0, 1, 5, 6, 3, 7],
      [7, 0, 1, 3, 6, 5, 2, 4]
    ];
    return forms[(sessionNumber - 1 + Math.floor((sessionNumber - 1) / 3)) % forms.length][position - 1];
  }

  function makeWeeklyFocusTask(skill, seed, variant, form, week, repeatedSkill = false) {
    if (week === 1 && !["g1Time", "g5Volume"].includes(skill) && !(repeatedSkill && skill === "g4Place")) return null;
    if (week % 3 === 1 && week !== 1
      && !["g3Time", "g1Time", "g2Time", "g1Place", "g2Add", "g5Division", "g5Expressions", "g4Place", "g4Multiply", "g5Multiply", "g4Geometry", "g5Coordinate", "g1Data", "g2Data", "g1Shapes", "g2Shapes", "g1Measure", "g2Measure"].includes(skill)) return null;
    const structure = structures[form];
    const later = week % 3 === 0;
    const representation = /Time$/.test(skill) ? "clock"
      : /Data$/.test(skill) ? "table"
        : /Place$/.test(skill) ? "base-ten-description"
          : /Shapes$/.test(skill) ? "shape"
            : /Volume$/.test(skill) ? "prism-model"
              : /Fraction$/.test(skill) ? "fraction-bar"
                : /Expressions$/.test(skill) ? "expression"
                  : "story-equation";
    const task = (family, unknown, action, context, prompt, type, answer, hint, solution, extra) =>
      authored(structure, `${skill}-${family}`, unknown, representation, action, context, prompt, type, answer, hint, solution, extra);
    const a = 5 + seed % 5, b = 2 + variant % 4;
    if (week === 1 && skill === "g1Time") {
      const hour = 1 + seed % 10;
      return task("clock-start-unknown", "start", "solve", "schedule",
        `A story ends at ${hour}:30 after half an hour. At what time did it begin?`,
        "text", [`${hour}:00`], "Count back half an hour from the end time.",
        `Half an hour before ${hour}:30 is ${hour}:00.`);
    }
    if (week === 1 && skill === "g5Volume") {
      const length = 4 + seed % 5, width = 3 + variant % 4, height = 4 + seed % 3;
      return task("volume-layer-removed", "result", "solve-two-step", "packing",
        `A prism is ${length} by ${width} by ${height} units. One complete layer is removed. How many unit cubes remain?`,
        "integer", length * width * (height - 1), "Each layer has the same base area.",
        `${length} x ${width} x (${height} - 1) = ${length * width * (height - 1)} cubic units.`);
    }
    if (skill === "g5Division") {
      const divisor = 12 + seed % 8, quotient = 20 + variant % 12, remainder = 1 + seed % 4;
      const total = divisor * quotient + remainder;
      const cases = {
        2: [`${total} pencils fill boxes of ${divisor}. How many pencils are left after filling as many full boxes as possible?`, remainder, "part", "interpret-remainder"],
        3: [`${quotient} boxes hold ${divisor} pencils each, and ${remainder} pencils do not fit in a box. How many pencils are there altogether?`, total, "result", "combine"],
        4: [`${total} pencils arrive. ${remainder} are kept aside, and the rest are split equally among ${divisor} classes. How many pencils does each class get?`, quotient, "group-size", "solve-two-step"],
        5: [`A warehouse packs ${total} pencils into boxes holding ${divisor} each. How many more pencils are needed to fill its last partly filled box?`, divisor - remainder, "change", "interpret-remainder", `${total} = ${divisor} x ${quotient} + ${remainder}. ${divisor} - ${remainder} = ${divisor - remainder} pencils are needed.`],
        6: [`${divisor * quotient} pencils fill ${divisor} boxes equally. If each box needs one more pencil, how many pencils must be added altogether?`, divisor, "change", "solve-two-step", `${divisor * quotient} / ${divisor} = ${quotient} in each box. One more for each of ${divisor} boxes needs ${divisor} pencils.`],
        7: [`A shipment has ${divisor * quotient} pencils. ${divisor} pencils are damaged. The rest go into boxes of ${divisor}. How many full boxes are filled?`, quotient - 1, "group-count", "solve-two-step", `(${divisor * quotient} - ${divisor}) / ${divisor} = ${quotient - 1} boxes.`],
        8: [`${total} pencils go into boxes holding ${divisor}. How many boxes are needed so that no pencils are left out?`, quotient + 1, "group-count", "interpret-remainder"]
      };
      const [prompt, answer, unknown, action, worked] = cases[week];
      return task(`division-week-${week}-${unknown}`, unknown, action, "packing", prompt, "integer", answer,
        "Find the equal groups, then account for any remaining pencils.",
        worked || `${total} = ${divisor} x ${quotient} + ${remainder}. The requested answer is ${answer}.`, { standard: "5.NBT.B.6" });
    }
    if (skill === "g5Expressions") {
      const first = 3 + seed % 5, second = 2 + variant % 5, factor = 2 + seed % 4;
      const cases = {
        2: [`A player scores ${first} points in each of ${second} rounds, then earns ${factor} bonus points. What is the total?`, first * second + factor, "result", `${first} x ${second} + ${factor} = ${first * second + factor}.`],
        3: [`A score of ${first + second} is earned in each of ${factor} games. How many points are earned altogether?`, (first + second) * factor, "result", `${first + second} x ${factor} = ${(first + second) * factor}.`],
        4: [`A player earns ${first} points per round for ${second} rounds, then loses ${factor} points. What score remains?`, first * second - factor, "result", `${first} x ${second} - ${factor} = ${first * second - factor}.`],
        5: [`${factor} teams each win ${first} points and later ${second} more points. How many points do all the teams win?`, factor * (first + second), "result", `${factor} x (${first} + ${second}) = ${factor * (first + second)}.`],
        6: [`A team wins ${factor * (first + second)} points in ${factor} rounds. Each round starts with ${first} points. How many bonus points are earned per round?`, second, "part", `${factor * (first + second)} / ${factor} - ${first} = ${second}.`],
        7: [`A team wins ${first * second + factor} points. ${factor} are bonus points and the rest came from ${second} equal rounds. How many points were earned per round?`, first, "group-size", `(${first * second + factor} - ${factor}) / ${second} = ${first}.`],
        8: [`Two players each score ${first} points in ${second} rounds and earn ${factor} bonus points. How many points do they score together?`, 2 * (first * second + factor), "result", `2 x (${first} x ${second} + ${factor}) = ${2 * (first * second + factor)}.`]
      };
      const [prompt, answer, unknown, worked] = cases[week];
      return task(`expression-week-${week}-${unknown}`, unknown, "evaluate", "games", prompt,
        "integer", answer, "Use multiplication for equal rounds before adjusting the bonus.",
        worked, { standard: "5.OA.A.1" });
    }
    if (skill === "g4Place" && repeatedSkill) {
      const count = 12000 + seed % 7000, shift = 1000 + 100 * week;
      return task("place-value-change", "change", "compare", "attendance",
        `A venue counted ${count} visitors and has room for ${count + shift}. How many more visitors can enter?`,
        "integer", shift, "Subtract the count from the capacity.",
        `${count + shift} - ${count} = ${shift}.`, { standard: "4.NBT.B.4" });
    }
    if (skill === "g4Multiply" || skill === "g5Multiply") {
      const count = skill === "g4Multiply" ? 30 + seed % 30 : 200 + seed % 150;
      const batches = skill === "g4Multiply" ? 4 + variant % 4 : 12 + variant % 8;
      const cases = {
        2: [`A factory packs ${batches} boxes of ${count} pencils, then packs one more identical box. How many pencils are packed?`, count * (batches + 1), "result", "combine"],
        3: [`A factory packs ${count * batches} pencils in boxes of ${count}. How many boxes does it fill?`, batches, "group-count", "solve"],
        4: [`A factory packs ${batches} boxes of ${count} pencils. If each box holds 2 more, how many extra pencils fit in all the boxes?`, batches * 2, "change", "compare"],
        5: [`A factory packed ${count * batches} pencils in ${batches} equal boxes. How many pencils are in one box?`, count, "group-size", "solve"],
        6: [`Two factories each pack ${batches} boxes. One puts ${count} pencils per box, the other ${count - 3}. How many more pencils does the first pack?`, batches * 3, "change", "compare"],
        7: [`A factory packs ${batches} boxes of ${count} pencils. It removes one box from the shipment. How many pencils remain?`, count * (batches - 1), "result", "solve-two-step"],
        8: [`A factory packs ${batches} boxes of ${count} pencils and ships ${batches - 2} boxes. How many pencils stay in the factory?`, count * 2, "result", "solve-two-step"]
      };
      const [prompt, answer, unknown, action] = cases[week];
      const calculation = {
        2: `${count} x (${batches} + 1)`,
        3: `${count * batches} / ${count}`,
        4: `${batches} x 2`,
        5: `${count * batches} / ${batches}`,
        6: `${batches} x (${count} - ${count - 3})`,
        7: `${count} x (${batches} - 1)`,
        8: `${count} x (${batches} - ${batches - 2})`
      }[week];
      return task(`multiply-week-${week}-${unknown}`, unknown, action, "packing", prompt, "integer", answer,
        "Find the size of one group and the number of groups that change.",
        `${calculation} = ${answer} ${unknown === "group-count" ? "boxes" : unknown === "group-size" ? "pencils per box" : "pencils"}.`);
    }
    if (skill === "g4Geometry") {
      const part = 20 + 10 * (seed % 6), missing = 90 - part;
      const cases = {
        2: [`A right angle has one part of ${part} degrees. The remaining part is split into 2 equal angles. How many degrees is each smaller angle?`, missing / 2, "part", "solve-two-step", "4.MD.C.7"],
        3: [`A non-square rectangle has 2 lines of symmetry. One line is drawn. How many more lines of symmetry can be drawn?`, 1, "part", "classify", "4.G.A.3"],
        4: [`A right angle is split into angles of ${part} degrees, 10 degrees, and an unknown angle. Find the unknown angle.`, missing - 10, "part", "solve-two-step", "4.MD.C.7"],
        5: [`A square has 4 lines of symmetry. Two go from corner to corner. How many go through the midpoints of opposite sides?`, 2, "part", "classify", "4.G.A.3"],
        6: [`A right angle has a ${part}-degree part. That part increases by 5 degrees. How many degrees are left for the other part?`, missing - 5, "part", "solve-two-step", "4.MD.C.7"],
        7: [`Does a non-square rectangle have a line of symmetry through opposite corners? Answer yes or no.`, ["no"], "none", "counterexample", "4.G.A.3"],
        8: [`A slanted parallelogram has unequal adjacent sides and no right angles. How many lines of symmetry must it have?`, 0, "none", "classify", "4.G.A.3"]
      };
      const [prompt, answer, unknown, action, standard] = cases[week];
      const worked = {
        2: `(90 - ${part}) / 2 = ${missing / 2} degrees.`,
        3: `Of 2 lines, 1 is drawn, so 2 - 1 = 1 remains.`,
        4: `90 - ${part} - 10 = ${missing - 10} degrees.`,
        5: `4 - 2 = 2 symmetry lines go through opposite sides.`,
        6: `90 - (${part} + 5) = ${missing - 5} degrees.`,
        7: `No. A diagonal fold does not give a non-square rectangle matching halves.`,
        8: `There are 0 lines of symmetry: neither a diagonal nor a midline gives matching halves.`
      }[week];
      return task(`geometry-week-${week}`, unknown, action, "geometry", prompt,
        Array.isArray(answer) ? "text" : "integer", answer,
        standard === "4.MD.C.7" ? "All the parts of a right angle add to 90 degrees." : "A fold along a symmetry line must give matching halves.",
        worked,
        { standard, representation: standard === "4.MD.C.7" ? "angle-diagram" : "property-list" });
    }
    if (skill === "g5Coordinate") {
      const x = 3 + seed % 5, y = 3 + variant % 5, distance = 2 + seed % 4;
      const cases = {
        2: [`Point A is at (${x}, ${y}). It moves ${distance} units right. What is its new x-coordinate?`, x + distance, "coordinate", "translate", "5.G.A.1"],
        3: [`Point A is at (${x}, ${y}). It moves one unit left and two units up. Give its new ordered pair, separated by a comma.`, [x - 1, y + 2], "coordinate", "translate", "5.G.A.1"],
        4: [`Point A is at (${x}, ${y}) and point B is at (${x + distance}, ${y}). How far right of A is B?`, distance, "change", "measure", "5.G.A.1"],
        5: [`Point A is at (${x}, ${y}) and point B is at (${x}, ${y + distance}). How far above A is B?`, distance, "change", "compare", "5.G.A.1"],
        6: [`Point A is at (${x}, ${y}). It moves ${distance + 1} units right, then one unit left. Give its new ordered pair, separated by a comma.`, [x + distance, y], "coordinate", "solve-two-step", "5.G.A.1"],
        7: [`Point A is at (${x}, ${y}). Point B is at (${x + distance}, ${y + distance}). How many units must A move right to match B's x-coordinate?`, distance, "change", "compare", "5.G.A.1"],
        8: [`A square and a non-square rectangle both have four right angles. Which one must have four equal sides?`, ["square"], "none", "classify", "5.G.B.3"]
      };
      const [prompt, answer, unknown, action, standard] = cases[week];
      const worked = {
        2: `${x} + ${distance} = ${x + distance} for the new x-coordinate.`,
        3: `Moving left changes x from ${x} to ${x - 1}. Moving up changes y from ${y} to ${y + 2}. The new pair is (${x - 1}, ${y + 2}).`,
        4: `${x + distance} - ${x} = ${distance} units to the right.`,
        5: `${y + distance} - ${y} = ${distance} units above.`,
        6: `${x} + ${distance + 1} - 1 = ${x + distance}. The y-coordinate stays ${y}. The new pair is (${x + distance}, ${y}).`,
        7: `${x + distance} - ${x} = ${distance} units right.`,
        8: `A non-square rectangle has two different side lengths. A square must have four equal sides.`
      }[week];
      return task(`coordinate-week-${week}`, unknown, action, "map", prompt,
        Array.isArray(answer) ? typeof answer[0] === "number" ? "multipart" : "text" : "integer", answer,
        standard === "5.G.A.1" ? "Compare horizontal coordinates before vertical coordinates." : "Equal side lengths distinguish a square.",
        worked,
        { standard, representation: standard === "5.G.A.1" ? "coordinate-grid" : "property-list" });
    }
    if (skill === "g1Add") {
      const start = 6 + seed % 5, removed = 2 + variant % 4, end = start - removed;
      if (week === 5) return task("part-whole-color-unknown", "part", "solve", "collections",
        `A basket contains ${start} apples. ${removed} are red. How many apples are not red?`,
        "integer", end, "Subtract the red apples from all the apples.",
        `${start} - ${removed} = ${end}.`, { standard: "1.OA.A.1" });
      if (week === 8) return task("compare-equalize-counts", "change", "compare", "collections",
        `One basket has ${start} apples. Another has ${removed}. How many must be added to the second basket to match the first?`,
        "integer", end, "Find the difference between the baskets.",
        `${start} - ${removed} = ${end}.`, { standard: "1.OA.A.1" });
      return later
        ? task("take-away-change-unknown", "change", "solve", "collections",
          `A basket had ${start} oranges. Some were eaten. ${end} remain. How many were eaten?`, "integer", removed,
          "Compare the starting and remaining counts.", `${start} - ${end} = ${removed}.`, { standard: "1.OA.A.1" })
        : task("join-result-unknown", "result", "combine", "playground",
          `${start} children are playing. ${removed} more join them. How many are playing now?`, "integer", start + removed,
          "Add the children who join.", `${start} + ${removed} = ${start + removed}.`, { standard: "1.OA.A.1" });
    }
    if (skill === "g1Place") {
      const tens = 2 + seed % 6, ones = 2 + variant % 7, number = tens * 10 + ones;
      if (week === 4) return task("number-after-ones-removed", "result", "decompose", "bundles",
        `A box holds ${number} sticks. ${ones} loose sticks are removed. How many sticks remain in bundles?`,
        "integer", tens * 10, "Remove the ones to leave only tens.", `${number} - ${ones} = ${tens * 10}.`);
      if (week === 7) return task("missing-loose-ones", "part", "decompose", "bundles",
        `A box holds ${number} sticks. ${tens} bundles of ten are in the box. How many sticks are loose?`,
        "integer", ones, "Subtract the sticks in bundles.", `${number} - ${tens * 10} = ${ones}.`);
      if (week === 5) return task("two-bundles-removed", "result", "transform", "bundles",
        `A box holds ${number} sticks. Two bundles of ten are removed. How many sticks remain?`,
        "integer", number - 20, "Two tens make twenty.", `${number} - 20 = ${number - 20}.`);
      if (week === 8) return task("add-a-bundle", "result", "transform", "bundles",
        `A box holds ${number} sticks. One bundle of ten is added. How many sticks are in the box now?`,
        "integer", number + 10, "Increase the tens by one.", `${number} + 10 = ${number + 10}.`);
      return later
        ? task("tens-after-removal", "result", "transform", "bundles",
          `A box has ${tens} bundles of ten sticks and ${ones} loose sticks. One bundle is taken away. How many sticks remain?`, "integer", number - 10,
          "A bundle is ten sticks.", `${number} - 10 = ${number - 10}.`)
        : task("missing-tens-bundles", "group-count", "decompose", "bundles",
          `A box holds ${number} sticks. ${ones} are loose; the rest are in bundles of ten. How many bundles are there?`, "integer", tens,
          "Remove the loose sticks and count the tens.", `${number} - ${ones} = ${tens * 10}, or ${tens} bundles.`);
    }
    if (skill === "g1Compare") {
      const left = 30 + seed % 35, right = left + 2 + variant % 6;
      return task(later ? "compare-missing-part" : "compare-smaller", later ? "change" : "result", "compare", "collections",
        later ? `One class collected ${left} cans. Another collected ${right}. How many more cans did the second class collect?`
          : `Two teams collected ${left} and ${right} cans. How many did the team with fewer cans collect?`,
        "integer", later ? right - left : left, later ? "Subtract the two counts." : "Compare the two counts.",
        later ? `${right} - ${left} = ${right - left}.` : `${left} is fewer than ${right}.`);
    }
    if (skill === "g1Measure" || skill === "g2Measure") {
      const first = skill === "g1Measure" ? 8 + seed % 5 : 22 + seed % 10, difference = 3 + variant % 4;
      const measurementStandard = skill === "g1Measure" ? { standard: "1.OA.A.1" } : undefined;
      if (week === 4) return task("longer-length-unknown", "result", "compare", "measurement",
        `A ribbon is ${first} cm long. A second ribbon is ${difference} cm longer. What is the second ribbon's length?`,
        "unit", { value: first + difference, unit: "cm" }, "Add the extra length.",
        `${first} + ${difference} = ${first + difference} cm.`, measurementStandard);
      if (week === 7) return task("shorter-length-unknown", "part", "compare", "measurement",
        `A ribbon measures ${first + difference} cm. It is ${difference} cm longer than a string. How long is the string?`,
        "unit", { value: first, unit: "cm" }, "Subtract the extra length.",
        `${first + difference} - ${difference} = ${first} cm.`, measurementStandard);
      if (week === 6) return task("length-after-cut", "result", "solve", "measurement",
        `A strip is ${first + difference} cm long. ${difference} cm is cut off. How many centimeters remain?`,
        "unit", { value: first, unit: "cm" }, "Subtract the part cut off.",
        `${first + difference} - ${difference} = ${first} cm.`, measurementStandard);
      return task(later ? "length-difference" : "missing-length", later ? "change" : "part", "compare", "measurement",
        later ? `A blue strip is ${first} cm and a red strip is ${first + difference} cm. How many centimeters longer is the red strip?`
          : `Two strips together measure ${first + difference} cm. One strip measures ${first} cm. How long is the other strip?`,
        "unit", { value: difference, unit: "cm" }, "Subtract the known length from the total.",
        `${first + difference} - ${first} = ${difference} cm.`, measurementStandard);
    }
    if (skill === "g1Time" || skill === "g2Time") {
      const hour = 1 + seed % 10, minutes = skill === "g1Time" ? 30 : 5 * (2 + variant % 8);
      if (skill === "g1Time" && [4, 5, 6, 7, 8].includes(week)) {
        const prompts = {
          4: [`A clock shows ${hour}:30. What time will it show half an hour later?`, `${hour + 1}:00`],
          5: [`A game ends at ${hour}:30 after half an hour. What time did it start?`, `${hour}:00`],
          6: [`A clock shows ${hour}:30. What time did it show half an hour earlier?`, `${hour}:00`],
          7: [`A clock shows ${hour}:00. What time will it show half an hour later?`, `${hour}:30`],
          8: [`A game starts at ${hour}:30 and lasts half an hour. What time does it end?`, `${hour + 1}:00`]
        };
        const [prompt, answer] = prompts[week];
        return task(`clock-week-${week}-time-unknown`, week === 5 || week === 6 ? "start" : "result", "solve", "schedule",
          prompt, "text", [answer], "Count forward or backward by half an hour.", `The requested time is ${answer}.`);
      }
      if (skill === "g2Time" && [4, 5, 6, 7, 8].includes(week)) {
        const prompts = {
          4: [`Reading ends at ${hour}:${String(minutes).padStart(2, "0")} after ${minutes} minutes. What time did it start?`, [`${hour}:00`]],
          5: [`A clock shows ${hour}:${String(minutes).padStart(2, "0")}. How many more minutes until ${hour + 1}:00?`, { value: 60 - minutes, unit: "min" }],
          6: [`A game runs from ${hour}:00 to ${hour}:${String(minutes).padStart(2, "0")}. How many minutes did it last?`, { value: minutes, unit: "min" }],
          7: [`A clock shows ${hour}:00. What time will it show ${minutes} minutes later?`, [`${hour}:${String(minutes).padStart(2, "0")}`]],
          8: [`A clock shows ${hour}:${String(minutes).padStart(2, "0")}. How many minutes have passed since ${hour}:00?`, { value: minutes, unit: "min" }]
        };
        const [prompt, answer] = prompts[week];
        return task(`clock-week-${week}-time-unknown`, week === 4 ? "start" : "change", "solve", "schedule",
          prompt, Array.isArray(answer) ? "text" : "unit", answer,
          "Count by fives between the two times.", `The answer is ${Array.isArray(answer) ? answer[0] : `${answer.value} min`}.`);
      }
      return later
        ? task("clock-minutes-remaining", "change", "solve", "schedule",
          `A clock shows ${hour}:${String(minutes).padStart(2, "0")}. How many minutes until ${hour + 1}:00?`,
          "unit", { value: 60 - minutes, unit: "min" }, "Count on to the next hour.", `${60} - ${minutes} = ${60 - minutes} min.`)
        : task("clock-time-from-duration", "result", "solve", "schedule",
          `A game starts at ${hour}:00 and lasts ${minutes} minutes. What time does it end?`,
          "text", [`${hour}:${String(minutes).padStart(2, "0")}`], "Count forward from the hour.",
          `The game ends at ${hour}:${String(minutes).padStart(2, "0")}.`);
    }
    if (skill === "g1Data" || skill === "g2Data" || skill === "g3Data") {
      const scale = skill === "g3Data" ? 2 : 1;
      const first = skill === "g1Data" ? 5 + seed % 4 : a * scale;
      const second = skill === "g1Data" ? first + 2 + variant % 3 : (a + b) * scale;
      if (skill !== "g3Data") {
        const cases = {
          2: [`A survey has Apples: ${first}, Pears: ${second}. If ${b} pear votes change to apple votes, how many apple votes are there?`, first + b, "result", "transfer", `${first} + ${b} = ${first + b} apple votes.`],
          3: skill === "g1Data"
            ? [`A survey has Apples: ${first}, Pears: ${second}. How many more votes did pears get than apples?`, second - first, "change", "compare", `${second} - ${first} = ${second - first} votes.`]
            : [`A survey has Apples: ${first}, Pears: ${second}. If ${b} more people vote for apples, how many votes are there in both categories?`, first + second + b, "result", "solve-two-step", `${first} + ${b} + ${second} = ${first + second + b} votes.`],
          4: [`A survey has Apples: ${first}, Pears: ${second}. How many votes are there in both categories?`, first + second, "result", "combine", `${first} + ${second} = ${first + second} votes.`],
          5: [`A survey has Apples: ${first}, Pears: ${second}. If ${b} pear votes are removed, how many votes remain in both categories?`, first + second - b, "result", "solve-two-step", `${first} + ${second} - ${b} = ${first + second - b} votes.`],
          6: [`A survey has Apples: ${first}, Pears: ${second}. How many apple votes are needed to tie with pears?`, second - first, "change", "balance", `${second} - ${first} = ${second - first} more apple votes.`],
          7: [`A survey has Apples: ${first}, Pears: ${second}. ${b} apple votes were counted late. What is the revised apple total?`, first + b, "result", "correct-error", `${first} + ${b} = ${first + b} apple votes.`],
          8: skill === "g1Data"
            ? [`A survey has Apples: ${first}, Pears: ${second}. If ${b} pear votes switch to apples, how many votes are there in all?`, first + second, "result", "conserve", `Moving votes does not change the total: ${first} + ${second} = ${first + second}.`]
            : [`A survey has Apples: ${first}, Pears: ${second}. If each category gains ${b} votes, how many votes are there altogether?`, first + second + 2 * b, "result", "solve-two-step", `(${first} + ${b}) + (${second} + ${b}) = ${first + second + 2 * b} votes.`]
        };
        const [prompt, answer, unknown, action, solution] = cases[week];
        return task(`survey-week-${week}`, unknown, action, "survey", prompt, "integer", answer,
          "Use only the counts and changes stated in the survey.", solution);
      }
      return task(later ? "graph-missing-category" : "graph-difference", later ? "part" : "change", "compare", "survey",
        later ? `A survey shows Apples: ${first}, Pears: ${second}. How many more votes did pears get than apples?`
          : `A survey shows Apples: ${first}, Pears: ${second}. How many more votes did pears receive?`,
        "integer", second - first, "Subtract the smaller count from the larger.", `${second} - ${first} = ${second - first}.`);
    }
    if (skill === "g1Shapes" || skill === "g2Shapes") {
      const parts = skill === "g1Shapes" ? 4 : [2, 3, 4][seed % 3];
      if (week >= 4 || week === 2) {
        const colored = week === 5 || week === 8 ? 1 : week === 7 ? 1 + (seed + variant) % 2 : Math.min(2, parts - 1);
        const cases = {
          2: [`A rectangle has ${parts - 1} uncolored equal shares and one colored share. How many equal shares are in the whole?`, parts, "result", "combine"],
          4: [`A rectangle has ${parts} equal shares. ${colored} ${colored === 1 ? "is" : "are"} colored. How many shares still need coloring to complete the whole?`, parts - colored, "change", "complete"],
          5: [`A rectangle has ${parts} equal shares. One is colored, and another is erased. How many shares are neither colored nor erased?`, parts - 2, "part", "solve-two-step"],
          6: [`A rectangle has ${parts - 1} equal shares marked. One more equal share completes the whole. How many shares make the whole?`, parts, "result", "complete"],
          7: [`A rectangle has ${parts} equal shares. ${colored} ${colored === 1 ? "is" : "are"} colored, and a different share is circled. How many are neither colored nor circled?`, Math.max(0, parts - colored - 1), "part", "solve-two-step"],
          8: [`A rectangle is split into ${parts} equal shares. One share is colored. How many are not colored?`, parts - 1, "part", "compare"]
        };
        const [prompt, answer, unknown, action] = cases[week];
        const calculation = {
          2: `${parts - 1} + 1`,
          4: `${parts} - ${colored}`,
          5: `${parts} - 1 - 1`,
          6: `${parts - 1} + 1`,
          7: `${parts} - ${colored} - 1`,
          8: `${parts} - 1`
        }[week];
        return task(`shares-week-${week}`, unknown, action, "sharing", prompt, "integer", answer,
          "Count each equal share exactly once.", `${calculation} = ${answer} shares.`,
          { standard: skill === "g1Shapes" ? "1.G.A.3" : "2.G.A.3" });
      }
      return task(later ? "shares-left" : "shares-used", "part", "interpret", "sharing",
        later ? `A rectangle has ${parts} equal shares. One share is colored. How many shares remain uncolored?`
          : `A rectangle has ${parts} equal shares. Two shares are colored. How many shares are uncolored?`,
        "integer", parts - (later ? 1 : 2), "Subtract the colored shares from all the shares.",
        `${parts} - ${later ? 1 : 2} = ${parts - (later ? 1 : 2)} shares.`, { standard: skill === "g1Shapes" ? "1.G.A.3" : "2.G.A.3" });
    }
    if (skill === "g2Place") {
      const hundreds = 2 + seed % 5, tens = 2 + variant % 6, number = hundreds * 100 + tens * 10 + b;
      return task(later ? "missing-hundreds" : "hundred-after-exchange", later ? "part" : "result", "decompose", "bundles",
        later ? `A collection has ${number} tokens. ${tens * 10 + b} are not in bags of 100. How many full bags of 100 are there?`
          : `A collection has ${number} tokens. One bag of 100 tokens is removed. How many tokens remain?`,
        "integer", later ? hundreds : number - 100, "Use the hundreds, tens, and ones.",
        later ? `${number} - ${tens * 10 + b} = ${hundreds * 100}, or ${hundreds} bags.` : `${number} - 100 = ${number - 100}.`);
    }
    if (skill === "g2Add") {
      const start = 32 + seed % 19, change = 11 + variant % 9, end = start + change;
      if (week === 4) return task("two-step-change-unknown", "change", "solve-two-step", "library",
        `A cart had ${start} books. ${b} were returned and some were added. Now it has ${end + b}. How many were added?`,
        "integer", change, "Undo the return, then compare with the start.", `${end + b} - ${b} - ${start} = ${change}.`, { standard: "2.OA.A.1" });
      if (week === 7) return task("two-step-final-count", "result", "solve-two-step", "library",
        `A cart had ${start} books. ${change} were added, then ${b} were shelved. How many are on the cart?`,
        "integer", end - b, "Add first, then subtract.", `${start} + ${change} - ${b} = ${end - b}.`, { standard: "2.OA.A.1" });
      return task(later ? "two-step-start-unknown" : "subtraction-change-unknown", later ? "start" : "change", later ? "solve-two-step" : "solve", "library",
        later ? `Some books were on a cart. ${change} were added, then ${b} were returned. Now there are ${end - b}. How many were there at first?`
          : `A cart had ${end} books. Some were shelved. ${start} remain. How many were shelved?`,
        "integer", later ? start : change, "Undo the changes in reverse order.",
        later ? `${end - b} + ${b} - ${change} = ${start}.` : `${end} - ${start} = ${change}.`, { standard: "2.OA.A.1" });
    }
    if (skill === "g2Money") {
      const quarters = 1 + seed % 3, dimes = 1 + variant % 3, cents = quarters * 25 + dimes * 10;
      if (later) {
        const change = week === 3 ? 5 + 5 * (variant % 5) : 10 * (1 + seed % 3);
        const price = cents - change;
        return week === 3
          ? task("coin-total-and-change", "change", "solve-two-step", "shopping",
            `You pay with ${quarters} ${quarters === 1 ? "quarter" : "quarters"} and ${dimes} ${dimes === 1 ? "dime" : "dimes"}. A snack costs ${price} cents. How much change do you get in cents?`,
            "unit", { value: change, unit: "cents" }, "Find the value of the coins, then subtract the price.",
            `${quarters} x 25 + ${dimes} x 10 = ${cents} cents. ${cents} - ${price} = ${change} cents.`)
          : task("change-as-dimes", "group-count", "solve-two-step", "shopping",
            `You pay ${cents} cents for a ${price}-cent snack. How many dimes equal the change?`,
            "integer", change / 10, "Find the change in cents, then count groups of ten.",
            `${cents} - ${price} = ${change} cents, which is ${change / 10} ${change === 10 ? "dime" : "dimes"}.`);
      }
      return task("missing-dimes", "group-count", "solve", "shopping",
        `You have ${quarters} ${quarters === 1 ? "quarter" : "quarters"} and enough dimes to make ${cents} cents. How many dimes do you have?`,
        "integer", dimes, "Remove the value of the quarters, then count tens.",
        `${cents} - ${quarters * 25} = ${dimes * 10} cents, or ${dimes} ${dimes === 1 ? "dime" : "dimes"}.`);
    }
    if (skill === "g2Groups") {
      const rows = 2 + seed % 4, each = 2 + variant % 4, total = rows * each;
      return task(later ? "array-missing-row" : "array-remaining", later ? "group-count" : "change", "solve", "objects",
        later ? `${total} objects are arranged with ${each} objects in each row. How many rows are there?`
          : `${rows} plates hold ${each} crackers each. ${b} crackers are eaten. How many remain?`,
        "integer", later ? rows : total - b, later ? "Count equal groups of the same size." : "Add the groups, then subtract what was eaten.",
        later ? `${total} / ${each} = ${rows}.` : `${rows} x ${each} - ${b} = ${total - b}.`);
    }
    if (skill === "g3Time") {
      const start = 8 + seed % 4, minute = 5 * (seed % 6);
      const elapsed = repeatedSkill ? (week === 3 ? 30 + 5 * (variant % 2) : week === 5 ? 50 : 30 + 5 * (variant % 4))
        : week === 6 ? 30 + 5 * (variant % 2)
        : week === 7 ? 50
          : week === 8 ? 40 + 5 * (variant % 3)
            : week === 4 ? 35 + 5 * (variant % 3)
              : 30 + 5 * (variant % 5);
      const startTotal = start * 60 + (repeatedSkill ? 45 : minute), end = startTotal + elapsed;
      const time = value => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
      if (repeatedSkill) {
        const cases = {
          2: [`Reading begins at ${time(startTotal)} and ends at ${time(end)}. After 5 minutes of warmup, how many minutes remain for reading?`, elapsed - 5, `${elapsed} - 5`],
          3: [`A game lasts from ${time(startTotal)} to ${time(end)}. A second game lasts the same amount of time. How many minutes do both games last?`, elapsed * 2, `${elapsed} x 2`],
          4: [`A bus is scheduled from ${time(startTotal)} to ${time(end)}, but arrives 5 minutes early. How long is its actual trip?`, elapsed - 5, `${elapsed} - 5`],
          5: [`A lesson runs from ${time(startTotal)} to ${time(end)}. How many minutes pass before its halfway point?`, elapsed / 2, `${elapsed} / 2`],
          6: [`An activity runs from ${time(startTotal)} to ${time(end)} with a 5-minute break. How many minutes are active?`, elapsed - 5, `${elapsed} - 5`],
          7: [`A walk is planned from ${time(startTotal)} to ${time(end)}, but ends 5 minutes late. How long does it take?`, elapsed + 5, `${elapsed} + 5`],
          8: [`A lesson begins at ${time(startTotal)} and ends at ${time(end)}. Its first 5 minutes are setup. How much lesson time remains?`, elapsed - 5, `${elapsed} - 5`]
        };
        const [prompt, answer, calculation] = cases[week];
        return task(`secondary-${week}`, "change", "solve-two-step", "schedule", prompt,
          "unit", { value: answer, unit: "min" }, "Find the clock interval before adjusting it.",
          `The interval is ${elapsed} min. ${calculation} = ${answer} min.`, { standard: "3.MD.A.1" });
      }
      const situations = {
        2: [`A bus is due to travel from ${time(startTotal)} to ${time(end)}, but arrives 5 minutes late. How many minutes does the trip take?`, elapsed + 5, "late-arrival"],
        3: [`A train is away from ${time(startTotal)} to ${time(end)}, including a 5-minute stop. How many minutes is it moving?`, elapsed - 5, "travel-with-stop"],
        4: [`Practice runs from ${time(startTotal)} to ${time(end)}. The first 10 minutes are setup. How many minutes of practice remain?`, elapsed - 10, "time-after-setup"],
        5: [`A trip is scheduled from ${time(startTotal)} to ${time(end)}, but starts 10 minutes early. How long does the trip take?`, elapsed + 10, "early-departure"],
        6: [`Two games each last as long as the interval from ${time(startTotal)} to ${time(end)}. How many minutes do both games last?`, elapsed * 2, "repeated-interval"],
        7: [`A show lasts from ${time(startTotal)} to ${time(end)}. How many minutes pass before its halfway point?`, elapsed / 2, "half-interval"],
        8: [`A lesson runs from ${time(startTotal)} to ${time(end)}. It includes a 15-minute break. How many minutes of lesson time are there?`, elapsed - 15, "lesson-minus-break"]
      };
      const [prompt, answer, family] = situations[week];
      const calculation = {
        2: `${elapsed} + 5`, 3: `${elapsed} - 5`, 4: `${elapsed} - 10`,
        5: `${elapsed} + 10`, 6: `${elapsed} x 2`, 7: `${elapsed} / 2`, 8: `${elapsed} - 15`
      }[week];
      return task(family, "change", "solve-two-step", "schedule", prompt,
        "unit", { value: answer, unit: "min" }, "Find the clock interval first, then use the stated adjustment.",
        `The clock interval is ${elapsed} min. ${calculation} = ${answer} min.`, { standard: "3.MD.A.1" });
    }
    if (skill === "g4Place") {
      const count = 12000 + seed % 7000, rounded = Math.round(count / 1000) * 1000;
      return task(later ? "rounded-count-error" : "rounding-distance", later ? "result" : "change", "evaluate", "attendance",
        later ? `A stadium recorded ${count} visitors. What is the nearest thousand visitors?`
          : `A stadium recorded ${count} visitors. Its count rounds to ${rounded}. How many visitors separate the exact and rounded counts?`,
        "integer", later ? rounded : Math.abs(count - rounded), "Find the nearest multiple of one thousand.",
        later ? `${count} rounds to ${rounded}.` : `The difference is ${Math.abs(count - rounded)}.`, { standard: "4.NBT.A.3" });
    }
    if (skill === "g4Multiply" || skill === "g5Multiply") {
      const count = skill === "g4Multiply" ? 30 + seed % 30 : 200 + seed % 150, batches = skill === "g4Multiply" ? 4 + variant % 4 : 12 + variant % 8;
      return task(later ? "multiplication-missing-groups" : "multiplication-extra-batch", later ? "group-count" : "result", "solve-two-step", "packing",
        later ? `A factory packs ${count * batches} pencils in boxes of ${count}. How many boxes does it fill?`
          : `A factory packs ${batches} boxes of ${count} pencils, then packs one more identical box. How many pencils are packed?`,
        "integer", later ? batches : count * (batches + 1), "Use the count in one box as the group size.",
        later ? `${count * batches} / ${count} = ${batches}.` : `${count} x (${batches} + 1) = ${count * (batches + 1)}.`);
    }
    if (skill === "g4Division" || skill === "g5Division") {
      const divisor = skill === "g4Division" ? 6 + seed % 4 : 12 + seed % 8, groups = 22 + variant % 12, remainder = 2 + seed % 3, total = divisor * groups + remainder;
      return task(later ? "division-leftover" : "division-extra-container", later ? "part" : "result", "interpret-remainder", "packing",
        later ? `${total} bottles are placed in full crates of ${divisor}. How many bottles are left after filling all possible crates?`
          : `${total} bottles are packed into crates holding ${divisor} each. How many crates are needed to hold every bottle?`,
        "integer", later ? remainder : groups + 1, "Divide, then interpret the leftover bottles.",
        `${total} = ${divisor} x ${groups} + ${remainder}. ${later ? `${remainder} bottles remain` : `${groups + 1} crates are needed`}.`, { standard: "4.OA.A.3" });
    }
    if (skill === "g4Measure") {
      const meters = 4 + seed % 7, additional = 2 + variant % 3;
      return task(later ? "missing-meters" : "combined-length-conversion", later ? "group-count" : "result", "convert", "measurement",
        later ? `A rope measures ${meters * 100} cm. One meter equals 100 cm. How many meters long is it?`
          : `Two ropes measure ${meters} m and ${additional} m. Each meter is 100 cm. How many centimeters long are they together?`,
        later ? "integer" : "unit", later ? meters : { value: (meters + additional) * 100, unit: "cm" },
        "One meter equals 100 centimeters.", later ? `${meters * 100} / 100 = ${meters} m.` : `(${meters} + ${additional}) x 100 = ${(meters + additional) * 100} cm.`);
    }
    if (skill === "g4Fraction") {
      const denominator = 6 + seed % 5, part = 1 + variant % 3;
      return task(later ? "fraction-remaining" : "fraction-missing-addend", "part", "solve", "measurement",
        later ? `A tank is ${part}/${denominator} full. What fraction of the tank is empty?`
          : `A trail is ${(part + 2)}/${denominator} mile long and ${part}/${denominator} mile has been walked. What fraction remains?`,
        "fraction", later ? fraction(denominator - part, denominator) : fraction(2, denominator),
        "Subtract the walked part from the full length.", later ? `1 - ${part}/${denominator} = ${fraction(denominator - part, denominator)}.` : `${part + 2}/${denominator} - ${part}/${denominator} = ${fraction(2, denominator)}.`);
    }
    if (skill === "g4Decimal" || skill === "g5Place") {
      const hundredths = 35 + seed % 45, left = hundredths / 100, right = (hundredths - 1) / 100;
      if (skill === "g4Decimal") {
        if (week === 3) return task("hundred-grid-fraction", "part", "represent", "measurement",
          `A strip is split into 100 equal squares. ${hundredths} squares are shaded. What fraction of the strip is shaded? Give a fraction with denominator 100.`,
          "fraction", `${hundredths}/100`, "Each square is one hundredth.",
          `${hundredths} out of 100 squares is ${hundredths}/100.`, { requiredDenominator: 100 });
        if (week === 5) return task("hundred-grid-unshaded", "part", "decompose", "measurement",
          `A 100-square grid has ${hundredths} squares shaded. What decimal of the grid is unshaded?`,
          "decimal", (100 - hundredths) / 100, "Count the unshaded squares out of 100.",
          `100 - ${hundredths} = ${100 - hundredths}. ${100 - hundredths}/100 = ${((100 - hundredths) / 100).toFixed(2)}.`);
        if (week === 6) return task("decimal-model-parts", "group-count", "represent", "measurement",
          `One liter is divided into 100 equal parts. A bottle contains ${left.toFixed(2)} liter. How many of those parts represent that amount?`,
          "integer", hundredths, "Each part is one hundredth of a liter.",
          `${left.toFixed(2)} = ${hundredths}/100, so ${hundredths} parts.`, { standard: "4.NF.C.6" });
        const added = 2 + variant % 7, total = hundredths + added;
        return task("hundred-grid-more-shaded", "result", "compose", "measurement",
          `A 100-square grid has ${hundredths} squares shaded. ${added} more squares are shaded. What decimal of the grid is shaded now?`,
          "decimal", total / 100, "Add the shaded squares, then write the total in hundredths.",
          `${hundredths} + ${added} = ${total}. ${total}/100 = ${(total / 100).toFixed(2)}.`);
      }
      if (skill === "g5Place" && later) return task("decimal-combined-measures", "result", "combine", "measurement",
        `Add ${left.toFixed(2)} + ${right.toFixed(2)} to find the combined length of two strips in meters.`,
        "decimal", Number((left + right).toFixed(2)), "Align hundredths before adding.",
        `${left.toFixed(2)} + ${right.toFixed(2)} = ${(left + right).toFixed(2)}.`, { standard: "5.NBT.B.7" });
      return task(later ? "decimal-change" : "decimal-distance", "change", "compare", "measurement",
        later ? `A bottle holds ${left.toFixed(2)} liter. ${right.toFixed(2)} liter is poured out. How much remains?`
          : `Two strips measure ${left.toFixed(2)} m and ${right.toFixed(2)} m. How much longer is the first strip?`,
        "decimal", Number((left - right).toFixed(2)), "Align the decimal places and subtract.",
        `${left.toFixed(2)} - ${right.toFixed(2)} = ${(left - right).toFixed(2)}.`, { standard: skill === "g5Place" ? "5.NBT.B.7" : "4.NF.C.6" });
    }
    if (skill === "g5Volume") {
      const length = 4 + seed % 5, width = 3 + variant % 4, height = 3 + seed % 4;
      return task(later ? "volume-missing-layers" : "volume-comparison", later ? "dimension" : "change", "solve-two-step", "packing",
        later ? `A box holds ${length * width * height} unit cubes. Each layer has ${length * width} cubes. How many layers fit?`
          : `One box is ${length} by ${width} by ${height} units. Another has the same base and is 1 unit shorter. What is the difference in their volumes?`,
        "integer", later ? height : length * width, "Multiply the base dimensions before comparing layers.",
        later ? `${length * width * height} / ${length * width} = ${height}.` : `One extra layer contains ${length * width} unit cubes.`);
    }
    if (skill === "g5Expressions") {
      const first = 3 + seed % 5, second = 2 + variant % 5;
      return task(later ? "expression-missing-factor" : "expression-order", later ? "factor" : "result", "evaluate", "pure-math",
        later ? `What number makes __ x (${first} + ${second}) = ${(first + second) * b}?`
          : `A player scores ${first} points in each of ${second} rounds, then earns ${b} bonus points. What is the total score?`,
        "integer", later ? b : first * second + b, "Evaluate the grouped or repeated part first.",
        later ? `${first} + ${second} = ${first + second}, so the missing factor is ${b}.` : `${first} x ${second} + ${b} = ${first * second + b}.`, { standard: "5.OA.A.1" });
    }
    return null;
  }

  function makeDistinctFocusTask(skill, seed, form, choice) {
    const structure = structures[form];
    const task = (family, unknown, action, context, prompt, type, answer, hint, solution, extra) =>
      authored(structure, `${skill}-${family}`, unknown, "story-equation", action, context,
        prompt, type, answer, hint, solution, extra);
    const n = 2 + seed % 4;
    if (skill === "g1Measure" || skill === "g2Measure") {
      const length = skill === "g1Measure" ? 8 + seed % 5 : 20 + seed % 13;
      const measurementStandard = skill === "g1Measure" ? { standard: "1.OA.A.1" } : undefined;
      if (choice === 0) return task("length-gap", "change", "compare", "classroom",
        `A string is ${length} cm long. A ribbon is ${n} cm shorter. How long is the ribbon?`,
        "unit", { value: length - n, unit: "cm" }, "Subtract the difference.", `${length} - ${n} = ${length - n} cm.`, measurementStandard);
      if (choice === 1) return task("length-sum", "result", "combine", "crafts",
        `A ${length} cm strip is joined to a ${n} cm strip. What is their total length?`,
        "unit", { value: length + n, unit: "cm" }, "Add the two lengths.", `${length} + ${n} = ${length + n} cm.`, measurementStandard);
      return task("length-before-cut", "start", "solve", "crafts",
        `After cutting off ${n} cm, a ribbon measures ${length} cm. How long was it before the cut?`,
        "unit", { value: length + n, unit: "cm" }, "Put the cut piece back.", `${length} + ${n} = ${length + n} cm.`, measurementStandard);
    }
    if (skill === "g1Compare") {
      const left = 30 + seed % 30, right = left + n;
      if (choice === 0) return task("equalize-collections", "change", "compare", "collections",
        `Mina has ${left} shells and Omar has ${right}. How many shells does Mina need to match Omar?`,
        "integer", n, "Compare the two totals.", `${right} - ${left} = ${n}.`);
      if (choice === 1) return task("combined-collections", "result", "combine", "collections",
        `Mina has ${left} shells and Omar has ${right}. How many shells do they have together?`,
        "integer", left + right, "Add both collections.", `${left} + ${right} = ${left + right}.`);
      return task("removed-to-match", "change", "solve", "collections",
        `Omar has ${right} shells. Mina has ${left}. How many must Omar give away to have the same number?`,
        "integer", n, "Subtract the smaller count.", `${right} - ${left} = ${n}.`);
    }
    if (skill === "g1Add" || skill === "g2Add") {
      const start = skill === "g1Add" ? 7 + seed % 5 : 32 + seed % 18;
      if (choice === 0) return task("join-change-unknown", "change", "solve", "playground",
        `${start} children are playing. More arrive, making ${start + n}. How many children arrived?`,
        "integer", n, "Compare the starting and final counts.", `${start + n} - ${start} = ${n}.`);
      if (choice === 1) return task("give-away-start-unknown", "start", "solve", "classroom",
        `After giving away ${n} cards, Ana has ${start}. How many cards did Ana have before?`,
        "integer", start + n, "Add the given-away cards back.", `${start} + ${n} = ${start + n}.`);
      return task("compare-counters", "change", "compare", "collections",
        `One cup has ${start} counters. Another has ${start + n}. How many extra counters are in the second cup?`,
        "integer", n, "Compare the two cups.", `${start + n} - ${start} = ${n}.`);
    }
    if (skill === "g2Groups") {
      const rows = 3 + seed % 3, each = 3 + n % 3, total = rows * each;
      if (choice === 0) return task("groups-with-one-missing", "change", "solve-two-step", "classroom",
        `${rows} trays hold ${each} cups each. 1 cup breaks. How many unbroken cups remain?`,
        "integer", total - 1, "Find the total before removing one.", `${rows} x ${each} - 1 = ${total - 1}.`);
      if (choice === 1) return task("groups-after-added-row", "result", "combine", "garden",
        `A garden has ${rows} rows of ${each} plants. One more identical row is planted. How many plants grow there now?`,
        "integer", total + each, "Add one more group.", `(${rows} + 1) x ${each} = ${total + each}.`);
      return task("groups-missing-size", "group-size", "solve", "classroom",
        `${total} pencils are shared equally among ${rows} tables. How many pencils go to each table?`,
        "integer", each, "Split the total into equal groups.", `${total} / ${rows} = ${each}.`);
    }
    if (skill === "g1Place" || skill === "g2Place") {
      const unit = skill === "g1Place" ? 10 : 100, count = skill === "g1Place" ? 3 + seed % 4 : 2 + seed % 5;
      const total = count * unit + n;
      if (choice === 0) return task("bundled-after-sharing", "part", "decompose", "collections",
        `${total} sticks include ${n} loose sticks. How many sticks are in complete bundles?`,
        "integer", count * unit, "Remove the loose sticks.", `${total} - ${n} = ${count * unit}.`);
      if (choice === 1) return task("missing-bundle-count", "group-count", "decompose", "collections",
        `${total} sticks include ${n} loose sticks. The rest are in bundles of ${unit}. How many bundles are there?`,
        "integer", count, "Remove the loose sticks, then count bundles.", `(${total} - ${n}) / ${unit} = ${count}.`);
      return task("one-bundle-added", "result", "transform", "collections",
        `A box has ${count} bundles of ${unit} sticks and ${n} loose sticks. Another bundle is added. How many sticks are there?`,
        "integer", total + unit, "Count all the bundles and loose sticks.", `${total} + ${unit} = ${total + unit}.`);
    }
    if (skill === "g1Time") {
      const hour = 2 + seed % 9;
      if (choice === 0) return task("half-hour-before", "start", "solve", "schedule",
        `A game ends at ${hour}:00 after half an hour. At what time did it start?`,
        "text", [`${hour - 1}:30`], "Move back half an hour.", `Half an hour before ${hour}:00 is ${hour - 1}:30.`);
      if (choice === 1) return task("half-hour-after", "result", "solve", "schedule",
        `A story begins at ${hour}:30. What time is it half an hour later?`,
        "text", [`${hour + 1}:00`], "Move forward half an hour.", `Half an hour after ${hour}:30 is ${hour + 1}:00.`);
      return task("half-hour-gap", "change", "compare", "schedule",
        `A game begins at ${hour}:00 and ends at ${hour}:30. How many minutes does the game last?`,
        "unit", { value: 30, unit: "min" }, "Count the minutes between the times.", `The game lasts 30 min.`);
    }
    if (skill === "g4Place") {
      const count = 14000 + seed % 4500, change = 1000 + n * 100;
      if (choice === 3) return task("count-before-tickets", "start", "solve-two-step", "attendance",
        `A hall holds ${count + change} guests after ${change + n * 100} arrive and ${n * 100} leave. How many guests were there first?`,
        "integer", count, "Undo the departure and the arrival.",
        `${count + change} + ${n * 100} - ${change + n * 100} = ${count}.`, { standard: "4.NBT.B.4" });
      if (choice === 0) return task("capacity-before-arrivals", "start", "solve", "attendance",
        `After ${change} guests arrive, a hall holds ${count + change} guests. How many guests were there before?`,
        "integer", count, "Subtract the arriving guests.", `${count + change} - ${change} = ${count}.`, { standard: "4.NBT.B.4" });
      if (choice === 1) return task("rounded-attendance-gap", "change", "compare", "attendance",
        `A hall holds ${count} guests. Its capacity is ${count + change}. How many empty places remain?`,
        "integer", change, "Subtract attendance from capacity.", `${count + change} - ${count} = ${change}.`, { standard: "4.NBT.B.4" });
      return task("arrival-and-departure", "result", "solve-two-step", "attendance",
        `A hall has ${count} guests. ${change} arrive and ${n * 100} leave. How many guests remain?`,
        "integer", count + change - n * 100, "Add arrivals before subtracting departures.",
        `${count} + ${change} - ${n * 100} = ${count + change - n * 100}.`, { standard: "4.NBT.B.4" });
    }
    if (skill === "g4Division") {
      const size = 6 + seed % 4, groups = 20 + seed % 12, rest = 2 + seed % 3, total = size * groups + rest;
      if (choice === 0) return task("crates-and-leftovers", "group-count", "interpret-remainder", "packing",
        `${total} jars go into crates holding ${size} each. How many completely full crates can be packed?`,
        "integer", groups, "The leftover jars do not fill a crate.", `${total} = ${size} x ${groups} + ${rest}.`, { standard: "4.OA.A.3" });
      if (choice === 1) return task("fill-final-crate", "change", "interpret-remainder", "packing",
        `${total} jars go into crates holding ${size} each. How many jars are needed to fill the final crate?`,
        "integer", size - rest, "Subtract the remainder from one crate.", `${size} - ${rest} = ${size - rest}.`, { standard: "4.OA.A.3" });
      return task("groups-after-removal", "group-count", "solve-two-step", "packing",
        `${total} jars include ${rest} damaged ones. The rest fill crates of ${size}. How many crates are full?`,
        "integer", groups, "Remove the damaged jars before dividing.", `(${total} - ${rest}) / ${size} = ${groups}.`, { standard: "4.OA.A.3" });
    }
    if (skill === "g5FractionAdd") {
      const first = 1 + seed % 2, sum = fraction(4 * first + 3, 12), difference = fraction(4 * first - 3, 12);
      if (choice === 0) return task("unlike-fraction-missing-part", "part", "solve", "measurement",
        `A trail is ${sum} mile long. ${first}/3 mile was walked. What fraction remains?`,
        "fraction", "1/4", "Rename both lengths with twelfths.", `${sum} - ${first}/3 = 1/4.`);
      if (choice === 1) return task("unlike-fraction-total", "result", "combine", "measurement",
        `Two trails measure ${first}/3 and 1/4 mile. What fraction of a mile is their total length?`,
        "fraction", sum, "Use a common denominator of twelve.", `${first}/3 + 1/4 = ${sum}.`);
      if (choice === 2) return task("unlike-fraction-leftover", "part", "solve-two-step", "cooking",
        `A recipe needs 1 cup. ${first}/3 cup and 1/4 cup are used. What fraction is still needed?`,
        "fraction", fraction(12 - 4 * first - 3, 12), "Combine the used fractions, then subtract from one.",
        `1 - ${first}/3 - 1/4 = ${fraction(12 - 4 * first - 3, 12)}.`);
      if (choice === 3) return task("unlike-fraction-before-use", "start", "solve", "measurement",
        `After using 1/4 mile of ribbon, ${first}/3 mile remains. What fraction of a mile was there before?`,
        "fraction", sum, "Add the used and remaining lengths.", `${first}/3 + 1/4 = ${sum}.`);
      return task("unlike-fraction-distance", "change", "compare", "measurement",
        `One path is ${first}/3 mile long. Another is 1/4 mile long. What fraction of a mile longer is the first?`,
        "fraction", difference, "Rename both lengths with twelfths.", `${first}/3 - 1/4 = ${difference}.`);
    }
    if (skill === "g4Fraction") {
      const d = 8, first = n, second = 2;
      if (choice === 4) return task("fraction-remaining-after-two-uses", "part", "solve-two-step", "cooking",
        `A jar holds 1 liter. ${first}/${d} liter is used, then ${second}/${d} liter is used. What fraction remains?`,
        "fraction", fraction(d - first - second, d), "Combine the two used parts, then subtract from one.",
        `1 - ${first}/${d} - ${second}/${d} = ${fraction(d - first - second, d)}.`);
      if (choice === 3) return task("fraction-before-use", "start", "solve", "measurement",
        `After using ${second}/${d} of a ribbon, ${first}/${d} remains. What fraction of a whole ribbon was there before?`,
        "fraction", fraction(first + second, d), "Add the used and remaining shares.",
        `${first}/${d} + ${second}/${d} = ${fraction(first + second, d)}.`);
      if (choice === 0) return task("fraction-missing-part", "part", "solve", "measurement",
        `A trail is ${first + second}/${d} mile long. ${first}/${d} mile was walked. What fraction remains?`,
        "fraction", fraction(second, d), "Subtract the walked part.", `${first + second}/${d} - ${first}/${d} = ${fraction(second, d)}.`);
      if (choice === 1) return task("fraction-joined-parts", "result", "combine", "measurement",
        `Two pieces measure ${first}/${d} and ${second}/${d} meter. What fraction of a meter is their total length?`,
        "fraction", fraction(first + second, d), "Add numerators with the same denominator.", `${first}/${d} + ${second}/${d} = ${fraction(first + second, d)}.`);
      return task("fraction-to-whole", "part", "solve", "measurement",
        `A tank is ${first}/${d} full. What fraction must be added to fill the tank?`,
        "fraction", fraction(d - first, d), "Subtract the filled part from one whole.", `1 - ${first}/${d} = ${fraction(d - first, d)}.`);
    }
    if (skill === "g4Factors") {
      const number = (n + 2) * 6;
      if (choice === 4) return task("factor-pair-after-removal", "factor", "solve-two-step", "packing",
        `${number + n} tiles include ${n} spares. The rest make ${n + 2} equal rows. How many tiles are in each row?`,
        "integer", 6, "Remove spares before finding the other factor.", `(${number + n} - ${n}) / ${n + 2} = 6.`);
      if (choice === 3) return task("missing-factor-after-removal", "factor", "solve-two-step", "packing",
        `${number + 6} tiles include 6 spare tiles. The rest form 6 equal rows. How many tiles are in each row?`,
        "integer", n + 2, "Remove the spares before dividing.", `(${number + 6} - 6) / 6 = ${n + 2}.`);
      if (choice === 0) return task("missing-factor", "factor", "solve", "packing",
        `${number} tiles are arranged in 6 equal rows. How many tiles are in each row?`,
        "integer", n + 2, "Divide by the number of rows.", `${number} / 6 = ${n + 2}.`);
      if (choice === 1) return task("factor-pair-product", "result", "combine", "packing",
        `A rectangle has 6 rows of ${n + 2} tiles. How many tiles cover the rectangle?`,
        "integer", number, "Multiply the factor pair.", `6 x ${n + 2} = ${number}.`);
      return task("divisibility-remainder", "part", "evaluate", "packing",
        `${number + 1} tiles are put in groups of 6. How many tiles are left over?`,
        "integer", 1, "Find the largest multiple of six below the total.", `${number + 1} = 6 x ${n + 2} + 1.`);
    }
    if (skill === "g4Measure") {
      const meters = 7 + seed % 4;
      if (choice === 0) return task("converted-length-gap", "change", "compare", "measurement",
        `One rope is ${meters} m long. Another is ${meters * 100 + n * 100} cm long. One meter is 100 cm. How many centimeters longer is the second?`,
        "unit", { value: n * 100, unit: "cm" }, "Convert meters before comparing.", `${meters * 100 + n * 100} - ${meters * 100} = ${n * 100} cm.`);
      if (choice === 1) return task("rope-after-cut", "result", "solve-two-step", "measurement",
        `A ${meters} m rope loses ${n * 100} cm. One meter is 100 cm. How many centimeters remain?`,
        "unit", { value: (meters - n) * 100, unit: "cm" }, "Convert meters to centimeters before subtracting.",
        `${meters * 100} - ${n * 100} = ${(meters - n) * 100} cm.`);
      return task("missing-rope-length", "start", "solve-two-step", "measurement",
        `After cutting ${n * 100} cm, a rope measures ${meters} m. One meter is 100 cm. How long was it originally in centimeters?`,
        "unit", { value: (meters + n) * 100, unit: "cm" }, "Convert, then restore the cut length.",
        `${meters * 100} + ${n * 100} = ${(meters + n) * 100} cm.`);
    }
    if (skill === "g5Volume") {
      const base = 4 + seed % 4, height = 3 + n % 3;
      if (choice === 0) return task("volume-after-layer", "result", "solve-two-step", "packing",
        `A box has ${base} rows of ${n} cubes in each of ${height} layers. One layer is added. How many cubes fit now?`,
        "integer", base * n * (height + 1), "Find the cubes per layer first.", `${base} x ${n} x (${height} + 1) = ${base * n * (height + 1)}.`);
      if (choice === 1) return task("missing-base-width", "dimension", "solve", "packing",
        `A box holds ${base * n * height} cubes in ${height} layers. Each layer has ${base} rows. How many cubes are in each row?`,
        "integer", n, "Divide by the layers and rows.", `${base * n * height} / (${height} x ${base}) = ${n}.`);
      return task("volume-difference", "change", "compare", "packing",
        `Two boxes have bases of ${base} by ${n} units. One is ${height} units high and the other ${height + 2}. What is their volume difference?`,
        "integer", 2 * base * n, "Compare the number of equal layers.", `2 x ${base} x ${n} = ${2 * base * n}.`);
    }
    if (skill === "g4Decimal" || skill === "g5Place") {
      const hundredths = 35 + seed % 40, difference = n / 100, first = hundredths / 100;
      if (choice === 4) return task("decimal-missing-addend", "change", "solve", "measurement",
        `A bottle holds ${first.toFixed(2)} liter. After more is added, it holds ${(first + difference).toFixed(2)} liter. How much was added?`,
        "decimal", difference, "Subtract the starting amount.", `${(first + difference).toFixed(2)} - ${first.toFixed(2)} = ${difference.toFixed(2)}.`, { standard: skill === "g4Decimal" ? "4.NF.C.6" : "5.NBT.B.7" });
      if (choice === 0) return task("decimal-poured-out", "result", "solve", "measurement",
        `A bottle holds ${first.toFixed(2)} liter. ${difference.toFixed(2)} liter is poured out. How much remains?`,
        "decimal", Number((first - difference).toFixed(2)), "Subtract hundredths.", `${first.toFixed(2)} - ${difference.toFixed(2)} = ${(first - difference).toFixed(2)}.`, { standard: skill === "g4Decimal" ? "4.NF.C.6" : "5.NBT.B.7" });
      if (choice === 1) return task("decimal-missing-start", "start", "solve", "measurement",
        `A bottle holds ${first.toFixed(2)} liter after ${difference.toFixed(2)} liter is added. How much was there before?`,
        "decimal", Number((first - difference).toFixed(2)), "Subtract the added amount.", `${first.toFixed(2)} - ${difference.toFixed(2)} = ${(first - difference).toFixed(2)}.`, { standard: skill === "g4Decimal" ? "4.NF.C.6" : "5.NBT.B.7" });
      return task("decimal-two-containers", "result", "combine", "measurement",
        `Two containers hold ${first.toFixed(2)} and ${difference.toFixed(2)} liter. How much do they hold altogether?`,
        "decimal", Number((first + difference).toFixed(2)), "Add hundredths.", `${first.toFixed(2)} + ${difference.toFixed(2)} = ${(first + difference).toFixed(2)}.`, { standard: skill === "g4Decimal" ? "4.NF.C.6" : "5.NBT.B.7" });
    }
    if (skill === "g5FractionMultiply") {
      const whole = 6 + seed % 5;
      if (choice === 0) return task("fraction-of-set", "part", "solve", "collections",
        `A box has ${whole * 4} marbles. One fourth (1/4) are blue. How many blue marbles are there?`,
        "integer", whole, "Split the marbles into four equal groups.", `${whole * 4} / 4 = ${whole}.`);
      if (choice === 1) return task("fraction-after-sharing", "result", "solve-two-step", "collections",
        `${whole * 4} marbles are shared equally among 4 teams. Each team gives away 2. How many does one team keep?`,
        "integer", whole - 2, "Divide first, then subtract.", `${whole * 4} / 4 - 2 = ${whole - 2}.`);
      return task("fraction-comparison", "change", "compare", "collections",
        `One fourth (1/4) of ${whole * 4} marbles are blue. Half (1/2) are green. How many more are green than blue?`,
        "integer", whole, "Compare one half with one fourth.", `${whole * 2} - ${whole} = ${whole}.`);
    }
    return null;
  }

  function addDifficulty(question, profile, difficultyLevel, form, position, skill, repair = false) {
    const result = { ...question };
    const reasoningSteps = {
      "solve-two-step": 3,
      decompose: 3,
      "correct-step": 3,
      counterexample: 3,
      generalize: 3,
      construct: 3,
      "interpret-remainder": 2,
      "justify-equivalence": 2,
      "justify-without-calculation": 2,
      evaluate: 2,
      compare: 2,
      match: 2,
      explain: 2,
      "show-another-way": 2
    }[result.reasoningAction] || (["mixed", "reasoning"].includes(result.factForm) || result.structure === "reasoning" ? 2 : 1);
    const factUnknownComplexity = {
      direct: 1,
      inverse: 2,
      "unknown-left": 3,
      "unknown-right": 3,
      mixed: 4,
      factor: 4,
      multiple: 4,
      reasoning: 5,
      compensation: 3,
      "place-value": 3
    }[result.factForm];
    const taskUnknownComplexity = {
      none: 1,
      result: 1,
      point: 2,
      coordinate: 2,
      part: 2,
      change: 3,
      "group-size": 3,
      "group-count": 3,
      quotient: 3,
      factor: 3,
      start: 4,
      construction: 5,
      relationship: 5,
      dimension: 5
    }[result.unknownPosition];
    const unknownComplexity = factUnknownComplexity || taskUnknownComplexity || (form === 1 ? 2 : form >= 2 ? 3 : 1);
    const promptNumbers = [...result.prompt.matchAll(/-?\d+(?:\.\d+)?/g)].map(match => Math.abs(Number(match[0])));
    const largest = Math.max(1, ...promptNumbers);
    const decimalPlaces = Math.max(0, ...promptNumbers.map(value => String(value).split(".")[1]?.length || 0));
    const structureComplexity = { fluency: 1, conceptual: 2, "word problem": 3, reasoning: 4, drawing: 4, explanation: 5 }[result.structure] || 1;
    const representationComplexity = {
      equation: 1,
      text: 1,
      "story-equation": 2,
      "base-ten-description": 2,
      "expanded-form": 2,
      "coin-list": 2,
      "factor-list": 2,
      "property-list": 2,
      table: 3,
      comparison: 3,
      "partial-products": 3,
      "partial-quotients": 3,
      "fraction-decimal": 3,
      "place-value-chart": 3,
      clock: 3,
      ruler: 3,
      array: 3,
      "bar-graph": 3,
      "number-line": 4,
      "line-plot": 5,
      "fraction-bar": 4,
      "rectangle-model": 4,
      "angle-diagram": 4,
      "coordinate-grid": 4,
      "prism-model": 5,
      drawing: 5
    }[result.representation] || structureComplexity;
    const sizeComplexity = largest < 10 ? 1
      : largest < 20 ? 2
      : largest < 100 ? 3
      : largest < 500 ? 4
      : largest < 1000 ? 5
      : largest < 10000 ? 6
      : largest < 100000 ? 7
      : 8;
    const dimensions = {
      numberSize: Math.min(8, sizeComplexity + decimalPlaces),
      unknownPosition: Math.min(8, unknownComplexity),
      reasoningSteps,
      representation: Math.min(8, Math.max(structureComplexity, representationComplexity)),
      distractorSubtlety: Math.min(8, form === 3 || result.factForm === "reasoning" ? 4 : form === 1 ? 2 : 1),
      independence: Math.min(8, structureComplexity + Math.floor(unknownComplexity / 2))
    };
    return {
      ...result,
      difficulty: {
        level: repair ? 4 : difficultyLevel,
        label: repair ? "Adaptive" : practiceLabel,
        weightedScore: Object.values(dimensions).reduce((sum, value) => sum + value, 0),
        ...dimensions
      }
    };
  }

  const sourcePrioritySlots = {
    "LAI-S03-C09": ["g1Add", 108], "LAI-S19-C05": ["g1Add", 109],
    "LAI-S08-A02": ["g2Add", 108], "LAI-S19-C08": ["g2Add", 109],
    "LAI-S03-C10": ["g2Data", 108], "LAI-S22-C10": ["g2Data", 109],
    "LAI-S06-A03": ["g1Measure", 108], "LAI-S23-A01": ["g1Measure", 109],
    "LAI-S09-A04": ["g2Place", 108], "LAI-S23-A04": ["g2Place", 109],
    "LAI-S06-A02": ["g2Groups", 108], "LAI-S22-A02": ["g2Groups", 109],
    "LAI-S13-C05": ["g1Data", 101], "LAI-S14-C05": ["g1Time", 101],
    "LAI-S15-C09": ["g1Shapes", 101],
    "LAI-S08-C07": ["g1Shapes", 108], "LAI-S16-C01": ["g1Shapes", 109],
    "LAI-S08-A04": ["g2Shapes", 108], "LAI-S19-C10": ["g2Shapes", 109],
    "MOU-S04-C09": ["g4Place", 108], "MOU-S22-C07": ["g4Place", 109],
    "MOU-S04-A04": ["g5Place", 108], "MOU-S22-A01": ["g5Place", 109],
    "MOU-S09-A04": ["g5Place", 110], "MOU-S18-C01": ["g5Place", 111],
    "MOU-S11-A04": ["g5Place", 112], "MOU-S16-C01": ["g5Place", 113],
    "MOU-S03-A04": ["g5Place", 114], "MOU-S16-C08": ["g5Place", 115],
    "MOU-S04-C02": ["g3Time", 120], "MOU-S22-C02": ["g3Time", 121],
    "MOU-S08-C02": ["g3Time", 122], "MOU-S20-C02": ["g3Time", 123],
    "MOU-S11-C09": ["g4Fraction", 124], "MOU-S24-A03": ["g4Fraction", 125],
    "MOU-S08-A03": ["g4Geometry", 126], "MOU-S20-A02": ["g4Geometry", 127],
    "MOU-S01-A02": ["g4Geometry", 128], "MOU-S18-A03": ["g4Geometry", 129],
    "MOU-S11-A03": ["g4Division", 130], "MOU-S22-A03": ["g4Division", 131],
    "MOU-S08-A01": ["g5Volume", 132], "MOU-S15-C08": ["g5Volume", 133],
    "MOU-S01-C04": ["g5Multiply", 134], "MOU-S20-A04": ["g5Multiply", 135],
    "MOU-S07-A04": ["g5FractionMultiply", 136], "MOU-S14-A04": ["g5FractionMultiply", 137],
    "MOU-S19-A04": ["g5FractionMultiply", 1],
    "MOU-S04-C01": ["g5Expressions", 138], "MOU-S17-A04": ["g5Expressions", 139],
    "MOU-S06-C04": ["g5Coordinate", 140], "MOU-S23-A01": ["g5Coordinate", 141],
    "MOU-S04-A03": ["g4Factors", 142], "MOU-S23-C09": ["g4Factors", 143],
    "MOU-S12-C08": ["g5Place", 144], "MOU-S18-C08": ["g5Place", 145],
    "MOU-S04-C07": ["g4Fraction", 146], "MOU-S20-C09": ["g4Fraction", 147],
    "MOU-S02-C03": ["g4Fraction", 148], "MOU-S20-C03": ["g4Fraction", 149],
    "MOU-S03-C04": ["g5Volume", 150], "MOU-S19-C05": ["g5Volume", 151],
    "MOU-S08-A04": ["g5FractionMultiply", 152], "MOU-S20-A01": ["g5FractionMultiply", 153],
    "MOU-S01-C08": ["g5FractionAdd", 154], "MOU-S21-C05": ["g5FractionAdd", 155],
    "MOU-S02-A01": ["g5Coordinate", 156], "MOU-S19-A01": ["g5Coordinate", 157],
    "MOU-S07-A03": ["g4Measure", 158], "MOU-S17-C09": ["g4Measure", 159],
    "MOU-S21-C09": ["g4Geometry", 161], "MOU-S11-A02": ["g4Geometry", 162],
    "MOU-S12-C01": ["g5Place", 164], "MOU-S15-A01": ["g5Place", 165],
    "MOU-S02-C01": ["g5FractionMultiply", 166], "MOU-S19-C01": ["g5FractionMultiply", 167]
  };

  function buildQuestion(profile, sessionNumber, section, position, skillPlan, focusShapes, focusExact, moneyAnswers, sessionPrompts, sessionUnknowns, sessionRepresentations, sessionFamilies, sessionTime, weekTasks) {
    const planIndex = position - 1 + (section === "additional" ? 12 : 0);
    let skill = skillPlan[planIndex];
    const id = `${profile.prefix}-S${String(sessionNumber).padStart(2, "0")}-${section === "core" ? "C" : "A"}${String(position).padStart(2, "0")}`;
    const manual = section === "core" && position === 12;
    const difficultyLevel = practiceLevel;
    const seed = fixedSessionSeed(profile, sessionNumber) + planIndex * 97;
    const variant = automaticSkillOccurrence(profile, sessionNumber, planIndex, skill);
    const form = scheduledStructureForm(profile, sessionNumber, planIndex, variant);
    const week = Math.ceil(sessionNumber / 3);
    const repeatedSkill = skillPlan.slice(0, planIndex).includes(skill);
    const focusWeek = repeatedSkill && !["g3Time", "g4Place", "g4Multiply", "g5Multiply"].includes(skill) ? 1 : week;
    const reasoningPosition = position;
    const illustrative = section === "core" && ([3, 6, 11, 12].includes(reasoningPosition)
      || profile.id === "moustafa" && position === 5 && sessionNumber % 2 === 0
      || profile.id === "moustafa" && sessionNumber === 22 && position === 8)
      ? makeIllustrativeTask(profile, sessionNumber, reasoningPosition, seed) : null;
    const coinStory = profile.id === "laila"
      && (sessionNumber === 14 && section === "additional" && position === 2
        || sessionNumber === 17 && section === "core" && position === 8)
      ? authored("word problem", "g2Money-change-as-dimes", "group-count", "coin-list", "solve-two-step", "shopping",
        sessionNumber === 14
          ? "You pay 35 cents for a 25-cent snack. How many dimes equal the change?"
          : "You pay 75 cents for a 45-cent snack. How many dimes equal the change?",
        "integer", sessionNumber === 14 ? 1 : 3, "Find the change in cents, then count groups of ten.",
        sessionNumber === 14
          ? "35 - 25 = 10 cents, which is 1 dime."
          : "75 - 45 = 30 cents, which is 3 dimes.") : null;
    if (illustrative) skill = illustrative.skill;
    if (coinStory) skill = "g2Money";
    const timeEndpoint = profile.id === "moustafa" && section === "core"
      && position === 10 && sessionNumber % 3 === 2;
    const timeTask = timeEndpoint ? (() => {
      const cycle = Math.floor((sessionNumber - 1) / 12);
      const startHour = 8 + (seed + cycle) % 4;
      const startMinute = 40 + 5 * (seed + cycle) % 4;
      const duration = 25 + 5 * (variant % 4);
      const endHour = startHour + 1;
      const endMinute = startMinute + duration - 60;
      const startTime = `${startHour}:${startMinute}`;
      const endTime = `${endHour}:${String(endMinute).padStart(2, "0")}`;
      const missingStart = sessionNumber % 6 === 2;
      return authored("conceptual", missingStart ? "unknown-start-minute" : "unknown-end-minute",
        missingStart ? "start" : "end", "clock-interval", "bridge-hour", "activity",
        missingStart
          ? `An activity ends at ${endTime} after ${duration} minutes. It began after ${startHour}:00. Find its start minute after ${startHour}:00.`
          : `An activity begins at ${startTime} and lasts ${duration} minutes. It ends after ${endHour}:00. Find its end minute after ${endHour}:00.`,
        "unit", { value: missingStart ? startMinute : endMinute, unit: "min" },
        missingStart
          ? "Read: Find the unknown start. Plan: Count backward across the hour. Solve, then check by adding the duration."
          : "Count forward to the next hour and beyond. Check that the interval equals the stated duration.",
        `${startTime} to ${endTime} lasts ${duration} minutes. The missing minute is ${missingStart ? startMinute : endMinute}.`,
        { timeValues: { startHour, startMinute, endHour, endMinute, duration, missingStart } });
    })() : null;
    const fractionTask = profile.id === "moustafa" && section === "additional"
      && sessionNumber === 1 && position === 4
      ? authored("reasoning", "unit-fraction-servings", "group-count", "fraction-groups", "interpret-quotient", "servings",
        "A pitcher holds 3 cups. One serving is 1/4 cup. Find the number of full servings.",
        "integer", 12, "Read: What is one serving? Plan: Count fourths in each cup. Solve, then check that 12 fourths make 3 cups.",
        "Each cup has 4 fourth-cup servings. 3 x 4 = 12 servings.", { standard: "5.NF.B.7" })
      : profile.id === "moustafa" && section === "core" && sessionNumber === 2 && position === 8
        ? authored("reasoning", "mixed-number-common-denominator", "result", "equivalent-fractions", "rename-parts", "pure-math",
          "Add 1 1/2 + 1/4. Give the answer as a fraction in simplest form.",
          "fraction", "7/4", "Rename one half as two fourths. Include the whole before you add.",
          "1 1/2 + 1/4 = 1 3/4 = 7/4.", { standard: "5.NF.A.1", requireSimplest: true })
        : null;
    if (fractionTask) skill = profile.id === "moustafa" && sessionNumber === 1 ? "g5FractionMultiply" : "g5FractionAdd";
    const priorityTask = profile.id === "moustafa" && section === "additional"
      && sessionNumber === 9 && position === 3 && skill === "g4Fraction"
      ? makeWeeklyFocusTask(skill, seed, variant, 3, 3, true)
      : profile.id === "moustafa" && (section === "core" && sessionNumber === 17 && position === 4
        || section === "additional" && sessionNumber === 23 && position === 4)
        ? makeDiagnosticTask("g5FractionMultiply", seed + 1, sessionNumber === 17 ? 0 : 3, false)
        : sourcePrioritySlots[id]
          ? makeDiagnosticTask(sourcePrioritySlots[id][0], seed + Number(sessionNumber > 12), sourcePrioritySlots[id][1], sessionNumber <= 12)
        : null;
    if (priorityTask && sessionNumber !== 9 && !sourcePrioritySlots[id]) skill = "g5FractionMultiply";
    if (sourcePrioritySlots[id]) skill = sourcePrioritySlots[id][0];
    const diagnostic = skill !== "g3Time" && !illustrative && !coinStory && !timeTask && !fractionTask && !priorityTask && !manual
      && !(profile.id === "laila" && sessionNumber === 1 && position === 5)
      && !(profile.id === "laila" && sessionNumber === 2 && section === "core" && position === 5)
      && (planIndex + sessionNumber) % 2 === 0
      ? makeDiagnosticTask(skill, seed, week >= 6 ? variant | 1
        : week === 3 && profile.id === "laila" && seed % 3 === 0 ? variant & ~1 : variant,
      sessionNumber <= 12) : null;
    let baseContent = illustrative && !priorityTask ? enrich(illustrative.content, skill) : coinStory ? enrich(coinStory, skill)
      : timeTask ? enrich(timeTask, skill)
      : priorityTask ? enrich(priorityTask, skill)
      : fractionTask ? enrich(fractionTask, skill) : diagnostic
      ? enrich(diagnostic, skill) : manual
      ? makeManual(skill, seed, difficultyLevel, focusWeek)
      : enrich((profile.id === "laila" && sessionNumber === 1 && position === 5
        ? makeAuthoredTask(skill, seed, 1, difficultyLevel, form) : null)
        || (skill !== "g3Time" && makeAuthoredTask(skill, seed,
          skill === "g4Factors" && sessionNumber === 9 ? 0
            : skill === "g1Add" && sessionNumber === 2 ? 2 : variant % 3, difficultyLevel, 3)) || (position === 11 && section === "core"
        ? makeWeeklyFocusTask(skill, seed + 43, seed % 31, 2, focusWeek, repeatedSkill)
          || makeAuto(skill, seed + 43, seed % 31, difficultyLevel, 2)
        : (form >= 2 ? makeWeeklyFocusTask(skill, seed, variant, form, focusWeek, repeatedSkill) : null)
          || makeAuto(skill, seed, variant, difficultyLevel, form)), skill);
    const sourceSeed = manual || (section === "core" && position === 11) ? seed + 43 : seed;
    const sourceVariant = manual || (section === "core" && position === 11) ? seed % 31 : variant;
    const candidates = [];
    const focus = ["word problem", "reasoning", "explanation"].includes(baseContent.structure);
    const candidateForm = manual ? 3 : baseContent.structure === "word problem" ? 2
      : baseContent.structure === "reasoning" ? 3 : baseContent.structure === "conceptual" ? 1 : form;
    if (!manual && !illustrative && !coinStory && skill !== "g3Time") {
      for (let offset = 1; offset < 6; offset += 1) {
        candidates.push(makeDiagnosticTask(skill, seed + offset * 37, variant + offset, sessionNumber <= 12));
      }
    }
    for (let choice = 0; choice < 5; choice += 1) {
      const task = makeDistinctFocusTask(skill, sourceSeed, candidateForm, choice);
      if (task) candidates.push(task);
    }
    for (let mode = 0; mode < 3; mode += 1) {
      const task = makeAuthoredTask(skill, sourceSeed, mode, difficultyLevel, candidateForm);
      if (task) candidates.push(task);
    }
    for (let offset = 1; offset < 8; offset += 1) {
      const otherWeek = (week - 1 + offset) % 8 + 1;
      for (const repeated of [repeatedSkill, !repeatedSkill]) {
        const task = makeWeeklyFocusTask(skill, sourceSeed, sourceVariant, candidateForm, otherWeek, repeated);
        if (task) candidates.push(task);
      }
    }
    for (let offset = 1; offset < 4; offset += 1) {
      candidates.push(makeAuto(skill, seed + offset * 37, variant + offset, difficultyLevel, form));
      const weekly = makeWeeklyFocusTask(skill, sourceSeed + offset * 37,
        sourceVariant + offset, candidateForm, week, repeatedSkill);
      if (weekly) candidates.push(weekly);
      if (!manual && focus && candidateForm >= 2) {
        candidates.push(makeAuto(skill, seed + offset * 37, variant + offset,
          difficultyLevel, candidateForm === 2 ? 3 : 2));
      }
    }
    const comparisonTasks = targetSkill => {
      const tasks = [];
      if (manual || !focus || gradeForSkill[targetSkill] === 3) return tasks;
      for (const [firstForm, secondForm] of [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]) {
        const first = makeAuto(targetSkill, seed, variant, difficultyLevel, firstForm);
        const second = makeAuto(targetSkill, seed + 37, variant + 1, difficultyLevel, secondForm);
        if (first.visual || second.visual || !Number.isFinite(first.answer)
          || !Number.isFinite(second.answer) || first.answerType !== "integer"
          || second.answerType !== "integer"
          || /nearest|round|digit|how many tens|divide|fraction/i.test(first.prompt + second.prompt)) continue;
        const difference = Number(Math.abs(first.answer - second.answer).toFixed(2));
        if (!difference) continue;
        tasks.push(authored(structures[candidateForm], `${targetSkill}-compare-two-results`, "change",
          "equation", "solve-two-step", "pure-math",
          `First task: ${first.prompt} Second task: ${second.prompt} How much greater is the larger result?`,
          first.answerType, difference, "Find each result before comparing them.",
          `${first.solution} ${second.solution} The difference is ${difference}.`));
      }
      return tasks;
    };
    const shape = prompt => prompt.toLowerCase().replace(/-?\d[\d,.]*(?:\/\d+)?/g, "#").replace(/\s+/g, " ");
    const collides = candidate => weekTasks.has(taskFingerprint(candidate))
      || sessionPrompts.has(candidate.prompt + "|" + JSON.stringify(candidate.visual || null));
    const repeatedAcrossWeeks = candidate => focus && [...(focusShapes.get(shape(candidate.prompt)) || [])]
      .some(previousWeek => previousWeek !== week);
    const exact = candidate => `${candidate.prompt}|${JSON.stringify(candidate.visual || null)}`;
    const crossesHour = candidate => {
      const times = [...candidate.prompt.matchAll(/\b(\d{1,2}):([0-5]\d)\b/g)].slice(0, 2);
      return times.length === 2 && Number(times[0][1]) !== Number(times[1][1]);
    };
    const familyKey = candidate => `${candidate.family}|${candidate.context}`;
    const newMoneyAnswer = skill === "g2Money" && baseContent.family === "g2Money-change-as-dimes"
      && moneyAnswers.size < 2 && !moneyAnswers.has(baseContent.answer);
    if (collides(baseContent) || !priorityTask && !newMoneyAnswer && repeatedAcrossWeeks(baseContent)
      || ["word problem", "reasoning", "explanation"].includes(baseContent.structure) && focusExact.has(exact(baseContent))
      || gradeForSkill[skill] === 3 && planIndex === 9 && !sessionTime.crossed && !crossesHour(baseContent)
      || !priorityTask && (sessionFamilies.get(familyKey(baseContent)) || 0) >= 3) {
      const options = illustrative ? [] : candidates.map(task => [skill, task]);
      if (!illustrative && gradeForSkill[skill] !== 3) {
        for (const otherSkill of profile.skillsByGrade[gradeForSkill[skill]]) {
          if (otherSkill === skill) continue;
          if (profile.id === "moustafa" && gradeForSkill[skill] === 4
            && ["g4Multiply", "g4Division"].includes(otherSkill)
              !== ["g4Multiply", "g4Division"].includes(skill)) continue;
          for (let choice = 0; choice < 5; choice += 1) {
            const task = makeDistinctFocusTask(otherSkill, sourceSeed, candidateForm, choice);
            if (task) options.push([otherSkill, task]);
          }
          for (let mode = 0; mode < 3; mode += 1) {
            const task = makeAuthoredTask(otherSkill, sourceSeed, mode, difficultyLevel, candidateForm);
            if (task) options.push([otherSkill, task]);
          }
          for (let otherWeek = 1; otherWeek <= 8; otherWeek += 1) {
            const task = makeWeeklyFocusTask(otherSkill, sourceSeed, sourceVariant, candidateForm, otherWeek);
            if (task) options.push([otherSkill, task]);
          }
        }
      }
      const available = options.map(([otherSkill, task]) => [otherSkill,
        manual ? makeManual(otherSkill, seed, difficultyLevel, week, task) : enrich(task, otherSkill)])
        .filter(([, candidate]) => (candidate.structure === baseContent.structure
          || !manual && candidate.structure !== "fluency")
          && !candidate.prompt.includes(";") && !collides(candidate)
          && (sessionFamilies.get(familyKey(candidate)) || 0) < 3
          && (gradeForSkill[skill] !== 3 || planIndex !== 9 || sessionTime.crossed || crossesHour(candidate))
          && (!["word problem", "reasoning", "explanation"].includes(candidate.structure) || !focusExact.has(exact(candidate))));
      const originalSkill = skill;
      const magnitude = candidate => Math.log10(Math.max(1,
        ...[...candidate.prompt.matchAll(/\d+(?:\.\d+)?/g)].map(match => Number(match[0]))));
      available.sort(([skillA, a], [skillB, b]) =>
        (Number(repeatedAcrossWeeks(a)) - Number(repeatedAcrossWeeks(b))) * 100
        + (Number(!a.practiceReasoning) - Number(!b.practiceReasoning)) * 15
        + (Number(a.structure !== baseContent.structure) - Number(b.structure !== baseContent.structure))
          * (profile.id === "moustafa" ? 12 : 0)
        + (Number(sessionUnknowns.has(a.unknownPosition)) - Number(sessionUnknowns.has(b.unknownPosition)))
          * (sessionUnknowns.size < (profile.id === "moustafa" ? 5 : 4) ? 10 : 0)
        + (Number(sessionRepresentations.has(a.representation)) - Number(sessionRepresentations.has(b.representation)))
          * (sessionRepresentations.size < (profile.id === "moustafa" ? 6 : 5) ? 8 : 0)
        + (Number(skillA !== originalSkill) - Number(skillB !== originalSkill)) * 120
        + (Math.abs(magnitude(a) - (profile.id === "moustafa" ? 2 : 1.25))
          - Math.abs(magnitude(b) - (profile.id === "moustafa" ? 2 : 1.25))) * 3);
      const selected = available[0];
      if (!selected) throw new Error(`No distinct same-week task for ${id}: ${skill}, ${baseContent.family}, ${candidates.length} candidates`);
      [skill, baseContent] = selected;
    }
    if (["word problem", "reasoning", "explanation"].includes(baseContent.structure)) {
      const key = shape(baseContent.prompt);
      if (!focusShapes.has(key)) focusShapes.set(key, new Set());
      focusShapes.get(key).add(week);
      focusExact.add(exact(baseContent));
    }
    sessionUnknowns.add(baseContent.unknownPosition);
    sessionRepresentations.add(baseContent.representation);
    sessionFamilies.set(familyKey(baseContent), (sessionFamilies.get(familyKey(baseContent)) || 0) + 1);
    if (skill === "g2Money" && baseContent.family === "g2Money-change-as-dimes"
      && baseContent.answer !== null) moneyAnswers.add(baseContent.answer);
    if (gradeForSkill[skill] === 3 && crossesHour(baseContent)) sessionTime.crossed = true;
    sessionPrompts.add(baseContent.prompt + "|" + JSON.stringify(baseContent.visual || null));
    weekTasks.add(taskFingerprint(baseContent));
    const content = addDifficulty(baseContent, profile, difficultyLevel, form, planIndex + 1, skill);
    const grade = gradeForSkill[skill];
    return {
      id, profileId: profile.id, session: sessionNumber, section, position, grade, gradeLabel: gradeLabel(grade),
      skill, skillName: skillNames[skill], focusArea: skillNames[skill], standard: standardForSkill[skill], manual, ...content
    };
  }

  function buildFactQuestion(profile, sessionNumber, position) {
    const operations = profile.id === "laila"
      ? ["addition", "subtraction", "addition", "subtraction", "addition", "subtraction", "addition", "subtraction"]
      : ["addition", "subtraction", "multiplication", "division", "multiplication", "division", "multiplication", "division"];
    const operation = operations[position - 1];
    const grade = profile.id === "laila" && position === (sessionNumber % 2 ? 1 : 2)
      ? 2 : profile.factGradeSlots[position - 1];
    const skill = factSkills[operation][grade];
    const difficultyLevel = practiceLevel;
    const form = scheduledFactForm(sessionNumber, position);
    const difficultyBand = practiceLabel.toLowerCase();
    const baseContent = enrich(makeFastFact(operation, grade, fixedSessionSeed(profile, sessionNumber) + position * 131, form, difficultyBand, difficultyLevel), skill);
    const content = addDifficulty(baseContent, profile, difficultyLevel, 0, position + 16, skill);
    if (grade === 2 && (operation === "addition" || operation === "subtraction")) {
      content.standard = "2.NBT.B.5";
    }
    return {
      id: `${profile.prefix}-S${String(sessionNumber).padStart(2, "0")}-F${String(position).padStart(2, "0")}`,
      profileId: profile.id,
      session: sessionNumber,
      section: "fastFacts",
      position,
      grade,
      gradeLabel: gradeLabel(grade),
      skill,
      skillName: skillNames[skill],
      focusArea: skillNames[skill],
      standard: content.standard || factStandards[operation][grade],
      manual: false,
      ...content
    };
  }

  function profileSkills(profile) {
    const grades = profile.id === "laila" ? [1, 2] : Object.keys(profile.skillsByGrade);
    return [...new Set(grades.flatMap(grade => profile.skillsByGrade[grade]))];
  }

  function generateProfile(profile) {
    const focusShapes = new Map();
    const focusExact = new Set();
    const moneyAnswers = new Set();
    const weekTasks = new Set();
    const sessions = Array.from({ length: 24 }, (_, index) => {
      const number = index + 1;
      if (number % 3 === 1) weekTasks.clear();
      const skillPlan = sessionSkillPlan(profile, number);
      const sessionPrompts = new Set();
      const sessionUnknowns = new Set();
      const sessionRepresentations = new Set();
      const sessionFamilies = new Map();
      const sessionTime = { crossed: false };
      const core = Array.from({ length: 12 }, (_, questionIndex) => buildQuestion(profile, number, "core", questionIndex + 1, skillPlan, focusShapes, focusExact, moneyAnswers, sessionPrompts, sessionUnknowns, sessionRepresentations, sessionFamilies, sessionTime, weekTasks));
      const additional = Array.from({ length: 4 }, (_, questionIndex) => buildQuestion(profile, number, "additional", questionIndex + 1, skillPlan, focusShapes, focusExact, moneyAnswers, sessionPrompts, sessionUnknowns, sessionRepresentations, sessionFamilies, sessionTime, weekTasks));
      const fastFacts = Array.from({ length: 8 }, (_, factIndex) => buildFactQuestion(profile, number, factIndex + 1));
      const title = number % 3 === 0
        ? `Cumulative checkpoint ${Math.ceil(number / 3)}`
        : `Mixed practice ${number}`;
      const allSessionQuestions = [...core, ...additional, ...fastFacts];
      return {
        id: `${profile.prefix}-S${String(number).padStart(2, "0")}`,
        profileId: profile.id,
        number,
        week: Math.ceil(number / 3),
        title,
        difficulty: { level: practiceLevel, label: practiceLabel },
        grades: [...new Set(allSessionQuestions.map(question => question.grade))].sort(),
        focus: "cumulative",
        checkpoint: number % 3 === 0,
        standards: [...new Set(allSessionQuestions.map(question => question.standard))],
        core,
        additional,
        fastFacts
      };
    });

    for (const skill of profileSkills(profile)) {
      if (profile.id === "laila" && skill.startsWith("g2")) continue;
      const questions = sessions.flatMap(session => [...session.core, ...session.additional]);
      const represented = new Set(questions.filter(question => question.skill === skill).map(question => question.structure));
      for (const structure of structures.filter(form => !represented.has(form))) {
        let replaced = false;
        const preferredWeek = 1 + (profileSkills(profile).indexOf(skill) + structures.indexOf(structure) * 3) % 8;
        const targets = questions.filter(question => question.skill === skill && !question.imReasoning
          && !["MOU-S17-C04", "MOU-S23-A04"].includes(question.id) && !sourcePrioritySlots[question.id]
          && !(profile.id === "laila" && question.id === "LAI-S01-C05")
          && questions.filter(other => other.skill === skill && other.family === question.family).length > 1
          && (question.structure === "conceptual" || question.structure === "reasoning"))
          .sort((a, b) => Math.abs(Math.ceil(a.session / 3) - preferredWeek)
            - Math.abs(Math.ceil(b.session / 3) - preferredWeek));
        for (const target of targets) {
          const session = sessions[target.session - 1];
          const peers = [...session.core, ...session.additional].filter(question => question.id !== target.id);
          const weekPeers = sessions.filter(item => item.week === session.week)
            .flatMap(item => [...item.core, ...item.additional]).filter(question => question.id !== target.id);
          for (let offset = 0; offset < 5; offset += 1) {
            const seed = fixedSessionSeed(profile, target.session) + target.position * 97 + offset * 37;
            const form = structures.indexOf(structure);
            const candidate = (structure === "word problem"
              ? makeDistinctFocusTask(skill, seed, form, offset)
                || makeWeeklyFocusTask(skill, seed, offset, form, session.week)
              : makeAuthoredTask(skill, seed, offset % 3, practiceLevel, form))
              || makeAuto(skill, seed, offset, practiceLevel, form);
            if (candidate.structure !== structure || structure === "word problem" && candidate.context === "pure-math") continue;
            const enriched = enrich(candidate, skill);
            if (weekPeers.some(question => taskFingerprint(question) === taskFingerprint(enriched))
              || peers.some(question => question.prompt === enriched.prompt
                && JSON.stringify(question.visual || null) === JSON.stringify(enriched.visual || null))
              || ["word problem", "reasoning", "explanation"].includes(structure)
                && questions.some(question => question.id !== target.id && question.prompt === enriched.prompt
                  && JSON.stringify(question.visual || null) === JSON.stringify(enriched.visual || null))) continue;
            const content = addDifficulty(enriched, profile, practiceLevel, form, target.position, skill);
            const revised = {
              id: target.id, profileId: target.profileId, session: target.session, section: target.section,
              position: target.position, grade: target.grade, gradeLabel: target.gradeLabel,
              skill, skillName: target.skillName, focusArea: target.focusArea, manual: false,
              ...content, standard: content.standard || standardForSkill[skill]
            };
            const section = target.section === "core" ? session.core : session.additional;
            section[target.position - 1] = revised;
            questions[questions.indexOf(target)] = revised;
            session.standards = [...new Set([...session.core, ...session.additional, ...session.fastFacts].map(question => question.standard))];
            represented.add(structure);
            replaced = true;
            break;
          }
          if (replaced) break;
        }
        if (!replaced) throw new Error(`No ${structure} task for ${skill}.`);
      }
    }

    const skills = profileSkills(profile);
    const repairGradeUses = {};
    const repairPlan = Array.from({ length: profile.repairCount }, (_, index) => {
      if (!profile.repairGradeSlots) {
        return [skills[index % skills.length], deterministicIndex(profile.fixedSeed + index * 149, 32)];
      }
      const grade = profile.repairGradeSlots[index];
      const gradeSkills = profile.skillsByGrade[grade];
      const occurrence = repairGradeUses[grade] || 0;
      repairGradeUses[grade] = occurrence + 1;
      const start = deterministicIndex(profile.fixedSeed + (grade + 1) * 211, gradeSkills.length);
      return [gradeSkills[(start + occurrence * 3) % gradeSkills.length], deterministicIndex(profile.fixedSeed + index * 149, 32)];
    });
    const repairs = repairPlan.map(([skill, variant], index) => {
      const repairSession = profile.id === "moustafa" ? { 14: 10, 26: 2, 28: 6, 30: 12, 31: 22 }[index] : null;
      if (repairSession) skill = "g5Volume";
      const grade = gradeForSkill[skill];
      const form = variant % 4;
      const baseContent = enrich(repairSession
        ? makeIllustrativeTask(profile, repairSession, 5, profile.fixedSeed + 700 + index * 13).content
        : makeDiagnosticTask(skill, profile.fixedSeed + 700 + index * 13, variant, index < 16), skill);
      const content = addDifficulty(baseContent, profile, 2, form, index + 1, skill, true);
      return {
        id: `${profile.prefix}-R${String(index + 1).padStart(2, "0")}`,
        profileId: profile.id,
        position: index + 1,
        grade,
        gradeLabel: gradeLabel(grade),
        skill,
        skillName: skillNames[skill],
        focusArea: skillNames[skill],
        standard: standardForSkill[skill],
        manual: false,
        ...content
      };
    });

    const weeks = Array.from({ length: 8 }, (_, index) => {
      const weekSessions = sessions.slice(index * 3, index * 3 + 3);
      return {
        week: index + 1,
        sessions: weekSessions.map(session => session.number),
        difficulty: { level: practiceLevel, label: practiceLabel },
        grades: [...new Set(weekSessions.flatMap(session => session.grades))].sort(),
        factOperations: [...new Set(weekSessions.flatMap(session => session.fastFacts)
          .filter(question => question.factPractice).map(question => question.factOperation))],
        checkpoint: (index + 1) * 3
      };
    });
    const profileSkillNames = Object.fromEntries(skills.map(skill => [skill, skillNames[skill]]));
    const profileGuidance = Object.fromEntries(skills.map(skill => [skill, skillGuidance[skill]]));
    const standardCodes = new Set([...sessions.flatMap(session => session.standards), ...repairs.map(question => question.standard)]);
    const profileStandards = Object.fromEntries([...standardCodes].sort().map(code => {
      const [summary, url] = standards[code];
      return [code, { code, summary, url }];
    }));

    return {
      id: profile.id,
      name: profile.name,
      title: profile.title,
      curriculumLabel: profile.curriculumLabel,
      version: "6.16.0",
      timerLimitSeconds: 1800,
      generation: {
        fixedSeed: profile.fixedSeed,
        templateBankVersion: 2,
        sessionTemplateSlots: profile.sessionGradeSlots.length,
        fastFactTemplateSlots: profile.factGradeSlots.length,
        idPrefix: profile.prefix
      },
      standardsSource: "https://www.thecorestandards.org/Math/",
      standards: profileStandards,
      skillNames: profileSkillNames,
      skillGuidance: profileGuidance,
      weeks,
      sessions,
      repairs
    };
  }

  const sectionTasks = typeof module !== "undefined" && module.exports ? require("./section-tasks.js") : root.MathSectionTasks;
  if (!sectionTasks) throw new Error("Load section-tasks.js before curriculum.js.");
  const profiles = Object.fromEntries(Object.entries(profileDefinitions).map(([id, profile]) =>
    [id, sectionTasks.buildProfile(profile, makeFastFact)]));
  const catalog = {
    defaultProfileId: "moustafa",
    profileOrder: ["moustafa", "laila"],
    profiles,
    taskFingerprint,
    makeFastFact,
    getProfile(profileId) {
      return profiles[profileId] || profiles.moustafa;
    }
  };

  if (typeof module !== "undefined" && module.exports) module.exports = catalog;
  root.MathFoundationProfiles = catalog;
  root.MathFoundationData = profiles.moustafa;
})(typeof window !== "undefined" ? window : globalThis);
