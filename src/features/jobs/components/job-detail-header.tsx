import Link from "next/link";
import { ArrowLeft, Eye, Pencil } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PUBLIC_JOB_URL_BASE, type StatusTone } from "../constants";
import { getRemainingDays, remainingTone } from "../lib";
import type { JobDetail } from "../types";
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
 * Persistent detail-page header (wiki 6.1): title, reference, status and the
 * management actions that apply across every tab. Rendered once in the
 * `/jobs/[id]` layout, above the tab bar.
 */
export async function JobDetailHeader({ job }: { job: JobDetail }) {
  const t = await getTranslations("jobs");
  const days = getRemainingDays(job.deadline);
  const publicUrl = `${PUBLIC_JOB_URL_BASE}/${job.slug}`;

  return (
    <div className="space-y-4">
      <Link
        href="/jobs"
        className="text-muted-foreground hover:text-foreground focus-visible:text-foreground inline-flex items-center gap-1.5 text-sm focus-visible:outline-none"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t("detail.backToList")}
      </Link>

      <div className="from-primary/[0.06] via-card to-card flex flex-wrap items-start justify-between gap-4 rounded-xl border bg-gradient-to-br px-4 py-4 shadow-sm ring-1 ring-foreground/[0.04] sm:px-5">
        <div className="min-w-0 space-y-2.5">
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {job.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="bg-muted text-muted-foreground rounded-md px-2 py-0.5 font-mono text-xs tabular-nums">
              {job.referenceNo}
            </span>
            <JobStatusBadge status={job.status} />
            {job.deadline && (
              <span
                className={cn(
                  "text-sm font-medium",
                  REMAINING_TONE_TEXT[remainingTone(days)],
                )}
              >
                {days !== null && days > 0
                  ? t("remaining.daysLeft", { count: days })
                  : t("remaining.expired")}
              </span>
            )}
            {job.isDisabilityPost && (
              <Badge variant="outline" className="font-normal">
                {t("detail.disabilityPost")}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyUrlButton url={publicUrl} />
          <Button variant="outline" size="sm">
            <Eye className="size-3.5" aria-hidden="true" />
            {t("detail.preview")}
          </Button>
          <Button size="sm">
            <Pencil className="size-3.5" aria-hidden="true" />
            {t("detail.edit")}
          </Button>
        </div>
      </div>
    </div>
  );
}
