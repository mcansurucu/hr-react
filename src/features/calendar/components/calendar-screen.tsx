import { CalendarRange } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FadeIn } from "@/components/common/motion";
import { PageContainer } from "@/components/common/page-container";
import {
  PageHeader,
  PageHeaderLegend,
} from "@/components/common/page-header";
import { getCalendarBoard } from "../api/calendar.queries";
import { CalendarBoard } from "./calendar-board";

export async function CalendarScreen() {
  const t = await getTranslations("calendar");
  const data = await getCalendarBoard();

  return (
    <PageContainer className="max-w-[1400px]">
      <FadeIn>
        <PageHeader
          icon={CalendarRange}
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("subtitle")}
          meta={
            <PageHeaderLegend
              aria-label={t("legend.label")}
              items={[
                {
                  label: t("legend.interview"),
                  hint: t("legend.interviewHint"),
                  tone: "primary",
                },
                {
                  label: t("legend.availability"),
                  hint: t("legend.availabilityHint"),
                  tone: "success",
                },
              ]}
            />
          }
        />
      </FadeIn>

      <CalendarBoard data={data} />
    </PageContainer>
  );
}
