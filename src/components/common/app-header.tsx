import Link from "next/link";
import { Bell } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { SidebarToggle } from "@/components/common/sidebar-toggle";
import { UserMenu } from "@/components/common/user-menu";
import { SearchTrigger } from "@/features/search";
import { cn } from "@/lib/utils";

// TODO: source the unread count from the notifications feature once wired.
const UNREAD_NOTIFICATIONS = 5;

export async function AppHeader() {
  const t = await getTranslations();

  return (
    <header className="bg-card fixed inset-x-0 top-0 z-40 flex h-(--header-height) shrink-0 items-center gap-3 border-b px-4">
      <SidebarToggle />

      <Link
        href="/"
        aria-label={t("header.home")}
        className="focus-visible:ring-ring flex items-center gap-2 rounded-md font-medium transition-opacity outline-none hover:opacity-80 focus-visible:ring-2"
      >
        <span
          aria-hidden="true"
          className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md text-sm"
        >
          H
        </span>
        HumanOre
      </Link>

      <div className="ml-auto flex items-center gap-2">
        <SearchTrigger />
        <Link
          href="/notifications"
          aria-label={t("header.notifications", {
            count: UNREAD_NOTIFICATIONS,
          })}
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "relative size-10",
          )}
        >
          <Bell className="size-5" aria-hidden="true" />
          <span className="bg-primary text-primary-foreground absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-medium">
            {UNREAD_NOTIFICATIONS}
          </span>
        </Link>
        <UserMenu />
      </div>
    </header>
  );
}
