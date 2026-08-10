"use client";

import Link from "next/link";
import { ArrowLeft, Briefcase, Clock3, Eye, Pencil, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { CollapsibleHeroBand } from "@/components/common/collapsible-hero-band";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PUBLIC_JOB_URL_BASE, type StatusTone } from "../constants";
import { getRemainingDays, remainingTone } from "../lib";
import { useJobDetailLive } from "./job-detail-live";
import { CopyUrlButton } from "./copy-url-button";
import { JobStatusBadge } from "./job-status-badge";

const REMAINING_TONE_TEXT: Record<StatusTone, string> = {
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
  neutral: "text-muted-foreground",
  muted: "text-muted-foreground",
};

/**
 * Compact detail header — title row + a single meta strip:
 * İlan No · Yayın durumu · Kalan gün · Başvuru sayısı.
 */
export function JobDetailHeader() {
  const t = useTranslations("jobs");
  const { job } = useJobDetailLive();
  const days = getRemainingDays(job.deadline);
  const publicUrl = `${PUBLIC_JOB_URL_BASE}/${job.slug}`;

  return (
    <div className="space-y-3">
      <Link
        href="/jobs"
        className="text-muted-foreground hover:text-primary focus-visible:ring-ring inline-flex items-center gap-1.5 rounded-md text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t("detail.backToList")}
      </Link>

      <CollapsibleHeroBand
        header={
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              aria-hidden="true"
              className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg"
            >
              <Briefcase className="size-4" />
            </div>
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <h1 className="text-foreground shrink-0 text-base leading-none font-medium tracking-tight sm:text-lg">
                {job.title}
              </h1>
              <span
                className="text-muted-foreground shrink-0 text-sm leading-none"
                aria-hidden="true"
              >
                /
              </span>
              <p className="text-muted-foreground min-w-0 truncate text-xs leading-none sm:text-sm">
                {t("detail.heroDescription", {
                  department: job.department,
                  location: job.location,
                })}
              </p>
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-2">
            <li>
              <span
                className="bg-muted/80 text-muted-foreground inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tabular-nums"
                title={t("table.referenceNo")}
              >
                <span className="text-muted-foreground/80 mr-1.5 text-[10px] tracking-wide uppercase">
                  {t("detail.refShort")}
                </span>
                {job.referenceNo}
              </span>
            </li>
            <li>
              <JobStatusBadge status={job.status} />
            </li>
            <li>
              <span
                className={cn(
                  "bg-muted/80 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                  job.deadline
                    ? REMAINING_TONE_TEXT[remainingTone(days)]
                    : "text-muted-foreground",
                )}
              >
                <Clock3 className="size-3.5 shrink-0" aria-hidden="true" />
                {job.deadline
                  ? days !== null && days > 0
                    ? t("remaining.daysLeft", { count: days })
                    : t("remaining.expired")
                  : t("list.remainingFilter.none")}
              </span>
            </li>
            <li>
              {job.applicationCount > 0 ? (
                <Link
                  href={`/applications?job=${job.id}`}
                  className="bg-primary/12 text-primary hover:bg-primary/20 focus-visible:ring-ring inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium focus-visible:ring-2 focus-visible:outline-none"
                >
                  <Users className="size-3.5 shrink-0" aria-hidden="true" />
                  {job.applicationCount} {t("table.applicationLabel")}
                </Link>
              ) : (
                <span className="bg-muted/80 text-muted-foreground inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium">
                  <Users className="size-3.5 shrink-0" aria-hidden="true" />
                  0 {t("table.applicationLabel")}
                </span>
              )}
            </li>
          </ul>

          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
            <CopyUrlButton url={publicUrl} />
            <Button variant="outline" size="sm" className="gap-1.5">
              <Eye className="size-3.5" aria-hidden="true" />
              {t("detail.preview")}
            </Button>
            <Button size="sm" className="gap-1.5 shadow-sm">
              <Pencil className="size-3.5" aria-hidden="true" />
              {t("detail.edit")}
            </Button>
          </div>
        </div>
      </CollapsibleHeroBand>
    </div>
  );
}
