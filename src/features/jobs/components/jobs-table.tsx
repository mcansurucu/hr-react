"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  ColumnHeaderControl,
  type ColumnSortDirection,
} from "@/components/common/column-header-control";
import {
  DataTable,
  type DataTableColumn,
  type TableDensity,
} from "@/components/common/data-table";
import { JOB_STATUS_ORDER, type StatusTone } from "../constants";
import { getRemainingDays, remainingTone } from "../lib";
import type { Job, JobStatus } from "../types";
import { JobApplicationCount } from "./job-application-count";
import { JobStatusBadge } from "./job-status-badge";

export type { TableDensity };

export type JobsSortKey =
  | "title"
  | "department"
  | "owner"
  | "status"
  | "applications"
  | "remaining";

export interface JobsColumnFilters {
  title: string;
  department: string;
  owner: string;
  status: JobStatus | "all";
}

export interface JobsTableProps {
  jobs: Job[];
  density?: TableDensity;
  sortKey: JobsSortKey | null;
  sortDirection: ColumnSortDirection | null;
  onSortChange: (
    key: JobsSortKey,
    direction: ColumnSortDirection | null,
  ) => void;
  filters: JobsColumnFilters;
  onFilterChange: <K extends keyof JobsColumnFilters>(
    key: K,
    value: JobsColumnFilters[K],
  ) => void;
  className?: string;
}

const REMAINING_TONE_TEXT: Record<StatusTone, string> = {
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
  neutral: "text-muted-foreground",
  muted: "text-muted-foreground",
};

export function JobsTable({
  jobs,
  density = "comfortable",
  sortKey,
  sortDirection,
  onSortChange,
  filters,
  onFilterChange,
  className,
}: JobsTableProps) {
  const router = useRouter();
  const t = useTranslations("jobs");

  const remainingText = (days: number | null): string => {
    if (days === null) return "—";
    if (days <= 0) return t("remaining.expired");
    return t("remaining.days", { count: days });
  };

  const statusOptions = useMemo(
    () =>
      JOB_STATUS_ORDER.map((value) => ({
        value,
        label: t(`status.${value}`),
      })),
    [t],
  );

  const columns = useMemo<DataTableColumn<Job>[]>(
    () => [
      {
        id: "title",
        header: (
          <ColumnHeaderControl
            label={t("table.title")}
            sortDirection={sortKey === "title" ? sortDirection : null}
            onSortChange={(direction) => onSortChange("title", direction)}
            textFilter={filters.title}
            onTextFilterChange={(value) => onFilterChange("title", value)}
            textFilterPlaceholder={t("table.filterTitle")}
          />
        ),
        cell: (job) => (
          <>
            {/* Real link = the keyboard-accessible path to the detail page; the
                whole row is also clickable as a pointer affordance (onRowClick). */}
            <Link
              href={`/jobs/${job.id}`}
              className="relative z-10 font-medium hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {job.title}
            </Link>
            <div className="text-muted-foreground text-xs">
              {job.referenceNo} · {job.location} ·{" "}
              {t(`workModel.${job.workModel}`)}
            </div>
          </>
        ),
      },
      {
        id: "department",
        header: (
          <ColumnHeaderControl
            label={t("table.department")}
            sortDirection={sortKey === "department" ? sortDirection : null}
            onSortChange={(direction) => onSortChange("department", direction)}
            textFilter={filters.department}
            onTextFilterChange={(value) => onFilterChange("department", value)}
            textFilterPlaceholder={t("table.filterDepartment")}
          />
        ),
        cell: (job) => job.department,
        className: "text-muted-foreground",
      },
      {
        id: "owner",
        header: (
          <ColumnHeaderControl
            label={t("table.owner")}
            sortDirection={sortKey === "owner" ? sortDirection : null}
            onSortChange={(direction) => onSortChange("owner", direction)}
            textFilter={filters.owner}
            onTextFilterChange={(value) => onFilterChange("owner", value)}
            textFilterPlaceholder={t("table.filterOwner")}
          />
        ),
        cell: (job) => job.ownerName,
        className: "text-muted-foreground",
      },
      {
        id: "status",
        header: (
          <ColumnHeaderControl
            label={t("table.status")}
            sortDirection={sortKey === "status" ? sortDirection : null}
            onSortChange={(direction) => onSortChange("status", direction)}
            selectFilter={filters.status}
            onSelectFilterChange={(value) =>
              onFilterChange("status", value as JobStatus | "all")
            }
            selectOptions={statusOptions}
            selectAllLabel={t("list.allStatuses")}
          />
        ),
        cell: (job) => <JobStatusBadge status={job.status} />,
      },
      {
        id: "applications",
        header: (
          <ColumnHeaderControl
            label={t("table.applications")}
            align="right"
            sortDirection={sortKey === "applications" ? sortDirection : null}
            onSortChange={(direction) =>
              onSortChange("applications", direction)
            }
          />
        ),
        align: "right",
        cell: (job) => (
          <JobApplicationCount
            jobId={job.id}
            count={job.applicationCount}
          />
        ),
      },
      {
        id: "remaining",
        header: (
          <ColumnHeaderControl
            label={t("table.remaining")}
            align="right"
            sortDirection={sortKey === "remaining" ? sortDirection : null}
            onSortChange={(direction) => onSortChange("remaining", direction)}
          />
        ),
        align: "right",
        cell: (job) => {
          const days = getRemainingDays(job.deadline);
          return (
            <span className={REMAINING_TONE_TEXT[remainingTone(days)]}>
              {remainingText(days)}
            </span>
          );
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, sortKey, sortDirection, filters, statusOptions, onSortChange, onFilterChange],
  );

  return (
    <DataTable
      columns={columns}
      data={jobs}
      getRowId={(job) => job.id}
      density={density}
      emptyMessage={t("table.empty")}
      onRowClick={(job) => router.push(`/jobs/${job.id}`)}
      className={className}
    />
  );
}
