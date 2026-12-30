import { MetadataRoute } from "next";
import { prisma } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://yuvanika.com";

  const staticPages = [
    "",
    "/offerings",
    "/work",
    "/about",
    "/contact",
    "/estimate",
    "/portal",
    "/privacy",
    "/terms",
    "/services/creative",
    "/services/digital",
    "/services/intelligence",
    "/services/website-design",
    "/services/3d-interactive",
    "/services/ai-video",
    "/services/branding-design",
    "/services/ai-automation",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  let portfolioItems: Array<{ slug: string; createdAt: Date }> = [];
  try {
    portfolioItems = await prisma.portfolioItem.findMany({
      select: { slug: true, createdAt: true },
    });
  } catch {
    // Fallback if DB not ready during build
  }

  const portfolioPages = portfolioItems.map((item) => ({
    url: `${baseUrl}/work/${item.slug}`,
    lastModified: item.createdAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...portfolioPages];
}

