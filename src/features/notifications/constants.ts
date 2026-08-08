import {
  Bell,
  CalendarClock,
  FileSignature,
  Megaphone,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import type { NotificationPriority, NotificationType } from "./types";

/** Badge/accent tone — maps to the design-system status colors (PRD 06). */
export type Tone =
  "primary" | "success" | "warning" | "neutral" | "muted" | "destructive";

// Type/priority display labels are localized — resolved in the consuming
// component via `t("notifications.type.<value>")` / `t("notifications.priority.<value>")`.

export const NOTIFICATION_TYPE_ICONS: Record<NotificationType, LucideIcon> = {
  application: UserPlus,
  interview: CalendarClock,
  job: Megaphone,
  contract: FileSignature,
  system: Bell,
};

export const NOTIFICATION_TYPE_TONE: Record<NotificationType, Tone> = {
  application: "primary",
  interview: "warning",
  job: "success",
  contract: "neutral",
  system: "muted",
};

export const NOTIFICATION_PRIORITY_TONE: Record<NotificationPriority, Tone> = {
  critical: "destructive",
  high: "warning",
  normal: "neutral",
  info: "muted",
};

/** Ordered type list for use in the filter menu (wiki 10.2). */
export const NOTIFICATION_TYPE_ORDER: NotificationType[] = [
  "application",
  "interview",
  "job",
  "contract",
  "system",
];
