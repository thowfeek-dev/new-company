import Link from "next/link";
import { Reveal } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { consultationHref } from "@/config/site";
import { Button } from "@/components/ui/button";

export function CtaSection({
  eyebrow = "Next step",
  title = "Ready to improve your business technology?",
  description = "Tell us what you need — ERP, a website, or digital marketing — and we will follow up with a consultation.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const consultHref = consultationHref();

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 mesh-hero opacity-90" />
      <div className="container-site relative">
        <Reveal>
          <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-accent/25 bg-background-elevated/90 px-6 py-14 text-center shadow-md md:px-12">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent via-amber to-coral" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl text-balance">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted md:text-lg">{description}</p>
            {consultHref ? (
              <div className="mt-8 flex justify-center">
                <TrackClick event="consultation_click" params={{ location: "cta" }}>
                  <Button asChild size="lg">
                    {consultHref.startsWith("/") ? (
                      <Link href={consultHref}>Get Consultation</Link>
                    ) : (
                      <a href={consultHref}>Get Consultation</a>
                    )}
                  </Button>
                </TrackClick>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
