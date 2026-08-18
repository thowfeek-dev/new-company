"use client";

import { ThemeProvider } from "@/components/theme/theme-provider";
import { SmoothScroll } from "@/components/animation/smooth-scroll";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import type { Locale } from "@/i18n/config";

export function AppProviders({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <LocaleProvider locale={locale}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <SmoothScroll>{children}</SmoothScroll>
      </ThemeProvider>
    </LocaleProvider>
  );
}
