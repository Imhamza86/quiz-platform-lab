# Implementation status

**Working label:** Assessment Workspace (temporary descriptor, not a final product name)  
**Milestone:** Foundation UI prototype  
**Status:** Source scaffold committed; GitHub Actions typecheck, lint and production build all pass on commit `60dd763`. A Vercel preview deployment is READY from commit `60dd763`.

## What exists in this milestone

- Next.js App Router + TypeScript foundation.
- Responsive educator workspace overview with clearly labelled illustrative/sample data.
- Assessment list search and status filters (client-side prototype behavior).
- Two-step assessment authoring: details form plus a multiple-choice question builder with option editing, correct-answer selection, marks, add/remove controls and local validation.
- Temporary draft transfer and saving in browser session storage only; no backend persistence.
- Accessible labels, keyboard focus states, reduced-motion handling and mobile layouts.
- GitHub Actions workflow for typecheck, lint, production build and Playwright browser smoke tests; full pipeline validation is pending for the latest authoring-flow changes.
- Editable Figma desktop screens for the workspace overview and assessment-authoring form ([design file](https://www.figma.com/design/uet4R6tzL8ZrVpeKeu3j52); [design notes](design/FIGMA-DESIGN.md)).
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

Do not describe the application as build-verified until the GitHub Actions workflow reports success. A Vercel project is linked to this repository. The implementation branch has a READY preview deployment: https://assessment-workspace-46q9k6all-imhamza86.vercel.app. Deployment Protection (Vercel team sign-in) remains enabled. No production deployment has been made.
