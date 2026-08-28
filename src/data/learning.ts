export const erpPlatforms = ["erpnext", "odoo", "zoho", "dynamics", "sap"] as const;

export type ErpPlatform = (typeof erpPlatforms)[number];

export const learningModules = [
  "intro",
  "accounting",
  "sales",
  "crm",
  "inventory",
  "operations",
] as const;

export type LearningModule = (typeof learningModules)[number];

export type LearningVideo = {
  id: string;
  platform: ErpPlatform;
  title: string;
  module: LearningModule;
};

/**
 * Six structured videos per platform: Intro + five module sessions.
 * Titles are curriculum names — no presenter / author names.
 */
export const learningVideos: LearningVideo[] = [
  { id: "b-dRhwwYdRk", platform: "odoo", title: "Odoo Intro", module: "intro" },
  { id: "CZOXYz73gZM", platform: "odoo", title: "Odoo Accounting", module: "accounting" },
  { id: "N4zw-2t6spk", platform: "odoo", title: "Odoo Sales", module: "sales" },
  { id: "3sBjQKFcRWs", platform: "odoo", title: "Odoo CRM", module: "crm" },
  { id: "6_mi7NKfzpA", platform: "odoo", title: "Odoo Inventory", module: "inventory" },
  { id: "ijTG4GjNZ2U", platform: "odoo", title: "Odoo Operations", module: "operations" },

  { id: "RSe1GFl3e2Q", platform: "erpnext", title: "ERPNext Intro", module: "intro" },
  { id: "hVscOcTPTTo", platform: "erpnext", title: "ERPNext Accounting", module: "accounting" },
  { id: "KvLLzfgWxHI", platform: "erpnext", title: "ERPNext Sales", module: "sales" },
  { id: "7hq9dI5VWBY", platform: "erpnext", title: "ERPNext CRM", module: "crm" },
  { id: "sehbIxQ0w0Y", platform: "erpnext", title: "ERPNext Inventory", module: "inventory" },
  { id: "vMkok8zUKG4", platform: "erpnext", title: "ERPNext Operations", module: "operations" },

  { id: "1QT5jvM7z3M", platform: "zoho", title: "Zoho Intro", module: "intro" },
  { id: "JM7pqmjhej0", platform: "zoho", title: "Zoho Accounting", module: "accounting" },
  { id: "_vnjdKdl-AM", platform: "zoho", title: "Zoho CRM", module: "crm" },
  { id: "yepWzFP_2D8", platform: "zoho", title: "Zoho Sales", module: "sales" },
  { id: "Fp7j3j0z1gk", platform: "zoho", title: "Zoho Inventory", module: "inventory" },
  { id: "obITghMmYEs", platform: "zoho", title: "Zoho Operations", module: "operations" },

  { id: "gAIYl-mM_pw", platform: "dynamics", title: "Dynamics 365 Intro", module: "intro" },
  { id: "v3amIsiqvoo", platform: "dynamics", title: "Dynamics 365 Accounting", module: "accounting" },
  { id: "jAFpEBOtNWI", platform: "dynamics", title: "Dynamics 365 Sales", module: "sales" },
  { id: "gWSGZI9Vtnc", platform: "dynamics", title: "Dynamics 365 CRM", module: "crm" },
  { id: "p4rl1CkiLN4", platform: "dynamics", title: "Dynamics 365 Inventory", module: "inventory" },
  { id: "x3qyA1bH-NY", platform: "dynamics", title: "Dynamics 365 Operations", module: "operations" },

  { id: "XxjCdEfFZ4I", platform: "sap", title: "SAP Intro", module: "intro" },
  { id: "GkFHKCJwmxY", platform: "sap", title: "SAP Accounting", module: "accounting" },
  { id: "75boOKx732Q", platform: "sap", title: "SAP Sales", module: "sales" },
  { id: "G1cyAlqEAJQ", platform: "sap", title: "SAP CRM", module: "crm" },
  { id: "xiZIKrSvxgg", platform: "sap", title: "SAP Inventory", module: "inventory" },
  { id: "Ta-15ZD12DQ", platform: "sap", title: "SAP Operations", module: "operations" },
];

export function youtubeEmbed(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}

export function videoDisplayTitle(video: LearningVideo) {
  return video.title;
}

export function videoThumbnail(video: LearningVideo) {
  return `/images/learning/${video.platform}-${video.module}.jpg`;
}
