"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ClipboardList,
  MapPin,
  MessagesSquare,
  Radio,
  UserRound,
  Users,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  EMPLOYMENT_TYPE_ORDER,
  HIRING_REASON_ORDER,
  JOB_CHANNEL_ORDER,
  SENIORITY_ORDER,
  WORK_MODEL_ORDER,
} from "../constants";
import { formatDate } from "../lib";
import type {
  EmploymentType,
  HiringReason,
  JobChannel,
  SeniorityLevel,
  WorkModel,
} from "../types";
import { useJobDetailLive } from "./job-detail-live";
import { JobStatusBadge } from "./job-status-badge";

function toDateInputValue(iso: string | null): string {
  if (!iso) return "";
  return iso.slice(0, 10);
}

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("tr");
}

function InfoSection({
  title,
  icon: Icon,
  action,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-muted-foreground flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase">
          <Icon className="text-primary size-3.5" aria-hidden={true} />
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function FlashWrap({
  flashKey,
  children,
  className,
}: {
  flashKey: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { flashingKeys } = useJobDetailLive();
  const reduceMotion = useReducedMotion();
  const flashing = !reduceMotion && flashingKeys.has(flashKey);
  const [burst, setBurst] = useState(false);
  const prevFlash = useRef(false);

  useEffect(() => {
    if (flashing && !prevFlash.current) {
      setBurst(true);
      const timer = window.setTimeout(() => setBurst(false), 700);
      return () => window.clearTimeout(timer);
    }
    prevFlash.current = flashing;
  }, [flashing]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md transition-[background-color,box-shadow,transform]",
        burst && "job-field-flash",
        className,
      )}
    >
      {burst ? (
        <span
          aria-hidden="true"
          className="job-field-shine pointer-events-none absolute inset-0"
        />
      ) : null}
      <div className="relative">{children}</div>
    </div>
  );
}

function InfoRow({
  label,
  flashKey,
  children,
}: {
  label: string;
  flashKey?: string;
  children: React.ReactNode;
}) {
  const row = (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 py-2 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <dt className="text-muted-foreground text-xs leading-snug">{label}</dt>
      <dd className="min-w-0 text-sm font-medium">{children}</dd>
    </div>
  );

  if (!flashKey) return row;
  return <FlashWrap flashKey={flashKey}>{row}</FlashWrap>;
}

function ManageLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-primary hover:text-primary/80 inline-flex items-center gap-0.5 text-[11px] font-medium focus-visible:underline focus-visible:outline-none"
    >
      {label}
      <ArrowUpRight className="size-3" aria-hidden="true" />
    </Link>
  );
}

/**
 * Sticky “İlan bilgileri” sidebar — grouped, compact rows plus live summaries
 * for yetkililer and mülakat aşamaları.
 */
export function JobInfoPanel({ className }: { className?: string }) {
  const t = useTranslations("jobs");
  const { job, patchJob } = useJobDetailLive();
  const stages = [...job.interviews].sort((a, b) => a.order - b.order);
  const activeStages = stages.filter((stage) => stage.status === "active");

  function toggleChannel(channel: JobChannel) {
    const next = job.channels.includes(channel)
      ? job.channels.filter((entry) => entry !== channel)
      : [...job.channels, channel];
    patchJob({ channels: next });
  }

  const isPublished = job.status === "published";

  function handlePublishToggle() {
    if (isPublished) {
      patchJob({ status: "paused" });
      return;
    }
    patchJob({
      status: "published",
      publishedAt: job.publishedAt ?? todayIsoDate(),
    });
  }

  return (
    <Card
      className={cn(
        "theme-1:ring-primary/10 theme-1:border-primary/10 h-fit gap-0 overflow-hidden py-0",
        className,
      )}
    >
      <CardHeader className="border-border/60 theme-1:bg-primary/[0.04] space-y-1 rounded-none border-b px-4 py-3">
        <CardTitle className="text-sm font-medium tracking-tight">
          {t("details.infoTitle")}
        </CardTitle>
        <p className="text-muted-foreground text-xs leading-relaxed">
          {t("details.infoSubtitle")}
        </p>
      </CardHeader>

      <CardContent className="space-y-5 px-4 py-4">
        <InfoSection title={t("details.sectionBasics")} icon={BriefcaseBusiness}>
          <dl className="divide-border/60 divide-y">
            <InfoRow label={t("details.department")} flashKey="department">
              <span className="inline-flex items-center gap-1.5">
                <Building2
                  className="text-muted-foreground size-3.5 shrink-0"
                  aria-hidden="true"
                />
                {job.department}
              </span>
            </InfoRow>
            <InfoRow label={t("details.location")} flashKey="location">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="text-muted-foreground size-3.5 shrink-0"
                  aria-hidden="true"
                />
                {job.location}
              </span>
            </InfoRow>
            <InfoRow label={t("details.owner")} flashKey="ownerName">
              <span className="inline-flex items-center gap-1.5">
                <UserRound
                  className="text-muted-foreground size-3.5 shrink-0"
                  aria-hidden="true"
                />
                {job.ownerName}
              </span>
            </InfoRow>
            <InfoRow label={t("details.workModel")} flashKey="workModel">
              <Select
                value={job.workModel}
                onValueChange={(value) => {
                  if (value != null) patchJob({ workModel: value as WorkModel });
                }}
              >
                <SelectTrigger
                  className="border-border/70 h-8 w-full bg-transparent"
                  aria-label={t("details.workModel")}
                >
                  <SelectValue>
                    {() => t(`workModel.${job.workModel}`)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {WORK_MODEL_ORDER.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`workModel.${value}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InfoRow>
            <InfoRow
              label={t("details.employmentType")}
              flashKey="employmentType"
            >
              <Select
                value={job.employmentType}
                onValueChange={(value) => {
                  if (value != null) {
                    patchJob({ employmentType: value as EmploymentType });
                  }
                }}
              >
                <SelectTrigger
                  className="border-border/70 h-8 w-full bg-transparent"
                  aria-label={t("details.employmentType")}
                >
                  <SelectValue>
                    {() => t(`employmentType.${job.employmentType}`)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {EMPLOYMENT_TYPE_ORDER.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`employmentType.${value}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InfoRow>
            <InfoRow label={t("details.seniority")} flashKey="seniorityLevel">
              <Select
                value={job.seniorityLevel}
                onValueChange={(value) => {
                  if (value != null) {
                    patchJob({ seniorityLevel: value as SeniorityLevel });
                  }
                }}
              >
                <SelectTrigger
                  className="border-border/70 h-8 w-full bg-transparent"
                  aria-label={t("details.seniority")}
                >
                  <SelectValue>
                    {() => t(`seniority.${job.seniorityLevel}`)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {SENIORITY_ORDER.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`seniority.${value}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InfoRow>
            <InfoRow label={t("details.hiringReason")} flashKey="hiringReason">
              <Select
                value={job.hiringReason}
                onValueChange={(value) => {
                  if (value != null) {
                    patchJob({ hiringReason: value as HiringReason });
                  }
                }}
              >
                <SelectTrigger
                  className="border-border/70 h-8 w-full bg-transparent"
                  aria-label={t("details.hiringReason")}
                >
                  <SelectValue>
                    {() => t(`hiringReason.${job.hiringReason}`)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {HIRING_REASON_ORDER.map((value) => (
                    <SelectItem key={value} value={value}>
                      {t(`hiringReason.${value}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InfoRow>
          </dl>
        </InfoSection>

        <Separator />

        <InfoSection title={t("details.sectionPublish")} icon={ClipboardList}>
          <dl className="divide-border/60 divide-y">
            <InfoRow label={t("table.status")} flashKey="status">
              <div className="flex flex-wrap items-center gap-2">
                <JobStatusBadge status={job.status} />
                <Button
                  type="button"
                  size="sm"
                  variant={isPublished ? "outline" : "default"}
                  className="h-7 px-2.5 text-xs"
                  onClick={handlePublishToggle}
                >
                  {isPublished
                    ? t("details.unpublish")
                    : t("details.publish")}
                </Button>
              </div>
            </InfoRow>
            <InfoRow
              label={t("details.applicationCount")}
              flashKey="applicationCount"
            >
              {job.applicationCount > 0 ? (
                <Link
                  href={`/applications?job=${job.id}`}
                  className="bg-primary/12 text-primary inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium hover:bg-primary/20 focus-visible:underline focus-visible:outline-none"
                >
                  {job.applicationCount}
                </Link>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </InfoRow>
            <InfoRow label={t("details.deadline")} flashKey="deadline">
              <div className="flex min-w-0 flex-col gap-1.5 sm:flex-row sm:items-center">
                <label className="sr-only" htmlFor={`job-deadline-${job.id}`}>
                  {t("details.deadline")}
                </label>
                <Input
                  id={`job-deadline-${job.id}`}
                  type="date"
                  value={toDateInputValue(job.deadline)}
                  onChange={(event) => {
                    const next = event.target.value;
                    patchJob({
                      deadline: next.length > 0 ? next : null,
                      deadlineTime:
                        next.length > 0 ? (job.deadlineTime ?? "23:59") : null,
                    });
                  }}
                  className="border-border/70 h-8 w-full bg-transparent"
                />
                <label className="sr-only" htmlFor={`job-deadline-time-${job.id}`}>
                  {t("details.deadlineTime")}
                </label>
                <Input
                  id={`job-deadline-time-${job.id}`}
                  type="time"
                  value={job.deadlineTime ?? ""}
                  disabled={!job.deadline}
                  onChange={(event) => {
                    const next = event.target.value;
                    patchJob({
                      deadlineTime: next.length > 0 ? next : null,
                    });
                  }}
                  className="border-border/70 h-8 w-full bg-transparent sm:max-w-28"
                />
              </div>
            </InfoRow>
            <InfoRow label={t("details.publishedAt")} flashKey="publishedAt">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays
                  className="text-muted-foreground size-3.5 shrink-0"
                  aria-hidden="true"
                />
                {formatDate(job.publishedAt)}
              </span>
            </InfoRow>
            <InfoRow
              label={t("details.disabilityPost")}
              flashKey="isDisabilityPost"
            >
              <Button
                type="button"
                size="sm"
                variant={job.isDisabilityPost ? "default" : "outline"}
                className="h-7 px-2.5 text-xs"
                aria-pressed={job.isDisabilityPost}
                onClick={() =>
                  patchJob({ isDisabilityPost: !job.isDisabilityPost })
                }
              >
                {job.isDisabilityPost ? t("details.yes") : t("details.no")}
              </Button>
            </InfoRow>
            <InfoRow label={t("details.channels")} flashKey="channels">
              <div className="flex flex-wrap gap-1">
                {JOB_CHANNEL_ORDER.map((channel) => {
                  const selected = job.channels.includes(channel);
                  return (
                    <button
                      key={channel}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleChannel(channel)}
                      className={cn(
                        "rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors",
                        "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
                        selected
                          ? "border-primary/35 bg-primary/12 text-primary"
                          : "border-border/80 text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span className="inline-flex items-center gap-1">
                        <Radio className="size-2.5" aria-hidden="true" />
                        {t(`channel.${channel}`)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </InfoRow>
          </dl>
        </InfoSection>

        <Separator />

        <InfoSection
          title={t("tabs.authorized")}
          icon={Users}
          action={
            <ManageLink
              href={`/jobs/${job.id}/yetkililer`}
              label={t("details.manageLink")}
            />
          }
        >
          <FlashWrap flashKey="authorizedUsers">
            {job.authorizedUsers.length > 0 ? (
              <ul className="space-y-2">
                {job.authorizedUsers.map((user) => (
                  <li
                    key={user.id}
                    className="bg-muted/35 flex items-center gap-2.5 rounded-lg px-2 py-1.5"
                  >
                    <span
                      className="bg-primary/12 text-primary flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-medium"
                      aria-hidden="true"
                    >
                      {initials(user.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium leading-tight">
                        {user.name}
                      </p>
                      <p className="text-muted-foreground truncate text-[11px]">
                        {user.role}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-xs leading-relaxed">
                {t("details.authorizedEmpty")}
              </p>
            )}
          </FlashWrap>
          {job.authorizedUsers.length > 0 ? (
            <p className="text-muted-foreground pt-1 text-[11px]">
              {t("details.authorizedCount", {
                count: job.authorizedUsers.length,
              })}
            </p>
          ) : null}
        </InfoSection>

        <Separator />

        <InfoSection
          title={t("tabs.interviews")}
          icon={MessagesSquare}
          action={
            <ManageLink
              href={`/jobs/${job.id}/mulakat-ayarlari`}
              label={t("details.manageLink")}
            />
          }
        >
          <FlashWrap flashKey="interviews">
            {stages.length > 0 ? (
              <ol className="space-y-1.5">
                {stages.map((stage) => (
                  <li
                    key={stage.id}
                    className="bg-muted/35 flex items-start gap-2.5 rounded-lg px-2 py-1.5"
                  >
                    <span
                      className="bg-primary text-primary-foreground mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-medium tabular-nums"
                      aria-hidden="true"
                    >
                      {stage.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-medium leading-tight">
                          {stage.name}
                        </p>
                        <Badge
                          variant="outline"
                          className={cn(
                            "h-5 px-1.5 text-[10px] font-normal",
                            stage.status === "active"
                              ? "bg-success/10 text-success border-transparent"
                              : "text-muted-foreground",
                          )}
                        >
                          {stage.status === "active"
                            ? t("interviews.stageActive")
                            : t("interviews.stageDraft")}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mt-0.5 truncate text-[11px]">
                        {stage.defaultAssignee}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-muted-foreground text-xs leading-relaxed">
                {t("details.interviewsEmpty")}
              </p>
            )}
          </FlashWrap>
          {stages.length > 0 ? (
            <p className="text-muted-foreground pt-1 text-[11px]">
              {t("details.interviewsSummary", {
                total: stages.length,
                active: activeStages.length,
              })}
            </p>
          ) : null}
        </InfoSection>
      </CardContent>
    </Card>
  );
}
