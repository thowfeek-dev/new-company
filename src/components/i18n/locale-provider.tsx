"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { localeCookie, localeDir, localeHtmlLang, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { setLocaleCookie } from "@/i18n/set-locale";
import type { Messages } from "@/i18n/en";

type LocaleContextValue = {
  locale: Locale;
  t: Messages;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function applyDocumentLocale(locale: Locale) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; SameSite=Lax${secure}`;
  document.documentElement.lang = localeHtmlLang(locale);
  document.documentElement.dir = localeDir(locale);
}

export function LocaleProvider({
  locale: initialLocale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useLayoutEffect(() => {
    applyDocumentLocale(locale);
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      applyDocumentLocale(next);
      setLocaleState(next);
      void setLocaleCookie(next).then(() => {
        router.refresh();
      });
    },
    [router],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      t: dictionaries[locale],
      setLocale,
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useI18n must be used within LocaleProvider");
  }
  return context;
}
