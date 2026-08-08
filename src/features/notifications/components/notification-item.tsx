import Link from "next/link";
import { Check } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  NOTIFICATION_PRIORITY_TONE,
  NOTIFICATION_TYPE_ICONS,
  NOTIFICATION_TYPE_TONE,
  type Tone,
} from "../constants";
import { relativeTime, type RelativeTime } from "../lib";
import type { AppNotification } from "../types";

/** Icon circle background + text color. */
const TONE_ICON_CLASSES: Record<Tone, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  destructive: "bg-destructive/10 text-destructive",
  neutral: "bg-muted text-muted-foreground",
  muted: "bg-muted text-muted-foreground",
};

/** Priority badge — critical and high are visible, normal/info stay quiet. */
const TONE_BADGE_CLASSES: Record<Tone, string> = {
  primary: "border-transparent bg-primary/10 text-primary",
  success: "border-transparent bg-success/10 text-success",
  warning: "border-transparent bg-warning/10 text-warning",
  destructive: "border-transparent bg-destructive/10 text-destructive",
  neutral: "text-muted-foreground",
  muted: "text-muted-foreground",
};

/** Resolves the relative-time descriptor into localized text. */
function relativeTimeLabel(
  rt: RelativeTime,
  t: ReturnType<typeof useTranslations<"notifications">>,
  format: ReturnType<typeof useFormatter>,
): string {
  switch (rt.kind) {
    case "justNow":
      return t("time.justNow");
    case "minutes":
      return t("time.minutesAgo", { count: rt.count });
    case "hours":
      return t("time.hoursAgo", { count: rt.count });
    case "yesterday":
      return t("time.yesterday");
    case "days":
      return t("time.daysAgo", { count: rt.count });
    case "date":
      return format.dateTime(rt.date, { day: "numeric", month: "long" });
  }
}

export function NotificationItem({
  notification,
  onMarkRead,
}: {
  notification: AppNotification;
  onMarkRead: (id: string) => void;
}) {
  const t = useTranslations("notifications");
  const format = useFormatter();
  const {
    id,
    type,
    priority,
    title,
    description,
    createdAt,
    read,
    href,
    relatedLabel,
  } = notification;
  const Icon = NOTIFICATION_TYPE_ICONS[type];
  const priorityTone = NOTIFICATION_PRIORITY_TONE[priority];
  const showPriority = priority === "critical" || priority === "high";
  const timeLabel = relativeTimeLabel(relativeTime(createdAt), t, format);

  return (
    <div
      className={cn(
        "group hover:bg-muted/40 relative flex gap-3 px-4 py-3.5 transition-colors",
        !read && "bg-primary/[0.03]",
      )}
    >
      {/* Unread indicator */}
      <span
        aria-hidden="true"
        className={cn(
          "mt-2 size-2 shrink-0 rounded-full",
          read ? "bg-transparent" : "bg-primary",
        )}
      />

      {/* Type icon */}
      <span
        aria-hidden="true"
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full",
          TONE_ICON_CLASSES[NOTIFICATION_TYPE_TONE[type]],
        )}
      >
        <Icon className="size-4.5" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <Link
            href={href}
            onClick={() => onMarkRead(id)}
            className="min-w-0 flex-1 after:absolute after:inset-0"
          >
            <p className={cn("text-sm", read ? "font-normal" : "font-medium")}>
              {title}
            </p>
          </Link>
          <time
            dateTime={createdAt}
            className="text-muted-foreground shrink-0 text-xs"
          >
            {timeLabel}
          </time>
        </div>

        <p className="text-muted-foreground mt-0.5 line-clamp-2 text-sm">
          {description}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={cn(
              "font-normal",
              TONE_BADGE_CLASSES[NOTIFICATION_TYPE_TONE[type]],
            )}
          >
            {t(`type.${type}`)}
          </Badge>
          {showPriority && (
            <Badge
              variant="outline"
              className={cn("font-normal", TONE_BADGE_CLASSES[priorityTone])}
            >
              {t(`priority.${priority}`)}
            </Badge>
          )}
          {relatedLabel && (
            <span className="text-muted-foreground truncate text-xs">
              {relatedLabel}
            </span>
          )}
        </div>
      </div>

      {/* Mark as read — z-10 to stay above the deep-link overlay */}
      {!read && (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t("markRead")}
          title={t("markRead")}
          onClick={() => onMarkRead(id)}
          className="text-muted-foreground relative z-10 opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Check className="size-4" aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
