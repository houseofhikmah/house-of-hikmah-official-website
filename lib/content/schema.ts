import { z } from "zod";

export const publicationStatusSchema = z.enum(["draft", "published"]);
export const contentTypeSchema = z.enum(["long-video", "short"]);
export const contentLanguageSchema = z.enum(["bn", "en"]);

const youtubeIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]{11}$/, "Invalid YouTube video ID");

const isoDateSchema = z
  .string()
  .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid date");

const assetPathSchema = z
  .string()
  .regex(/^\/[a-zA-Z0-9/_\-.]+$/, "Asset paths must be local public paths");

export const siteSchema = z.object({
  name: z.string(),
  nameBn: z.string(),
  taglineBn: z.string(),
  missionBn: z.string(),
  language: z.literal("bn"),
  youtubeChannelUrl: z.string().url().nullable(),
  youtubeHandle: z.string().nullable(),
  productionDomain: z.string().url().nullable(),
  featuredVideoSlug: z.string().nullable(),
});

export const seriesSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  titleEn: z.string().optional(),
  overview: z.string(),
  purpose: z.string(),
  status: publicationStatusSchema,
  artwork: assetPathSchema.nullable(),
  youtubePlaylistId: z.string().nullable(),
  order: z.number().int(),
});

export const videoMetadataSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  websiteTitle: z.string().nullable().optional(),
  subtitle: z.string().nullable(),
  language: contentLanguageSchema,
  series: z.string().nullable(),
  episode: z.number().int().nullable(),
  type: contentTypeSchema,
  youtubeId: youtubeIdSchema.nullable(),
  durationSeconds: z.number().int().positive().nullable(),
  publishedAt: isoDateSchema.nullable(),
  status: publicationStatusSchema,
  featured: z.boolean(),
  thumbnail: assetPathSchema.nullable(),
  heroImage: assetPathSchema.nullable(),
  tags: z.array(z.string()),
  relatedShorts: z.array(z.string()),
  relatedVideos: z.array(z.string()).optional(),
  relatedArticles: z.array(z.string()).optional(),
});

export const shortMetadataSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  websiteTitle: z.string().nullable().optional(),
  language: contentLanguageSchema,
  series: z.string().nullable(),
  relatedVideo: z.string().nullable(),
  youtubeId: youtubeIdSchema.nullable(),
  durationSeconds: z.number().int().positive().nullable(),
  publishedAt: isoDateSchema.nullable(),
  status: publicationStatusSchema,
  thumbnail: assetPathSchema.nullable(),
  tags: z.array(z.string()),
});

export const articleMetadataSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  kind: z.enum([
    "article",
    "summary",
    "research-note",
    "transcript",
    "reference",
    "history",
  ]),
  language: z.literal("bn"),
  status: publicationStatusSchema,
  publishedAt: isoDateSchema.nullable(),
  revisedAt: isoDateSchema.nullable(),
  relatedVideos: z.array(z.string()),
  sources: z.array(z.string()),
});

export const studioMetadataSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  category: z.enum([
    "research",
    "script",
    "visual-design",
    "storyboard",
    "animation",
    "remotion",
    "audio",
    "editorial",
  ]),
  status: publicationStatusSchema,
  publishedAt: isoDateSchema.nullable(),
  cover: assetPathSchema.nullable(),
  relatedVideos: z.array(z.string()),
});

export const creditsSchema = z.object({
  productionId: z.string().optional(),
  contentType: z.string().optional(),
  series: z.string().optional(),
  primarySources: z.array(z.string()).optional(),
  originalContributions: z.array(z.string()).optional(),
  productionTools: z.array(z.string()).optional(),
  aiAssistance: z.string().optional(),
  humanInvolvement: z.string().optional(),
  publication: z.string().optional(),
  contributors: z.array(z.string()).optional(),
});

export type SiteConfig = z.infer<typeof siteSchema>;
export type Series = z.infer<typeof seriesSchema>;
export type VideoMetadata = z.infer<typeof videoMetadataSchema>;
export type ShortMetadata = z.infer<typeof shortMetadataSchema>;
export type ArticleMetadata = z.infer<typeof articleMetadataSchema>;
export type StudioMetadata = z.infer<typeof studioMetadataSchema>;
export type Credits = z.infer<typeof creditsSchema>;

export type VideoRecord = VideoMetadata & {
  overview?: string;
  research?: string;
  creativeNotes?: string;
  production?: string;
  credits?: Credits;
};

export type ShortRecord = ShortMetadata & {
  overview?: string;
};

export type ArticleRecord = ArticleMetadata & {
  body: string;
};

export type StudioRecord = StudioMetadata & {
  body: string;
};
