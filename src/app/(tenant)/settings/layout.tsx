import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/components/common/page-container";
import { PageHero } from "@/components/common/page-hero";
import { PageTransition } from "@/components/common/page-transition";
import { SettingsGroupTabs, SettingsNav } from "@/features/settings";

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations();

  return (
    <PageContainer>
      <PageHero
        iconKey="settings"
        title={t("settings.title")}
        description={t("pageHero.settings.description")}
      />
      {/* Level 1: groups. Level 2: items within the active group. */}
      <SettingsGroupTabs />
      <div className="flex flex-col gap-5 md:flex-row md:gap-8">
        <SettingsNav />
        <div className="min-w-0 flex-1">
          <PageTransition keyBy="path">{children}</PageTransition>
        </div>
      </div>
    </PageContainer>
  );
}
