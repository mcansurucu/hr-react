---
name: i18n-sync
description: |
  Fill in missing i18n translations and wire up new namespaces for the HumanOre
  message catalogs, using AI to translate — without ever overwriting hand-edited
  values. Use after adding UI strings, a new feature module, or new t() keys, or
  when the pre-commit hook / `pnpm i18n:check` reports i18n drift. Detects what's
  missing deterministically, generates only the gaps, and merges them safely.
argument-hint: "[namespace] (optional — limit to one namespace)"
allowed-tools: "Read, Glob, Grep, Write, Edit, Bash(node scripts/*), Bash(pnpm i18n:*), Bash(./node_modules/.bin/tsc *)"
---

## Sync i18n translations (AI fills gaps, never overwrites)

Goal: bring the message catalogs (`src/i18n/messages/<locale>/<namespace>.json`) back in sync — every key present in the canonical source locale (`tr`) exists, translated, in every other locale; new namespaces get a file + barrel wiring. **Hand-edited translations are never touched.**

Read `docs/modules/LOCALIZATION.md` first for the catalog structure and conventions.

### Architecture you are operating inside

- **`scripts/i18n-scan.mjs`** — deterministic detector (no AI). Tells you exactly what is missing.
- **`scripts/i18n-merge.mjs`** — the ONLY writer. It merges your generated values with a hard _never-overwrite_ guarantee: any key that already exists is preserved. Your job is to produce values for the **gaps only**; the merge enforces safety in code, so you cannot clobber a hand-tuned string even by mistake.

### Steps

1. **Detect.** Run `node scripts/i18n-scan.mjs --json`. Parse the report:
   - `missingKeys` — key exists in `tr`, absent in a target locale → **translate**.
   - `missingNamespaces` — a namespace missing in a target locale → its keys are also in `missingKeys`; the merge will create the file + barrel.
   - `undefinedUsage` — a `t("ns.key")` used in code but **not defined in the source (`tr`) catalog** → the developer added a key without text. You must author the **source (tr) value** too (read the calling component to understand what the string should say), then translate it.
   - `barrelDrift` — a namespace JSON not wired into `index.ts`. Running the merge on that namespace (even with no new keys) regenerates the barrel; if a namespace is on disk but has zero content issues, add a no-op by re-merging its existing shape is unnecessary — instead just note it and, if needed, trigger a barrel regen by merging an empty object for that namespace.
   - `orphanKeys` — advisory only. **Do NOT delete anything.** Report them to the user and let them decide; deletion is destructive and outside this skill's safe path.

   If there is nothing actionable, stop and report "catalogs in sync."

   If a `[namespace]` argument was given, restrict all work to that namespace.

2. **Generate values for the gaps only.**
   - For each `missingKeys` entry, translate `sourceValue` (Turkish) into the target locale. Use the namespace + key path as context (e.g. `jobs.status.draft`, `notifications.empty.unread`).
   - For each `undefinedUsage` key, open the component that uses it (Grep for the key), infer the intended UI copy, write a natural **Turkish** source string, then translate to the other locales.
   - **Preserve ICU placeholders and syntax exactly** — `{count}`, `{name}`, plural `{count, plural, ...}`. Keep the placeholder names identical across locales; only the surrounding words change. Percent/number wrappers follow the locale (e.g. `%{score}` in tr vs `{score}%` in en).
   - Translations must be **natural, correct** product copy — English that a native speaker would write, not literal word-for-word.
   - **Do not translate tenant/data content** (mock job titles, names, descriptions in `api/*.queries.ts`) — that is out of scope; only UI chrome and system enum labels belong in the catalogs.
   - Only include the **missing** keys in your payload. Do not re-emit existing keys (the merge would skip them anyway, but keep the payload minimal).

3. **Merge (safe write).** Write your generated values to a temp JSON file shaped like the catalog, then pipe it in:

   ```jsonc
   // shape — nested, mirrors the catalog
   {
     "en": { "jobs": { "status": { "newKey": "New value" } } },
     "tr": { "jobs": { "status": { "newKey": "Yeni değer" } } }, // only if you authored a source value
   }
   ```

   Run: `node scripts/i18n-merge.mjs < /path/to/payload.json`
   Review its output — it reports `added` (new keys) and `skipped` (existing keys preserved). If it skipped something you expected to add, that key already existed — do not force it; a hand-edited value wins.

4. **Verify.**
   - `node scripts/i18n-scan.mjs --check` → must report `i18n ✓ catalogs in sync`.
   - `./node_modules/.bin/tsc --noEmit` → must exit 0 (use the binary directly; `pnpm` may fail on this repo's dep-check). Type augmentation (`src/global.d.ts`) validates that every `t()` key now resolves.

5. **Report.** Summarize: namespaces created, keys added per locale, any orphan keys the user should review, and confirm existing values were preserved.

### Hard rules

- **Never overwrite** an existing translation. The merge guarantees this; do not try to work around it.
- **Never delete** orphan keys automatically — report and defer to the user.
- **Never touch** `src/i18n/messages/*/index.ts` by hand — the merge regenerates barrels.
- Namespace names are **camelCase** identifiers (e.g. `jobPosts`), matching the JSON filename.
- `tr` is the canonical key shape; every other locale mirrors it.
