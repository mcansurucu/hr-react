"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { JOB_DETAIL_TABS } from "../constants";
import { cn } from "@/lib/utils";

/**
 * URL-addressable detail tabs (wiki 6.1). Pill-style nav that stays readable
 * on Theme 1’s soft surfaces and keeps deep-link / history behavior.
 */
export function JobDetailTabs({ jobId }: { jobId: string }) {
  const pathname = usePathname();
  const t = useTranslations("jobs");

  return (
    <nav
      aria-label={t("detail.tabsLabel")}
      className="bg-card theme-1:border-primary/10 rounded-xl border p-1.5"
    >
      <ul className="flex gap-1 overflow-x-auto">
        {JOB_DETAIL_TABS.map((tab) => {
          const href = `/jobs/${jobId}/${tab.segment}`;
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={tab.segment}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center rounded-lg px-3 text-sm whitespace-nowrap transition-colors focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
                  active
                    ? "bg-primary text-primary-foreground font-medium shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {t(tab.labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
