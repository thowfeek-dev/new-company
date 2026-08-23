"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { useI18n } from "@/components/i18n/locale-provider";
import { SectionHeader } from "@/components/ui/section-header";
import { ServiceCard } from "@/components/ui/service-card";
import { media, type ServiceSlug } from "@/data/media";

export function ServicesPreview() {
  const { t } = useI18n();
  const [erp, ...rest] = t.services;

  return (
    <section className="relative band-teal py-24 md:py-32" id="services-preview">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow={t.servicesPreview.eyebrow}
            title={t.servicesPreview.title}
            description={t.servicesPreview.description}
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
          <StaggerItem className="md:col-span-2">
            <ServiceCard
              number={erp.number}
              title={erp.title}
              short={erp.short}
              href={erp.href}
              highlights={erp.highlights}
              available={erp.available}
              featured
              tone={erp.tone}
              image={media.services[erp.slug as ServiceSlug]}
            />
          </StaggerItem>
          {rest.map((service) => (
            <StaggerItem key={service.slug}>
              <ServiceCard
                number={service.number}
                title={service.title}
                short={service.short}
                href={service.href}
                highlights={service.highlights}
                available={service.available}
                tone={service.tone}
                image={media.services[service.slug as ServiceSlug]}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
