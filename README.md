# Assessment Workspace Lab

> Temporary research and planning repository for an original assessment product inspired by a supplied teacher-dashboard reference.

**Current phase:** Reference analysis and product definition complete.  
**Product name:** Intentionally undecided.  
**Reference brand in submitted source:** Quizvio — inspiration only; not our brand.

## What we learned

The submitted HTML is a teacher-facing exam operations dashboard, not a complete quiz platform. It demonstrates an overview dashboard, exam question review, a simulated live exam view and draggable dashboard widgets. Its data and interactions are mostly local demo behavior; no real backend, AI engine, grading service, camera pipeline or live-session infrastructure is established by the source.

Our working direction is an original assessment workspace focused on the complete lifecycle:

**Author → Deliver → Review → Feedback**

The product should prioritize reliable submissions, teacher-controlled grading, useful learning feedback, accessibility and learner privacy. We will not reproduce the reference branding, source code, sample data or visual identity.

## Key documents

### Research
- [Reference teardown](research/REFERENCE-TEARDOWN.md) — screens, code structure, interactions, gaps, limitations and safety observations.
- [Product opportunity](research/PRODUCT-OPPORTUNITY.md) — target users, differentiation, MVP scope and success measures.

### Planning
- [Product brief](planning/PRODUCT-BRIEF.md) — vision, users, requirements, roles and acceptance criteria.
- [Architecture](planning/ARCHITECTURE.md) — recommended stack, domain boundaries, data model, security and reliability.
- [Roadmap](planning/ROADMAP.md) — phased implementation and exit gates.
- [Decision log](planning/DECISIONS.md) — explicit decisions and constraints.
- [Quality gates](planning/QUALITY-GATES.md) — security, privacy, accessibility, testing and release blockers.

## Recommended product direction

A calm, reliable assessment workspace that helps educators create better assessments, run them confidently and turn results into useful learning feedback.

The proposed initial stack is Next.js + TypeScript, Supabase Postgres/Auth and Vercel, using a modular monolith. This is a recommendation, not a provisioned or deployed system. Core product workflows must work without AI. Any AI feature will be optional, clearly labeled and subject to teacher approval.

## Current status and next work

The static reference teardown and initial product/architecture plan are documented. No production application has been implemented, deployed or tested yet.

Next engineering sequence:
1. Validate the target workflow and scope.
2. Choose an original product name and visual identity after research.
3. Initialize the app, CI and development environments.
4. Implement workspace/classes and authorization.
5. Build the question bank and assessment authoring flow.
6. Build reliable learner attempts and submissions.
7. Add grading, feedback and analytics.
8. Consider bounded AI assistance only after the core lifecycle works.

## Repository structure

- research/ — source analysis and opportunity findings.
- planning/ — product, architecture, roadmap, decisions and quality gates.
- reference-drop/ — temporary source intake. It will be removed in a dedicated cleanup commit after the overall product work is complete and durable findings are retained.

## Project rules

- GitHub is the source of truth.
- Treat the reference as inspiration, never as a code or brand template.
- Keep existing repositories untouched.
- Never invent functionality, metrics, testing or performance claims.
- Do not ship the temporary reference folder with the product.
- No default camera/microphone surveillance or automated misconduct decisions.
- Preserve learner privacy, accessibility and human review as core requirements.
- Make engineering decisions based on evidence and documented trade-offs.
