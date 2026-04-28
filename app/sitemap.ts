import { getAllSlugs } from "@/data";
import { absoluteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const modified = new Date();
  const slugs = getAllSlugs();

  return [
    {
      url: absoluteUrl("/"),
      lastModified: modified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...slugs.map((slug) => ({
      url: absoluteUrl(`/projects/${slug}`),
      lastModified: modified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
