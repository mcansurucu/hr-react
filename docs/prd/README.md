# HumanOre — Product Requirements Document (PRD)

> **Status:** v1 — ready for development (5 blocking decisions closed, design + component standards defined) · **Scope:** MVP — Recruiter Core Loop · **Source:** [`wiki/`](../../wiki/README.md) (Confluence analysis)
> This PRD is derived from the analysis in the wiki. The **wiki is the single source of truth** for decisions; here we translate the wiki into buildable requirements. Where a conflict or gap exists, it was moved to "Pending Decisions" — nothing was invented.

## Purpose and Audience

This document defines the **first build wave** of the HumanOre ATS. It addresses two audiences:

- **Business team:** the "Overview / User Stories / Acceptance Criteria" sections of each module.
- **Development & design:** "Screens/Fields / Flows / State machines / Constraints / Pending Decisions".

## Scope — What's in This Wave?

The **recruiter core loop** was chosen as the MVP (the backbone of the product): open a job post → collect and screen applications → evaluate the candidate.

| #             | Module                                                        | Source (wiki)        | File                                             |
| ------------- | ------------------------------------------------------------- | -------------------- | ------------------------------------------------ |
| Foundation    | Core/cross-cutting features                                   | 0.x, 1.x, 14, 16, 17 | [`00_FOUNDATION.md`](00_FOUNDATION.md)           |
| 1             | Job Posts (list + lifecycle)                                  | 6, 6.2, 6.3          | [`01_JOB_POSTS.md`](01_JOB_POSTS.md)                 |
| 2             | Job Post Creation                                             | 6.1 (+ 6.1.1–6.1.5)  | [`02_JOB_POST_CREATION.md`](02_JOB_POST_CREATION.md)   |
| 3             | Applications (+ Application Report)                           | 7, 7.1               | [`03_APPLICATIONS.md`](03_APPLICATIONS.md)           |
| 4             | Candidates & Candidate Profile                                | 8, 8.1               | [`04_CANDIDATE_PROFILE.md`](04_CANDIDATE_PROFILE.md)       |
| Data Model    | All entities (D2 output)                                      | 0.3 + derived        | [`05_DATA_MODEL.md`](05_DATA_MODEL.md)         |
| Design System | Tokens + component rules (Inter, accent #696cff, light-first) | —                    | [`06_DESIGN_SYSTEM.md`](06_DESIGN_SYSTEM.md) |

### Out of Scope (not in this wave)

Candidate-facing interfaces (5.x), Job Offer (7.2) and References (7.3), Interview Settings detail screens (9), Calendar (10), Notifications (10), Contracts (11), Dashboard (12), System Settings sub-screens (13.x), Global Search (15), the standalone Candidate Pool screen (18), Platform Admin (3). These will be addressed in later waves; however, the cross-cutting infrastructure in Foundation (i18n, RBAC, multi-tenant) will be built **from the start**.

## Technology Stack

**Frontend (decided):**

- Next.js 15+ (App Router) · React · TypeScript (`strict`)
- Tailwind CSS + shadcn/ui · **lucide-react** (icons) · zod (form/API validation) · react-hook-form · pnpm
- **shadcn-first + modularity required:** UI primitives from shadcn/ui (`pnpm dlx shadcn@latest add …`); no hand-written/hardcoded/spaghetti code. Standards + component inventory: [`06_DESIGN_SYSTEM.md`](06_DESIGN_SYSTEM.md) §7.
- Architecture: feature-based modular structure — see [`docs/frontend-architecture.md`](../frontend-architecture.md)
- Design: modern minimalist, accent `#696cff`, Inter, light-first — [`06_DESIGN_SYSTEM.md`](06_DESIGN_SYSTEM.md)

**Backend / database / auth provider / hosting (left to the engineering team):**
The PRD does not mandate a technology choice; however, the chosen solution **must satisfy the following constraints**:

- **Multi-tenant isolation** — every query/mutation is filtered by `tenant_id` (every entity except Permission belongs to a tenant).
- **RBAC** — permission→role→user; enforced server-side (hiding UI is not security).
- **Auth** — magic link (+ password if decided) support; single-use/time-limited tokens; session management.
- **Turkish data protection law (KVKK)** — personal data retention/anonymization/deletion; role-based access.
- **Audit** — immutable log; system-wide event recording.
- **Server-side pagination/filtering/search** — performance with tens of thousands of records.
- **i18n** — multilingual content and interface (see below).

## Product Principles (cross-cutting)

1. **Source-accurate:** behavior comes from the wiki.
2. **Tenant isolation everywhere** — the most critical error class is a tenant leak.
3. **KVKK** — candidate personal data is protected on a role basis; deletion = anonymization.
4. **Soft-delete / no data loss** — a rejected application or an archived record is never deleted.
5. **Audit** — critical actions (job post status, approval, stage change) are logged immutably.
6. **Accessibility WCAG 2.1 AA** (no separate page in the wiki; defined in the PRD).
7. **i18n from the start** — TR (default) + EN; adding it later would be a major refactor.

## Status of Critical Decisions

**All** five blocking decisions are closed. 4 modules are ready for implementation.

| #   | Topic                            | Status                                                                                             |
| --- | -------------------------------- | -------------------------------------------------------------------------------------------------- |
| D1  | Auth method                      | ✅ **Magic link only** (no password/social) — Foundation §3                                        |
| D2  | Data model                       | ✅ **Extended** — all entities defined → [`05_DATA_MODEL.md`](05_DATA_MODEL.md)                  |
| D3  | Canonical job post state machine | ✅ **Closed** — rejection→Draft, post-publish edit→review (01/02)                                  |
| D4  | Match score structure            | ✅ **Defined** (components + weights + explainability) — Foundation §8                             |
| D5  | KVKK masking matrix              | ⏭️ **Out of scope for this wave** (unmasked for authorized users; must be added before production) |

> Remaining questions (session duration, finalizing the permission list, department limits, White-Labeling MVP scope, etc.) are **parametric**; they do not block implementation.

## Acceptance / Progress

Each module file ends with a "Pending Decisions" and "Build Readiness" assessment. A module is not taken into implementation until its own blocking decisions are closed; however, static read-only surfaces (list/filter/view) can be started without waiting on decisions.
