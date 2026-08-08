"use server";

import { cookies } from "next/headers";
import { isLocale, LOCALE_COOKIE, type Locale } from "./config";

/**
 * Kullanıcının dil tercihini kalıcılaştırır (wiki 17 §2 — "Kullanıcı tercihi").
 * Şu an cookie'ye yazar; auth/backend gelince aynı yerden kullanıcı profiline
 * de yazılacak, böylece tercih cihazdan bağımsız korunur.
 *
 * Çağıran taraf sonrasında `router.refresh()` ile Server Component ağacını
 * yeni dilde yeniden çeker.
 */
export async function setUserLocale(locale: Locale) {
  if (!isLocale(locale)) return;
  const store = await cookies();
  // 1 yıl; httpOnly değil — dil hassas veri değil ve istemci de okuyabilmeli.
  store.set(LOCALE_COOKIE, locale, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    path: "/",
  });
}
