# Global Search (Command Palette)

Engineering counterpart to [`wiki/15-global-arama.md`](../../wiki/15-global-arama.md). A ⌘K/Ctrl+K command palette for fast navigation and quick actions across the app.

## Scope

Frontend-only MVP — everything here works without a backend:

| In scope (this module)                                            | Deferred to backend (wiki §5/§6)                                           |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Command palette (open, keyboard nav, empty state)                 | Real multi-record search (candidates, applications, interviews, contracts) |
| **Pages** — real navigation (sidebar + settings sub-pages)        | Unified search endpoint + relevance scoring                                |
| **Actions** — quick actions routing to the nearest existing route | Fuzzy / typo tolerance (search engine)                                     |
| **Jobs** — searched from mock data, links to the job detail       | RBAC-filtered results + KVKK masking of personal data                      |
| **Turkish normalization** (Ayse ↔ Ayşe), partial match            | Server-persisted recents (per user)                                        |
| **Recents** via localStorage                                      | Candidate-facing / public search                                           |

## How it works

```
tenant layout (server)
  getJobs() ──► <SearchProvider jobs={…}>        (client: ⌘K listener + open state)
                  ├─ children (the app)
                  │    └─ <AppHeader> ─► <SearchTrigger>  (opens the palette)
                  └─ <CommandPalette>            (the ⌘K dialog)
```

- **`SearchProvider`** (client, mounted once in the tenant layout) holds the open state, registers the **⌘K / Ctrl+K** shortcut, exposes `useSearch().open`, and renders the palette. `jobs` are fetched on the **server** (`getJobs()` from `@/features/jobs`) and passed in — mock data until a search backend exists.
- **`SearchTrigger`** is the header search field; clicking it (or ⌘K) opens the palette. The real input lives in the palette.
- **`CommandPalette`** (built on shadcn `CommandDialog` = Base UI Dialog + `cmdk`) renders three groups — **Jobs · Pages · Actions** — plus **Recently visited** when the query is empty.

### Result sources

| Group   | Source                                                                                       | Target                                                 |
| ------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Jobs    | `getJobs()` mock data                                                                        | `/jobs/<id>`                                           |
| Pages   | `MAIN_NAV` (`@/config/navigation`) + `SETTINGS_NAV` (`@/features/settings`), labels via i18n | the page route                                         |
| Actions | `SEARCH_ACTIONS` (`lib/actions.ts`)                                                          | nearest existing route (create routes don't exist yet) |

### Key behaviors

- **Turkish-aware filtering** — `lib/normalize.ts` folds ç/ğ/ı/ö/ş/ü to ASCII and lowercases, so "kidemli" matches "Kıdemli". Wired into cmdk via the `Command` `filter` prop over each item's title + keywords.
- **No auto-highlight on open** — cmdk normally auto-selects the first item; a `interactedRef` ignores cmdk's mount-time `onValueChange` until the user moves the mouse or presses an arrow key. Selection resets on each open.
- **Recents** — `hooks/use-recent.ts` persists the last opened items to `localStorage` (`humanore:recent-search`), newest-first, deduped, capped at 6.
- **i18n** — all palette copy lives in the `search` namespace (`src/i18n/messages/*/search.json`).

### Design (command palette look)

The generic `components/ui/command.tsx` primitive is tuned for a palette (command is only used here): big input with a bottom divider, roomy compact items, uppercase group headings, child arrows (`↳`), no item icons. Selection uses `data-[selected=true]:` (value-checked, so only the truly selected item highlights).

The palette dialog itself: dark blurred backdrop (`overlayClassName="bg-black/60 backdrop-blur-sm"`), a 1px grey container border, and a **6px, 50%-transparent white ring outside** the container (`boxShadow: 0 0 0 6px rgba(255,255,255,0.3)`, inline). The ring must be a box-shadow with **no `overflow-hidden` on the container** — `overflow-hidden` clips anything drawn outside the box (this bit us: rings/outlines/glows all silently disappeared until it was removed).

## Files

| File                                                 | Role                                                                               |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `src/features/search/components/search-provider.tsx` | Open state, ⌘K listener, `useSearch()`, renders the palette                        |
| `src/features/search/components/command-palette.tsx` | The dialog: groups, cmdk filter, recents, footer, ring                             |
| `src/features/search/components/search-trigger.tsx`  | Header search field that opens the palette                                         |
| `src/features/search/lib/normalize.ts`               | Turkish normalization + `matches()`                                                |
| `src/features/search/lib/actions.ts`                 | `SEARCH_ACTIONS` quick actions                                                     |
| `src/features/search/hooks/use-recent.ts`            | localStorage recents                                                               |
| `src/features/search/types.ts` · `index.ts`          | Types + barrel                                                                     |
| `src/i18n/messages/*/search.json`                    | `search` i18n namespace                                                            |
| `src/app/(tenant)/layout.tsx`                        | Mounts `SearchProvider` with server-fetched jobs                                   |
| `src/components/ui/command.tsx` · `dialog.tsx`       | Palette-tuned primitive; `dialog` gained an `overlayClassName`/`style` passthrough |

## Open items

- **Backend search** (wiki §5): a single unified endpoint returning candidates/applications/interviews/contracts, with relevance scoring, `pg_trgm`/`unaccent` or a search engine for fuzzy + Turkish handling.
- **RBAC + KVKK**: results must be filtered to the user's tenant/permissions; personal data (phone/e-mail) masked per role.
- **Recents per user** (server-persisted) once auth lands.
- **Candidate/public search** surface.
- **Create routes**: actions like "new job" currently land on the list; point them at real create forms when built.
- Full open-question list: wiki 15 §6.
