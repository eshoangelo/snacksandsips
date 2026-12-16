import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/reviews/manage"] },
    sitemap: "https://snacksnsips.com/sitemap.xml",
  };
}
