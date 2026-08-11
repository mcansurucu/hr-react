import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/components/common/page-container";
import { PageHeader } from "@/components/common/page-header";

export async function ModulePlaceholder({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  const t = await getTranslations("common");

  return (
    <PageContainer>
      <PageHeader title={title} description={description} />
      <div className="bg-card rounded-xl border border-dashed p-12 text-center sm:p-16">
        <p className="text-muted-foreground text-sm">{t("moduleComingSoon")}</p>
      </div>
    </PageContainer>
  );
}
