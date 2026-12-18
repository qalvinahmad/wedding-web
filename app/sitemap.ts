import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://weddin.my.id/", changeFrequency: "monthly", priority: 1 }];
}
