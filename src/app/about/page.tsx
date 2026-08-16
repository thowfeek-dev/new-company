import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { CtaSection } from "@/components/sections/cta-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { aboutContent, businessFocus } from "@/data/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { consultationHref, isPageEnabled } from "@/config/site";
import { cn } from "@/lib/utils";

const cardAccents = ["bg-accent", "bg-amber", "bg-coral", "bg-indigo", "bg-accent", "bg-amber"] as const;

export const metadata: Metadata = isPageEnabled("/about")
  ? buildMetadata({
      title: "About Us — Technology Partner for Businesses",
      description:
        "A technology and services partner focused on practical ERP, websites, and digital marketing for businesses of every size.",
      path: "/about",
      keywords: ["ERP partner", "technology services for business", "website development"],
    })
  : { robots: { index: false, follow: false } };

export default function AboutPage() {
  if (!isPageEnabled("/about")) notFound();
  const consultHref = consultationHref();
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <section className="mesh-hero border-b border-border pb-16 pt-28 md:pt-32">
        <div className="container-site max-w-3xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">About Us</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl text-balance">
              Practical technology for every business
            </h1>
            <p className="mt-5 text-lg text-muted">{aboutContent.whoWeAre}</p>
            <p className="mt-4 text-muted">{aboutContent.whoWeAreLong}</p>
          </Reveal>
        </div>
      </section>

      <section className="cv-auto band-indigo py-20 md:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight">Who we are</h2>
            <p className="mt-4 leading-relaxed text-muted">{aboutContent.whoWeAre}</p>
            <p className="mt-4 leading-relaxed text-muted">{aboutContent.whoWeAreLong}</p>
            <p className="mt-4 leading-relaxed text-muted">{aboutContent.expect}</p>
          </Reveal>
          <Reveal delay={0.08} className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-accent/25 bg-background-elevated p-6">
              <span className="mb-3 block h-1 w-12 rounded-full bg-accent" aria-hidden />
              <h3 className="font-display text-xl font-semibold">Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{aboutContent.mission}</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-amber/25 bg-background-elevated p-6">
              <span className="mb-3 block h-1 w-12 rounded-full bg-amber" aria-hidden />
              <h3 className="font-display text-xl font-semibold">Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{aboutContent.vision}</p>
            </div>
            {consultHref ? (
              <TrackClick event="consultation_click" params={{ location: "about_sidebar" }}>
                <Button asChild className="w-full">
                  {consultHref.startsWith("/") ? (
                    <Link href={consultHref}>Get Consultation</Link>
                  ) : (
                    <a href={consultHref}>Get Consultation</a>
                  )}
                </Button>
              </TrackClick>
            ) : null}
          </Reveal>
        </div>
      </section>

      <HowWeWorkSection />

      <section className="cv-auto band-coral py-20 md:py-28">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">How we work with businesses</h2>
            <p className="mt-3 max-w-2xl text-muted">
              We work with businesses of all sizes. Technology should match real capacity — not a template built for
              someone else.
            </p>
          </Reveal>
          <Stagger className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {businessFocus.map((item, index) => (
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
