# Reference Teardown

Status: initial static-source analysis complete.
Artifact: reference-drop/PASTE_REFERENCE_HTML_HERE.html
Observed size: approximately 84.7 KB and 638 lines.
Visible title: “Quizvio dashboard”. Visible brand: “Quizvio”.

## Executive summary

The submitted file is not a generic quiz-taking website. It is a teacher-facing exam operations dashboard with three views: Overview, Create exam and Live exam. It combines exam summaries, a recent-exams table, suggested actions, a draggable widget board, multiple-choice question review and a sample live-session/student view.

The strongest concept is a unified teacher workspace across preparation, delivery and review. The biggest limitation is that the apparent product is a front-end simulation. Its data and interactions are local and hard-coded; it does not establish a working assessment backend, AI engine, camera system, grading service or real-time session service.

## Source composition

- One HTML document with inline CSS and JavaScript.
- An unusually large injected frame-runtime preamble in the head. This appears to be preview/runtime infrastructure, not core product logic. Do not copy it into our implementation.
- Google Fonts import for Urbanist.
- Hand-authored SVG icon paths.
- Plain JavaScript for local data, page rendering and interactions.
- Browser localStorage key quizvio-layout stores dashboard layout.
- No visible application API, authentication integration, database client, server endpoint or realtime transport in the authored application logic.
- The source does not establish ownership or licensing of its brand/assets. Treat it as a functional and visual reference only.

## Screen inventory

### Overview
- Greeting and summary copy.
- Live exam widget for a Physics mid-term.
- Summary cards for students, exams this month, average score and time saved by AI.
- Recent exams table with All, Live, Done and Next filters.
- Static AI suggestions.
- Widget palette: Live camera, Class scores and Top students.
- Save layout and Reset controls on wide screens.
- 12-column dashboard grid with move/resize behavior on wide screens.

### Create exam
- Static exam title and class context.
- Three hard-coded multiple-choice questions.
- Four answer options per question.
- Correct-answer selection and a short explanation.
- Manual Approve button.
- Static quality checklist presented as an AI check.
- Local approval counter and progress bar.

### Live exam
- Static exam title and class context.
- Local minutes-left display and Add 10 minutes control.
- Hard-coded writing/finished/needs-review counters.
- Four sample student cards.
- Student detail panel with static activity observations.
- Send a warning and Dismiss controls.

## Data model visible in the demo

The source defines local constants for exams, filters, suggestions, score buckets, questions, question checks, students, UI state and widgets. Records are ordinary JavaScript objects/arrays. There are no durable entities, relationships, user roles, server validation or audit records.

## Interaction audit

| Area | What the code does | What it does not do |
|---|---|---|
| Navigation | Replaces main page markup | No routing or deep links |
| Dashboard widgets | Pointer move/resize; keyboard arrow movement | No touch-first customization on narrow screens |
| Layout persistence | Saves JSON to browser localStorage | No account sync or server persistence |
| Exam filters | Filters a constant array | No server query or pagination |
| Answer selection | Mutates in-memory question data | No durable question update |
| Question approval | Increments a local counter | No approval record or validation |
| Add time | Increments a local number | No server-authoritative timer |
| Student selection | Changes selected local record | No real student data fetch |
| Warning | Temporarily changes button label | Does not deliver a warning |
| Dismiss | Mutates local sample state | No evidence review or audit trail |
| AI suggestions | Renders fixed text | No AI inference |
| Camera widget | Shows a sample tile and Camera on badge | No camera stream or permission flow |
| Score chart | Renders fixed score buckets | No analytics query |

## Responsive behavior

The CSS uses a sticky 232px sidebar on larger screens. Below 1100px it changes to a one-column layout, disables the widget palette and drag handles, and displays widgets in normal flow. Below 600px answer options become one column and several elements wrap. A reduced-motion query disables transitions and animations.

This is a sensible simplification for small screens, but hiding the palette and save/reset controls means dashboard customization is desktop-only. Our mobile experience should be designed deliberately rather than merely shrinking the desktop UI.

## Visual language

The reference uses a light neutral canvas, white cards, near-black text, lime/lavender/coral accents, rounded cards and pills, Urbanist typography, large summary numbers and restrained motion. The visual hierarchy is coherent. We can learn from its information grouping and density without copying the brand, exact layout, wording, color system or assets.

## Important defects and gaps

### Data integrity
- Sample metrics appear real but are not connected to a source.
- AI labels imply capabilities not implemented in the authored app.
- Student identities, scores, exam counts and observations are hard-coded.
- Time saved by AI has no visible calculation or provenance.
- Warning and dismissal actions have no durable effects.

### Assessment lifecycle
- No authentication, workspace, class roster or role model.
- No complete author, edit, publish, schedule and close workflow.
- No question bank, versioning, import/export, accommodations or rubric support.
- No attempt model, answer submission, autosave, resumption or grading pipeline.
- No grade release controls or learner appeal workflow.

### Live session reliability
- No server-authoritative clock.
- No network loss/reconnect handling.
- No duplicate-event or stale-client handling.
- No durable event timeline.
- No real participant connection state.

### Privacy and safety
- Camera and behavior-monitoring concepts can become invasive.
- Looking away, another voice or another face is not proof of misconduct.
- Such signals can be inaccurate, biased, inaccessible or misleading.
- Any future integrity feature needs disclosure, data minimization, consent/legal review, retention controls, human review and an appeal route.
- Never automatically accuse or penalize a learner based on behavioral inference.
- Student data requires access control, encryption, auditability and deletion/export processes.

### Engineering quality
- All application logic is coupled to one HTML document.
- UI uses string templates and direct DOM mutation.
- No component boundaries, typed contracts or test suite.
- No backend or durable application persistence.
- The local layout check does not comprehensively validate bounds, collisions or schema versions.
- Dynamic content is interpolated into HTML strings; user-supplied values would require safe escaping.
- Loading, empty, error, offline and permission-denied states are not modeled.

## What is worth learning

1. A single overview can summarize teacher operations.
2. Overview, authoring and live session are intuitive top-level workflows.
3. Customizable dashboards can support different teacher preferences.
4. Exam status, participation and review workload are useful dimensions.
5. Question review should keep prompt, options, rationale and quality checks together.
6. A live session needs a fast way to identify where human attention is needed.
7. Mobile layouts should simplify interaction patterns.

## What not to reproduce

- Quizvio name, logo, copy, exact composition, color palette, typography pairing or illustrations.
- Sample names, metrics, question text or student observations.
- The 12-column grid or its implementation as copied code.
- Unsupported AI claims or fake live metrics.
- Covert surveillance, opaque cheating scores or automatic punishment.
- A monolithic single-file production architecture.

## Analysis boundary

This is a static source review, not a live-site audit. I have not verified rendering across browsers, executed every interaction, run accessibility tools, inspected unavailable external assets or validated a backend. The authored app logic contains no visible API/backend integration; this does not prove that some separate original service does not exist.
