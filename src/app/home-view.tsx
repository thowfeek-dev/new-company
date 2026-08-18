"use client";

import { JsonLd } from "@/components/seo/json-ld";
import { AudienceSection } from "@/components/sections/audience-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { ServicesPreview } from "@/components/sections/services-preview";
import { useI18n } from "@/components/i18n/locale-provider";
import { siteConfig } from "@/config/site";

export function HomeView() {
  const { t, locale } = useI18n();

  return (
    <>
      <HeroSection />
      <div className="cv-auto">
        <AudienceSection />
      </div>
      <div className="cv-auto">
        <ServicesPreview />
      </div>
      <div className="cv-auto">
        <HowWeWorkSection />
      </div>
      <div className="cv-auto">
        <CtaSection />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `${siteConfig.name} — ${t.meta.webpageName}`,
          description: t.site.description,
          url: siteConfig.url,
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          about: { "@id": `${siteConfig.url}/#organization` },
          inLanguage: locale === "ar" ? "ar" : "en",
        }}
      />
    </>
  );
}
