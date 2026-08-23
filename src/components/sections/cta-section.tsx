"use client";

import Link from "next/link";
import { Reveal } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { CoverImage } from "@/components/ui/cover-image";
import { useI18n } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { media } from "@/data/media";

export function CtaSection() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0">
        <CoverImage
          src={media.pages.cta}
          alt=""
          ratio="h-full min-h-full"
          sizes="100vw"
          className="h-full opacity-30 dark:opacity-20"
          imageClassName="group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-background/70 dark:bg-background/75" />
      </div>
      <div className="container-site relative">
        <Reveal>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-accent/25 bg-background-elevated/90 px-6 py-14 text-center shadow-md md:px-12">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent via-amber to-secondary" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.cta.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl text-balance">{t.cta.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted md:text-lg">{t.cta.description}</p>
            <div className="mt-8 flex justify-center">
              <TrackClick event="consultation_click" params={{ location: "cta" }}>
                <Button asChild size="lg">
                  <Link href="/contact">{t.cta.consult}</Link>
                </Button>
              </TrackClick>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
