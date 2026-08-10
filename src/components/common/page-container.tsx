import { cn } from "@/lib/utils";

/**
 * Page content wrapper — every page layout uses this.
 * Matches the calendar content width (`max-w-7xl`) so screens stay consistent
 * and side gutters don't grow excessively on large viewports.
 */
export function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl p-4 sm:p-6", className)}>
      {children}
    </div>
  );
}
