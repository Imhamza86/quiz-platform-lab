# Product direction — Assessment Workspace

## North star
Build a polished, dependable assessment workspace for educators: create thoughtful assessments, deliver them reliably, review work transparently, and turn evidence into useful feedback. It should feel like a modern product, not a school admin template.

## Experience principles
- **Clarity before density:** reveal the next useful action; keep complex workflows calm.
- **Motion with purpose:** spring-based layout movement, route/view entrance, hover/press feedback, chart reveals, loading skeletons and status transitions. Respect reduced motion.
- **Teacher agency:** AI assists and explains; educators approve, grade exceptions and release feedback.
- **Learner dignity:** no covert surveillance or automated misconduct judgments.
- **Truthful data:** demo fixtures are labelled; analytics only claim what the underlying data supports.
- **Mobile is a first-class surface:** responsive navigation, touch-safe controls, stacked workflows and accessible alternatives to drag gestures.

## Information architecture
1. Overview — customizable widget canvas, activity, upcoming sessions, review queue, class pulse, AI suggestions.
2. Assessments — searchable/filterable list, status lifecycle, duplicate/archive actions.
3. Author — metadata, objectives, sections, question bank, rich question editor, validation, preview and publish scheduling.
4. Live session — session status, progress, learner connection/submission state, time controls, announcements and safe exception handling.
5. Review — submissions queue, rubric/answer-level review, feedback draft, moderation and teacher-controlled release.
6. Learners & classes — roster, group membership, learner work history and privacy-aware progress.
7. Analytics — trends, question performance, distribution, cohort comparison and export, all derived from persisted data.
8. Settings — workspace, roles, preferences, accessibility and data controls.

## Visual system direction
A distinctive editorial workspace: warm neutral canvas, confident ink typography, soft rounded surfaces, restrained lime/lavender/coral accents, clear data visualization and generous spacing. Keep the reference's personality and friendly energy, but improve hierarchy, precision, consistency and accessibility. Avoid generic gradients, excessive glass effects and decoration without function.

## Motion system
Centralize tokens for fast feedback (120–180ms), standard transitions (220–320ms), layout/spring motion (420–600ms). Use the source's spring character as inspiration, tuned to avoid overshoot that harms usability. Animate entrances with subtle rise/fade; stagger only short, non-blocking lists; use spring layout transitions for widget rearrangement; animate progress and chart bars from zero; use a brief scale/colour response for actions. Support reduced motion globally.

## Delivery sequence
- Foundation correction: replace the generic overview with a source-informed shell, responsive widget canvas, motion tokens and full navigation.
- Core workflows: assessment authoring, live session and learner review, with functional local fixtures before backend integration.
- Persistence and security: dedicated backend project, auth, tenant boundaries, RLS, durable assessment/attempt data and audit trail.
- Analytics and AI: real derived analytics and bounded, reviewable AI assistance.
- Release readiness: E2E, accessibility, responsive, security and performance gates; deployment only after verified acceptance.

## Acceptance rule
A feature is not "done" because a screen exists. It is done when its states, empty/loading/error cases, interactions, mobile behavior, accessibility and tests are covered.
