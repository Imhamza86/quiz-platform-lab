# Implementation status

**Working label:** Assessment Workspace (temporary descriptor, not a final product name)  
**Milestone:** Foundation UI prototype  
**Status:** Foundation UI prototype implemented. CI passed on the previous application/documentation revision; the latest documentation commit is awaiting its own CI result. A protected Vercel preview is READY.

## What exists in this milestone

- Next.js App Router + TypeScript foundation.
- Responsive educator workspace overview with clearly labelled illustrative/sample data.
- Assessment list search and status filters (client-side prototype behavior).
- Two-step assessment authoring: details form plus a question builder supporting multiple-choice and short-answer items, option editing, correct-answer selection, marks, add/remove controls and local validation.
- Temporary draft transfer and saving in browser session storage only; no backend persistence.
- Accessible labels, keyboard focus states, reduced-motion handling and mobile layouts.
- GitHub Actions typecheck, lint, production build and Playwright browser smoke tests all pass on commit `96cc46b`.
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

The last verified CI run passed on commit `bdbef761b5abe627cc01779b4ace515adf4a48bf`; the latest documentation-only commit should be checked separately before treating the branch head as validated. A READY protected Vercel preview was reported at https://assessment-workspace-lab-git-implementation-fo-6e0717-imhamza86.vercel.app. Deployment Protection (Vercel team sign-in) remains enabled. The preview reflects the application source, not later documentation-only updates. No production deployment has been made.
