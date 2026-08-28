"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/animation/reveal";
import { TrackClick } from "@/components/analytics/track-click";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SectionHeader } from "@/components/ui/section-header";
import { useI18n } from "@/components/i18n/locale-provider";
import {
  erpPlatforms,
  learningModules,
  learningVideos,
  videoDisplayTitle,
  videoThumbnail,
  youtubeEmbed,
  type ErpPlatform,
  type LearningVideo,
} from "@/data/learning";
import { cn } from "@/lib/utils";

type Filter = "all" | ErpPlatform;

function moduleOrder(video: LearningVideo) {
  return learningModules.indexOf(video.module);
}

function videosForPlatform(platform: ErpPlatform) {
  return learningVideos
    .filter((video) => video.platform === platform)
    .slice()
    .sort((a, b) => moduleOrder(a) - moduleOrder(b));
}

export function VideoLibrary() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<LearningVideo | null>(null);
  const labels = t.learning.platforms;

  const videos = useMemo(
    () =>
      filter === "all"
        ? learningVideos.slice().sort((a, b) => moduleOrder(a) - moduleOrder(b))
        : videosForPlatform(filter),
    [filter],
  );

  return (
    <section id="videos" className="scroll-mt-24 band-teal py-20 md:py-28">
      <div className="container-site">
        <Reveal>
          <SectionHeader
            eyebrow={t.learning.videos.eyebrow}
            title={t.learning.videos.title}
            description={t.learning.videos.body}
          />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={t.learning.filterLabel}>
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            {t.learning.all}
          </FilterChip>
          {erpPlatforms.map((platform) => (
            <FilterChip key={platform} active={filter === platform} onClick={() => setFilter(platform)}>
              {labels[platform]}
            </FilterChip>
          ))}
        </div>

        {filter === "all" ? (
          <div className="mt-10 space-y-14">
            {erpPlatforms.map((platform) => (
              <div key={platform} id={`videos-${platform}`}>
                <Reveal>
                  <h3 className="font-display text-2xl font-bold tracking-tight">{labels[platform]}</h3>
                </Reveal>
                <Stagger className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {videosForPlatform(platform).map((video) => (
                    <StaggerItem key={video.id}>
                      <VideoCard video={video} onPlay={setActive} playLabel={t.learning.videos.play} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        ) : (
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <StaggerItem key={video.id}>
                <VideoCard video={video} onPlay={setActive} playLabel={t.learning.videos.play} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        {active ? (
          <DialogContent closeLabel={t.learning.close} className="max-w-4xl p-0 md:p-0">
            <div className="px-5 pb-2 pt-5 pe-14">
              <DialogTitle className="font-display text-lg font-semibold tracking-tight md:text-xl">
                {videoDisplayTitle(active)}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted">
                {t.learning.modules[active.module]} · {labels[active.platform]}
              </DialogDescription>
            </div>
            <div className="aspect-video overflow-hidden rounded-b-2xl bg-foreground">
              <iframe
                title={videoDisplayTitle(active)}
                src={youtubeEmbed(active.id)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}

function VideoCard({
  video,
  onPlay,
  playLabel,
}: {
  video: LearningVideo;
  onPlay: (video: LearningVideo) => void;
  playLabel: string;
}) {
  const { t } = useI18n();
  const title = videoDisplayTitle(video);
  const thumbnail = videoThumbnail(video);

  return (
    <article className="group h-full overflow-hidden rounded-xl border border-border bg-background transition-colors duration-300 hover:border-border-strong hover:bg-background-elevated">
      <TrackClick event="learning_video_play" params={{ platform: video.platform, video: video.id }}>
        <button
          type="button"
          onClick={() => onPlay(video)}
          className="block w-full text-start"
          aria-label={`${playLabel}: ${title}`}
        >
          <span className="relative block aspect-video overflow-hidden bg-muted">
            <Image
              src={thumbnail}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] dark:brightness-[0.88]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-foreground/45 via-transparent to-transparent" />
            <span className="absolute start-3 top-3 rounded-md bg-background/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
              {t.learning.modules[video.module]}
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition-transform duration-300 group-hover:scale-110">
                <Play className="ms-0.5 h-6 w-6" fill="currentColor" aria-hidden />
              </span>
            </span>
          </span>
          <span className="block p-4">
            <span className="line-clamp-2 font-display text-base font-semibold tracking-tight">{title}</span>
            <span className="mt-2 block text-sm text-muted">{t.learning.platforms[video.platform]}</span>
          </span>
        </button>
      </TrackClick>
    </article>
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
