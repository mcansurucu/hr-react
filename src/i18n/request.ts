import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * Dil tespit hiyerarşisi (wiki 17 §2), iç kullanıcı tarafı için uygulanır:
 *   1. Kullanıcı tercihi  → NEXT_LOCALE cookie (giriş yapınca profile de bağlanır)
 *   2. Tarayıcı dili      → Accept-Language header
 *   3. Tenant varsayılanı → (backend geldiğinde eklenecek — şu an atlanır)
 *   4. Sistem fallback    → defaultLocale (Türkçe)
 *
 * Aday/public taraf gelince orası path-based locale (`/tr`, `/en`) ile ayrı
 * çözülecek; bu resolver auth arkasındaki cookie-tabanlı iç taraf içindir.
 */
async function resolveLocale(): Promise<Locale> {
  const cookieLocale = (await cookies()).get("NEXT_LOCALE")?.value;
  if (isLocale(cookieLocale)) return cookieLocale;

  const acceptLanguage = (await headers()).get("accept-language") ?? "";
  const preferred = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase());
  const match = preferred.find((code) =>
    (locales as readonly string[]).includes(code),
  );

  return isLocale(match) ? match : defaultLocale;
}

export default getRequestConfig(async () => {
  const locale = await resolveLocale();

  return {
    locale,
    // Her locale klasörü namespace başına JSON dosyalarını index.ts barrel'ında
    // birleştirir; yeni namespace eklerken sadece o barrel güncellenir.
    messages: (await import(`./messages/${locale}`)).default,
    // Tarih/saat/sayı/para format kuralları (wiki 17 §2). Adlandırılmış
    // formatlar `format.dateTime(date, "short")` gibi kullanılır. Saat dilimi
    // tenant ayarından gelecek (backend); şimdilik çalışma zamanının bölgesi.
    formats: {
      dateTime: {
        short: { day: "numeric", month: "long", year: "numeric" },
        time: { hour: "2-digit", minute: "2-digit" },
      },
    },
  };
});
