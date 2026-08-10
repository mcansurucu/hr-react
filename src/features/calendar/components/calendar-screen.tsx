"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  SlidersHorizontal,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { PageContainer } from "@/components/common/page-container";
import { PageHero } from "@/components/common/page-hero";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { CALENDAR_VIEWS, SLOT_STATUS_ORDER } from "../constants";
import { addDays, formatWeekRange, startOfWeek } from "../lib";
import type {
  CalendarJobOption,
  CalendarParticipant,
  CalendarSlot,
  CalendarView,
  SlotStatus,
} from "../types";
import { CalendarWeekGrid } from "./calendar-week-grid";

const LEGEND_DOT: Record<
  Extract<SlotStatus, "available" | "busy" | "selected">,
  string
> = {
  available: "bg-success",
  busy: "bg-destructive",
  selected: "bg-primary",
};

const LEGEND_PILL: Record<
  Extract<SlotStatus, "available" | "busy" | "selected">,
  string
> = {
  available: "bg-success/10 text-success",
  busy: "bg-destructive/10 text-destructive",
  selected: "bg-primary/10 text-primary",
};

export function CalendarScreen({
  participants,
  jobs,
  initialSlots,
}: {
  participants: CalendarParticipant[];
  jobs: CalendarJobOption[];
  initialSlots: CalendarSlot[];
}) {
  const t = useTranslations("calendar");
  const tHero = useTranslations("pageHero");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  const [anchor, setAnchor] = useState(() => startOfWeek(new Date()));
  const [view, setView] = useState<CalendarView>("week");
  const [participantId, setParticipantId] = useState<string>("none");
  const [jobId, setJobId] = useState<string>("all");
  const [slots, setSlots] = useState(initialSlots);

  const weekStart = useMemo(() => startOfWeek(anchor), [anchor]);
  const dayAnchor = view === "day" ? anchor : weekStart;
  const rangeLabel =
    view === "day"
      ? new Intl.DateTimeFormat(locale, {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(anchor)
      : formatWeekRange(weekStart, locale);

  const slotMap = useMemo(() => {
    const map = new Map<string, SlotStatus>();
    for (const slot of slots) {
      map.set(`${slot.date}:${slot.startMinutes}`, slot.status);
    }
    return map;
  }, [slots]);

  function goToday() {
    const today = new Date();
    setAnchor(view === "day" ? today : startOfWeek(today));
  }

  function shift(direction: -1 | 1) {
    if (view === "day") {
      setAnchor((current) => addDays(current, direction));
      return;
    }
    if (view === "week") {
      setAnchor((current) => addDays(startOfWeek(current), 7 * direction));
      return;
    }
    setAnchor((current) => {
      const next = new Date(current);
      next.setMonth(next.getMonth() + direction);
      return startOfWeek(next);
    });
  }

  function toggleSlot(date: string, startMinutes: number) {
    setSlots((current) => {
      const match = (slot: CalendarSlot) =>
        slot.date === date && slot.startMinutes === startMinutes;
      const existing = current.find(match);
      if (existing?.status === "blocked" || existing?.status === "busy") {
        return current;
      }
      if (existing?.status === "selected") {
        return current.map((slot) =>
          match(slot) ? { ...slot, status: "available" } : slot,
        );
      }
      if (existing?.status === "available") {
        return current.map((slot) =>
          match(slot) ? { ...slot, status: "selected" } : slot,
        );
      }
      return [...current, { date, startMinutes, status: "selected" }];
    });
  }

  function clearSelections() {
    setSlots((current) =>
      current.map((slot) =>
        slot.status === "selected"
          ? { ...slot, status: "available" as const }
          : slot,
      ),
    );
  }

  return (
    <PageContainer>
      <PageHero
        iconKey="calendar"
        title={tNav("calendar")}
        description={tHero("calendar.description")}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={participantId}
            onValueChange={(value) => {
              if (value != null) setParticipantId(value);
            }}
          >
            <SelectTrigger
              className="w-48"
              aria-label={t("filters.participant")}
            >
              <SelectValue>
                {(value) =>
                  String(value) === "none"
                    ? t("filters.selectParticipant")
                    : (participants.find((p) => p.id === String(value))
                        ?.name ?? t("filters.selectParticipant"))
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">
                {t("filters.selectParticipant")}
              </SelectItem>
              {participants.map((person) => (
                <SelectItem key={person.id} value={person.id}>
                  {person.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={t("filters.open")}
            className="theme-1:border-primary/20"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <ul
          className="flex flex-wrap items-center gap-2"
          aria-label={t("legend.label")}
        >
          {SLOT_STATUS_ORDER.map((status) => (
            <li
              key={status}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                LEGEND_PILL[status],
              )}
            >
              <span
                aria-hidden="true"
                className={cn("size-2 rounded-full", LEGEND_DOT[status])}
              />
              {t(`legend.${status}`)}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="bg-card theme-1:border-primary/10 mb-4 flex flex-col gap-3 rounded-xl border p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={t("nav.prev")}
              onClick={() => shift(-1)}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={t("nav.next")}
              onClick={() => shift(1)}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" onClick={goToday}>
              {t("nav.today")}
            </Button>
          </div>
          <p className="text-foreground text-sm font-medium">{rangeLabel}</p>
        </div>

        <div
          role="group"
          aria-label={t("view.label")}
          className="bg-muted/60 inline-flex rounded-lg p-1"
        >
          {CALENDAR_VIEWS.map((option) => (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={view === option ? "default" : "ghost"}
              className={cn(
                "min-w-16",
                view === option && "shadow-sm",
                view !== option && "text-muted-foreground",
              )}
              aria-pressed={view === option}
              onClick={() => setView(option)}
            >
              {t(`view.${option}`)}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={jobId}
            onValueChange={(value) => {
              if (value != null) setJobId(value);
            }}
          >
            <SelectTrigger className="w-44" aria-label={t("filters.job")}>
              <SelectValue>
                {(value) =>
                  String(value) === "all"
                    ? t("filters.allJobs")
                    : (jobs.find((job) => job.id === String(value))?.title ??
                      t("filters.allJobs"))
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {jobs.map((job) => (
                <SelectItem key={job.id} value={job.id}>
                  {job.id === "all" ? t("filters.allJobs") : job.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button type="button" variant="outline">
            {t("actions.saveSelections")}
          </Button>
          <Button type="button" variant="outline" onClick={clearSelections}>
            {t("actions.clearSelections")}
          </Button>
        </div>
      </div>

      {view === "month" ? (
        <div className="bg-card theme-1:border-primary/10 rounded-xl border p-10 text-center">
          <Filter
            className="text-muted-foreground mx-auto mb-3 size-5"
            aria-hidden="true"
          />
          <p className="text-muted-foreground text-sm">{t("view.monthSoon")}</p>
        </div>
      ) : (
        <CalendarWeekGrid
          weekStart={dayAnchor}
          locale={locale}
          slotMap={slotMap}
          singleDay={view === "day"}
          onToggleSlot={toggleSlot}
        />
      )}
    </PageContainer>
  );
}
