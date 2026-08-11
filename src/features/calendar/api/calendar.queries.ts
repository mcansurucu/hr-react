import type { CalendarBoardData } from "../types";
import { DEMO_CALENDAR_BOARD } from "../constants";

/**
 * Calendar board payload for the tenant calendar page.
 * TODO: filter by current tenant + RBAC (wiki 10 — own calendar vs department/tenant).
 * Candidate names are personal data (KVKK) — mask by role when wiring a real API.
 */
export async function getCalendarBoard(): Promise<CalendarBoardData> {
  return DEMO_CALENDAR_BOARD;
}
