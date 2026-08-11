"use client";

import { ArrowDown, ArrowUp, ArrowUpDown, Filter, Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type ColumnSortDirection = "asc" | "desc";

export interface ColumnHeaderOption {
  value: string;
  label: string;
}

export interface ColumnHeaderControlProps {
  label: string;
  align?: "left" | "right";
  /** Active sort for this column (null = not sorted). */
  sortDirection?: ColumnSortDirection | null;
  onSortChange: (direction: ColumnSortDirection | null) => void;
  /** Text search value for this column. Omit to hide text filter. */
  textFilter?: string;
  onTextFilterChange?: (value: string) => void;
  textFilterPlaceholder?: string;
  /** Select filter (e.g. status). Omit to hide. */
  selectFilter?: string;
  onSelectFilterChange?: (value: string) => void;
  selectOptions?: ColumnHeaderOption[];
  selectAllLabel?: string;
  className?: string;
}

export function ColumnHeaderControl({
  label,
  align = "left",
  sortDirection = null,
  onSortChange,
  textFilter,
  onTextFilterChange,
  textFilterPlaceholder,
  selectFilter,
  onSelectFilterChange,
  selectOptions,
  selectAllLabel,
  className,
}: ColumnHeaderControlProps) {
  const t = useTranslations("common");
  const hasText = typeof textFilter === "string" && !!onTextFilterChange;
  const hasSelect =
    typeof selectFilter === "string" &&
    !!onSelectFilterChange &&
    !!selectOptions?.length;
  const isFiltered =
    (hasText && textFilter.trim().length > 0) ||
    (hasSelect && selectFilter !== "all");
  const isActive = !!sortDirection || isFiltered;

  function clearAll() {
    onSortChange(null);
    onTextFilterChange?.("");
    onSelectFilterChange?.("all");
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "hover:text-foreground focus-visible:ring-ring inline-flex max-w-full items-center gap-1 rounded-md px-1 py-0.5 text-left text-[13px] font-medium transition-colors outline-none focus-visible:ring-2",
          align === "right" && "ml-auto flex-row-reverse text-right",
          isActive ? "text-primary" : "text-muted-foreground",
          className,
        )}
      >
        <span className="truncate">{label}</span>
        {sortDirection === "asc" ? (
          <ArrowUp className="size-3.5 shrink-0" aria-hidden="true" />
        ) : sortDirection === "desc" ? (
          <ArrowDown className="size-3.5 shrink-0" aria-hidden="true" />
        ) : isFiltered ? (
          <Filter className="size-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <ArrowUpDown
            className="size-3.5 shrink-0 opacity-50"
            aria-hidden="true"
          />
        )}
        <span className="sr-only">{t("columnHeader.controls", { label })}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align === "right" ? "end" : "start"}
        className="w-56 p-1.5"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("columnHeader.sort")}</DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() => onSortChange(sortDirection === "asc" ? null : "asc")}
          >
            <ArrowUp className="size-4" aria-hidden="true" />
            {t("columnHeader.sortAsc")}
            {sortDirection === "asc" ? (
              <span className="text-primary ml-auto text-xs">✓</span>
            ) : null}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              onSortChange(sortDirection === "desc" ? null : "desc")
            }
          >
            <ArrowDown className="size-4" aria-hidden="true" />
            {t("columnHeader.sortDesc")}
            {sortDirection === "desc" ? (
              <span className="text-primary ml-auto text-xs">✓</span>
            ) : null}
          </DropdownMenuItem>
        </DropdownMenuGroup>

        {hasText ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>{t("columnHeader.filter")}</DropdownMenuLabel>
              <div
                className="px-1 py-1"
                onKeyDown={(event) => event.stopPropagation()}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="relative">
                  <Search
                    className="text-muted-foreground pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <Input
                    value={textFilter}
                    onChange={(event) => onTextFilterChange(event.target.value)}
                    placeholder={
                      textFilterPlaceholder ??
                      t("columnHeader.searchPlaceholder")
                    }
                    aria-label={t("columnHeader.filterFor", { label })}
                    className="h-8 pl-7 text-xs"
                  />
                </div>
              </div>
            </DropdownMenuGroup>
          </>
        ) : null}

        {hasSelect ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup
              value={selectFilter}
              onValueChange={(value) => {
                if (typeof value === "string") onSelectFilterChange(value);
              }}
            >
              <DropdownMenuLabel>{t("columnHeader.filter")}</DropdownMenuLabel>
              <DropdownMenuRadioItem value="all">
                {selectAllLabel ?? t("columnHeader.all")}
              </DropdownMenuRadioItem>
              {selectOptions.map((option) => (
                <DropdownMenuRadioItem key={option.value} value={option.value}>
                  {option.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </>
        ) : null}

        {isActive ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={clearAll}>
                <X className="size-4" aria-hidden="true" />
                {t("columnHeader.clear")}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Compact clear-filters control used above tables. */
export function ClearColumnFiltersButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  const t = useTranslations("common");
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      disabled={disabled}
      onClick={onClick}
      className="text-muted-foreground"
    >
      <X data-icon="inline-start" />
      {t("columnHeader.clearAll")}
    </Button>
  );
}
