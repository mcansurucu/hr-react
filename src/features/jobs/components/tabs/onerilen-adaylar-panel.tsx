import { Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { JobDetail, RecommendedCandidate } from "../../types";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("tr");
}

function scoreTone(score: number): string {
  if (score >= 85) return "text-success";
  if (score >= 70) return "text-warning";
  return "text-muted-foreground";
}

async function CandidateRow({
  candidate,
}: {
  candidate: RecommendedCandidate;
}) {
  const t = await getTranslations("jobs");
  return (
    <li className="flex items-center gap-3 py-3">
      <span
        className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-medium"
        aria-hidden="true"
      >
        {initials(candidate.name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{candidate.name}</p>
        <p className="text-muted-foreground truncate text-xs">
          {candidate.previousJobTitle} ·{" "}
          {t("recommended.lastStage", { stage: candidate.lastStage })} ·{" "}
          {candidate.status}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p
          className={cn(
            "text-sm font-semibold tabular-nums",
            scoreTone(candidate.matchScore),
          )}
        >
          {t("recommended.matchPercent", { score: candidate.matchScore })}
        </p>
        <p className="text-muted-foreground text-[10px]">
          {t("recommended.match")}
        </p>
      </div>
      <Button variant="outline" size="sm">
        {t("recommended.transfer")}
      </Button>
    </li>
  );
}

/**
 * Önerilen Adaylar tab (wiki 6.1.5): candidate rediscovery. Surfaces past
 * applicants across the tenant scored against this post so they can be pulled
 * into its applications. Read-only listing + actions (presentational for now).
 */
export async function OnerilenAdaylarPanel({ job }: { job: JobDetail }) {
  const t = await getTranslations("jobs");
  const candidates = [...job.recommendedCandidates].sort(
    (a, b) => b.matchScore - a.matchScore,
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-muted-foreground text-sm">
          {t("recommended.description")}
        </p>
        <Button size="sm">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {t("recommended.fetch")}
        </Button>
      </div>

      {candidates.length > 0 ? (
        <Card className="theme-1:ring-primary/10">
          <CardContent>
            <ul className="divide-border divide-y">
              {candidates.map((candidate) => (
                <CandidateRow key={candidate.id} candidate={candidate} />
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="text-muted-foreground py-10 text-center text-sm">
            {t("recommended.empty")}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
