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
                  <SidebarMenuItem key={item.href}>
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
                        active &&
                          "data-active:bg-primary data-active:text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                      )}
                    >
                      <item.icon aria-hidden="true" />
                      <span>{label}</span>
                    </SidebarMenuButton>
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
