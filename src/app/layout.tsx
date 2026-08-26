import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope, Noto_Sans_Arabic } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { AppProviders } from "@/components/providers/app-providers";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { absoluteUrl, organizationJsonLd } from "@/lib/seo";
import { localeDir, localeHtmlLang } from "@/i18n/config";
import { getLocale, getMessages } from "@/i18n/get-messages";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: true,
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
  preload: true,
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: true,
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getMessages();
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} | ${t.meta.homeTitle}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: t.site.description,
    applicationName: siteConfig.name,
    keywords: [...siteConfig.defaultKeywords],
    authors: [{ name: siteConfig.legalName }],
    creator: siteConfig.legalName,
    publisher: siteConfig.legalName,
    category: "technology",
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_AR" : "en",
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: `${siteConfig.name} | ${t.meta.ogTitle}`,
      description: t.site.description,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${t.meta.homeTitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${siteConfig.name} | ${t.meta.ogTitle}`,
      description: t.site.description,
      images: [absoluteUrl("/opengraph-image")],
    },
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const t = await getMessages();

  return (
    <html
      lang={localeHtmlLang(locale)}
      dir={localeDir(locale)}
      className={`${manrope.variable} ${jakarta.variable} ${notoArabic.variable} min-h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        <GoogleAnalytics />
        <a
          href="#main-content"
          className="absolute start-4 top-4 z-[100] -translate-y-16 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground opacity-0 transition focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {t.skip}
        </a>
        <JsonLd data={organizationJsonLd(t.site.description, locale)} />
        <AppProviders locale={locale}>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          {/* <WhatsAppFloat /> */}
        </AppProviders>
      </body>
    </html>
  );
}
