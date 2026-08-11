import "temporal-polyfill/global";

import { CALENDAR_TIMEZONE } from "../constants";
import type { AvailabilityFormValues } from "../schemas";
import type { CalendarEventRecord, CalendarJobOption } from "../types";

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function zoned(day: string, hour: number, minute: number): string {
  return `${day}T${pad2(hour)}:${pad2(minute)}:00+03:00[${CALENDAR_TIMEZONE}]`;
}

function parseTime(time: string): { hour: number; minute: number } {
  const [hour, minute] = time.split(":").map(Number);
  return { hour: hour ?? 0, minute: minute ?? 0 };
}

function eachDateInclusive(startDate: string, endDate: string): string[] {
  const dates: string[] = [];
  let cursor = Temporal.PlainDate.from(startDate);
  const end = Temporal.PlainDate.from(endDate);
  while (Temporal.PlainDate.compare(cursor, end) <= 0) {
    dates.push(cursor.toString());
    cursor = cursor.add({ days: 1 });
  }
  return dates;
}

function jobSubtitle(
  jobId: string,
  jobs: CalendarJobOption[],
): string {
  if (jobId === "all") return "";
  return jobs.find((job) => job.id === jobId)?.title ?? "";
}

/**
 * Builds timed availability events from the sheet form (wiki 10 — ilan bazlı
 * müsaitlik). Multi-day ranges expand to one block per day; multiple jobs
 * create one block per job.
 */
export function buildAvailabilityEvents(
  values: AvailabilityFormValues,
  jobs: CalendarJobOption[],
  idPrefix = `av-${Date.now()}`,
): CalendarEventRecord[] {
  const start = values.allDay
    ? { hour: 7, minute: 0 }
    : parseTime(values.startTime);
  const end = values.allDay
    ? { hour: 18, minute: 0 }
    : parseTime(values.endTime);

  const jobIds = values.jobIds.includes("all") ? ["all"] : values.jobIds;
  const days = eachDateInclusive(values.startDate, values.endDate);
  const events: CalendarEventRecord[] = [];

  let index = 0;
  for (const day of days) {
    for (const jobId of jobIds) {
      events.push({
        id: `${idPrefix}-${index++}`,
        kind: "availability",
        title: "",
        subtitle: jobSubtitle(jobId, jobs),
        jobId,
        start: zoned(day, start.hour, start.minute),
        end: zoned(day, end.hour, end.minute),
      });
    }
  }

  return events;
}
