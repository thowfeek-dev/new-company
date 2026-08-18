import { cookies } from "next/headers";
import { defaultLocale, isLocale, localeCookie, type Locale } from "@/i18n/config";
import { messagesFor } from "@/i18n/dictionaries";
import type { Messages } from "@/i18n/en";

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(localeCookie)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export async function getMessages(): Promise<Messages> {
  return messagesFor(await getLocale());
}
