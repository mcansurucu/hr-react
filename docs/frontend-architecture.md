# Frontend Architecture — HumanOre

Goal: hand an external developer team a **modular, consistent, and scalable** codebase. This document is the single answer to "how is the code organized".

## Principles

1. **Feature-based modularity.** Code is grouped **by domain**, not by technical type (all components / all hooks). Each wiki module maps to a `src/features/<module>` folder.
2. **Explicit public API.** Each module exports only what should be public via an `index.ts` barrel. Modules consume each other through this barrel; **deep imports into internal files are forbidden**. This keeps modules independently changeable/movable.
3. **Server-first.** Default to Server Components in the Next.js App Router. Client components only for interaction, at the leaf level. Data fetching happens on the server.
4. **Thin route layer.** `src/app/**` is routing + layout only. Business logic comes from the features.
5. **Cross-cutting `lib/` layer.** Auth, RBAC, tenant context, DB access, and shared helpers live here. Features consume them.
6. **Types + schemas first.** `strict` TS, no `any`. User input and API boundaries are validated with zod.
7. **Responsive by policy.** Internal (`(tenant)`/`(admin)`) UI is desktop-first with a working mobile fallback (nothing overflows/overlaps at 375px); candidate (`(candidate)`) UI is mobile-first. Every component meets that mobile baseline. Detail: [`responsive.md`](responsive.md).

## Folder Structure

```
src/
  app/                          # Next.js App Router (routing + layout)
    (tenant)/                   # internal user (HR) route group
    (candidate)/                # candidate (external user) route group
    (admin)/                    # platform admin route group
    layout.tsx  page.tsx  ...

  features/                     # DOMAIN MODULES
    <module>/
      components/               # module-specific components (RSC by default)
      hooks/                    # module-specific client hooks (use-*.ts)
      api/
        <module>.queries.ts     # reads (filtered by RBAC + tenant)
        <module>.actions.ts     # "use server" mutations (validated with zod)
      lib/                      # module-specific pure helpers
      types.ts                  # domain types
      schemas.ts                # zod schemas
      constants.ts              # enums, state machines, constants
      README.md                 # purpose + wiki reference + public API
      index.ts                  # PUBLIC BARREL

  components/
    ui/                         # shadcn/ui primitives (generated)
    common/                     # composite components shared across modules

  lib/
    auth/                       # session, identity
    rbac/                       # permission/role/scope checks
    tenant/                     # tenant context + isolation
    db/                         # data access client
    utils.ts                    # cn() etc.

  hooks/                        # global client hooks
  types/                        # global types
  config/                       # env, constants, feature flags
  styles/                       # global.css, tailwind layers
```

## Suggested Module Map (wiki → feature)

| Wiki section                            | Feature                            | Route group    |
| --------------------------------------- | ---------------------------------- | -------------- |
| 6. Job Posts                            | `jobs`                             | (tenant)       |
| 7. Applications                         | `applications`                     | (tenant)       |
| 8. Candidates                           | `candidates`                       | (tenant)       |
| 9. Interview Settings / interview types | `interviews`                       | (tenant)       |
| 7.2 Job Offer                           | `offers`                           | (tenant)       |
| 7.3 Reference Research                  | `references`                       | (tenant)       |
| 11. Contracts                           | `contracts`                        | (tenant)       |
| 12. Dashboard                           | `dashboard`                        | (tenant)       |
| 10. Notifications                       | `notifications`                    | (tenant)       |
| 10. Calendar                            | `calendar`                         | (tenant)       |
| 15. Global Search                       | `search`                           | (tenant)       |
| 5. Candidate Interfaces                 | `candidate-portal`                 | (candidate)    |
| 1. Permissions/Roles/Users/Departments  | `lib/rbac`, `users`, `departments` | (tenant/admin) |
| 2/3/4. Multi-Tenant, Platform Admin     | `tenants`, `admin`, `lib/tenant`   | (admin)        |
| 13. System Settings                     | `settings`                         | (tenant)       |
| 16. White-Labeling                      | `white-label`                      | (admin/tenant) |
| 17. Localization                        | `i18n` (cross-cutting)             | —              |

> Note: exact names are updated once finalized. For a new module, the `/new-module` skill scaffolds this layout automatically.

## Cross-layer dependency direction

```
app/  →  features/  →  lib/  →  (external: db, sdk)
                 ↘  components/ui, components/common
```

- `app` → `features` (allowed)
- `features` → `lib`, `components/*` (allowed)
- `features/A` → `features/B` only through the **barrel** (allowed, use with care)
- `lib` → `features` (**forbidden** — a cross-cutting layer cannot depend on a domain)
- `components/ui` → any feature/lib (**forbidden** — primitives stay pure)

## Data & Security

- **Multi-tenant:** every query is filtered by tenant context (`lib/tenant`). A tenant leak is the most critical bug.
- **RBAC:** permission → role → user. Checks go through `lib/rbac`; validate both in the UI and in the action (UI hiding alone is not security).
- **KVKK:** candidate personal data (phone, email, CV, notes) is masked role-based; export is limited by permission.
- **Soft-delete:** across the wiki, delete ≈ archive; physical deletion is the exception.

## Testing & Quality (recommendation)

- Test pyramid: mostly unit (pure logic, zod schemas, rbac helpers), some integration (server action + data), a few e2e (critical flows: application stage change, job post publishing).
- Accessibility tests on critical components.
- Before merge: `/review-frontend` + the `code-reviewer` agent.
