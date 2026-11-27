import type { MetadataRoute } from "next";
import { SITE_IDENTITY } from "@/brand/site-identity";

const LAST_CONTENT_UPDATE = new Date("2026-11-28T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_IDENTITY.waitlistUrl,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_IDENTITY.waitlistUrl}/opengraph-image`],
    },
  ];
}
