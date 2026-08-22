import { ServicesView } from "@/app/services/services-view";
import { buildMetadata } from "@/lib/seo";
import { getLocale, getMessages } from "@/i18n/get-messages";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getMessages();
  return buildMetadata({
    title: t.meta.servicesTitle,
    description: t.meta.servicesDescription,
    path: "/services",
    keywords: ["Odoo implementation", "ERPNext", "Zoho", "Dynamics 365", "SAP", "website development", "AI integration", "digital marketing", "hardware and network", "AI CCTV"],
    locale,
  });
}

export default function ServicesPage() {
  return <ServicesView />;
}
