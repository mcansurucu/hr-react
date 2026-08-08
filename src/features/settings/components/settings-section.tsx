import { getTranslations } from "next-intl/server";
import { getSettingsItem, type SettingsItemKey } from "../config";

/**
 * Section shell for a System Settings sub-page — renders the section's title and
 * description from the `settings` i18n namespace, then its content. For now the
 * body is a placeholder; real forms slot in here later (children override it).
 */
export async function SettingsSection({
  itemKey,
  children,
}: {
  itemKey: SettingsItemKey;
  children?: React.ReactNode;
}) {
  const item = getSettingsItem(itemKey);
  if (!item) return null;

  const t = await getTranslations("settings");

  return (
    <section>
      <h2 className="text-base font-medium">{t(`items.${itemKey}.label`)}</h2>
      <p className="text-muted-foreground mt-1 text-sm">
        {t(`items.${itemKey}.description`)}
      </p>
      {children ?? (
        <div className="bg-card mt-5 rounded-xl border p-12 text-center">
          <p className="text-muted-foreground text-sm">{t("placeholder")}</p>
        </div>
      )}
    </section>
  );
}
