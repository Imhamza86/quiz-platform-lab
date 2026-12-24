# Implementation status

**Working label:** Assessment Workspace (temporary descriptor, not a final product name)  
**Milestone:** Foundation UI prototype  
**Status:** Source scaffold committed to the implementation branch; CI validation pending.

## What exists in this milestone

- Next.js App Router + TypeScript foundation.
- Responsive educator workspace overview with clearly labelled illustrative/sample data.
- Assessment list search and status filters (client-side prototype behavior).
- Initial assessment-details form with client-side validation.
- Accessible labels, keyboard focus states, reduced-motion handling and mobile layouts.
- GitHub Actions workflow for typecheck, lint and production build.
- Environment-variable template with no credentials.

## Explicitly not connected

- Authentication, organisation/workspace membership and role permissions.
- Supabase database, migrations, Row Level Security or file storage.
- Durable assessment/question persistence.
- Learner-facing delivery, attempt autosave and submission receipts.
- Grading, feedback release, reporting and analytics.
- AI services or external notifications.

The dashboard records are illustrative and must never be interpreted as real learners, real assessment activity or product analytics. The assessment form validates fields in the browser but does not save a draft.

## Infrastructure decisions

- GitHub remains the source of truth.
- Vercel is the preferred deployment target for this Next.js app, after a successful CI build and project linking.
- Netlify has no existing site for this repository; a second hosting target is not needed for the first milestone.
- The only visible Supabase project in the connected account is Attendly, which is treated as unrelated and left untouched. A dedicated project must be provisioned before database/auth work begins.

## Validation status

Do not describe the application as build-verified until the GitHub Actions workflow reports success. No production deployment is made by this milestone.
