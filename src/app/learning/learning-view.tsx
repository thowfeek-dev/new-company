"use client";

import Link from "next/link";
import { Reveal } from "@/components/animation/reveal";
import { VideoLibrary } from "@/components/learning/video-library";
import { ManualLibrary } from "@/components/learning/manual-library";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/ui/cover-image";
import { useI18n } from "@/components/i18n/locale-provider";
import { media } from "@/data/media";
import { breadcrumbJsonLd } from "@/lib/seo";
import type { ManualFile } from "@/lib/manuals";

export function LearningView({ manuals }: { manuals: ManualFile[] }) {
  const { t } = useI18n();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: "/" },
          { name: t.nav.learning, path: "/learning" },
        ])}
      />

      <section className="mesh-hero border-b border-border pb-16 pt-28 md:pt-32">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.learning.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl text-balance">
              {t.learning.title}
            </h1>
            <p className="mt-5 text-lg text-muted">{t.learning.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="#videos">{t.learning.jumpVideos}</a>
              </Button>
              <Button asChild variant="outline">
                <a href="#manuals">{t.learning.jumpManuals}</a>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/contact">{t.nav.consult}</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="group lg:col-span-6">
            <CoverImage
              src={media.pages.learning}
              alt=""
              priority
              ratio="aspect-[16/10] lg:aspect-[5/4]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-2xl border border-border shadow-md"
            />
          </Reveal>
        </div>
      </section>

      {/* <VideoLibrary /> */}
      <ManualLibrary manuals={manuals} />
      <CtaSection />
    </>
  );
}
