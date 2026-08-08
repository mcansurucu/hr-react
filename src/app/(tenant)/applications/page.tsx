import { getTranslations } from "next-intl/server";
import { ModulePlaceholder } from "@/components/common/module-placeholder";

export default async function BasvurularPage() {
  const t = await getTranslations();

  return <ModulePlaceholder title={t("nav.applications")} />;
}
