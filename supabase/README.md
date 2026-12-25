# Supabase environment

**Organization:** Hamja Labs  
**Project:** `assessment-workspace`  
**Project reference:** `mlmhpixjsykfymsvpkdd`  
**Region:** `ap-south-1` (Mumbai)  
**Database:** PostgreSQL 17  
**Status:** `ACTIVE_HEALTHY` — provisioned 2026-12-25.

[Open the dedicated project](https://supabase.com/dashboard/project/mlmhpixjsykfymsvpkdd)

## Isolation boundary

This project is dedicated to the Assessment Workspace Lab. The separate existing Attendly project is not used by this application and must remain untouched. Do not transfer data, reuse credentials or share databases between the projects.

The project creation quote returned **$0/month** at provisioning. This is not a guarantee that future usage, paid plan upgrades, storage, egress or optional services will never incur charges. Review current usage and billing before a pilot.

## Current state

- Project is created and reports `ACTIVE_HEALTHY`.
- API URL and a publishable client key are available from the project settings.
- No database schema has been applied.
- No migrations have been committed.
- No authentication provider or redirect URLs have been configured.
- The Next.js application is not yet connected to this project.
- No learner or production data exists here.

Do not commit publishable keys, secret keys, service-role keys, database passwords or access tokens. The publishable key may be used by the browser when the integration is implemented; secret/service-role credentials must remain server-side only.

## Project configuration

The application uses these environment variables:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Use the dedicated project URL and publishable key in local/deployment environment settings. These are public client values; never put a secret/service-role key in a `NEXT_PUBLIC_*` variable. Keep `.env.local` out of Git.

## Migration and schema workflow

Before adding schema:
1. Pin and inspect the Supabase CLI version; CLI v3 changed local/remote defaults, so never assume a command targets the intended database.
2. Initialize Supabase configuration and create migration files with `supabase migration new`.
3. Review generated SQL as source code before applying it.
4. Apply migrations to this project only.
5. Verify migration history, tables, grants, RLS policies and constraints.
6. Generate TypeScript types from the actual database.
7. Run security/performance/health checks and adversarial RLS tests.

Do not use the Attendly project as a staging database or fallback.

## First schema milestone

- Profiles linked to Auth users.
- Workspaces and workspace memberships (owner/admin/teacher/learner).
- Classes and class memberships.
- Teacher-authored questions and options.
- Assessments and immutable published versions.
- Learner-safe item snapshots separated from private answer keys.
- Assessment sessions and eligibility policies.
- Attempts and versioned answer records.
- Grades, grade history and explicit result releases.
- Append-only audit events.

See [the implementation contract](IMPLEMENTATION-CONTRACT.md) for invariants, role permissions, server operation contracts, transaction/idempotency rules and adversarial tests.

## Security baseline

- Enable RLS on every browser-accessible table.
- Use explicit grants and narrow policies; authentication alone is not authorization.
- Check active workspace membership and role on every protected operation.
- Do not trust client-supplied user IDs, role claims or workspace IDs.
- Keep answer keys, unreleased grades and audit internals out of learner-facing APIs.
- Make published versions immutable.
- Enforce deadlines and submission state on the server.
- Keep service-role/secret keys out of the browser and Git.
- Test as anonymous, owner, teacher, cross-workspace teacher, learner, revoked member and another learner.
- Run project security/performance/health checks after schema changes.

## Immediate next step

Establish the reproducible CLI migration workflow and apply the baseline schema to this dedicated project only. Then verify RLS before integrating application routes or moving any browser-local draft data.
