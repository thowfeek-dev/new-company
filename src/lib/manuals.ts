import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { erpPlatforms, type ErpPlatform } from "@/data/learning";

const MANUAL_DIR = path.join(process.cwd(), "public", "PDF");
const MANUAL_HREF_BASE = "/PDF";
const ALLOWED_EXT = new Set([".pdf", ".doc", ".docx", ".ppt", ".pptx"]);

export type ManualFile = {
  filename: string;
  title: string;
  href: string;
  ext: string;
  bytes: number;
  platform: ErpPlatform | "other";
  kind: "pdf" | "office" | "other";
};

function inferPlatform(filename: string): ErpPlatform | "other" {
  const name = filename.toLowerCase();
  if (name.includes("zoho")) return "zoho";
  if (name.includes("erpnext") || name.includes("frappe")) return "erpnext";
  if (name.includes("odoo")) return "odoo";
  if (name.includes("dynamics") || name.includes("d365")) return "dynamics";
  if (name.includes("sap")) return "sap";
  return "other";
}

function titleFromFilename(filename: string) {
  const stem = filename.replace(/\.[^.]+$/, "");
  return stem
    .replace(/[_]+/g, " ")
    .replace(/\s*-\s*/g, " — ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (char) => char.toUpperCase())
    .replace(/\bErpnext\b/g, "ERPNext")
    .replace(/\bErp\b/g, "ERP")
    .replace(/\bSap\b/g, "SAP")
    .replace(/\bOdoo\b/g, "Odoo")
    .replace(/\bZoho\b/g, "Zoho");
}

function fileKind(ext: string): ManualFile["kind"] {
  if (ext === ".pdf") return "pdf";
  if (ext === ".doc" || ext === ".docx" || ext === ".ppt" || ext === ".pptx") return "office";
  return "other";
}

export async function getManuals(): Promise<ManualFile[]> {
  let entries: string[] = [];
  try {
    entries = await readdir(MANUAL_DIR);
  } catch {
    return [];
  }

  const manuals = await Promise.all(
    entries.map(async (filename) => {
      const ext = path.extname(filename).toLowerCase();
      if (!ALLOWED_EXT.has(ext) || filename.startsWith(".")) return null;
      const fullPath = path.join(MANUAL_DIR, filename);
      const info = await stat(fullPath);
      if (!info.isFile()) return null;
      return {
        filename,
        title: titleFromFilename(filename),
        href: `${MANUAL_HREF_BASE}/${encodeURIComponent(filename)}`,
        ext: ext.replace(".", "").toUpperCase(),
        bytes: info.size,
        platform: inferPlatform(filename),
        kind: fileKind(ext),
      } satisfies ManualFile;
    }),
  );

  return manuals
    .filter((item): item is ManualFile => item !== null)
    .sort((a, b) => {
      const platformOrder = [...erpPlatforms, "other"] as const;
      const platformDiff = platformOrder.indexOf(a.platform) - platformOrder.indexOf(b.platform);
      if (platformDiff !== 0) return platformDiff;
      return a.title.localeCompare(b.title);
    });
}
