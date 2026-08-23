import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const images = [
  ["pages/about.jpg", "1522071820081-009f0129c71c"],
  ["pages/contact.jpg", "1423666639041-f56000c27a9a"],
  ["pages/learning.jpg", "1522202176988-66273c2fd55f"],
  ["pages/services.jpg", "1553877522-43269d4ea984"],
  ["pages/cta.jpg", "1600880292203-757bb62b4baf"],
  ["audience/growing.jpg", "1556761175-b413da4baf72"],
  ["audience/website.jpg", "1467232004584-a241de8bcf5d"],
  ["audience/established.jpg", "1497366216548-37526070297c"],
  ["process/understand.jpg", "1552664730-d307ca884978"],
  ["process/scope.jpg", "1454165804606-c3d57bc86b40"],
  ["process/implement.jpg", "1573164713714-d95e436ab8d6"],
  ["process/handover.jpg", "1521737711867-e3b97375f902"],
  ["services/erp.jpg", "1460925895917-afdab827c52f"],
  ["services/website.jpg", "1498050108023-c4122460b623"],
  ["services/marketing.jpg", "1432888498266-38ffec3eaf0a"],
  ["services/hardware.jpg", "1558494949-ef010cbdcc31"],
  ["services/ai.jpg", "1677442136019-21780ecad995"],
  ["platforms/odoo.jpg", "1519389950473-47ba0277781c"],
  ["platforms/erpnext.jpg", "1517694712202-14dd9538aa97"],
  ["platforms/zoho.jpg", "1600880292089-90a7e086ee0c"],
  ["platforms/dynamics.jpg", "1497366811353-6870744d04b2"],
  ["platforms/sap.jpg", "1486406146926-c627a92ad1ab"],
  ["modules/finance.jpg", "1554224155-6726b3ff858f"],
  ["modules/sales.jpg", "1560472354-b33ff0c44a43"],
  ["modules/crm.jpg", "1573497019940-1c28c88b4f3e"],
  ["modules/inventory.jpg", "1586528116311-ad8dd3c8310d"],
  ["modules/purchasing.jpg", "1578574577315-3d85d87c0e4d"],
  ["modules/manufacturing.jpg", "1581091226825-a6a2a5aee158"],
  ["modules/hr.jpg", "1542744173-8eaa3b0c44aa"],
  ["modules/payroll.jpg", "1579621970563-ebec7560ff3e"],
  ["modules/projects.jpg", "1531403009284-44017170a38f"],
  ["modules/pos.jpg", "1556742049-0cfed4f6a45d"],
  ["modules/helpdesk.jpg", "1596524430615-b46475ddff88"],
  ["modules/quality.jpg", "1581092160562-40aa08e78837"],
  ["modules/maintenance.jpg", "1621905251189-08b45d6a269e"],
  ["modules/assets.jpg", "1560179707-f14e90ef3623"],
  ["modules/ecommerce.jpg", "1563013544-824ae1b704d3"],
  ["modules/reporting.jpg", "1551288049-bebda4e38f71"],
  ["website/responsive.jpg", "1499951360447-b19be8fe80f5"],
  ["website/ui.jpg", "1581291518633-83b4ebd1d83e"],
  ["website/business.jpg", "1542744094-3a31f272c490"],
  ["website/ai-content.jpg", "1664575602554-2087b04935a5"],
  ["website/mobile.jpg", "1511707171634-5f897ff02aa9"],
  ["website/performance.jpg", "1504639725590-34d0984388bd"],
  ["website/seo.jpg", "1432888622747-4eb9a8f2c293"],
  ["marketing/presence.jpg", "1611162617474-5b21e879e113"],
  ["marketing/search.jpg", "1486312338219-ce68d2c6f44d"],
  ["marketing/content.jpg", "1434030216411-0b793f4b4173"],
  ["marketing/campaign.jpg", "1557838923-2985c318be48"],
  ["marketing/acquisition.jpg", "1556742044-3c52d6e88c62"],
  ["marketing/alignment.jpg", "1552581234-26160f608093"],
  ["hardware/cctv.jpg", "1557597774-9d273605dfa9"],
  ["hardware/networking.jpg", "1544197150-b99a5804f08d"],
  ["hardware/hardware.jpg", "1518770660439-4636190af475"],
  ["hardware/elv.jpg", "1486406146926-c627a92ad1ab"],
  ["hardware/automation.jpg", "1558002038-1055907df827"],
  ["hardware/install.jpg", "1581092795360-fd1ca04f0952"],
  ["ai/erp.jpg", "1504384308090-c894fdcc538d"],
  ["ai/cctv.jpg", "1550751827-4bd374c3f58b"],
  ["ai/documents.jpg", "1450101499163-c8848c66ca85"],
  ["ai/assistants.jpg", "1485827404703-89b55fcc595e"],
  ["ai/forecasting.jpg", "1611974789855-9c2a0a7236a3"],
  ["ai/custom.jpg", "1517430816045-df4b7de11d1d"],
];

const root = path.resolve("public/images");
const failed = [];

async function download([file, id]) {
  const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=800&q=72`;
  const dest = path.join(root, file);
  await mkdir(path.dirname(dest), { recursive: true });
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; SiteImageSync/1.0)" },
    redirect: "follow",
  });
  if (!res.ok) {
    failed.push(`${file} ${res.status} ${id}`);
    return;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8000) {
    failed.push(`${file} too-small ${buf.length} ${id}`);
    return;
  }
  await writeFile(dest, buf);
  console.log(`ok ${file} ${(buf.length / 1024).toFixed(0)}kb`);
}

for (const item of images) {
  await download(item);
}

if (failed.length) {
  console.error("\nFAILED:");
  for (const item of failed) console.error(item);
  process.exitCode = 1;
} else {
  console.log(`\nDownloaded ${images.length} images.`);
}
