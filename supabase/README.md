# Supabase setup

This repository uses one isolated Supabase project for Assessment Workspace. The existing Attendly project is unrelated and must remain untouched.

## Dedicated project

| Property | Value |
|---|---|
| Organization | Hamja Labs |
| Project | assessment-workspace |
| Project reference | mlmhpixjsykfymsvpkdd |
| Region | ap-south-1 (Mumbai) |
| Database | PostgreSQL 17 |
| Status | ACTIVE_HEALTHY |

[Open the dedicated Supabase project](https://supabase.com/dashboard/project/mlmhpixjsykfymsvpkdd)

The project creation quote was $0/month at provisioning. This is not a guarantee that future usage, paid plan upgrades, storage, egress or optional services will never incur charges.

## Current implementation state

- Two migrations are applied and committed under supabase/migrations.
- All 18 application tables have RLS enabled, including the private answer-key table.
- Tenant/role policies, explicit grants, invoker-based workspace creation and covering foreign-key indexes are in place.
- Public-schema TypeScript definitions are generated at lib/supabase/database.types.ts.
- Supabase SSR browser/server clients, session-refresh proxy, sign-in/sign-up routes and workspace bootstrap are implemented.
- Vercel Preview and Development environment variables are configured for the dedicated project.
- Supabase Auth redirect allowlist still needs the implementation preview and localhost callback URLs.
- Live email confirmation and real-user onboarding have not yet been verified.
- No real learner or production data exists here.

## Applied schema migrations

| Version | Migration | Scope |
|---|---|---|
| 20261225092537 | initial_assessment_workspace | 18-table domain model, private answer-key storage, RLS, explicit grants and authorization helpers |
| 20261225092725 | security_and_index_hardening | Invoker-based workspace creation, private audit trigger, class-roster privacy, explicit answer-key deny policy and covering FK indexes |

The exact migration files are tracked in this repository. See [the implementation contract](IMPLEMENTATION-CONTRACT.md) for invariants, role permissions, server operation contracts, transaction/idempotency rules and adversarial tests. See [security verification](SECURITY-VERIFICATION.md) for the test evidence and remaining limitations.

## Environment variables

Copy .env.example to .env.local and set:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
- NEXT_PUBLIC_SITE_URL (localhost for local development)

The Vercel implementation Preview and Development environments already have the dedicated project URL and publishable key configured. The preview site URL is branch-scoped.

The publishable key is intended for browser use and is not a secret. Never put a service-role or secret key in a NEXT_PUBLIC variable. Never commit .env.local.

## Auth redirect configuration required

In Supabase Dashboard → Authentication → URL Configuration:

- Set Site URL to the implementation preview URL.
- Add https://assessment-workspace-lab-git-implementation-fo-6e0717-imhamza86.vercel.app/** to Redirect URLs.
- Add http://localhost:3000/** to Redirect URLs.

The implementation preview is protected by Vercel team SSO. Sign in to the authorized Vercel account before opening it. Do not add a broad wildcard for every Vercel deployment.

## Migration workflow

For future schema changes:

1. Read the Supabase skill and current official docs.
2. Create a migration file using the pinned Supabase CLI.
3. Write and review SQL locally; do not change the existing Attendly project.
4. Apply only to project mlmhpixjsykfymsvpkdd.
5. Verify grants, RLS, foreign-key indexes and Supabase advisor findings.
6. Generate updated public-schema types and commit the migration and type changes together.
7. Run adversarial tests for owner, admin, teacher, learner and cross-workspace access.

Never use service-role credentials in the browser. Never expose private answer keys through a learner-facing view or DTO.

## Security and privacy boundary

- All 18 application tables have RLS enabled.
- Private answer keys live in a non-exposed schema with no authenticated table privileges.
- Workspace roles are read from trusted membership rows, not user-editable Auth metadata.
- Workspace creation runs as SECURITY INVOKER; RLS and column grants control both inserts.
- Learners can read only their own membership/attempt/result rows, subject to the published/released workflow.
- Client writes to attempts, answers, grades, releases and audit events are not granted directly.
- The transaction-based RLS smoke test is in tests/rls_smoke.sql; all synthetic test records are rolled back.

## Immediate next step

Complete the exact Auth redirect allowlist above, then verify account signup, email confirmation, password sign-in and workspace creation against this isolated project. Do not migrate browser-local assessment data until these flows and their security checks pass.
