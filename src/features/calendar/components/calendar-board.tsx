"use client";

import "temporal-polyfill/global";

import { useEffect, useMemo, useState } from "react";
import {
  createViewDay,
  createViewMonthGrid,
  createViewWeek,
} from "@schedule-x/calendar";
import { createCalendarControlsPlugin } from "@schedule-x/calendar-controls";
import { createEventsServicePlugin } from "@schedule-x/events-service";
import { ScheduleXCalendar, useCalendarApp } from "@schedule-x/react";
import { useLocale, useTranslations } from "next-intl";
import "@schedule-x/theme-default/dist/index.css";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CALENDAR_COLORS } from "../constants";
import { buildAvailabilityEvents } from "../lib/build-availability-events";
import { filterCalendarEvents } from "../lib/filter-events";
import { toScheduleXEvent } from "../lib/to-schedule-x-event";
import type { AvailabilityFormValues } from "../schemas";
import type {
  CalendarBoardData,
  CalendarEventRecord,
  CalendarJobFilterId,
  CalendarViewId,
} from "../types";
import { AvailabilitySheet } from "./availability-sheet";
import { CalendarTimeGridEvent } from "./calendar-time-grid-event";
import { CalendarToolbar } from "./calendar-toolbar";
import { CalendarWeekDate } from "./calendar-week-date";

export interface CalendarBoardProps {
  data: CalendarBoardData;
  className?: string;
}

function formatRangeLabel(
  view: CalendarViewId,
  selectedDate: Temporal.PlainDate,
  locale: string,
  weekLabel: (values: {
    startDay: number;
    endDay: number;
    month: string;
    year: number;
  }) => string,
): string {
  if (view === "day") {
    return selectedDate.toLocaleString(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  if (view === "month-grid") {
    return selectedDate.toLocaleString(locale, {
      month: "long",
      year: "numeric",
    });
  }

  // Week — Mon–Fri style label matching the product mock.
  const mondayOffset = (selectedDate.dayOfWeek + 6) % 7; // Mon=0
  const start = selectedDate.subtract({ days: mondayOffset });
  const end = start.add({ days: 4 });

  return weekLabel({
    startDay: start.day,
    endDay: end.day,
    month: end.toLocaleString(locale, { month: "short" }),
    year: end.year,
  });
}

export function CalendarBoard({ data, className }: CalendarBoardProps) {
  const t = useTranslations("calendar");
  const locale = useLocale();
  const sxLocale = locale === "tr" ? "tr-TR" : "en-US";

  const [view, setView] = useState<CalendarViewId>("week");
  const [jobId, setJobId] = useState<CalendarJobFilterId>("all");
  const [events, setEvents] = useState<CalendarEventRecord[]>(data.events);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(() =>
    Temporal.PlainDate.from(data.selectedDate),
  );
  const [rangeLabel, setRangeLabel] = useState(() =>
    formatRangeLabel(
      "week",
      Temporal.PlainDate.from(data.selectedDate),
      sxLocale,
      (values) => t("range.week", values),
    ),
  );

  const eventsService = useState(() => createEventsServicePlugin())[0];
  const calendarControls = useState(() => createCalendarControlsPlugin())[0];

  const initialEvents = useMemo(
    () => data.events.map(toScheduleXEvent),
    [data.events],
  );

  const calendar = useCalendarApp({
    locale: sxLocale,
    timezone: data.timezone,
    firstDayOfWeek: 1,
    defaultView: createViewWeek().name,
    selectedDate: Temporal.PlainDate.from(data.selectedDate),
    dayBoundaries: { start: "07:00", end: "18:00" },
    weekOptions: {
      nDays: 5,
      gridStep: 30,
      gridHeight: 720,
      eventWidth: 96,
      timeAxisFormatOptions: { hour: "2-digit", minute: "2-digit" },
    },
    calendars: {
      interview: CALENDAR_COLORS.interview,
      availability: CALENDAR_COLORS.availability,
    },
    views: [createViewMonthGrid(), createViewWeek(), createViewDay()],
    events: initialEvents,
    plugins: [eventsService, calendarControls],
    callbacks: {
      onSelectedDateUpdate(date) {
        setSelectedDate(date);
      },
      onRangeUpdate() {
        // Label refreshed from selectedDate + view in the effect below.
      },
    },
  });

  useEffect(() => {
    setRangeLabel(
      formatRangeLabel(view, selectedDate, sxLocale, (values) =>
        t("range.week", values),
      ),
    );
  }, [view, selectedDate, sxLocale, t]);

  useEffect(() => {
    const filtered = filterCalendarEvents(events, jobId).map(toScheduleXEvent);
    eventsService.set(filtered);
  }, [events, jobId, eventsService]);

  function handleViewChange(next: CalendarViewId) {
    setView(next);
    calendarControls.setView(next);
  }

  function handlePrev() {
    if (view === "day") {
      const next = selectedDate.subtract({ days: 1 });
      calendarControls.setDate(next);
      setSelectedDate(next);
      return;
    }
    if (view === "month-grid") {
      const next = selectedDate.subtract({ months: 1 });
      calendarControls.setDate(next);
      setSelectedDate(next);
      return;
    }
    const next = selectedDate.subtract({ weeks: 1 });
    calendarControls.setDate(next);
    setSelectedDate(next);
  }

  function handleNext() {
    if (view === "day") {
      const next = selectedDate.add({ days: 1 });
      calendarControls.setDate(next);
      setSelectedDate(next);
      return;
    }
    if (view === "month-grid") {
      const next = selectedDate.add({ months: 1 });
      calendarControls.setDate(next);
      setSelectedDate(next);
      return;
    }
    const next = selectedDate.add({ weeks: 1 });
    calendarControls.setDate(next);
    setSelectedDate(next);
  }

  function handleToday() {
    const today = Temporal.Now.plainDateISO(data.timezone);
    calendarControls.setDate(today);
    setSelectedDate(today);
  }

  function handleClear() {
    setJobId("all");
  }

  function handleAvailabilitySubmit(values: AvailabilityFormValues) {
    const created = buildAvailabilityEvents(values, data.jobs);
    setEvents((prev) => [...prev, ...created]);
  }

  return (
    <Card
      className={cn(
        "humanore-calendar gap-0 overflow-hidden py-0 shadow-[0_18px_50px_-28px_rgba(41,48,66,0.45)] ring-1 ring-foreground/5",
        className,
      )}
    >
      <div className="border-border/50 border-b bg-[linear-gradient(180deg,color-mix(in_oklab,var(--primary)_6%,var(--card)),var(--card))] px-4 py-4 sm:px-5">
        <CalendarToolbar
          view={view}
          onViewChange={handleViewChange}
          jobId={jobId}
          onJobChange={setJobId}
          jobs={data.jobs}
          rangeLabel={rangeLabel}
          onPrev={handlePrev}
          onNext={handleNext}
          onToday={handleToday}
          onAddAvailability={() => setSheetOpen(true)}
          onSave={() => undefined}
          onClear={handleClear}
          saveDisabled
        />
      </div>

      <div className="sx-react-calendar-wrapper bg-muted/25 h-[min(72vh,760px)] w-full min-w-0">
        <ScheduleXCalendar
          calendarApp={calendar}
          customComponents={{
            timeGridEvent: CalendarTimeGridEvent,
            weekGridDate: CalendarWeekDate,
            headerContent: () => null,
          }}
        />
      </div>

      <AvailabilitySheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        jobs={data.jobs}
        defaultDate={selectedDate.toString()}
        onSubmit={handleAvailabilitySubmit}
      />
    </Card>
  );
}
