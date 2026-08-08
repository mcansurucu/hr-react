import { EyeOff } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { JobDetail } from "../../types";

/**
 * Ek Özellikler tab (wiki 6.1.2): hidden evaluation criteria. Never shown to
 * candidates — used only by CV scoring/matching. Read-only text here.
 */
export async function EkOzelliklerPanel({ job }: { job: JobDetail }) {
  const t = await getTranslations("jobs");
  const paragraphs = job.hiddenCriteria.split("\n\n").filter(Boolean);

  return (
    <Card className="max-w-3xl">
      <CardHeader>
        <CardTitle>{t("extras.title")}</CardTitle>
        <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
          <EyeOff className="size-3.5" aria-hidden="true" />
          {t("extras.hint")}
        </p>
      </CardHeader>
      <CardContent>
        {paragraphs.length > 0 ? (
          <div className="space-y-3">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="text-sm leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">{t("extras.empty")}</p>
        )}
      </CardContent>
    </Card>
  );
}
