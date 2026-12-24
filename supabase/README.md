# Supabase integration plan

**Parent organization:** Hamja Labs (chosen; rename still requires one owner-side dashboard action).  
**Dedicated project:** Assessment Workspace (working project label; product brand remains undecided).  
**Status:** Not provisioned. No database changes have been made.

## Account inventory and protection boundary

The connected Supabase account currently exposes one organization named **Attendly** and one healthy project named **Attendly**. The existing organization and project are unrelated to this product and must remain untouched.

The intended structure is:

- **Hamja Labs** — umbrella organization for independent future products.
  - **Assessment Workspace** — this product's isolated Supabase project.
- **Attendly** — existing organization/project, unchanged.

The connected Supabase integration can list organizations, inspect projects, create projects and manage databases, but it does not expose an organization-rename action. The organization currently still reports the name **Attendly**. Do not create the new project there: the user explicitly wants the new project under the renamed Hamja Labs organization.

**Required owner action:** In the Supabase Dashboard, rename the current organization to **Hamja Labs**. Then return here and confirm the rename is complete. We will verify the organization name before provisioning anything. Do not share passwords, access tokens or secret keys in chat.

Project creation may incur a charge. The Supabase integration will quote the cost before creation; any non-zero amount must be explicitly approved before provisioning.

## Project provisioning decision

- Project name: `assessment-workspace` (working infrastructure name).
- Initial region: `ap-south-1` (Mumbai), chosen for the initial India-based development/pilot context.
- Organization: the existing organization after its name is verified as **Hamja Labs**.
- The project must be independent of Attendly: no transfer, migration, shared database, copied data or shared credentials.

Wait until Supabase reports the new project as `ACTIVE_HEALTHY` before running migrations or database operations.

## Proposed first database milestone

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
- Never expose a Supabase service-role or secret key to the browser.
- Add cross-workspace negative tests before any learner data is used.

## Integration order

1. User renames the existing organization to **Hamja Labs** in Supabase Dashboard.
2. Verify the renamed organization through the connected account.
3. Obtain the project-creation cost quote and secure any required approval.
4. Create the isolated `assessment-workspace` project in Mumbai.
5. Wait for `ACTIVE_HEALTHY`.
6. Create and review migration files, apply migrations, and verify the schema.
7. Generate typed database definitions.
8. Add server-side Supabase clients and authentication.
9. Implement workspace creation and membership policies.
10. Add integration tests for RLS and cross-tenant isolation.

No migrations, credentials or learner data are currently present in this repository. The current browser-only draft builder is a prototype and is not connected to Supabase.
