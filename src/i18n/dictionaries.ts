import { ar } from "@/i18n/ar";
import type { Locale } from "@/i18n/config";
import { en, type Messages } from "@/i18n/en";

export const dictionaries: Record<Locale, Messages> = { en, ar };

export function messagesFor(locale: Locale): Messages {
  return dictionaries[locale];
}
