import type { MetadataRoute } from "next";
import { getNewsGalleryData, getProgramsData } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.sdftrust.org";
  const { programs } = getProgramsData();
  const { news } = getNewsGalleryData();

  const staticRoutes = [
    "",
    "/about",
    "/about/approach",
    "/about/partners",
    "/about/gallery",
    "/news",
    "/resources",
    "/programs",
    "/partner-with-us",
    "/get-involved",
    "/donate",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-18"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const programRoutes = programs.map((prog) => ({
    url: `${baseUrl}/programs/${prog.slug}`,
    lastModified: new Date("2026-12-18"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const newsRoutes = news.map((item) => ({
    url: `${baseUrl}/news/${item.slug}`,
    lastModified: new Date(item.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...programRoutes, ...newsRoutes];
}
