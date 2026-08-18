"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/i18n/locale-provider";

export function LocaleToggle() {
  const { locale, setLocale, t } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <Button variant="ghost" size="icon" aria-label={t.locale.switchToAria} className="opacity-0" />;
  }

  const isEnglish = locale === "en";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t.locale.switchToAria}
      onClick={() => setLocale(isEnglish ? "ar" : "en")}
      className="relative overflow-hidden font-display text-[0.72rem] font-bold tracking-wide"
    >
      <span
        className={`transition-all duration-300 ${isEnglish ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0"}`}
      >
        ع
      </span>
      <span
        className={`absolute inset-0 grid place-items-center transition-all duration-300 ${isEnglish ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"}`}
      >
        EN
      </span>
    </Button>
  );
}
