# Implementation status

**Working label:** Assessment Workspace (temporary descriptor, not a final product name)  
**Milestone:** Foundation UI prototype  
**Status:** GitHub Actions typecheck, lint, production build and Playwright browser tests all pass on commit `c1fc168`. A Vercel preview deployment is READY from application commit `52811bf`.

## What exists in this milestone

- Next.js App Router + TypeScript foundation.
- Responsive educator workspace overview with clearly labelled illustrative/sample data.
- Assessment list search and status filters (client-side prototype behavior).
- Two-step assessment authoring: details form plus a question builder supporting multiple-choice and short-answer items, option editing, correct-answer selection, marks, add/remove controls and local validation.
- Temporary draft transfer and saving in browser session storage only; no backend persistence.
- Accessible labels, keyboard focus states, reduced-motion handling and mobile layouts.
- GitHub Actions typecheck, lint, production build and Playwright browser smoke tests all pass on commit `52811bf`.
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
- Vercel is the linked deployment target for this Next.js app. The current protected preview is ready; production remains undeployed.
- Netlify has no existing site for this repository; a second hosting target is not needed for the first milestone.
- The only visible Supabase project in the connected account is Attendly, which is treated as unrelated and left untouched. A dedicated project must be provisioned before database/auth work begins. See [the Supabase integration plan](supabase/README.md).

## Validation status

The current implementation commit has passed GitHub Actions typecheck, lint, production build and Playwright browser smoke tests. The app code is deployed to a READY Vercel preview: https://assessment-workspace-g5qes0k53-imhamza86.vercel.app. Deployment Protection (Vercel team sign-in) remains enabled. The preview contains the same application source as commit `52811bf`; later changes are documentation-only. No production deployment has been made.
