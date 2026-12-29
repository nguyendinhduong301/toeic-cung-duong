import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const routes = [
    "",
    "/login",
    "/register",
    "/dashboard",
    "/dictation",
    "/vocabulary",
    "/flashcards",
    "/listening",
    "/reading",
    "/grammar",
    "/mini-test",
    "/full-test",
    "/tutor",
    "/dictionary",
    "/roadmap",
    "/study-space",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "daily",
    priority: route === "" ? 1 : 0.7,
  }));
}
