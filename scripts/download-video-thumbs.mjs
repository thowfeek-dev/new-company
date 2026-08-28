import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const videos = [
  ["odoo", "intro", "b-dRhwwYdRk"],
  ["odoo", "accounting", "CZOXYz73gZM"],
  ["odoo", "sales", "N4zw-2t6spk"],
  ["odoo", "crm", "3sBjQKFcRWs"],
  ["odoo", "inventory", "6_mi7NKfzpA"],
  ["odoo", "operations", "ijTG4GjNZ2U"],
  ["erpnext", "intro", "RSe1GFl3e2Q"],
  ["erpnext", "accounting", "hVscOcTPTTo"],
  ["erpnext", "sales", "KvLLzfgWxHI"],
  ["erpnext", "crm", "7hq9dI5VWBY"],
  ["erpnext", "inventory", "sehbIxQ0w0Y"],
  ["erpnext", "operations", "vMkok8zUKG4"],
  ["zoho", "intro", "1QT5jvM7z3M"],
  ["zoho", "accounting", "JM7pqmjhej0"],
  ["zoho", "crm", "_vnjdKdl-AM"],
  ["zoho", "sales", "yepWzFP_2D8"],
  ["zoho", "inventory", "Fp7j3j0z1gk"],
  ["zoho", "operations", "obITghMmYEs"],
  ["dynamics", "intro", "gAIYl-mM_pw"],
  ["dynamics", "accounting", "v3amIsiqvoo"],
  ["dynamics", "sales", "jAFpEBOtNWI"],
  ["dynamics", "crm", "gWSGZI9Vtnc"],
  ["dynamics", "inventory", "p4rl1CkiLN4"],
  ["dynamics", "operations", "x3qyA1bH-NY"],
  ["sap", "intro", "XxjCdEfFZ4I"],
  ["sap", "accounting", "GkFHKCJwmxY"],
  ["sap", "sales", "75boOKx732Q"],
  ["sap", "crm", "G1cyAlqEAJQ"],
  ["sap", "inventory", "xiZIKrSvxgg"],
  ["sap", "operations", "Ta-15ZD12DQ"],
];

const qualities = ["maxresdefault", "maxres2", "maxres1", "sd1", "sddefault", "hqdefault"];
const force = process.argv.includes("--force");

/** Official thumbs that are logos or end-cards — use a mid-video screenshot instead. */
const preferFrame = new Set(["ijTG4GjNZ2U", "hVscOcTPTTo", "KvLLzfgWxHI", "1QT5jvM7z3M"]);
const root = path.resolve("public/images/learning");
const failed = [];

await mkdir(root, { recursive: true });

async function fetchThumb(id, quality) {
  const url = `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; SiteImageSync/1.0)" },
    redirect: "follow",
  });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  // YouTube returns a tiny placeholder when a quality is missing.
  if (buf.length < 8000) return null;
  return buf;
}

for (const [platform, module, id] of videos) {
  const file = `${platform}-${module}.jpg`;
  const dest = path.join(root, file);
  if (!force) {
    try {
      await access(dest);
      console.log(`skip ${file} (curated local thumbnail; pass --force to overwrite)`);
      continue;
    } catch {
      // missing — download
    }
  }
  let saved = false;
  const order = preferFrame.has(id)
    ? ["maxres2", "maxres1", ...qualities]
    : qualities;
  for (const quality of order) {
    const buf = await fetchThumb(id, quality);
    if (!buf) continue;
    await writeFile(dest, buf);
    console.log(`ok ${file} ${quality} ${(buf.length / 1024).toFixed(0)}kb`);
    saved = true;
    break;
  }
  if (!saved) failed.push(`${platform}-${module} ${id}`);
}

if (failed.length) {
  console.error("\nFAILED:");
  for (const item of failed) console.error(item);
  process.exitCode = 1;
} else if (!force) {
  console.log("\nExisting curated thumbnails were kept. Pass --force to re-download from YouTube.");
}
