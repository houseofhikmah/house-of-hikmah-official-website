import type { MetadataRoute } from "next";
import {
  getArticles,
  getPublishedSeries,
  getPublishedShorts,
  getPublishedVideos,
  getSite,
  getStudioEntries,
} from "@/lib/content/load";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSite();
  if (!site.productionDomain) return [];
  const base = site.productionDomain;
  const paths = [
    "/",
    "/explore/",
    "/series/",
    "/shorts/",
    "/library/",
    "/studio/",
    "/our-process/",
    "/editorial-standards/",
    "/corrections/",
    "/about/",
    "/privacy/",
    ...getPublishedSeries().map((item) => `/series/${item.slug}/`),
    ...getPublishedVideos().map((item) => `/watch/${item.slug}/`),
    ...getPublishedShorts().map((item) => `/watch/${item.slug}/`),
    ...getArticles().map((item) => `/library/${item.slug}/`),
    ...getStudioEntries().map((item) => `/studio/${item.slug}/`),
  ];

  return paths.map((path) => ({
    url: new URL(path, base).toString(),
  }));
}
