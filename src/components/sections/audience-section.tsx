"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { CoverImage } from "@/components/ui/cover-image";
import { useI18n } from "@/components/i18n/locale-provider";
import { media } from "@/data/media";
import { cn } from "@/lib/utils";

const bars = ["bg-accent", "bg-amber", "bg-coral"] as const;

export function AudienceSection() {
  const { t } = useI18n();

  return (
    <section className="py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">{t.audience.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl text-balance">
            {t.audience.title}
          </h2>
          <p className="mt-4 max-w-2xl text-muted md:text-lg">{t.audience.body}</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {t.audience.items.map((item, index) => (
            <StaggerItem key={item.title}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-background-elevated">
                <span className={cn("absolute inset-x-0 top-0 z-10 h-1", bars[index % bars.length])} aria-hidden />
                <CoverImage src={media.audience[index]} alt="" className="border-b border-border" />
                <div className="p-6 md:p-7">
                  <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
