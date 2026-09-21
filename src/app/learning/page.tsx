import { notFound } from "next/navigation";
import { LearningView } from "@/app/learning/learning-view";
import { showErp } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import { learningVideos, videoDisplayTitle, videoThumbnail } from "@/data/learning";
import { getLocale, getMessages } from "@/i18n/get-messages";
import { getManuals } from "@/lib/manuals";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  if (!showErp) return {};
  const locale = await getLocale();
  const t = await getMessages();
  return buildMetadata({
    title: t.meta.learningTitle,
    description: t.meta.learningDescription,
    path: "/learning",
    keywords: [
      "ERP tutorials",
      "Odoo training",
      "ERPNext user manual",
      "Zoho ERP videos",
      "Dynamics 365 training",
      "SAP S/4HANA demo",
      "ERP learning hub",
    ],
    locale,
  });
}

export default async function LearningPage() {
  if (!showErp) notFound();

  const manuals = await getManuals();
  const t = await getMessages();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: t.learning.videos.title,
          itemListElement: learningVideos.map((video, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "VideoObject",
              name: videoDisplayTitle(video),
              description: video.module,
              thumbnailUrl: videoThumbnail(video),
              embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
              url: `https://www.youtube.com/watch?v=${video.id}`,
            },
          })),
        }}
      />
      <LearningView manuals={manuals} />
    </>
  );
}
