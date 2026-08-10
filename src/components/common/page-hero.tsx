"use client";

import { CollapsibleHeroBand } from "@/components/common/collapsible-hero-band";
import { getNavItem, type NavKey } from "@/config/navigation";
import { cn } from "@/lib/utils";

export interface PageHeroProps {
  /** Nav key used to resolve the Lucide icon on the client (serializable). */
  iconKey: NavKey;
  title: string;
  description?: string;
  /** Optional status / count pill in the expandable body. */
  meta?: React.ReactNode;
  /** Right-side tools / primary actions (search, export, filter, create…). */
  actions?: React.ReactNode;
  /** Optional secondary band below the identity row (filters, legend…). */
  children?: React.ReactNode;
  /** Start expanded (default true). */
  defaultExpanded?: boolean;
  className?: string;
}

/**
 * Compact content-page hero used at the top of every main menu screen.
 * Identity reads as `Title / description` on one vertically centered row;
 * actions and secondary content collapse via the pinned top-right control.
 */
export function PageHero({
  iconKey,
  title,
  description,
  meta,
  actions,
  children,
  defaultExpanded = true,
  className,
}: PageHeroProps) {
  const Icon = getNavItem(iconKey).icon;
  const hasBody = Boolean(meta || actions || children);

  return (
    <CollapsibleHeroBand
      className={cn("mb-4", className)}
      defaultExpanded={defaultExpanded}
      header={
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            aria-hidden="true"
            className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg"
          >
            <Icon className="size-4" />
          </div>
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <h1 className="text-foreground shrink-0 text-base leading-none font-medium tracking-tight sm:text-lg">
              {title}
            </h1>
            {description ? (
              <>
                <span
                  className="text-muted-foreground shrink-0 text-sm leading-none"
                  aria-hidden="true"
                >
                  /
                </span>
                <p className="text-muted-foreground min-w-0 truncate text-xs leading-none sm:text-sm">
                  {description}
                </p>
              </>
            ) : null}
          </div>
        </div>
      }
    >
      {hasBody ? (
        <div className="flex flex-col gap-2.5">
          {meta ? (
            <div className="text-muted-foreground bg-muted/80 inline-flex max-w-full items-center gap-1 self-start rounded-full px-2 py-0.5 text-[11px]">
              {meta}
            </div>
          ) : null}

          {actions ? (
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              {actions}
            </div>
          ) : null}

          {children ? (
            <div
              className={cn(
                "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
                (meta || actions) && "border-border/60 border-t pt-2.5",
              )}
            >
              {children}
            </div>
          ) : null}
        </div>
      ) : null}
    </CollapsibleHeroBand>
  );
}
