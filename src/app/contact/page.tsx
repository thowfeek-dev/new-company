import { ContactView } from "@/app/contact/contact-view";
import { buildMetadata } from "@/lib/seo";
import { en } from "@/i18n/en";
import { getLocale, getMessages } from "@/i18n/get-messages";

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getMessages();
  return buildMetadata({
    title: t.meta.contactTitle,
    description: t.meta.contactDescription,
    path: "/contact",
    keywords: ["ERP consultation", "AI integration", "digital marketing", "hardware and network", "AI CCTV", "contact technology company"],
    locale,
  });
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const requested = params.service ? decodeURIComponent(params.service) : undefined;
  const defaultService = en.form.enquiry.some((option) => option.value === requested) ? requested : undefined;

  return <ContactView defaultService={defaultService} />;
}
