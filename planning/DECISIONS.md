# Decision Log

## D-001 — Assessment workspace, not generic quiz clone
Status: accepted working direction.
Context: submitted source is a teacher exam operations dashboard.
Decision: focus on author → deliver → review → feedback.
Consequence: scope and data model center teachers and learners, not public trivia.

## D-002 — Reference is inspiration only
Status: accepted.
Decision: do not reuse reference branding, code, sample data, copy or assets. Reimplement independently.
Consequence: final name and visual system remain undecided until positioning and naming checks.

## D-003 — Modular monolith first
Status: recommended.
Decision: one Next.js application with explicit domain modules and managed Postgres.
Consequence: lower operational complexity while retaining clear boundaries.

## D-004 — Supabase and Vercel as initial managed platform
Status: recommended; not provisioned.
Decision: Supabase for Postgres/Auth and Vercel for Next.js hosting, subject to cost/capability review.
Consequence: RLS and migration discipline are mandatory. No project resources or credentials have been created by this decision.

## D-005 — No default surveillance or AI misconduct decisions
Status: accepted.
Decision: MVP excludes face/gaze/voice surveillance and automatic accusations or penalties.
Consequence: integrity relies on transparent rules, reliable session state, auditability and human review.

## D-006 — AI remains optional and teacher-controlled
Status: accepted.
Decision: AI output is a draft; teacher approval is required before publication or grade release.
Consequence: core product must work without an AI provider.

## D-007 — Keep reference folder until project completion
Status: accepted.
Decision: retain reference-drop during design and implementation. After overall product work is complete and durable research/planning records are preserved, remove the entire directory in a dedicated cleanup commit.
Consequence: do not deploy or ship the temporary reference directory as part of the product.

## D-008 — Phone-aware workflow, full test environment required
Status: accepted.
Decision: keep documentation and small edits mobile-friendly; use a laptop, college machine or cloud development environment for full builds, browser testing and debugging.
Consequence: phone-only editing is not treated as production validation.
