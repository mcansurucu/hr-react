import { LayoutDashboard } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { FadeIn, Stagger, StaggerItem } from "@/components/common/motion";
import { PageContainer } from "@/components/common/page-container";
import { PageHeader } from "@/components/common/page-header";
import { getDashboardSummary } from "../api/dashboard.queries";
import { AnalyticsChartCard } from "./analytics-chart-card";

export async function DashboardScreen() {
  const t = await getTranslations("dashboard");
  const summary = await getDashboardSummary();

  return (
    <PageContainer>
      <FadeIn>
        <PageHeader
          icon={LayoutDashboard}
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("subtitle")}
        />
      </FadeIn>

      <Stagger className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {summary.charts.map((chart) => (
          <StaggerItem key={chart.id}>
            <AnalyticsChartCard chart={chart} />
          </StaggerItem>
        ))}
      </Stagger>
    </PageContainer>
  );
}
