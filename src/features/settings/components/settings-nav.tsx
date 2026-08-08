"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { SETTINGS_NAV } from "../config";
import { cn } from "@/lib/utils";

export function SettingsNav() {
  const pathname = usePathname();
  const t = useTranslations("settings");

  return (
    <nav className="md:w-56 md:shrink-0" aria-label={t("navLabel")}>
      <div className="flex flex-col">
        {SETTINGS_NAV.map((group, index) => (
          <div key={group.key} className={cn(index > 0 && "mt-3")}>
            <p className="text-muted-foreground/60 mb-0.5 px-3 text-[10px] font-medium tracking-wider uppercase">
              {t(`groups.${group.key}`)}
            </p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex h-8 items-center rounded-lg px-3 text-sm transition-colors",
                        active
                          ? "text-primary before:bg-primary font-semibold before:absolute before:top-1/2 before:left-0 before:h-4 before:w-1 before:-translate-y-1/2 before:rounded-full"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {t(`items.${item.key}.label`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
