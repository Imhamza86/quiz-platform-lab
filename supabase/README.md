# Supabase integration plan

**Status:** Not provisioned. No database changes have been made.

## Account inventory

The connected Supabase account currently exposes one organization named **Attendly** and one healthy project named **Attendly**. That project is treated as unrelated and must not be reused, modified or migrated for this product.

The Supabase project-creation action requires an explicit organization selection and may require cost confirmation. A dedicated project should be created only after the owning organization is confirmed.

## Proposed first database milestone

Use a dedicated Supabase project in the region closest to the initial pilot audience. If the first pilot is India-based, ap-south-1 (Mumbai) is the initial region candidate.

The first migration should establish:

- Profiles linked to Supabase Auth users.
- Workspaces and workspace memberships with owner, admin, teacher and learner roles.
- Classes and class memberships.
- Teacher-owned questions and answer options.
- Assessments, immutable published versions and ordered question snapshots.
- Learner attempts and answer records with version-consistent foreign keys.
- Teacher grades, deliberate result releases and audit events.

## Security requirements

- Enable RLS on every browser-accessible table.
- Enforce workspace and class membership in policies; do not trust client-supplied role or tenant IDs.
- Keep answer keys separate from learner-visible assessment snapshots.
- Keep published assessment versions immutable.
- Make server timestamps authoritative for availability, deadlines and submission.
- Restrict attempt lifecycle transitions and privileged writes to trusted server-side functions.
- Never expose a Supabase service-role key to the browser.
- Add cross-workspace negative tests before any learner data is used.

## Integration order

1. Confirm the organization and provision a dedicated project.
2. Wait until Supabase reports the project healthy.
3. Apply reviewed SQL migrations.
4. Generate typed database definitions.
5. Add server-side Supabase clients and authentication.
6. Implement workspace creation and membership policies.
7. Add integration tests for RLS and cross-tenant isolation.

No migrations, credentials or learner data are currently present in this repository. The current browser-only draft builder is a prototype and is not connected to Supabase.
