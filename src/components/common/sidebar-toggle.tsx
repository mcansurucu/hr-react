"use client";

import { Menu } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

/**
 * Sidebar open/close toggle. On mobile it's a hamburger that opens the
 * off-canvas menu. On md+ it's a panel-left icon whose left column is filled
 * while the sidebar is open (empty when collapsed) — a Cursor-style state
 * indicator.
 */
export function SidebarToggle({ className }: { className?: string }) {
  const t = useTranslations("common");
  const { toggleSidebar, state } = useSidebar();
  const open = state === "expanded";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleSidebar}
      aria-label={t("sidebarToggle")}
      aria-pressed={open}
      // size-10 + foreground matches the header's other icon buttons (search,
      // notifications). On md+ the -ml-1 nudge lines the 16px panel icon up with
      // the sidebar's nav-icon column (both centered at x=32).
      className={cn("size-10 md:-ml-1", className)}
    >
      <Menu className="size-5 md:hidden" aria-hidden="true" />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hidden size-4 md:block"
        aria-hidden="true"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M9 3v18" />
        {open && (
          <path
            d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4z"
            fill="currentColor"
            stroke="none"
          />
        )}
      </svg>
    </Button>
  );
}
