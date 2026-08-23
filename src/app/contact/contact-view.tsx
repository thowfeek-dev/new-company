"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { ContactForm } from "@/features/contact/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { CoverImage } from "@/components/ui/cover-image";
import { useI18n } from "@/components/i18n/locale-provider";
import { contactLinks, siteConfig } from "@/config/site";
import { media } from "@/data/media";
import { breadcrumbJsonLd } from "@/lib/seo";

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

export function ContactView({ defaultService }: { defaultService?: string }) {
  const { t, locale } = useI18n();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t.nav.home, path: "/" },
          { name: t.nav.contact, path: "/contact" },
        ])}
      />
      <section className="mesh-hero pb-16 pt-28 md:pb-20 md:pt-32">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.contact.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl text-balance">
              {t.contact.title}
            </h1>
            <p className="mt-4 text-muted">{t.contact.body}</p>
            <p className="mt-4 text-sm text-muted">{t.contact.placeholders}</p>
            <div className="group mt-8 overflow-hidden rounded-2xl border border-border">
              <CoverImage src={media.pages.contact} alt="" sizes="(max-width: 1024px) 100vw, 40vw" />
            </div>

            <div className="mt-10 space-y-6">
              <DirectLink href={contactLinks.phoneHref} label={t.footer.phone} value={siteConfig.phone} event="phone_click" icon={Phone} />
              <DirectLink href={contactLinks.whatsappHref} label={t.footer.whatsapp} value={siteConfig.whatsapp} event="whatsapp_click" icon={MessageCircle} />
              <DirectLink href={contactLinks.emailHref} label={t.footer.email} value={siteConfig.email} event="email_click" icon={Mail} />
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t.footer.address}</p>
                  <p className="mt-1 font-medium leading-relaxed">{siteConfig.address}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm key={locale} defaultService={defaultService} />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{t.contact.prepTitle}</h2>
            <p className="mt-3 max-w-2xl text-muted">{t.contact.prepBody}</p>
          </Reveal>
          <Stagger className="mt-8 grid gap-4 md:grid-cols-3">
            {t.contact.prep.map((item) => (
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
