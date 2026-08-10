"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  Building2,
  Mail,
  Puzzle,
  Shield,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  getActiveSettingsGroup,
  SETTINGS_NAV,
  type SettingsGroupKey,
} from "../config";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<SettingsGroupKey, LucideIcon> = {
  general: Building2,
  management: Shield,
  email: Mail,
  recruitment: BriefcaseBusiness,
  system: Puzzle,
};

/**
 * Top-level settings group tabs (5). Clicking a group navigates to its first
 * item when the current route is outside that group.
 */
export function SettingsGroupTabs() {
  const pathname = usePathname();
  const t = useTranslations("settings");
  const activeGroup = getActiveSettingsGroup(pathname);

  return (
    <nav
      className="border-border/60 theme-1:border-primary/10 mb-5 overflow-x-auto border-b"
      aria-label={t("groupNavLabel")}
    >
      <ul className="flex min-w-max items-stretch gap-1 pb-px">
        {SETTINGS_NAV.map((group) => {
          const active = group.key === activeGroup.key;
          const Icon = GROUP_ICONS[group.key];
          const href = group.items[0]?.href ?? "/settings";

          return (
            <li key={group.key}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-10 items-center gap-2 px-3 text-sm whitespace-nowrap transition-colors",
                  "focus-visible:ring-ring rounded-t-lg focus-visible:ring-2 focus-visible:outline-none",
                  active
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                {t(`groups.${group.key}`)}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-2 -bottom-px h-0.5 rounded-full transition-colors",
                    active ? "bg-primary" : "bg-transparent",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Left sub-nav for the active settings group only (2–4 items).
 */
export function SettingsNav() {
  const pathname = usePathname();
  const t = useTranslations("settings");
  const activeGroup = getActiveSettingsGroup(pathname);

  return (
    <nav
      className="md:w-56 md:shrink-0"
      aria-label={t("subNavLabel", { group: t(`groups.${activeGroup.key}`) })}
    >
      <p className="text-muted-foreground/70 mb-2 px-3 text-[10px] font-medium tracking-[0.14em] uppercase md:hidden">
        {t(`groups.${activeGroup.key}`)}
      </p>
      <ul className="flex gap-1 overflow-x-auto pb-1 md:flex-col md:gap-0.5 md:overflow-visible md:pb-0">
        {activeGroup.items.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="shrink-0 md:shrink">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                title={t(`items.${item.key}.description`)}
                className={cn(
                  "relative flex h-9 items-center rounded-lg px-3 text-sm transition-colors md:h-8",
                  "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
                  active
                    ? "bg-primary/10 text-primary font-medium md:bg-transparent md:font-semibold md:before:bg-primary md:before:absolute md:before:top-1/2 md:before:left-0 md:before:h-4 md:before:w-1 md:before:-translate-y-1/2 md:before:rounded-full"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50 md:hover:bg-transparent",
                )}
              >
                <span className="min-w-0 truncate">
                  {t(`items.${item.key}.label`)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
