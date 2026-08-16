import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { ServiceCard } from "@/components/ui/service-card";
import { servicesHref } from "@/config/site";
import { services } from "@/data/content";

export function ServicesPreview() {
  const [erp, ...rest] = services;

  return (
    <section className="relative band-teal py-24 md:py-32" id="services-preview">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow="Services"
            title="Technology that works around your business"
            description="ERP is the primary offering: finance, stock, sales, and operations in one system. Websites and digital marketing sit around that. Hardware and network services are planned for a later stage."
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
          <StaggerItem className="md:col-span-2">
            <ServiceCard
              number={erp.number}
              title={erp.title}
              short={erp.short}
              href={servicesHref(`#${erp.slug}`)}
              highlights={erp.highlights}
              available={erp.available}
              featured
              tone={erp.tone}
            />
          </StaggerItem>
          {rest.map((service) => (
            <StaggerItem key={service.slug}>
              <ServiceCard
                number={service.number}
                title={service.title}
                short={service.short}
                href={servicesHref(`#${service.slug}`)}
                highlights={service.highlights}
                available={service.available}
                tone={service.tone}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
