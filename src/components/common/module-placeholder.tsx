import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/components/common/page-container";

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
      <h1 className="text-lg font-medium">{title}</h1>
      <div className="bg-card mt-6 rounded-xl border p-16 text-center">
        <p className="text-muted-foreground text-sm">
          {description ?? t("moduleComingSoon")}
        </p>
      </div>
    </PageContainer>
  );
}
