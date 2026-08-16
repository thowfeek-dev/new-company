import type { MetadataRoute } from "next";
import { siteConfig, visibleNavLinks } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return visibleNavLinks.map((link) => ({
    url: `${siteConfig.url}${link.href === "/" ? "" : link.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: link.href === "/" ? 1 : 0.8,
  }));
}
