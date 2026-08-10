"use client";

import {
  BriefcaseBusiness,
  Building2,
  Check,
  Clock3,
  MapPin,
  RotateCcw,
  UserRound,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { JOB_STATUS_ORDER, WORK_MODEL_ORDER } from "../constants";
import type { JobStatus, WorkModel } from "../types";

export type RemainingFilterOption =
  | "gt7"
  | "btw3and7"
  | "lte3"
  | "expired"
  | "none";

export type ApplicationsFilterOption = "has" | "none";

const REMAINING_OPTIONS: RemainingFilterOption[] = [
  "gt7",
  "btw3and7",
  "lte3",
  "expired",
  "none",
];

const APPLICATION_OPTIONS: ApplicationsFilterOption[] = ["has", "none"];

function toggleValue<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((entry) => entry !== value)
    : [...list, value];
}

function FilterSection({
  icon: Icon,
  title,
  selectedCount,
  children,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  selectedCount: number;
  children: React.ReactNode;
}) {
  const t = useTranslations("jobs");

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="text-foreground flex items-center gap-2 text-sm font-medium">
          <span className="bg-primary/10 text-primary flex size-7 items-center justify-center rounded-lg">
            <Icon className="size-3.5" aria-hidden={true} />
          </span>
          {title}
        </div>
        {selectedCount > 0 ? (
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary border-0 font-medium"
          >
            {t("list.selectedCount", { count: selectedCount })}
          </Badge>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function FilterChip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
        "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
        selected
          ? "border-primary/40 bg-primary/12 text-primary shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_18%,transparent)]"
          : "border-border/80 bg-card text-muted-foreground hover:border-primary/25 hover:text-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-3.5 items-center justify-center rounded-full border transition-colors",
          selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border",
        )}
      >
        {selected ? <Check className="size-2.5" strokeWidth={3} /> : null}
      </span>
      {children}
    </button>
  );
}

function FilterCheckRow({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
        "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
        selected
          ? "bg-primary/10 text-primary"
          : "text-foreground hover:bg-muted/70",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
          selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-card",
        )}
      >
        {selected ? <Check className="size-3" strokeWidth={3} /> : null}
      </span>
      <span className="min-w-0 truncate">{children}</span>
    </button>
  );
}

export interface JobsFilterSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  statuses: JobStatus[];
  onStatusesChange: (value: JobStatus[]) => void;
  departments: string[];
  selectedDepartments: string[];
  onDepartmentsChange: (value: string[]) => void;
  owners: string[];
  selectedOwners: string[];
  onOwnersChange: (value: string[]) => void;
  locations: string[];
  selectedLocations: string[];
  onLocationsChange: (value: string[]) => void;
  workModels: WorkModel[];
  onWorkModelsChange: (value: WorkModel[]) => void;
  remaining: RemainingFilterOption[];
  onRemainingChange: (value: RemainingFilterOption[]) => void;
  applications: ApplicationsFilterOption[];
  onApplicationsChange: (value: ApplicationsFilterOption[]) => void;
  activeCount: number;
  onClear: () => void;
}

/**
 * Multi-select job filters in a right sheet — chip groups for closed enums,
 * checklist panels for longer dimension lists.
 */
export function JobsFilterSheet({
  open,
  onOpenChange,
  statuses,
  onStatusesChange,
  departments,
  selectedDepartments,
  onDepartmentsChange,
  owners,
  selectedOwners,
  onOwnersChange,
  locations,
  selectedLocations,
  onLocationsChange,
  workModels,
  onWorkModelsChange,
  remaining,
  onRemainingChange,
  applications,
  onApplicationsChange,
  activeCount,
  onClear,
}: JobsFilterSheetProps) {
  const t = useTranslations("jobs");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-border/60 theme-1:bg-gradient-to-br theme-1:from-primary/[0.08] theme-1:to-transparent space-y-1 border-b px-4 py-4 text-left">
          <SheetTitle className="text-base">{t("list.filter")}</SheetTitle>
          <SheetDescription className="text-xs sm:text-sm">
            {t("list.filterDescription")}
          </SheetDescription>
          <p className="text-primary/80 text-[11px] font-medium tracking-wide uppercase">
            {t("list.filterMultiHint")}
          </p>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-4 py-4">
          <FilterSection
            icon={BriefcaseBusiness}
            title={t("table.status")}
            selectedCount={statuses.length}
          >
            <div
              role="group"
              aria-label={t("table.status")}
              className="flex flex-wrap gap-2"
            >
              {JOB_STATUS_ORDER.map((value) => (
                <FilterChip
                  key={value}
                  selected={statuses.includes(value)}
                  onClick={() => onStatusesChange(toggleValue(statuses, value))}
                >
                  {t(`status.${value}`)}
                </FilterChip>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            icon={Building2}
            title={t("table.department")}
            selectedCount={selectedDepartments.length}
          >
            <div
              role="listbox"
              aria-multiselectable="true"
              aria-label={t("table.department")}
              className="border-border/70 bg-muted/30 max-h-40 space-y-0.5 overflow-y-auto rounded-xl border p-1"
            >
              {departments.map((value) => (
                <FilterCheckRow
                  key={value}
                  selected={selectedDepartments.includes(value)}
                  onClick={() =>
                    onDepartmentsChange(toggleValue(selectedDepartments, value))
                  }
                >
                  {value}
                </FilterCheckRow>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            icon={UserRound}
            title={t("table.createdBy")}
            selectedCount={selectedOwners.length}
          >
            <div
              role="listbox"
              aria-multiselectable="true"
              aria-label={t("table.createdBy")}
              className="border-border/70 bg-muted/30 max-h-40 space-y-0.5 overflow-y-auto rounded-xl border p-1"
            >
              {owners.map((value) => (
                <FilterCheckRow
                  key={value}
                  selected={selectedOwners.includes(value)}
                  onClick={() =>
                    onOwnersChange(toggleValue(selectedOwners, value))
                  }
                >
                  {value}
                </FilterCheckRow>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            icon={MapPin}
            title={t("list.location")}
            selectedCount={selectedLocations.length}
          >
            <div
              role="listbox"
              aria-multiselectable="true"
              aria-label={t("list.location")}
              className="border-border/70 bg-muted/30 max-h-40 space-y-0.5 overflow-y-auto rounded-xl border p-1"
            >
              {locations.map((value) => (
                <FilterCheckRow
                  key={value}
                  selected={selectedLocations.includes(value)}
                  onClick={() =>
                    onLocationsChange(toggleValue(selectedLocations, value))
                  }
                >
                  {value}
                </FilterCheckRow>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            icon={BriefcaseBusiness}
            title={t("list.workModel")}
            selectedCount={workModels.length}
          >
            <div
              role="group"
              aria-label={t("list.workModel")}
              className="flex flex-wrap gap-2"
            >
              {WORK_MODEL_ORDER.map((value) => (
                <FilterChip
                  key={value}
                  selected={workModels.includes(value)}
                  onClick={() =>
                    onWorkModelsChange(toggleValue(workModels, value))
                  }
                >
                  {t(`workModel.${value}`)}
                </FilterChip>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            icon={Clock3}
            title={t("table.deadline")}
            selectedCount={remaining.length}
          >
            <div
              role="group"
              aria-label={t("table.deadline")}
              className="flex flex-wrap gap-2"
            >
              {REMAINING_OPTIONS.map((value) => (
                <FilterChip
                  key={value}
                  selected={remaining.includes(value)}
                  onClick={() =>
                    onRemainingChange(toggleValue(remaining, value))
                  }
                >
                  {t(`list.remainingFilter.${value}`)}
                </FilterChip>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            icon={Users}
            title={t("table.applications")}
            selectedCount={applications.length}
          >
            <div
              role="group"
              aria-label={t("table.applications")}
              className="flex flex-wrap gap-2"
            >
              {APPLICATION_OPTIONS.map((value) => (
                <FilterChip
                  key={value}
                  selected={applications.includes(value)}
                  onClick={() =>
                    onApplicationsChange(toggleValue(applications, value))
                  }
                >
                  {t(`list.applicationsFilter.${value}`)}
                </FilterChip>
              ))}
            </div>
          </FilterSection>
        </div>

        <SheetFooter className="border-border/60 bg-card/80 flex-row gap-2 border-t px-4 py-3 backdrop-blur-sm">
          {activeCount > 0 ? (
            <Button
              type="button"
              variant="ghost"
              className="gap-1.5"
              onClick={onClear}
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              {t("list.clearFilters")}
            </Button>
          ) : null}
          <Button
            type="button"
            className="flex-1 shadow-sm"
            onClick={() => onOpenChange(false)}
          >
            {t("list.applyFilters")}
            {activeCount > 0 ? (
              <Badge
                variant="secondary"
                className="bg-primary-foreground/20 text-primary-foreground border-0"
              >
                {activeCount}
              </Badge>
            ) : null}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
