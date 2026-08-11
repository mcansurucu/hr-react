"use client";

import "temporal-polyfill/global";

import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

export interface CalendarWeekDateProps {
  /** Schedule-X passes an ISO date string (YYYY-MM-DD), not a Temporal object. */
  date: string | Temporal.PlainDate;
}

function toPlainDate(date: string | Temporal.PlainDate): Temporal.PlainDate {
  return typeof date === "string" ? Temporal.PlainDate.from(date) : date;
}

export function CalendarWeekDate({ date }: CalendarWeekDateProps) {
  const locale = useLocale();
  const sxLocale = locale === "tr" ? "tr-TR" : "en-US";
  const plain = toPlainDate(date);
  const today = Temporal.Now.plainDateISO("Europe/Istanbul");
  const isToday = Temporal.PlainDate.compare(plain, today) === 0;

  const weekday = plain
    .toLocaleString(sxLocale, { weekday: "short" })
    .replace(/\.$/, "")
    .toLocaleUpperCase(sxLocale);

  return (
    <div
      className={cn(
        "flex h-full min-h-14 flex-col items-center justify-center gap-1 px-1 py-1.5",
      )}
    >
      <span
        className={cn(
          "text-[10px] font-semibold tracking-[0.12em]",
          isToday ? "text-primary" : "text-muted-foreground",
        )}
      >
        {weekday}
      </span>
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold tabular-nums",
          isToday
            ? "bg-primary text-primary-foreground shadow-[0_6px_16px_-4px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
            : "text-foreground",
        )}
      >
        {plain.day}
      </span>
    </div>
  );
}
