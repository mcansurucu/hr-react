"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { CornerDownRight } from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { MAIN_NAV } from "@/config/navigation";
import { SETTINGS_NAV } from "@/features/settings";
import type { Job } from "@/features/jobs";
import { SEARCH_ACTIONS } from "../lib/actions";
import { matches } from "../lib/normalize";
import { useRecent } from "../hooks/use-recent";
import type { RecentItem, SearchResult } from "../types";

interface CommandPaletteProps {
  jobs: Job[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({
  jobs,
  open,
  onOpenChange,
}: CommandPaletteProps) {
  const router = useRouter();
  const t = useTranslations("search");
  const tNav = useTranslations("nav");
  const tSettings = useTranslations("settings");
  const { recent, pushRecent } = useRecent();
  const [query, setQuery] = useState("");
  // Controlled cmdk selection. cmdk auto-selects (and fires onValueChange for)
  // the first item on mount; we ignore that until the user actually interacts
  // (mouse move / arrow keys), so the palette opens with nothing highlighted.
  // The ref keeps the "has interacted" check synchronous within the same event.
  const [value, setValue] = useState("");
  const interactedRef = useRef(false);
  const markInteracted = useCallback(() => {
    interactedRef.current = true;
  }, []);

  useEffect(() => {
    if (open) {
      interactedRef.current = false;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset selection on open
      setValue("");
    }
  }, [open]);

  // Jobs come from mock data (wiki 15 — real multi-record search needs a backend).
  const jobResults = useMemo<SearchResult[]>(
    () =>
      jobs.map((job) => ({
        id: `job:${job.id}`,
        type: "job",
        title: job.title,
        subtitle: `${job.department} · ${job.location}`,
        href: `/jobs/${job.id}`,
        keywords: [job.referenceNo, job.department, job.location],
      })),
    [jobs],
  );

  const pageResults = useMemo<SearchResult[]>(() => {
    const nav = MAIN_NAV.map<SearchResult>((item) => ({
      id: `page:${item.href}`,
      type: "page",
      title: tNav(item.labelKey),
      href: item.href,
    }));
    const settings = SETTINGS_NAV.flatMap(
      (group) => group.items,
    ).map<SearchResult>((item) => ({
      id: `page:${item.href}`,
      type: "page",
      title: tSettings(`items.${item.key}.label`),
      href: item.href,
    }));
    return [...nav, ...settings];
  }, [tNav, tSettings]);

  const actionResults = useMemo<SearchResult[]>(
    () =>
      SEARCH_ACTIONS.map((action) => ({
        id: `action:${action.id}`,
        type: "action",
        title: t(`actions.${action.labelKey}`),
        href: action.href,
      })),
    [t],
  );

  function handleSelect(item: SearchResult | RecentItem) {
    onOpenChange(false);
    setQuery("");
    pushRecent({
      id: item.id,
      type: item.type,
      title: item.title,
      subtitle: item.subtitle,
      href: item.href,
    });
    router.push(item.href);
  }

  const showRecent = query === "" && recent.length > 0;

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("dialogTitle")}
      description={t("dialogDescription")}
      overlayClassName="bg-black/60 backdrop-blur-sm"
      className="top-[15%] w-[calc(100%-2rem)] max-w-xl gap-0 border border-neutral-300 p-0 sm:max-w-xl"
      // 1px grey container border (className above) + a 10px, 50%-transparent
      // white ring OUTSIDE the container (box-shadow spread). Inline so Tailwind
      // doesn't drop the rgba(); works now that overflow-hidden is gone.
      style={{ boxShadow: "0 0 0 6px rgba(255,255,255,0.3)" }}
    >
      <Command
        value={value}
        onValueChange={(next) => {
          if (interactedRef.current) setValue(next);
        }}
        onMouseMove={markInteracted}
        onKeyDownCapture={(event) => {
          if (
            event.key === "ArrowDown" ||
            event.key === "ArrowUp" ||
            event.key === "Home" ||
            event.key === "End"
          ) {
            markInteracted();
          }
        }}
        // Turkish-aware, partial matching over the item's title + keywords.
        filter={(itemValue, search, keywords) =>
          matches([itemValue, ...(keywords ?? [])].join(" "), search) ? 1 : 0
        }
      >
        <CommandInput
          placeholder={t("placeholder")}
          value={query}
          onValueChange={setQuery}
        />
        <CommandList>
          <CommandEmpty>
            <p className="text-sm font-medium">{t("empty.title")}</p>
            <p className="text-muted-foreground mt-1 text-xs">
              {t("empty.hint")}
            </p>
          </CommandEmpty>

          {showRecent && (
            <CommandGroup heading={t("groups.recent")}>
              {recent.map((item) => (
                <CommandItem
                  key={`recent:${item.id}`}
                  value={`recent:${item.id}`}
                  keywords={[item.title]}
                  onSelect={() => handleSelect(item)}
                >
                  <CornerDownRight
                    className="text-muted-foreground/40 size-3.5"
                    aria-hidden="true"
                  />
                  <span className="flex-1 truncate">{item.title}</span>
                  {item.subtitle && (
                    <span className="text-muted-foreground truncate text-xs">
                      {item.subtitle}
                    </span>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          <ResultGroup
            heading={t("groups.jobs")}
            items={jobResults}
            onSelect={handleSelect}
          />
          <ResultGroup
            heading={t("groups.pages")}
            items={pageResults}
            onSelect={handleSelect}
          />
          <ResultGroup
            heading={t("groups.actions")}
            items={actionResults}
            onSelect={handleSelect}
          />
        </CommandList>

        <div className="text-muted-foreground flex h-14 items-center gap-4 border-t px-4 text-xs">
          <FooterHint keyLabel="↑↓" label={t("footer.navigate")} />
          <FooterHint keyLabel="↵" label={t("footer.select")} />
          <FooterHint
            keyLabel="esc"
            label={t("footer.close")}
            className="ml-auto"
          />
        </div>
      </Command>
    </CommandDialog>
  );
}

function ResultGroup({
  heading,
  items,
  onSelect,
}: {
  heading: string;
  items: SearchResult[];
  onSelect: (item: SearchResult) => void;
}) {
  if (items.length === 0) return null;
  return (
    <CommandGroup heading={heading}>
      {items.map((item) => (
        <CommandItem
          key={item.id}
          value={item.id}
          keywords={[item.title, ...(item.keywords ?? [])]}
          onSelect={() => onSelect(item)}
        >
          <CornerDownRight
            className="text-muted-foreground/40 size-3.5"
            aria-hidden="true"
          />
          <span className="flex-1 truncate">{item.title}</span>
          {item.subtitle && (
            <span className="text-muted-foreground truncate text-xs">
              {item.subtitle}
            </span>
          )}
        </CommandItem>
      ))}
    </CommandGroup>
  );
}

function FooterHint({
  keyLabel,
  label,
  className,
}: {
  keyLabel: string;
  label: string;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-1.5 ${className ?? ""}`}>
      <kbd className="bg-muted inline-flex h-5 min-w-5 items-center justify-center rounded border px-1 font-sans text-[10px] font-medium">
        {keyLabel}
      </kbd>
      {label}
    </span>
  );
}
