# System Settings

Engineering counterpart to [`wiki/13-sistem-ayarlari/`](../../wiki/13-sistem-ayarlari/) (System Settings — Sistem Ayarları). A two-pane master-detail shell that hosts every tenant-level configuration sub-page (company, brand, localization, roles, users, SMTP, e-mail templates, interview settings, integrations, chatbot, …).

## Scope

Frontend-only shell. The **navigation, routing, section headers, and layout are real**; the **content of every sub-page is a placeholder** — no forms, no data, no persistence yet.

| In scope (this module)                                         | Deferred to backend (wiki 13 / wiki 1)                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Config-driven settings nav (groups + items)                    | Real CRUD for each sub-section (company, roles/users, SMTP, templates, …) |
| Two-pane master-detail layout with persistent shell            | Tenant-scoped persistence + per-tenant settings model                     |
| Per-section header (title + description) from i18n             | RBAC gating — showing/hiding sub-pages by role/permission (wiki 1)        |
| Real routing (`/settings/*` segments) + redirect to first item | Localization backend (default language / timezone — wiki 17, see below)   |
| `PageTransition keyBy="path"` on the content pane              | Every section body (currently the shared "coming soon" placeholder)       |

## How it works

```
settings/layout.tsx (server)          two-pane shell, persists across sub-navigation
  ├─ <SettingsNav />        (client)  the left nav — usePathname() for active state
  └─ <PageTransition keyBy="path">    only the content pane re-animates on sub-nav
       └─ children  ──►  settings/<x>/page.tsx  ──►  <SettingsSection itemKey="x" />
```

- **`config.ts`** is the single source of truth. `SETTINGS_NAV` is an array of `SettingsGroup` (5 groups: `general`, `management`, `email`, `recruitment`, `system`), each holding `SettingsItem`s (`{ key, href }`). Route segments are English (`/settings/company`); the visible copy is **not** in the config — only the i18n `key`. `FIRST_SETTINGS_HREF` (first item's href) and `getSettingsItem(key)` are derived helpers.
- **i18n-driven labels.** Neither the nav nor the section header stores a label. Both resolve from the `settings` namespace at render: group headings via `settings.groups.<groupKey>`, and each item's `settings.items.<itemKey>.label` / `.description`. Adding/renaming copy is a catalog edit (wiki 17 / `docs/modules/LOCALIZATION.md`), not a code change.
- **`SettingsNav`** (client — needs `usePathname()`) renders the grouped links. Active state matches `pathname === href || pathname.startsWith(href + "/")`, marked with `aria-current="page"` and a left indicator bar. `aria-label` comes from `settings.navLabel`.
- **`SettingsSection`** (server) is the section shell for a sub-page: it looks the item up by `itemKey`, renders `<h2>` (label) + description from i18n, then `children`. With no `children` it falls back to the shared placeholder card (`settings.placeholder`, "Bu bölüm yakında geliştirilecek."). Real forms will slot in as `children` later.
- **Layout & routing.** `settings/layout.tsx` (server) is the persistent two-pane shell: page title, `SettingsNav`, and the content pane. Per CLAUDE.md **Motion**, the shell must persist while only the pane animates on sub-navigation, so the pane is wrapped in `<PageTransition keyBy="path">` (the top-level tenant `PageTransition` keys by segment and would not re-animate within `/settings`). `settings/page.tsx` `redirect()`s to `FIRST_SETTINGS_HREF`, so bare `/settings` lands on the first section.
- **Sub-pages are uniform.** Every `settings/<x>/page.tsx` is a one-liner returning `<SettingsSection itemKey="<x>" />` with no children — i.e. all 14 currently render the placeholder card.

## Files

| File                                                    | Role                                                                                 |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `src/features/settings/config.ts`                       | `SETTINGS_NAV` (groups + items), key types, `FIRST_SETTINGS_HREF`, `getSettingsItem` |
| `src/features/settings/components/settings-nav.tsx`     | Client left-nav; active state via `usePathname()`; i18n group/item labels            |
| `src/features/settings/components/settings-section.tsx` | Server section shell — i18n title + description, placeholder fallback                |
| `src/features/settings/index.ts`                        | Barrel — exports nav/section components, `SETTINGS_NAV`, helpers, key types          |
| `src/app/(tenant)/settings/layout.tsx`                  | Two-pane shell; `PageTransition keyBy="path"` on the content pane                    |
| `src/app/(tenant)/settings/page.tsx`                    | Redirects `/settings` → `FIRST_SETTINGS_HREF`                                        |
| `src/app/(tenant)/settings/<x>/page.tsx`                | 14 thin sub-pages, each `<SettingsSection itemKey="<x>" />`                          |
| `src/i18n/messages/*/settings.json`                     | `settings` namespace — `title`, `navLabel`, `placeholder`, `groups.*`, `items.*`     |

## RBAC & tenant

Not enforced yet. Per wiki 1 (Yetkiler / Roller / Kullanıcılar / Departmanlar), settings sub-pages are meant to be **shown role-based** — e.g. only an admin sees roles/users/SMTP — and every read/write must be **tenant-scoped** (each tenant has its own company info, brand, templates, result codes, etc.). Today the nav shows all items to everyone and no data is tenant-filtered because there is no backend or auth wired to this module. When RBAC lands, `SETTINGS_NAV` items (or their groups) should be filtered by permission before rendering, and each future section's queries/mutations filtered by the current tenant + permission.

## Open items

- **Real sections.** All 14 sub-pages (company, brand, localization, permissions, roles, users, departments, smtp, email-templates, interview-settings, interview-results, interview-result-codes, integrations, chatbot) are the shared placeholder card. Each needs its own form/list UI, zod schema, server action, and tenant-scoped persistence (wiki 13 + the wiki 1 permission model; interview sub-sections track wiki 13's `9-mulakat-ayarlari`).
- **RBAC gating** — filter nav items/groups and section access by role/permission (wiki 1).
- **Localization section ↔ i18n module.** `/settings/localization` is where the tenant sets its **default language / timezone / date-number format**; that is the still-deferred layer-2/3 backend from `docs/modules/LOCALIZATION.md` (detection-hierarchy step 3 "tenant default"). This module owns the shell; the localization module owns the mechanism — they meet on this page.
- **Roles/users/permissions** overlap directly with wiki 1; when that module is built these three sections likely become surfaces onto it rather than standalone forms.
- Full open-question list: wiki 13 README + each sub-section page.
