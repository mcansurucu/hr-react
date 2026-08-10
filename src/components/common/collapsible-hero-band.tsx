"use client";

import { useId, useState } from "react";
import { ChevronUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Shared Theme-1 page band with a pinned top-right expand/collapse control.
 * Header stays fixed; body collapses via CSS grid rows (no motion “drop”).
 * Chevron only flips 180° with a transform transition.
 */
export function CollapsibleHeroBand({
  header,
  children,
  defaultExpanded = true,
  className,
}: {
  header: React.ReactNode;
  children?: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}) {
  const t = useTranslations("common");
  const panelId = useId();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const hasBody = children != null && children !== false;

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-xl border bg-card px-3 sm:px-3.5",
        "theme-1:border-primary/10 theme-1:bg-gradient-to-r theme-1:from-primary/[0.10] theme-1:via-card theme-1:to-card",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="bg-primary/20 pointer-events-none absolute -top-12 -left-10 hidden size-28 rounded-full blur-2xl theme-1:block"
      />

      <div
        className={cn(
          "relative flex h-[48px] items-center",
          hasBody && "pr-9",
        )}
      >
        <div className="min-w-0 flex-1">{header}</div>

        {hasBody ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-foreground absolute top-1/2 right-0 z-10 size-7 -translate-y-1/2"
            aria-expanded={expanded}
            aria-controls={panelId}
            aria-label={expanded ? t("heroCollapse") : t("heroExpand")}
            onClick={() => setExpanded((current) => !current)}
          >
            <ChevronUp
              className={cn(
                "size-4 transition-transform duration-200 ease-out motion-reduce:transition-none",
                !expanded && "rotate-180",
              )}
              aria-hidden="true"
            />
          </Button>
        ) : null}
      </div>

      {hasBody ? (
        <div
          id={panelId}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
          aria-hidden={!expanded}
          {...(!expanded ? { inert: true } : {})}
        >
          <div
            className={cn(
              "min-h-0 overflow-hidden",
              !expanded && "pointer-events-none",
            )}
          >
            <div className="border-border/60 border-t pt-2.5 pb-2.5">
              {children}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
