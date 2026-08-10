"use client";

import { useState } from "react";
import { Check, RotateCcw, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  RichTextEditor,
  plainTextToHtml,
} from "@/components/common/rich-text-editor";
import { Button } from "@/components/ui/button";
import { useJobDetailLive } from "./job-detail-live";

/**
 * Editable job description surface for the İlan Detayları tab. Patches the
 * live job store on save (API persistence still TODO).
 */
export function JobDescriptionEditor({
  initialValue,
}: {
  initialValue: string;
}) {
  const t = useTranslations("jobs");
  const { patchJob } = useJobDetailLive();
  const [value, setValue] = useState(() => plainTextToHtml(initialValue));
  const [savedValue, setSavedValue] = useState(() =>
    plainTextToHtml(initialValue),
  );
  const [justSaved, setJustSaved] = useState(false);

  const dirty = value !== savedValue;

  function handleSave() {
    // TODO: persist via job update server action once the API exists.
    setSavedValue(value);
    patchJob({ description: value });
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  }

  function handleReset() {
    setValue(savedValue);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-muted-foreground text-xs">
          {t("details.editorHint")}
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            disabled={!dirty}
            onClick={handleReset}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {t("details.editorReset")}
          </Button>
          <Button
            type="button"
            size="sm"
            className="gap-1.5 shadow-sm"
            disabled={!dirty}
            onClick={handleSave}
          >
            {justSaved ? (
              <Check className="size-3.5" aria-hidden="true" />
            ) : (
              <Save className="size-3.5" aria-hidden="true" />
            )}
            {justSaved ? t("details.editorSaved") : t("details.editorSave")}
          </Button>
        </div>
      </div>

      <RichTextEditor
        value={value}
        onChange={setValue}
        placeholder={t("details.editorPlaceholder")}
        aria-label={t("details.descriptionTitle")}
        className="theme-1:shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_12%,transparent)]"
      />
    </div>
  );
}
