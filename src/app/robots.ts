import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/account", "/checkout"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
