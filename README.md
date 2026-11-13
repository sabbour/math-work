# Math Practice

The published site at https://practice.azure.sabbour.me provides the [adaptive check](#adaptive-check) and CogAT-style practice.
The fixed practice sessions below (`practice-sessions.html`) and the print pages are local tools. They are not published.

## Arabic practice

The published site provides fixed Arabic practice for Grades 1 and 2 in four strands: reading, vocabulary, comprehension, and grammar. Each check has 20 questions and no timer. The content is original practice, not a school screening test.

The versioned UTF-8 bank is `content/arabic/arabic-bank-source.json`. It is the published bank. Run `node scripts/author-arabic-pilot.cjs` to regenerate the bank and exceptions. Run `node scripts/validate-arabic.cjs` to check the bank.

Run the local Shakkelha check before release. Keep its checkpoint and constants outside this repository:

```powershell
uv run --index-url https://pypi.tuna.tsinghua.edu.cn/simple --python 3.10 --no-project --with tensorflow-cpu==2.15.1 python scripts/shakkelha-check.py --constants "<path to Shakkelha constants>" --checkpoint "<path to avg_20.ckpt>"
node scripts/validate-arabic.cjs
```

Shakkelha writes only `content/arabic/shakkelha-report.json`. It never changes bank text. The report records the input and checkpoint hashes, model commit, differences, and reasons. Keep authored marks unless a contextual review confirms a source error.

The fixed practice sessions have two learner profiles.

- The Grade 5 profile uses Common Core Grades 4 and 5.
- The Grade 1 profile uses Common Core Grades 1 and 2.

Each profile has 24 mixed sessions with 30 questions each and 16 unit sessions with 15 questions each.
Mixed sessions include eight math-fact questions. Unit sessions focus on the named sections in one unit.

The learner switch is available in student and parent views. Each learner has separate saved work, timers, settings, reviews, recommendations, and session position.

Parent access uses `sessionStorage`. The unlocked state is shared across both profiles in the current tab.

Mixed practice runs for 12 weeks, with two sessions per week.
The separate unit bank has two sessions for each of eight units.
Bank positions, question responses, and timers remain separate.

The Grade 5 profile's mixed bank is exactly 80% Grade 5 and 20% Grade 4.
Its unit bank contains Grade 5 only. There are no Grade 3 questions.

The Grade 1 profile practices eight addition or subtraction facts in each mixed session.
Grade 2 facts use two-digit numbers within 100 in every week.
One question per mixed session needs a written explanation for parent review. No question requires a drawing.

Question families cover unknown quantities, model interpretation, strategy comparison, and mathematical explanations.
Names and task forms vary. Some families recur for practice, but non-fact tasks do not repeat exactly within a session.
Unit practice uses different calculations from mixed practice, including different sums when addend order is ignored.
Shape questions use a separate set of tasks in each bank.
Single-answer choices use radio buttons. Multiple-answer choices use checkboxes. Both save drafts and submitted answers.

## Curriculum data

`curriculum.js` builds both profiles from fixed seeds and the section tasks in `section-tasks.js`.

Each question records its family, representation, and reasoning action.
Each non-fact question also records its IM grade, unit, named section, and source URL.

Question IDs include a stable profile prefix:

- Grade 5 profile IDs start with `G5P-`.
- Grade 1 profile IDs start with `G1P-`.

Each profile contains 720 mixed questions, 240 unit questions, and 32 extra practice questions.
The two profiles contain 1,984 questions in total.

The Grade 5 profile's mixed bank contains 576 Grade 5 and 144 Grade 4 questions.
Its extra practice contains 26 Grade 5 and 6 Grade 4 questions.

The Grade 1 profile's mixed bank is exactly 90% Grade 1 and 10% Grade 2: 648 Grade 1 questions and 72 Grade 2 questions.
Its 32 extra practice questions contain 29 Grade 1 and 3 Grade 2 questions.
Its unit bank contains Grade 1 only.

The Grade 1 profile covers these areas:

- Comparing numbers and groups
- Addition and subtraction
- Teen numbers and place value
- Shapes and position
- Measurement and data
- Time and money
- Equal groups and arrays
- Grade 2 place-value operations

Every question shows a grade label, focus label, and Common Core standard.

## Curriculum sources

Common Core defines the content and grade expectations.
Illustrative Mathematics is the main reference for teaching approach, question structure, and mathematical illustration style.
Other sources provide supporting references, not a competing question style.

The generator uses these public sources:

- [Common Core State Standards Initiative: Mathematics](https://www.thecorestandards.org/Math/Content/1/introduction/) is the primary standards source.
  The corresponding grade and domain pages define the grade expectations. Each question links to its specific standard.
- [California Common Core Mathematics Standards](https://www.cde.ca.gov/be/st/ss/documents/ccssmathstandardaug2013.pdf#page=23)
- [K-5 Operations and Algebraic Thinking Progression](https://commoncoretools.files.wordpress.com/2011/05/ccss_progression_cc_oa_k5_2011_05_302.pdf)
- [Illustrative Mathematics K-5 resources](https://accessim.org/k5?a=family&lang=en) for question structures, reasoning, and mathematical illustrations across family, student, and teacher views
- [Massachusetts 2025 Grade 3 released items](https://www.doe.mass.edu/mcas/2025/release/g3-math.pdf)
- [Massachusetts 2025 Grade 4 released items](https://www.doe.mass.edu/mcas/2025/release/g4-math.pdf)
- [Massachusetts 2025 Grade 5 released items](https://www.doe.mass.edu/mcas/2025/release/g5-math.pdf)
- [NAEP 2026 Mathematics Framework](https://www.nagb.gov/content/dam/nagb/en/documents/publications/frameworks/mathematics/2026-math-frameowork/NAEP-2026-Mathematics-Framework-Combined.pdf)

All prompts, values, answer guidance, and diagrams are original. The generator does not copy released wording or art.
Illustrations must support the mathematics, not decorate the page.
The visual references include tape diagrams, number lines, equal partitions, arrays, area models, base-ten models, clocks, and cube layers.
Labels, units, spacing, and visible or hidden parts must agree with the question.

### Illustrative Mathematics references

The source review covered all 50 units from Kindergarten through Grade 5 with Playwright.
For each unit, it included family, student, and teacher overviews, public section practice, and representative teacher lesson preparation.
Units without section practice used a student lesson instead.
This review did not cover every lesson. Teacher solutions, assessments, and checkpoints that require sign-in were outside the review.

The table records the source scope and the mathematical ideas that informed the question bank.
It is not a claim that these two bounded learner profiles reproduce the entire IM curriculum.
Kindergarten and Grade 3 inform the progression only. The current profiles use Grades 1, 2, 4, and 5.

<details>
<summary>All 50 reference units and their reasoning focus</summary>

The links open the family view. The site's audience control also provides the student and teacher views.

| Grade | Unit | Reasoning focus |
| --- | --- | --- |
| K | [1: Math in Our World](https://accessim.org/k-5/kindergarten/unit-1?a=family) | Recognize the same quantity in different groups. Decide whether there are enough objects. |
| K | [2: Numbers 1-10](https://accessim.org/k-5/kindergarten/unit-2?a=family) | Connect counting, quantity, numerals, and comparisons. |
| K | [3: Flat Shapes](https://accessim.org/k-5/kindergarten/unit-3?a=family) | Describe attributes regardless of orientation or size. |
| K | [4: Addition and Subtraction](https://accessim.org/k-5/kindergarten/unit-4?a=family) | Connect actions, stories, objects, and equations. |
| K | [5: Compose and Decompose to 10](https://accessim.org/k-5/kindergarten/unit-5?a=family) | Find unknown parts and different decompositions of the same whole. |
| K | [6: Numbers 0-20](https://accessim.org/k-5/kindergarten/unit-6?a=family) | Connect a group of ten and extra ones to teen numbers. |
| K | [7: Solid Shapes](https://accessim.org/k-5/kindergarten/unit-7?a=family) | Distinguish flat and solid shapes and compose solids. |
| K | [8: Putting It All Together](https://accessim.org/k-5/kindergarten/unit-8?a=family) | Apply counting, comparison, and decomposition independently. |
| 1 | [1: Operations and Data](https://accessim.org/k-5/grade-1/unit-1?a=family) | Sort categories and interpret different data representations. |
| 1 | [2: Story Problems](https://accessim.org/k-5/grade-1/unit-2?a=family) | Match equations to stories with different unknown positions. |
| 1 | [3: Operations within 20](https://accessim.org/k-5/grade-1/unit-3?a=family) | Explain make-ten strategies and equation balance. |
| 1 | [4: Numbers to 99](https://accessim.org/k-5/grade-1/unit-4?a=family) | Compare flexible tens-and-ones representations and number constraints. |
| 1 | [5: Addition within 100](https://accessim.org/k-5/grade-1/unit-5?a=family) | Explain regrouping and find missing digits or alternative sums. |
| 1 | [6: Length](https://accessim.org/k-5/grade-1/unit-6?a=family) | Compare lengths indirectly and reason about unit size and alignment. |
| 1 | [7: Geometry and Time](https://accessim.org/k-5/grade-1/unit-7?a=family) | Use defining attributes, equal shares, and clock relationships. |
| 1 | [8: Putting It All Together](https://accessim.org/k-5/grade-1/unit-8?a=family) | Transfer number and story strategies to unfamiliar tasks. |
| 2 | [1: Operations and Data](https://accessim.org/k-5/grade-2/unit-1?a=family) | Connect graphs, comparisons, equations, and tape diagrams. |
| 2 | [2: Operations within 100](https://accessim.org/k-5/grade-2/unit-2?a=family) | Compare compensation and counting-up strategies. |
| 2 | [3: Length](https://accessim.org/k-5/grade-2/unit-3?a=family) | Choose units, estimate lengths, and interpret measurement data. |
| 2 | [4: Number Lines](https://accessim.org/k-5/grade-2/unit-4?a=family) | Distinguish the start, jump, direction, and endpoint. |
| 2 | [5: Numbers to 1,000](https://accessim.org/k-5/grade-2/unit-5?a=family) | Use flexible hundreds, tens, and ones and numerical bounds. |
| 2 | [6: Geometry, Time, and Money](https://accessim.org/k-5/grade-2/unit-6?a=family) | Explain shape attributes, equal shares, clock hands, and equivalent coin sets. |
| 2 | [7: Operations within 1,000](https://accessim.org/k-5/grade-2/unit-7?a=family) | Choose efficient strategies and reject invalid generalizations. |
| 2 | [8: Equal Groups](https://accessim.org/k-5/grade-2/unit-8?a=family) | Connect parity, rows, columns, and repeated addition. |
| 2 | [9: Putting It All Together](https://accessim.org/k-5/grade-2/unit-9?a=family) | Combine fluency with independent applications. |
| 3 | [1: Multiplication](https://accessim.org/k-5/grade-3/unit-1?a=family) | Interpret scaled graphs and the meaning of equal groups. |
| 3 | [2: Area](https://accessim.org/k-5/grade-3/unit-2?a=family) | Connect tiling, partitions, products, and unknown side lengths. |
| 3 | [3: Addition and Subtraction](https://accessim.org/k-5/grade-3/unit-3?a=family) | Explain algorithms and evaluate estimates and rounding claims. |
| 3 | [4: Multiplication and Division](https://accessim.org/k-5/grade-3/unit-4?a=family) | Distinguish two division meanings and interpret decompositions. |
| 3 | [5: Fractions](https://accessim.org/k-5/grade-3/unit-5?a=family) | Identify the whole, iterate unit fractions, and explain equivalence. |
| 3 | [6: Measurement and Time](https://accessim.org/k-5/grade-3/unit-6?a=family) | Relate fractional measurements and solve for start, duration, or end time. |
| 3 | [7: Shapes and Perimeter](https://accessim.org/k-5/grade-3/unit-7?a=family) | Classify shapes and separate area from perimeter. |
| 3 | [8: Putting It All Together](https://accessim.org/k-5/grade-3/unit-8?a=family) | Estimate bounds and design solutions under constraints. |
| 4 | [1: Factors and Multiples](https://accessim.org/k-5/grade-4/unit-1?a=family) | Find factor pairs, evaluate prime claims, and select all valid multiples. |
| 4 | [2: Fraction Equivalence](https://accessim.org/k-5/grade-4/unit-2?a=family) | Use benchmarks, common units, and fractions between given values. |
| 4 | [3: Fraction Operations](https://accessim.org/k-5/grade-4/unit-3?a=family) | Compose fractional groups and compare alternative decompositions. |
| 4 | [4: Decimals and Place Value](https://accessim.org/k-5/grade-4/unit-4?a=family) | Connect notations, place-value relationships, and rounding bounds. |
| 4 | [5: Comparison and Measurement](https://accessim.org/k-5/grade-4/unit-5?a=family) | Distinguish additive and multiplicative comparisons and convert units. |
| 4 | [6: Multi-digit Operations](https://accessim.org/k-5/grade-4/unit-6?a=family) | Explain partial products, contextual remainders, patterns, and inverse problems. |
| 4 | [7: Angles](https://accessim.org/k-5/grade-4/unit-7?a=family) | Compare turns, compose angles, and reject ray-length misconceptions. |
| 4 | [8: Shape Properties](https://accessim.org/k-5/grade-4/unit-8?a=family) | Apply class inclusion, defining attributes, and lines of symmetry. |
| 4 | [9: Putting It All Together](https://accessim.org/k-5/grade-4/unit-9?a=family) | Construct target values and select efficient strategies. |
| 5 | [1: Volume](https://accessim.org/k-5/grade-5/unit-1?a=family) | Count hidden cubes, connect layers to products, and decompose composite solids. |
| 5 | [2: Fraction Quotients and Products](https://accessim.org/k-5/grade-5/unit-2?a=family) | Connect sharing, quotients, fractional side lengths, and area. |
| 5 | [3: Fraction Operations](https://accessim.org/k-5/grade-5/unit-3?a=family) | Interpret a fraction of a fraction and distinguish unit-fraction division meanings. |
| 5 | [4: Multi-digit Operations](https://accessim.org/k-5/grade-5/unit-4?a=family) | Relate algorithms to place value and use nearby products or quotients. |
| 5 | [5: Decimal Operations](https://accessim.org/k-5/grade-5/unit-5?a=family) | Explain decimal magnitude, compensation, and the unit in a model. |
| 5 | [6: More Fraction and Decimal Operations](https://accessim.org/k-5/grade-5/unit-6?a=family) | Interpret fractional data, common denominators, scaling, and powers of ten. |
| 5 | [7: Coordinate Grid](https://accessim.org/k-5/grade-5/unit-7?a=family) | Connect ordered pairs, shape hierarchies, and paired numerical patterns. |
| 5 | [8: Putting It All Together](https://accessim.org/k-5/grade-5/unit-8?a=family) | Optimize products under digit constraints and model real situations. |

</details>

### Named-section coverage

`coverage\im-sections.json` maps all 103 named sections in the assigned grades to task families and question IDs.
`coverage\im-source-sections.json` preserves the source section names used by validation.
Both learners' mixed banks cover every named section in their assigned grades.
Each unit session covers every named section of its main-grade unit.
Units without named sections do not add section requirements.

These mappings show section-level practice, not complete coverage of every lesson or objective within each section.
`coverage\grade5-prompts.txt` and `coverage\grade1-prompts.txt` list the mixed and unit questions for review.

The curriculum requirements apply to both learners, every covered skill, and extra practice. Volume is one example, not the limit of this work.
Fact questions develop calculation fluency. Other questions develop concepts, strategy choices, interpretation of models, and independent problem solving.
Instructions identify the required action and answer form. Optional hints support a read, plan, solve, and check routine.
The mathematical challenge stays steady as learners practice with and without support.

These references guide original practice questions. This app is not an IM curriculum edition and has no IM certification or endorsement.

The source site identifies its curriculum license as [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
That license requires attribution and limits reuse to noncommercial purposes. The IM name and logo are outside that license.
The reference links do not change this app's license.

## Adaptive check

`index.html` provides a 25-to-30-question check for Grades 1 to 6 that adjusts difficulty.
The flow follows the FastBridge aMath steps.

**Grade 6 · Math 6+** follows the public outline of the Desmos Accelerated Grade 6 course used in Inglewood.
It has 8 units and 26 sections in `math6plus-tasks.js`. Some sections use Grade 7 standards, so those questions can reach Grade 7 difficulty.
There is no separate Grade 7 button. The Grade 6 check also includes Grade 5 units for review and has no Grade 6 fact questions.
The exact school edition is not confirmed. These are original practice questions, not school tests.

**Profile links:** Each profile gets a 6-character code, such as `https://practice.azure.sabbour.me/?p=7FK9Q2`.
The code works in capital or small letters. It opens the profile and its saved results on any device.
The start screen shows **Share profile**, **Copy link**, and a QR code. Scan the code to open the profile on another device.
After a check, **Make result link** saves a copy of that one check through `api/results` and makes a `?share=` link with a QR code.
The result link holds no profile code and no name. It opens only that check and its answers, read-only. It cannot open the profile, its other results, or add checks. Making the link needs an internet connection.
**Saved results** on the start screen opens earlier checks. Each grade keeps the 20 newest checks.
**Score history** under Saved results draws a graph of the newest 30 scores for this profile in this app. The list keeps up to 1,000 scores and is saved online with the profile.
Sharing uses the device's share menu when available. Otherwise, it copies the link or asks you to copy it.
There is no password on profile links: anyone with a profile link can see all results and add new checks. Older links with `?p=…&result=…` still open the exact check for people who have the profile code.
QR codes are made on the device with the self-hosted Project Nayuki QR Code generator (MIT license retained in `qrcodegen.js`). Profile links are not sent to a QR service.
Older `adaptive.html?profile=Name` links still open the profile with that name on the same browser.

- The learner adds a name or selects a saved profile. Then two large buttons ask which app to open: **Math** or **CogAT**. The same profile is used in both apps, and the header link switches between them without asking again.
- This browser remembers profiles for one-click return. **Switch profile** returns to the list. **Remove** asks for confirmation, then removes that profile from this browser. Results saved online stay, and the link still opens them.
- Results are saved on the browser and online. The start screen shows whether the online save worked. If the device is offline, results stay on the browser and are saved online later.
- When two devices change the same profile, finished checks from both are kept. For other saved values, such as a paused check or unit choices, the newest change is kept.
- A grown-up can open **Units in this check** and choose which units to include. The choice is saved for each grade.
- There is no practice question before the check.
- Each check makes new questions as it goes. Original question rules vary numbers, shapes, diagrams, story details, and answer choices.
- Questions come from generators with set number ranges.
- One question per screen, a progress bar, large answer boxes, and a **Next** button. There is no going back. There is no sound.
- Each answer updates a probability model. A correct answer raises the difficulty. A wrong answer lowers it.
- The check rotates across math areas and skips parent-reviewed explanation questions.
- The result shows practice difficulty, the number correct, and results by area on the final screen.
- Answers and typed drafts save automatically after each change.
- One unfinished check per profile appears above the grade list with **Continue** and **Delete**.
- Starting a new check asks before replacing unfinished work.
- The save icon shows **Saved on this device**, **Saving online…**, or **Saved online**.
- Online failures keep the icon at **Saved on this device**.
- **Detailed results** appears after the check, with no password. It shows only that check, with units, a difficulty graph, and every answer with its worked solution. Each question number has a green check for a correct answer or a red circle for an incorrect answer.
- The browser keeps results under `math-adaptive-v2-p<profile-id>-grade<N>-current`, `-history`, and `-units`. `profile-sync.js` saves them through `api/profiles` to a private Azure Storage container, one file per code. Each profile has separate checks and unit choices. Older saved data remains available through **Earlier results** and is not assigned to a new profile.

Each check uses the chosen grade and the available grades just below and above it. It starts at the chosen grade.

### Question selection and scoring

The check uses a Rasch probability model with its own difficulty bands.
Question grade and task form set the difficulty band.
Three steps represent each grade. A normal starting distribution centers on the chosen grade, within the selected range.
The model updates this distribution after each answer.

For each next question, the app makes 80 fresh candidates.
It excludes repeated questions and tasks that need parent review.
It ranks the remaining candidates by model information, with a small adjustment for math-area coverage.
Then it chooses randomly from the ten highest-ranked candidates.
Unit choices restrict the candidates and remain fixed during a paused check.
Math facts use the grades of the selected units.

The check stops after 25 answers when the model spread reaches 0.40.
Otherwise, it stops at 30 answers.
Saved checks keep the current question and the model. Older paused checks rebuild the model from their answers.

### FastBridge research

Public sources describe an adaptive test, automatic scoring, grade-based starting questions, and breaks.
This app requires an answer before **Next** and has no back button.

- [NCII technical review of aMath](https://charts.intensiveintervention.org/screening/tool/?id=43b6c2c32d244978) describes the calibrated three-parameter model and supporting reliability and validity studies.
- [FastBridge technical manual](https://docs.renaissance.com/R64613) explains assessment design, scoring, and research.
- [FastBridge assessment guide](https://renaissance.widen.net/s/zh2slrtqdr/pefastbridge) describes administration and reports.
- [FastBridge benchmarks and norms](https://support-content.fastbridge.org/Guides/FAST_Benchmarks_and_Norms_Version_4.pdf) explains official comparisons, which this app does not reproduce.

`tests\adaptive-engine.test.cjs` checks answers, different questions across checks, adaptive estimates, selected units, stopping limits, saved-model recovery, and the Math 6+ course.
`scripts\validate-generators.cjs` samples 400 versions per generator and requires at least 150 distinct questions in each sample.
It checks 133,200 generated answers, numeric types, choices, visuals, and language.
`tests\adaptive-browser.html` checks Grades 1 to 6, the course note, and profiles in a browser.
`tests\profile-sync.test.cjs` checks codes, two devices saving at the same time, failed online saves, and refused online saves.
`tests\storage-validation.test.cjs` checks that the online save accepts real Math and CogAT data and refuses other data.

## CogAT practice

`cogat.html` (also `/cogat`) gives CogAT practice for Levels 5/6 to 12 (Kindergarten to Grade 6).
All questions are original and made by `cogat-items.js`.

- The test has 3 parts: Verbal, Quantitative, and Nonverbal. Each part has 3 question types. A learner can do one part or all three.
- Number and shape questions are fully generated with new numbers and shapes each time. Word and picture questions use hand-written word lists, but the sets, answer choices, and order change each time.
- Levels 5/6 to 8 use pictures, 3 answer choices, no time limit, and automatic reading. Each text is read out loud once, even after a reload. **Read to me** reads it again. At Level 8, Number Puzzles have 4 answer choices.
- Number Series at Levels 5/6 to 8 use strings of beads. Each string has a number of beads, and the numbers make a pattern. Level 9 uses bead strings with counts or number series.
- Levels 9 to 12 use words and numbers, 5 answer choices, and a 10-minute time limit for each question type. A grown-up can turn the time limit off.
- Each question type starts with 2 practice questions that show the right answer. Then the scored questions start.
- **Short practice** has 8 questions in each type. **Real test length** uses the real number of questions for that level.
- Inside a question type, the learner can go back and change answers. A check screen shows unanswered questions. After the learner finishes a question type, they cannot go back to it.
- Right answers are shown only at the end, in the review list.
- Answers and drafts save automatically after each change. **Pause** stops the clock.
- One unfinished check per profile appears at the top with **Continue my check** and **Delete the unfinished check**.
- Starting a new check asks before replacing unfinished work.
- The save icon shows **Saved on this device**, **Saving online…**, or **Saved online**.
- Online failures keep the icon at **Saved on this device**.
- Profiles, profile links, QR codes, and online saving are the same as in Math practice. Results are kept under `cogat-history` (20 newest) and `cogat-current` for each profile.
- `tests/cogat-items.test.cjs` checks that every question has one right answer and different choices.

## Local data

The app saves each profile under a separate `localStorage` key. Draft answers are saved on input and remain available after navigation or reload.

An export contains one learner profile. Select the same learner before import.

The app rejects an import file from the other learner. Parent unlock data is not part of an export.

The grade-based fixed profiles start with fresh progress.
The current keys are `math-foundations-progress-v20-grade5` and `math-foundations-progress-v20-grade1`.
Earlier work remains under its previous keys on the same device. The app rejects exports from earlier curriculum versions.

## Parent access

A password is necessary for the parent view, worked solutions, and parent answer PDF links.

The unlock state expires when the local date changes. The **Lock** button locks both profiles in the current tab.

## PDFs

The build creates 84 PDFs: four full mixed editions, 48 weekly packets, and 32 unit packets.
Student packets and parent keys are separate.
Each weekly packet contains two sessions (60 questions) and two or three extra practice questions.
Each unit packet contains two sessions (30 questions) from the learner's main grade.
All formats use compact layouts with writing space. Student explanation questions retain a full page.

Week 1 files:

- `print-packets\math-foundations-week-01-student.pdf`
- `print-packets\math-foundations-week-01-parent-key.pdf`
- `print-packets\grade1-math-foundations-week-01-student.pdf`
- `print-packets\grade1-math-foundations-week-01-parent-key.pdf`

Weeks 2 through 12 use the same filenames with `02` through `12` instead of `01`.
Unit filenames replace `week-01` with `unit-01` through `unit-08`.
The app links to the packet for the selected week or unit.

The build also creates these full mixed editions, each with 720 session questions and 32 extra practice questions:

- `math-foundations-student.pdf`
- `math-foundations-parent-key.pdf`
- `grade1-math-foundations-student.pdf`
- `grade1-math-foundations-parent-key.pdf`

Parent answer-key links appear only after parent unlock.

## Local preview

1. Run `python -m http.server 4173`.
2. Open `http://localhost:4173`.
3. Open `http://localhost:4173/sample-session.html?profile=grade5` for the Grade 5 sample.
4. Open `http://localhost:4173/sample-session.html?profile=grade1` for the Grade 1 sample.
5. Open `http://localhost:4173/practice-sessions.html` for the fixed practice sessions.

`http://localhost:4173` opens the adaptive check. Online saving needs the Azure Functions API, so a local preview keeps results on the browser only.

## Build

Run:

```powershell
.\scripts\build.ps1
```

The build checks grade quotas, section mappings, duplicate tasks within sessions, answers, and language.
Browser checks cover profiles, banks, choice controls, saved work, imports, parent access, and all 84 print layouts.
PDF checks compare every question and choice against the dataset and check diagram labels, writing space, and separate parent guidance.

## Azure publication

Run `.\scripts\publish.ps1`.
It publishes the adaptive check, CogAT practice, shared browser assets, and the `api` folder to Azure Static Web Apps.
The app is `math-practice-app` in the `math-practice-rg` resource group.
The `MATH_STORAGE` app setting holds the storage connection string. It is not in the repository.
The `api\shared\validation.js` file checks each profile and result before it is saved. It accepts only known fields, value types, list sizes, and text lengths.
It refuses other data and saves nothing. The browser then keeps the data and shows that the online save did not accept it.
A profile save is limited to 4 MB and a result save to 512 KB. There is no sign-in and no limit on the number of saves.
Someone can still hide coded data in allowed text or pictures. Files saved before these checks stay as they were.
The old pages, print pages, PDFs, scripts, and tests are not published.
