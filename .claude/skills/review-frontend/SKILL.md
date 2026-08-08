---
name: review-frontend
description: |
  Five-axis review of the current frontend diff before merge — correctness/types,
  module boundaries, accessibility, design-system/Tailwind consistency &
  responsiveness, and performance. Use before opening a PR or merging changes to
  keep the Next.js + shadcn/ui codebase modular and consistent. Reports findings
  by severity.
allowed-tools: "Read, Glob, Grep, Bash(git diff *), Bash(git status *), Bash(pnpm typecheck), Bash(pnpm lint *)"
---

## Frontend Review (5 Axes)

Goal: a pre-merge consistency and quality gate. Review the diff across five axes and report findings by severity. Prefer small diffs (~≤200 lines); if large, focus on the riskiest files.

### Scope

First, get the changed files with `git diff HEAD` (or the branch diff). Focus only on the changed lines and the context that affects them.

### Axes

1. **Correctness & Types**
   - Any `any`, `as` coercive casts, `@ts-ignore`?
   - Is there a zod schema at form/API boundaries? Do server actions validate their input?
   - Is the server/client boundary correct? Is `"use client"` unnecessarily broad?
   - Are error and empty/loading states handled?

2. **Modularity & Boundaries**
   - Any deep imports across modules? (Only the `@/features/<x>` barrel should be used.)
   - Has business logic leaked into `src/app/**` route files? (They should be thin.)
   - Is a file doing too much? Should duplicated logic be extracted into a helper?

3. **Accessibility (WCAG 2.1 AA)**
   - Do interactive elements have accessible names? `aria-label` on icon-only buttons?
   - Is it keyboard-usable, is focus visible?
   - Are form fields labeled? Are error messages associated with their field?
   - Does meaning rely on color alone? (Text/icon should be present too.)

4. **Design System, Tailwind & Responsiveness**
   - Any hand-rolled UI instead of a shadcn primitive?
   - Is `cn()` / `cva` used instead of inline style / scattered magic classes?
   - Any hardcoded hex/px instead of color/spacing tokens (theme)?
   - Do multi-column grids carry breakpoint prefixes (`sm:`/`md:`/`lg:`)? Any bare `grid-cols-*`?
   - Any fixed-px layout width that overflows small screens? Is wide content wrapped in `overflow-x-auto`?
   - At 375px: does anything overflow, overlap, or become unreachable? Are desktop-only affordances scoped behind `md:`? (Internal `(tenant)`/`(admin)` UI = desktop-first floor; `(candidate)` UI = mobile-first. See `docs/responsive.md`.)

5. **Performance**
   - Unnecessary client bundle (is a heavy library pulled to the client)?
   - Does the list/table use server-side pagination/filtering (wiki note: don't load all records to the client)?
   - Can data fetching done with `useEffect` be moved to a Server Component?
   - Unnecessary re-renders, missing memoization, `next/image` for large images?

### Security/privacy (cross-cutting)

- Is candidate personal data (phone, email, CV) protected on a role basis (KVKK)?
- Tenant isolation: are queries filtered by the current tenant?
- Are secrets embedded in code? `.env` leakage?

### Output

Report findings in this format — **ordered by severity** (High → Medium → Low):

```
[HIGH] file.tsx:42 — <issue in one sentence>
  Why: <concrete failure scenario>
  Suggestion: <actionable fix>
```

If possible, run `pnpm typecheck` and `pnpm lint` and include their results. If there are no findings, say so explicitly. **Don't modify** the code — this is a review skill; the user approves the fixes.
