"use server";

import { cookies } from "next/headers";
import { isLocale, localeCookie, type Locale } from "@/i18n/config";

export async function setLocaleCookie(locale: Locale) {
  if (!isLocale(locale)) return;

  const store = await cookies();
  store.set(localeCookie, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}
