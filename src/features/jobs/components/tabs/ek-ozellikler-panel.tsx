"use client";

import { useState } from "react";
import { Check, EyeOff, RotateCcw, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useJobDetailLive } from "../job-detail-live";

/**
 * Ek Özellikler tab (wiki 6.1.2): plain-text hidden evaluation criteria.
 * Never shown to candidates — used only by CV scoring/matching.
 */
export function EkOzelliklerPanel() {
  const t = useTranslations("jobs");
  const { job, patchJob } = useJobDetailLive();
  const [value, setValue] = useState(job.hiddenCriteria);
  const [savedValue, setSavedValue] = useState(job.hiddenCriteria);
  const [justSaved, setJustSaved] = useState(false);

  const dirty = value !== savedValue;

  function handleSave() {
    // TODO: persist via job update server action once the API exists.
    setSavedValue(value);
    patchJob({ hiddenCriteria: value });
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  }

  function handleReset() {
    setValue(savedValue);
  }

  return (
    <Card className="theme-1:ring-primary/10">
      <CardHeader className="border-border/60 border-b">
        <CardTitle>{t("extras.title")}</CardTitle>
        <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
          <EyeOff className="size-3.5" aria-hidden="true" />
          {t("extras.hint")}
        </p>
      </CardHeader>
      <CardContent className="space-y-3 pt-4">
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            disabled={!dirty}
            onClick={handleReset}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {t("extras.reset")}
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
            {justSaved ? t("extras.saved") : t("extras.save")}
          </Button>
        </div>

        <Textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t("extras.placeholder")}
          aria-label={t("extras.title")}
          className="theme-1:focus-visible:border-primary min-h-48 resize-y text-sm leading-relaxed"
        />
      </CardContent>
    </Card>
  );
}
