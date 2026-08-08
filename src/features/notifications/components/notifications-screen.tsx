"use client";

import { useMemo, useState } from "react";
import { BellOff, CheckCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageContainer } from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { NOTIFICATION_TYPE_ORDER } from "../constants";
import { groupByDate } from "../lib";
import type {
  AppNotification,
  NotificationType,
  NotificationView,
} from "../types";
import { NotificationItem } from "./notification-item";

const VIEW_TABS: NotificationView[] = ["all", "unread", "action"];

export function NotificationsScreen({
  notifications: initial,
}: {
  notifications: AppNotification[];
}) {
  const t = useTranslations("notifications");
  const [notifications, setNotifications] = useState(initial);
  const [view, setView] = useState<NotificationView>("all");
  const [type, setType] = useState<NotificationType | "all">("all");

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const filtered = useMemo(() => {
    return notifications.filter((n) => {
      const matchesView =
        view === "all" ||
        (view === "unread" && !n.read) ||
        (view === "action" && n.actionRequired);
      const matchesType = type === "all" || n.type === type;
      return matchesView && matchesType;
    });
  }, [notifications, view, type]);

  const groups = useMemo(() => groupByDate(filtered), [filtered]);

  const markRead = (id: string) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <PageContainer>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-lg font-medium">{t("title")}</h1>
          <p className="text-muted-foreground text-sm">
            {t("unreadCount", { count: unreadCount })}
          </p>
        </div>
        <Button
          variant="outline"
          className="gap-1.5"
          disabled={unreadCount === 0}
          onClick={markAllRead}
        >
          <CheckCheck className="size-4" aria-hidden="true" />
          {t("markAllRead")}
        </Button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {/* Segmented view filter */}
        <div
          role="tablist"
          aria-label={t("viewFilterAriaLabel")}
          className="bg-muted inline-flex items-center gap-1 rounded-lg p-1"
        >
          {VIEW_TABS.map((tab) => {
            const active = view === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setView(tab)}
                className={cn(
                  "rounded-md px-3 py-1 text-sm font-medium transition-colors",
                  active
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t(`view.${tab}`)}
                {tab === "unread" && unreadCount > 0 && (
                  <span className="text-muted-foreground ml-1.5 text-xs">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <Select
          value={type}
          onValueChange={(value) => setType(value as NotificationType | "all")}
        >
          <SelectTrigger className="ml-auto w-40">
            <SelectValue>
              {(value) =>
                String(value) === "all"
                  ? t("typeFilter.all")
                  : t(`type.${value as NotificationType}`)
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("typeFilter.all")}</SelectItem>
            {NOTIFICATION_TYPE_ORDER.map((value) => (
              <SelectItem key={value} value={value}>
                {t(`type.${value}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {groups.length === 0 ? (
        <div className="bg-card flex flex-col items-center rounded-xl border p-16 text-center">
          <span
            aria-hidden="true"
            className="bg-muted text-muted-foreground mb-4 flex size-12 items-center justify-center rounded-full"
          >
            <BellOff className="size-5" />
          </span>
          <p className="text-muted-foreground text-sm">
            {type === "all" ? t(`empty.${view}`) : t("empty.filtered")}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <section key={group.bucket}>
              <h2 className="text-muted-foreground mb-2 px-1 text-xs font-medium tracking-wide uppercase">
                {t(`dateGroup.${group.bucket}`)}
              </h2>
              <div className="bg-card divide-y overflow-hidden rounded-xl border">
                {group.items.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onMarkRead={markRead}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </PageContainer>
  );
}
