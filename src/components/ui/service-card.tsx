"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CoverImage } from "@/components/ui/cover-image";
import { useI18n } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/utils";

export type ServiceTone = "teal" | "amber" | "coral" | "navy" | "indigo";

const toneStyles: Record<ServiceTone, { bar: string; number: string; chip: string; border: string }> = {
  teal: {
    bar: "bg-accent",
    number: "text-accent",
    chip: "bg-accent/10 text-accent",
    border: "border-accent/35",
  },
  amber: {
    bar: "bg-amber",
    number: "text-amber",
    chip: "bg-amber/10 text-amber",
    border: "border-amber/35",
  },
  coral: {
    bar: "bg-coral",
    number: "text-coral",
    chip: "bg-coral/10 text-coral",
    border: "border-coral/35",
  },
  navy: {
    bar: "bg-secondary",
    number: "text-secondary",
    chip: "bg-secondary/10 text-secondary",
    border: "border-secondary/35",
  },
  indigo: {
    bar: "bg-indigo",
    number: "text-indigo",
    chip: "bg-indigo/10 text-indigo",
    border: "border-indigo/35",
  },
};

type ServiceCardProps = {
  number: string;
  title: string;
  short: string;
  href: string;
  highlights: readonly string[];
  available?: boolean;
  featured?: boolean;
  tone?: ServiceTone;
  image?: string;
};

export function ServiceCard({
  number,
  title,
  short,
  href,
  highlights,
  available = true,
  featured = false,
  tone = "teal",
  image,
}: ServiceCardProps) {
  const { t } = useI18n();
  const palette = toneStyles[tone];

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-background-elevated transition-all duration-300",
        featured ? cn(palette.border, "md:col-span-2") : "border-border hover:border-border-strong",
        !available && "opacity-90",
      )}
    >
      <span className={cn("absolute inset-y-0 start-0 z-10 w-1", palette.bar)} aria-hidden />
      {image ? (
        <CoverImage
          src={image}
          alt=""
          ratio={featured ? "aspect-[16/9] md:aspect-[2.35/1]" : "aspect-[16/10]"}
          sizes={featured ? "(max-width: 768px) 100vw, 80vw" : "(max-width: 768px) 100vw, 50vw"}
          className="border-b border-border"
          priority={featured}
        />
      ) : null}
      <div className="flex flex-1 flex-col p-7 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className={cn("font-display text-sm font-semibold tracking-[0.14em]", palette.number)}>{number}</p>
          {!available ? (
            <span className="rounded-full border border-dashed border-border-strong px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
              {t.common.soon}
            </span>
          ) : featured ? (
            <span className={cn("rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em]", palette.chip)}>
              {t.common.primaryService}
            </span>
          ) : null}
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">{short}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {highlights.map((item) => (
            <li key={item} className="rounded-md border border-border bg-background px-2.5 py-1 text-[0.7rem] text-muted">
              {item}
            </li>
          ))}
        </ul>
        <Link href={href} className="mt-7 inline-flex items-center gap-1 text-sm font-semibold text-secondary link-underline">
          {available ? t.common.viewService : t.common.seeDetails}
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
