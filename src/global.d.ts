import type { Locale } from "@/i18n/config";
import type messages from "./i18n/messages/tr";

// Type-safe i18n: makes t("nav.jobs") autocomplete and fail on unknown keys,
// and pins useLocale()/getLocale() to our Locale union (wiki 17). tr.json is
// the source of truth for the key shape; en.json must mirror it.
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
