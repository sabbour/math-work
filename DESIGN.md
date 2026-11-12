# Design

## Direction

The interface uses a light field-notebook visual system. Near-white paper, a pale blue-green workspace, blue ink, and red review marks support the work without ruling behind digital text. Dark ink keeps labels readable; color fills mark the current session and primary actions.

## Mode

Operate. Students must start practice quickly. Parents must find review, progress, and data controls without searching.

## Composition

- A fixed top rail holds the identity, learner switch, view switch, and timer.
- A narrow session index acts as notebook edge tabs.
- The main sheet holds the session's questions in one continuous sequence (30 for mixed sessions, 15 for unit practice).
- A practice selector switches between mixed weeks and main-grade units.
- Status marks use symbols and text as well as color.
- Parent review starts with work that needs attention and matched practice.

## Color

- Paper: `#fffefa`
- Ink: `#17324d`
- Pencil blue: `#246b8f`
- Review red: `#a33a2b`
- Success green: `#2f6b4f`
- Graph line: `#cbd8da`
- Workspace: `#edf4f3`

The header and session index use dark text on light surfaces. Sheets have a soft shadow rather than a heavy frame. Math diagrams retain clear lines and labels.

## Type

Use Georgia for headings and Trebuchet MS for interface text. Use tabular numerals for question IDs, timer values, and progress values.

## Interaction

Session changes preserve drafts. Each question keeps its own answer, hint, and feedback without moving the page. The optional timer expands only when needed.
Single-answer choices use labeled radio buttons. Multiple-answer choices use labeled checkboxes.
Choice drafts and submissions survive session changes and reloads.
Print options appear on separate lines with circles or boxes.

## Responsive Rules

Desktop layouts show the session index beside the sheet. Small screens use one session selector and a single-column question sequence. Controls remain at least 44 pixels high.

## Accessibility

All controls use visible labels and focus rings. The learner switch uses a native select control. Color never carries status alone.
