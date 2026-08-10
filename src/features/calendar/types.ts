export type CalendarView = "month" | "week" | "day";

export type SlotStatus = "available" | "busy" | "selected" | "blocked";

export interface CalendarParticipant {
  id: string;
  name: string;
}

export interface CalendarJobOption {
  id: string;
  title: string;
}

/** One half-hour cell in the availability grid (mock until Outlook sync). */
export interface CalendarSlot {
  /** ISO date YYYY-MM-DD */
  date: string;
  /** Minutes from midnight, e.g. 7*60 = 07:00 */
  startMinutes: number;
  status: SlotStatus;
}
