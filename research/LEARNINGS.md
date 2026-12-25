# Research learnings

**Source:** supplied `reference-drop/PASTE_REFERENCE_HTML_HERE.html`, static source review, and the current browser prototype.  
**Status:** evidence summary; not a live-site audit or user research study.

## What the reference genuinely demonstrates

- A teacher-facing workspace can bring assessment overview, authoring and live-session operations together.
- Exam status, class performance and review workload are useful information groups.
- Question review is stronger when prompt, options, rationale and quality checks are shown together.
- A customizable dashboard can let educators prioritize their own operational view.
- A live session needs a clear way to identify where human attention may be needed.
- Responsive behavior should change interaction patterns rather than merely shrink a desktop grid.

## What the source does not prove

The submitted HTML is a single-page, local front-end simulation. Its visible exam records, students, scores, AI suggestions, approval counts, timer adjustments, camera tile and warning/dismiss actions are driven by local constants and browser state. The source does not demonstrate authentication, a database, server-side timing, real participant presence, durable submissions, grading or AI inference.

This distinction matters: a polished control is not evidence that the underlying operation exists.

## Product lessons translated into decisions

| Observation | Product decision |
|---|---|
| Unified overview, authoring and session views are understandable | Keep one educator workspace and coherent lifecycle |
| Dashboard uses fixed sample metrics | Clearly label fixtures; only show live metrics from persisted evidence |
| Local layout saves in browser storage | Treat local persistence as prototype behavior, not multi-device product storage |
| Timer is changed locally | Server time must control eligibility and deadlines |
| Answers and approval state are local | Use validated server writes and immutable published versions |
| Student monitoring UI implies surveillance | No default camera/mic monitoring or automated misconduct verdicts |
| Live session has no reconnect model | Build autosave, acknowledgement, retry and recovery into the core workflow |
| No learner submission/review pipeline exists | Prioritize the complete teacher-to-learner vertical slice |

## What we should preserve

- Clear hierarchy and information grouping.
- Teacher-first overview.
- Fast assessment authoring and learner preview.
- Session status visibility.
- Customization where it does not compromise usability or accessibility.
- Purposeful motion with reduced-motion support.

## What we should not copy

- Reference brand, name, logo, exact composition, copy, assets or implementation.
- Hard-coded metrics presented as real.
- Fake AI labels or unsupported automation claims.
- Local-only actions presented as durable server operations.
- Camera, gaze, voice or emotion inference as proof of misconduct.

## Confidence and limitations

This work is a static source analysis plus implementation review. It is not validated through interviews, classroom observation, controlled usability tests, accessibility certification or a live reference service. Product assumptions must be tested with educators and learners before the public brand and broader roadmap are locked.
