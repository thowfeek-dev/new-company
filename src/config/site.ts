function readEnv(value: string | undefined, fallback: string) {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

function normalizeUrl(value: string) {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return "http://localhost:3000";
  }
}

const PRODUCTION_URL = "https://www.infonizqatar.com";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizeUrl(explicit);

  if (process.env.VERCEL_ENV === "production") return PRODUCTION_URL;

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return normalizeUrl(vercelUrl);

  return process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000";
}

// While false, the Learning page and every ERP vendor name (Odoo, Zoho, ...) stay hidden
// and the site only says "ERP". Set NEXT_PUBLIC_ERP=true once the licences are in place.
export const showErp = process.env.NEXT_PUBLIC_ERP?.trim().toLowerCase() === "true";

export const erpVendorNames: string[] = showErp
  ? ["Odoo", "ERPNext", "Zoho", "Dynamics 365", "SAP"]
  : [];

export function isPlaceholder(value: string) {
  return value.startsWith("[") && value.endsWith("]");
}

function telHref(phone: string) {
  if (isPlaceholder(phone)) return "";
  const compact = phone.replace(/[^\d+]/g, "");
  return compact ? `tel:${compact}` : "";
}

function whatsappHref(whatsapp: string) {
  if (isPlaceholder(whatsapp)) return "";
  const digits = whatsapp.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

function mailtoHref(email: string) {
  if (isPlaceholder(email)) return "";
  return `mailto:${email}`;
}

export const siteConfig = {
  name: readEnv(process.env.NEXT_PUBLIC_COMPANY_NAME, "Infoniz Qatar"),
  legalName: readEnv(process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME, "Infoniz Qatar"),
  tagline: "AI-powered technology that works around your business.",
  description:
    "AI-powered ERP, websites, digital marketing, and hardware and network for businesses of every size.",
  url: resolveSiteUrl(),
  website: "www.infonizqatar.com",
  email: readEnv(process.env.NEXT_PUBLIC_EMAIL, "sales@infonizqatar.com"),
  phone: readEnv(process.env.NEXT_PUBLIC_PHONE, "+974 50588721"),
  whatsapp: readEnv(process.env.NEXT_PUBLIC_WHATSAPP, "+974 50588721"),
  address: readEnv(
    process.env.NEXT_PUBLIC_ADDRESS,
    "Al Maha Complex, Gate No. 2, Floor 2, Office Number D10, New Industrial Area, Qatar",
  ),
  gaMeasurementId: readEnv(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, ""),
  defaultKeywords: [
    "ERP solutions",
    "ERP implementation",
    ...erpVendorNames,
    "website development",
    "digital marketing",
    "hardware and network",
    "AI CCTV",
    "ELV",
    "AI integration",
    "artificial intelligence ERP",
    "AI automation",
    ...(showErp ? ["ERP tutorials", "ERP user manuals"] : []),
  ],
} as const;

export const contactLinks = {
  phoneHref: telHref(siteConfig.phone),
  whatsappHref: whatsappHref(siteConfig.whatsapp),
  emailHref: mailtoHref(siteConfig.email),
} as const;

const allNavLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/learning", key: "learning" },
  { href: "/contact", key: "contact" },
] as const;

export const navLinks = allNavLinks.filter((link) => showErp || link.href !== "/learning");
