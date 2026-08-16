import { Landmark } from "lucide-react";
import { vatCopy } from "@/data/content";
import { cn } from "@/lib/utils";

export function VatCallout({ className }: { className?: string }) {
  return (
    <aside className={cn("overflow-hidden rounded-2xl border border-amber/30 bg-amber/5 p-6 md:p-8", className)}>
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber text-white">
          <Landmark className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">{vatCopy.eyebrow}</p>
          <h3 className="mt-1 font-display text-xl font-semibold tracking-tight md:text-2xl">{vatCopy.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{vatCopy.short}</p>
          <p className="mt-3 text-xs leading-relaxed text-muted md:text-sm">{vatCopy.body}</p>
        </div>
      </div>
    </aside>
  );
}
