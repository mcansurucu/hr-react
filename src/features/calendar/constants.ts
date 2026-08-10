import type { CalendarView, SlotStatus } from "./types";

export const CALENDAR_VIEWS: CalendarView[] = ["month", "week", "day"];

/** Week grid starts at 07:00 and ends at 19:00 in 30-minute steps (legacy UI). */
export const SLOT_START_MINUTES = 7 * 60;
export const SLOT_END_MINUTES = 19 * 60;
export const SLOT_STEP_MINUTES = 30;

export const SLOT_STATUS_ORDER = [
  "available",
  "busy",
  "selected",
] as const satisfies ReadonlyArray<
  Extract<SlotStatus, "available" | "busy" | "selected">
>;
