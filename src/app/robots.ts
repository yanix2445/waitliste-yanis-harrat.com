import type { MetadataRoute } from "next";
import { SITE_IDENTITY } from "@/brand/site-identity";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/signup/"],
    },
    sitemap: `${SITE_IDENTITY.waitlistUrl}/sitemap.xml`,
    host: SITE_IDENTITY.waitlistUrl,
  };
}
