"use client";

import { useEffect, useRef, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  plainTextToEditorHtml,
  RichTextEditor,
} from "@/components/common/rich-text-editor";
import { cn } from "@/lib/utils";

export interface JobDescriptionEditorProps {
  initialDescription: string;
  className?: string;
}

type SaveState = "idle" | "saving" | "saved";

/**
 * Job description TipTap leaf with demo autosave feedback (wiki 6.1.1).
 * Persist to the API when job mutations land.
 */
export function JobDescriptionEditor({
  initialDescription,
  className,
}: JobDescriptionEditorProps) {
  const t = useTranslations("jobs");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialHtml = plainTextToEditorHtml(initialDescription);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleChange() {
    setSaveState("saving");
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSaveState("saved");
    }, 700);
  }

  return (
    <section className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold tracking-tight">
            {t("details.descriptionTitle")}
          </h2>
          <p className="text-muted-foreground text-xs">
            {t("details.descriptionHint")}
          </p>
        </div>
        <p
          className={cn(
            "inline-flex min-h-5 items-center gap-1.5 text-xs tabular-nums",
            saveState === "idle" && "text-muted-foreground/70",
            saveState === "saving" && "text-muted-foreground",
            saveState === "saved" && "text-success",
          )}
          aria-live="polite"
        >
          {saveState === "saving" ? (
            <>
              <LoaderCircle
                className="size-3.5 animate-spin"
                aria-hidden="true"
              />
              {t("details.saving")}
            </>
          ) : saveState === "saved" ? (
            <>
              <Check className="size-3.5" aria-hidden="true" />
              {t("details.saved")}
            </>
          ) : (
            t("details.autoSave")
          )}
        </p>
      </div>

      <RichTextEditor
        content={initialHtml}
        placeholder={t("details.descriptionPlaceholder")}
        aria-label={t("details.descriptionTitle")}
        onChange={handleChange}
      />
    </section>
  );
}
