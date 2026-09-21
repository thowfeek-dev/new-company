import type { Metadata } from "next";
import { erpVendorNames, isPlaceholder, siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";

type BuildMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  locale?: Locale;
};

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  locale = "en",
}: BuildMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: [...new Set([...siteConfig.defaultKeywords, ...keywords])],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_AR" : "en",
      url,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — AI-powered ERP, websites, hardware, and digital marketing`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function organizationJsonLd(description: string = siteConfig.description, locale: Locale = "en") {
  const organization: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    description,
    knowsAbout: [
      "ERP",
      ...erpVendorNames.map((name) => (name === "Dynamics 365" ? "Microsoft Dynamics 365" : name)),
      "ERP implementation",
      "ERP modules",
      "Website development",
      "Digital marketing",
      "Hardware and network",
      "CCTV",
      "AI CCTV",
      "ELV",
      "AI integration",
      "Artificial intelligence",
      "ERP AI automation",
    ],
  };

  if (!isPlaceholder(siteConfig.legalName)) {
    organization.legalName = siteConfig.legalName;
  }
  if (!isPlaceholder(siteConfig.email)) {
    organization.email = siteConfig.email;
  }
  if (!isPlaceholder(siteConfig.phone)) {
    organization.telephone = siteConfig.phone;
  }
  if (!isPlaceholder(siteConfig.address)) {
    organization.address = {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: locale === "ar" ? "ar" : "en",
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
