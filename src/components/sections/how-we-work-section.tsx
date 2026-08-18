"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { useI18n } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

const stepColors = ["text-accent", "text-amber", "text-coral", "text-indigo"] as const;

export function HowWeWorkSection() {
  const { t } = useI18n();

  return (
    <section className="border-y border-border band-amber py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">{t.howWeWork.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl text-balance">
            {t.howWeWork.title}
          </h2>
          <p className="mt-4 max-w-2xl text-muted md:text-lg">{t.howWeWork.body}</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.howWeWork.items.map((item, index) => (
            <StaggerItem key={item.step}>
              <article className="h-full rounded-xl border border-border bg-background-elevated p-6">
                <p className={cn("font-display text-sm font-semibold tracking-[0.14em]", stepColors[index])}>
                  {item.step}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
