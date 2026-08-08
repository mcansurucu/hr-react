# Notifications — Module Working Logic

Developer-facing reference for how the Notifications module works. Product spec: [`wiki/10-bildirimler/`](../../wiki/10-bildirimler/) (README + 10.1 header dropdown + 10.2 Notification Center).

- **Feature folder:** `src/features/notifications/`
- **Route:** `/notifications` → [`src/app/(tenant)/notifications/page.tsx`](<../../src/app/(tenant)/notifications/page.tsx>)
- **Status:** static (mock data + client-side interactivity). Backend/real-time wiring is deferred.

## Purpose

The Notification Center is the single place a user follows event-based activity across the ATS — new applications, upcoming interviews, job-post approvals, and contract steps. Each notification links to the related record so the user can act quickly (deep-link).

## Data model

`AppNotification` ([`types.ts`](../../src/features/notifications/types.ts)):

| Field            | Type                   | Notes                                                   |
| ---------------- | ---------------------- | ------------------------------------------------------- |
| `id`             | `string`               |                                                         |
| `type`           | `NotificationType`     | `application \| interview \| job \| contract \| system` |
| `priority`       | `NotificationPriority` | `critical \| high \| normal \| info`                    |
| `title`          | `string`               |                                                         |
| `description`    | `string`               |                                                         |
| `createdAt`      | `string`               | ISO date-time                                           |
| `read`           | `boolean`              | read / unread status                                    |
| `actionRequired` | `boolean`              | drives the "My actions" filter                          |
| `href`           | `string`               | deep-link to the related detail page                    |
| `relatedLabel?`  | `string`               | e.g. `"HR-2041 · Kıdemli Frontend Geliştirici"`         |

The `read` + `actionRequired` pair models the wiki's status axis (Read / Unread / Action required) without a separate enum.

## Status axis & filtering

Two independent filters, combined:

- **View** (`NotificationView`, segmented control): `all` · `unread` · `action` (My actions → `actionRequired === true`).
- **Type** (select): all types or one of the five `NotificationType` values.

Filtering is pure and client-side ([`notifications-screen.tsx`](../../src/features/notifications/components/notifications-screen.tsx), `useMemo`). The filtered list is then grouped by date.

## Date grouping

[`lib.ts`](../../src/features/notifications/lib.ts) buckets notifications into `today` / `week` / `earlier` (`dateBucket`) and `groupByDate` returns ordered, non-empty groups. `relativeTime` renders short Turkish relative labels ("5 dk önce", "Dün", "3 gün önce", then a date).

## Presentation

- **Type → icon + tone:** `NOTIFICATION_TYPE_ICONS` / `NOTIFICATION_TYPE_TONE` in [`constants.ts`](../../src/features/notifications/constants.ts) map each type to a lucide icon and a design-system tone (`primary/success/warning/neutral/muted/destructive`). Tone classes live in [`notification-item.tsx`](../../src/features/notifications/components/notification-item.tsx).
- **Priority:** only `critical` and `high` render a visible badge; `normal`/`info` stay quiet to avoid noise (wiki: "notification blindness").
- **Unread:** a left dot + a subtle row background; the title is medium-weight when unread.
- **Row = deep-link:** the whole row is a `Link` (via an `::after` overlay). Clicking navigates to `href` and marks the item read. The "mark as read" icon button sits at `z-10` above the overlay.

## Interactions (client state)

`NotificationsScreen` is a `"use client"` component holding the notification list in local state:

- **Mark one read** — on row click or the check button.
- **Mark all read** — header button; disabled when `unreadCount === 0`.
- **Empty states** — per-view messages, or "Seçilen kriterlere uygun bildirim bulunamadı." when a type filter yields nothing (wiki 10.2 flows).

Because data is static, these mutations are local only (no persistence).

## Header integration

The header bell ([`app-header.tsx`](../../src/components/common/app-header.tsx)) links to `/notifications` with an unread badge. **Known simplification:** the badge count is currently hardcoded (`5`) and does not sync with the screen's client state. Real integration should source the count from a shared store/query.

## RBAC / tenant / KVKK

Not yet enforced (static). Per wiki 10 Notes ("Permission and access"), every query must be tenant-scoped and a user must only see notifications for records they may access. Enforced at the data layer when [`api/notifications.queries.ts`](../../src/features/notifications/api/notifications.queries.ts) is wired to a real source (see the TODO there).

## Out of scope (deferred)

- Header dropdown quick-panel (wiki 10.1) — the bell currently goes straight to the full page.
- Mute / Pin / Remind later, custom date range, channel preferences (in-app/email/push/Teams) (wiki 10.2).
- Real-time delivery, SLA-based generation, notification preferences under the profile.

## Public API (barrel)

[`index.ts`](../../src/features/notifications/index.ts): `NotificationsScreen`, `getNotifications`, and the `AppNotification` / `NotificationType` / `NotificationPriority` / `NotificationView` types.
