import { cache } from "react";
import type { CalendarJobOption, CalendarParticipant, CalendarSlot } from "../types";
import { addDays, startOfWeek, toDateKey } from "../lib";
import { SLOT_START_MINUTES, SLOT_STEP_MINUTES } from "../constants";

// TODO: source participants / slots from Outlook sync + tenant RBAC.

const PARTICIPANTS: CalendarParticipant[] = [
  { id: "p1", name: "Halil Çakıroğlu" },
  { id: "p2", name: "Deniz Aksu" },
  { id: "p3", name: "Selin Yıldız" },
];

const JOBS: CalendarJobOption[] = [
  { id: "all", title: "__all__" },
  { id: "1", title: "Kıdemli Frontend Geliştirici" },
  { id: "2", title: "İK Uzmanı" },
  { id: "3", title: "Veri Analisti" },
];

function buildMockSlots(anchor: Date): CalendarSlot[] {
  const weekStart = startOfWeek(anchor);
  const slots: CalendarSlot[] = [];

  for (let day = 0; day < 5; day += 1) {
    const date = toDateKey(addDays(weekStart, day));
    // Monday morning blocked (Outlook busy)
    if (day === 0) {
      for (let i = 0; i < 4; i += 1) {
        slots.push({
          date,
          startMinutes: SLOT_START_MINUTES + i * SLOT_STEP_MINUTES,
          status: "blocked",
        });
      }
      slots.push({
        date,
        startMinutes: SLOT_START_MINUTES + 10 * SLOT_STEP_MINUTES,
        status: "busy",
      });
    }
    // Tue–Thu sample available windows
    if (day >= 1 && day <= 3) {
      slots.push({
        date,
        startMinutes: SLOT_START_MINUTES + 12 * SLOT_STEP_MINUTES,
        status: "available",
      });
      slots.push({
        date,
        startMinutes: SLOT_START_MINUTES + 13 * SLOT_STEP_MINUTES,
        status: "available",
      });
    }
  }

  return slots;
}

export const getCalendarParticipants = cache(async () => PARTICIPANTS);

export const getCalendarJobs = cache(async () => JOBS);

export const getCalendarSlots = cache(async (anchorIso?: string) => {
  const anchor = anchorIso ? new Date(anchorIso) : new Date();
  return buildMockSlots(anchor);
});
