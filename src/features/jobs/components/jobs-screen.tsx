"use client";

import { useMemo, useState } from "react";
import { Briefcase, Plus, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ClearColumnFiltersButton,
  type ColumnSortDirection,
} from "@/components/common/column-header-control";
import { PageContainer } from "@/components/common/page-container";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { JOB_STATUS_ORDER } from "../constants";
import { getRemainingDays } from "../lib";
import type { Job } from "../types";
import {
  JobsTable,
  type JobsColumnFilters,
  type JobsSortKey,
} from "./jobs-table";

const lower = (value: string) => value.toLocaleLowerCase("tr");

const EMPTY_FILTERS: JobsColumnFilters = {
  title: "",
  department: "",
  owner: "",
  status: "all",
};

function statusRank(status: Job["status"]): number {
  const index = JOB_STATUS_ORDER.indexOf(status);
  return index === -1 ? JOB_STATUS_ORDER.length : index;
}

function compareText(a: string, b: string): number {
  return a.localeCompare(b, "tr", { sensitivity: "base" });
}

export function JobsScreen({ jobs }: { jobs: Job[] }) {
  const t = useTranslations("jobs");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<JobsColumnFilters>(EMPTY_FILTERS);
  const [sortKey, setSortKey] = useState<JobsSortKey | null>(null);
  const [sortDirection, setSortDirection] =
    useState<ColumnSortDirection | null>(null);

  const hasColumnFilters =
    filters.title.trim() !== "" ||
    filters.department.trim() !== "" ||
    filters.owner.trim() !== "" ||
    filters.status !== "all" ||
    sortKey !== null;

  const filtered = useMemo(() => {
    const q = lower(query.trim());
    const titleQ = lower(filters.title.trim());
    const departmentQ = lower(filters.department.trim());
    const ownerQ = lower(filters.owner.trim());

    const next = jobs.filter((job) => {
      const matchesQuick =
        q === "" ||
        lower(job.title).includes(q) ||
        lower(job.referenceNo).includes(q) ||
        lower(job.department).includes(q) ||
        lower(job.ownerName).includes(q);

      const matchesTitle =
        titleQ === "" ||
        lower(job.title).includes(titleQ) ||
        lower(job.referenceNo).includes(titleQ);
      const matchesDepartment =
        departmentQ === "" || lower(job.department).includes(departmentQ);
      const matchesOwner =
        ownerQ === "" || lower(job.ownerName).includes(ownerQ);
      const matchesStatus =
        filters.status === "all" || job.status === filters.status;

      return (
        matchesQuick &&
        matchesTitle &&
        matchesDepartment &&
        matchesOwner &&
        matchesStatus
      );
    });

    if (!sortKey || !sortDirection) return next;

    const dir = sortDirection === "asc" ? 1 : -1;
    return [...next].sort((a, b) => {
      let result = 0;
      switch (sortKey) {
        case "title":
          result = compareText(a.title, b.title);
          break;
        case "department":
          result = compareText(a.department, b.department);
          break;
        case "owner":
          result = compareText(a.ownerName, b.ownerName);
          break;
        case "status":
          result = statusRank(a.status) - statusRank(b.status);
          break;
        case "applications":
          result = a.applicationCount - b.applicationCount;
          break;
        case "remaining": {
          const aDays = getRemainingDays(a.deadline);
          const bDays = getRemainingDays(b.deadline);
          if (aDays === null && bDays === null) result = 0;
          else if (aDays === null) result = 1;
          else if (bDays === null) result = -1;
          else result = aDays - bDays;
          break;
        }
      }
      return result * dir;
    });
  }, [jobs, query, filters, sortKey, sortDirection]);

  function handleSortChange(
    key: JobsSortKey,
    direction: ColumnSortDirection | null,
  ) {
    if (direction === null) {
      setSortKey(null);
      setSortDirection(null);
      return;
    }
    setSortKey(key);
    setSortDirection(direction);
  }

  function handleFilterChange<K extends keyof JobsColumnFilters>(
    key: K,
    value: JobsColumnFilters[K],
  ) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function clearColumnFilters() {
    setFilters(EMPTY_FILTERS);
    setSortKey(null);
    setSortDirection(null);
  }

  return (
    <PageContainer>
      <PageHeader
        icon={Briefcase}
        title={t("list.title")}
        description={t("list.openCount", { count: jobs.length })}
        actions={
          <Button className="gap-1.5">
            <Plus className="size-4" aria-hidden="true" />
            {t("list.create")}
          </Button>
        }
      />

      <div className="bg-card overflow-hidden rounded-xl border shadow-sm ring-1 ring-foreground/[0.04]">
        <div className="from-primary/[0.06] via-background to-background flex flex-col gap-3 border-b bg-gradient-to-br px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="relative min-w-0 flex-1 sm:max-w-sm">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("list.search")}
              aria-label={t("list.search")}
              className="bg-background/80 border-border/80 pl-8 shadow-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <p className="text-muted-foreground text-sm tabular-nums">
              {t("list.showing", {
                count: filtered.length,
                total: jobs.length,
              })}
            </p>
            <ClearColumnFiltersButton
              onClick={clearColumnFilters}
              disabled={!hasColumnFilters}
            />
          </div>
        </div>

        <JobsTable
          jobs={filtered}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSortChange={handleSortChange}
          filters={filters}
          onFilterChange={handleFilterChange}
          className="rounded-none border-0"
        />
      </div>
    </PageContainer>
  );
}
