# Assessment Workspace Lab

> Research, product design and implementation lab for an original assessment product.

**Current phase:** Foundation UI prototype implemented; GitHub Actions checks pass; Vercel preview is ready. [Open the protected preview](https://assessment-workspace-lab-git-implementation-fo-6e0717-imhamza86.vercel.app) (Vercel team sign-in required).  
**Product name:** Intentionally undecided.  
**Reference brand in submitted source:** Quizvio — inspiration only; not our brand.

## Product direction

An educator-focused workspace for the complete assessment lifecycle:

**Author → Deliver → Review → Feedback**

The product prioritizes dependable learner submissions, transparent teacher-led evaluation, useful learning feedback, accessibility and learner privacy. It is not a generic quiz clone and will not reproduce the reference branding, source code, sample data or visual identity.

## Repository guide

### Research
- [Reference teardown](research/REFERENCE-TEARDOWN.md)
- [Product opportunity](research/PRODUCT-OPPORTUNITY.md)

### Planning
- [Product brief](planning/PRODUCT-BRIEF.md)
- [Architecture](planning/ARCHITECTURE.md)
- [Roadmap](planning/ROADMAP.md)
- [Decision log](planning/DECISIONS.md)
- [Quality gates](planning/QUALITY-GATES.md)

### Implementation
- [Implementation status](IMPLEMENTATION-STATUS.md)
- [Editable Figma interface design](design/FIGMA-DESIGN.md)
- app/ — Next.js App Router routes and global styles.
- components/ — reusable product interface.
- .github/workflows/ci.yml — typecheck, lint, production build and Playwright browser checks.
- tests/ — browser smoke tests for dashboard filtering and the tab-local authoring flow.
- .env.example — placeholder environment variables only.
- [Supabase integration plan](supabase/README.md) — dedicated project and RLS rollout plan.

## Current prototype

The first implementation milestone includes a responsive workspace overview, an illustrative assessment list with working local search/status filters, and a two-step authoring flow: assessment details followed by a question builder supporting multiple-choice and short-answer items, option editing, correct-answer selection, marks, add/remove controls and local validation. Drafts are kept in the current browser tab only. All sample metrics and records are illustrative; no server-side data is persisted and no backend is connected. The matching editable Figma file contains desktop overview and assessment-authoring pages.

## Architecture direction

The proposed stack is Next.js + TypeScript, Supabase Postgres/Auth/Realtime/Storage and Vercel, using a modular monolith. Supabase must be provisioned specifically for this product before database work begins. The existing connected project named Attendly is treated as unrelated and has not been modified.

## Project rules

- GitHub is the source of truth.
- Treat the reference as inspiration, never as a code or brand template.
- Keep existing repositories and unrelated connected projects untouched.
- Never invent functionality, metrics, testing or performance claims.
- Do not ship the temporary reference-drop/ folder with the product.
- No default camera/microphone surveillance or automated misconduct decisions.
- Keep core workflows useful without AI; any future AI feature is optional and teacher-controlled.
- Keep security, accessibility, privacy and human review as release requirements.
