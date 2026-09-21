import { showErp } from "@/config/site";

export const erpPlatforms = [
  {
    name: "Odoo",
    summary:
      "Modular applications covering the full business. A fit when a company wants one suite that can cover every process, not a short list of modules.",
  },
  {
    name: "ERPNext",
    summary:
      "Open-source ERP for organisations that want a connected operational system without locking every process into a closed stack.",
  },
  {
    name: "Zoho",
    summary:
      "Business suite covering CRM, finance, and administration — often a fit when teams already work across Zoho tools.",
  },
  {
    name: "Dynamics 365",
    summary:
      "Microsoft business applications for finance, operations, and customer processes, suited to organisations already on Microsoft.",
  },
  {
    name: "SAP",
    summary:
      "Enterprise-grade ERP for structured, process-driven organisations that need tighter control over finance and operations.",
  },
] as const;

export const erpModules = [
  {
    title: "Finance",
    text: "Chart of accounts, invoices, payments, tax, and reporting — day-to-day accounting inside the ERP.",
  },
  {
    title: "Sales",
    text: "Quotations, orders, and customer records connected to stock and invoices so sales does not live in a separate spreadsheet.",
  },
  {
    title: "CRM",
    text: "Leads, pipeline, and customer history connected to quotations, delivery, and support.",
  },
  {
    title: "Inventory",
    text: "Items, warehouses, and movements tracked against purchases and sales, so stock figures match what finance sees.",
  },
  {
    title: "Purchasing",
    text: "Vendor bills, receipts, and purchase orders tied to inventory and accounts payable.",
  },
  {
    title: "Manufacturing",
    text: "Bills of materials, work orders, and shop-floor flow tied to stock, quality, and costing.",
  },
  {
    title: "Human Resources",
    text: "Employees, attendance, leave, and organisation structure in the same system as payroll and projects.",
  },
  {
    title: "Payroll",
    text: "Salary rules, payslips, and statutory items posted into finance.",
  },
  {
    title: "Projects",
    text: "Tasks, timesheets, and delivery tracking linked to billing and resource planning.",
  },
  {
    title: "Point of Sale",
    text: "Counter and retail sales that post into inventory and accounts as they happen.",
  },
  {
    title: "Helpdesk",
    text: "Tickets and after-sales support tied to customers, products, and service levels.",
  },
  {
    title: "Quality",
    text: "Checks, alerts, and non-conformance tracking on receipts, production, and delivery.",
  },
  {
    title: "Maintenance",
    text: "Equipment, work requests, and preventive schedules for plant and assets.",
  },
  {
    title: "Assets",
    text: "Fixed assets, depreciation, and tracking connected to finance and operations.",
  },
  {
    title: "E-commerce",
    text: "Online catalogue and orders that flow into sales, stock, and invoicing.",
  },
  {
    title: "Reporting",
    text: "Operational and financial views your team can use day to day — not a separate BI project unless you need one.",
  },
] as const;

export const services = [
  {
    slug: "erp",
    number: "01",
    title: "ERP",
    tone: "teal" as const,
    short: "Connect the whole business in one ERP — all modules, with AI automation in every area — in a system your team can run.",
    description:
      "We help businesses select, implement, and configure ERP platforms so core processes can be managed in one place, with artificial intelligence automating routine work across every module.",
    href: "/services#erp",
    available: true,
    highlights: ["AI automation", ...(showErp ? ["Odoo", "ERPNext", "Zoho", "Dynamics 365", "SAP"] : ["All modules"])],
  },
  {
    slug: "e-invoice",
    number: "02",
    title: "E-invoice in Qatar",
    tone: "amber" as const,
    short: "Qatar e-invoicing as its own service — structured invoices and a demo of how issuance would work for your team.",
    description:
      "A dedicated e-invoicing service for businesses in Qatar, separate from ERP module work.",
    href: "/services#e-invoice",
    available: true,
    highlights: ["Qatar e-invoice", "Structured invoices", "Demo", "GTA readiness"],
  },
  {
    slug: "website-development",
    number: "03",
    title: "Website Development",
    tone: "amber" as const,
    short: "Modern, responsive business websites — with AI assisting drafts and structure — designed around how customers actually enquire.",
    description:
      "We build websites that explain your offer clearly, work well on mobile, and support the way customers find and contact you. AI assists with drafts and structure. Performance and search-friendly implementation come before decoration.",
    href: "/services#website-development",
    available: true,
    highlights: ["Responsive websites", "AI-assisted content", "Performance", "SEO-friendly implementation"],
  },
  {
    slug: "digital-marketing",
    number: "04",
    title: "Digital Marketing",
    tone: "coral" as const,
    short: "Improve your digital presence and reach the customers who need you — with AI supporting content and campaigns, without promised ROI.",
    description:
      "We support practical digital marketing work — presence, search visibility, content, and campaign support, with AI assisting drafts and refinement. The aim is clearer reach, not guaranteed volume.",
    href: "/services#digital-marketing",
    available: true,
    highlights: ["Digital presence", "Search visibility", "AI content support", "Campaign support"],
  },
  {
    slug: "hardware-network",
    number: "05",
    title: "Hardware & Net",
    tone: "navy" as const,
    short: "Network, ELV, and hardware on site, installed so your team can run it.",
    description:
      "We supply and install hardware and network, with artificial intelligence in CCTV analytics, detection, and alerts — not only in the ERP.",
    href: "/services#hardware-network",
    available: true,
    highlights: ["AI CCTV", "Networking", "ELV", "Home automation"],
  },
  {
    slug: "ai-integration",
    number: "06",
    title: "AI Integration",
    tone: "indigo" as const,
    short: "Put artificial intelligence into the systems you already run — ERP, websites, digital marketing, hardware, and CCTV.",
    description:
      "We integrate AI into existing processes: document handling, assistants, AI CCTV, forecasts, and automation that posts back into ERP.",
    href: "/services#ai-integration",
    available: true,
    highlights: ["ERP AI", "AI CCTV", "Document AI", "Custom integrations"],
  },
] as const;

export const websiteCapabilities = [
  {
    title: "Responsive websites",
    text: "Layouts that stay readable and usable from a phone through to a large desktop screen.",
  },
  {
    title: "Modern UI",
    text: "Clear type, spacing, and hierarchy so visitors can understand the offer quickly.",
  },
  {
    title: "Business-focused design",
    text: "Pages organised around services, proof of process, and a straightforward enquiry path.",
  },
  {
    title: "Mobile optimization",
    text: "Touch-friendly navigation, readable forms, and content that does not rely on hover.",
  },
  {
    title: "Performance",
    text: "Lean pages so the site loads cleanly on typical business connections.",
  },
  {
    title: "SEO-friendly implementation",
    text: "Sensible headings, metadata, and structure so search engines can read the site.",
  },
] as const;

export const marketingCapabilities = [
  {
    title: "Digital presence",
    text: "A clearer, more consistent presence across the channels your customers already use.",
  },
  {
    title: "Search visibility",
    text: "Foundational search work so people looking for your services can find you.",
  },
  {
    title: "Content",
    text: "Useful pages and messages that explain what you offer without exaggeration.",
  },
  {
    title: "Campaign support",
    text: "Structured campaign setup and ongoing refinement based on what you can measure.",
  },
  {
    title: "Online customer acquisition",
    text: "Practical support to attract enquiries — without guaranteed volume or ROI claims.",
  },
  {
    title: "Channel alignment",
    text: "Website, search, and campaign messages kept consistent so visitors are not promised one thing and shown another.",
  },
] as const;

export const howWeWork = [
  {
    step: "01",
    title: "Understand the business",
    text: "We start with how the business runs today — across operations, people, and customers — not with a product demo.",
  },
  {
    step: "02",
    title: "Agree the scope",
    text: "Modules, pages, and channels are written down so the work has a clear edge.",
  },
  {
    step: "03",
    title: "Implement",
    text: "Configure the ERP with AI, build the website, set up digital marketing, or install hardware and network in a sequence your team can follow.",
  },
  {
    step: "04",
    title: "Handover",
    text: "You keep a system your staff can run. Training and documentation match the processes you actually use.",
  },
] as const;

export const whoItsFor = [
  {
    title: "Growing companies",
    text: "Organisations that have outgrown spreadsheets and need one system for the whole operation — every ERP module, not only finance and sales.",
  },
  {
    title: "Teams that need a clearer website",
    text: "Businesses whose current site does not explain the offer or make it easy to enquire.",
  },
  {
    title: "Established operations",
    text: "Companies that already run day to day and want AI across software and hardware — websites, digital marketing, and network — that match how they work.",
  },
] as const;

export const businessFocus = [
  {
    title: "Practical technology",
    text: "We recommend tools that your team can actually use, not systems that look impressive on paper.",
  },
  {
    title: "Business-focused solutions",
    text: "Implementation follows how the business works — across all ERP modules and customer contact.",
  },
  {
    title: "Scalable systems",
    text: "Start with what you need now, with room to add modules and processes as the company grows.",
  },
  {
    title: "Clear communication",
    text: "Plain language, defined scope, and no unnecessary jargon between kickoff and handover.",
  },
  {
    title: "Fit for purpose",
    text: "Solutions sized to the organisation — appropriate to budget, team capacity, and operating model.",
  },
  {
    title: "For every business size",
    text: "We work with businesses of all sizes. Scope follows your processes, not a one-size template.",
  },
] as const;

export const aboutContent = {
  whoWeAre:
    "We are a technology and services partner for businesses of all sizes. The work is practical: connect operations with AI-powered ERP, present the company clearly online, support digital marketing, and install hardware and network.",
  whoWeAreLong:
    "Most teams do not need a transformation programme. They need a system that invoices correctly, AI wherever it removes routine work, a website that explains the offer, digital marketing that is honest about what can be measured, and hardware that actually runs on site. That is the work we take on.",
  mission:
    "Help businesses use artificial intelligence and technology more effectively — in software, websites, and hardware — matching how they actually operate.",
  vision:
    "Become a reliable technology partner for organisations that need clear advice, careful AI implementation, and ongoing support.",
  expect:
    "You should expect a defined scope, a system your team can run, and language that does not hide uncertainty. You should not expect guaranteed leads or guaranteed savings.",
} as const;

export const vatCopy = {
  eyebrow: "Finance module",
  title: "VAT support in ERP finance",
  short:
    "We build ERP with VAT support in the finance module. If VAT is implemented in Qatar, accounting can apply tax on invoices and include it in financial reports.",
  body: "This is ERP configuration inside finance — tax codes, invoice fields, and posting — not legal or tax consultancy. Registration, rates, and filing stay with the business and its advisors.",
} as const;

export const einvoiceCopy = {
  eyebrow: "Qatar",
  title: "E-invoice in Qatar",
  short:
    "A dedicated e-invoicing service for businesses in Qatar — structured invoices, delivery data, and audit trails ready for General Tax Authority requirements when they go live.",
  body: "This is implementation and configuration work — not legal or tax consultancy. Scope, timelines, and filing remain with the business and its advisors. Request a demo to see how it would run for your team.",
} as const;

export const contactPrep = [
  {
    title: "What to tell us",
    text: "The service you need (ERP, website, digital marketing, hardware and network, or AI integration) and how you work today. A short note is enough.",
  },
  {
    title: "What happens next",
    text: "We review the message and follow up to clarify scope. A consultation is a conversation, not an automatic proposal.",
  },
  {
    title: "If the form cannot send",
    text: "Use mobile, WhatsApp, or email on this page.",
  },
] as const;

export const enquiryOptions = [
  "ERP",
  "E-invoice Qatar",
  "Website Development",
  "Digital Marketing",
  "Hardware & Network",
  "AI Integration",
  "General Enquiry",
] as const;
