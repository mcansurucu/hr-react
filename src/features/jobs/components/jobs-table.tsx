"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  BarChart3,
  ChevronRight,
  Copy,
  ExternalLink,
  Link2,
  MessageSquare,
  Pencil,
  QrCode,
  Share2,
  Users,
} from "lucide-react";
import {
  DataTable,
  type DataTableColumn,
  type TableDensity,
} from "@/components/common/data-table";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatDeadlineNumeric } from "../lib";
import type { Job } from "../types";
import { JobStatusBadge } from "./job-status-badge";

export type { TableDensity };

function IconAction({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      aria-label={label}
      className="text-muted-foreground hover:text-foreground relative z-10 size-7"
      onClick={(event) => event.stopPropagation()}
    >
      {children}
    </Button>
  );
}

export function JobsTable({
  jobs,
  density = "comfortable",
}: {
  jobs: Job[];
  density?: TableDensity;
}) {
  const router = useRouter();
  const t = useTranslations("jobs");

  const columns = useMemo<DataTableColumn<Job>[]>(
    () => [
      {
        id: "referenceNo",
        header: t("table.referenceNo"),
        cell: (job) => (
          <span className="text-muted-foreground font-medium tabular-nums">
            {job.referenceNo}
          </span>
        ),
      },
      {
        id: "share",
        header: t("table.share"),
        cell: () => (
          <div className="relative z-10 flex items-center gap-1">
            <IconAction label={t("table.actions.copyLink")}>
              <Link2 className="size-3.5" aria-hidden="true" />
            </IconAction>
            <IconAction label={t("table.actions.linkedin")}>
              <Share2 className="size-3.5" aria-hidden="true" />
            </IconAction>
            <IconAction label={t("table.actions.qr")}>
              <QrCode className="size-3.5" aria-hidden="true" />
            </IconAction>
          </div>
        ),
      },
      {
        id: "title",
        header: t("table.title"),
        cell: (job) => (
          <Link
            href={`/jobs/${job.id}`}
            className="text-foreground relative z-10 font-medium hover:underline focus-visible:underline focus-visible:outline-none theme-1:hover:text-primary"
          >
            {job.title}
          </Link>
        ),
      },
      {
        id: "deadline",
        header: t("table.deadline"),
        cell: (job) => (
          <span className="text-muted-foreground tabular-nums">
            {formatDeadlineNumeric(job.deadline)}
          </span>
        ),
      },
      {
        id: "applications",
        header: t("table.applications"),
        cell: (job) => (
          <Link
            href={`/applications?job=${job.id}`}
            onClick={(event) => event.stopPropagation()}
            className={cn(
              "bg-primary/15 text-primary relative z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
              "hover:bg-primary/25 focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
              /* Theme 2: mute the chip so it doesn't compete with status tones */
              "theme-2:bg-secondary theme-2:text-foreground theme-2:hover:bg-accent theme-2:hover:text-accent-foreground",
            )}
          >
            <Users className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{job.applicationCount}</span>
            <span className="tracking-wide uppercase">
              {t("table.applicationLabel")}
            </span>
            <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
        ),
      },
      {
        id: "owner",
        header: t("table.createdBy"),
        cell: (job) => (
          <span className="text-muted-foreground">{job.ownerName}</span>
        ),
      },
      {
        id: "status",
        header: t("table.status"),
        cell: (job) => <JobStatusBadge status={job.status} />,
      },
      {
        id: "actions",
        header: t("table.actionsLabel"),
        cell: (job) => (
          <div className="relative z-10 flex items-center gap-1">
            <IconAction label={t("table.actions.view")}>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </IconAction>
            <IconAction label={t("table.actions.edit")}>
              <Pencil className="size-3.5" aria-hidden="true" />
            </IconAction>
            <IconAction label={t("table.actions.duplicate")}>
              <Copy className="size-3.5" aria-hidden="true" />
            </IconAction>
            <IconAction label={t("table.actions.analytics")}>
              <BarChart3 className="size-3.5" aria-hidden="true" />
            </IconAction>
            <IconAction label={t("table.actions.users")}>
              <Users className="size-3.5" aria-hidden="true" />
            </IconAction>
            <IconAction label={t("table.actions.messages")}>
              <MessageSquare className="size-3.5" aria-hidden="true" />
            </IconAction>
            <span className="sr-only">{job.title}</span>
          </div>
        ),
      },
    ],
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
