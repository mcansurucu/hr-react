"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSearch } from "./search-provider";

/**
 * The header search field. Presentational button that opens the command palette
 * (wiki 15 §Global Arama Giriş Noktası) — the real input lives in the palette.
 */
export function SearchTrigger({ className }: { className?: string }) {
  const t = useTranslations("common");
  const { open } = useSearch();

  return (
    <button
      type="button"
      onClick={open}
      aria-label={t("searchAriaLabel")}
      className={cn(
        // Mobile: the same ghost icon button as the header's other actions
        // (matches the notification button — ghost, size-10).
        buttonVariants({ variant: "ghost", size: "icon" }),
        "size-10 gap-2",
        // md+: expand into the full centered search bar (absolute, out of flow).
        "md:border-input md:text-muted-foreground md:absolute md:left-1/2 md:h-10 md:w-full md:max-w-sm md:-translate-x-1/2 md:justify-start md:rounded-md md:px-3 md:font-normal",
        className,
      )}
    >
      <Search className="size-5 md:size-4" aria-hidden="true" />
      <span className="hidden flex-1 text-left md:block">{t("search")}</span>
      <span className="hidden items-center gap-1 md:flex">
        <kbd className="bg-muted inline-flex size-5 items-center justify-center rounded border text-xs font-medium">
          ⌘
        </kbd>
        <kbd className="bg-muted inline-flex size-5 items-center justify-center rounded border text-[11px] font-medium">
          K
        </kbd>
      </span>
    </button>
  );
}
