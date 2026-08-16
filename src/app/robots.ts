import type { MetadataRoute } from "next";
import { navLinks, siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const disallowed = navLinks.filter((link) => !link.enabled && link.href !== "/").map((link) => link.href);

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      ...(disallowed.length > 0 ? { disallow: disallowed } : {}),
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
