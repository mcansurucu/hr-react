# Module Docs

Per-module **"how it works"** engineering documentation — the developer-facing counterpart to the product spec in [`wiki/`](../../wiki/README.md). Each shipped module gets one file describing its working logic: data model, states, filtering/presentation, interactions, and RBAC/tenant/KVKK rules.

## Convention

- One file per module, named `SCREAMING_SNAKE_CASE.md` in English: `NOTIFICATIONS.md`, `JOB_POSTS.md`, `REPORTS.md`, `CALENDAR.md`, …
- Add/update the doc when the module is built or changed — keep it in sync with the code.
- Link to the relevant `wiki/` spec and `docs/prd/` page at the top.

## Index

**This table is the source of truth** for `scripts/docs-scan.mjs`: every `src/features/<x>` folder must have a row here whose `Doc` file exists. Adding a module → add a row + its doc (the `/new-module` and `/document-module` skills do this; the pre-commit hook warns if it's skipped). The `Feature` column is the `src/features/<name>` folder, or `—` for cross-cutting docs with no single feature folder.

| Module        | Feature         | Doc                                  | Route            | Status |
| ------------- | --------------- | ------------------------------------ | ---------------- | ------ |
| Dashboard     | `dashboard`     | [DASHBOARD.md](DASHBOARD.md)         | `/`              | static |
| Calendar      | `calendar`      | [CALENDAR.md](CALENDAR.md)           | `/calendar`      | static |
| Job Posts     | `jobs`          | [JOB_POSTS.md](JOB_POSTS.md)         | `/jobs`          | static |
| Notifications | `notifications` | [NOTIFICATIONS.md](NOTIFICATIONS.md) | `/notifications` | static |
| Settings      | `settings`      | [SETTINGS.md](SETTINGS.md)           | `/settings`      | static |
| Global Search | `search`        | [SEARCH.md](SEARCH.md)               | header · ⌘K      | static |
| Localization  | `—`             | [LOCALIZATION.md](LOCALIZATION.md)   | cross-cutting    | active |
