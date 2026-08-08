import type { AppNotification } from "./types";

/**
 * Locale-agnostic descriptor of the notification's age. The consuming component
 * turns it into text — `t("notifications.time.*")` for the relative buckets, or
 * the intl formatter for the absolute-date fallback — so no copy lives here.
 */
export type RelativeTime =
  | { readonly kind: "justNow" }
  | { readonly kind: "minutes"; readonly count: number }
  | { readonly kind: "hours"; readonly count: number }
  | { readonly kind: "yesterday" }
  | { readonly kind: "days"; readonly count: number }
  | { readonly kind: "date"; readonly date: Date };

/** Expresses the notification time in a short, relative form (e.g. "5 dk önce", "Dün"). */
export function relativeTime(
  iso: string,
  now: Date = new Date(),
): RelativeTime {
  const then = new Date(iso);
  const diffMs = now.getTime() - then.getTime();
  const minutes = Math.round(diffMs / 60_000);

  if (minutes < 1) return { kind: "justNow" };
  if (minutes < 60) return { kind: "minutes", count: minutes };

  const hours = Math.round(minutes / 60);
  if (hours < 24) return { kind: "hours", count: hours };

  const days = Math.round(hours / 24);
  if (days === 1) return { kind: "yesterday" };
  if (days < 7) return { kind: "days", count: days };

  return { kind: "date", date: then };
}

export type DateBucket = "today" | "week" | "earlier";

// Date-group labels are localized — resolved in the consuming component via
// `t("notifications.dateGroup.<bucket>")`.

export const DATE_BUCKET_ORDER: DateBucket[] = ["today", "week", "earlier"];

/** Buckets a notification into a time window — for list grouping (wiki 10 Notes). */
export function dateBucket(iso: string, now: Date = new Date()): DateBucket {
  const then = new Date(iso);
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );
  if (then >= startOfToday) return "today";

  const weekAgo = new Date(startOfToday);
  weekAgo.setDate(weekAgo.getDate() - 7);
  if (then >= weekAgo) return "week";

  return "earlier";
}

/** Splits notifications into ordered groups by time window. */
export function groupByDate(
  notifications: AppNotification[],
  now: Date = new Date(),
): { bucket: DateBucket; items: AppNotification[] }[] {
  return DATE_BUCKET_ORDER.map((bucket) => ({
    bucket,
    items: notifications.filter((n) => dateBucket(n.createdAt, now) === bucket),
  })).filter((group) => group.items.length > 0);
}
