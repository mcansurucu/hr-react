import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "../../lib";
import type { JobDetail } from "../../types";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-0.5">
      <dt className="text-muted-foreground text-xs">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

/** İlan Detayları tab (wiki 6.1.1): the field grid + the public description. */
export async function DetaylarPanel({ job }: { job: JobDetail }) {
  const t = await getTranslations("jobs");
  const paragraphs = job.description.split("\n\n").filter(Boolean);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>{t("details.descriptionTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-sm leading-relaxed">
              {paragraph}
            </p>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("details.infoTitle")}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
            <Field label={t("details.department")}>{job.department}</Field>
            <Field label={t("details.location")}>{job.location}</Field>
            <Field label={t("details.workModel")}>
              {t(`workModel.${job.workModel}`)}
            </Field>
            <Field label={t("details.employmentType")}>
              {t(`employmentType.${job.employmentType}`)}
            </Field>
            <Field label={t("details.seniority")}>
              {t(`seniority.${job.seniorityLevel}`)}
            </Field>
            <Field label={t("details.owner")}>{job.ownerName}</Field>
            <Field label={t("details.hiringReason")}>
              {t(`hiringReason.${job.hiringReason}`)}
            </Field>
            <Field label={t("details.applicationCount")}>
              {job.applicationCount > 0 ? (
                <Link
                  href={`/applications?job=${job.id}`}
                  className="text-primary font-medium hover:underline focus-visible:underline focus-visible:outline-none"
                >
                  {job.applicationCount}
                </Link>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </Field>
            <Field label={t("details.deadline")}>
              {job.deadline
                ? `${formatDate(job.deadline)}${job.deadlineTime ? ` · ${job.deadlineTime}` : ""}`
                : "—"}
            </Field>
            <Field label={t("details.publishedAt")}>
              {formatDate(job.publishedAt)}
            </Field>
            <Field label={t("details.disabilityPost")}>
              {job.isDisabilityPost ? t("details.yes") : t("details.no")}
            </Field>
            <div className="col-span-2 space-y-0.5">
              <dt className="text-muted-foreground text-xs">
                {t("details.channels")}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {job.channels.length > 0 ? (
                  job.channels.map((channel) => (
                    <Badge
                      key={channel}
                      variant="outline"
                      className="font-normal"
                    >
                      {t(`channel.${channel}`)}
                    </Badge>
                  ))
                ) : (
                  <span className="text-muted-foreground text-sm">—</span>
                )}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
