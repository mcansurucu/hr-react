import "temporal-polyfill/global";

import type { CalendarEvent } from "@schedule-x/calendar";
import type { CalendarEventRecord } from "../types";

export function toScheduleXEvent(
  event: CalendarEventRecord,
): CalendarEvent {
  return {
    id: event.id,
    title: event.title,
    description: event.subtitle,
    start: Temporal.ZonedDateTime.from(event.start),
    end: Temporal.ZonedDateTime.from(event.end),
    calendarId: event.kind,
    // Custom domain fields — Schedule-X preserves unknown keys.
    kind: event.kind,
    jobId: event.jobId,
    subtitle: event.subtitle,
  } as CalendarEvent;
}
