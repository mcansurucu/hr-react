/**
 * Calendar domain types. Product: wiki/10-takvim.md
 */

export type CalendarEventKind = "interview" | "availability";

export type CalendarViewId = "month-grid" | "week" | "day";

export type CalendarJobFilterId = "all" | string;

export interface CalendarJobOption {
  id: CalendarJobFilterId;
  /** i18n key under calendar.jobs.<id> — `all` is special-cased. */
  labelKey: string;
  title: string;
}

export interface CalendarEventRecord {
  id: string;
  kind: CalendarEventKind;
  /** Candidate name for interviews; unused for availability. */
  title: string;
  /** Job / position label shown under the title. */
  subtitle: string;
  jobId: CalendarJobFilterId;
  /** Temporal.ZonedDateTime ISO string, e.g. 2026-08-10T09:00:00+03:00[Europe/Istanbul] */
  start: string;
  end: string;
}

export interface CalendarBoardData {
  jobs: CalendarJobOption[];
  events: CalendarEventRecord[];
  /** Default focused day (ISO date YYYY-MM-DD). */
  selectedDate: string;
  timezone: string;
}
