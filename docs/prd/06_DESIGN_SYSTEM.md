# 06 — Design System (Foundation)

> A modern, minimalist ("calm design") design-token layer. Not a separate "theme"; the system itself. It sits on top of shadcn/ui + Tailwind CSS v4. Decisions: overall feel = Linear/Notion calm ✅ · accent `#696cff` · font **Inter** · **light-first** (dark in parallel).

## 1. Principles

- **Calm / minimalist:** by default everything unnecessary is hidden; show just enough information to let the user make the next decision (progressive disclosure).
- **Hairline > shadow:** 0.5px borders carry the structure; shadow only on floating layers (popover/dialog).
- **Neutral + a single accent:** a grayscale base + a single accent. **The accent is a token** — since HumanOre is white-label, each tenant can apply its own color; `#696cff` is only the HumanOre default.
- **Color = meaning:** color never carries meaning on its own → status = color **+ icon + text** (WCAG 2.1 AA, Foundation §7).
- **Density is a feature:** a compact/comfortable option in data-dense tables.
- **Restraint:** at most **one** accent-filled button per screen; the rest neutral.

## 2. Color

### Accent (primary) — `#696cff` (white-label token)

| Role                                   | Light     | Dark      |
| -------------------------------------- | --------- | --------- |
| primary (fill)                         | `#696cff` | `#7d80ff` |
| primary-hover                          | `#585bef` | `#8f92ff` |
| on-primary (text on top)               | `#ffffff` | `#ffffff` |
| accent-bg (faint tint / hover surface) | `#edeefe` | `#23233a` |
| text-accent (link/text)                | `#4f52d6` | `#c7c8ff` |

> Ramp (if needed): `50 #f0f0ff · 100 #e0e1ff · 200 #c7c8ff · 400 #696cff · 600 #4f52d6 · 800 #35379e · 900 #21226b`. For text, 400 (`#696cff`) does not pass AA on a white background → use **600** for text/links.

### Neutral base (Zinc-like)

| Role                      | Light     | Dark      |
| ------------------------- | --------- | --------- |
| page (surface-0)          | `#f8f8f9` | `#0c0c0e` |
| card / panel (surface-2)  | `#ffffff` | `#161618` |
| muted surface (surface-1) | `#f2f2f4` | `#1f1f22` |
| border (hairline)         | `#e6e6e9` | `#26262a` |
| border-strong             | `#d4d4d8` | `#34343a` |
| text-primary              | `#18181b` | `#f4f4f5` |
| text-secondary            | `#52525b` | `#a1a1aa` |
| text-muted                | `#a1a1aa` | `#71717a` |

### Status (semantic) — tint + dark text (+ icon required)

| Status                   | bg (light)   | text (light)          | Icon              |
| ------------------------ | ------------ | --------------------- | ----------------- |
| success (Published)      | `#e9f6ee`    | `#1a7f47`             | `circle-check`    |
| warning (Pending Review) | `#fbf0e2`    | `#b25e09`             | `clock`           |
| danger (critical/time)   | `#fdeceb`    | `#c0392b`             | `alert-circle`    |
| neutral (Draft/Closed)   | `—` (border) | `#52525b` / `#a1a1aa` | `pencil` / `lock` |

**Remaining time:** text + color together — `>7 days` green · `3–7 days` amber · `0–3 days` red · not published gray "—".

## 3. Typography — Inter

- Font: **Inter** (`next/font/google`), fallback system sans.
- Weight **only 400 and 500** (not heavy, headings included). Do not use 600+.
- Scale: page title 18–20 · section 15–16 · body 14 · table 13 · meta 12 · **min 11px**.
- Numbers in tables use **`tabular-nums`** (`font-feature-settings: "tnum"`) — for column alignment.
- **Sentence case** everywhere (no Title Case / ALL CAPS).

## 4. Spacing & Corners

- **4/8px grid.** Scale: 4 · 8 · 12 · 16 · 24 · 32.
- Tight but consistent padding in dense tables (8/12px), 16/24 in spacious areas.
- Radius: controls `8px` (`--radius`), cards `12px`. No radius on a single-side border.

## 5. Elevation

- Flat surfaces + **hairline**. Card = white + 0.5px border + 12px radius; no shadow.
- Shadow only on a floating layer: `0 8px 24px rgba(0,0,0,.12)` (popover/menu), `0 16px 40px rgba(0,0,0,.16)` (dialog). At most two floating layers at once.

## 6. Density

- **comfortable** (default): row ~44px, cell padding 12px.
- **compact**: row ~34px, cell padding 8px.
- A single switch (user preference) changes all tables; the preference is stored per user.

## 7. Component & Code Standards

### shadcn/ui-first (required)

- **All UI primitives come from shadcn/ui.** If a needed component is not in the project, **do not hand-write it** → add it with `pnpm dlx shadcn@latest add <component>`, then use it.
- Feature components are **composed** from these primitives; do not reinvent the primitive or hand-edit `components/ui`.

### Icons: `lucide-react`

- The icon library is **lucide-react** (the shadcn default). Each icon is imported by name: `import { Search, Plus } from "lucide-react"`. Size/color via Tailwind (`className="size-4 text-muted-foreground"`).
- Decorative icons are `aria-hidden`; icon-only buttons get an accessible name (`aria-label` / `sr-only`).
- _(The PRD mockups above were drawn with Tabler icons due to a constraint of the preview tool; the real code uses **lucide**.)_

### Modularity & reuse (required — no hardcoded/spaghetti)

- **No hardcoded values:** embedding hex/px/string → color/spacing **token** + user text **i18n key**.
- **Every repeated UI piece is a shared component** (`src/components/common` or shadcn `components/ui`); copy-paste is prohibited.
- **Single responsibility:** a component does one job; no bloated files. Business logic in a **hook** (`use-*`), presentation in a **component**.
- **Boundaries:** feature components are exposed only from the barrel (`@/features/<x>`); no deep imports (see `docs/frontend-architecture.md`).
- **Forms:** `react-hook-form` + `zod` (shadcn `Form`); no manual state/validation.
- Server Component by default; `"use client"` only on interaction, at the leaf level.

### Behavior rules

- **Button:** 1 primary (accent) per screen; the rest `secondary`/`ghost`. Sentence case, verb-first ("Create job post").
- **Input/Select:** 36px, accent ring on focus.
- **Table:** hairline; header `muted` 12px; numbers right-aligned + tabular; column selector + density; secondary action in the end-of-row "…" menu.
- **Badge:** tint + dark text + icon; never color alone.
- **Empty/loading/error states on every screen** (Skeleton; empty state = a verb CTA).
- **Avatar:** an initials circle.

### Component inventory (UI element → shadcn component)

| UI element                                            | shadcn component (`add ...`)                            |
| ----------------------------------------------------- | ------------------------------------------------------- |
| Button, actions                                       | `button`                                                |
| Text/number/multiline input                           | `input`, `textarea`                                     |
| Dropdown selection                                    | `select`                                                |
| Searchable/multi-select (channel, authorizer)         | `command` + `popover` (combobox), `badge`               |
| Checkbox / switch                                     | `checkbox`, `switch`                                    |
| Date/time (application deadline)                      | `popover` + `calendar`                                  |
| Data table (job post/application/candidate)           | `table` + TanStack Table (sorting/filtering/pagination) |
| Status / match score badge                            | `badge`                                                 |
| Tabs (profile, form steps)                            | `tabs`                                                  |
| Modal / pop-up (interview result, application report) | `dialog`                                                |
| Side panel (filter, quick detail)                     | `sheet`                                                 |
| Row action menu "…"                                   | `dropdown-menu`                                         |
| ⌘K global search                                      | `command` (+ `dialog`)                                  |
| Notification dropdown                                 | `popover`                                               |
| Toast / feedback                                      | `sonner`                                                |
| Critical confirmation (delete / change status)        | `alert-dialog`                                          |
| Avatar / initials                                     | `avatar`                                                |
| Card / summary (KPI, candidate panel)                 | `card`                                                  |
| Loading skeleton                                      | `skeleton`                                              |
| Tooltip (icon actions)                                | `tooltip`                                               |
| Separator                                             | `separator`                                             |
| Form + validation                                     | `form` (react-hook-form + zod)                          |
| Pagination                                            | `pagination`                                            |

> Rule: when a component from this table is needed, **`shadcn add` first**, then compose. If a need not in the list arises, check the shadcn catalog first.

## 8. Patterns

- **Command palette (⌘K):** global search + navigation (exactly as wiki 15 "Global Search"). A search field in the top bar, `⌘K` shortcut.
- **Progressive disclosure:** show the minimum columns/fields; the rest behind "…" / "More".
- **Left nav + top bar:** a thin left navigation, with search · notifications · profile at the top (wiki 4.1 IA).
- **Skeleton loading**, meaningful empty/error states (mandatory in every module).

## 9. Light-first + Dark parity

- Default **light** (a recruiter tool). Dark is not a filter; it is a **separately tuned, parallel token set** (§2 dark columns).
- Mechanical test: if the background were black, would every text still be readable? (use tokens, hardcoded hex prohibited.)

## 10. Accessibility (WCAG 2.1 AA)

- Text contrast ≥ 4.5:1 (large ≥ 3:1); accent text/link at the 600 stop.
- Visible focus (accent ring); full keyboard access; `aria-label` on icon-only buttons.
- Meaning via color + icon + text; `prefers-reduced-motion` is respected.

## 11. Implementation — `globals.css` (shadcn/ui + Tailwind v4)

The initial token block (hex; can be converted to OKLCH for Tailwind v4). The accent is overridden by the tenant.

```css
:root {
  --radius: 0.5rem;
  --background: #f8f8f9;
  --foreground: #18181b;
  --card: #ffffff;
  --card-foreground: #18181b;
  --popover: #ffffff;
  --popover-foreground: #18181b;
  --muted: #f2f2f4;
  --muted-foreground: #52525b;
  --primary: #696cff;
  --primary-foreground: #ffffff;
  --accent: #edeefe;
  --accent-foreground: #4f52d6;
  --border: #e6e6e9;
  --input: #e6e6e9;
  --ring: #696cff;
  --success: #1a7f47;
  --success-bg: #e9f6ee;
  --warning: #b25e09;
  --warning-bg: #fbf0e2;
  --destructive: #c0392b;
  --destructive-bg: #fdeceb;
}
.dark {
  --background: #0c0c0e;
  --foreground: #f4f4f5;
  --card: #161618;
  --card-foreground: #f4f4f5;
  --popover: #161618;
  --popover-foreground: #f4f4f5;
  --muted: #1f1f22;
  --muted-foreground: #a1a1aa;
  --primary: #7d80ff;
  --primary-foreground: #ffffff;
  --accent: #23233a;
  --accent-foreground: #c7c8ff;
  --border: #26262a;
  --input: #26262a;
  --ring: #7d80ff;
  --success: #56d38a;
  --success-bg: #13291d;
  --warning: #e0a34a;
  --warning-bg: #2a2011;
  --destructive: #e57368;
  --destructive-bg: #2a1512;
}
```

White-label: `--primary`, `--primary-foreground`, `--accent`, `--accent-foreground`, `--ring` are filled at **runtime** from the tenant theme (Foundation §5). The other neutral/status tokens are fixed.

## 12. Resources

- [shadcn/ui — Theming](https://ui.shadcn.com/docs/theming) · [tweakcn theme editor](https://tweakcn.com/)
- [SaaS UI trends 2026](https://www.saasui.design/blog/7-saas-ui-design-trends-2026) · [Dashboard patterns 2026](https://www.925studios.co/blog/saas-dashboard-design-examples-2026)
- [Enterprise data tables — Pencil & Paper](https://www.pencilandpaper.io/articles/ux-pattern-analysis-enterprise-data-tables) · [Data table UI — Setproduct](https://www.setproduct.com/blog/data-table-ui-design)
