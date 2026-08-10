import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { sitemapRoutes } from "@/config/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map((route) => ({
    url: `${business.canonicalOrigin}${route.path === "/" ? "/" : route.path}`,
    lastModified: new Date(`${route.reviewedOn}T12:00:00-07:00`),
    changeFrequency: route.pageType === "home" ? "monthly" : "yearly",
    priority: route.pageType === "home" ? 1 : route.pageType === "service" || route.pageType === "conversion" ? 0.8 : 0.6,
  }));
}
