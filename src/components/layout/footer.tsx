import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { TrackClick } from "@/components/analytics/track-click";
import { contactLinks, servicesHref, siteConfig, visibleNavLinks } from "@/config/site";
import { services } from "@/data/content";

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
  return (
    <footer className="border-t border-border bg-background-elevated">
      <div className="container-site grid gap-10 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <BrandLogo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{siteConfig.description}</p>
          <p className="mt-4 font-display text-lg font-semibold tracking-tight">{siteConfig.tagline}</p>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {visibleNavLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-foreground/85 link-underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={servicesHref(`#${service.slug}`)} className="text-sm text-foreground/85 link-underline">
                  {service.title}
                  {!service.available ? <span className="ml-1 text-xs text-muted">(Soon)</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Contact</h2>
          <FooterContact href={contactLinks.phoneHref} label="Phone" value={siteConfig.phone} event="phone_click" icon={Phone} />
          <FooterContact href={contactLinks.whatsappHref} label="WhatsApp" value={siteConfig.whatsapp} event="whatsapp_click" icon={MessageCircle} />
          <FooterContact href={contactLinks.emailHref} label="Email" value={siteConfig.email} event="email_click" icon={Mail} />
          <p className="inline-flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              <span className="block text-xs font-medium uppercase tracking-[0.12em]">Address</span>
              {siteConfig.address}
            </span>
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>ERP · Websites · Digital Marketing</p>
        </div>
      </div>
    </footer>
  );
}
