import { getTranslations } from "next-intl/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { JobDetail } from "../../types";
import { JobDescriptionEditor } from "../job-description-editor";

/** İlan Detayları tab (wiki 6.1.1): public description editor. */
export async function DetaylarPanel({ job }: { job: JobDetail }) {
  const t = await getTranslations("jobs");

  return (
    <Card className="theme-1:ring-primary/10">
      <CardHeader className="border-border/60 border-b">
        <CardTitle>{t("details.descriptionTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <JobDescriptionEditor initialValue={job.description} />
      </CardContent>
    </Card>
  );
}
