import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hesukalogistics.com",
      lastModified: "2026-12-30",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
