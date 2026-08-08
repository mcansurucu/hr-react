# Job Posts — Module Working Logic

Developer-facing reference for how the Job Posts (İlanlar) module works. Product spec: [`wiki/6-ilanlar/`](../../wiki/6-ilanlar/) and PRD [`docs/prd/01_JOB_POSTS.md`](../prd/01_JOB_POSTS.md).

- **Feature folder:** `src/features/jobs/`
- **Routes:**
  - `/jobs` (list) → [`src/app/(tenant)/jobs/page.tsx`](<../../src/app/(tenant)/jobs/page.tsx>)
  - `/jobs/[id]` (detail) → [`src/app/(tenant)/jobs/[id]/page.tsx`](<../../src/app/(tenant)/jobs/[id]/page.tsx>)
- **Status:** static (mock data + client-side filtering). Backend wiring is deferred. The detail page is read-only.

## Purpose

The job posts list is the recruiter's entry point: every open/closed position with its department, location, work model, status, and application count. It is the first screen of "Slice A" (the recruiter core loop). Selecting a row opens the read-only **detail page** (`/jobs/[id]`) — the full post plus its audit history.

## Data model

`Job` ([`types.ts`](../../src/features/jobs/types.ts)) — the list-row summary model:

| Field              | Type             | Notes                                                         |
| ------------------ | ---------------- | ------------------------------------------------------------- |
| `id`               | `string`         |                                                               |
| `referenceNo`      | `string`         | e.g. `HR-2041`                                                |
| `title`            | `string`         |                                                               |
| `department`       | `string`         |                                                               |
| `location`         | `string`         |                                                               |
| `workModel`        | `WorkModel`      | `onsite \| hybrid \| remote \| field \| rotational`           |
| `seniorityLevel`   | `SeniorityLevel` | `intern \| junior \| specialist \| senior \| lead \| manager` |
| `status`           | `JobStatus`      | see state machine below                                       |
| `applicationCount` | `number`         |                                                               |
| `deadline`         | `string \| null` | ISO date; `null` if not published                             |
| `ownerName`        | `string`         |                                                               |

`JobDetail extends Job` ([`types.ts`](../../src/features/jobs/types.ts)) adds the fields spread across the detail tabs: `employmentType` (Çalışma Şekli), `publishedAt`, `deadlineTime`, `channels` (İlan Kanalı), `hiringReason` (İşe Alım Nedeni), `isDisabilityPost` (Engelli İlanı), `slug` (public URL), `description` (6.1.1); `hiddenCriteria` (6.1.2); `interviews` (`JobInterview[]`, 6.1.4); `recommendedCandidates` (`RecommendedCandidate[]`, 6.1.5); `authorizedUsers` (6.1.3); and `history` (`JobHistoryEntry[]`, 6.3). Fetched by [`getJobById`](../../src/features/jobs/api/jobs.queries.ts) — wrapped in React `cache` so the detail layout and each tab page share one lookup; `getJobs` projects each detail down to the `Job` summary via `toSummary`.

## Status state machine

`JobStatus` ([`types.ts`](../../src/features/jobs/types.ts)): `draft · pending_review · published · paused · closed · rejected · archived`.

Canonical transitions (PRD 01, decision D3):

- **draft → pending_review** — submitted for approval.
- **pending_review → published** — approved and live.
- **pending_review → rejected → draft** — a rejected post automatically drops back to Draft (D3.1) so it can be revised and resubmitted.
- **published → paused / closed** — lifecycle after going live.
- **editing a published post → pending_review** — publishing an edit re-triggers approval (D3.2).
- **→ archived** — soft-delete (archive ≈ delete across the wiki).

Labels, tones, icons, and the filter order are centralized in [`constants.ts`](../../src/features/jobs/constants.ts) (`JOB_STATUS_LABELS`, `JOB_STATUS_TONE`, `JOB_STATUS_ORDER`) and rendered by [`job-status-badge.tsx`](../../src/features/jobs/components/job-status-badge.tsx).

## Remaining-time logic

[`lib.ts`](../../src/features/jobs/lib.ts):

- `getRemainingDays(deadline)` — days until the deadline, or `null` if not published.
- `remainingLabel(days)` — "—" / "Doldu" / "N gün".
- `remainingTone(days)` — `>7` success · `3–7` warning · `0–3` destructive · none muted. Color never carries meaning alone; it is always paired with text (PRD 06 / WCAG).

## Presentation & filtering

`JobsScreen` ([`jobs-screen.tsx`](../../src/features/jobs/components/jobs-screen.tsx)) is a `"use client"` component holding search, status filter, and table density in local state; filtering is a pure `useMemo` over the `jobs` prop (search matches title / reference / department).

Rendering goes through the shared [`DataTable`](../../src/components/common/data-table.tsx): [`jobs-table.tsx`](../../src/features/jobs/components/jobs-table.tsx) only defines the `DataTableColumn<Job>[]` config and delegates all table styling (spacing, header separation, density) to the shared component.

**Row navigation:** the title cell is a real `<Link>` to `/jobs/[id]` (the keyboard-accessible target), and the whole row is clickable via `DataTable`'s `onRowClick` (a pointer-only enhancement). The application-count cell is a separate `<Link>` to `/applications?job=[id]` (wiki 6 §2.1 — "Başvuru Sayısı" is its own navigation) and calls `stopPropagation` so it doesn't fall through to the row.

## Detail page (`/jobs/[id]`) — tabbed

The detail page follows the wiki's **tab structure** (6.1 İlan Tanımlama Ekranı; 6.3 "Geçmiş sekmesi"). Tabs are **URL-addressable** nested routes so deep links, back/forward, and shareable URLs work (consistent with wiki 4.1's "her tab kendi URL'sine sahip").

Route layout under [`src/app/(tenant)/jobs/[id]/`](<../../src/app/(tenant)/jobs/[id]>):

- `layout.tsx` — fetches the job (`getJobById`, `notFound()` on miss), renders the persistent [`JobDetailHeader`](../../src/features/jobs/components/job-detail-header.tsx) (title, ref, status, remaining-time, disability badge, actions) + [`JobDetailTabs`](../../src/features/jobs/components/job-detail-tabs.tsx) (URL-active tab bar), and wraps `{children}` in a `PageTransition keyBy="path"` so only the panel animates on tab change (the header + tabs persist).
- `page.tsx` — redirects the bare `/jobs/[id]` to the default tab (`DEFAULT_JOB_DETAIL_TAB` = `detaylar`).
- One `page.tsx` per tab segment, each fetching the (React-`cache`d) job and rendering its panel.

Tabs → panels (`components/tabs/`), all Server Components:

| Segment            | Tab              | Panel                                                                                                                        | Wiki  |
| ------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----- |
| `detaylar`         | İlan Detayları   | `DetaylarPanel` — description + field grid (`<dl>`)                                                                          | 6.1.1 |
| `ek-ozellikler`    | Ek Özellikler    | `EkOzelliklerPanel` — hidden scoring criteria (not shown to candidates)                                                      | 6.1.2 |
| `yetkililer`       | Yetkililer       | `YetkililerPanel` — post-level view-access users                                                                             | 6.1.3 |
| `mulakat-ayarlari` | Mülakat Ayarları | `MulakatAyarlariPanel` — ordered interview stages                                                                            | 6.1.4 |
| `onerilen-adaylar` | Önerilen Adaylar | `OnerilenAdaylarPanel` — candidate rediscovery + match scores                                                                | 6.1.5 |
| `gecmis`           | Geçmiş           | `GecmisPanel` — audit timeline via [`job-history-timeline.tsx`](../../src/features/jobs/components/job-history-timeline.tsx) | 6.3   |

Only [`copy-url-button.tsx`](../../src/features/jobs/components/copy-url-button.tsx) (Clipboard API) and `JobDetailTabs` (needs `usePathname`) are client leaves. Management actions (**Önizleme**, **Düzenle**, **Kullanıcı ekle**, **Mülakat ekle**, **İlana aktar**, **Önerilen adayları getir**) are presentational until backend/auth is wired.

## RBAC / tenant

Not yet enforced (static). Per PRD Foundation §1-2, every query must be filtered by the current tenant + RBAC ("own department" scope). Enforced at the data layer when [`api/jobs.queries.ts`](../../src/features/jobs/api/jobs.queries.ts) is wired to a real source (see the TODO there).

## Out of scope (deferred)

All detail tabs render (read-only), but their **mutations** and dependent surfaces are deferred until backend/auth:

- Job post creation / **edit** form + auto-save (wiki 6.1 / 6.1.1) — the "Düzenle" affordance has no target yet.
- **Önizleme** (candidate-facing preview) — wiki 5.1 surface.
- **Status-change flow** (reason popup + mutation, wiki 6.1/6.2) and the **approval** mechanism UI (wiki 6.2). Geçmiş shows history but the page does not yet mutate status.
- Tab write-actions: **Kullanıcı ekle** (Yetkililer), **Mülakat ekle** (Mülakat Ayarları), **Önerilen adayları getir** / **İlana aktar** (Önerilen Adaylar) — presentational.
- List **filters** beyond search + status (date range, owner, work model, etc. — wiki 6 §2.2).
- Server-side pagination/sorting (the `DataTable` call surface is ready to back with TanStack Table without changing callers).

## Public API (barrel)

[`index.ts`](../../src/features/jobs/index.ts): `JobsScreen`, `JobStatusBadge`, `getJobs`, `getJobById`; the detail-page pieces `JobDetailHeader`, `JobDetailTabs`, and the tab panels `DetaylarPanel` / `EkOzelliklerPanel` / `YetkililerPanel` / `MulakatAyarlariPanel` / `OnerilenAdaylarPanel` / `GecmisPanel`; `DEFAULT_JOB_DETAIL_TAB`; and the `Job` / `JobDetail` / `JobStatus` / `WorkModel` / `SeniorityLevel` / `EmploymentType` / `JobChannel` / `HiringReason` / `JobAuthorizedUser` / `JobHistoryEntry` / `JobInterview` / `RecommendedCandidate` types.
