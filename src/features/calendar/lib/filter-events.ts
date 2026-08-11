import type { CalendarEventRecord, CalendarJobFilterId } from "../types";

export function filterCalendarEvents(
  events: CalendarEventRecord[],
  jobId: CalendarJobFilterId,
): CalendarEventRecord[] {
  if (jobId === "all") return events;
  return events.filter(
    (event) => event.jobId === "all" || event.jobId === jobId,
  );
}
