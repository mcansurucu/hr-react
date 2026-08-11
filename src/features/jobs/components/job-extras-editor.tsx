"use client";

import { useEffect, useRef, useState } from "react";
import { Check, EyeOff, LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export interface JobExtrasEditorProps {
  initialCriteria: string;
  className?: string;
}

type SaveState = "idle" | "saving" | "saved";

/**
 * Editable hidden-criteria field (wiki 6.1.2). Candidate-facing UI must never
 * show this text — scoring/matching only. Autosave is presentational until API.
 */
export function JobExtrasEditor({
  initialCriteria,
  className,
}: JobExtrasEditorProps) {
  const t = useTranslations("jobs");
  const [value, setValue] = useState(initialCriteria);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleChange(next: string) {
    setValue(next);
    setSaveState("saving");
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSaveState("saved");
    }, 700);
  }

  return (
    <section
      className={cn(
        "bg-card max-w-3xl overflow-hidden rounded-xl border shadow-sm ring-1 ring-foreground/[0.04]",
        className,
      )}
    >
      <div className="from-primary/[0.07] via-card to-card flex flex-wrap items-start justify-between gap-3 border-b bg-gradient-to-br px-4 py-4 sm:px-5">
        <div className="space-y-1.5">
          <h2 className="text-sm font-semibold tracking-tight">
            {t("extras.title")}
          </h2>
          <p className="text-muted-foreground flex items-start gap-1.5 text-xs leading-relaxed">
            <EyeOff className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            {t("extras.hint")}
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

      <div className="space-y-2 px-4 py-4 sm:px-5">
        <Label htmlFor="job-hidden-criteria" className="sr-only">
          {t("extras.title")}
        </Label>
        <Textarea
          id="job-hidden-criteria"
          value={value}
          onChange={(event) => handleChange(event.target.value)}
          placeholder={t("extras.placeholder")}
          className="bg-background/80 min-h-48 resize-y text-sm leading-relaxed"
        />
        <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 text-xs">
          <p>{t("extras.helper")}</p>
          <p className="tabular-nums">
            {t("extras.charCount", { count: value.trim().length })}
          </p>
        </div>
      </div>
    </section>
  );
}
