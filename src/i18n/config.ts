/**
 * Lokalizasyon çekirdek sabitleri (wiki 17 — Lokalizasyon ve Dil Desteği).
 *
 * MVP: Türkçe (varsayılan/sistem fallback) + İngilizce. Yeni bir dil eklemek
 * için buraya kodu ekleyip `messages/<kod>.json` dosyasını oluşturmak yeterli.
 */
export const locales = ["tr", "en"] as const;

export type Locale = (typeof locales)[number];

/** Sistem fallback dili — tespit hiyerarşisinin son katmanı (wiki 17 §2). */
export const defaultLocale: Locale = "tr";

/** Dil seçicilerde gösterilen ekran adları (her dil kendi adıyla anılır). */
export const localeNames: Record<Locale, string> = {
  tr: "Türkçe",
  en: "English",
};

/** İç kullanıcı tarafında dil tercihini taşıyan cookie (prefix'siz routing). */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}
