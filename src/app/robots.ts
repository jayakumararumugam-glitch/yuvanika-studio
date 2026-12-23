import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://yuvanika.com";

  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/offerings",
        "/work",
        "/services",
        "/about",
        "/contact",
        "/estimate",
        "/privacy",
        "/terms",
      ],
      disallow: [
        "/admin",
        "/api/admin",
        "/portal",
        "/api/projects",
        "/api/quotes",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
