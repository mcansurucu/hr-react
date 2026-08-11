"use client";

import Link from "next/link";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CircleHelp,
  Clock3,
  MapPin,
  Sparkles,
  UserRound,
  Users,
  Accessibility,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { formatDate } from "../lib";
import type { JobDetail } from "../types";

export interface JobInfoPanelProps {
  job: JobDetail;
  className?: string;
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span
        className="bg-primary/10 text-primary mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg"
        aria-hidden="true"
      >
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1 space-y-0.5">
        <dt className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
          {label}
        </dt>
        <dd className="text-sm leading-snug font-medium break-words">
          {children}
        </dd>
      </div>
    </div>
  );
}

/**
 * Readable job metadata sidebar for the Detaylar tab — icon rows + highlighted
 * application metric instead of a dense unlabeled grid.
 */
export function JobInfoPanel({ job, className }: JobInfoPanelProps) {
  const t = useTranslations("jobs");

  return (
    <aside
      className={cn(
        "bg-card overflow-hidden rounded-xl border shadow-sm ring-1 ring-foreground/[0.04]",
        className,
      )}
    >
      <div className="from-primary/[0.09] via-card to-card border-b bg-gradient-to-br px-4 py-4">
        <p className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
          {t("details.applicationCount")}
        </p>
        {job.applicationCount > 0 ? (
          <Link
            href={`/applications?job=${job.id}`}
            className="group mt-1.5 flex items-end justify-between gap-3 outline-none"
            aria-label={t("table.applicationsLink", {
              count: job.applicationCount,
            })}
          >
            <span className="text-primary text-3xl leading-none font-semibold tracking-tight tabular-nums">
              {job.applicationCount}
            </span>
            <span className="text-primary/80 group-hover:text-primary group-focus-visible:text-primary mb-0.5 inline-flex items-center gap-1 text-xs font-medium">
              <Users className="size-3.5" aria-hidden="true" />
              {t("details.viewApplications")}
            </span>
          </Link>
        ) : (
          <p className="text-muted-foreground mt-2 text-sm">
            {t("table.applicationsNone")}
          </p>
        )}
      </div>

      <div className="space-y-5 px-4 py-4">
        <div>
          <h2 className="mb-3 text-sm font-semibold tracking-tight">
            {t("details.infoTitle")}
          </h2>
          <dl className="space-y-3.5">
            <InfoRow icon={Building2} label={t("details.department")}>
              {job.department}
            </InfoRow>
            <InfoRow icon={MapPin} label={t("details.location")}>
              {job.location}
            </InfoRow>
            <InfoRow icon={BriefcaseBusiness} label={t("details.workModel")}>
              {t(`workModel.${job.workModel}`)}
              <span className="text-muted-foreground font-normal">
                {" · "}
                {t(`employmentType.${job.employmentType}`)}
              </span>
            </InfoRow>
            <InfoRow icon={Sparkles} label={t("details.seniority")}>
              {t(`seniority.${job.seniorityLevel}`)}
            </InfoRow>
            <InfoRow icon={UserRound} label={t("details.owner")}>
              {job.ownerName}
            </InfoRow>
            <InfoRow icon={CircleHelp} label={t("details.hiringReason")}>
              {t(`hiringReason.${job.hiringReason}`)}
            </InfoRow>
          </dl>
        </div>

        <Separator />

        <dl className="space-y-3.5">
          <InfoRow icon={Clock3} label={t("details.deadline")}>
            {job.deadline
              ? `${formatDate(job.deadline)}${job.deadlineTime ? ` · ${job.deadlineTime}` : ""}`
              : "—"}
          </InfoRow>
          <InfoRow icon={CalendarDays} label={t("details.publishedAt")}>
            {formatDate(job.publishedAt)}
          </InfoRow>
          <InfoRow icon={Accessibility} label={t("details.disabilityPost")}>
            {job.isDisabilityPost ? t("details.yes") : t("details.no")}
          </InfoRow>
        </dl>

        <Separator />

        <div className="space-y-2">
          <p className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
            {t("details.channels")}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {job.channels.length > 0 ? (
              job.channels.map((channel) => (
                <Badge
                  key={channel}
                  variant="outline"
                  className="border-primary/20 bg-primary/[0.06] text-primary font-normal"
                >
                  {t(`channel.${channel}`)}
                </Badge>
              ))
            ) : (
              <span className="text-muted-foreground text-sm">—</span>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
