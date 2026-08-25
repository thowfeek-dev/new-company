export const erpPlatforms = ["erpnext","odoo","zoho", "dynamics", "sap"] as const;

export type ErpPlatform = (typeof erpPlatforms)[number];

export type LearningVideo = {
  id: string;
  platform: ErpPlatform;
  title: string;
  channel: string;
};

export const learningVideos: LearningVideo[] = [
  // {
  //   id: "CZOXYz73gZM",
  //   platform: "odoo",
  //   title: "Getting started | Odoo Accounting",
  //   channel: "Odoo",
  // },
  // {
  //   id: "j9_0duO--yM",
  //   platform: "odoo",
  //   title: "Odoo Discuss: Channels | Getting started",
  //   channel: "Odoo",
  // },
  // {
  //   id: "6_mi7NKfzpA",
  //   platform: "odoo",
  //   title: "Inventory Basics: Receive and Store Stock | Odoo Inventory",
  //   channel: "Odoo",
  // },
  // {
  //   id: "N4zw-2t6spk",
  //   platform: "odoo",
  //   title: "Create beautiful quotations with Odoo",
  //   channel: "Odoo",
  // },
  // {
  //   id: "LvGCY5rXISg",
  //   platform: "odoo",
  //   title: "Create Products | Odoo Sales",
  //   channel: "Odoo",
  // },
  // {
  //   id: "3sBjQKFcRWs",
  //   platform: "odoo",
  //   title: "CRM Basics Pt. 1: Pipelines & Opportunities | Odoo CRM",
  //   channel: "Odoo",
  // },
  {
    id: "RSe1GFl3e2Q",
    platform: "erpnext",
    title: "Why ERPNext? An introduction to the community-driven open source ERP",
    channel: "Frappe",
  },
  {
    id: "hVscOcTPTTo",
    platform: "erpnext",
    title: "ERPNext Product Demo by Frappe | Neha Sankhe",
    channel: "Frappe",
  },
  {
    id: "KvLLzfgWxHI",
    platform: "erpnext",
    title: "ERPNext Demo by Frappe | Parth Garachh",
    channel: "Frappe",
  },
  {
    id: "7hq9dI5VWBY",
    platform: "erpnext",
    title: "Guide to build a Business with ERPNext | Phamos",
    channel: "Frappe",
  },
  {
    id: "sehbIxQ0w0Y",
    platform: "erpnext",
    title: "ERPNext Tutorial for Beginners (2025) | How to Use ERPNext",
    channel: "Speak About Digital",
  },
  {
    id: "vMkok8zUKG4",
    platform: "erpnext",
    title: "Frappe HR Overview and Version 16 Features",
    channel: "Build With Hussain",
  },
  // {
  //   id: "yepWzFP_2D8",
  //   platform: "zoho",
  //   title: "Zoho Inventory — Inventory management for growing businesses",
  //   channel: "Zoho",
  // },
  // {
  //   id: "1QT5jvM7z3M",
  //   platform: "zoho",
  //   title: "Get to know Zoho CRM",
  //   channel: "Zoho CRM",
  // },
  // {
  //   id: "Fp7j3j0z1gk",
  //   platform: "zoho",
  //   title: "Zoho Inventory Tutorial | Simplify Inventory Management with Zoho",
  //   channel: "Stewart Gauld",
  // },
  // {
  //   id: "JM7pqmjhej0",
  //   platform: "zoho",
  //   title: "Zoho Books Full Product Tutorial",
  //   channel: "Zenatta Consulting",
  // },
  // {
  //   id: "obITghMmYEs",
  //   platform: "zoho",
  //   title: "How to set up Zoho Inventory — full guide",
  //   channel: "How To Solve Pro",
  // },
  // {
  //   id: "_vnjdKdl-AM",
  //   platform: "zoho",
  //   title: "Zoho CRM Demo",
  //   channel: "TechnologyAdvice",
  // },
  // {
  //   id: "gAIYl-mM_pw",
  //   platform: "dynamics",
  //   title: "Create a new business document using Business Document Management",
  //   channel: "Microsoft Dynamics 365",
  // },
  // {
  //   id: "gWSGZI9Vtnc",
  //   platform: "dynamics",
  //   title: "Adding custom fields in Dynamics 365 for Finance and Operations",
  //   channel: "Microsoft Dynamics 365",
  // },
  // {
  //   id: "x3qyA1bH-NY",
  //   platform: "dynamics",
  //   title: "How to embed Power Apps in Dynamics 365 for Finance and Operations",
  //   channel: "Microsoft Dynamics 365",
  // },
  // {
  //   id: "p4rl1CkiLN4",
  //   platform: "dynamics",
  //   title: "Document Management in Dynamics 365 for Finance and Operations",
  //   channel: "Microsoft Dynamics 365",
  // },
  // {
  //   id: "v3amIsiqvoo",
  //   platform: "dynamics",
  //   title: "How to use revenue recognition in Dynamics 365 Finance",
  //   channel: "Microsoft Dynamics 365",
  // },
  // {
  //   id: "jAFpEBOtNWI",
  //   platform: "dynamics",
  //   title: "Overview of tax engine in Microsoft Dynamics 365",
  //   channel: "Microsoft Dynamics 365",
  // },
  // {
  //   id: "XxjCdEfFZ4I",
  //   platform: "sap",
  //   title: "Intelligent ERP & The AI Copilot Joule Update | SAP S/4HANA Cloud Public Edition",
  //   channel: "SAP",
  // },
  // {
  //   id: "xiZIKrSvxgg",
  //   platform: "sap",
  //   title: "What's New in SAP S/4HANA Cloud Public Edition 2502 | Executive Update",
  //   channel: "SAP",
  // },
  // {
  //   id: "Ta-15ZD12DQ",
  //   platform: "sap",
  //   title: "What's New in SAP S/4HANA Cloud Public Edition 2408 | Executive Update",
  //   channel: "SAP",
  // },
  // {
  //   id: "GkFHKCJwmxY",
  //   platform: "sap",
  //   title: "Finance in SAP S/4HANA Cloud Public Edition 2502 | Demo",
  //   channel: "SAP",
  // },
  // {
  //   id: "75boOKx732Q",
  //   platform: "sap",
  //   title: "Sales in SAP S/4HANA Cloud Public Edition 2502 | Demo",
  //   channel: "SAP",
  // },
  // {
  //   id: "G1cyAlqEAJQ",
  //   platform: "sap",
  //   title: "Solution Order Management in SAP S/4HANA Cloud Public Edition 2502 | Demo",
  //   channel: "SAP",
  // },
];

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeEmbed(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}
