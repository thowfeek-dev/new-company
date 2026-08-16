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

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizeUrl(explicit);

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (process.env.VERCEL_ENV === "production" && vercelProduction) {
    return normalizeUrl(vercelProduction);
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return normalizeUrl(vercelUrl);

  return "http://localhost:3000";
}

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
  name: readEnv(process.env.NEXT_PUBLIC_COMPANY_NAME, "[Company Name]"),
  legalName: readEnv(process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME, "[Company Legal Name]"),
  tagline: "Technology that works around your business.",
  description:
    "Practical ERP, websites, and digital marketing for businesses of every size.",
  url: resolveSiteUrl(),
  email: readEnv(process.env.NEXT_PUBLIC_EMAIL, "[email@company.com]"),
  phone: readEnv(process.env.NEXT_PUBLIC_PHONE, "[Phone Number]"),
  whatsapp: readEnv(process.env.NEXT_PUBLIC_WHATSAPP, "[WhatsApp Number]"),
  address: readEnv(process.env.NEXT_PUBLIC_ADDRESS, "[Street Address], [City], [Country]"),
  gaMeasurementId: readEnv(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, ""),
  defaultKeywords: [
    "ERP solutions",
    "ERP implementation",
    "Odoo",
    "ERPNext",
    "Zoho",
    "Dynamics 365",
    "SAP",
    "website development",
    "digital marketing",
  ],
} as const;

export const contactLinks = {
  phoneHref: telHref(siteConfig.phone),
  whatsappHref: whatsappHref(siteConfig.whatsapp),
  emailHref: mailtoHref(siteConfig.email),
} as const;

export const navLinks = [
  { href: "/", label: "Home", enabled: true },
  { href: "/about", label: "About Us", enabled: false },
  { href: "/services", label: "Services", enabled: false },
  { href: "/contact", label: "Contact", enabled: false },
] as const;

export const visibleNavLinks = navLinks.filter((link) => link.enabled);

export function isPageEnabled(pathname: string) {
  const path = pathname.split(/[?#]/)[0] || "/";
  if (path === "/") return true;
  const match = navLinks.find(
    (link) => link.href !== "/" && (path === link.href || path.startsWith(`${link.href}/`)),
  );
  return match ? match.enabled : true;
}

export function consultationHref() {
  if (isPageEnabled("/contact")) return "/contact";
  return contactLinks.whatsappHref || contactLinks.emailHref || contactLinks.phoneHref;
}

export function servicesHref(hash = "") {
  if (isPageEnabled("/services")) {
    if (!hash) return "/services";
    return `/services${hash.startsWith("#") ? hash : `#${hash}`}`;
  }
  return "/#services-preview";
}
