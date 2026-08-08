---
name: new-module
description: |
  Scaffold a new feature module under src/features/<name> following the HumanOre
  modular frontend architecture. Use when starting a new domain area from the wiki
  (e.g. jobs, applications, candidates, interviews, notifications) and you need the
  standard folder layout, barrel export, types, zod schemas, and RBAC-aware server
  actions wired consistently.
argument-hint: "[module-name]"
allowed-tools: "Read, Glob, Grep, Write, Edit, Bash(pnpm *), Bash(mkdir *)"
---

## Create a New Feature Module

Goal: build a skeleton under `src/features/<module>` that is **identical** to every other module in the project. This consistency is critical for the external developer team to recognize the modules and for them to scale.

Relevant architecture rules: `docs/frontend-architecture.md`. Relevant product analysis: the corresponding module page under `wiki/` (e.g. `wiki/6-ilanlar/`, `wiki/7-basvurular/`).

### Steps

1. **Validate the module.** Was a module name given as an argument? If not, ask the user. The name must be `kebab-case` and single-domain (e.g. `jobs`, `applications`, `candidates`, `interviews`, `offers`, `notifications`, `calendar`, `dashboard`, `contracts`, `search`, `settings`). Translate the Turkish module name into English code (İlanlar→jobs, Başvurular→applications, Adaylar→candidates, Mülakatlar→interviews, Teklifler→offers, Sözleşmeler→contracts, Bildirimler→notifications, Takvim→calendar).

2. **Read the wiki.** Read the corresponding `wiki/*` page (if any) and summarize the "Sayfada Neler Var / Kullanıcı Akışları / Kullanıcı Hikayeleri" sections into the module's `README.md` as a short reference. The module must follow the wiki as the source of truth.

3. **Create the skeleton.** Build the following structure:

```
src/features/<module>/
  components/           # module-specific components (RSC by default)
    index.ts
  hooks/                # module-specific client hooks (use-*.ts)
  api/                  # server actions + data access (server-only)
    <module>.actions.ts # "use server" — mutations
    <module>.queries.ts # reads; filtered by RBAC
  lib/                  # module-specific pure helpers (framework-independent)
  types.ts              # the module's domain types
  schemas.ts            # zod schemas (form + API boundaries)
  constants.ts          # constants, enums, state machines
  README.md             # module purpose + wiki reference + public API
  index.ts              # PUBLIC BARREL — the single outward-facing surface
```

4. **Set up the public API boundary.** `index.ts` should re-export only the components/types/actions meant for external use. **Other modules must never deep-import this module's internal files** — they consume only from the `@/features/<module>` barrel. Write this rule in the README.

5. **RBAC and tenant isolation.** All `api/*.queries.ts` and `*.actions.ts` functions must filter by the current user's tenant and permission. Add `@/lib/rbac` and `@/lib/auth` calls to the skeleton as placeholders (mark with TODO if they don't exist yet). For modules that contain candidate data, add a KVKK/role-based masking note to the README.

6. **Wire the route (optional).** If the module will have a page, create a thin route under `src/app/(<segment>)/<module>/page.tsx`; the page logic should render the component that comes from the feature. The route layer stays thin, and business logic lives in the feature.

7. **Register the module docs (required — don't skip).** Create a `docs/modules/<MODULE>.md` skeleton (`SCREAMING_SNAKE_CASE`, English) with the standard sections — Overview (+ `wiki/` link), Scope, How it works, Files, RBAC/tenant, Open items — and add a row to the index at `docs/modules/README.md` (`| Module | `<feature-folder>` | [<DOC>.md](<DOC>.md) | route | status |`). Fill what's known now; run `/document-module` later to flesh it out from the code. This keeps every module documented from the start (enforced by `docs:check` and the pre-commit hook).

8. **Verify.** Run `pnpm typecheck` (if available) and `node scripts/docs-scan.mjs --check` (must report the module is documented). Then give a short summary: which files were created, what the public API is, and what open TODOs remain.

### Things to avoid (red flags)

- ❌ Deep imports across modules (like `@/features/jobs/api/jobs.queries`) — barrel only.
- ❌ Putting business logic in `src/app/**` route files.
- ❌ `any` types, form/API boundaries without a schema.
- ❌ Feature logic inside `components/ui` (shadcn primitives).
- ❌ Data queries without a tenant/permission filter.

When done, summarize the module skeleton and the next steps.
