"use client";

import { CalendarCheck2, Video } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { CalendarEventKind } from "../types";

interface ScheduleXEventLike {
  id: string | number;
  title?: string;
  description?: string;
  kind?: CalendarEventKind;
  calendarId?: string;
  subtitle?: string;
  jobId?: string;
}

export interface CalendarTimeGridEventProps {
  calendarEvent: ScheduleXEventLike;
}

export function CalendarTimeGridEvent({
  calendarEvent,
}: CalendarTimeGridEventProps) {
  const t = useTranslations("calendar");
  const kind: CalendarEventKind =
    calendarEvent.kind ??
    (calendarEvent.calendarId === "availability" ? "availability" : "interview");
  const isAvailability = kind === "availability";

  const title = isAvailability
    ? t("events.available")
    : (calendarEvent.title ?? "");
  const subtitle = isAvailability
    ? calendarEvent.subtitle
      ? calendarEvent.subtitle
      : t("jobFilter.all")
    : (calendarEvent.subtitle ?? calendarEvent.description ?? "");

  return (
    <div
      className={cn(
        "flex h-full min-h-0 w-full flex-col gap-0.5 overflow-hidden rounded-md px-2 py-1.5 text-[11px] leading-tight shadow-sm",
        "ring-1 ring-black/5",
        isAvailability
          ? "bg-success text-success-foreground"
          : "bg-primary text-primary-foreground",
      )}
    >
      <div className="flex min-w-0 items-center gap-1 font-semibold tracking-tight">
        {isAvailability ? (
          <CalendarCheck2 className="size-3 shrink-0 opacity-90" aria-hidden="true" />
        ) : (
          <Video className="size-3 shrink-0 opacity-90" aria-hidden="true" />
        )}
        <span className="truncate">{title}</span>
      </div>
      {subtitle ? (
        <span className="truncate text-[10px] font-medium opacity-90">
          {subtitle}
        </span>
      ) : null}
    </div>
  );
}
