"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export interface JobApplicationCountProps {
  jobId: string;
  count: number;
  className?: string;
}

/** Relative volume band — paired with the numeric count (color alone is never the signal). */
function volumeBand(count: number): "quiet" | "steady" | "busy" {
  if (count >= 50) return "busy";
  if (count >= 20) return "steady";
  return "quiet";
}

const BAND_METER: Record<ReturnType<typeof volumeBand>, string> = {
  quiet: "w-1/3",
  steady: "w-2/3",
  busy: "w-full",
};

/**
 * Compact application-count affordance for the jobs list.
 * Links to the job's applications (wiki 6 §2.1) without competing with row navigation.
 */
export function JobApplicationCount({
  jobId,
  count,
  className,
}: JobApplicationCountProps) {
  const t = useTranslations("jobs");

  if (count <= 0) {
    return (
      <span
        className={cn(
          "text-muted-foreground/70 inline-flex size-8 items-center justify-center rounded-lg text-sm",
          className,
        )}
        aria-label={t("table.applicationsNone")}
      >
        —
      </span>
    );
  }

  const band = volumeBand(count);

  return (
    <Link
      href={`/applications?job=${jobId}`}
      onClick={(event) => event.stopPropagation()}
      aria-label={t("table.applicationsLink", { count })}
      className={cn(
        "group relative z-10 inline-flex flex-col items-stretch gap-1 outline-none",
        className,
      )}
    >
      <span
        className={cn(
          "from-primary/12 to-primary/[0.04] inline-flex items-center justify-end gap-1 rounded-lg bg-gradient-to-br px-2.5 py-1.5",
          "ring-primary/15 shadow-[0_1px_0_0_color-mix(in_oklab,var(--primary)_12%,transparent)] ring-1",
          "transition-[background-color,box-shadow,ring-color] duration-200",
          "group-hover:from-primary/18 group-hover:to-primary/8 group-hover:ring-primary/30",
          "group-focus-visible:ring-ring group-focus-visible:ring-2 group-focus-visible:ring-offset-2",
        )}
      >
        <span className="text-primary text-[15px] leading-none font-semibold tracking-tight tabular-nums">
          {count}
        </span>
        <ArrowUpRight
          className="text-primary/45 size-3.5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100"
          aria-hidden="true"
        />
      </span>
      <span
        className="bg-primary/10 mx-0.5 h-0.5 overflow-hidden rounded-full"
        aria-hidden="true"
      >
        <span
          className={cn(
            "bg-primary block h-full rounded-full transition-[width] duration-300",
            BAND_METER[band],
          )}
        />
      </span>
    </Link>
  );
}
