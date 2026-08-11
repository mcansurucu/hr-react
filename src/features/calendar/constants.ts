import type { CalendarBoardData, CalendarEventRecord } from "./types";

export const CALENDAR_TIMEZONE = "Europe/Istanbul";

/** Demo week centered on 11 Aug 2026 (matches product demo date). */
export const CALENDAR_SELECTED_DATE = "2026-08-11";

export const CALENDAR_COLORS = {
  interview: {
    colorName: "interview",
    lightColors: {
      main: "#696cff",
      container: "#696cff",
      onContainer: "#ffffff",
    },
    darkColors: {
      main: "#7d80ff",
      container: "#7d80ff",
      onContainer: "#0c0c0e",
    },
  },
  availability: {
    colorName: "availability",
    lightColors: {
      main: "#1a7f47",
      container: "#1a7f47",
      onContainer: "#ffffff",
    },
    darkColors: {
      main: "#56d38a",
      container: "#56d38a",
      onContainer: "#0c0c0e",
    },
  },
} as const;

const JOB_SSE = {
  id: "job-sse",
  labelKey: "softwareSales",
  title: "Software Sales Executive",
} as const;

const JOB_FE = {
  id: "job-fe",
  labelKey: "frontend",
  title: "Senior Frontend Developer",
} as const;

function zoned(isoLocal: string): string {
  // isoLocal: 2026-08-10T09:00 → Europe/Istanbul
  return `${isoLocal}:00+03:00[${CALENDAR_TIMEZONE}]`;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function slot(
  partial: Omit<CalendarEventRecord, "start" | "end"> & {
    day: string;
    startHour: number;
    startMinute: number;
    durationMinutes: number;
  },
): CalendarEventRecord {
  const startTotal = partial.startHour * 60 + partial.startMinute;
  const endTotal = startTotal + partial.durationMinutes;
  const endHour = Math.floor(endTotal / 60);
  const endMinute = endTotal % 60;

  return {
    id: partial.id,
    kind: partial.kind,
    title: partial.title,
    subtitle: partial.subtitle,
    jobId: partial.jobId,
    start: zoned(
      `${partial.day}T${pad2(partial.startHour)}:${pad2(partial.startMinute)}`,
    ),
    end: zoned(`${partial.day}T${pad2(endHour)}:${pad2(endMinute)}`),
  };
}

export const DEMO_CALENDAR_EVENTS: CalendarEventRecord[] = [
  // Mon 10 Aug
  slot({
    id: "int-1",
    kind: "interview",
    title: "Beyza Çelik",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-10",
    startHour: 9,
    startMinute: 0,
    durationMinutes: 30,
  }),
  slot({
    id: "int-2",
    kind: "interview",
    title: "C. Anıl Çelebi",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-10",
    startHour: 9,
    startMinute: 30,
    durationMinutes: 30,
  }),
  slot({
    id: "av-1",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-10",
    startHour: 10,
    startMinute: 0,
    durationMinutes: 30,
  }),
  slot({
    id: "av-2",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-10",
    startHour: 10,
    startMinute: 30,
    durationMinutes: 30,
  }),
  slot({
    id: "int-3",
    kind: "interview",
    title: "Berna Keskinler",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-10",
    startHour: 11,
    startMinute: 0,
    durationMinutes: 30,
  }),
  slot({
    id: "int-4",
    kind: "interview",
    title: "Ayça Yavaş Ak",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-10",
    startHour: 11,
    startMinute: 30,
    durationMinutes: 30,
  }),
  slot({
    id: "av-3",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-10",
    startHour: 12,
    startMinute: 0,
    durationMinutes: 60,
  }),
  slot({
    id: "av-4",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-10",
    startHour: 13,
    startMinute: 0,
    durationMinutes: 30,
  }),

  // Tue 11 Aug
  slot({
    id: "av-5",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-11",
    startHour: 9,
    startMinute: 0,
    durationMinutes: 60,
  }),
  slot({
    id: "int-5",
    kind: "interview",
    title: "Mehmet Demir",
    subtitle: JOB_FE.title,
    jobId: JOB_FE.id,
    day: "2026-08-11",
    startHour: 10,
    startMinute: 0,
    durationMinutes: 45,
  }),
  slot({
    id: "av-6",
    kind: "availability",
    title: "",
    subtitle: JOB_FE.title,
    jobId: JOB_FE.id,
    day: "2026-08-11",
    startHour: 11,
    startMinute: 0,
    durationMinutes: 30,
  }),
  slot({
    id: "int-6",
    kind: "interview",
    title: "Elif Kara",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-11",
    startHour: 13,
    startMinute: 0,
    durationMinutes: 30,
  }),

  // Wed 12 Aug
  slot({
    id: "int-7",
    kind: "interview",
    title: "Can Öztürk",
    subtitle: JOB_FE.title,
    jobId: JOB_FE.id,
    day: "2026-08-12",
    startHour: 9,
    startMinute: 30,
    durationMinutes: 30,
  }),
  slot({
    id: "av-7",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-12",
    startHour: 10,
    startMinute: 30,
    durationMinutes: 90,
  }),
  slot({
    id: "int-8",
    kind: "interview",
    title: "Zeynep Aydın",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-12",
    startHour: 12,
    startMinute: 30,
    durationMinutes: 30,
  }),

  // Thu 13 Aug
  slot({
    id: "av-8",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-13",
    startHour: 9,
    startMinute: 0,
    durationMinutes: 120,
  }),
  slot({
    id: "int-9",
    kind: "interview",
    title: "Burak Yılmaz",
    subtitle: JOB_FE.title,
    jobId: JOB_FE.id,
    day: "2026-08-13",
    startHour: 11,
    startMinute: 30,
    durationMinutes: 45,
  }),
  slot({
    id: "av-9",
    kind: "availability",
    title: "",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-13",
    startHour: 13,
    startMinute: 0,
    durationMinutes: 30,
  }),

  // Fri 14 Aug
  slot({
    id: "int-10",
    kind: "interview",
    title: "Selin Arslan",
    subtitle: JOB_SSE.title,
    jobId: JOB_SSE.id,
    day: "2026-08-14",
    startHour: 9,
    startMinute: 0,
    durationMinutes: 30,
  }),
  slot({
    id: "int-11",
    kind: "interview",
    title: "Emre Şahin",
    subtitle: JOB_FE.title,
    jobId: JOB_FE.id,
    day: "2026-08-14",
    startHour: 10,
    startMinute: 0,
    durationMinutes: 30,
  }),
  slot({
    id: "av-10",
    kind: "availability",
    title: "",
    subtitle: "",
    jobId: "all",
    day: "2026-08-14",
    startHour: 11,
    startMinute: 0,
    durationMinutes: 90,
  }),
];

export const DEMO_CALENDAR_BOARD: CalendarBoardData = {
  selectedDate: CALENDAR_SELECTED_DATE,
  timezone: CALENDAR_TIMEZONE,
  jobs: [
    { id: "all", labelKey: "all", title: "Tüm İlanlar" },
    JOB_SSE,
    JOB_FE,
  ],
  events: DEMO_CALENDAR_EVENTS,
};
