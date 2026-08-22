import { HomeView } from "@/app/home-view";
import { buildMetadata } from "@/lib/seo";
import { getLocale, getMessages } from "@/i18n/get-messages";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getMessages();
  return buildMetadata({
    title: t.meta.homeTitle,
    description: t.site.description,
    path: "/",
    keywords: ["AI ERP implementation", "business website development", "digital marketing", "hardware and network", "AI CCTV", "AI integration"],
    locale,
  });
}

export default function HomePage() {
  return <HomeView />;
}
