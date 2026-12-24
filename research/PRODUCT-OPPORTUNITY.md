# Product Opportunity

## The opportunity

The reference combines three workflows: preparing an assessment, running it and reviewing outcomes. The opportunity is not another generic quiz builder. It is a trustworthy assessment operations and learning feedback workspace for educators and learners.

The product should help a teacher move from learning objective to assessment, delivery, review and useful feedback, while giving learners a clear, fair and accessible experience.

## Problem to solve

Teachers need to create quality assessments without spending hours formatting questions, understand whether a session is running smoothly, review submissions efficiently and identify learning gaps.

Learners need clear instructions, reliable submission, fair conditions, accessible question formats, timely feedback and confidence that automated systems are not making opaque decisions about them.

Administrators need predictable permissions and data governance without unnecessary exposure to student information.

## Initial users

Primary: individual teachers and tutors.
- Create and reuse assessments.
- Organize classes and question sets.
- Run scheduled or self-paced assessments.
- Review submissions and provide feedback.
- Understand topic-level learning gaps.

Secondary: learners.
- Join an assessment with clear instructions.
- Save progress and resume when allowed.
- Submit answers reliably.
- View feedback when released.
- Request clarification or challenge an error.

Later: school/coaching administrators.
- Manage staff, classes and access.
- Set assessment policies.
- Review operational health.
- Manage retention and exports.

Do not build an enterprise administration suite before proving teacher and learner workflows.

## Differentiation

1. Trust-first assessment: transparent rules, visible timers, clear submission state and human-controlled decisions.
2. AI as assistant, not authority: draft questions, flag ambiguity, suggest rubric-aligned feedback and summarize class patterns. Teacher approval before use.
3. Learning-first analytics: highlight misconceptions and next teaching actions, not only ranks.
4. Reliable session: server-authoritative timing, autosave, reconnect handling and explicit submission receipts.
5. Privacy by design: minimum data collection; no default camera/microphone surveillance.
6. Accessibility: keyboard support, screen-reader labels, contrast, flexible timing and mobile-friendly flows.
7. Low-friction workflow: reusable question bank, templates, bulk import/export and clear review queues.
8. Honest metrics: every number has a source, timestamp, definition and empty state. Demo values are visibly labeled.

## Product principles

- Learning value before feature count.
- Human accountability for grading and integrity decisions.
- No AI claim without a real implementation, provenance and evaluation.
- No analytics implying certainty beyond evidence.
- Privacy and accessibility are foundational.
- No punitive automation or hidden monitoring.
- Mobile-first learner experience and responsive teacher experience.
- Ship a narrow complete workflow before expanding.

## Scope

### MVP
- Teacher account and workspace.
- Class creation and learner join.
- Question bank with multiple-choice and short-answer types.
- Assessment builder with draft, preview, publish and schedule.
- Learner attempt with autosave and submission receipt.
- Server-side timing and attempt status.
- Teacher review queue for objective and manual grading.
- Basic results and topic-level summary.
- Audit events for publishing, grading and result release.
- Responsive and accessible core flows.

### V1
- Question import/export.
- Templates and tags.
- Rubrics and structured feedback.
- Manual regrade and learner appeal.
- Session health/reconnect status.
- Class-level misconception summaries.
- AI-assisted drafts with explicit teacher review.
- Workspace roles and basic administration.
- Exportable results with privacy controls.

### Later, only with evidence
- LMS integrations.
- Advanced item analysis and question difficulty calibration.
- Institution-level analytics.
- Multilingual authoring and learner UI.
- Optional integrity tools after privacy/fairness review.
- Collaborative authoring and additional question types.

## MVP non-goals

- Face, gaze, emotion or voice-based proctoring.
- Automated cheating detection or penalties.
- High-stakes automated grading without human review.
- Live video monitoring.
- Public leaderboards or gamification economy.
- Question marketplace.
- Native mobile apps before validating responsive web.
- Calling “10× better” a factual result before measuring it. It is an ambition, not a metric.

## Success measures to validate

These are proposed measures, not current results:
- Teacher time to create and publish a first assessment.
- Learner join success rate.
- Answer autosave success rate and reconnect recovery.
- Submission receipt success rate.
- Median teacher review time per submission.
- Time from submission to useful feedback.
- AI suggestions accepted, edited or rejected.
- Learner-reported clarity and fairness.
- Accessibility task completion.
- Support incidents per assessment session.

Every metric needs a definition, instrumentation plan and privacy review.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Scope expands into school ERP | Focus on assessment lifecycle |
| AI creates incorrect content | Draft-only output, grounding, teacher approval and evaluation |
| Session data is lost | Server state, idempotent writes, autosave and reconnect tests |
| Student data is exposed | Tenant isolation, least privilege and audit logs |
| Monitoring creates false accusations | No automated guilt inference; human review and appeal |
| Polished demo is mistaken for real product | Label demo data and test complete workflows |
| Infrastructure costs grow early | Small managed stack and usage limits |

## Positioning hypothesis

A calm, reliable assessment workspace that helps educators create better assessments, run them confidently and turn results into useful learning feedback.

This is a working positioning statement, not the final public tagline or product name.
