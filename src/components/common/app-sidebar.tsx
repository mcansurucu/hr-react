"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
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
  const tCommon = useTranslations("common");
  const tHeader = useTranslations("header");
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
      <SidebarHeader className="h-(--header-height) justify-center px-4 group-data-[collapsible=icon]:px-0">
        <Link
          href="/"
          aria-label={tHeader("home")}
          onClick={handleNavigate}
          className={cn(
            "focus-visible:ring-sidebar-ring flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2",
            "group-data-[collapsible=icon]:size-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:self-center",
          )}
        >
          <span
            aria-hidden="true"
            className="bg-sidebar-primary text-sidebar-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-md text-sm font-semibold"
          >
            H
          </span>
          <span className="text-sidebar-accent-foreground truncate text-base font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
            {tCommon("appName")}
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-3 pt-1">
          <SidebarGroupLabel className="text-sidebar-foreground/70 mb-1 h-auto px-3 py-2 text-[11px] font-semibold tracking-[0.08em] uppercase">
            {t("menu")}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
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
                        // Expanded stays comfortable. In the collapsed rail,
                        // enlarge the icon button to 40px and keep px-3 so the
                        // icon sits at the same x in both states.
                        "h-11 rounded-md px-3 text-[15px] font-normal",
                        "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        "group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:px-3!",
                        "[&_svg]:size-[1.125rem] [&_svg]:stroke-[1.5]",
                        active &&
                          "data-active:bg-sidebar-primary/15 data-active:font-medium data-active:text-sidebar-accent-foreground hover:bg-sidebar-primary/20 hover:text-sidebar-accent-foreground",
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
