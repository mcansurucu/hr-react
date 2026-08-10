import type { StatusTone } from "./constants";

/** Days remaining until the application deadline (null if not published). */
export function getRemainingDays(deadlineIso: string | null): number | null {
  if (!deadlineIso) return null;
  const diffMs = new Date(deadlineIso).getTime() - Date.now();
  return Math.ceil(diffMs / 86_400_000);
}

/**
 * Remaining-time tone: >7 green · 3–7 amber · 0–3 red · none gray. Color alone
 * is never meaningful — always paired with the translated label (PRD 06).
 */
export function remainingTone(days: number | null): StatusTone {
  if (days === null) return "muted";
  if (days <= 3) return "destructive";
  if (days <= 7) return "warning";
  return "success";
}

const dateFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/** "12.08.2026" — day.month.year for list tables. Returns "—" for null. */
export function formatDeadlineNumeric(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

/** "12 Tem 2026" — date-only, Turkish locale. Returns "—" for null. */
export function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return dateFormatter.format(new Date(iso));
}

/** "12 Tem 2026 14:30" — date + time, Turkish locale. Returns "—" for null. */
export function formatDateTime(iso: string | null): string {
  if (!iso) return "—";
  return dateTimeFormatter.format(new Date(iso));
}
