# Assessment Workspace Lab

[![Quality checks](https://github.com/Imhamza86/quiz-platform-lab/actions/workflows/ci.yml/badge.svg?branch=implementation%2Ffoundation)](https://github.com/Imhamza86/quiz-platform-lab/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Status](https://img.shields.io/badge/status-foundation%20prototype-7766A8)

**An educator-focused assessment workspace built around one dependable lifecycle: author, deliver, review and improve.**

This repository is the product, research and engineering lab for an original assessment experience. It began with a teardown of a supplied interactive teacher-dashboard reference. The goal is not to clone that interface; it is to build a more trustworthy, accessible and reliable product around the work teachers and learners actually need to do.

> **Current stage:** the educator-side prototype is implemented. A dedicated Supabase project in Mumbai now has an 18-table relational schema, RLS policies and security hardening. Typed Supabase SSR clients, account entry, email confirmation and workspace creation routes are implemented. Vercel preview environment variables are configured. The remaining immediate blocker is the Supabase Auth redirect allowlist and live onboarding verification. This is not a production-ready service.

---

## At a glance

| Area | Current state |
|---|---|
| Product direction | Teacher-first assessment lifecycle |
| Web foundation | Next.js App Router, React and TypeScript |
| Educator interface | Responsive interactive prototype |
| Authoring | MCQ and short-answer builder; browser-local persistence |
| Account foundation | Sign-in/sign-up UI, SSR session refresh and workspace bootstrap |
| Backend | Dedicated Supabase project; 18 tables, RLS and generated TypeScript types |
| Security verification | Transactional RLS smoke assertions passed; no current advisor security/performance findings |
| Automated validation | Typecheck, ESLint, production build and 11 Playwright tests |
| Deployment | Vercel preview is ready but protected by team SSO; no public production release |
| Product identity | Working title only; final name undecided |

**Design reference:** [Editable Figma workspace](https://www.figma.com/design/uet4R6tzL8ZrVpeKeu3j52) · **Implementation:** [Draft pull request #1](https://github.com/Imhamza86/quiz-platform-lab/pull/1)

## The product thesis

Assessment software should do more than collect answers. It should help educators create meaningful assessments, deliver them reliably, review work fairly and turn evidence into useful feedback.

**The product lifecycle:** Author → Deliver → Review → Feedback → Improve.

### Who it serves

- **Educators:** create and reuse questions, publish assessments, manage sessions, review submissions and identify learning needs.
- **Learners:** understand the rules, complete assessments accessibly, trust that answers are saved, recover after interruptions and receive meaningful feedback.
- **Workspace owners:** manage membership, roles and data boundaries without unnecessary exposure to learner information.

## What exists today

### Educator workspace prototype

- Animated, responsive dashboard with assessment activity, score distribution, learner highlights and teaching suggestions. Demo metrics and learner identities are explicitly illustrative.
- Customizable dashboard widgets with desktop drag/reorder, keyboard controls, visibility settings and browser-local persistence.
- Assessment details and question authoring for multiple-choice and short-answer questions.
- Editable prompts and options, correct-answer selection, marks, duplication, reordering, removal and validation.
- Browser-local assessment saving, searchable assessment library, detail view and private author preview.
- Question bank aggregated from locally saved assessments, with search/type filters and answer-key preview.
- Session planning using saved assessments, date/time, duration and learner instructions.
- Honest empty states for review and insights: no fabricated submissions, grades or learner analytics.
- Responsive mobile navigation.

### Account and workspace foundation

- Sign-in and registration forms with server-side validation.
- Typed Supabase browser/server clients using the SSR package.
- Next.js 16 session-refresh proxy and cookie handling.
- Email confirmation callback with OTP-type validation and same-origin redirect protection.
- Workspace selector and workspace creation through a SECURITY INVOKER database function.
- Public-schema TypeScript types generated from the live database.
- Dedicated project URL and publishable key configured in Vercel Preview and Development environments.
- Supabase Auth still needs the exact preview and localhost redirect URLs allowlisted. Live email confirmation and real-user onboarding have not yet been verified.

## What is not implemented yet

- Class invitations, enrollment and teacher assignment workflows.
- Persistent question-bank and assessment-draft authoring in the application.
- Assessment publishing operations and immutable learner-safe delivery payloads.
- Learner-facing assessment delivery, server-authoritative timed attempts, answer autosave/recovery and submission receipts.
- Objective grading, teacher review, grade history and controlled result release.
- Real analytics, AI inference or automated integrity decisions.

The existing dashboard authoring and session-planning features still use browser local storage. The account/workspace foundation is connected to the dedicated backend, but the assessment lifecycle is not yet persisted there.

## What we learned from the reference

The supplied HTML is a useful interaction study, not a production architecture. Its strongest idea is the unified teacher workspace across overview, exam creation and live sessions. Its apparent live metrics, AI suggestions, camera tile, warnings and student records are local demo behavior rather than evidence of a functioning backend.

The resulting product decisions:

1. Preserve the coherent teacher workflow; create an original visual identity and implementation.
2. Treat every displayed metric as a claim that needs a real source and definition.
3. Make the learner's saved/submitted state explicit and recoverable.
4. Let the server control permissions, deadlines, grades and submission state.
5. Keep answer keys out of learner-facing data.
6. Keep teachers accountable for grading and feedback decisions.
7. Do not build covert surveillance or automated cheating verdicts.
8. Ship one complete, reliable lifecycle before adding advanced features.

The detailed evidence and limitations are in the [reference teardown](research/REFERENCE-TEARDOWN.md) and [research learnings](research/LEARNINGS.md).

## Architecture direction

The intended first release is a **modular monolith**, not a premature microservice system.

- Teacher and learner browsers use the Next.js application.
- Supabase Auth establishes identity; the server verifies sessions.
- PostgreSQL is the source of truth for memberships, assessments, attempts and grades.
- Private answer keys are stored separately from learner-safe published items.
- Realtime is notification, not proof that a write succeeded.
- The browser is untrusted: it cannot decide a user's role, final grade, attempt deadline or submission validity.

The intended stack and boundaries are documented in [Architecture](planning/ARCHITECTURE.md). The concrete data model, role matrix, server operation contracts, RLS rules and adversarial tests are in the [backend implementation contract](supabase/IMPLEMENTATION-CONTRACT.md).

## Infrastructure

A dedicated project has been provisioned under **Hamja Labs**:

| Property | Value |
|---|---|
| Project | assessment-workspace |
| Region | Mumbai (ap-south-1) |
| Project reference | mlmhpixjsykfymsvpkdd |
| Database | PostgreSQL 17 |
| Provisioning status | ACTIVE_HEALTHY |
| Applied migrations | 20261225092537, 20261225092725 |
| RLS | Enabled on all 18 application tables |
| Advisor checks | No current security/performance findings; informational unused-index notices remain on the empty database |
| Project creation quote | $0/month at provisioning |

[Open the Supabase project](https://supabase.com/dashboard/project/mlmhpixjsykfymsvpkdd)

The separate existing Attendly project has not been used or modified. The Vercel implementation preview is [available here](https://assessment-workspace-lab-git-implementation-fo-6e0717-imhamza86.vercel.app), but it is protected by team SSO. The project creation quote is not a lifetime cost guarantee; future usage or optional services may incur costs.

## Key documents

| Document | Why it matters |
|---|---|
| [Product brief](planning/PRODUCT-BRIEF.md) | Users, jobs, MVP scope and acceptance criteria |
| [Product opportunity](research/PRODUCT-OPPORTUNITY.md) | Problem, differentiation, scope and success measures to validate |
| [Reference teardown](research/REFERENCE-TEARDOWN.md) | What the source actually does, its limitations and what not to copy |
| [Research learnings](research/LEARNINGS.md) | Evidence-to-decision summary |
| [Architecture](planning/ARCHITECTURE.md) | Proposed stack, modules, data boundaries and reliability |
| [Execution roadmap](planning/ROADMAP.md) | Outcome-based phases and exit gates |
| [Recommendation](planning/RECOMMENDATION.md) | The next build sequence and why |
| [Decision log](planning/DECISIONS.md) | Important choices and rationale |
| [Quality gates](planning/QUALITY-GATES.md) | Required verification before release |
| [Backend contract](supabase/IMPLEMENTATION-CONTRACT.md) | Data invariants, authorization, RLS and adversarial tests |
| [Generated database types](lib/supabase/database.types.ts) | TypeScript contract generated from the live public schema |
| [Security verification](supabase/SECURITY-VERIFICATION.md) | Applied migrations, advisor results and RLS test evidence |
| [Supabase setup](supabase/README.md) | Dedicated infrastructure and migration status |
| [Implementation status](IMPLEMENTATION-STATUS.md) | What is actually built and what remains |
| [Figma design notes](design/FIGMA-DESIGN.md) | Editable interface design reference |

## Run locally

Requirements: Node.js compatible with the pinned Next.js version and npm.

1. Clone the repository.
2. Run **npm ci**.
3. Run **npm run dev**.
4. Open localhost on port 3000.

The dashboard prototype still renders without backend configuration. Account and workspace routes require the dedicated project's URL and publishable key. Copy [.env.example](.env.example) to .env.local and fill the values from the [dedicated project settings](https://supabase.com/dashboard/project/mlmhpixjsykfymsvpkdd). Never put a service-role or secret key in a NEXT_PUBLIC variable or commit credentials.

## Quality checks

Run **npm run typecheck**, **npm run lint**, **npm run build**, then **npx playwright install chromium** and **npm run test:e2e**.

The current CI workflow runs typecheck, lint, production build and 11 Playwright browser tests. Database RLS assertions are recorded in [the security verification](supabase/SECURITY-VERIFICATION.md) and reproducible in [the transactional smoke test](supabase/tests/rls_smoke.sql).

Passing prototype tests do not imply full backend or production readiness. Real Auth, invitation, learner delivery, submission and grading workflows need their own integration and adversarial test suites.

## Recommended execution order

1. Add the implementation preview and localhost callback URLs to the dedicated Supabase Auth redirect allowlist.
2. Verify real account signup, email confirmation, password sign-in/sign-out and workspace creation in the preview.
3. Add repeatable Auth/workspace integration tests and schema-drift checks to CI.
4. Implement class invitations/enrollment with cross-tenant negative tests.
5. Replace local question/assessment persistence with server-backed drafts and validation.
6. Publish immutable assessment snapshots with separate private answer keys.
7. Implement learner delivery, server-authoritative timing, autosave and durable submissions.
8. Add objective grading, teacher review, grade history and explicit result release.
9. Build analytics from persisted evidence, then consider optional teacher-controlled AI assistance.
10. Complete security, accessibility, privacy, reliability and pilot acceptance.

The next product milestone is deliberately narrow: **a teacher creates a class, publishes an assessment, a learner completes and submits it, and the teacher reviews and releases the result — securely and reliably.**

## Product principles

- **Evidence over appearance:** never present sample data as live data.
- **Reliability over feature count:** a saved answer and submission receipt must mean something.
- **Privacy by design:** collect the minimum data needed and define retention.
- **Human accountability:** AI can assist; it does not silently publish, grade or accuse.
- **Accessible by default:** mobile, keyboard and assistive-technology paths are core workflows.
- **Security at the data boundary:** authorization is enforced server-side and with tested RLS.
- **Honest progress:** distinguish implemented, planned, simulated and unavailable behavior.

## Project status and contribution

This repository is actively being developed on implementation/foundation. [PR #1](https://github.com/Imhamza86/quiz-platform-lab/pull/1) is intentionally a draft. It must not be merged or presented as production-ready until the full lifecycle and security gates pass.

Issues and focused pull requests are welcome. Please include the problem, expected behavior, verification performed and any relevant accessibility or privacy impact. Do not submit real learner data, credentials or private assessment content.

---

*Working title: Assessment Workspace. Final product name and public brand are intentionally undecided until user validation and naming checks are complete.*
