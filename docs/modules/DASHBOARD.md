# Dashboard — Module Working Logic

Developer-facing reference for the tenant home / dashboard. Product spec:
[`wiki/12-ana-sayfa-dashboard.md`](../../wiki/12-ana-sayfa-dashboard.md).

- **Feature folder:** `src/features/dashboard/`
- **Route:** `/` → [`src/app/(tenant)/page.tsx`](../../src/app/(tenant)/page.tsx)
- **Status:** static demo (mock series + KPI footers). Backend + remaining wiki
  widgets are deferred.

## Purpose

Give recruiters a first-look summary of the hiring pipeline after login. This
slice ships the **analytics chart cards** (applications + interviews over the
last 30 days) styled to the product theme (`#696cff` / `--chart-1`).

## How it works

1. The thin route renders `DashboardScreen` from `@/features/dashboard`.
2. `getDashboardSummary()` returns two `AnalyticsChart` payloads (demo constants
   today; later: tenant + RBAC filtered aggregates).
3. Each `AnalyticsChartCard` (client) renders a Recharts bar chart via the shared
   `ui/chart` primitive, plus a four-metric footer with trend arrows.
4. Copy comes from the `dashboard` i18n namespace (TR/EN). Metric values that need
   localization (`days` / `minutes` / `percent`) are formatted via
   `dashboard.formats.*`.

## Files

| Path | Role |
| ---- | ---- |
| `components/dashboard-screen.tsx` | Server page composition |
| `components/analytics-chart-card.tsx` | Client chart + KPI footer |
| `api/dashboard.queries.ts` | Summary fetch (mock) |
| `constants.ts` | Demo series + metrics |
| `types.ts` | Domain types |

## RBAC / tenant

Every real query must filter by tenant and the viewer's permissions (wiki 12:
İK Uzmanı sees owned posts; managers see team aggregates). Mock data is not yet
scoped.

## Open items

- Wire remaining wiki Level-1 widgets (action queue, upcoming interviews list,
  recent activity).
- Replace demo series with backend aggregates.
- Role-personalized chart visibility.
