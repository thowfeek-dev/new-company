"use client";

import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { TrackClick } from "@/components/analytics/track-click";
import { useI18n } from "@/components/i18n/locale-provider";
import { contactLinks, navLinks, siteConfig } from "@/config/site";

function FooterContact({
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
  const content = (
    <span className="inline-flex items-start gap-2 text-sm text-foreground/85">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
      <span>
        <span className="block text-xs font-medium uppercase tracking-[0.12em] text-muted">{label}</span>
        <span className={href ? "link-underline" : undefined}>{value}</span>
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  if (event) {
    return (
      <TrackClick event={event}>
        <a href={href}>{content}</a>
      </TrackClick>
    );
  }

  return <a href={href}>{content}</a>;
}

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border bg-background-elevated">
      <div className="container-site grid gap-10 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <BrandLogo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{t.site.description}</p>
          <p className="mt-4 font-display text-lg font-semibold tracking-tight">{t.site.tagline}</p>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t.footer.explore}</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-foreground/85 link-underline">
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t.footer.services}</h2>
          <ul className="mt-4 space-y-2.5">
            {t.services.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="text-sm text-foreground/85 link-underline">
                  {service.title}
                  {!service.available ? <span className="ms-1 text-xs text-muted">{t.footer.soon}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{t.footer.contact}</h2>
          <FooterContact href={contactLinks.phoneHref} label={t.footer.phone} value={siteConfig.phone} event="phone_click" icon={Phone} />
          <FooterContact href={contactLinks.whatsappHref} label={t.footer.whatsapp} value={siteConfig.whatsapp} event="whatsapp_click" icon={MessageCircle} />
          <FooterContact href={contactLinks.emailHref} label={t.footer.email} value={siteConfig.email} event="email_click" icon={Mail} />
          <p className="inline-flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              <span className="block text-xs font-medium uppercase tracking-[0.12em]">{t.footer.address}</span>
              {siteConfig.address}
            </span>
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. {t.footer.rights}
          </p>
          <p>{t.footer.line}</p>
        </div>
      </div>
    </footer>
  );
}
