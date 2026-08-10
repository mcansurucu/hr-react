import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/components/common/page-container";
import { PageHero } from "@/components/common/page-hero";
import type { NavKey } from "@/config/navigation";

export async function ModulePlaceholder({ navKey }: { navKey: NavKey }) {
  const t = await getTranslations();

  return (
    <PageContainer>
      <PageHero
        iconKey={navKey}
        title={t(`nav.${navKey}`)}
        description={t(`pageHero.${navKey}.description`)}
      />
      <div className="bg-card rounded-xl border p-16 text-center">
        <p className="text-muted-foreground text-sm">{t("common.moduleComingSoon")}</p>
      </div>
    </PageContainer>
  );
}
