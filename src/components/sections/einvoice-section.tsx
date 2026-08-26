"use client";

import Link from "next/link";
import { FileSpreadsheet } from "lucide-react";
import { Reveal } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/ui/cover-image";
import { useI18n } from "@/components/i18n/locale-provider";
import { media } from "@/data/media";

export function EinvoiceSection() {
  const { t } = useI18n();

  return (
    <section id="e-invoice" className="scroll-mt-24 border-y border-border py-20 md:py-28">
      <div className="container-site grid items-center gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">02</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-5xl">{t.einvoice.title}</h2>
          <p className="mt-4 max-w-2xl text-muted md:text-lg">{t.einvoice.short}</p>
          <p className="mt-4 max-w-2xl text-muted">{t.einvoice.body}</p>
          <TrackClick event="service_cta_click" params={{ service: "einvoice_qatar" }}>
            <Button asChild className="mt-8">
              <Link href="/contact?service=E-invoice%20Qatar">{t.einvoice.demo}</Link>
            </Button>
          </TrackClick>
        </Reveal>
        <Reveal delay={0.08} className="group lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-amber/30 bg-amber/5 p-6 md:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-amber text-white">
              <FileSpreadsheet className="h-5 w-5" aria-hidden />
            </span>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-amber">{t.einvoice.eyebrow}</p>
            <CoverImage
              src={media.services["e-invoice"]}
              alt=""
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="mt-5 rounded-xl border border-border"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
