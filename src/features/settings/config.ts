/**
 * Keys under the `settings` i18n namespace (the settings.json catalog). Group and
 * item labels/descriptions live in that catalog and are resolved at render time
 * (`settings.groups.<groupKey>`, `settings.items.<itemKey>.label|description`).
 * Kept in sync with the namespace; the prefix is applied by the consumer's
 * useTranslations/getTranslations("settings").
 */
export type SettingsGroupKey =
  "general" | "management" | "email" | "recruitment" | "system";

export type SettingsItemKey =
  | "company"
  | "brand"
  | "localization"
  | "permissions"
  | "roles"
  | "users"
  | "departments"
  | "smtp"
  | "email-templates"
  | "interview-settings"
  | "interview-results"
  | "interview-result-codes"
  | "integrations"
  | "chatbot";

export interface SettingsItem {
  /** i18n key within the `settings.items` namespace — resolved to label/description. */
  key: SettingsItemKey;
  href: string;
}

export interface SettingsGroup {
  /** i18n key within the `settings.groups` namespace — resolved to a label. */
  key: SettingsGroupKey;
  items: SettingsItem[];
}

/**
 * System Settings sub-sections, grouped (wiki 13 + Foundation white-label/tenant).
 * Route segments are English; the visible labels/descriptions come from the
 * `settings` i18n namespace (wiki 17). Single source for both the settings nav
 * and each section's header.
 */
export const SETTINGS_NAV: SettingsGroup[] = [
  {
    key: "general",
    items: [
      { key: "company", href: "/settings/company" },
      { key: "brand", href: "/settings/brand" },
      { key: "localization", href: "/settings/localization" },
    ],
  },
  {
    key: "management",
    items: [
      { key: "permissions", href: "/settings/permissions" },
      { key: "roles", href: "/settings/roles" },
      { key: "users", href: "/settings/users" },
      { key: "departments", href: "/settings/departments" },
    ],
  },
  {
    key: "email",
    items: [
      { key: "smtp", href: "/settings/smtp" },
      { key: "email-templates", href: "/settings/email-templates" },
    ],
  },
  {
    key: "recruitment",
    items: [
      { key: "interview-settings", href: "/settings/interview-settings" },
      { key: "interview-results", href: "/settings/interview-results" },
      {
        key: "interview-result-codes",
        href: "/settings/interview-result-codes",
      },
    ],
  },
  {
    key: "system",
    items: [
      { key: "integrations", href: "/settings/integrations" },
      { key: "chatbot", href: "/settings/chatbot" },
    ],
  },
];

const SETTINGS_ITEMS: SettingsItem[] = SETTINGS_NAV.flatMap(
  (group) => group.items,
);

/** İlk bölümün yolu — `/settings` buraya yönlenir. */
export const FIRST_SETTINGS_HREF = SETTINGS_ITEMS[0].href;

/** Bölüm meta verisini anahtarıyla getirir (başlık + açıklama için). */
export function getSettingsItem(
  key: SettingsItemKey,
): SettingsItem | undefined {
  return SETTINGS_ITEMS.find((item) => item.key === key);
}

function pathMatchesItem(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Aktif route’un ait olduğu ayar grubunu döner; eşleşme yoksa ilk grup. */
export function getActiveSettingsGroup(pathname: string): SettingsGroup {
  const match = SETTINGS_NAV.find((group) =>
    group.items.some((item) => pathMatchesItem(pathname, item.href)),
  );
  return match ?? SETTINGS_NAV[0];
}
