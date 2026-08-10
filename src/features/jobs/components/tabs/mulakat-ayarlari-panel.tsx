import { Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { JobDetail } from "../../types";

/**
 * Mülakat Ayarları tab (wiki 6.1.4): the interview stages assigned to the post,
 * in order. Stages are authored in Mülakat Yönetimi; here they are assigned and
 * sequenced. Read-only listing.
 */
export async function MulakatAyarlariPanel({ job }: { job: JobDetail }) {
  const t = await getTranslations("jobs");
  const stages = [...job.interviews].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {stages.length > 0
            ? t("interviews.count", { count: stages.length })
            : t("interviews.none")}
        </p>
        <Button variant="outline" size="sm">
          <Plus className="size-3.5" aria-hidden="true" />
          {t("interviews.add")}
        </Button>
      </div>

      {stages.length > 0 ? (
        <ol className="space-y-3">
          {stages.map((stage) => (
            <li key={stage.id}>
              <Card className="theme-1:ring-primary/10">
                <CardContent className="flex items-start gap-3">
                  <span
                    className="bg-primary text-primary-foreground mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-medium tabular-nums shadow-sm"
                    aria-hidden="true"
                  >
                    {stage.order}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium">{stage.name}</p>
                      <Badge
                        variant="outline"
                        className={cn(
                          "font-normal",
                          stage.status === "active"
                            ? "bg-success/10 text-success border-transparent"
                            : "text-muted-foreground",
                        )}
                      >
                        {stage.status === "active"
                          ? t("interviews.stageActive")
                          : t("interviews.stageDraft")}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-0.5 text-sm">
                      {stage.description}
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {t("interviews.defaultAssignee", {
                        name: stage.defaultAssignee,
                      })}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      ) : (
        <Card>
          <CardContent className="text-muted-foreground py-10 text-center text-sm">
            {t("interviews.emptyCta")}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
