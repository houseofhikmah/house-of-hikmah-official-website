import { ExploreClient } from "@/components/explore/ExploreClient";
import {
  getPublishedSeries,
  getPublishedShorts,
  getPublishedVideos,
} from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "ভিডিও খুঁজুন",
  description: "House of Hikmah-এর প্রকাশিত ভিডিও ও ছোট শিক্ষামূলক ভিডিও খুঁজে দেখুন।",
  path: "/explore/",
});

export default function ExplorePage() {
  const series = getPublishedSeries();
  const seriesTitle = Object.fromEntries(series.map((item) => [item.slug, item.title]));
  const items = [
    ...getPublishedVideos().map((video) => ({
      slug: video.slug,
      title: video.title,
      websiteTitle: video.websiteTitle,
      language: video.language,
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
      websiteTitle: short.websiteTitle,
      language: short.language,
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
    <div className="wrap-wide pb-16">
      <div className="page-intro">
        <h1 className="display">ভিডিও খুঁজুন</h1>
        <p className="page-lead">শিরোনাম, বিষয় বা সিরিজ দিয়ে আপনার পছন্দের ভিডিও খুঁজে নিন।</p>
      </div>
      <ExploreClient
        items={items}
        seriesOptions={series.map((item) => ({ slug: item.slug, title: item.title }))}
      />
    </div>
  );
}
