"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import {
  availabilityFormSchema,
  type AvailabilityFormValues,
} from "../schemas";
import type { CalendarJobOption } from "../types";

export interface AvailabilitySheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  jobs: CalendarJobOption[];
  /** Prefill start/end date (YYYY-MM-DD). */
  defaultDate: string;
  onSubmit: (values: AvailabilityFormValues) => void;
}

const DEFAULT_START_TIME = "09:00";
const DEFAULT_END_TIME = "09:30";

export function AvailabilitySheet({
  open,
  onOpenChange,
  jobs,
  defaultDate,
  onSubmit,
}: AvailabilitySheetProps) {
  const t = useTranslations("calendar");

  const form = useForm<AvailabilityFormValues>({
    resolver: zodResolver(availabilityFormSchema),
    defaultValues: {
      startDate: defaultDate,
      endDate: defaultDate,
      startTime: DEFAULT_START_TIME,
      endTime: DEFAULT_END_TIME,
      allDay: false,
      jobIds: ["all"],
    },
  });

  const allDay = form.watch("allDay");
  const selectedJobIds = form.watch("jobIds");

  useEffect(() => {
    if (!open) return;
    form.reset({
      startDate: defaultDate,
      endDate: defaultDate,
      startTime: DEFAULT_START_TIME,
      endTime: DEFAULT_END_TIME,
      allDay: false,
      jobIds: ["all"],
    });
  }, [open, defaultDate, form]);

  function toggleJob(jobId: string, checked: boolean) {
    const current = form.getValues("jobIds");
    if (jobId === "all") {
      form.setValue("jobIds", checked ? ["all"] : [], {
        shouldValidate: true,
      });
      return;
    }

    const withoutAll = current.filter((id) => id !== "all");
    const next = checked
      ? [...withoutAll, jobId]
      : withoutAll.filter((id) => id !== jobId);
    form.setValue("jobIds", next, { shouldValidate: true });
  }

  function handleSubmit(values: AvailabilityFormValues) {
    onSubmit(values);
    onOpenChange(false);
  }

  const selectableJobs = jobs.filter((job) => job.id !== "all");
  const endDateError = form.formState.errors.endDate?.message;
  const endTimeError = form.formState.errors.endTime?.message;
  const jobIdsError = form.formState.errors.jobIds?.message;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="left"
        className="w-full gap-0 sm:max-w-md"
        showCloseButton
      >
        <SheetHeader className="border-border/60 border-b">
          <SheetTitle>{t("availability.title")}</SheetTitle>
          <SheetDescription>{t("availability.description")}</SheetDescription>
        </SheetHeader>

        <form
          id="availability-form"
          className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-4"
          onSubmit={form.handleSubmit(handleSubmit)}
          noValidate
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="availability-start-date">
                {t("availability.startDate")}
              </Label>
              <Input
                id="availability-start-date"
                type="date"
                {...form.register("startDate")}
                aria-invalid={!!form.formState.errors.startDate}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="availability-end-date">
                {t("availability.endDate")}
              </Label>
              <Input
                id="availability-end-date"
                type="date"
                {...form.register("endDate")}
                aria-invalid={!!endDateError}
              />
              {endDateError === "endBeforeStart" ? (
                <p className="text-destructive text-xs" role="alert">
                  {t("availability.errors.endBeforeStart")}
                </p>
              ) : null}
            </div>
          </div>

          <Controller
            control={form.control}
            name="allDay"
            render={({ field }) => (
              <div className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5">
                <div className="min-w-0">
                  <Label htmlFor="availability-all-day" className="font-medium">
                    {t("availability.allDay")}
                  </Label>
                  <p className="text-muted-foreground text-xs">
                    {t("availability.allDayHint")}
                  </p>
                </div>
                <Switch
                  id="availability-all-day"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </div>
            )}
          />

          <div
            className={cn(
              "grid grid-cols-1 gap-4 sm:grid-cols-2",
              allDay && "pointer-events-none opacity-50",
            )}
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="availability-start-time">
                {t("availability.startTime")}
              </Label>
              <Input
                id="availability-start-time"
                type="time"
                step={1800}
                disabled={allDay}
                {...form.register("startTime")}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="availability-end-time">
                {t("availability.endTime")}
              </Label>
              <Input
                id="availability-end-time"
                type="time"
                step={1800}
                disabled={allDay}
                {...form.register("endTime")}
                aria-invalid={!!endTimeError}
              />
              {endTimeError === "endTimeBeforeStart" ? (
                <p className="text-destructive text-xs" role="alert">
                  {t("availability.errors.endTimeBeforeStart")}
                </p>
              ) : null}
            </div>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="text-sm font-medium">
              {t("availability.jobs")}
            </legend>
            <p className="text-muted-foreground text-xs">
              {t("availability.jobsHint")}
            </p>

            <label className="hover:bg-muted/50 flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2">
              <Checkbox
                checked={selectedJobIds.includes("all")}
                onCheckedChange={(checked) =>
                  toggleJob("all", checked === true)
                }
              />
              <span className="text-sm">{t("jobFilter.all")}</span>
            </label>

            {selectableJobs.map((job) => (
              <label
                key={job.id}
                className="hover:bg-muted/50 flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2"
              >
                <Checkbox
                  checked={
                    !selectedJobIds.includes("all") &&
                    selectedJobIds.includes(job.id)
                  }
                  disabled={selectedJobIds.includes("all")}
                  onCheckedChange={(checked) =>
                    toggleJob(job.id, checked === true)
                  }
                />
                <span className="text-sm">{job.title}</span>
              </label>
            ))}

            {jobIdsError ? (
              <p className="text-destructive text-xs" role="alert">
                {t("availability.errors.jobsRequired")}
              </p>
            ) : null}
          </fieldset>
        </form>

        <SheetFooter className="border-border/60 border-t sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            {t("availability.cancel")}
          </Button>
          <Button type="submit" form="availability-form">
            {t("availability.submit")}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
