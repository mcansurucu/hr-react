export type NotificationType =
  "application" | "interview" | "job" | "contract" | "system";

export type NotificationPriority = "critical" | "high" | "normal" | "info";

/**
 * Model representing one row in the Notification Center list (wiki 10.2).
 * The `read` + `actionRequired` pair covers the status axis from the wiki
 * (Read / Unread / Action required).
 */
export interface AppNotification {
  id: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  description: string;
  /** ISO date-time; creation time. */
  createdAt: string;
  read: boolean;
  /** Record awaiting user action — the "My actions" filter (wiki 10.2). */
  actionRequired: boolean;
  /** Deep-link to the related detail page (wiki 10 Notes). */
  href: string;
  /** Related record label, e.g. "HR-2041 · Kıdemli Frontend Geliştirici". */
  relatedLabel?: string;
}

/** Segmented top filter — simplifies the status axis (wiki 10.2). */
export type NotificationView = "all" | "unread" | "action";
