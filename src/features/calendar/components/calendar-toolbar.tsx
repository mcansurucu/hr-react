"use client";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type {
  CalendarJobFilterId,
  CalendarJobOption,
  CalendarViewId,
} from "../types";

export interface CalendarToolbarProps {
  view: CalendarViewId;
  onViewChange: (view: CalendarViewId) => void;
  jobId: CalendarJobFilterId;
  onJobChange: (jobId: CalendarJobFilterId) => void;
  jobs: CalendarJobOption[];
  rangeLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onAddAvailability: () => void;
  onSave: () => void;
  onClear: () => void;
  saveDisabled?: boolean;
}

const VIEWS: CalendarViewId[] = ["month-grid", "week", "day"];

export function CalendarToolbar({
  view,
  onViewChange,
  jobId,
  onJobChange,
  jobs,
  rangeLabel,
  onPrev,
  onNext,
  onToday,
  onAddAvailability,
  onSave,
  onClear,
  saveDisabled = true,
}: CalendarToolbarProps) {
  const t = useTranslations("calendar");
  const selectedJob = jobs.find((job) => job.id === jobId);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-background/80 inline-flex items-center gap-0.5 rounded-xl border p-0.5 shadow-sm">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onPrev}
              aria-label={t("controls.prev")}
              className="rounded-lg"
            >
              <ChevronLeft />
            </Button>
            <div className="flex min-w-44 items-center justify-center gap-2 px-2">
              <CalendarDays
                className="text-primary size-4 shrink-0"
                aria-hidden="true"
              />
              <p className="text-foreground text-sm font-semibold tracking-tight tabular-nums">
                {rangeLabel}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onNext}
              aria-label={t("controls.next")}
              className="rounded-lg"
            >
              <ChevronRight />
            </Button>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onToday}
            className="rounded-lg"
          >
            {t("controls.today")}
          </Button>

          <div
            role="group"
            aria-label={t("views.label")}
            className="bg-background/80 inline-flex rounded-xl border p-0.5 shadow-sm"
          >
            {VIEWS.map((id) => (
              <Button
                key={id}
                type="button"
                size="sm"
                variant={view === id ? "default" : "ghost"}
                aria-pressed={view === id}
                onClick={() => onViewChange(id)}
                className={cn(
                  "min-w-14 rounded-lg",
                  view !== id && "text-muted-foreground",
                )}
              >
                {t(`views.${id}`)}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={jobId}
            onValueChange={(value) => {
              if (typeof value === "string") onJobChange(value);
            }}
          >
            <SelectTrigger
              className="bg-background/80 min-w-48 rounded-xl shadow-sm"
              aria-label={t("filters.job")}
            >
              <SelectValue>
                {jobId === "all"
                  ? t("jobFilter.all")
                  : (selectedJob?.title ?? t("jobFilter.all"))}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {jobs.map((job) => (
                <SelectItem key={job.id} value={job.id}>
                  {job.id === "all" ? t("jobFilter.all") : job.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            size="sm"
            onClick={onAddAvailability}
            className="rounded-lg shadow-sm"
          >
            <Plus data-icon="inline-start" />
            {t("actions.addAvailability")}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onSave}
            disabled={saveDisabled}
            className="bg-background/80 rounded-lg"
          >
            {t("actions.saveSelections")}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="rounded-lg"
          >
            {t("actions.clearSelections")}
          </Button>
        </div>
      </div>
    </div>
  );
}
