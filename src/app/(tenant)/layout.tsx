import { cookies } from "next/headers";
import { AppHeader } from "@/components/common/app-header";
import { AppSidebar } from "@/components/common/app-sidebar";
import { PageTransition } from "@/components/common/page-transition";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { getJobs } from "@/features/jobs";
import { SearchProvider } from "@/features/search";

// Kept in sync with the sidebar primitive's SIDEBAR_COOKIE_NAME. Not imported
// from there: that module is "use client", so a server import would resolve to
// a client-reference proxy (not the string) and silently break the cookie read.
const SIDEBAR_STATE_COOKIE = "sidebar_state";

export default async function TenantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Restore the persisted collapsed/expanded state (the provider writes this
  // cookie on toggle). Absent → expanded; only an explicit "false" collapses.
  const sidebarState = (await cookies()).get(SIDEBAR_STATE_COOKIE)?.value;
  const defaultOpen = sidebarState !== "false";

  // Jobs feed the command palette (mock data until a search backend exists).
  const jobs = await getJobs();

  return (
    <SearchProvider jobs={jobs}>
      <SidebarProvider
        defaultOpen={defaultOpen}
        className="flex-col"
        // Widen the collapsed rail so the 40px icon button keeps an equal 12px
        // gutter on both sides (matching the expanded group padding).
        style={{ "--sidebar-width-icon": "4rem" } as React.CSSProperties}
      >
        <AppHeader />
        <div className="flex flex-1 pt-(--header-height)">
          <AppSidebar />
          <SidebarInset>
            <PageTransition>{children}</PageTransition>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </SearchProvider>
  );
}
