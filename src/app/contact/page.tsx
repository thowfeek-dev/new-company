import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { ContactForm } from "@/features/contact/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { contactLinks, isPageEnabled, siteConfig } from "@/config/site";
import { contactPrep, enquiryOptions } from "@/data/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = isPageEnabled("/contact")
  ? buildMetadata({
      title: "Contact — Get a Consultation",
      description: `Contact ${siteConfig.name} about ERP, websites, or digital marketing.`,
      path: "/contact",
      keywords: ["ERP consultation", "contact technology company"],
    })
  : { robots: { index: false, follow: false } };

function DirectLink({
  href,
  label,
  value,
  event,
  icon: Icon,
}: {
  href: string;
  label: string;
  value: string;
  event?: "phone_click" | "whatsapp_click" | "email_click";
  icon: typeof Phone;
}) {
  const inner = (
    <>
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</span>
        <span className="mt-1 block font-medium">{value}</span>
      </span>
    </>
  );

  if (!href) {
    return <div className="flex items-start gap-3">{inner}</div>;
  }

  const link = (
    <a href={href} className="flex items-start gap-3 rounded-lg focus-visible:outline-none">
      {inner}
    </a>
  );

  return event ? <TrackClick event={event}>{link}</TrackClick> : link;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  if (!isPageEnabled("/contact")) notFound();
  const requested = params.service ? decodeURIComponent(params.service) : undefined;
  const defaultService = enquiryOptions.find((option) => option === requested);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <section className="mesh-hero pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Contact</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl text-balance">
              Get the right technology support for your business
            </h1>
            <p className="mt-4 text-muted">
              Share your requirements and we will follow up. Mention ERP, website, or marketing — we work with businesses
              of every size.
            </p>
            <p className="mt-4 text-sm text-muted">
              Company phone, WhatsApp, email, and address are placeholders until details are confirmed. Use the form
              anyway; if delivery is not connected yet, the page will tell you to use the details below as well.
            </p>

            <div className="mt-10 space-y-6">
              <DirectLink href={contactLinks.phoneHref} label="Phone" value={siteConfig.phone} event="phone_click" icon={Phone} />
              <DirectLink href={contactLinks.whatsappHref} label="WhatsApp" value={siteConfig.whatsapp} event="whatsapp_click" icon={MessageCircle} />
              <DirectLink href={contactLinks.emailHref} label="Email" value={siteConfig.email} event="email_click" icon={Mail} />
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Address</p>
                  <p className="mt-1 font-medium leading-relaxed">{siteConfig.address}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm defaultService={defaultService} />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Before you write</h2>
            <p className="mt-3 max-w-2xl text-muted">
              A short, specific message is enough. You do not need a full brief — we will ask follow-up questions.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
            {contactPrep.map((item) => (
              <StaggerItem key={item.title}>
                <article className="h-full rounded-xl border border-border bg-background-elevated p-5">
                  <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
