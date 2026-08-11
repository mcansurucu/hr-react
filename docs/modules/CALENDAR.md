# Calendar — Module Working Logic

Developer-facing reference for the tenant interview calendar. Product spec:
[`wiki/10-takvim.md`](../../wiki/10-takvim.md).

- **Feature folder:** `src/features/calendar/`
- **Route:** `/calendar` → [`src/app/(tenant)/calendar/page.tsx`](../../src/app/(tenant)/calendar/page.tsx)
- **Status:** static demo (Schedule-X week/day/month + mock interviews/availability).
  Outlook sync and wiki modals are deferred.

## Purpose

Let recruiters see and navigate interview slots and job-scoped availability in a
week-first grid, themed to HumanOre (`#696cff` primary chrome; red interviews /
green availability).

## How it works

1. The thin route renders `CalendarScreen` from `@/features/calendar`.
2. `getCalendarBoard()` returns jobs + timed events (demo constants today).
3. `CalendarBoard` (client) mounts **Schedule-X** with Temporal zoned times
   (`Europe/Istanbul`), custom toolbar, and a React `timeGridEvent` slot.
4. **Add availability** opens a left `Sheet` (wiki 10 — ilan bazlı müsaitlik)
   with date/time/all-day/job fields; submit appends green availability blocks
   to the in-memory event list.
5. Job filter updates the events service list client-side. Copy lives in the
   `calendar` i18n namespace (TR/EN).

## Library

[Schedule-X](https://schedule-x.dev/) (`@schedule-x/react` + `theme-default` +
`events-service` + `calendar-controls` + `temporal-polyfill`).

## Files

| Path | Role |
| ---- | ---- |
| `components/calendar-screen.tsx` | Server page shell |
| `components/calendar-board.tsx` | Schedule-X app + filter state |
| `components/calendar-toolbar.tsx` | Nav / views / job filter / actions |
| `components/calendar-time-grid-event.tsx` | Custom event cell |
| `api/calendar.queries.ts` | Board fetch (mock) |
| `constants.ts` | Demo week events (10–14 Aug 2026) |

## RBAC / tenant / KVKK

Real queries must filter by tenant and calendar permissions (own / department /
tenant — wiki 1.1). Candidate names on interview blocks are personal data;
mask by role when connecting an API.

## Open items

- Outlook / Teams sync + “smart overlay” busy slots (wiki 10).
- Block-time and job-availability modals + save/clear wiring.
- Search and type filters from the wiki.
