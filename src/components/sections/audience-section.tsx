import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { whoItsFor } from "@/data/content";
import { cn } from "@/lib/utils";

const bars = ["bg-accent", "bg-amber", "bg-coral"] as const;

export function AudienceSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">Who this is for</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl text-balance">
            Built for businesses of every size
          </h2>
          <p className="mt-4 max-w-2xl text-muted md:text-lg">
            We work with all businesses — growing companies and established operations — that need practical ERP, a
            clearer website, and marketing that stays honest.
          </p>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {whoItsFor.map((item, index) => (
            <StaggerItem key={item.title}>
              <article className="relative h-full overflow-hidden rounded-2xl border border-border bg-background-elevated p-6 md:p-7">
                <span className={cn("absolute inset-x-0 top-0 h-1", bars[index % bars.length])} aria-hidden />
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
