import { CoverImage } from "@/components/ui/cover-image";
import { cn } from "@/lib/utils";

const accents = ["bg-accent", "bg-amber", "bg-coral", "bg-indigo", "bg-secondary"] as const;

export function PlatformCard({
  name,
  summary,
  index = 0,
  image,
  fit = "cover",
}: {
  name: string;
  summary: string;
  index?: number;
  image?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <article className="group h-full overflow-hidden rounded-xl border border-border bg-background transition-colors duration-300 hover:border-border-strong hover:bg-background-elevated">
      {image ? (
        <CoverImage
          src={image}
          alt=""
          fit={fit}
          className="border-b border-border"
          unoptimized={fit === "contain"}
        />
      ) : (
        <span className={cn("mx-5 mt-5 block h-1.5 w-8 rounded-full", accents[index % accents.length])} aria-hidden />
      )}
      <div className="p-5">
        {image ? (
          <span className={cn("mb-3 block h-1.5 w-8 rounded-full", accents[index % accents.length])} aria-hidden />
        ) : null}
        <p className="font-display text-lg font-semibold tracking-tight">{name}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{summary}</p>
      </div>
    </article>
  );
}
