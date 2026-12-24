# Quality, Security and Release Gates

## Product truth
- Clearly label demo data.
- Every metric has a definition, source and timestamp.
- AI output is labeled and may be wrong.
- No claim of live monitoring, AI grading, proctoring or analytics without a tested implementation.
- No invented user counts, saved-time claims, accuracy or performance scores.

## Security
- Threat-model workspace, class, question, assessment, attempt and grading access.
- Enforce authorization server-side for every privileged action.
- Test RLS and cross-workspace isolation.
- Keep secrets out of client bundles and repository history.
- Validate all input on the server.
- Escape untrusted content; avoid unsafe HTML rendering.
- Rate-limit authentication, join codes and write endpoints.
- Use secure sessions and appropriate CSRF protections.
- Update dependencies and run vulnerability checks.
- Audit role changes, publishing, grading and result release.
- Provide backup, restore and incident response procedures.

## Privacy and learner safety
- Collect only data required for the feature.
- Document purpose, access, retention and deletion for every learner data category.
- No face, gaze, emotion or voice data in MVP.
- No inference of misconduct or intent from behavioral signals.
- Provide transparent rules and a human review/appeal route.
- Do not send identifiable learner data to AI providers by default.
- Restrict analytics to authorized roles and aggregate where possible.
- Define access, correction and deletion requests subject to applicable law and institutional obligations.
- Obtain qualified privacy/legal review before use with minors or schools.

## Accessibility
- Target WCAG 2.2 AA.
- Full keyboard access and visible focus.
- Correct labels, roles and state announcements.
- Contrast checked for text, controls and status colors.
- Never communicate state by color alone.
- Announce save, submit, error and timer state to assistive technology.
- Support zoom/reflow and small screens.
- Respect reduced motion.
- Provide appropriate timing accommodations.
- Test with keyboard-only workflow and at least one screen reader before launch.

## Reliability
- Server-authoritative deadlines and attempt state.
- Autosave acknowledgement and retry.
- Idempotent save and submit.
- Reconnect and refresh recovery tests.
- Explicit submission receipt.
- Defined late submission, expiry and teacher-close behavior.
- Backups and restore rehearsal.
- Monitor errors/latency without collecting answer content unnecessarily.

## Test strategy
- Unit: validation, grading, timing and state transitions.
- Integration: authorization, RLS, persistence and idempotency.
- Component: forms, errors and accessibility states.
- End-to-end: teacher creates assessment → learner completes → teacher grades → results release.
- Adversarial: cross-tenant access, altered client clock, duplicate requests, expired session and unauthorized result access.
- Manual: low-end Android, narrow viewport, slow network and keyboard/screen-reader paths.

## Release blockers

Do not release if cross-tenant access is possible; answer keys or unreleased grades are exposed; submission can silently disappear; client clock controls deadlines; critical/high security findings remain; core mobile flows fail; AI output bypasses required human review; or learner-facing data collection is undisclosed.
