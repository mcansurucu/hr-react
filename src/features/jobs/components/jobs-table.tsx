"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  DataTable,
  type DataTableColumn,
  type TableDensity,
} from "@/components/common/data-table";
import { type StatusTone } from "../constants";
import { getRemainingDays, remainingTone } from "../lib";
import type { Job } from "../types";
import { JobStatusBadge } from "./job-status-badge";

export type { TableDensity };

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
}: {
  jobs: Job[];
  density?: TableDensity;
}) {
  const router = useRouter();
  const t = useTranslations("jobs");

  const remainingText = (days: number | null): string => {
    if (days === null) return "—";
    if (days <= 0) return t("remaining.expired");
    return t("remaining.days", { count: days });
  };

  const columns = useMemo<DataTableColumn<Job>[]>(
    () => [
      {
        id: "title",
        header: t("table.title"),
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
        header: t("table.department"),
        cell: (job) => job.department,
        className: "text-muted-foreground",
      },
      {
        id: "owner",
        header: t("table.owner"),
        cell: (job) => job.ownerName,
        className: "text-muted-foreground",
      },
      {
        id: "status",
        header: t("table.status"),
        cell: (job) => <JobStatusBadge status={job.status} />,
      },
      {
        id: "applications",
        header: t("table.applications"),
        align: "right",
        cell: (job) =>
          job.applicationCount > 0 ? (
            // Başvuru sayısı ayrı bir navigasyon alanıdır (wiki 6 §2.1): ilgili
            // ilanın başvurularına gider. Row-click'i tetiklememesi için relative + z.
            <Link
              href={`/applications?job=${job.id}`}
              onClick={(event) => event.stopPropagation()}
              className="text-primary relative z-10 font-medium hover:underline focus-visible:underline focus-visible:outline-none"
            >
              {job.applicationCount}
            </Link>
          ) : (
            <span className="text-muted-foreground">—</span>
          ),
      },
      {
        id: "remaining",
        header: t("table.remaining"),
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
    [t],
  );

  return (
    <DataTable
      columns={columns}
      data={jobs}
      getRowId={(job) => job.id}
      density={density}
      emptyMessage={t("table.empty")}
      onRowClick={(job) => router.push(`/jobs/${job.id}`)}
    />
  );
}
