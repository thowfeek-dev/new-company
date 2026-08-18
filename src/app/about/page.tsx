import { AboutView } from "@/app/about/about-view";
import { buildMetadata } from "@/lib/seo";
import { getLocale, getMessages } from "@/i18n/get-messages";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getMessages();
  return buildMetadata({
    title: t.meta.aboutTitle,
    description: t.meta.aboutDescription,
    path: "/about",
    keywords: ["ERP partner", "technology services for business", "website development"],
    locale,
  });
}

export default function AboutPage() {
  return <AboutView />;
}
