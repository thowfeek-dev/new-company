import { cn } from "@/lib/utils";

const accents = ["bg-accent", "bg-amber", "bg-coral", "bg-indigo", "bg-secondary"] as const;

export function PlatformCard({ name, summary, index = 0 }: { name: string; summary: string; index?: number }) {
  return (
    <article className="h-full rounded-xl border border-border bg-background p-5 transition-colors duration-300 hover:border-border-strong hover:bg-background-elevated">
      <span className={cn("mb-3 block h-1.5 w-8 rounded-full", accents[index % accents.length])} aria-hidden />
      <p className="font-display text-lg font-semibold tracking-tight">{name}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{summary}</p>
    </article>
  );
}
