import { getTranslations } from "next-intl/server";
import { ModulePlaceholder } from "@/components/common/module-placeholder";

export default async function AnasayfaPage() {
  const t = await getTranslations();

  return (
    <ModulePlaceholder
      title={t("nav.home")}
      description={t("common.dashboardComingSoon")}
    />
  );
}
