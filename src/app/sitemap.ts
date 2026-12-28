import type { MetadataRoute } from "next";

import { absoluteUrl, brand } from "@/config/brand";
import { agents } from "@/content/agents";
import { industries } from "@/content/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = brand.contentUpdated;
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/recovery", priority: 0.9, changeFrequency: "monthly" },
    { path: "/task-audit", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intake", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  return [
    ...pages.map((page) => ({
      url: absoluteUrl(page.path),
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...agents.map((agent) => ({
      url: absoluteUrl(`/agents/${agent.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...industries.map((industry) => ({
      url: absoluteUrl(`/industries/${industry.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
