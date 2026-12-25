# Backend implementation contract

**Status:** design contract; not applied to a database.  
**Target:** isolated Supabase project `assessment-workspace` in `ap-south-1`, under the verified **Hamja Labs** organization.  
**Hard boundary:** the existing Attendly organization/project is unrelated and must not be modified, queried for application data, renamed, or used as a fallback.

This document converts the product brief into implementable domain and security contracts. It is intentionally not a SQL migration: migration files must be generated through the Supabase CLI after the isolated project exists, then reviewed, applied and verified there.

## 1. First shippable vertical slice

Build one complete, testable path before adding AI or advanced analytics:

1. A teacher signs in and creates a workspace.
2. The teacher creates a class and a learner joins through a short-lived invitation.
3. The teacher authors MCQ and short-answer questions, assembles an assessment and previews it.
4. Publishing creates an immutable assessment version. The learner can only read the learner-safe snapshot, never the answer key.
5. The learner starts an eligible attempt. The server establishes the start/deadline and returns a durable attempt ID.
6. Each answer save is validated and acknowledged by the server. Refresh/reconnect restores the last acknowledged state.
7. Submission is idempotent and returns a durable receipt. The server, not the browser, decides whether the attempt is on time.
8. Objective questions are graded by trusted server code. Short answers enter a teacher review queue.
9. The teacher reviews/grades and explicitly releases results. The learner sees only released results.
10. Audit events and analytics are derived from persisted state transitions, not client-side counters.

Do not call this slice complete until it passes the end-to-end and adversarial test matrix below on a real isolated database.

## 2. Domain model and invariants

All IDs are UUIDs. Store timestamps as `timestamptz` in UTC. Use foreign keys and unique constraints to make invalid cross-parent references impossible. All tenant-owned records must be attributable to a workspace, directly or through a constrained parent.

| Entity | Purpose | Critical invariant |
|---|---|---|
| profiles | Minimal app profile for an Auth user | ID equals `auth.users.id`; no role claims from user-editable metadata |
| workspaces | Tenant boundary | Created by an authenticated owner |
| workspace_members | User-to-workspace membership | Unique (workspace,user); role is owner/admin/teacher/learner; active state required |
| classes | Teacher-managed cohort | Workspace-scoped |
| class_members | Learner enrollment | Unique (class,user); learner must be an active workspace member |
| questions | Reusable teacher-authored source question | Draft/source record; answer key is teacher-only |
| question_options | MCQ options and correctness | Parent question type is MCQ; exactly one correct option for single-answer MCQ |
| assessments | Assessment identity and mutable draft metadata | Workspace-scoped; only authorized teachers edit drafts |
| assessment_versions | Immutable published snapshot | Version unique per assessment; no update/delete after publish |
| assessment_items | Ordered snapshot item and marks | Unique (version,position); references snapshot content, not mutable draft content |
| assessment_item_options | Learner-safe option snapshot | Must not contain correctness flags or answer-key metadata |
| assessment_answer_keys | Private versioned key and rubric data | Not selectable by learner-facing clients |
| assessment_sessions | Delivery window and policy | Server-authoritative open/close/deadline settings |
| attempts | One learner's attempt against one published version | Unique per allowed attempt number; server controls state and timestamps |
| answers | Learner response per attempt item | Unique (attempt,item); optimistic version for conflict detection |
| grades | Objective or teacher-entered marks | Score constrained to [0,max]; grader and timestamps recorded |
| result_releases | Explicit release state | Learner result access only after release |
| audit_events | Security and lifecycle trail | Append-only for application roles; avoid answer text and secrets in metadata |

### State machines

Assessment: `draft → scheduled → open → closed → reviewing → results_released → archived`. A scheduled assessment may be cancelled. Reopening requires an explicit teacher action and audit event; it must not silently mutate an already completed attempt.

Attempt: `not_started → in_progress → submitted` or `in_progress → expired`; after submission/expiry, grading proceeds to `graded`, then `released` only through the release operation. No client may directly write lifecycle status.

Answer: `unsaved(client only) → acknowledged(server)`. An answer save carries a monotonically increasing client revision and an idempotency key. The server rejects stale revisions with a conflict response and returns the canonical saved revision.

### Snapshot and answer-key separation

Publishing freezes prompt, display order, option labels, marks, instructions and relevant policy into a version. Correctness, expected answer, rubric and private marking notes are stored separately. Learner reads use an explicit learner-safe projection or server response DTO; never return a row and rely on the UI to hide answer-key fields. Published snapshots are immutable. A correction creates a new version and follows an explicit attempt policy.

## 3. Authorization matrix

All authorization is checked on the server and reinforced by RLS. `authenticated` is not itself permission. Every read/write is scoped by the caller's active workspace membership and role.

| Resource/action | Owner/admin | Teacher | Learner |
|---|---|---|---|
| Workspace settings and member roles | Manage | No | No |
| Classes and class membership | Manage | Manage assigned classes | Read joined classes; join by valid invitation |
| Source questions and answer keys | Manage | CRUD own/authorized workspace questions | No |
| Assessment drafts | Manage | CRUD authorized drafts | No |
| Publish/schedule/close | Manage | Authorized assessment only | No |
| Published learner-safe assessment | Read | Read | Read only when enrolled and eligible |
| Start/save/submit attempt | No learner attempt impersonation | No learner attempt impersonation | Own eligible attempt only |
| All attempts and answers | Authorized support workflow only, audited | Assigned assessment/class only | Own attempt only |
| Grade and review | Manage/override with audit | Assigned submissions | No |
| Released results | Manage | Assigned assessment/class | Own released result only |
| Audit trail | Workspace scoped | Limited operational events | No |

Additional rules:
- A user's role is read from trusted membership rows, not `raw_user_meta_data`, request JSON or local storage.
- Membership revocation takes effect on the next server authorization check; sensitive actions also validate the active membership in the transaction.
- No direct client insert/update to lifecycle, grade, answer-key, release or audit tables.
- Service-role/secret keys are server-only and must never be prefixed with `NEXT_PUBLIC_`.
- Use narrow server operations for privileged transitions; do not add broad `SECURITY DEFINER` functions to bypass RLS.

## 4. Server operation contracts

Implement as typed server actions or route handlers behind a server-side service layer. Names below are logical contracts, not existing endpoints.

| Operation | Input | Server responsibility | Result |
|---|---|---|---|
| createWorkspace | name | Authenticate, validate, create owner membership atomically | workspace ID |
| createClass | workspaceId, name | Verify teacher/admin membership | class ID |
| createJoinInvitation | classId, expiry, maxUses | Verify teacher; generate high-entropy one-time/limited-use token; store only token hash | invitation URL/token |
| joinClass | invitation token | Hash/lookup, check expiry/use limit, create membership atomically | enrollment |
| saveQuestionDraft | question DTO | Validate type, options and answer key; authorize owner/teacher | question ID + revision |
| publishAssessment | assessment ID, draft revision, schedule | Validate full draft; snapshot immutable learner content and private key separately; write audit event | published version ID |
| startAttempt | published version ID | Check enrollment, schedule, attempt policy and server time; create attempt idempotently | attempt ID, server deadline, learner-safe items |
| saveAnswer | attempt ID, item ID, answer, revision, idempotency key | Verify ownership/state/deadline/item membership; validate payload; atomically upsert canonical revision | saved revision + server timestamp |
| submitAttempt | attempt ID, idempotency key | Lock attempt; enforce server deadline/policy; finalize answers; calculate receipt; enqueue/perform objective grading | durable receipt |
| gradeResponse | attempt/answer ID, score, feedback, revision | Verify teacher assignment; validate score; preserve grade history; audit | grade revision |
| releaseResults | assessment/attempt scope | Verify teacher; ensure grading state; record release atomically | release timestamp |
| getLearnerResult | attempt ID | Verify caller owns attempt and release exists | released score/feedback only |

Never accept a client-supplied `user_id`, `role`, `workspace_id` as proof of access, final score, start time, deadline, submission time or released status.

## 5. Transaction and reliability rules

- Start-attempt, answer-save, submit, grade and release transitions are transactional.
- Submission is idempotent: repeated requests with the same key return the original receipt and do not duplicate grades/events.
- Answer saves use unique (attempt,item) and a revision check. A stale write returns a conflict and the canonical server revision.
- Server time determines eligibility and deadline. Client timers are display-only.
- A successful save response means the answer is durably committed. UI must distinguish Saving, Saved, Offline and Retry needed.
- Reconnect loads server state first, then reconciles pending local edits without silently overwriting a newer server revision.
- Realtime may notify clients of state changes, but the database is the source of truth. Realtime delivery is not proof of a successful write.
- Submission receipt includes attempt ID, immutable version ID, server submission timestamp and a stable receipt identifier. Do not expose internal answer keys or grading metadata.
- Rate-limit sign-in, invitation redemption and high-impact writes. Do not log answer text, invitation tokens, access tokens or secret values.

## 6. RLS and database verification

Enable RLS on every table exposed through the Data API. Prefer private schemas for internal answer keys and audit internals where appropriate. Grant only required table/function privileges; RLS does not replace SQL grants.

Policy design must cover:
- Active workspace membership for every tenant read.
- Role + ownership/assignment for teacher writes.
- Learner enrollment for published learner-safe assessment reads.
- Attempt ownership for learner attempt/answer reads and writes.
- Released-only result reads.
- No learner access to source question answer keys, private assessment keys, grade drafts or unreleased results.
- No direct client mutation of assessment versions, attempt lifecycle, grades, result releases or audit events.

Do not assume a generic helper function or `TO authenticated` is sufficient. If membership helper functions are used, keep them narrowly scoped, schema-qualified and tested; do not make them privileged merely to make a policy pass. Avoid RLS recursion by choosing and testing a clear membership lookup strategy.

After schema creation:
1. Inspect grants and RLS state for every table in exposed schemas.
2. Run Supabase security/performance/health issue checks and remediate findings.
3. Generate database types from the actual project.
4. Test as anon, teacher A, teacher B in another workspace, learner A, learner B, revoked member and workspace owner.
5. Verify that learner API responses contain no correctness fields, keys, unreleased grades or another learner's records.
6. Verify that direct REST calls cannot bypass server operation contracts.

## 7. Required automated tests

### Authorization and isolation
- Anonymous user cannot read private workspace data.
- Teacher A cannot read/update workspace B, class B, questions B, assessment B or submissions B.
- Learner cannot enumerate classes, roster, attempts or other learners' work.
- Learner cannot query answer-key or unreleased grade data directly.
- Revoked membership loses access on the next request.
- Client-supplied workspace/user/role changes do not elevate privilege.
- Cross-workspace foreign-key combinations fail.

### Assessment and attempts
- Publishing creates an immutable version; later draft edits do not alter it.
- Learner-safe payload omits correctness, answer keys and private notes.
- Learner cannot start before opening, after closing, without enrollment or beyond attempt limit.
- Changing device clock does not change server deadline.
- Duplicate start/save/submit requests are idempotent.
- Stale answer revision is rejected without data loss.
- Refresh/reconnect restores last acknowledged answer.
- Late submission and expiry follow the configured policy.
- Submitted attempts cannot be edited by the learner.
- Objective grading is deterministic and bounded by max marks.

### Review and release
- Only assigned teacher/authorized admin can grade.
- Grade must be within allowed range; grade revisions remain auditable.
- Learner cannot see draft feedback or grades before release.
- Release is explicit and idempotent.
- Learner can see only their own released result.

### Experience and operations
- Full teacher → learner → teacher → learner flow passes at mobile and desktop viewports.
- Keyboard-only path works for authoring, attempting and grading.
- Empty, loading, error, offline, expired, conflict and permission-denied states are covered.
- No secrets or learner answer content appear in logs.
- Backup/restore and data export/deletion procedures are documented before pilot.

## 8. Implementation sequence after infrastructure is ready

1. Verify the organization name is exactly **Hamja Labs** and project isolation.
2. Obtain and explicitly approve any non-zero project cost quote.
3. Create the dedicated Mumbai project and wait for `ACTIVE_HEALTHY`.
4. Read current Supabase changelog/docs; generate migration files with the installed Supabase CLI; review SQL before applying.
5. Create schema, constraints, indexes, grants, RLS and seed only synthetic fixtures.
6. Run database issue checks, generated types and adversarial policy tests.
7. Add pinned `@supabase/supabase-js` and `@supabase/ssr` dependencies with lockfile; implement server/browser client boundaries and auth.
8. Implement workspace/class vertical slice, then author/publish, then learner attempts, then review/release.
9. Replace localStorage persistence only after server workflows pass; provide a one-time, user-controlled local draft export/import path rather than silently uploading local data.
10. Run CI and full browser/integration tests; fix failures and rerun before marking the milestone complete.

## 9. Definition of done

The backend milestone is not done because a project exists or tables are visible. It is done only when the complete vertical slice works against the dedicated project, RLS/adversarial tests prove tenant and answer-key isolation, submissions survive refresh/retry, grades and releases are auditable, mobile and keyboard workflows pass, and the exact PR head has green CI. The PR remains draft until the product acceptance gates are met and the user explicitly approves any merge.
