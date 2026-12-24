# Execution Roadmap

This roadmap is outcome-based. Dates are not invented; phase exits depend on verified work.

## Phase 0 — Product and technical foundation
Deliverables: approve scope; choose a final name after research; validate target users; create original design direction; initialize Next.js and TypeScript; establish Supabase development project and migrations; set up CI, preview deployment and environment separation.

Exit gate: CI build passes; no secrets in repository; app shell works on mobile/desktop; identity is distinct from reference.

## Phase 1 — Identity, workspace and classes
Deliverables: sign-up/sign-in; workspace creation; teacher role and membership; class create/archive; learner join flow; RLS policies and cross-tenant tests.

Exit gate: teacher creates a class and invites a learner; unauthorized cross-workspace access fails; account recovery and membership revocation work.

## Phase 2 — Question bank and assessment authoring
Deliverables: MCQ and short-answer types; question CRUD and tags; draft builder and ordering; instructions, duration and availability; preview, publish and schedule; immutable published snapshot.

Exit gate: teacher creates and previews an assessment; answer keys never reach learner clients; validation and authorization tests pass.

## Phase 3 — Learner attempt and reliable delivery
Deliverables: learner assessment list; join flow; accessible question UI; server-authoritative start/deadline; autosave acknowledgement; refresh/reconnect recovery; submission receipt; expiry and teacher-close behavior.

Exit gate: end-to-end attempt works on mobile and desktop; refresh, network interruption and duplicate-submit tests pass; server clock controls deadlines.

## Phase 4 — Grading, feedback and results
Deliverables: server-side objective grading; teacher review queue; rubric/marking controls; grade history and audit events; explicit result release; learner results/feedback.

Exit gate: grading rules pass tests; grade changes are auditable; unreleased results remain private.

## Phase 5 — Analytics and workflow improvements
Deliverables: class summaries; topic-level patterns; question item analysis; controlled exports; templates/imports/reuse; session health.

Exit gate: each metric has a defined calculation and source; small-sample caveats are visible; demo values are never shown as live.

## Phase 6 — Bounded AI assistance
Deliverables: provider adapter and cost controls; question drafts; ambiguity suggestions; rubric-grounded feedback drafts; teacher accept/edit/reject; evaluation dataset and quality review.

Exit gate: AI is labeled as suggestion; teacher approval required; quality/privacy/provider review complete; core app works when AI is disabled.

## Phase 7 — Pilot, hardening and launch readiness
Deliverables: small informed pilot; accessibility audit; security/dependency audit; load/reliability tests; backup/restore rehearsal; incident response; support docs and privacy policy; production review.

Exit gate: no unresolved critical/high findings; agreed metrics meet thresholds; support, incident and deletion processes operational; known limitations documented.

## Priority order

1. Reliable assessment lifecycle.
2. Correct authorization and isolation.
3. Learner mobile experience.
4. Teacher review and feedback.
5. Learning analytics.
6. AI assistance.
7. Optional advanced features.

Do not build live-camera widgets, face/gaze detection or automated integrity scoring in the MVP.

## Definition of done

Every feature needs user story and acceptance criteria; loading, empty, error and permission states; server validation; authorization tests; keyboard/screen-reader review; mobile review; automated tests; updated docs; honest demo-data labeling; and privacy/observability consideration.
