import fs from "node:fs";
import path from "node:path";
import {
  articleMetadataSchema,
  creditsSchema,
  seriesSchema,
  shortMetadataSchema,
  siteSchema,
  studioMetadataSchema,
  videoMetadataSchema,
  type ArticleRecord,
  type Series,
  type ShortRecord,
  type SiteConfig,
  type StudioRecord,
  type VideoRecord,
} from "./schema";
import { contentRoot, readOptionalMarkdown } from "./markdown";
import { assertValidContent } from "../validation/validate";

let cache:
  | {
      site: SiteConfig;
      series: Series[];
      videos: VideoRecord[];
      shorts: ShortRecord[];
      articles: ArticleRecord[];
      studio: StudioRecord[];
    }
  | undefined;

function includeDrafts() {
  return process.env.HOH_INCLUDE_DRAFTS === "1";
}

function isVisible(status: "draft" | "published") {
  return status === "published" || includeDrafts();
}

function listDirs(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function readJson(file: string) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function loadContent() {
  if (cache) return cache;
  assertValidContent();
  const root = contentRoot();
  const site = siteSchema.parse(readJson(path.join(root, "site.json")));

  const series = fs
    .readdirSync(path.join(root, "series"))
    .filter((file) => file.endsWith(".json"))
    .map((file) => seriesSchema.parse(readJson(path.join(root, "series", file))))
    .filter((item) => isVisible(item.status))
    .sort((a, b) => a.order - b.order);

  const videos: VideoRecord[] = listDirs(path.join(root, "videos"))
    .map((slug) => {
      const dir = path.join(root, "videos", slug);
      const metadata = videoMetadataSchema.parse(readJson(path.join(dir, "metadata.json")));
      const creditsPath = path.join(dir, "credits.json");
      return {
        ...metadata,
        overview: readOptionalMarkdown(path.join(dir, "overview.md")),
        research: readOptionalMarkdown(path.join(dir, "research.md")),
        creativeNotes: readOptionalMarkdown(path.join(dir, "creative-notes.md")),
        production: readOptionalMarkdown(path.join(dir, "production.md")),
        credits: fs.existsSync(creditsPath)
          ? creditsSchema.parse(readJson(creditsPath))
          : undefined,
      };
    })
    .filter((item) => isVisible(item.status))
    .sort((a, b) => Date.parse(b.publishedAt ?? "0") - Date.parse(a.publishedAt ?? "0"));

  const shorts: ShortRecord[] = listDirs(path.join(root, "shorts"))
    .map((slug) => {
      const dir = path.join(root, "shorts", slug);
      return {
        ...shortMetadataSchema.parse(readJson(path.join(dir, "metadata.json"))),
        overview: readOptionalMarkdown(path.join(dir, "overview.md")),
      };
    })
    .filter((item) => isVisible(item.status))
    .sort((a, b) => Date.parse(b.publishedAt ?? "0") - Date.parse(a.publishedAt ?? "0"));

  const articles: ArticleRecord[] = listDirs(path.join(root, "articles"))
    .map((slug) => {
      const dir = path.join(root, "articles", slug);
      return {
        ...articleMetadataSchema.parse(readJson(path.join(dir, "metadata.json"))),
        body: readOptionalMarkdown(path.join(dir, "article.md")) ?? "",
      };
    })
    .filter((item) => isVisible(item.status))
    .sort((a, b) => Date.parse(b.publishedAt ?? "0") - Date.parse(a.publishedAt ?? "0"));

  const studio: StudioRecord[] = listDirs(path.join(root, "studio"))
    .map((slug) => {
      const dir = path.join(root, "studio", slug);
      return {
        ...studioMetadataSchema.parse(readJson(path.join(dir, "metadata.json"))),
        body: readOptionalMarkdown(path.join(dir, "article.md")) ?? "",
      };
    })
    .filter((item) => isVisible(item.status))
    .sort((a, b) => Date.parse(b.publishedAt ?? "0") - Date.parse(a.publishedAt ?? "0"));

  cache = { site, series, videos, shorts, articles, studio };
  return cache;
}

export function getSite() {
  return loadContent().site;
}

export function getPublishedSeries() {
  return loadContent().series;
}

export function getSeries(slug: string) {
  return loadContent().series.find((item) => item.slug === slug);
}

export function getPublishedVideos() {
  return loadContent().videos.filter((item) => item.type === "long-video");
}

export function getVideo(slug: string) {
  return loadContent().videos.find((item) => item.slug === slug);
}

export function getShort(slug: string) {
  return loadContent().shorts.find((item) => item.slug === slug);
}

export function getWatchable(slug: string) {
  return getVideo(slug) ?? getShort(slug);
}

export function getPublishedShorts() {
  return loadContent().shorts;
}

export function getArticles() {
  return loadContent().articles;
}

export function getArticle(slug: string) {
  return loadContent().articles.find((item) => item.slug === slug);
}

export function getStudioEntries() {
  return loadContent().studio;
}

export function getStudioEntry(slug: string) {
  return loadContent().studio.find((item) => item.slug === slug);
}

export function getFeaturedVideo() {
  const { site, videos } = loadContent();
  return (
    videos.find((item) => item.slug === site.featuredVideoSlug) ??
    videos.find((item) => item.featured) ??
    videos[0]
  );
}

export function videosForSeries(seriesSlug: string) {
  return getPublishedVideos().filter((item) => item.series === seriesSlug);
}

export function shortsForSeries(seriesSlug: string) {
  return getPublishedShorts().filter((item) => item.series === seriesSlug);
}

export function readPolicy(name: string) {
  return readOptionalMarkdown(path.join(contentRoot(), "policies", `${name}.md`)) ?? "";
}
