"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Download, Eye, FileText } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/ui/cover-image";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SectionHeader } from "@/components/ui/section-header";
import { useI18n } from "@/components/i18n/locale-provider";
import { siteConfig } from "@/config/site";
import { erpPlatforms, type ErpPlatform } from "@/data/learning";
import { media } from "@/data/media";
import { formatFileSize } from "@/lib/format-file-size";
import type { ManualFile } from "@/lib/manuals";
import { cn } from "@/lib/utils";

type Filter = "all" | ErpPlatform;

function officePreviewSrc(href: string) {
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(`${siteConfig.url}${href}`)}`;
}

export function ManualLibrary({ manuals }: { manuals: ManualFile[] }) {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<ManualFile | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? manuals : manuals.filter((item) => item.platform === filter)),
    [filter, manuals],
  );

  return (
    <section id="manuals" className="scroll-mt-24 border-y border-border band-amber py-20 md:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow={t.learning.manuals.eyebrow}
            title={t.learning.manuals.title}
            description={t.learning.manuals.body}
          />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={t.learning.filterLabel}>
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            {t.learning.all}
          </FilterChip>
          {erpPlatforms.map((platform) => (
            <FilterChip key={platform} active={filter === platform} onClick={() => setFilter(platform)}>
              {t.learning.platforms[platform]}
            </FilterChip>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 max-w-xl text-muted">{t.learning.manuals.empty}</p>
        ) : (
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((manual) => (
              <StaggerItem key={manual.filename}>
                <ManualCard manual={manual} onPreview={setActive} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        {active ? (
          <DialogContent closeLabel={t.learning.close} className="flex max-h-[90svh] max-w-5xl flex-col p-0 md:p-0">
            <div className="flex flex-col gap-3 px-5 pb-3 pt-5 pe-14 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <DialogTitle className="font-display text-lg font-semibold tracking-tight md:text-xl">
                  {active.title}
                </DialogTitle>
                <DialogDescription className="mt-1 text-sm text-muted">
                  {active.platform === "other"
                    ? `${active.ext} · ${formatFileSize(active.bytes)}`
                    : `${t.learning.platforms[active.platform]} · ${active.ext} · ${formatFileSize(active.bytes)}`}
                </DialogDescription>
              </div>
              <TrackClick event="learning_manual_download" params={{ file: active.filename }}>
                <Button asChild variant="outline" size="sm" className="shrink-0">
                  <a href={active.href} download>
                    <Download className="h-4 w-4" aria-hidden />
                    {t.learning.manuals.download}
                  </a>
                </Button>
              </TrackClick>
            </div>
            <div className="min-h-[28rem] flex-1 overflow-hidden rounded-b-2xl border-t border-border bg-background-elevated">
              {active.kind === "pdf" ? (
                <PdfPreview title={active.title} href={active.href} />
              ) : (
                <OfficePreview manual={active} />
              )}
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}

function ManualCard({
  manual,
  onPreview,
}: {
  manual: ManualFile;
  onPreview: (manual: ManualFile) => void;
}) {
  const { t } = useI18n();
  const platform = manual.platform === "other" ? t.learning.manuals.general : t.learning.platforms[manual.platform];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors duration-300 hover:border-border-strong hover:bg-background-elevated">
      <button
        type="button"
        onClick={() => onPreview(manual)}
        className="block w-full text-start"
        aria-label={`${t.learning.manuals.preview}: ${manual.title}`}
      >
        <span className="relative block overflow-hidden border-b border-border">
          <CoverImage
            src={manual.platform === "other" ? media.pages.learning : media.learningPlatforms[manual.platform]}
            alt=""
            ratio="aspect-video"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            fit={manual.platform === "other" ? "cover" : "contain"}
            unoptimized={manual.platform !== "other"}
          />
          <span className="absolute start-3 top-3 rounded-md bg-background/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
            {platform}
          </span>
          <span className="absolute end-3 top-3 rounded-md bg-foreground px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-background">
            {manual.ext}
          </span>
        </span>
        <span className="block p-4 pb-0">
          <span className="line-clamp-2 font-display text-base font-semibold tracking-tight">{manual.title}</span>
          <span className="mt-2 block text-sm text-muted">{formatFileSize(manual.bytes)}</span>
        </span>
      </button>
      <div className="mt-auto flex gap-2 p-4">
        <Button type="button" variant="outline" size="sm" className="flex-1" onClick={() => onPreview(manual)}>
          <Eye className="h-4 w-4" aria-hidden />
          {t.learning.manuals.preview}
        </Button>
        <TrackClick event="learning_manual_download" params={{ file: manual.filename }}>
          <Button asChild size="sm" className="flex-1">
            <a href={manual.href} download>
              <Download className="h-4 w-4" aria-hidden />
              {t.learning.manuals.download}
            </a>
          </Button>
        </TrackClick>
      </div>
    </article>
  );
}

function PdfPreview({ title, href }: { title: string; href: string }) {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => frameRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [href]);

  return (
    <iframe
      ref={frameRef}
      title={title}
      src={`${href}#view=FitH&toolbar=1`}
      tabIndex={0}
      data-popup-scroll
      className="h-[min(70svh,40rem)] w-full border-0"
    />
  );
}

function OfficePreview({ manual }: { manual: ManualFile }) {
  const { t } = useI18n();
  const isWord = manual.ext === "DOC" || manual.ext === "DOCX";
  const isLocal = siteConfig.url.includes("localhost") || siteConfig.url.includes("127.0.0.1");

  if (isWord) {
    return <DocxPreview href={manual.href} />;
  }

  if (isLocal) {
    return (
      <div className="flex h-[min(70svh,40rem)] flex-col items-center justify-center gap-4 px-6 text-center">
        <FileText className="h-14 w-14 text-secondary" aria-hidden />
        <p className="max-w-md text-sm leading-relaxed text-muted">{t.learning.manuals.officeLocal}</p>
        <TrackClick event="learning_manual_download" params={{ file: manual.filename }}>
          <Button asChild>
            <a href={manual.href} download>
              <Download className="h-4 w-4" aria-hidden />
              {t.learning.manuals.download}
            </a>
          </Button>
        </TrackClick>
      </div>
    );
  }

  return (
    <iframe
      title={manual.title}
      src={officePreviewSrc(manual.href)}
      data-popup-scroll
      className="h-[min(70svh,40rem)] w-full border-0"
    />
  );
}

function DocxPreview({ href }: { href: string }) {
  const { t } = useI18n();
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [mammothModule, response] = await Promise.all([import("mammoth"), fetch(href)]);
        if (!response.ok) throw new Error("Unable to load manual");
        const mammoth =
          "convertToHtml" in mammothModule && typeof mammothModule.convertToHtml === "function"
            ? mammothModule
            : mammothModule.default;
        const arrayBuffer = await response.arrayBuffer();
        const result = await mammoth.convertToHtml(
          { arrayBuffer },
          { convertImage: mammoth.images.imgElement(() => Promise.resolve({ src: "" })) },
        );
        if (!cancelled) setHtml(result.value);
      } catch {
        if (!cancelled) setError(true);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [href]);

  if (error) {
    return (
      <div className="flex h-[min(70svh,40rem)] items-center justify-center px-6 text-center">
        <p className="max-w-md text-sm leading-relaxed text-muted">{t.learning.manuals.previewError}</p>
      </div>
    );
  }

  if (!html) {
    return (
      <div className="flex h-[min(70svh,40rem)] items-center justify-center px-6 text-center">
        <p className="text-sm text-muted">{t.learning.manuals.previewLoading}</p>
      </div>
    );
  }

  return (
    <div data-popup-scroll className="h-[min(70svh,40rem)] overflow-y-auto p-6 md:p-8">
      <article
        className="mx-auto max-w-3xl text-sm leading-relaxed text-foreground [&_h1]:mb-4 [&_h1]:font-display [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:font-semibold [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:ps-5 [&_table]:mb-4 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-border [&_td]:p-2 [&_th]:border [&_th]:border-border [&_th]:p-2 [&_img]:hidden"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-background text-muted hover:border-border-strong hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
