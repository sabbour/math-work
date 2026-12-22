(function (root) {
  "use strict";

  // Original practice questions in the style of the CogAT question types.
  // All questions are made here. None are copied from the real test.
  // Levels: 6 means Level 5/6 (Kindergarten). Levels 7 to 12 match Grades 1 to 6.
  const LEVELS = [6, 7, 8, 9, 10, 11, 12];
  const levelName = level => (level === 6 ? "Level 5/6" : `Level ${level}`);
  const gradeName = level => (level === 6 ? "Kindergarten" : `Grade ${level - 6}`);
  const primary = level => level <= 8;

  const SUBTESTS = {
    "picture-analogies": { name: "Picture analogies", battery: "verbal" },
    "verbal-analogies": { name: "Word analogies", battery: "verbal" },
    "sentence-completion": { name: "Sentence completion", battery: "verbal" },
    "picture-classification": { name: "Picture classification", battery: "verbal" },
    "verbal-classification": { name: "Word classification", battery: "verbal" },
    "number-analogies": { name: "Number analogies", battery: "quantitative" },
    "number-puzzles": { name: "Number puzzles", battery: "quantitative" },
    "number-series": { name: "Number series", battery: "quantitative" },
    "figure-matrices": { name: "Figure matrices", battery: "nonverbal" },
    "paper-folding": { name: "Paper folding", battery: "nonverbal" },
    "figure-classification": { name: "Figure classification", battery: "nonverbal" }
  };
  const BATTERIES = {
    verbal: { name: "Verbal", about: "Words and pictures" },
    quantitative: { name: "Quantitative", about: "Numbers and patterns" },
    nonverbal: { name: "Nonverbal", about: "Shapes and folding" }
  };

  function subtestsFor(level, battery) {
    const list = {
      verbal: primary(level)
        ? ["picture-analogies", "sentence-completion", "picture-classification"]
        : ["verbal-analogies", "sentence-completion", "verbal-classification"],
      quantitative: ["number-analogies", "number-puzzles", "number-series"],
      nonverbal: ["figure-matrices", "paper-folding", "figure-classification"]
    };
    return battery === "full" ? [...list.verbal, ...list.quantitative, ...list.nonverbal] : list[battery];
  }

  // Small seeded random numbers, so tests can repeat a question.
  function random(seed) {
    let a = seed >>> 0;
    const next = () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const int = (low, high) => low + Math.floor(next() * (high - low + 1));
    const pick = list => list[Math.floor(next() * list.length)];
    const shuffle = list => {
      const out = list.slice();
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
      return out;
    };
    return { next, int, pick, shuffle };
  }

  const key = value => JSON.stringify(value);

  // Put the right answer with distinct wrong answers in a random order.
  function finish(r, question, right, wrong, count) {
    const seen = new Set([key(right)]);
    const others = [];
    for (const item of wrong) {
      if (others.length === count - 1) break;
      if (item === null || item === undefined || seen.has(key(item))) continue;
      seen.add(key(item));
      others.push(item);
    }
    if (others.length < count - 1) return null;
    const choices = r.shuffle([right, ...others]);
    return { ...question, choices, answer: choices.findIndex(choice => key(choice) === key(right)) };
  }

  // Levels 5/6 to 8 use 3 choices, except Level 8 Number Puzzles, which use 4. Levels 9 and up use 5.
  const choiceCount = (level, kind) => (level === 8 && kind === "number-puzzles" ? 4 : primary(level) ? 3 : 5);

  // Upper levels mostly use the questions made for that level, and sometimes an easier one.
  function pickForLevel(r, list, level) {
    const near = list.filter(entry => entry.min >= level - 1);
    return near.length && level >= 10 && r.next() < 0.75 ? r.pick(near) : r.pick(list);
  }
  const pics = s => ({ t: "pics", s });
  const text = s => ({ t: "text", s: String(s) });

  // ---------- Verbal: pictures (Levels 5/6 to 8) ----------
  const PICTURE_PAIRS = {
    "makes": [["🐝", "🍯"], ["🐔", "🥚"], ["🐄", "🥛"], ["🐑", "🧶"]],
    "eats": [["🐰", "🥕"], ["🐒", "🍌"], ["🐶", "🦴"], ["🐭", "🧀"]],
    "is worn on": [["🧦", "🦶"], ["👓", "👀"], ["🧤", "✋"]],
    "is used with": [["🔑", "🔒"], ["⚽", "🥅"], ["🥄", "🥣"], ["✉️", "📮"]],
    "is needed for": [["☂️", "🌧️"], ["🧣", "❄️"], ["🕶️", "☀️"]]
  };
  const RELATION_TEXT = {
    "makes": "The first one makes the second one.",
    "eats": "The first one eats the second one.",
    "is worn on": "The first one is worn on the second one.",
    "is used with": "The first one is used with the second one.",
    "is needed for": "You use the first one in the weather of the second one."
  };

  function pictureAnalogy(r, level) {
    const relation = r.pick(Object.keys(PICTURE_PAIRS));
    const [top, bottom] = r.shuffle(PICTURE_PAIRS[relation]).slice(0, 2);
    const partners = new Set(Object.values(PICTURE_PAIRS).flat().filter(pair => pair[0] === bottom[0]).map(pair => pair[1]));
    const pool = r.shuffle(Object.values(PICTURE_PAIRS).flat().map(pair => pair[1]).filter(item => !partners.has(item) && item !== bottom[0]));
    const wrong = [top[1], ...pool].map(item => pics([item]));
    return finish(r, {
      kind: "picture-analogies",
      prompt: "The top two pictures go together. Which picture goes with the bottom picture in the same way?",
      stem: { t: "grid", cells: [pics([top[0]]), pics([top[1]]), pics([bottom[0]]), null] },
      explain: `${RELATION_TEXT[relation]} ${top[0]} and ${top[1]} go together, so ${bottom[0]} goes with ${bottom[1]}.`
    }, pics([bottom[1]]), wrong, choiceCount(level));
  }

  const PICTURE_SENTENCES = [
    { min: 6, s: "Which one can you use to cut paper?", a: "✂️", d: ["🥄", "🧦", "🍎", "🎈"] },
    { min: 6, s: "Which animal says moo?", a: "🐄", d: ["🐶", "🐱", "🐦", "🐟"] },
    { min: 6, s: "Which one do you wear on your feet?", a: "👟", d: ["🧢", "🧤", "👓", "👕"] },
    { min: 6, s: "Which one can fly?", a: "🦋", d: ["🐢", "🐟", "🐌", "🐄"] },
    { min: 6, s: "Which one do you use to eat soup?", a: "🥄", d: ["🔨", "✏️", "🧦", "🔑"] },
    { min: 6, s: "Which animal lives in water?", a: "🐟", d: ["🐈", "🐎", "🐑", "🐓"] },
    { min: 6, s: "Which one do you read?", a: "📖", d: ["🍕", "⚽", "🧦", "🔨"] },
    { min: 6, s: "Which one makes music?", a: "🥁", d: ["🍞", "🧦", "🥄", "🔑"] },
    { min: 6, s: "Which one do you sleep in?", a: "🛏️", d: ["🚗", "🍎", "⚽", "🥄"] },
    { min: 6, s: "Which one can you ride?", a: "🚲", d: ["🍌", "📖", "🧦", "🥛"] },
    { min: 6, s: "Which one do you use to brush your teeth?", a: "🪥", d: ["🔨", "🧤", "🍎", "⚽"] },
    { min: 6, s: "Which one can swim and quack?", a: "🦆", d: ["🐈", "🐄", "🐌", "🐝"] },
    { min: 6, s: "Which one do you drink?", a: "🥛", d: ["👟", "🔑", "📖", "🧸"] },
    { min: 6, s: "Which one do you wear on your head?", a: "🧢", d: ["🧦", "👟", "🧤", "👖"] },
    { min: 6, s: "Which one can you throw and catch?", a: "⚽", d: ["🛏️", "🚗", "🌳", "🏠"] },
    { min: 6, s: "Which animal has a long trunk?", a: "🐘", d: ["🐈", "🐟", "🐔", "🐰"] },
    { min: 6, s: "Which one do you use when it rains?", a: "☂️", d: ["🕶️", "⚽", "🍪", "🔨"] },
    { min: 7, s: "Which one is the coldest?", a: "🧊", d: ["🔥", "☕", "☀️", "🍕"] },
    { min: 7, s: "Which one has wheels?", a: "🚲", d: ["⛵", "🐴", "🎈", "🍎"] },
    { min: 7, s: "Which one tells the time?", a: "⏰", d: ["📚", "🎒", "🧸", "🍪"] },
    { min: 7, s: "Which one do you use to open a door?", a: "🔑", d: ["🥄", "🧦", "🍌", "🎈"] },
    { min: 7, s: "Which one grows on a tree?", a: "🍎", d: ["🥕", "🧀", "🥚", "🍞"] },
    { min: 7, s: "Which one keeps your hands warm?", a: "🧤", d: ["🕶️", "🍦", "⚽", "🔑"] },
    { min: 8, s: "Which one melts in the sun?", a: "🍦", d: ["🔨", "👟", "📚", "🔑"] },
    { min: 8, s: "Which one is not alive?", a: "🚗", d: ["🌳", "🐶", "🌻", "🐦"] },
    { min: 8, s: "Which one is the biggest animal?", a: "🐘", d: ["🐭", "🐜", "🐦", "🐇"] },
    { min: 8, s: "Which one can you see in the sky at night?", a: "🌙", d: ["🌻", "🐟", "🚗", "🍞"] },
    { min: 8, s: "A caterpillar grows up to become which one?", a: "🦋", d: ["🐝", "🐞", "🐜", "🐟"] },
    { min: 8, s: "Which one is a baby animal?", a: "🐣", d: ["🐘", "🐄", "🐎", "🦒"] }
  ];

  const WORD_SENTENCES = [
    { min: 9, s: "We use our ___ to smell.", a: "nose", d: ["ears", "elbows", "knees", "teeth"] },
    { min: 9, s: "A baby frog is called a ___.", a: "tadpole", d: ["kitten", "cub", "calf", "lamb"] },
    { min: 9, s: "Plants need sunlight and ___ to grow.", a: "water", d: ["sugar", "music", "plastic", "paint"] },
    { min: 9, s: "A year has twelve ___.", a: "months", d: ["weeks", "days", "hours", "seasons"] },
    { min: 9, s: "Water boils when it gets very ___.", a: "hot", d: ["cold", "dark", "wet", "small"] },
    { min: 9, s: "When you whisper, you speak very ___.", a: "quietly", d: ["loudly", "angrily", "often", "badly"] },
    { min: 9, s: "A person who fixes teeth is a ___.", a: "dentist", d: ["pilot", "farmer", "baker", "judge"] },
    { min: 9, s: "We wear a coat when the weather is ___.", a: "cold", d: ["sunny", "hot", "quiet", "dry"] },
    { min: 9, s: "A bird uses its ___ to fly.", a: "wings", d: ["beak", "feet", "eyes", "nest"] },
    { min: 9, s: "There are seven days in a ___.", a: "week", d: ["month", "year", "minute", "season"] },
    { min: 9, s: "We go to the library to borrow ___.", a: "books", d: ["shoes", "food", "toys", "money"] },
    { min: 9, s: "A fish breathes with its ___.", a: "gills", d: ["fins", "scales", "tail", "eyes"] },
    { min: 9, s: "The farmer milked the ___ in the barn.", a: "cow", d: ["pig", "hen", "goat kid", "duck"] },
    { min: 9, s: "We cut the paper with ___.", a: "scissors", d: ["glue", "crayons", "tape", "paint"] },
    { min: 9, s: "A cook makes food in the ___.", a: "kitchen", d: ["garage", "garden", "bedroom", "attic"] },
    { min: 9, s: "Snow falls in the ___.", a: "winter", d: ["summer", "morning", "desert", "ocean"] },
    { min: 9, s: "You need a ticket to ride the ___.", a: "train", d: ["slide", "stairs", "swing", "sidewalk"] },
    { min: 9, s: "The cat climbed up the tree because it was ___ of the dog.", a: "afraid", d: ["fond", "proud", "tired", "full"] },
    { min: 9, s: "We hear with our ___.", a: "ears", d: ["eyes", "hands", "nose", "toes"] },
    { min: 9, s: "At night the sky is ___.", a: "dark", d: ["bright", "green", "sunny", "loud"] },
    { min: 9, s: "We put on a ___ to keep the sun out of our eyes.", a: "hat", d: ["sock", "belt", "glove", "scarf"] },
    { min: 9, s: "A pilot flies an ___.", a: "airplane", d: ["umbrella", "anchor", "envelope", "island"] },
    { min: 9, s: "A ___ is a very young child.", a: "baby", d: ["teacher", "grandparent", "teenager", "parent"] },
    { min: 10, s: "A ___ helps you find north.", a: "compass", d: ["ruler", "clock", "scale", "magnet"] },
    { min: 11, s: "Ice is water that has ___.", a: "frozen", d: ["boiled", "spilled", "melted", "fallen"] },
    { min: 12, s: "A person who is curious likes to ___.", a: "learn", d: ["sleep", "forget", "wait", "rest"] },
    { min: 10, s: "A ___ is used to find how hot or cold something is.", a: "thermometer", d: ["ruler", "scale", "compass", "clock"] },
    { min: 10, s: "The sun rises in the ___.", a: "east", d: ["west", "north", "south", "night"] },
    { min: 10, s: "If you are early, you are not ___.", a: "late", d: ["fast", "ready", "happy", "here"] },
    { min: 10, s: "Something that is fragile breaks ___.", a: "easily", d: ["never", "rarely", "upward", "backward"] },
    { min: 10, s: "The opposite of ancient is ___.", a: "modern", d: ["old", "broken", "quiet", "tall"] },
    { min: 11, s: "A drought happens when there is too little ___.", a: "rain", d: ["wind", "sunlight", "noise", "traffic"] },
    { min: 11, s: "An author is a person who ___ books.", a: "writes", d: ["sells", "carries", "collects", "borrows"] },
    { min: 11, s: "A thermometer measures temperature, and a clock measures ___.", a: "time", d: ["distance", "weight", "speed", "length"] },
    { min: 11, s: "A word that means the same as enormous is ___.", a: "huge", d: ["tiny", "narrow", "quiet", "gentle"] },
    { min: 12, s: "A scientist tests an idea by doing an ___.", a: "experiment", d: ["errand", "accident", "apology", "exercise"] },
    { min: 12, s: "The team was ___ for the game because it practiced every day.", a: "prepared", d: ["lost", "absent", "confused", "careless"] },
    { min: 12, s: "A person who is generous likes to ___.", a: "share", d: ["hide", "complain", "argue", "sleep"] },
    { min: 12, s: "A map uses a ___ to show what each symbol means.", a: "key", d: ["lock", "door", "song", "coin"] },
    { min: 11, s: "A person who studies the stars is an ___.", a: "astronomer", d: ["architect", "athlete", "author", "actor"] },
    { min: 11, s: "A caterpillar changes into a butterfly, and a tadpole changes into a ___.", a: "frog", d: ["fish", "snake", "bird", "turtle"] },
    { min: 11, s: "The opposite of rare is ___.", a: "common", d: ["raw", "strange", "valuable", "small"] },
    { min: 12, s: "The bridge was closed because the storm made it ___ to cross.", a: "unsafe", d: ["easy", "popular", "cheap", "quiet"] },
    { min: 12, s: "Because the directions were unclear, many students were ___.", a: "confused", d: ["certain", "finished", "patient", "grateful"] },
    { min: 12, s: "Unlike a lake, an ocean has ___ water.", a: "salty", d: ["fresh", "frozen", "sweet", "shallow"] },
    { min: 12, s: "A good detective notices small ___ that other people miss.", a: "details", d: ["meals", "songs", "vehicles", "seasons"] },
    { min: 12, s: "The library was so silent that even a whisper sounded ___.", a: "loud", d: ["soft", "dark", "heavy", "slow"] }
  ];

  function sentenceCompletion(r, level) {
    const bank = primary(level) ? PICTURE_SENTENCES : WORD_SENTENCES;
    const item = pickForLevel(r, bank.filter(entry => entry.min <= level), level);
    const make = primary(level) ? value => pics([value]) : text;
    return finish(r, {
      kind: "sentence-completion",
      prompt: primary(level) ? item.s : "Which word best completes the sentence?",
      say: item.s.replace("___", "blank"),
      stem: primary(level) ? null : text(item.s),
      explain: primary(level) ? `The answer is ${item.a}.` : `"${item.s.replace("___", item.a)}"`
    }, make(item.a), r.shuffle(item.d).map(make), choiceCount(level));
  }

  const PICTURE_GROUPS = {
    fruit: ["🍎", "🍌", "🍇", "🍓", "🍐", "🍊", "🍒", "🍉", "🍋"],
    vehicles: ["🚗", "🚌", "🚲", "🚂", "✈️", "🚀", "🚕", "🚜", "⛵"],
    clothes: ["👕", "👖", "🧦", "👗", "🧢", "👟", "🧤", "🧣"],
    "music makers": ["🎸", "🥁", "🎺", "🎻", "🎹", "🎷"],
    "sea animals": ["🐙", "🐬", "🦀", "🐳", "🦈", "🐠"],
    // No penguins here: a penguin also fits with sea animals, so it could make two right answers.
    birds: ["🐦", "🦆", "🦉", "🦅", "🦜", "🐓"],
    bugs: ["🐝", "🐞", "🦋", "🐜", "🐛", "🦗"],
    sweets: ["🍰", "🍪", "🍩", "🍦", "🍫", "🧁"]
  };

  function pictureClassification(r, level) {
    const names = Object.keys(PICTURE_GROUPS);
    const group = r.pick(names);
    const [a, b, c, right] = r.shuffle(PICTURE_GROUPS[group]);
    const wrong = r.shuffle(names.filter(name => name !== group)).map(name => pics([r.pick(PICTURE_GROUPS[name])]));
    return finish(r, {
      kind: "picture-classification",
      prompt: "The top pictures are alike in some way. Which picture goes with them?",
      stem: pics([a, b, c]),
      explain: `They are all ${group}. ${right} is also one of the ${group}.`
    }, pics([right]), wrong, choiceCount(level));
  }

  // ---------- Verbal: words (Levels 9 to 12) ----------
  const WORD_PAIRS = {
    "is the opposite of": { min: 9, about: "The words are opposites.", pairs: [["hot", "cold"], ["up", "down"], ["early", "late"], ["full", "empty"], ["wet", "dry"], ["loud", "quiet"]] },
    "grows up from": { min: 9, about: "The second word is the baby of the first.", pairs: [["dog", "puppy"], ["cat", "kitten"], ["cow", "calf"], ["sheep", "lamb"], ["horse", "foal"], ["bear", "cub"], ["frog", "tadpole"]] },
    "lives in": { min: 9, about: "The first one lives in the second one.", pairs: [["bee", "hive"], ["bird", "nest"], ["dog", "kennel"], ["horse", "stable"], ["spider", "web"], ["lion", "den"]] },
    "uses": { min: 10, about: "The worker uses the tool.", pairs: [["painter", "brush"], ["writer", "pen"], ["doctor", "stethoscope"], ["carpenter", "hammer"], ["farmer", "plow"], ["baker", "oven"]] },
    "group": { min: 10, about: "The second word names a group of the first.", pairs: [["wolf", "pack"], ["fish", "school"], ["goose", "gaggle"], ["cattle", "herd"], ["lion", "pride"], ["bee", "swarm"]] },
    "is part of": { min: 11, about: "The first one is part of the second one.", pairs: [["page", "book"], ["petal", "flower"], ["key", "keyboard"], ["branch", "tree"], ["finger", "hand"], ["wheel", "bicycle"]] },
    "means the same as": { min: 11, about: "The words mean the same thing.", pairs: [["big", "large"], ["fast", "quick"], ["small", "tiny"], ["glad", "happy"], ["begin", "start"], ["shout", "yell"]] },
    "measures": { min: 12, about: "The first tool measures the second thing.", pairs: [["thermometer", "temperature"], ["scale", "weight"], ["clock", "time"], ["ruler", "length"], ["speedometer", "speed"], ["rain gauge", "rainfall"]] },
    "is a stronger form of": { min: 12, about: "The second word is a stronger form of the first.", pairs: [["tired", "exhausted"], ["hungry", "starving"], ["afraid", "terrified"], ["angry", "furious"], ["dirty", "filthy"], ["sad", "miserable"]] }
  };

  function verbalAnalogy(r, level) {
    const relations = Object.keys(WORD_PAIRS).filter(name => WORD_PAIRS[name].min <= level).map(name => ({ name, min: WORD_PAIRS[name].min }));
    const relation = pickForLevel(r, relations, level).name;
    const [top, bottom] = r.shuffle(WORD_PAIRS[relation].pairs).slice(0, 2);
    // Wrong answers are the same kind of word, taken from the other pairs of this relation.
    // Words from other relations are not used, since one could also fit (writer and keyboard).
    const wrong = r.shuffle(WORD_PAIRS[relation].pairs.map(pair => pair[1]).filter(word => word !== bottom[1] && word !== top[1]));
    return finish(r, {
      kind: "verbal-analogies",
      prompt: "The first two words go together. Which word goes with the third word in the same way?",
      stem: { t: "pairs", p: [[top[0], top[1]], [bottom[0], null]] },
      explain: `${WORD_PAIRS[relation].about} ${top[0]} → ${top[1]}, so ${bottom[0]} → ${bottom[1]}.`
    }, text(bottom[1]), [text(top[1]), ...wrong.map(text)], choiceCount(level));
  }

  const WORD_GROUPS = {
    fruits: { min: 9, words: ["apple", "pear", "grape", "banana", "mango", "kiwi", "melon", "papaya"] },
    vegetables: { min: 9, words: ["carrot", "pea", "onion", "potato", "celery", "spinach", "beet"] },
    furniture: { min: 9, words: ["chair", "table", "sofa", "bed", "desk", "dresser", "bench"] },
    tools: { min: 9, words: ["hammer", "saw", "wrench", "drill", "pliers", "shovel"] },
    "body parts": { min: 9, words: ["arm", "knee", "elbow", "ankle", "wrist", "shoulder"] },
    colors: { min: 9, words: ["red", "blue", "green", "purple", "yellow", "pink", "brown"] },
    "musical instruments": { min: 9, words: ["drum", "flute", "violin", "piano", "trumpet", "harp"] },
    feelings: { min: 10, words: ["happy", "sad", "angry", "calm", "proud", "scared"] },
    weather: { min: 10, words: ["rain", "snow", "hail", "fog", "wind", "sleet"] },
    shapes: { min: 10, words: ["circle", "square", "triangle", "oval", "hexagon", "rectangle"] },
    metals: { min: 11, words: ["iron", "tin", "zinc", "nickel", "aluminum", "titanium"] },
    reptiles: { min: 11, words: ["lizard", "snake", "turtle", "crocodile", "iguana", "gecko"] },
    "units of time": { min: 11, words: ["minute", "hour", "week", "month", "decade", "century"] },
    "units of length": { min: 12, words: ["meter", "mile", "yard", "inch", "centimeter", "kilometer"] },
    planets: { min: 12, words: ["Mars", "Venus", "Saturn", "Jupiter", "Neptune", "Uranus"] }
  };

  function verbalClassification(r, level) {
    const names = Object.keys(WORD_GROUPS).filter(name => WORD_GROUPS[name].min <= level);
    const group = pickForLevel(r, names.map(name => ({ name, min: WORD_GROUPS[name].min })), level).name;
    const [a, b, c, right] = r.shuffle(WORD_GROUPS[group].words);
    const wrong = r.shuffle(names.filter(name => name !== group)).map(name => text(r.pick(WORD_GROUPS[name].words)));
    return finish(r, {
      kind: "verbal-classification",
      prompt: "The three words are alike in some way. Which word goes with them?",
      stem: { t: "words", s: [a, b, c] },
      explain: `${a}, ${b}, and ${c} are ${group}. ${right} is also one of the ${group}.`
    }, text(right), wrong, choiceCount(level));
  }

  // ---------- Quantitative ----------
  const COUNTERS = ["🍎", "⭐", "🐟", "🌸", "🍪", "🎈", "🐞", "🍓"];
  const dots = (n, e) => ({ t: "dots", n, e });

  const ALL_SMALL_RULES = [["+1", x => x + 1], ["+2", x => x + 2], ["-1", x => x - 1], ["-2", x => x - 2], ["x2", x => x * 2]];

  function numberAnalogy(r, level) {
    if (primary(level)) {
      const rules = level === 8
        ? [["+1", x => x + 1], ["+2", x => x + 2], ["-1", x => x - 1], ["-2", x => x - 2], ["x2", x => x * 2]]
        : [["+1", x => x + 1], ["+2", x => x + 2], ["-1", x => x - 1]];
      for (let tries = 0; tries < 50; tries++) {
        const [name, rule] = r.pick(rules);
        const a = r.int(1, 5);
        const b = r.int(1, 5);
        if (a === b || rule(a) < 1 || rule(b) < 1 || rule(a) > 10 || rule(b) > 10) continue;
        // Another rule must not fit the top pair, or there would be two answers.
        if (ALL_SMALL_RULES.some(([other, fn]) => other !== name && fn(a) === rule(a) && fn(b) !== rule(b))) continue;
        const [e1, e2] = r.shuffle(COUNTERS);
        const right = rule(b);
        const wrong = r.shuffle([right + 1, right - 1, b, right + 2, rule(a)]).filter(n => n >= 1 && n <= 10).map(n => dots(n, e2));
        const change = name.startsWith("x") ? "doubles" : name.startsWith("+") ? `gets ${name.slice(1)} more` : `has ${name.slice(1)} fewer`;
        return finish(r, {
          kind: "number-analogies",
          prompt: "The top two boxes go together. Which box goes with the bottom box in the same way?",
          stem: { t: "grid", cells: [dots(a, e1), dots(rule(a), e1), dots(b, e2), null] },
          explain: `${a} ${change} to make ${rule(a)}. So ${b} ${change} to make ${right}.`
        }, dots(right, e2), wrong, choiceCount(level));
      }
      return null;
    }
    const kinds = [
      () => { const k = r.int(2, 12); return [`add ${k}`, x => x + k]; },
      () => { const k = r.int(2, 9); return [`subtract ${k}`, x => x - k]; },
      () => { const k = r.int(2, level >= 10 ? 9 : 5); return [`multiply by ${k}`, x => x * k]; }
    ];
    if (level >= 10) kinds.push(() => { const k = r.int(2, 6); return [`divide by ${k}`, x => x / k]; });
    if (level >= 11) kinds.push(() => { const k = r.int(2, 4); const m = r.int(1, 6); return [`multiply by ${k}, then add ${m}`, x => x * k + m]; });
    if (level >= 12) kinds.push(() => { const k = r.int(2, 5); const m = r.int(1, 5); return [`multiply by ${k}, then subtract ${m}`, x => x * k - m]; });
    for (let tries = 0; tries < 100; tries++) {
      const [about, rule] = r.pick(kinds)();
      const inputs = r.shuffle([...Array(30).keys()].map(n => n + 2)).filter(x => Number.isInteger(rule(x)) && rule(x) >= 0).slice(0, 3);
      if (inputs.length < 3) continue;
      const out = inputs.map(rule);
      const right = out[2];
      const add = out[0] - inputs[0];
      const wrong = r.shuffle([right + 1, right - 1, inputs[2] + add, right + 2, right - 2, out[1], right + 10]).filter(n => n >= 0);
      return finish(r, {
        kind: "number-analogies",
        prompt: "Find the rule that changes the first number into the second. Use the same rule on the last number.",
        stem: { t: "pairs", p: [[inputs[0], out[0]], [inputs[1], out[1]], [inputs[2], null]].map(pair => pair.map(n => n === null ? null : String(n))) },
        explain: `The rule is ${about}. ${inputs[2]} becomes ${right}.`
      }, text(right), wrong.map(text), choiceCount(level));
    }
    return null;
  }

  function numberPuzzle(r, level) {
    if (level <= 7) {
      const e = r.pick(COUNTERS);
      const first = level === 6 ? [r.int(1, 4), r.int(1, 4)] : [r.int(1, 5), r.int(1, 5), r.int(0, 3)].filter(Boolean);
      const total = first.reduce((s, n) => s + n, 0);
      const given = r.int(1, total - 1);
      const right = total - given;
      const wrong = r.shuffle([right + 1, right - 1, right + 2, given, total]).filter(n => n >= 1 && n !== right);
      return finish(r, {
        kind: "number-puzzles",
        prompt: "The second train must carry as many things as the first train. Which car should go on the second train?",
        stem: { t: "trains", a: first.map(n => dots(n, e)), b: [dots(given, e)] },
        explain: `The first train has ${total}. The second train has ${given}, so it needs ${right} more.`
      }, dots(right, e), wrong.map(n => dots(n, e)), choiceCount(level, "number-puzzles"));
    }
    let shown;
    let right;
    let about;
    if (level === 8) {
      const a = r.int(2, 9);
      const b = r.int(2, 9);
      const form = r.int(0, 2);
      if (form === 0) { shown = `? + ${a} = ${a + b}`; right = b; }
      else if (form === 1) { shown = `${a + b} − ? = ${a}`; right = b; }
      else { shown = `? − ${a} = ${b}`; right = a + b; }
      about = `Put ${right} in place of ? and both sides are equal.`;
    } else if (level <= 10 && r.next() < 0.5) {
      // Substitution: put the given numbers in place of the shapes, then find the missing number.
      const square = r.int(2, 9);
      const k = r.int(2, 9);
      if (level === 9) {
        const total = square + r.int(3, 15);
        if (r.next() < 0.5) { right = total - square; shown = `If ■ = ${square}, then ? + ■ = ${total}`; }
        else { right = total + square; shown = `If ■ = ${square}, then ? − ■ = ${total}`; }
      } else {
        const circle = r.int(2, 9);
        if (r.next() < 0.5) { right = circle + k - square; shown = `If ■ = ${square} and ● = ${circle}, then ? + ■ = ● + ${k}`; }
        else { right = square + k + circle; shown = `If ■ = ${square} and ● = ${circle}, then ? − ● = ■ + ${k}`; }
      }
      if (right < 1) return null;
      const filled = shown.replace(/^If .*, then /, "").replace(/■/g, square).replace(/●/g, () => shown.match(/● = (\d+)/)[1]);
      about = `Put the numbers in place of the shapes: ${filled.replace("?", right)}. Both sides are equal.`;
    } else if (level <= 10) {
      const a = r.int(2, 12);
      const b = r.int(2, 12);
      const c = r.int(2, level === 10 ? 6 : 12);
      const form = r.int(0, level === 10 ? 2 : 1);
      if (form === 0) { right = a + b - c; shown = `? + ${c} = ${a} + ${b}`; }
      else if (form === 1) { right = a + b + c; shown = `? − ${c} = ${a} + ${b}`; }
      else { right = a * c - b; shown = `? + ${b} = ${a} × ${c}`; }
      if (right < 0) return numberPuzzle(r, level);
      about = `${shown.replace("?", right)}. Both sides are equal.`;
    } else {
      const square = r.int(2, 9);
      const step = r.int(1, 5);
      const times = r.int(2, 4);
      const up = r.next() < 0.5;
      const triangle = up ? square + step : square * 2;
      right = level === 12 && r.next() < 0.5 ? triangle * times - square : triangle * times;
      const tail = right === triangle * times ? `▲ × ${times}` : `▲ × ${times} − ■`;
      shown = `If ■ = ${square} and ▲ = ${up ? `■ + ${step}` : "■ × 2"}, then ? = ${tail}`;
      about = `▲ = ${triangle}, so ? = ${right}.`;
    }
    const wrong = r.shuffle([right + 1, right - 1, right + 2, right - 2, right + 10, right * 2]).filter(n => n >= 0);
    return finish(r, {
      kind: "number-puzzles",
      prompt: "Which number should replace the question mark?",
      stem: text(shown),
      explain: about
    }, text(right), wrong.map(text), choiceCount(level, "number-puzzles"));
  }

  const BEADS = [["circle", "white"], ["circle", "black"], ["square", "white"], ["square", "black"], ["triangle", "white"], ["triangle", "black"], ["diamond", "gray"], ["star", "gray"]]
    .map(([sh, fill]) => ({ sh, fill }));
  // Strings of beads. Each string has a number of beads, and the numbers make a pattern.
  const BEAD_RULES = {
    6: ["up 1", "down 1"],
    7: ["up 1", "down 1", "up 2", "take turns"],
    8: ["up 2", "down 2", "up 3", "take turns", "add 1, then 2"],
    9: ["up 2", "up 3", "down 2", "down 3", "double", "add 1, then 2", "add 1, then 2, then 3"]
  };
  const BEAD_ABOUT = {
    "up 1": "each string has 1 more bead", "down 1": "each string has 1 fewer bead",
    "up 2": "each string has 2 more beads", "down 2": "each string has 2 fewer beads",
    "up 3": "each string has 3 more beads", "down 3": "each string has 3 fewer beads",
    "take turns": "the strings take turns between two numbers of beads", "double": "each string has double the beads",
    "add 1, then 2": "add 1 bead, then 2 beads, then 1, then 2", "add 1, then 2, then 3": "add 1 bead, then 2, then 3, and so on"
  };
  const beadString = (n, b, label) => ({ t: "string", n, b, label });

  function beadSeries(r, level) {
    const most = level >= 9 ? 16 : 10;
    const count = level >= 9 ? 5 : 4;
    for (let tries = 0; tries < 50; tries++) {
      const rule = r.pick(BEAD_RULES[level]);
      const start = r.int(1, rule.startsWith("down") ? most : 5);
      const other = r.int(1, 6);
      const term = n => ({
        "up 1": start + n, "down 1": start - n, "up 2": start + 2 * n, "down 2": start - 2 * n,
        "up 3": start + 3 * n, "down 3": start - 3 * n, "take turns": n % 2 ? other : start,
        "double": start * 2 ** n, "add 1, then 2": start + n + Math.floor(n / 2), "add 1, then 2, then 3": start + (n * (n + 1)) / 2
      })[rule];
      if (rule === "take turns" && Math.abs(other - start) < 2) continue;
      const shown = [...Array(count)].map((_, n) => term(n));
      const right = term(count);
      if (shown.concat(right).some(n => n < 1 || n > most)) continue;
      const label = level >= 9;
      const bead = r.pick(BEADS);
      const last = shown[count - 1];
      const wrong = [...new Set(r.shuffle([right + 1, right - 1, last, right + 2, right - 2, shown[count - 2]])
        .concat(r.shuffle([right + 3, right - 3, right + 4, right - 4])))]
        .filter(n => n !== right && n >= 1 && n <= most);
      if (wrong.length < choiceCount(level) - 1) continue;
      return finish(r, {
        kind: "number-series",
        prompt: "Each string has some beads. The strings make a pattern. Which string comes next?",
        stem: { t: "strings", n: shown, b: bead, label },
        explain: `The rule is: ${BEAD_ABOUT[rule]}. The next string has ${right} beads.`
      }, beadString(right, bead, label), wrong.map(n => beadString(n, bead, label)), choiceCount(level));
    }
    return null;
  }

  function numberSeries(r, level) {
    if (primary(level) || (level === 9 && r.next() < 0.5)) return beadSeries(r, level);
    const kinds = [
      () => { const a = r.int(1, 20); const k = r.int(2, 9); return [`add ${k} each time`, n => a + k * n]; },
      () => { const a = r.int(40, 90); const k = r.int(2, 7); return [`subtract ${k} each time`, n => a - k * n]; },
      () => { const a = r.int(1, 5); return ["double each time", n => a * 2 ** n]; },
      () => { const a = r.int(5, 20); const up = r.int(3, 9); const down = r.int(1, up - 1); return [`add ${up}, then subtract ${down}`, n => a + Math.ceil(n / 2) * up - Math.floor(n / 2) * down]; }
    ];
    if (level >= 10) {
      kinds.push(() => { const a = r.int(1, 10); return ["add 1, then 2, then 3, and so on", n => a + (n * (n + 1)) / 2]; });
      kinds.push(() => { const a = r.int(1, 3); return ["multiply by 3 each time", n => a * 3 ** n]; });
    }
    if (level >= 11) {
      kinds.push(() => { const a = r.int(1, 9); const b = r.int(20, 40); const k = r.int(2, 5); return [`two patterns take turns: one adds ${k}, the other subtracts ${k}`, n => (n % 2 === 0 ? a + k * (n / 2) : b - k * ((n - 1) / 2))]; });
    }
    if (level >= 12) {
      kinds.push(() => { const s = r.int(1, 4); return ["the numbers are square numbers", n => (n + s) * (n + s)]; });
      kinds.push(() => { const a = r.int(1, 4); const b = r.int(a, a + 4); const list = [a, b]; for (let i = 2; i < 12; i++) list.push(list[i - 1] + list[i - 2]); return ["each number is the sum of the two before it", n => list[n]]; });
    }
    for (let tries = 0; tries < 50; tries++) {
      const [about, term] = r.pick(kinds)();
      const count = 6 + r.int(0, 1);
      const shown = [...Array(count)].map((_, n) => term(n));
      const right = term(count);
      if (shown.concat(right).some(n => n < 0 || n > 999)) continue;
      const last = shown[count - 1];
      const wrong = r.shuffle([right + 1, right - 1, right + 2, last + (last - shown[count - 2]), right - 3, right + 5]).filter(n => n >= 0);
      return finish(r, {
        kind: "number-series",
        prompt: "Which number comes next?",
        stem: text(`${shown.join("   ")}   ?`),
        explain: `The rule is: ${about}. The next number is ${right}.`
      }, text(right), wrong.map(text), choiceCount(level));
    }
    return null;
  }

  // ---------- Nonverbal ----------
  const SHAPES = ["circle", "square", "triangle", "star", "diamond", "hexagon"];
  const TURNING = ["triangle", "arrow"];
  const fig = (sh, fill, size, rot = 0, n = 1) => ({ sh, fill, size, rot, n });
  const figure = f => ({ t: "fig", f });

  const CHANGES = {
    fill: { about: "white and black swap", apply: f => ({ ...f, fill: f.fill === "white" ? "black" : "white" }) },
    size: { about: "small and big swap", apply: f => ({ ...f, size: f.size === "small" ? "big" : "small" }) },
    rot: { about: "it turns a quarter turn", apply: f => ({ ...f, rot: (f.rot + 90) % 360 }) },
    half: { about: "it turns a half turn", apply: f => ({ ...f, rot: (f.rot + 180) % 360 }) },
    n: { about: "one more is added", apply: f => ({ ...f, n: f.n + 1 }) }
  };

  function figureMatrix(r, level) {
    const changeCount = primary(level) ? 1 : level <= 10 ? 2 : 3;
    const names = ["fill", "size", "rot", "n", "shape", ...(level >= 9 ? ["half"] : [])];
    const changes = [];
    for (const name of r.shuffle(names)) {
      if (changes.length === changeCount) break;
      if ((name === "rot" && changes.includes("half")) || (name === "half" && changes.includes("rot"))) continue;
      changes.push(name);
    }
    const turns = changes.includes("rot") || changes.includes("half");
    const [s1, s2] = r.shuffle(turns ? TURNING : SHAPES);
    // In a shape change, the first shape becomes the second, and the bottom shape starts as the first.
    const rules = { ...CHANGES, shape: { about: `the ${s1} becomes a ${s2}`, apply: f => ({ ...f, sh: s2 }) } };
    const fill = r.pick(["white", "black"]);
    const size = r.pick(["small", "big"]);
    const a = fig(s1, fill, size, turns ? r.pick([0, 90, 180, 270]) : 0, r.int(1, 2));
    let b = fig(changes.includes("shape") ? s1 : s2, fill, size, a.rot, a.n);
    // From Level 9, or when the shape changes, the bottom shape also differs in a feature that stays the same.
    const kept = ["fill", "size"].filter(name => !changes.includes(name));
    if (kept.length && (level >= 9 || changes.includes("shape"))) b = CHANGES[r.pick(kept)].apply(b);
    const apply = (f, list) => list.reduce((out, name) => rules[name].apply(out), f);
    const right = apply(b, changes);
    const wrong = [b, apply(a, changes), { ...right, fill: "gray" }];
    for (const name of changes) wrong.push(apply(b, changes.filter(other => other !== name)));
    for (const name of names.filter(name => !changes.includes(name) && (!["rot", "half"].includes(name) || turns))) wrong.push(apply(right, [name]));
    return finish(r, {
      kind: "figure-matrices",
      prompt: "The top two shapes go together. Which shape goes with the bottom shape in the same way?",
      stem: { t: "grid", cells: [figure(a), figure(apply(a, changes)), figure(b), null] },
      explain: `From left to right: ${changes.map(name => rules[name].about).join(", and ")}.`
    }, figure(right), r.shuffle(wrong).map(figure), choiceCount(level));
  }

  // Paper is a 4 by 4 grid. "v" folds the left half of the paper over the right half. "h" folds the top half down.
  // Each fold halves what is left, so a third fold makes a strip one square wide.
  function foldLines(folds) {
    let [x0, y0, x1, y1] = [0, 0, 4, 4];
    return folds.map(fold => {
      if (fold === "v") { const mid = (x0 + x1) / 2; x0 = mid; return [fold, mid]; }
      const mid = (y0 + y1) / 2; y0 = mid; return [fold, mid];
    });
  }
  function foldedRegion(folds) {
    let region = [0, 0, 4, 4];
    for (const [fold, mid] of foldLines(folds)) region = fold === "v" ? [mid, region[1], region[2], region[3]] : [region[0], mid, region[2], region[3]];
    return region;
  }
  function unfold(holes, folds) {
    let out = holes.map(hole => hole.slice());
    for (const [fold, mid] of foldLines(folds).reverse()) {
      out = out.concat(out.map(([c, rr]) => (fold === "v" ? [2 * mid - 1 - c, rr] : [c, 2 * mid - 1 - rr])));
    }
    const seen = new Map(out.filter(([c, rr]) => c >= 0 && c <= 3 && rr >= 0 && rr <= 3).map(hole => [key(hole), hole]));
    return [...seen.values()].sort((x, y) => x[1] - y[1] || x[0] - y[0]);
  }
  const holeSet = list => (list.length ? { t: "holes", h: list.slice().sort((x, y) => x[1] - y[1] || x[0] - y[0]) } : null);

  function paperFolding(r, level) {
    let folds;
    if (level <= 9) folds = [r.pick(["v", "h"])];
    else if (level === 12 && r.next() < 0.5) folds = r.pick([["v", "v", "h"], ["v", "h", "v"], ["h", "v", "h"], ["h", "h", "v"]]);
    else folds = r.shuffle(["v", "h"]);
    const [x0, y0, x1, y1] = foldedRegion(folds);
    const spots = [];
    for (let c = x0; c < x1; c++) for (let rr = y0; rr < y1; rr++) spots.push([c, rr]);
    const mixed = r.shuffle(spots);
    const holes = mixed.slice(0, folds.length < 3 && level >= 8 ? r.int(1, 2) : 1);
    const right = unfold(holes, folds);
    const flip = f => (f === "v" ? "h" : "v");
    const wrong = [
      unfold(holes, folds.slice(1)),
      holes,
      unfold(holes, folds.map(flip)),
      right.slice(1),
      right.slice(0, -1),
      right.map(([c, rr]) => [3 - c, 3 - rr]),
      unfold(holes.map(([c, rr]) => [c, rr === 0 ? 1 : rr - 1]), folds),
      unfold(holes.map(([c, rr]) => [c === 0 ? 1 : c - 1, rr]), folds),
      unfold(holes, ["v", "h"])
    ].map(holeSet);
    return finish(r, {
      kind: "paper-folding",
      prompt: "The paper is folded. Then holes are punched. What does the paper look like when it is opened?",
      stem: { t: "paper", folds, holes },
      explain: `Each fold makes a mirror copy of the holes. Open the paper and there are ${right.length} holes.`
    }, holeSet(right), wrong, choiceCount(level));
  }

  // Each box has two shapes. What matters is how the two shapes in a box relate to each other:
  // the same shape in different colors, or different shapes in the same color.
  function figurePairs(r) {
    const same = r.pick(["sh", "fill"]);
    const fills = ["white", "gray", "black"];
    const pair = alike => {
      const [s1, s2] = r.shuffle(SHAPES);
      const [f1, f2] = r.shuffle(fills);
      return alike === "sh" ? [fig(s1, f1, "small"), fig(s1, f2, "small")] : alike === "fill" ? [fig(s1, f1, "small"), fig(s2, f1, "small")] : [fig(s1, f1, "small"), fig(s2, f2, "small")];
    };
    for (let tries = 0; tries < 100; tries++) {
      const stem = [pair(same), pair(same), pair(same)];
      // The shared feature must change from box to box, and no one shape or color may be in every box.
      if (new Set(stem.map(p => p[0][same])).size < 3) continue;
      const other = same === "sh" ? "fill" : "sh";
      const inAll = value => stem.every(p => p.some(f => f[other] === value));
      if ((other === "fill" ? fills : SHAPES).some(inAll)) continue;
      const right = pair(same);
      const wrong = [pair("none"), pair("none"), pair("none"), pair("none"), pair("none"), pair("none")];
      const duo = d => ({ t: "duo", d });
      if (stem.some(p => key(p) === key(right))) continue;
      return finish(r, {
        kind: "figure-classification",
        prompt: "The top boxes are alike in some way. Which box goes with them?",
        stem: { t: "duos", d: stem },
        explain: same === "sh" ? "In each box, the two shapes are the same shape in different colors." : "In each box, the two shapes are different shapes in the same color."
      }, duo(right), wrong.map(duo), 5);
    }
    return null;
  }

  function figureClassification(r, level) {
    if (level >= 10 && r.next() < 0.4) return figurePairs(r);
    const keys = primary(level) ? [r.pick(["sh", "fill"])] : r.pick([["fill", "size"], ["sh", "size"]]);
    const values = { sh: SHAPES, fill: ["white", "gray", "black"], size: ["small", "big"] };
    const any = () => fig(r.pick(SHAPES), r.pick(values.fill), r.pick(values.size));
    const fixed = Object.fromEntries(keys.map(k => [k, r.pick(values[k])]));
    for (let tries = 0; tries < 100; tries++) {
      const stem = [0, 1, 2].map(() => ({ ...any(), ...fixed }));
      const free = ["sh", "fill", "size"].filter(k => !keys.includes(k));
      if (free.some(k => new Set(stem.map(f => f[k])).size < 2)) continue;
      if (new Set(stem.map(key)).size < 3) continue;
      const right = { ...any(), ...fixed };
      if (stem.some(f => key(f) === key(right))) continue;
      const wrong = [];
      for (let i = 0; i < 40; i++) {
        const f = any();
        // Wrong answers differ in at least one shared feature. Upper levels keep one feature to make them harder.
        if (keys.every(k => f[k] === fixed[k])) continue;
        if (keys.length > 1 && i % 2 === 0) f[keys[i % 4 === 0 ? 0 : 1]] = fixed[keys[i % 4 === 0 ? 0 : 1]];
        if (keys.every(k => f[k] === fixed[k])) continue;
        wrong.push(f);
      }
      const words = keys.map(k => (k === "sh" ? `are ${fixed.sh}s` : k === "fill" ? `are ${fixed.fill}` : `are ${fixed.size}`));
      return finish(r, {
        kind: "figure-classification",
        prompt: "The top shapes are alike in some way. Which shape goes with them?",
        stem: { t: "figs", f: stem },
        explain: `The top shapes all ${words.join(" and ")}. Only one answer does too.`
      }, figure(right), wrong.map(figure), choiceCount(level));
    }
    return null;
  }

  const MAKERS = {
    "picture-analogies": pictureAnalogy,
    "verbal-analogies": verbalAnalogy,
    "sentence-completion": sentenceCompletion,
    "picture-classification": pictureClassification,
    "verbal-classification": verbalClassification,
    "number-analogies": numberAnalogy,
    "number-puzzles": numberPuzzle,
    "number-series": numberSeries,
    "figure-matrices": figureMatrix,
    "paper-folding": paperFolding,
    "figure-classification": figureClassification
  };

  function makeQuestion(kind, level, seed) {
    const r = random(seed);
    for (let tries = 0; tries < 20; tries++) {
      const question = MAKERS[kind](r, level);
      if (question) return question;
    }
    throw new Error(`Could not make a ${kind} question for level ${level}.`);
  }

  // Number of questions in each part of the real test (Riverside, Forms 7 and 8).
  // Levels 5/6 to 8 are not timed. Levels 9 and up give 10 minutes for each part.
  const REAL_COUNTS = {
    6: [14, 14, 14, 14, 10, 14, 14, 10, 14],
    7: [16, 16, 16, 16, 12, 16, 16, 12, 16],
    8: [18, 18, 18, 18, 14, 18, 18, 16, 18],
    9: [22, 20, 20, 18, 16, 18, 20, 16, 20],
    10: [24, 20, 20, 18, 16, 18, 22, 16, 22]
  };
  const SHORT_COUNT = 8;
  const MINUTES_PER_PART = 10;
  const timed = level => !primary(level);

  function realCount(level, kind) {
    const order = subtestsFor(level, "full");
    return REAL_COUNTS[Math.min(level, 10)][order.indexOf(kind)];
  }

  // Seconds allowed for one part. A short part gets a matching share of the 10 minutes.
  function timeFor(level, kind, count) {
    if (!timed(level)) return null;
    return Math.max(120, Math.round((MINUTES_PER_PART * 60 * count) / realCount(level, kind) / 30) * 30);
  }

  const PRACTICE_COUNT = 2;

  // A practice test. Each part has practice questions that do not count, then the scored questions.
  // Questions do not repeat inside a part.
  function makeCheck(level, battery, seed, length = "short") {
    const r = random(seed);
    return subtestsFor(level, battery).map(kind => {
      const want = (length === "real" ? realCount(level, kind) : SHORT_COUNT) + PRACTICE_COUNT;
      const seen = new Set();
      const list = [];
      for (let tries = 0; list.length < want && tries < want * 40; tries++) {
        const question = makeQuestion(kind, level, Math.floor(r.next() * 2 ** 31));
        const id = key([question.prompt, question.stem, question.choices[question.answer]]);
        if (seen.has(id)) continue;
        seen.add(id);
        list.push(question);
      }
      const questions = list.slice(PRACTICE_COUNT);
      return { kind, practice: list.slice(0, PRACTICE_COUNT), questions, seconds: timeFor(level, kind, questions.length) };
    });
  }
  const api = { LEVELS, SUBTESTS, BATTERIES, levelName, gradeName, primary, timed, realCount, timeFor, SHORT_COUNT, PRACTICE_COUNT, subtestsFor, makeQuestion, makeCheck, unfold, PICTURE_PAIRS, PICTURE_GROUPS, WORD_PAIRS, WORD_GROUPS };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CogatItems = api;
})(typeof window === "undefined" ? globalThis : window);
