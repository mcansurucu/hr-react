import { cn } from "@/lib/utils";

/**
 * Page content wrapper — every page layout uses this.
 * The standard 24px (p-6) content padding + max width is managed in one place
 * (no per-page padding).
 */
export function PageContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl p-4 sm:p-6", className)}>
      {children}
    </div>
  );
}
