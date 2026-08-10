# Calendar — Module Working Logic

Developer-facing reference for the Calendar (Takvim) module. Product spec: [`wiki/10-takvim.md`](../../wiki/10-takvim.md).

- **Feature folder:** `src/features/calendar/`
- **Route:** `/calendar` → [`src/app/(tenant)/calendar/page.tsx`](<../../src/app/(tenant)/calendar/page.tsx>)
- **Status:** static UI shell (mock participants / slots). Outlook / Teams sync is deferred.

## Purpose

Recruiter availability and interview planning surface. The current slice ports the legacy MyCalendar **top chrome** (participant filter, legend, period navigation, Ay/Hafta/Gün toggle, job filter, save/clear) into Theme 1 styling under the shared `PageHero`, plus a week/day slot grid for selecting available windows.

## How it works

1. Server page loads mock participants, jobs, and slots via `getCalendar*`.
2. `CalendarScreen` owns view/anchor/selection state.
3. Week/day grids render 07:00–19:00 half-hour cells; clicking toggles `available` ↔ `selected`. `busy` / `blocked` cells are non-interactive.
4. Month view shows a placeholder until the monthly overlay from the wiki is implemented.

## Files

| Path | Role |
| ---- | ---- |
| `components/calendar-screen.tsx` | Page hero + toolbars + view state |
| `components/calendar-week-grid.tsx` | Week/day slot table |
| `api/calendar.queries.ts` | Mock reads |
| `lib.ts` | Week math / formatting |
| `constants.ts` | Views, slot window |

## RBAC / tenant

Queries must eventually filter by tenant + calendar permissions (own / department / tenant — wiki 1.1). Not enforced in the mock layer.

## Open items

- Outlook / Teams sync and real busy overlays
- Month view + smart density overlay
- Persist selections (ilan bazlı müsaitlik) and “Zamanı Bloke Et”
- Wire filter sheet behind the sliders button
