# Product Brief

Working codename: Assessment Workspace.
Public product name: undecided.
Status: proposed; validate through MVP.
Category: assessment creation, delivery and learning feedback.

## Vision

Make assessment creation and delivery more reliable, fair and useful, so educators spend less time managing the process and more time helping learners improve.

## User promise

For educators: one dependable workflow to create, deliver, review and learn from assessments.

For learners: a clear, accessible and reliable assessment experience with transparent rules and meaningful feedback.

## Jobs to be done

### Teacher
- Create or reuse questions and assemble an assessment quickly.
- Preview the learner experience and catch unclear or incorrect questions.
- Understand session health without intrusive surveillance.
- Review submissions efficiently and control grading.
- Identify topics that need reteaching.

### Learner
- Understand timing, allowed resources and submission rules.
- See that work is saved and know whether it was submitted.
- Recover safely after connectivity failure.
- Receive understandable feedback and request review.

## Roles and permissions

| Role | MVP permissions |
|---|---|
| Workspace owner | Manage workspace, members and settings |
| Teacher | Manage own classes, questions, assessments, grading and results |
| Learner | Join assigned classes, attempt published assessments, view released results |
| Support operator | Restricted operational access; no routine content browsing |

Users may have different roles in different workspaces. All access must be scoped to a workspace and verified server-side.

## MVP requirements

### Workspace and class
- Create a teacher workspace.
- Create, rename and archive classes.
- Invite learners using short-lived join codes or invitation links.
- Prevent cross-workspace data access.

### Question bank
- Create, edit, duplicate, archive and tag questions.
- Support multiple-choice and short-answer questions initially.
- Validate prompt and answer fields.
- Keep answer keys separate from learner-visible content.
- Preview question rendering.

### Assessment builder
- Create an assessment draft.
- Add and reorder questions.
- Set title, instructions, availability window, duration and attempt policy.
- Preview as learner.
- Publish or schedule.
- Published versions are immutable; corrections follow an explicit version workflow.

### Learner attempt
- Join only when eligible and available.
- See instructions, timer and progress.
- Autosave with server acknowledgement.
- Restore saved progress after refresh or reconnect.
- Submit with confirmation and receipt.
- Enforce time and attempt policy on server, not browser.

### Review and results
- Auto-grade supported objective questions on server.
- Queue short-answer responses for teacher review.
- Support rubric/marking guidance.
- Keep grading history.
- Release results deliberately.
- Show feedback only after release.
- Add request-for-review in V1.

### Operational integrity
- Record publish, start, answer save, submit, grade, result release and role change events.
- Use idempotency for retryable writes.
- Make session/submission state visible.
- Handle empty, loading, error, offline and expired states.

## AI features: later and bounded

AI may draft question variations, flag ambiguous wording, suggest rubric-aligned feedback and summarize aggregate topic patterns.

AI must not publish questions without approval, release grades without teacher control, decide that a learner cheated, infer intent/honesty/emotion from face/gaze/voice, expose one learner's data to another or fabricate statistics.

For each AI suggestion, record provider/model metadata, output, teacher decision and timestamps. Avoid storing unnecessary sensitive prompt content.

## Non-functional requirements

- Responsive on current mobile browsers.
- WCAG 2.2 AA target, verified through automated and manual testing.
- Server-authoritative timing and attempt state.
- Reliable autosave and recovery.
- Workspace authorization on every data operation.
- Secure secret management; no service-role secrets in client code.
- Data export and deletion paths.
- Minimal collection and documented retention.
- Observability without logging answer content by default.
- Performance targets set after baseline tests on low-end Android and slow networks.

## MVP acceptance criteria

1. Teacher creates a class and adds a learner.
2. Teacher creates questions and publishes a timed assessment.
3. Learner joins, answers, refreshes/reconnects and recovers saved progress.
4. Server enforces availability, duration and attempt rules.
5. Learner submits and receives a durable receipt.
6. Objective grading logic passes tests.
7. Teacher manually grades short answers and releases results.
8. Learner sees released results and feedback.
9. Authorization tests block cross-workspace access.
10. Core flows work on mobile and desktop with keyboard accessibility.
11. No unresolved critical/high security findings.
12. Demo data is labeled and no fake operational metrics appear as live.

## Product identity

Name, logo, colors, typography and public messaging remain undecided until user workflows are validated, positioning is tested, a distinct visual direction is created and naming/domain/trademark checks are complete. Do not use Quizvio or the working codename as the final public brand.
