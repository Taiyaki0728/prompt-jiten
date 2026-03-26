import type { MetadataRoute } from "next";
import { prompts } from "@/lib/prompts";
import { CATEGORY_META } from "@/lib/types";
import type { Category } from "@/lib/types";

const BASE_URL = "https://prompt-jiten.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date("2026-03-26"),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/category`,
      lastModified: new Date("2026-03-26"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date("2026-03-26"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date("2026-03-26"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = (
    Object.keys(CATEGORY_META) as Category[]
  ).map((slug) => ({
    url: `${BASE_URL}/category/${slug}`,
    lastModified: new Date("2026-03-26"),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const promptPages: MetadataRoute.Sitemap = prompts.map((p) => ({
    url: `${BASE_URL}/prompt/${p.id}`,
    lastModified: new Date("2026-03-26"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...promptPages];
}
