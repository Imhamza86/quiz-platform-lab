# Implementation recommendation

## Decision

Continue with the current modular Next.js application and the isolated Supabase project. Do not split into microservices, add AI inference or expand the dashboard with more demo widgets yet.

The dedicated Supabase project exists in Hamja Labs, in Mumbai, and is healthy. The initial 18-table schema, RLS policies, explicit grants and foreign-key indexes are applied. Transactional RLS smoke assertions passed. Supabase SSR clients, account forms, session refresh and workspace bootstrap routes are implemented; Vercel Preview/Development environment variables are configured. The immediate blocker is the Supabase Auth redirect allowlist and live onboarding verification.

## Next vertical slice

Complete this one path before adding secondary features:

1. **Auth verification:** add the implementation preview and localhost callback URLs to Supabase Auth, then test email signup, confirmation, sign-in and sign-out.
2. **Workspace verification:** create a real workspace through the SECURITY INVOKER RPC and verify membership/session behavior in the preview.
3. **Class enrollment:** add audited invitation redemption and class membership operations with cross-tenant negative tests.
4. **Authoring persistence:** connect the question bank and assessment drafts, with server validation and teacher-only answer keys.
5. **Publication:** create immutable version snapshots and learner-safe read DTOs.
6. **Learner delivery:** enforce enrollment, server-authoritative start/deadline, attempt creation, answer saves and reconnect recovery.
7. **Submission:** implement idempotent finalization, durable receipt and objective grading.
8. **Review:** add the teacher review queue, grade history and explicit result release.
9. **Verification:** run the complete teacher → learner → teacher → learner flow at mobile and desktop sizes, with keyboard and adversarial security checks.

## Why this order

- Auth and tenant boundaries are prerequisites for every other workflow.
- The database already separates answer keys from learner-safe published content; preserve that boundary in all server responses.
- The existing prototype has useful authoring UI, but moving local data to a database before authorization and lifecycle operations are correct would create avoidable risk.
- Real submissions and grades are the source for meaningful analytics. Do not build analytics from invented metrics.
- AI is optional. The product should first prove that normal assessment creation, delivery and review are reliable.

## Current infrastructure facts

- Supabase project: assessment-workspace.
- Project reference: mlmhpixjsykfymsvpkdd.
- Region: ap-south-1.
- Migrations 20261225092537 and 20261225092725 are applied.
- RLS is enabled on all 18 application tables.
- Transactional smoke assertions passed for workspace isolation, roster privacy, invoker-based workspace creation and restricted learner privileges.
- Vercel preview environment variables are configured and the current deployment is READY, but preview access requires team SSO.
- The Auth redirect allowlist still requires the implementation preview and localhost URLs.
- The Next.js application does not yet persist question drafts, assessments, sessions, attempts, answers or grades.

## Release gates

Do not call the product production-ready until:
- Auth signup, confirmation, sign-in, sign-out and session revocation work.
- Workspace and class membership policies pass cross-tenant negative tests.
- Published learner payloads contain no answer keys or private grading metadata.
- Attempt deadlines are server-authoritative; answer saves survive refresh and reconnect.
- Submission is idempotent and produces a durable receipt.
- Grades are auditable and learner results are hidden until explicitly released.
- Mobile, keyboard, accessibility, privacy, backup/restore and operational checks pass.
- CI and the exact PR head are green.
