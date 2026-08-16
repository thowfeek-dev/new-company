import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { howWeWork } from "@/data/content";
import { cn } from "@/lib/utils";

const stepColors = ["text-accent", "text-amber", "text-coral", "text-indigo"] as const;

export function HowWeWorkSection() {
  return (
    <section className="border-y border-border band-amber py-24 md:py-32">
      <div className="container-site">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">How we work</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl text-balance">
            Scope first. Then the system.
          </h2>
          <p className="mt-4 max-w-2xl text-muted md:text-lg">
            Implementation follows the business — finance, stock, sales, and the website around it — not a generic
            template rollout.
          </p>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {howWeWork.map((item, index) => (
            <StaggerItem key={item.step}>
              <article className="h-full rounded-xl border border-border bg-background-elevated p-6">
                <p className={cn("font-display text-sm font-semibold tracking-[0.14em]", stepColors[index])}>
                  {item.step}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
