"use client";

import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { CtaSection } from "@/components/sections/cta-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/ui/cover-image";
import { useI18n } from "@/components/i18n/locale-provider";
import { media } from "@/data/media";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const cardAccents = ["bg-accent", "bg-amber", "bg-coral", "bg-secondary", "bg-indigo", "bg-accent"] as const;

export function AboutView() {
  const { t } = useI18n();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: "/" },
          { name: t.nav.about, path: "/about" },
        ])}
      />

      <section className="mesh-hero border-b border-border pb-16 pt-28 md:pt-32">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.about.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl text-balance">
              {t.about.title}
            </h1>
            <p className="mt-5 text-lg text-muted">{t.about.whoWeAre}</p>
            <p className="mt-4 text-muted">{t.about.whoWeAreLong}</p>
          </Reveal>
          <Reveal delay={0.08} className="group lg:col-span-6">
            <CoverImage
              src={media.pages.about}
              alt=""
              priority
              ratio="aspect-[16/10] lg:aspect-[5/4]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-2xl border border-border shadow-md"
            />
          </Reveal>
        </div>
      </section>

      <section className="cv-auto band-indigo py-20 md:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight">{t.about.whoTitle}</h2>
            <p className="mt-4 leading-relaxed text-muted">{t.about.whoWeAre}</p>
            <p className="mt-4 leading-relaxed text-muted">{t.about.whoWeAreLong}</p>
            <p className="mt-4 leading-relaxed text-muted">{t.about.expect}</p>
          </Reveal>
          <Reveal delay={0.08} className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-accent/25 bg-background-elevated p-6">
              <span className="mb-3 block h-1 w-12 rounded-full bg-accent" aria-hidden />
              <h3 className="font-display text-xl font-semibold">{t.about.mission}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.about.missionText}</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-amber/25 bg-background-elevated p-6">
              <span className="mb-3 block h-1 w-12 rounded-full bg-amber" aria-hidden />
              <h3 className="font-display text-xl font-semibold">{t.about.vision}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.about.visionText}</p>
            </div>
            <TrackClick event="consultation_click" params={{ location: "about_sidebar" }}>
              <Button asChild className="w-full">
                <Link href="/contact">{t.nav.consult}</Link>
              </Button>
            </TrackClick>
          </Reveal>
        </div>
      </section>

      <HowWeWorkSection />

      <section className="cv-auto band-coral py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{t.about.businessesTitle}</h2>
            <p className="mt-3 max-w-2xl text-muted">{t.about.businessesBody}</p>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.about.focus.map((item, index) => (
              <StaggerItem key={item.title}>
                <article className="relative h-full overflow-hidden rounded-xl border border-border bg-background-elevated p-6">
                  <span className={cn("absolute inset-x-0 top-0 h-1", cardAccents[index])} aria-hidden />
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
