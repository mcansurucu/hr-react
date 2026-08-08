import { Bot, User } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { formatDateTime } from "../lib";
import type { JobHistoryEntry } from "../types";

/**
 * İlan Geçmişi zaman tüneli (wiki 6.3). Read-only, chronological (newest
 * first). Audit records are system-generated and immutable.
 */
export async function JobHistoryTimeline({
  entries,
}: {
  entries: JobHistoryEntry[];
}) {
  const t = await getTranslations("jobs");

  if (entries.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">{t("history.empty")}</p>
    );
  }

  const ordered = [...entries].sort((a, b) => b.at.localeCompare(a.at));

  return (
    <ol className="before:bg-border relative space-y-5 before:absolute before:top-1 before:bottom-1 before:left-[11px] before:w-px">
      {ordered.map((entry) => {
        const Icon = entry.actorType === "system" ? Bot : User;
        return (
          <li key={entry.id} className="relative flex gap-3">
            <span
              className="bg-card ring-border text-muted-foreground relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full ring-1"
              aria-hidden="true"
            >
              <Icon className="size-3" />
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-sm font-medium">{entry.action}</span>
                <time
                  dateTime={entry.at}
                  className="text-muted-foreground text-xs"
                >
                  {formatDateTime(entry.at)}
                </time>
              </div>
              <p className="text-muted-foreground text-xs">{entry.actorName}</p>
              {entry.field && (
                <p className="text-muted-foreground mt-1 text-xs">
                  <span className="text-foreground">{entry.field}:</span>{" "}
                  {entry.oldValue && (
                    <span className="line-through">{entry.oldValue}</span>
                  )}
                  {entry.oldValue && " → "}
                  <span className="text-foreground">{entry.newValue}</span>
                </p>
              )}
              {!entry.field && entry.newValue && (
                <p className="text-muted-foreground mt-1 text-xs">
                  {entry.newValue}
                </p>
              )}
              {entry.note && (
                <p className="bg-muted/50 text-muted-foreground mt-1.5 rounded-md px-2.5 py-1.5 text-xs">
                  {entry.note}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
