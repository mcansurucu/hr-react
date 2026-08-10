import {
  SLOT_END_MINUTES,
  SLOT_START_MINUTES,
  SLOT_STEP_MINUTES,
} from "./constants";

/** Monday of the week containing `date` (local time). */
export function startOfWeek(date: Date): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  const day = result.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  result.setDate(result.getDate() + diff);
  return result;
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Mon–Fri working days for the week starting at `weekStart`. */
export function weekdays(weekStart: Date): Date[] {
  return Array.from({ length: 5 }, (_, index) => addDays(weekStart, index));
}

export function timeSlotMinutes(): number[] {
  const slots: number[] = [];
  for (
    let minutes = SLOT_START_MINUTES;
    minutes < SLOT_END_MINUTES;
    minutes += SLOT_STEP_MINUTES
  ) {
    slots.push(minutes);
  }
  return slots;
}

export function formatClock(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function formatWeekRange(
  weekStart: Date,
  locale: string,
): string {
  const weekEnd = addDays(weekStart, 4);
  const sameMonth = weekStart.getMonth() === weekEnd.getMonth();
  const dayFmt = new Intl.DateTimeFormat(locale, { day: "numeric" });
  const monthYearFmt = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  if (sameMonth) {
    return `${dayFmt.format(weekStart)} – ${monthYearFmt.format(weekEnd)}`;
  }
  const short = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
  });
  return `${short.format(weekStart)} – ${monthYearFmt.format(weekEnd)}`;
}

export function formatDayHeader(date: Date, locale: string): string {
  const day = new Intl.DateTimeFormat(locale, { day: "numeric" });
  const month = new Intl.DateTimeFormat(locale, { month: "numeric" });
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
  return `${day.format(date)}/${month.format(date)} ${weekday.format(date)}`;
}
