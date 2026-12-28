import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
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
