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
} from "../content/schema";
import { contentRoot, publicAssetExists, readOptionalMarkdown } from "../content/markdown";

export type ValidationIssue = { level: "error" | "warning"; message: string };

function readJson(file: string) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function listDirs(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

export function validateContent(): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const root = contentRoot();
  const includeDrafts = process.env.HOH_INCLUDE_DRAFTS === "1";

  const site = siteSchema.safeParse(readJson(path.join(root, "site.json")));
  if (!site.success) {
    issues.push({ level: "error", message: `site.json: ${site.error.message}` });
  }

  const seriesIds = new Set<string>();
  const seriesSlugs = new Set<string>();
  const seriesDir = path.join(root, "series");
  for (const file of fs.readdirSync(seriesDir).filter((name) => name.endsWith(".json"))) {
    const parsed = seriesSchema.safeParse(readJson(path.join(seriesDir, file)));
    if (!parsed.success) {
      issues.push({ level: "error", message: `${file}: ${parsed.error.message}` });
      continue;
    }
    if (seriesIds.has(parsed.data.id) || seriesSlugs.has(parsed.data.slug)) {
      issues.push({ level: "error", message: `Duplicate series ${parsed.data.slug}` });
    }
    seriesIds.add(parsed.data.id);
    seriesSlugs.add(parsed.data.slug);
    if (!publicAssetExists(parsed.data.artwork)) {
      issues.push({
        level: "error",
        message: `Missing series artwork ${parsed.data.artwork}`,
      });
    }
  }

  const videoIds = new Set<string>();
  const videoSlugs = new Set<string>();
  const publishedVideoSlugs = new Set<string>();
  for (const slug of listDirs(path.join(root, "videos"))) {
    const metaPath = path.join(root, "videos", slug, "metadata.json");
    if (!fs.existsSync(metaPath)) {
      issues.push({ level: "error", message: `Missing metadata for video ${slug}` });
      continue;
    }
    const parsed = videoMetadataSchema.safeParse(readJson(metaPath));
    if (!parsed.success) {
      issues.push({ level: "error", message: `${slug}: ${parsed.error.message}` });
      continue;
    }
    const video = parsed.data;
    if (video.slug !== slug) {
      issues.push({ level: "error", message: `Video folder ${slug} != slug ${video.slug}` });
    }
    if (videoIds.has(video.id) || videoSlugs.has(video.slug)) {
      issues.push({ level: "error", message: `Duplicate video ${video.slug}` });
    }
    videoIds.add(video.id);
    videoSlugs.add(video.slug);
    if (video.series && !seriesSlugs.has(video.series)) {
      issues.push({ level: "error", message: `${slug} references unknown series ${video.series}` });
    }
    if (!publicAssetExists(video.thumbnail) || !publicAssetExists(video.heroImage)) {
      issues.push({ level: "error", message: `${slug} is missing a thumbnail asset` });
    }
    if (video.status === "published") {
      publishedVideoSlugs.add(video.slug);
      if (!video.youtubeId || !video.publishedAt || !video.thumbnail) {
        issues.push({
          level: "error",
          message: `Published video ${slug} is missing youtubeId, publishedAt, or thumbnail`,
        });
      }
      if (!readOptionalMarkdown(path.join(root, "videos", slug, "overview.md"))) {
        issues.push({
          level: "error",
          message: `Published video ${slug} needs overview.md`,
        });
      }
    }
    const creditsPath = path.join(root, "videos", slug, "credits.json");
    if (fs.existsSync(creditsPath)) {
      const credits = creditsSchema.safeParse(readJson(creditsPath));
      if (!credits.success) {
        issues.push({ level: "error", message: `${slug} credits.json: ${credits.error.message}` });
      }
    }
  }

  const shortSlugs = new Set<string>();
  for (const slug of listDirs(path.join(root, "shorts"))) {
    const parsed = shortMetadataSchema.safeParse(
      readJson(path.join(root, "shorts", slug, "metadata.json")),
    );
    if (!parsed.success) {
      issues.push({ level: "error", message: `short ${slug}: ${parsed.error.message}` });
      continue;
    }
    const short = parsed.data;
    if (shortSlugs.has(short.slug) || videoSlugs.has(short.slug)) {
      issues.push({ level: "error", message: `Duplicate short slug ${short.slug}` });
    }
    shortSlugs.add(short.slug);
    if (short.series && !seriesSlugs.has(short.series)) {
      issues.push({ level: "error", message: `short ${slug} unknown series` });
    }
    if (short.relatedVideo && !videoSlugs.has(short.relatedVideo)) {
      issues.push({
        level: "error",
        message: `short ${slug} relatedVideo ${short.relatedVideo} missing`,
      });
    }
    if (!publicAssetExists(short.thumbnail)) {
      issues.push({ level: "error", message: `short ${slug} missing thumbnail` });
    }
    if (short.status === "published" && (!short.youtubeId || !short.publishedAt)) {
      issues.push({ level: "error", message: `published short ${slug} incomplete` });
    }
  }

  for (const slug of listDirs(path.join(root, "videos"))) {
    const meta = videoMetadataSchema.parse(
      readJson(path.join(root, "videos", slug, "metadata.json")),
    );
    for (const related of meta.relatedShorts) {
      if (!shortSlugs.has(related)) {
        issues.push({
          level: "error",
          message: `${slug} related short ${related} missing`,
        });
      }
    }
  }

  for (const slug of listDirs(path.join(root, "articles"))) {
    const parsed = articleMetadataSchema.safeParse(
      readJson(path.join(root, "articles", slug, "metadata.json")),
    );
    if (!parsed.success) {
      issues.push({ level: "error", message: `article ${slug}: ${parsed.error.message}` });
      continue;
    }
    if (!fs.existsSync(path.join(root, "articles", slug, "article.md"))) {
      issues.push({ level: "error", message: `article ${slug} missing article.md` });
    }
    for (const related of parsed.data.relatedVideos) {
      if (!videoSlugs.has(related)) {
        issues.push({
          level: "error",
          message: `article ${slug} related video ${related} missing`,
        });
      }
    }
  }

  for (const slug of listDirs(path.join(root, "studio"))) {
    const parsed = studioMetadataSchema.safeParse(
      readJson(path.join(root, "studio", slug, "metadata.json")),
    );
    if (!parsed.success) {
      issues.push({ level: "error", message: `studio ${slug}: ${parsed.error.message}` });
      continue;
    }
    if (!publicAssetExists(parsed.data.cover)) {
      issues.push({ level: "error", message: `studio ${slug} missing cover` });
    }
  }

  if (!includeDrafts) {
    // Draft exclusion is enforced by the loader; validation only reports integrity.
  }

  return issues;
}

export function assertValidContent() {
  const issues = validateContent();
  const errors = issues.filter((issue) => issue.level === "error");
  if (errors.length) {
    throw new Error(errors.map((issue) => issue.message).join("\n"));
  }
  return issues;
}
