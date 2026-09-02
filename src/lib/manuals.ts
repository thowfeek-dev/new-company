import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { erpPlatforms, type ErpPlatform } from "@/data/learning";

const MANUAL_DIR = path.join(process.cwd(), "public", "PDF");
const MANUAL_HREF_BASE = "/PDF";
const ALLOWED_EXT = new Set([".pdf", ".doc", ".docx", ".ppt", ".pptx"]);
const PLATFORM_FOLDERS = new Set<string>(erpPlatforms);

export type ManualFile = {
  filename: string;
  title: string;
  href: string;
  ext: string;
  bytes: number;
  platform: ErpPlatform | "other";
  kind: "pdf" | "office" | "other";
};

function toPosix(relativePath: string) {
  return relativePath.split(path.sep).join("/");
}

function inferPlatform(relativePath: string): ErpPlatform | "other" {
  const name = relativePath.toLowerCase().replaceAll("\\", "/");
  const folder = name.split("/")[0];
  if (PLATFORM_FOLDERS.has(folder)) return folder as ErpPlatform;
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
    .replace(/\bZoho\b/g, "Zoho")
    .replace(/\bCrm\b/g, "CRM")
    .replace(/\bHr\b/g, "HR")
    .replace(/\bPos\b/g, "POS")
    .replace(/\bAnd\b/g, "and");
}

function fileKind(ext: string): ManualFile["kind"] {
  if (ext === ".pdf") return "pdf";
  if (ext === ".doc" || ext === ".docx" || ext === ".ppt" || ext === ".pptx") return "office";
  return "other";
}

function hrefFor(relativePath: string) {
  return `${MANUAL_HREF_BASE}/${relativePath.split("/").map(encodeURIComponent).join("/")}`;
}

async function collectManualPaths(dir: string): Promise<string[]> {
  let names: string[];
  try {
    names = await readdir(dir);
  } catch {
    return [];
  }

  const nested = await Promise.all(
    names.map(async (name) => {
      if (name.startsWith(".")) return [];
      const fullPath = path.join(dir, name);
      const info = await stat(fullPath);
      if (info.isDirectory()) return collectManualPaths(fullPath);
      return [fullPath];
    }),
  );

  return nested.flat();
}

export async function getManuals(): Promise<ManualFile[]> {
  const files = await collectManualPaths(MANUAL_DIR);

  const manuals = await Promise.all(
    files.map(async (fullPath) => {
      const filename = path.basename(fullPath);
      const ext = path.extname(filename).toLowerCase();
      if (!ALLOWED_EXT.has(ext)) return null;
      const info = await stat(fullPath);
      if (!info.isFile()) return null;
      const relativePath = toPosix(path.relative(MANUAL_DIR, fullPath));
      return {
        filename,
        title: titleFromFilename(filename),
        href: hrefFor(relativePath),
        ext: ext.replace(".", "").toUpperCase(),
        bytes: info.size,
        platform: inferPlatform(relativePath),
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
