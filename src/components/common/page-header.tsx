import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Small uppercase context label above the title. */
  eyebrow?: string;
  icon?: LucideIcon;
  /** Right-side actions (buttons). */
  actions?: React.ReactNode;
  /** Optional secondary row under the description (legend, chips, counts). */
  meta?: React.ReactNode;
  className?: string;
}

/**
 * Shared tenant page header — light, corporate, consistent across modules.
 * Prefer this over ad-hoc `<h1>` stacks so spacing and hierarchy stay aligned.
 */
export function PageHeader({
  title,
  description,
  eyebrow,
  icon: Icon,
  actions,
  meta,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        {Icon ? (
          <span
            aria-hidden="true"
            className="text-primary mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_oklab,var(--primary)_8%,transparent)]"
          >
            <Icon className="size-4" strokeWidth={1.5} />
          </span>
        ) : null}

        <div className="min-w-0 space-y-1">
          {eyebrow ? (
            <p className="text-muted-foreground/80 text-[11px] font-medium tracking-[0.14em] uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-foreground text-lg font-medium tracking-tight">
            {title}
          </h1>
          {description ? (
            <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
              {description}
            </p>
          ) : null}
          {meta ? <div className="pt-1.5">{meta}</div> : null}
        </div>
      </div>

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:pt-0.5">
          {actions}
        </div>
      ) : null}
    </header>
  );
}

export interface PageHeaderLegendItem {
  label: string;
  hint?: string;
  tone?: "primary" | "success" | "warning" | "muted";
}

export interface PageHeaderLegendProps {
  items: PageHeaderLegendItem[];
  "aria-label"?: string;
  className?: string;
}

const TONE_DOT: Record<NonNullable<PageHeaderLegendItem["tone"]>, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  muted: "bg-muted-foreground/50",
};

/** Soft inline legend used under page titles (e.g. calendar event types). */
export function PageHeaderLegend({
  items,
  "aria-label": ariaLabel,
  className,
}: PageHeaderLegendProps) {
  return (
    <ul
      aria-label={ariaLabel}
      className={cn("flex flex-wrap gap-x-5 gap-y-1.5", className)}
    >
      {items.map((item) => (
        <li
          key={item.label}
          className="text-muted-foreground inline-flex max-w-full items-baseline gap-2 text-xs"
        >
          <span
            aria-hidden="true"
            className={cn(
              "mt-[0.35em] size-1.5 shrink-0 rounded-full",
              TONE_DOT[item.tone ?? "muted"],
            )}
          />
          <span className="text-foreground/85 font-medium">{item.label}</span>
          {item.hint ? (
            <span className="text-muted-foreground/85 truncate">
              · {item.hint}
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
