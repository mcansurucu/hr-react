---
name: document-module
description: |
  Write or update a feature module's how-it-works doc at docs/modules/<M>.md and
  register it in the module index — from the module's code. Use when a module is
  built or changed, or when the pre-commit hook / `pnpm docs:check` reports an
  undocumented module. Reads the code, writes an accurate doc, updates the index.
argument-hint: "[module] (optional — a src/features/<name>; default: all undocumented)"
allowed-tools: "Read, Glob, Grep, Write, Edit, Bash(node scripts/docs-scan.mjs*), Bash(pnpm docs:*)"
---

## Document a feature module

Goal: every `src/features/<module>` has an accurate how-it-works doc at
`docs/modules/<MODULE>.md` and a row in the index at `docs/modules/README.md`
(the authoritative module list). This is the AI counterpart to the deterministic
`scripts/docs-scan.mjs`.

### Steps

1. **Detect.** Run `node scripts/docs-scan.mjs --json`. Targets are `missingFromIndex`
   (feature folders with no index row) and `missingDocFile` (indexed rows whose
   file is absent). If a `[module]` argument was given, restrict to that one.

2. **Read the module.** For each target, read `src/features/<module>/**` (components,
   `config.ts`, `lib/`, `hooks/`, `api/`, `types.ts`, `index.ts`), the routes under
   `src/app/**` that consume it, and the relevant `wiki/` page. Understand: data
   model, states, components, RBAC/tenant/KVKK rules, and — critically — **what is
   real vs. mock/placeholder/backend-deferred.**

3. **Write `docs/modules/<MODULE>.md`.** Follow the shape of the existing docs
   ([`docs/modules/SEARCH.md`](../../../docs/modules/SEARCH.md),
   [`LOCALIZATION.md`](../../../docs/modules/LOCALIZATION.md)): Overview (+ `wiki/`
   link), Scope (real vs deferred table), How it works, Files table,
   RBAC/tenant notes, Open items. **English.** Accurate — verify everything from
   code; mark anything uncertain as an open item. Filename is `SCREAMING_SNAKE_CASE`
   in English (e.g. `CANDIDATES.md`, `JOB_POSTS.md`).

4. **Update the index.** Add/update the module's row in `docs/modules/README.md`:
   `| Module | `<feature-folder>` | [<DOC>.md](<DOC>.md) | route | status |`. The
   `Feature` column must be the exact `src/features/<name>` folder (or `—` for a
   cross-cutting doc with no single feature folder).

5. **Verify.** `node scripts/docs-scan.mjs --check` → `docs ✓ every module documented`.

### Rules

- The doc must match the code — **do not invent**. Clearly separate what works
  from what is placeholder / mock data / backend-deferred.
- Filename `SCREAMING_SNAKE_CASE` English; the index `Feature` column is the exact
  `src/features/<name>` folder name.
- **Docs only** — never modify module code.
- Concise (roughly `SEARCH.md` length); it's a how-it-works reference, not a tutorial.
