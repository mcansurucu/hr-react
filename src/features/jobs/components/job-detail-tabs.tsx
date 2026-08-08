"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { JOB_DETAIL_TABS } from "../constants";
import { cn } from "@/lib/utils";

/**
 * URL-addressable detail tabs (wiki 6.1). Each tab is a route under
 * `/jobs/[id]/`; the active tab is derived from the pathname so deep links and
 * back/forward work. Rendered in the `/jobs/[id]` layout under the header.
 */
export function JobDetailTabs({ jobId }: { jobId: string }) {
  const pathname = usePathname();
  const t = useTranslations("jobs");

  return (
    <nav aria-label={t("detail.tabsLabel")} className="border-border border-b">
      <ul className="-mb-px flex gap-1 overflow-x-auto">
        {JOB_DETAIL_TABS.map((tab) => {
          const href = `/jobs/${jobId}/${tab.segment}`;
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={tab.segment}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center border-b-2 px-3 text-sm whitespace-nowrap transition-colors focus-visible:outline-none",
                  active
                    ? "border-primary text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground border-transparent",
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
