"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Filter,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { PageContainer } from "@/components/common/page-container";
import { PageHero } from "@/components/common/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { getRemainingDays } from "../lib";
import type { Job, JobStatus, WorkModel } from "../types";
import {
  JobsFilterSheet,
  type ApplicationsFilterOption,
  type RemainingFilterOption,
} from "./jobs-filter-sheet";
import { JobsTable } from "./jobs-table";

const lower = (value: string) => value.toLocaleLowerCase("tr");

const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) =>
    a.localeCompare(b, "tr", { sensitivity: "base" }),
  );
}

function matchesRemainingOption(
  deadline: string | null,
  filter: RemainingFilterOption,
): boolean {
  const days = getRemainingDays(deadline);
  switch (filter) {
    case "none":
      return days === null;
    case "expired":
      return days !== null && days <= 0;
    case "lte3":
      return days !== null && days > 0 && days <= 3;
    case "btw3and7":
      return days !== null && days > 3 && days <= 7;
    case "gt7":
      return days !== null && days > 7;
  }
}

export function JobsScreen({ jobs }: { jobs: Job[] }) {
  const t = useTranslations("jobs");
  const tHero = useTranslations("pageHero");
  const tNav = useTranslations("nav");

  const [query, setQuery] = useState("");
  const [statuses, setStatuses] = useState<JobStatus[]>([]);
  const [departmentsSelected, setDepartmentsSelected] = useState<string[]>([]);
  const [ownersSelected, setOwnersSelected] = useState<string[]>([]);
  const [locationsSelected, setLocationsSelected] = useState<string[]>([]);
  const [workModels, setWorkModels] = useState<WorkModel[]>([]);
  const [remaining, setRemaining] = useState<RemainingFilterOption[]>([]);
  const [applications, setApplications] = useState<ApplicationsFilterOption[]>(
    [],
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [pageSize, setPageSize] =
    useState<(typeof PAGE_SIZE_OPTIONS)[number]>(10);
  const [page, setPage] = useState(1);

  const departments = useMemo(
    () => uniqueSorted(jobs.map((job) => job.department)),
    [jobs],
  );
  const owners = useMemo(
    () => uniqueSorted(jobs.map((job) => job.ownerName)),
    [jobs],
  );
  const locations = useMemo(
    () => uniqueSorted(jobs.map((job) => job.location)),
    [jobs],
  );

  const advancedFilterCount =
    statuses.length +
    departmentsSelected.length +
    ownersSelected.length +
    locationsSelected.length +
    workModels.length +
    remaining.length +
    applications.length;

  const advancedFiltersActive = advancedFilterCount > 0;
  const hasActiveFilters = query.trim() !== "" || advancedFiltersActive;

  function clearAdvancedFilters() {
    setStatuses([]);
    setDepartmentsSelected([]);
    setOwnersSelected([]);
    setLocationsSelected([]);
    setWorkModels([]);
    setRemaining([]);
    setApplications([]);
  }

  const filtered = useMemo(() => {
    const q = lower(query.trim());
    return jobs.filter((job) => {
      const matchesQuery =
        q === "" ||
        lower(job.title).includes(q) ||
        lower(job.referenceNo).includes(q) ||
        lower(job.department).includes(q) ||
        lower(job.location).includes(q) ||
        lower(job.ownerName).includes(q);

      const matchesStatus =
        statuses.length === 0 || statuses.includes(job.status);
      const matchesDepartment =
        departmentsSelected.length === 0 ||
        departmentsSelected.includes(job.department);
      const matchesOwner =
        ownersSelected.length === 0 || ownersSelected.includes(job.ownerName);
      const matchesLocation =
        locationsSelected.length === 0 ||
        locationsSelected.includes(job.location);
      const matchesWorkModel =
        workModels.length === 0 || workModels.includes(job.workModel);
      const matchesRemaining =
        remaining.length === 0 ||
        remaining.some((option) =>
          matchesRemainingOption(job.deadline, option),
        );
      const matchesApplications =
        applications.length === 0 ||
        applications.some((option) =>
          option === "has"
            ? job.applicationCount > 0
            : job.applicationCount === 0,
        );

      return (
        matchesQuery &&
        matchesStatus &&
        matchesDepartment &&
        matchesOwner &&
        matchesLocation &&
        matchesWorkModel &&
        matchesRemaining &&
        matchesApplications
      );
    });
  }, [
    jobs,
    query,
    statuses,
    departmentsSelected,
    ownersSelected,
    locationsSelected,
    workModels,
    remaining,
    applications,
  ]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const pageStart = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const pageEnd = Math.min(safePage * pageSize, filtered.length);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  useEffect(() => {
    setPage(1);
  }, [
    query,
    statuses,
    departmentsSelected,
    ownersSelected,
    locationsSelected,
    workModels,
    remaining,
    applications,
    pageSize,
  ]);

  return (
    <PageContainer>
      <PageHero
        iconKey="jobs"
        title={tNav("jobs")}
        description={tHero("jobs.description")}
        meta={
          <>
            <Users className="size-3 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {hasActiveFilters
                ? t("list.resultCount", { count: filtered.length })
                : t("list.openCount", { count: jobs.length })}
            </span>
          </>
        }
        actions={
          <>
            <div className="relative w-full min-w-44 sm:w-52">
              <Search
                className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("list.search")}
                aria-label={t("list.search")}
                className="theme-1:focus-visible:border-primary h-8 pl-8 text-sm"
              />
            </div>
            <Button type="button" variant="outline" size="sm" className="gap-1.5">
              <FileSpreadsheet className="size-3.5" aria-hidden="true" />
              {t("list.excel")}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className={cn(
                "gap-1.5",
                advancedFiltersActive && "border-primary text-primary",
              )}
              onClick={() => setFiltersOpen(true)}
            >
              <Filter className="size-3.5" aria-hidden="true" />
              {t("list.filter")}
              {advancedFilterCount > 0 ? (
                <Badge
                  variant="secondary"
                  className="bg-primary/15 text-primary h-5 min-w-5 justify-center border-0 px-1.5"
                >
                  {advancedFilterCount}
                </Badge>
              ) : null}
            </Button>
            <Button type="button" size="sm" className="gap-1.5 shadow-sm">
              <Plus className="size-3.5" aria-hidden="true" />
              {t("list.create")}
            </Button>
          </>
        }
      />

      <JobsTable jobs={paged} />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-sm">
          <Select
            value={String(pageSize)}
            onValueChange={(value) => {
              if (value != null) {
                setPageSize(Number(value) as (typeof PAGE_SIZE_OPTIONS)[number]);
              }
            }}
          >
            <SelectTrigger
              className="w-[11.5rem]"
              aria-label={t("list.pageSize")}
            >
              <SelectValue>
                {() => t("list.pageSizeValue", { count: pageSize })}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZE_OPTIONS.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {t("list.pageSizeValue", { count: size })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p>
            {t("list.pageSummary", {
              start: pageStart,
              end: pageEnd,
              filtered: filtered.length,
              total: jobs.length,
            })}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={t("list.prevPage")}
            disabled={safePage <= 1}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </Button>
          <span
            aria-current="page"
            className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-full text-sm font-medium"
          >
            {safePage}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={t("list.nextPage")}
            disabled={safePage >= pageCount}
            onClick={() =>
              setPage((current) => Math.min(pageCount, current + 1))
            }
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <JobsFilterSheet
        open={filtersOpen}
        onOpenChange={setFiltersOpen}
        statuses={statuses}
        onStatusesChange={setStatuses}
        departments={departments}
        selectedDepartments={departmentsSelected}
        onDepartmentsChange={setDepartmentsSelected}
        owners={owners}
        selectedOwners={ownersSelected}
        onOwnersChange={setOwnersSelected}
        locations={locations}
        selectedLocations={locationsSelected}
        onLocationsChange={setLocationsSelected}
        workModels={workModels}
        onWorkModelsChange={setWorkModels}
        remaining={remaining}
        onRemainingChange={setRemaining}
        applications={applications}
        onApplicationsChange={setApplications}
        activeCount={advancedFilterCount}
        onClear={clearAdvancedFilters}
      />
    </PageContainer>
  );
}
