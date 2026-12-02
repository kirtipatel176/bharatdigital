import type { MetadataRoute } from "next";
import { STATES_AND_UTS } from "@/data/states";
import { GOVERNMENT_SCHEMES } from "@/data/schemes";
import { NEWS_ITEMS } from "@/data/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bharat-digital.example";

  const staticRoutes = [
    "",
    "/about",
    "/government",
    "/directory",
    "/states",
    "/schemes",
    "/citizen-services",
    "/development",
    "/culture",
    "/world",
    "/news",
    "/search",
    "/accessibility",
    "/privacy",
    "/terms",
    "/sitemap-page",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const stateRoutes = STATES_AND_UTS.map((st) => ({
    url: `${baseUrl}/states/${st.slug}`,
    lastModified: new Date(),
  }));

  const schemeRoutes = GOVERNMENT_SCHEMES.map((s) => ({
    url: `${baseUrl}/schemes/${s.slug}`,
    lastModified: new Date(),
  }));

  const newsRoutes = NEWS_ITEMS.map((n) => ({
    url: `${baseUrl}/news/${n.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...stateRoutes, ...schemeRoutes, ...newsRoutes];
}
