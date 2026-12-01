import type { MetadataRoute } from "next";
import { business, services } from "@/lib/business";
import { guides } from "@/lib/guides";
import { canonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01");

  const corePaths = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/wet-cleaning",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/reviews", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/guides", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.6, changeFrequency: "monthly" as const },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  const servicePaths = services.map((service) => ({
    path: `/services/${service.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  }));

  const guidePaths = guides.map((guide) => ({
    path: `/guides/${guide.slug}`,
    priority: 0.75,
    changeFrequency: "monthly" as const,
  }));

  return [...corePaths, ...servicePaths, ...guidePaths].map((entry) => ({
    url: entry.path === "/" ? `${business.website}/` : canonicalUrl(entry.path),
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
