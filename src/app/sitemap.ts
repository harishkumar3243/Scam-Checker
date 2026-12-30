import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://scamchecker.vercel.app";
  const routes = [
    "",
    "/scan",
    "/awareness",
    "/safety-guide",
    "/about",
    "/privacy",
    "/contribute",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-12-21",
    changeFrequency: route === "" || route === "/scan" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/scan" ? 0.9 : 0.7,
  }));
}
