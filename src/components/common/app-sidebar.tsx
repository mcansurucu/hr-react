"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { MAIN_NAV } from "@/config/navigation";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const { isMobile, setOpenMobile } = useSidebar();

  // On mobile the sidebar is an off-canvas Sheet; client-side navigation does
  // not unmount it, so it stays open over the new page. Close it on tap.
  // No-op on desktop (openMobile is unused there).
  function handleNavigate() {
    if (isMobile) setOpenMobile(false);
  }

  return (
    <Sidebar
      collapsible="icon"
      // Draw the divider as an outside box-shadow instead of an inset border,
      // so the 1px line never eats into the right-hand gutter.
      className="z-10 border-r-0! shadow-[1px_0_0_var(--sidebar-border)]"
    >
      <SidebarContent className="pt-[calc(var(--header-height)+0.5rem)]">
        <SidebarGroup className="px-3">
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {MAIN_NAV.map((item) => {
                const active = isActivePath(pathname, item.href);
                const label = t(item.labelKey);
                return (
                  <SidebarMenuItem key={item.href} className="relative">
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      onClick={handleNavigate}
                      isActive={active}
                      tooltip={label}
                      className={cn(
                        // Expanded stays comfortable (h-10). In the collapsed
                        // rail, enlarge the icon button to the same 40px
                        // (size-10) and keep px-3, so the icon sits at the exact
                        // same x/y in both states — it stays fixed, only the
                        // label and panel width animate. No jump.
                        "h-10 rounded-[10px] px-3 group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:px-3!",
                        // Default themes: filled active chip.
                        active &&
                          "data-active:bg-primary data-active:text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                        // Theme 1: soft wash + primary ink (reference design).
                        "theme-1:data-active:bg-sidebar-accent theme-1:data-active:font-medium theme-1:data-active:text-primary theme-1:data-active:hover:bg-sidebar-accent theme-1:data-active:hover:text-primary",
                        active &&
                          "theme-1:hover:bg-sidebar-accent theme-1:hover:text-primary",
                      )}
                    >
                      <item.icon aria-hidden="true" />
                      <span>{label}</span>
                    </SidebarMenuButton>
                    {/* Theme 1: vertical pill on the sidebar’s right edge. */}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="bg-primary pointer-events-none absolute top-1/2 -right-3 z-10 hidden h-7 w-1.5 -translate-y-1/2 rounded-full theme-1:block"
                      />
                    ) : null}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
