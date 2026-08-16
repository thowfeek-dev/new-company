import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { CtaSection } from "@/components/sections/cta-section";
import { VatCallout } from "@/components/sections/vat-callout";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { PlatformCard } from "@/components/ui/platform-card";
import {
  erpModules,
  erpPlatforms,
  marketingCapabilities,
  websiteCapabilities,
} from "@/data/content";
import { consultationHref, isPageEnabled } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = isPageEnabled("/services")
  ? buildMetadata({
      title: "Services — ERP, Websites & Digital Marketing",
      description:
        "ERP for Odoo, ERPNext, Zoho, Dynamics 365 and SAP, plus website development and digital marketing. Hardware & network coming soon.",
      path: "/services",
      keywords: ["Odoo implementation", "ERPNext", "Zoho", "Dynamics 365", "SAP", "website development"],
    })
  : { robots: { index: false, follow: false } };

export default function ServicesPage() {
  if (!isPageEnabled("/services")) notFound();
  const consultHref = consultationHref();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="mesh-hero border-b border-border pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="container-site max-w-3xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Services</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl text-balance">
              ERP first. Then the website and the marketing around it.
            </h1>
            <p className="mt-5 text-lg text-muted">
              Four service lines — ERP as the core offering, then websites and digital marketing. Hardware and network
              are planned for a later stage. We work with businesses of every size.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="erp" className="cv-auto scroll-mt-24 band-teal py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">01</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-5xl">ERP Solutions</h2>
            <p className="mt-4 max-w-2xl text-muted md:text-lg">
              ERP helps businesses manage and connect important operations — finance, inventory, sales, purchasing, and
              reporting — in one system. We work with the platforms below and help you implement what your team can run.
            </p>
            <p className="mt-4 max-w-2xl text-muted">
              A typical implementation starts with finance and the processes that feed it: invoices, stock movements,
              and sales orders. Extra modules are added when the team is ready — not all at once.
            </p>
          </Reveal>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {erpModules.map((item, index) => (
              <StaggerItem key={item.title}>
                <PlatformCard name={item.title} summary={item.text} index={index} />
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-14">
            <h3 className="font-display text-2xl font-bold tracking-tight">Platforms we implement</h3>
            <p className="mt-3 max-w-2xl text-muted">
              Platform choice depends on how you already work, which processes must go live first, and what your team can
              maintain. We do not lead with a single vendor.
            </p>
          </Reveal>

          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {erpPlatforms.map((platform, index) => (
              <StaggerItem key={platform.name}>
                <PlatformCard name={platform.name} summary={platform.summary} index={index} />
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-10">
            <VatCallout />
          </Reveal>

          {consultHref ? (
            <Reveal className="mt-8">
              <TrackClick event="service_cta_click" params={{ service: "erp" }}>
                <Button asChild>
                  {consultHref.startsWith("/") ? (
                    <Link href={`${consultHref}?service=ERP`}>Talk about ERP</Link>
                  ) : (
                    <a href={consultHref}>Talk about ERP</a>
                  )}
                </Button>
              </TrackClick>
            </Reveal>
          ) : null}
        </div>
      </section>

      <section id="website-development" className="cv-auto scroll-mt-24 border-y border-border band-amber py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">02</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">Website Development</h2>
              <p className="mt-4 text-muted">
                Modern, responsive business websites designed around customer needs and business goals — clear structure,
                mobile-ready layouts, and implementation that search engines can read.
              </p>
              <p className="mt-4 text-muted">
                The site should answer three questions quickly: what you do, who it is for, and how to get in touch. We
                build around those, then add service pages and contact paths that match how you actually sell.
              </p>
              {consultHref ? (
                <TrackClick event="service_cta_click" params={{ service: "website" }}>
                  <Button asChild className="mt-8">
                    {consultHref.startsWith("/") ? (
                      <Link href={`${consultHref}?service=Website%20Development`}>Talk about a website</Link>
                    ) : (
                      <a href={consultHref}>Talk about a website</a>
                    )}
                  </Button>
                </TrackClick>
              ) : null}
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {websiteCapabilities.map((item) => (
                  <li key={item.title} className="rounded-xl border border-border bg-background px-4 py-4">
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="digital-marketing" className="cv-auto scroll-mt-24 band-coral py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">03</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">Digital Marketing</h2>
            <p className="mt-4 max-w-2xl text-muted md:text-lg">
              Digital marketing support to improve your presence and help customers find you. We do not claim specific
              results or guaranteed ROI.
            </p>
            <p className="mt-4 max-w-2xl text-muted">
              Work typically covers the website message, search foundations, and campaign setup where it is useful. The
              ERP and the website stay aligned so enquiries land in a process you can handle.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {marketingCapabilities.map((item) => (
              <StaggerItem key={item.title}>
                <article className="h-full rounded-xl border border-border bg-background-elevated p-5">
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          {consultHref ? (
            <Reveal className="mt-8">
              <TrackClick event="service_cta_click" params={{ service: "marketing" }}>
                <Button asChild variant="outline">
                  {consultHref.startsWith("/") ? (
                    <Link href={`${consultHref}?service=Digital%20Marketing`}>Talk about marketing</Link>
                  ) : (
                    <a href={consultHref}>Talk about marketing</a>
                  )}
                </Button>
              </TrackClick>
            </Reveal>
          ) : null}
        </div>
      </section>

      <section id="hardware-network" className="cv-auto scroll-mt-24 border-t border-border py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <article className="rounded-3xl border border-dashed border-border-strong bg-background-elevated/60 p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo">04</p>
                <span className="rounded-full border border-border-strong px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Coming soon
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">Hardware & Network</h2>
              <p className="mt-4 max-w-2xl text-muted md:text-lg">
                Hardware and network services are planned for a future stage. They are not available yet and cannot be
                booked as a current engagement.
              </p>
              <p className="mt-3 max-w-2xl text-sm text-muted">
                Until this line is open, ERP, websites, and digital marketing remain the services we deliver. If
                infrastructure support matters to your plans, mention it in a consultation and we can note your interest
                for when the offering is ready.
              </p>
              {consultHref ? (
                <TrackClick event="service_cta_click" params={{ service: "hardware_interest" }}>
                  <Button asChild variant="outline" className="mt-8">
                    {consultHref.startsWith("/") ? (
                      <Link href={`${consultHref}?service=Hardware%20%26%20Network`}>Register interest</Link>
                    ) : (
                      <a href={consultHref}>Register interest</a>
                    )}
                  </Button>
                </TrackClick>
              ) : null}
            </article>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
