# Proposed Architecture

Status: recommended starting point; validate during implementation.
Approach: modular monolith first. Do not introduce microservices for an unproven MVP.

## Recommended stack

| Layer | Recommendation | Reason |
|---|---|---|
| Web | Next.js App Router + TypeScript | Routing and server-side capabilities |
| UI | Tailwind CSS + accessible component primitives | Responsive consistency |
| Forms | React Hook Form + Zod | Client/server validation |
| Database | Supabase Postgres | Managed relational storage and migrations |
| Authentication | Supabase Auth | Managed identity; membership remains application data |
| Realtime | Supabase Realtime when justified | Timely session updates, not a replacement for durable writes |
| Storage | Supabase Storage | Optional private attachments |
| Server logic | Next.js server actions and route handlers | Privileged work remains server-side |
| Tests | Vitest, React Testing Library, Playwright | Unit, component and end-to-end coverage |
| Hosting | Vercel | Next.js deployment and previews |
| Quality | ESLint, strict TypeScript and CI | Regression prevention |

Do not add a vector database, queue platform, microservices, complex state library or AI agent framework without a demonstrated need.

## System context

Teacher and learner browsers use the web application. The application uses authentication, a server-side application layer, Postgres and private object storage. An optional AI provider adapter is called only server-side. Audit/domain events are persisted. Realtime channels notify clients, while Postgres remains the source of truth.

The browser is untrusted. It must never decide final grades, permissions, assessment deadlines or submission validity.

## Domain modules

- Identity and workspace membership
- Classes and enrollment
- Question bank
- Assessment authoring and versioning
- Assessment availability and session lifecycle
- Learner attempts and answer persistence
- Grading and rubrics
- Feedback and result release
- Analytics and reporting
- Audit events
- AI assistance adapter, later

Use explicit service functions and typed contracts. Keep database access behind server-side repositories/services rather than scattering queries through UI components.

## Initial data model

Core tables:
- profiles: minimum necessary user profile fields.
- workspaces: tenant identity and settings.
- workspace_members: user, workspace, role and membership state.
- classes: workspace-owned classes.
- class_members: learner membership and status.
- questions: owner, type, prompt, tags, status and version metadata.
- question_options: options for multiple-choice questions.
- assessments: workspace/class, title, instructions, availability, duration and status.
- assessment_versions: immutable published snapshots.
- assessment_items: question references, order and marks in a version.
- attempts: learner, assessment version, start/end, status and server timestamps.
- answers: attempt, item, answer payload, save version and timestamps.
- rubrics: grading criteria and points.
- grades: answer/attempt, score, grader, feedback and revision.
- result_releases: assessment/attempt release state and timestamp.
- audit_events: actor, workspace, event type, target, timestamp and minimal metadata.

Use UUID primary keys, foreign keys, indexes and constraints. Avoid duplicating personal data. Store only what the product needs.

## Tenant isolation

- Every tenant-owned row has a workspace identifier directly or through a constrained parent relation.
- Enable and test Row Level Security for browser-accessible tables.
- Policies validate active membership and role.
- Never trust workspace ID, role or user ID from the browser without server authorization.
- Use privileged keys only inside trusted server code.
- Add negative tests proving one workspace cannot access another workspace's data.
- Support prompt role revocation and audit important administrative actions.

## Assessment lifecycle

Draft → Scheduled or Open → Closed → Reviewing → Results Released → Archived.
Scheduled assessments may be cancelled. Open assessments may be closed or cancelled by authorized teachers.

Attempt lifecycle:
Not Started → In Progress → Submitted or Expired → Graded → Released.
Abandoned attempts follow an explicit policy.

Published assessment versions should be immutable. Editing after publication creates a new version or uses an explicit correction workflow with audit history.

## Reliability design

- Server timestamps are authoritative for start, deadline and submission.
- Autosave writes include attempt ID, answer ID and idempotency/version value.
- Retrying the same save must not duplicate state.
- Client indicates Saved, Saving, Offline or Retry needed.
- Reconnect fetches authoritative state and reconciles pending changes.
- Submission is transactional and produces a durable receipt.
- Realtime is notification only; Postgres is source of truth.
- Rate-limit join-code attempts and sensitive write endpoints.

## AI provider boundary

Create a provider-agnostic server-side adapter. It accepts a narrow task schema, includes only teacher-authorized source material, returns structured draft output, validates output, records provider/model/version and trace ID, requires human approval and supports timeout, retry limits, rate limits and cost controls. API keys never reach the browser.

Do not send identifiable learner data to an AI provider unless required, permitted and covered by appropriate agreements/consent. MVP can ship without AI.

## Suggested repository layout

- src/app: auth, teacher, learner and API routes.
- src/components: UI primitives, forms and shared components.
- src/features: workspaces, classes, questions, assessments, attempts, grading and analytics.
- src/server: auth, database, services, policies and AI adapter.
- src/lib: validation, errors and configuration.
- src/types: shared types.
- supabase: migrations and seed data.
- tests: unit, integration and end-to-end.
- docs: product and architecture documentation.

Keep modules clear but avoid premature abstraction.

## Deployment environments

- Local development uses isolated test data.
- Preview uses a separate non-production Supabase project or isolated data.
- Production uses a separate project, restricted credentials and backups.
- Never copy production learner data into preview.
- Schema changes go through migrations.
- Secrets belong in deployment environment configuration, never Git.
- Protect production and verify rollback procedures.

## Mobile-first execution constraint

Documentation, review and small changes can be done from a phone. A production Next.js/Supabase app still needs real build, test and browser-debug cycles. Before substantial implementation, arrange a laptop/college machine or suitable cloud development environment. Do not pretend phone-only source editing replaces a full test environment.
