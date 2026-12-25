# Product recommendation

**Decision:** build the smallest complete, trustworthy assessment lifecycle before expanding the feature surface.

## Why this is the right next move

The browser prototype already demonstrates the educator dashboard, authoring interactions, local question bank and session planning. Its most consequential gap is not another visual feature. It is the absence of a real teacher/learner data lifecycle.

The dedicated Supabase project exists in Hamja Labs, in Mumbai, and is healthy. The initial 18-table schema, RLS policies, explicit grants and foreign-key indexes are applied. Transactional RLS smoke assertions passed. The Next.js SSR/Auth and workspace bootstrap foundation is now implemented, and the Vercel Preview/Development environment variables are configured. The remaining immediate gap is Supabase Auth redirect allowlisting and live signup/confirmation verification.

## Next vertical slice

1. **Foundation:** establish the Supabase CLI/migration workflow, project configuration, baseline schema and generated TypeScript types.
2. **Identity:** sign up/sign in, profiles, workspaces, membership roles and session handling.
3. **Tenant boundary:** workspace/class membership, RLS policies, grants and cross-tenant negative tests.
4. **Authoring persistence:** question bank, assessment drafts, validation and teacher-only answer keys.
5. **Publication:** immutable version snapshots and learner-safe read DTOs.
6. **Learner delivery:** enrollment checks, server-authoritative start/deadline, attempt creation, answer saves and reconnect recovery.
7. **Submission:** idempotent finalization, durable receipt and objective grading.
8. **Review:** teacher review queue, grade history and explicit result release.
9. **Verification:** end-to-end teacher → learner → teacher → learner flow, mobile/keyboard checks, security review and CI.

## Architecture choices

- Keep a modular monolith; do not introduce microservices for the MVP.
- Use Next.js server-side operations for privileged transitions.
- Use Supabase Postgres as the source of truth.
- Keep answer keys in a private schema or narrowly protected tables, separate from learner-facing snapshots.
- Enforce tenant/role authorization through server checks and RLS.
- Make server timestamps authoritative.
- Make answer saves and submissions idempotent and version-aware.
- Add Realtime only for useful notifications; it must never replace durable writes.
- Keep AI out of the critical path until the non-AI lifecycle is correct.

## Release gates

Do not call the milestone complete until:
- A teacher can create a workspace/class and enroll a learner.
- A published assessment is immutable and safe to expose to the learner.
- A learner can attempt, refresh/reconnect, submit and receive a durable receipt.
- A teacher can grade/review and deliberately release results.
- Another workspace cannot read or mutate these records.
- Learners cannot read answer keys, draft grades or unreleased feedback.
- Mobile, keyboard and error/offline states are tested.
- CI passes on the exact PR head.

## Explicit non-goals for this milestone

No camera monitoring, face/gaze/voice analysis, automated cheating verdicts, autonomous grade release, microservices, vector database, AI agents or institution-wide administration suite.

## Current status

The dedicated Supabase project `mlmhpixjsykfymsvpkdd` is `ACTIVE_HEALTHY`. Migrations `20261225092537` and `20261225092725` are applied. All 18 application tables have RLS enabled. Transactional smoke assertions passed for workspace isolation, roster privacy, invoker-based workspace creation and restricted learner privileges. The application has typed Supabase clients, session refresh, account forms and workspace creation/listing code. The immediate implementation task is to configure the Auth redirect allowlist and verify a real account/workspace flow in the preview.
