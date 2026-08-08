import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/components/common/page-container";
import { PageTransition } from "@/components/common/page-transition";
import { SettingsNav } from "@/features/settings";

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("settings");

  return (
    <PageContainer>
      <h1 className="mb-5 text-lg font-medium">{t("title")}</h1>
      <div className="flex flex-col gap-6 md:flex-row md:gap-8">
        {/* The two-pane shell persists; only the content pane transitions on
            sub-navigation (keyed by full path). */}
        <SettingsNav />
        <div className="min-w-0 flex-1">
          <PageTransition keyBy="path">{children}</PageTransition>
        </div>
      </div>
    </PageContainer>
  );
}
