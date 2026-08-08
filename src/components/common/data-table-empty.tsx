"use client";

import { useTranslations } from "next-intl";

/**
 * Empty-state fallback for {@link DataTable}. A leaf client component so the
 * default "no records" copy resolves through i18n without forcing the whole
 * table (which may render on the server) to become a client component.
 */
export function DataTableEmpty({ message }: { message?: string }) {
  const t = useTranslations("common");

  return (
    <div className="bg-card text-muted-foreground rounded-xl border p-10 text-center text-sm">
      {message ?? t("noRecords")}
    </div>
  );
}
