import type { JobStatus } from "./types";

/** Badge tone — maps to the design-system status colors (PRD 06). */
export type StatusTone =
  "success" | "warning" | "neutral" | "muted" | "destructive";

// Enum display labels live in the `jobs` i18n namespace and are resolved in the
// consuming components with `t("status.<value>")`, `t("workModel.<value>")`, etc.

export const JOB_STATUS_TONE: Record<JobStatus, StatusTone> = {
  published: "success",
  pending_review: "warning",
  paused: "warning",
  draft: "neutral",
  closed: "muted",
  archived: "muted",
  rejected: "destructive",
};

/** Ordered status list for use in filter menus. */
export const JOB_STATUS_ORDER: JobStatus[] = [
  "published",
  "pending_review",
  "draft",
  "paused",
  "closed",
  "rejected",
  "archived",
];

/** Base of the public candidate-facing job URL (wiki 6.1.1 "nihai url"). */
export const PUBLIC_JOB_URL_BASE = "https://hr.humanore.com/humanore/jobs";

/**
 * Detail-page tabs (wiki 6.1). Each is a URL-addressable route segment under
 * `/jobs/[id]/`; the first is the default the bare `/jobs/[id]` redirects to.
 * `labelKey` resolves against the `jobs` i18n namespace (`t(tab.labelKey)`).
 */
export const JOB_DETAIL_TABS = [
  { segment: "detaylar", labelKey: "tabs.details" },
  { segment: "ek-ozellikler", labelKey: "tabs.extras" },
  { segment: "yetkililer", labelKey: "tabs.authorized" },
  { segment: "mulakat-ayarlari", labelKey: "tabs.interviews" },
  { segment: "onerilen-adaylar", labelKey: "tabs.recommended" },
  { segment: "gecmis", labelKey: "tabs.history" },
] as const;

export const DEFAULT_JOB_DETAIL_TAB = JOB_DETAIL_TABS[0].segment;
