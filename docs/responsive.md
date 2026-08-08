# Responsiveness — HumanOre

The single reference for how the app behaves across screen sizes and the rule
every component follows. Like [Motion](../CLAUDE.md#motion), most of it is
automatic: the app shell gives every page a working mobile frame, so a new page
needs no extra wiring to be usable on a phone — you only keep your own content
from breaking.

## Product constraint (from the wiki)

Two audiences, two policies — straight from the information-architecture spec:

- **Internal users (HR — `(tenant)` — and platform admin — `(admin)`)** —
  `wiki/4-bilgi-mimarisi/4.1-tenant-ic-kullanici.md:102`: _"iç kullanıcı tarafı
  desktop için optimize edilir. Tablet'te kullanılabilir; mobilde sınırlı
  destek."_ → **Desktop-first. Tablet usable. Mobile = limited support** (must
  not break, but not a bespoke mobile UX).
- **Candidates (external — `(candidate)` / `features/candidate-portal`)** —
  `wiki/4-bilgi-mimarisi/4.2-tenant-dis-kullanici-aday.md:15,128`: all candidate
  screens are **mobile-first** and must fully work on mobile.

So the policy is chosen by route group: `(tenant)` / `(admin)` = desktop-first
with a working mobile fallback; `(candidate)` = mobile-first.

## What "limited mobile support" means (the baseline)

Limited support is a **floor, not a redesign**. Every desktop component still has
to clear that floor on small screens. At **375px** wide, a tenant screen must
have:

- **No horizontal page scroll** — nothing overflows the right edge.
- **Nothing overlapping or clipped** — text, controls, and actions stay readable
  and reachable.
- **All actions usable** — tap targets aren't too small, menus open.

It does **not** require a redesigned mobile layout. Graceful degradation —
single-column stack, horizontal scroll on wide content — is enough.

## The shell already handles the frame

Page authors inherit a working mobile frame for free:

- **Sidebar** → below `md` (768px) the nav becomes an off-canvas Sheet (shadcn
  primitive); it opens from the hamburger and **closes on navigation**
  (`src/components/common/app-sidebar.tsx`, `sidebar-toggle.tsx`).
- **Header** → the search collapses to an icon button next to notifications, and
  the toggle becomes a hamburger (`app-header.tsx`,
  `src/features/search/components/search-trigger.tsx`).
- **Page padding** → `PageContainer` gives `p-4 sm:p-6`
  (`src/components/common/page-container.tsx`).
- **Page transitions** → size-agnostic (see [Motion](../CLAUDE.md#motion)).

You only keep **your own content** from breaking below the header.

## Breakpoints

Tailwind defaults. The one that matters most is **`md` = 768px**, the shell's
mobile↔desktop switch. The `useIsMobile()` hook (`src/hooks/use-mobile.ts`)
mirrors the same 768px threshold for JS-driven behavior (e.g. closing the mobile
Sheet on tap). **Keep CSS `md:` and `useIsMobile` in agreement** — don't
introduce a different pixel value for "mobile".

| Prefix | Min width | Typical use                                    |
| ------ | --------- | ---------------------------------------------- |
| `sm`   | 640px     | small tweaks (padding, show/hide a wordmark)   |
| `md`   | 768px     | **mobile ↔ desktop layout switch** (the shell) |
| `lg`   | 1024px    | multi-column dashboards / master-detail        |
| `xl`   | 1280px    | wide dashboards                                |

## Rules (do / don't)

**Do**

- **Breakpoint-prefix multi-column grids** — `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`,
  never a bare `grid-cols-4`.
- **Let wide content scroll** — tables built on the shared `ui/table.tsx` already
  wrap in `overflow-x-auto`; keep using it. For any other wide block, wrap it in
  an `overflow-x-auto` container. The **page body must never scroll horizontally**.
- **Use fluid widths** — `w-full` + `max-w-*`, flex/grid. Charts (once added) go
  in `<ResponsiveContainer width="100%">`; never a fixed `width` in px.
- **Scope desktop-only affordances behind `md:`** so mobile is untouched — e.g.
  the centered search bar is `md:absolute …` while the compact icon is the base
  style; the sidebar-toggle's desktop alignment nudge is `md:-ml-1`.
- **Verify at 375 / 768 / 1280 px** before merge.

**Don't**

- Fixed pixel widths on **layout containers** (`w-[960px]`) — they overflow small
  screens. (Small fixed sizes on primitives — a 40px icon button — are fine.)
- A bare multi-column `grid-cols-*` with no breakpoint prefix.
- `absolute` / `w-full` overlays that cover header content on narrow screens
  (the original centered-search-bar bug).
- A different "mobile" threshold than the shell's 768px.

## Candidate portal exception

Everything under `src/app/(candidate)/` / `features/candidate-portal` is
**mobile-first**: design and verify at 375px first, then scale up. Most
candidates are on phones and every flow must fully work there (wiki 4.2).

## How this is enforced

Unlike [i18n](modules/LOCALIZATION.md) and [module docs](modules/README.md),
responsiveness is **not deterministically lintable** — a bare `grid-cols-2` is
often correct — so there is **no scanner**. It is enforced through the review
flow instead:

- **`/new-component`** bakes the mobile baseline into every new component.
- **`/review-frontend`** checks it as part of the design-system axis.
- The **`design-reviewer`** agent audits responsive behavior on new screens.

Verify manually by narrowing the viewport (or delegating to the `design-reviewer`
agent) before merge.
