"use client";

import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { CtaSection } from "@/components/sections/cta-section";
import { EinvoiceSection } from "@/components/sections/einvoice-section";
import { VatCallout } from "@/components/sections/vat-callout";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/ui/cover-image";
import { PlatformCard } from "@/components/ui/platform-card";
import { useI18n } from "@/components/i18n/locale-provider";
import { showErp } from "@/config/site";
import { media } from "@/data/media";
import { breadcrumbJsonLd } from "@/lib/seo";

export function ServicesView() {
  const { t } = useI18n();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: "/" },
          { name: t.nav.services, path: "/services" },
        ])}
      />

      <section className="mesh-hero border-b border-border pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.servicesPage.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl text-balance">
              {t.servicesPage.title}
            </h1>
            <p className="mt-5 text-lg text-muted">{t.servicesPage.intro}</p>
          </Reveal>
          <Reveal delay={0.08} className="group lg:col-span-6">
            <CoverImage
              src={media.pages.services}
              alt=""
              priority
              ratio="aspect-[16/10] lg:aspect-[5/4]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-2xl border border-border shadow-md"
            />
          </Reveal>
        </div>
      </section>

      <section id="erp" className="scroll-mt-24 band-teal py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">01</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-5xl">{t.servicesPage.erp.title}</h2>
            <p className="mt-4 max-w-2xl text-muted md:text-lg">{t.servicesPage.erp.p1}</p>
            <p className="mt-4 max-w-2xl text-muted">{t.servicesPage.erp.p2}</p>
            <p className="mt-5 max-w-2xl rounded-xl border border-accent/25 bg-accent/10 px-4 py-3 text-sm leading-relaxed text-foreground/90">
              {t.servicesPage.erp.aiNote}
            </p>
          </Reveal>

          <Reveal className="group mt-10">
            <CoverImage
              src={media.services.erp}
              alt=""
              ratio="aspect-[21/9]"
              sizes="100vw"
              className="rounded-2xl border border-border"
            />
          </Reveal>

          <Reveal className="mt-14">
            <h3 className="font-display text-2xl font-bold tracking-tight">{t.servicesPage.erp.modulesTitle}</h3>
            <p className="mt-3 max-w-2xl text-muted">{t.servicesPage.erp.modulesBody}</p>
          </Reveal>

          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.erpModules.map((item, index) => (
              <StaggerItem key={item.title}>
                <PlatformCard name={item.title} summary={item.text} index={index} image={media.modules[index]} />
              </StaggerItem>
            ))}
          </Stagger>

          {showErp ? (
            <>
              <Reveal className="mt-14">
                <h3 className="font-display text-2xl font-bold tracking-tight">{t.servicesPage.erp.platformsTitle}</h3>
                <p className="mt-3 max-w-2xl text-muted">{t.servicesPage.erp.platformsBody}</p>
              </Reveal>

              <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {t.erpPlatforms.map((platform, index) => (
                  <StaggerItem key={platform.name}>
                    <PlatformCard
                      name={platform.name}
                      summary={platform.summary}
                      index={index}
                      image={media.platforms[index]}
                      fit="contain"
                    />
                  </StaggerItem>
                ))}
              </Stagger>
            </>
          ) : null}

          <Reveal className="mt-10">
            <VatCallout />
          </Reveal>

          <Reveal className="mt-8">
            <TrackClick event="service_cta_click" params={{ service: "erp" }}>
              <Button asChild>
                <Link href="/contact?service=ERP">{t.servicesPage.erp.cta}</Link>
              </Button>
            </TrackClick>
          </Reveal>
        </div>
      </section>

      <EinvoiceSection />

      <section id="website-development" className="scroll-mt-24 border-y border-border band-amber py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">03</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">{t.servicesPage.website.title}</h2>
              <p className="mt-4 text-muted">{t.servicesPage.website.p1}</p>
              <p className="mt-4 text-muted">{t.servicesPage.website.p2}</p>
              <div className="group mt-6 overflow-hidden rounded-2xl border border-border">
                <CoverImage src={media.services["website-development"]} alt="" sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
              <TrackClick event="service_cta_click" params={{ service: "website" }}>
                <Button asChild className="mt-8">
                  <Link href="/contact?service=Website%20Development">{t.servicesPage.website.cta}</Link>
                </Button>
              </TrackClick>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {t.websiteCapabilities.map((item, index) => (
                  <li key={item.title}>
                    <PlatformCard name={item.title} summary={item.text} index={index} image={media.website[index]} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="digital-marketing" className="scroll-mt-24 band-coral py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">04</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">{t.servicesPage.marketing.title}</h2>
            <p className="mt-4 max-w-2xl text-muted md:text-lg">{t.servicesPage.marketing.p1}</p>
            <p className="mt-4 max-w-2xl text-muted">{t.servicesPage.marketing.p2}</p>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.marketingCapabilities.map((item, index) => (
              <StaggerItem key={item.title}>
                <PlatformCard name={item.title} summary={item.text} index={index} image={media.marketing[index]} />
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-8">
            <TrackClick event="service_cta_click" params={{ service: "digital_marketing" }}>
              <Button asChild variant="outline">
                <Link href="/contact?service=Digital%20Marketing">{t.servicesPage.marketing.cta}</Link>
              </Button>
            </TrackClick>
          </Reveal>
        </div>
      </section>

      <section id="hardware-network" className="scroll-mt-24 border-t border-border band-navy py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">05</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">{t.servicesPage.hardware.title}</h2>
              <p className="mt-4 text-muted md:text-lg">{t.servicesPage.hardware.p1}</p>
              <p className="mt-4 text-muted">{t.servicesPage.hardware.p2}</p>
              <div className="group mt-6 overflow-hidden rounded-2xl border border-border">
                <CoverImage src={media.services["hardware-network"]} alt="" sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
              <TrackClick event="service_cta_click" params={{ service: "hardware_network" }}>
                <Button asChild className="mt-8">
                  <Link href="/contact?service=Hardware%20%26%20Network">{t.servicesPage.hardware.cta}</Link>
                </Button>
              </TrackClick>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {t.hardwareCapabilities.map((item, index) => (
                  <li key={item.title}>
                    <PlatformCard name={item.title} summary={item.text} index={index} image={media.hardware[index]} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="ai-integration" className="scroll-mt-24 border-t border-border band-indigo py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo">06</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">{t.servicesPage.ai.title}</h2>
              <p className="mt-4 text-muted md:text-lg">{t.servicesPage.ai.p1}</p>
              <p className="mt-4 text-muted">{t.servicesPage.ai.p2}</p>
              <div className="group mt-6 overflow-hidden rounded-2xl border border-border">
                <CoverImage src={media.services["ai-integration"]} alt="" sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
              <TrackClick event="service_cta_click" params={{ service: "ai_integration" }}>
                <Button asChild className="mt-8">
                  <Link href="/contact?service=AI%20Integration">{t.servicesPage.ai.cta}</Link>
                </Button>
              </TrackClick>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {t.aiCapabilities.map((item, index) => (
                  <li key={item.title}>
                    <PlatformCard name={item.title} summary={item.text} index={index} image={media.ai[index]} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
