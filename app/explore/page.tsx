import { ExploreClient } from "@/components/explore/ExploreClient";
import {
  getPublishedSeries,
  getPublishedShorts,
  getPublishedVideos,
} from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "ভিডিও খুঁজুন",
  description: "House of Hikmah-এর প্রকাশিত ভিডিও ও Shorts খুঁজে দেখুন।",
  path: "/explore/",
});

export default function ExplorePage() {
  const series = getPublishedSeries();
  const seriesTitle = Object.fromEntries(series.map((item) => [item.slug, item.title]));
  const items = [
    ...getPublishedVideos().map((video) => ({
      slug: video.slug,
      title: video.title,
      series: video.series,
      seriesTitle: video.series ? seriesTitle[video.series] ?? null : null,
      type: "long-video" as const,
      thumbnail: video.thumbnail,
      durationSeconds: video.durationSeconds,
      publishedAt: video.publishedAt,
      tags: video.tags,
      overview: video.overview,
    })),
    ...getPublishedShorts().map((short) => ({
      slug: short.slug,
      title: short.title,
      series: short.series,
      seriesTitle: short.series ? seriesTitle[short.series] ?? null : null,
      type: "short" as const,
      thumbnail: short.thumbnail,
      durationSeconds: short.durationSeconds,
      publishedAt: short.publishedAt,
      tags: short.tags,
      overview: short.overview,
    })),
  ];

  return (
    <div className="wrap-wide py-12">
      <h1 className="display text-4xl">ভিডিও খুঁজুন</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">
        শিরোনাম, বিষয় বা সিরিজ দিয়ে প্রকাশিত কাজ খুঁজে নিন।
      </p>
      <div className="mt-8">
        <ExploreClient
          items={items}
          seriesOptions={series.map((item) => ({ slug: item.slug, title: item.title }))}
        />
      </div>
    </div>
  );
}
