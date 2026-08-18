"use client";

import { Landmark } from "lucide-react";
import { useI18n } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function VatCallout({ className }: { className?: string }) {
  const { t } = useI18n();

  return (
    <aside className={cn("overflow-hidden rounded-2xl border border-amber/30 bg-amber/5 p-6 md:p-8", className)}>
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber text-white">
          <Landmark className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">{t.vat.eyebrow}</p>
          <h3 className="mt-1 font-display text-xl font-semibold tracking-tight md:text-2xl">{t.vat.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{t.vat.short}</p>
          <p className="mt-3 text-xs leading-relaxed text-muted md:text-sm">{t.vat.body}</p>
        </div>
      </div>
    </aside>
  );
}
