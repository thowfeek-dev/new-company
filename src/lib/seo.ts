import type { Metadata } from "next";
import { isPlaceholder, siteConfig } from "@/config/site";

type BuildMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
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
}: BuildMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: [...new Set([...siteConfig.defaultKeywords, ...keywords])],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en",
      url,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ERP, websites, and digital marketing`,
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

export function organizationJsonLd() {
  const organization: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    knowsAbout: [
      "ERP",
      "Odoo",
      "ERPNext",
      "Zoho",
      "Microsoft Dynamics 365",
      "SAP",
      "ERP finance",
      "Website development",
      "Digital marketing",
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
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "en",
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
