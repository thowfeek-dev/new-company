import { existsSync } from "node:fs";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

const UA = "LioraHoldingWebsite/1.0 (platform logo sync; https://lioraholding.com)";
const destDir = path.resolve("public/images/platforms");
const force = process.argv.includes("--force");

const logos = [
  { name: "odoo", file: "File:Official Odoo logo.svg" },
  { name: "erpnext", file: "File:Erpnext logo.svg" },
  { name: "zoho", file: "File:Zoho-logo.png" },
  { name: "dynamics", file: "File:Microsoft Dynamics 365 Logo (2021–present).svg" },
  { name: "sap", file: "File:SAP 2011 logo.svg" },
];

const fallbacks = {
  odoo: [
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/Odoo_Official_Logo.png",
    "https://odoocdn.com/openerp_website/static/src/img/assets/png/odoo_logo.png",
  ],
  erpnext: [
    "https://frappe.io/files/erpnext-logo.png",
    "https://erpnext.com/files/erpnext-logo.png",
  ],
  zoho: [
    "https://upload.wikimedia.org/wikipedia/commons/9/96/Zoho-logo.png",
    "https://www.zohowebstatic.com/sites/zweb/images/commonroot/zoho-logo.png",
  ],
  dynamics: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Microsoft_Dynamics_365_Logo_%282021%E2%80%93present%29.svg/1280px-Microsoft_Dynamics_365_Logo_%282021%E2%80%93present%29.svg.png",
  ],
  sap: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/SAP_2011_logo.svg/1280px-SAP_2011_logo.svg.png",
    "https://www.sap.com/dam/application/shared/logos/sap-logo-svg.svg",
  ],
};

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "image/png,image/svg+xml,image/*,*/*" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const type = res.headers.get("content-type") || "";
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 200) throw new Error(`tiny file ${url}`);
  return { buf, type, url };
}

async function wikimediaThumb(title) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("titles", title);
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url|mime");
  api.searchParams.set("iiurlwidth", "1600");
  api.searchParams.set("format", "json");
  api.searchParams.set("origin", "*");
  const res = await fetch(api, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`api ${res.status}`);
  const data = await res.json();
  const page = Object.values(data.query.pages)[0];
  const info = page?.imageinfo?.[0];
  const thumb = info?.thumburl || info?.url;
  if (!thumb) throw new Error(`no url for ${title}`);
  return thumb;
}

async function savePng(name, buf) {
  const dest = path.join(destDir, `${name}.png`);
  if (!force && existsSync(dest)) {
    console.log(`keep existing ${name}.png (use --force to overwrite)`);
    return false;
  }
  await writeFile(dest, buf);
  console.log(`saved ${name}.png (${buf.length} bytes)`);
  try {
    await unlink(path.join(destDir, `${name}.jpg`));
    console.log(`removed ${name}.jpg`);
  } catch {
    /* already gone */
  }
}

async function downloadOne({ name, file }) {
  const dest = path.join(destDir, `${name}.png`);
  if (!force && existsSync(dest)) {
    console.log(`keep existing ${name}.png (use --force to overwrite)`);
    return;
  }

  const sources = [];
  try {
    sources.push(await wikimediaThumb(file));
  } catch (err) {
    console.warn(`wiki miss ${name}: ${err.message}`);
  }
  sources.push(...(fallbacks[name] || []));

  for (const url of sources) {
    try {
      const { buf, type } = await fetchBuffer(url);
      if (type.includes("svg") || buf.slice(0, 200).toString("utf8").includes("<svg")) {
        console.warn(`skip svg ${name} from ${url}`);
        continue;
      }
      await savePng(name, buf);
      return;
    } catch (err) {
      console.warn(`fail ${name} ${url}: ${err.message}`);
    }
  }
  throw new Error(`could not download ${name}`);
}

await mkdir(destDir, { recursive: true });
const failed = [];
for (const logo of logos) {
  try {
    await downloadOne(logo);
  } catch (err) {
    failed.push(`${logo.name}: ${err.message}`);
  }
}
if (failed.length) {
  console.error(failed.join("\n"));
  process.exit(1);
}
console.log("all platform logos downloaded");
