# CLAUDE.md — HumanOre

This file is the single reference point for everyone working in this repo (and for Claude Code). Keep it short; collect decisions here.

## Project

**HumanOre** is a multi-tenant SaaS **recruitment / applicant tracking system (ATS)**. The application is being rebuilt. The product analysis lives under `wiki/` (exported from Confluence) — **it is the source of truth for decisions**. Do not invent new behavior; follow the wiki, and when something is unclear check the module's "Open Questions / Pending decision" section.

- Navigation: [`wiki/README.md`](wiki/README.md)
- Glossary: [`wiki/0-genel-bilgiler/0.1-sozluk.md`](wiki/0-genel-bilgiler/0.1-sozluk.md)
- Data model: [`wiki/0-genel-bilgiler/0.3-veri-modeli.md`](wiki/0-genel-bilgiler/0.3-veri-modeli.md)
- Permission model: [`wiki/1-yetkiler-roller-kullanicilar-departmanlar/`](wiki/1-yetkiler-roller-kullanicilar-departmanlar/)

> Note: the `wiki/` export is kept in **Turkish** — it is a faithful mirror of the Confluence space, so its page structure and filenames must not change. Everything else we author (this file, `docs/`, `.claude/` tooling, code comments) is in **English**. User-facing UI copy stays **Turkish** (product language; Turkish is the default i18n locale).

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript** (`strict`)
- **Tailwind CSS v4** + **shadcn/ui** (UI primitives, Base UI under the hood)
- **pnpm** (package manager — all commands are `pnpm ...`)
- Validation: **zod** · Styling helpers: `cn()` + `class-variance-authority` · Icons: **lucide-react**
- Animation: **Framer Motion** (`motion/react`) — see [Motion](#motion) below

## Architecture (summary)

Feature-based, modular structure. Each wiki module ≈ one `src/features/<module>` folder. Full detail: [`docs/frontend-architecture.md`](docs/frontend-architecture.md).

```
src/
  app/            # Next.js App Router — thin route layer (no business logic)
  features/       # domain modules (jobs, applications, candidates, interviews, ...)
    <module>/
      components/ hooks/ api/ lib/ types.ts schemas.ts constants.ts index.ts
  components/
    ui/           # shadcn primitives (do not hand-rewrite)
    common/       # shared composite components
  lib/            # auth, rbac, db, utils (cross-cutting layer)
  hooks/  types/  config/  styles/
```

**Invariants**

1. Modules never **deep-import** each other's internal files — only the `@/features/<module>` barrel (`index.ts`).
2. Business logic lives in the feature; `src/app/**` routes are thin.
3. Default to **Server Component**; `"use client"` only for real interaction, at the leaf level.
4. **zod** at form/API boundaries; no `any`.
5. **shadcn/ui** for UI; **Tailwind** only (no inline styles); tokens over hardcoded hex/px.
6. Every query/mutation is filtered by **tenant + permission (RBAC)**. Candidate data is protected role-based under **KVKK** (Turkish data protection law).
7. **WCAG 2.1 AA** accessibility is mandatory.
8. User-facing text comes from an **i18n** key.
9. **Motion** goes through the shared layer (see [Motion](#motion)): reuse `@/lib/motion` tokens/variants and the common motion components; never hardcode durations/easings, and always honor `prefers-reduced-motion`.
10. **Responsiveness** is policy-driven (see [Responsiveness](#responsiveness)): internal (`(tenant)`/`(admin)`) UI is **desktop-first with a working mobile fallback** (nothing overflows/overlaps at 375px), candidate UI is **mobile-first**. Breakpoint-prefix multi-column grids and scope desktop-only affordances behind `md:`.

## Motion

Page transitions and load-in animations are **automatic and consistent** — a new page needs no extra wiring:

- Every route under `src/app/(tenant)/` animates in via `PageTransition` ([`src/components/common/page-transition.tsx`](src/components/common/page-transition.tsx)), mounted once in the tenant layout around `{children}`. It is enter-only (the reliable App Router pattern) and falls back to an instant transition under `prefers-reduced-motion`. **Add a page → it transitions automatically.** (A new top-level layout should wrap its children in `PageTransition` the same way.)
- **Keying respects nested layouts.** The top-level `PageTransition` keys by the **first path segment** (`keyBy="segment"`, the default), so switching sections animates but navigating _within_ a section does **not** re-animate a persistent nested layout. This is deliberate: a full-pathname key would re-mount the whole shell (e.g. the Settings two-pane) on every sub-navigation and cause a visible jump. For a **master-detail** layout whose content pane should still animate on sub-navigation, wrap just that pane in `<PageTransition keyBy="path">` inside the nested layout (see [`src/app/(tenant)/settings/layout.tsx`](<src/app/(tenant)/settings/layout.tsx>)) — the shell persists, only the pane transitions.
- **Tokens & variants** live in [`src/lib/motion.ts`](src/lib/motion.ts) — `EASE_OUT`, `DURATION`, `pageVariants`, `fadeInUp`, `staggerContainer`/`staggerItem`. Treat these like design tokens: pull easing/duration/variants from here rather than inventing new values.
- **In-page animation** (opt-in) uses the primitives in [`src/components/common/motion.tsx`](src/components/common/motion.tsx): `FadeIn` for a single section, `Stagger` + `StaggerItem` for lists/grids. They are reduced-motion-safe by construction.
- **Rules:** don't reach for raw `motion.*` in feature code when a primitive fits; keep transitions subtle (the tokens are tuned for this); `motion.tsx`/`page-transition.tsx` are client components (leaf-level), so animating a Server Component means wrapping it, not converting it. For exit animations (dialogs/sheets) use `AnimatePresence` locally with the same tokens.

## Responsiveness

Screen-size behavior is **policy-driven and mostly automatic** — the app shell already gives every page a working mobile frame, so a new page needs no extra wiring to be usable on a phone. Full detail: [`docs/responsive.md`](docs/responsive.md).

- **Two policies, chosen by route group** (from the wiki IA): internal users (`(tenant)`/`(admin)`) are **desktop-first, mobile = _limited support_** ([`wiki/4-bilgi-mimarisi/4.1-tenant-ic-kullanici.md`](wiki/4-bilgi-mimarisi/4.1-tenant-ic-kullanici.md)); candidates (`(candidate)`) are **mobile-first** ([`wiki/4-bilgi-mimarisi/4.2-tenant-dis-kullanici-aday.md`](wiki/4-bilgi-mimarisi/4.2-tenant-dis-kullanici-aday.md)). "Limited support" is a **floor, not a redesign**: at 375px nothing overflows, overlaps, or becomes unreachable.
- **The shell handles the chrome.** Below `md` (768px) the sidebar becomes an off-canvas Sheet (closes on navigation) and the header collapses (search → icon button, toggle → hamburger). **Add a page → it inherits this.** You only keep your own content from breaking.
- **The rule for every component:** breakpoint-prefix multi-column grids (`grid-cols-1 sm:grid-cols-2 …`), keep wide content in `overflow-x-auto` (the shared `ui/table.tsx` already does), avoid fixed pixel widths on layout containers, and scope desktop-only affordances behind `md:`. Keep CSS `md:` and `useIsMobile()` on the **same 768px** threshold.
- **Enforcement:** not a scanner (responsive isn't deterministically lintable — a bare `grid-cols-2` is often correct) — it's the `/new-component` baseline, the `/review-frontend` design axis, and the `design-reviewer` agent. Verify at 375/768/1280 before merge.

## Documentation (`docs/`)

Documentation is organized by type under `docs/`:

- `docs/prd/` — product requirements for the slice we're building (derived from `wiki/`).
- `docs/modules/` — **per-module "how it works" engineering docs**. Each shipped module gets one file describing its working logic: data model, states, components, RBAC/tenant rules, and open items.
- `docs/frontend-architecture.md`, `docs/responsive.md`, `docs/commit-convention.md` — cross-cutting references.

**Module doc convention (enforced):** every `src/features/<module>` must have a how-it-works doc at `docs/modules/<MODULE>.md` (`SCREAMING_SNAKE_CASE.md`, English — e.g. `SEARCH.md`, `JOB_POSTS.md`) **and** a row in the module index at [`docs/modules/README.md`](docs/modules/README.md). That index — not this file — is the authoritative module list.

This is not left to memory (like i18n, it's tooled):

- **`scripts/docs-scan.mjs`** — deterministic check that every feature module is documented + indexed. `pnpm docs:scan` (report) / `pnpm docs:check` (exit 1 on drift).
- **`.githooks/pre-commit`** — runs `docs:check`, a **non-blocking warning** when a module is undocumented (suggests `/document-module`).
- **`/new-module`** scaffolds the `docs/modules/<M>.md` skeleton + index row up front; **`/document-module`** fills/updates a module's doc from its code. Keep docs in sync with the code — they are the developer-facing counterpart to the product spec in `wiki/`.

## Commits

**Conventional Commits** are mandatory (enforced by a commit-message hook). Format: `<type>(<scope>): <summary>`. Detail and scope list: [`docs/commit-convention.md`](docs/commit-convention.md). The `/commit` skill produces a correct message.

## Claude Code Tooling (`.claude/`)

This repo ships with ready-made Skills / Agents / Hooks for consistency. Full guide: [`.claude/README.md`](.claude/README.md).

**Skills** (invoked with `/<name>` or triggered from context):

- `/new-module` — standard feature module scaffold
- `/new-component` — component with shadcn/Tailwind/a11y rules
- `/spec-to-tasks` — turn a wiki spec into a task breakdown
- `/commit` — produce a conventional commit
- `/review-frontend` — 5-axis pre-merge review
- `/a11y-audit` — WCAG 2.1 AA audit
- `/i18n-sync` — fill missing translations / wire new namespaces (AI fills gaps, never overwrites hand-edits — see [`docs/modules/LOCALIZATION.md`](docs/modules/LOCALIZATION.md))
- `/document-module` — write/update a module's `docs/modules/<M>.md` from its code + update the index (fixes `docs:check` warnings)

**Agents** (when work is delegated):

- `frontend-engineer` — builds components/modules
- `code-reviewer` — reviews the diff (read-only)
- `design-reviewer` — design-system + a11y consistency (read-only)
- `spec-analyst` — extracts requirements from the wiki (read-only)

**Hooks** (automatic):

- After Edit/Write, changed files are formatted with **Prettier + ESLint** (non-blocking; skips if the tools are absent).
- A `git commit` message that is not in conventional format is **blocked**.
- On `git commit`, i18n catalog drift triggers a **non-blocking warning** (missing translations / namespaces) suggesting `/i18n-sync`.
- On `git commit`, an undocumented feature module triggers a **non-blocking warning** suggesting `/document-module`.
- Reading `.env` / secret files is **denied**.

## Commands

```bash
pnpm install          # dependencies
pnpm dev              # development server
pnpm build            # production build
pnpm typecheck        # type checking
pnpm lint             # ESLint
pnpm format           # Prettier
pnpm i18n:scan        # i18n drift report (missing translations / namespaces / barrel)
pnpm i18n:check       # i18n drift check (exit 1 on drift; run by pre-commit)
pnpm docs:scan        # module-docs report (undocumented / unindexed modules)
pnpm docs:check       # module-docs check (exit 1 on drift; run by pre-commit)
```

> Note: there is no `test` script yet — add one (and the corresponding tooling) when a test runner is introduced.
