# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

HTML, CSS, and JavaScript on Azure Static Web Apps.
Azure Functions provides online profile and result storage.

## Users

Learners practice math in Grades 1-6 and CogAT-style questions at Levels 5/6-12.
A parent or other adult helps choose the content and review results.

## Product Purpose

The published app provides adaptive math checks and CogAT-style practice under shared learner profiles.
Separate local tools provide fixed math sessions and printable packets.

## Positioning

The adaptive checks use original practice questions. They are not official school assessments.
The local fixed-session generator also creates printable packets and separate parent answer keys.

## Operating Context

The published app runs in a browser without an account.
It saves profiles and results on the device and can sync them online.
Anyone with a profile link can open its results and add checks. The link has no password.
The local fixed-session tools keep data on the device unless a parent exports it.

## Capabilities and Constraints

### Published adaptive practice

- Math checks support Grades 1-6. Each check has 25-30 questions and adjusts difficulty after each answer.
- Learners can choose units, pause a check, and review their answers and worked solutions.
- Grade 6 opens Math 6+, with eight units and 26 sections from the public accelerated course outline.
- Math 6+ includes some Grade 7-standard content and Grade 5 review. There is no separate Grade 7 button.
- Other grade checks can use available content from adjacent grades.
- CogAT-style practice covers Levels 5/6-12, with verbal, quantitative, and nonverbal parts.
- The Math and CogAT apps share learner profiles. This browser remembers profiles until they are removed.
- A profile link or QR code opens that profile on another device.
- A separate result link shares one completed check without the profile code or name. Creating it requires an internet connection.
- Results can be saved locally and online. When offline, the app keeps local results for a later sync.
- The app is published manually to Azure Static Web Apps.

### Local fixed-session and print tools

The Grade 5 profile uses Common Core Grades 4 and 5.
The Grade 1 profile uses Common Core Grades 1 and 2.
A parent reviews their written answers, settings, progress, and extra practice.

- Each profile contains 24 mixed sessions and 16 separate unit sessions.
- Each mixed session contains one sequence of 30 questions. Each unit session contains 15.
- Mixed practice has two sessions per week for 12 weeks.
- Each of eight main-grade units has two unit sessions.
- Printable PDFs are divided by learner and week or unit, with two sessions per packet.
- Print layouts condense questions without shrinking diagrams or removing necessary work space.
- Parent answer keys are separate from student packets.
- Each mixed session contains 22 core questions and 8 fact questions.
- Each unit session contains 15 section questions and no separate fact set.
- Unit and mixed practice can share problem structures, but must use different calculations.
- Changes to names or addend order do not count as different calculations.
- Each core set contains one parent-reviewed explanation question.
- Each session contains at least four non-fact questions based on IM reasoning structures, including its explanation question.
- These questions span at least two reasoning categories per session.
- Reasoning questions connect representations, analyze strategies, interpret relationships, or evaluate mathematical claims.
- A reasoning label or a generic request to explain a calculation does not satisfy this requirement.
- Written explanations ask a specific mathematical question and include a rubric for the reasoning.
- These requirements apply across both local profiles, every covered grade and skill, and extra practice.
- Four reasoning questions per session is a minimum, not the full scope of the curriculum revision.
- Non-fact questions develop concepts, representation choices, strategy use, and transfer to unfamiliar situations.
- Instructions state the required action and answer form, including whether to choose one answer or all valid answers.
- Optional hints support a short read, plan, solve, and check routine without giving away the answer.
- Each skill includes supported practice and independent application at the same mathematical challenge level.
- Parent guidance distinguishes calculation errors, conceptual errors, and incomplete responses to instructions.
- Open questions accept all mathematically valid responses that satisfy the stated conditions.
- Each profile contains 32 extra practice questions.
- The Grade 5 profile's mixed sessions contain 576 Grade 5 and 144 Grade 4 questions: exactly 80% and 20%.
- The Grade 5 profile's unit sessions contain Grade 5 only. Its questions contain no Grade 3 content.
- Each mixed session in the Grade 5 profile contains six multiplication or division facts from Grades 4 and 5.
- Grade 4 facts include two-digit multiplication and three-digit division. Grade 5 facts use larger numbers and two-digit divisors.
- The Grade 1 profile's sessions mix Grades 1 and 2.
- The Grade 1 profile targets 90% Grade 1 and 10% Grade 2 across the scheduled questions.
- Its 720 mixed questions contain 648 Grade 1 and 72 Grade 2 questions.
- Its unit sessions contain Grade 1 only.
- Its 32 extra practice questions contain 29 Grade 1 and 3 Grade 2 questions.
- Its Grade 2 facts include two-digit addition and subtraction within 100 in every week.
- Its mixed questions are exactly 90% Grade 1 and 10% Grade 2.
- The Grade 1 profile contains no Kindergarten standards, skills, questions, repairs, labels, guidance, or progress rows.
- Both profiles practice their assigned grades from Week 1 through Week 12.
- Weeks vary skills and question forms without increasing number size or reasoning complexity.
- Word and reasoning questions vary mathematical situations and reasoning moves across weeks.
- Non-fact questions in the same session must not repeat the same prompt and diagram.
- All 103 named sections in Grades 1, 2, 4, and 5 have explicit question mappings.
- Each unit session covers all named sections in its main-grade unit.
- Section coverage does not imply coverage of every lesson or objective.
- Single-answer choices use radio buttons. Multiple-answer choices use checkboxes.
- Printed options use separate lines with circles or boxes.
- Checkpoints use the same challenge level and cumulative prior skills.
- Every question displays its grade and focus area.
- The app includes hints, worked solutions, answer checking, progress, a pauseable timer, and extra practice.
- Thirty minutes is an optional session limit.
- Work stays on the page when the timer stops.
- The “Not sure” button is hidden by default.
- An unlocked parent can show or hide the “Not sure” button for each learner.
- Written explanations stay on paper.
- The browser stores response notes and never scores manual work.
- Drafts, submitted work, timers, reviews, settings, recommendations, imports, and the current session are separate for each profile.
- Mixed and unit practice keep separate positions, responses, and timers.
- Parent unlock uses `sessionStorage` and is shared by both profiles in the current tab.
- Parent access expires when the local date changes.
- Exports do not include parent unlock data.
- The app does not deploy automatically.

## Evidence on Hand

The Common Core State Standards Initiative mathematics pages are the standards source for the local fixed sessions.

The [Illustrative Mathematics K-5 resources](https://accessim.org/k5?a=family&lang=en) are the main reference for teaching approach, question structures, and mathematical illustration style.
Questions must reflect the reasoning in these resources, not just their topics.
Original illustrations support model interpretation through accurate partitions, spatial relationships, units, and labels.
The source review covers all 50 units through family, student, and teacher views, public section practice, and representative lesson preparation.
The README lists every unit, its reasoning focus, and review limits.
Source review coverage does not imply that the two learner profiles reproduce every IM topic or lesson.
All questions and diagrams are original. The app does not claim IM certification or endorsement.

`GRADE-12-PLAN.md` records the district sources, Math 6+ pathway, and remaining course milestones.

## Product Principles

- Keep student actions clear and calm.
- Keep the learner switch compact and visible.
- Make parent review explicit in the fixed sessions.
- Derive the fixed-session and print formats from one dataset.
- Base skill progress only on recorded attempts.
- Keep local data under the family's control.

## Accessibility and Inclusion

The interface supports keyboard use, visible focus, responsive layouts, readable contrast, reduced motion, and clear language.
