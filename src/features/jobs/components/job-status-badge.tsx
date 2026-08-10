"use client";

import {
  Archive,
  CircleCheck,
  CircleX,
  Clock,
  Lock,
  Pause,
  Pencil,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { JOB_STATUS_TONE, type StatusTone } from "../constants";
import type { JobStatus } from "../types";

const TONE_CLASSES: Record<StatusTone, string> = {
  success:
    "border-transparent bg-success/10 text-success theme-2:bg-success/15 theme-2:text-success/90",
  warning:
    "border-transparent bg-warning/10 text-warning theme-2:bg-warning/15 theme-2:text-warning/90",
  destructive:
    "border-transparent bg-destructive/10 text-destructive theme-2:bg-destructive/15 theme-2:text-destructive/90",
  neutral: "text-muted-foreground theme-2:bg-secondary/60 theme-2:border-transparent",
  muted: "text-muted-foreground theme-2:bg-secondary/60 theme-2:border-transparent",
};

const STATUS_ICONS: Record<JobStatus, LucideIcon> = {
  draft: Pencil,
  pending_review: Clock,
  published: CircleCheck,
  paused: Pause,
  closed: Lock,
  rejected: CircleX,
  archived: Archive,
};

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const t = useTranslations("jobs");
  const Icon = STATUS_ICONS[status];
  return (
    <Badge
      variant="outline"
      className={cn("gap-1 font-normal", TONE_CLASSES[JOB_STATUS_TONE[status]])}
    >
      <Icon className="size-3" aria-hidden="true" />
      {t(`status.${status}`)}
    </Badge>
  );
}
