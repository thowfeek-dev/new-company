import type { Metadata } from "next";
import { AudienceSection } from "@/components/sections/audience-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { ServicesPreview } from "@/components/sections/services-preview";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "ERP, Websites & Digital Marketing",
  description: siteConfig.description,
  path: "/",
  keywords: ["ERP implementation", "business website development", "digital marketing"],
});

export default function HomePage() {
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
          name: `${siteConfig.name} — Technology for business`,
          description: siteConfig.description,
          url: siteConfig.url,
          isPartOf: { "@id": `${siteConfig.url}/#website` },
          about: { "@id": `${siteConfig.url}/#organization` },
          inLanguage: "en",
        }}
      />
    </>
  );
}
