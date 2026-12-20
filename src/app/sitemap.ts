import type { MetadataRoute } from "next";
import { datesForRoute } from "@/content/dates";
import { sitemapRoutes } from "@/content/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map((route) => ({
    url: route.canonical,
    lastModified: new Date(datesForRoute(route.route).modifiedAt),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
