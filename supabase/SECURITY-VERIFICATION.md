# Database security verification

**Project:** `assessment-workspace` (`mlmhpixjsykfymsvpkdd`)  
**Region:** `ap-south-1`  
**Verification date:** 2026-12-25  
**Status:** initial database/RLS baseline verified; full application security review remains open.

## Applied migrations

| Version | Migration | Scope |
|---|---|---|
| `20261225092537` | `initial_assessment_workspace` | 18-table domain model, private answer-key storage, RLS, explicit grants, authorization helpers and workspace bootstrap |
| `20261225092725` | `security_and_index_hardening` | Invoker-based workspace creation, private audit trigger, class-roster privacy, explicit answer-key deny policy and covering FK indexes |

The migration files in this repository use the exact versions recorded by the remote migration history.

## Checks performed

- Confirmed all 18 application tables report RLS enabled, including `private.assessment_answer_keys`.
- Confirmed the private schema is not included in the Data API exposed schema list.
- Confirmed authenticated clients have no table-level SELECT privilege on `private.assessment_answer_keys`.
- Confirmed authenticated clients have no direct UPDATE privilege on `public.attempts`.
- Replaced the client-callable SECURITY DEFINER workspace RPC with SECURITY INVOKER. The two inserts are governed by grants and RLS policies.
- Moved workspace-created audit logging into a private, non-exposed trigger function.
- Added a deny-all authenticated policy to private answer keys as defense in depth.
- Added covering indexes for all foreign-key relationships identified by the Supabase advisor.\n- Generated the public-schema TypeScript contract at `lib/supabase/database.types.ts`.\n- Added Supabase SSR browser/server clients, Next.js session refresh, sign-in/sign-up actions, OTP confirmation callback and workspace bootstrap routes.\n- Configured the dedicated project URL and publishable key in the Vercel implementation Preview and Development environments.
- Supabase security, performance and health checks completed. No security or performance findings remain. Informational unused-index notices remain because the new database has no production workload yet.

## Transactional RLS smoke test

The smoke assertions were executed inside a single transaction using synthetic `example.invalid` identities and fixed UUIDs. The transaction was rolled back after assertions.

Verified:
1. A workspace owner sees their own workspace but cannot read another workspace.
2. The owner can create a workspace through the SECURITY INVOKER RPC; owner membership and the audit event are created atomically.
3. The RPC is not SECURITY DEFINER.
4. An owner cannot directly assign another user an owner role through the initial-owner insert policy.
5. A workspace owner can see their class roster.
6. A learner sees only their own workspace membership and class-membership row, not another learner's roster entry.
7. Learners cannot read teacher question-bank or assessment-draft rows.
8. Authenticated clients have no direct answer-key table SELECT privilege.
9. Authenticated clients cannot directly update attempt lifecycle state.

All synthetic Auth users, workspaces, memberships and classes were rolled back. No test accounts or learner data were left in the project.

## What this does not prove

- It is not a penetration test or an independent security audit.
- The Auth code is connected to the dedicated project environment, but the Supabase Auth redirect allowlist still needs the implementation preview and localhost callback URLs.
- Invitation redemption, assessment publishing, learner-safe payloads, timed attempts, answer autosave, submission idempotency, grading and result release are not implemented yet.
- No real signup/email-confirmation or teacher/learner end-to-end browser flow has run against the database.
- No production learner data exists.
- Automated CI currently tests the front-end prototype; database smoke assertions are recorded here but are not yet part of CI.

## Next verification gates

- Generate TypeScript types from the live schema and check schema drift.
- Configure the Auth redirect allowlist and test real signup/email confirmation, sign-in, session refresh and revocation.
- Add invitation/class enrollment operations with adversarial cross-tenant tests.
- Implement publishing and prove answer keys never appear in learner responses.
- Test attempt deadline enforcement, stale answer revisions, reconnect recovery and idempotent submission.
- Test grading permissions, grade history and released-only learner result access.
- Add repeatable integration tests and security checks to CI before pilot.
