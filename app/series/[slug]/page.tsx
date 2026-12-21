import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { MediaCard } from "@/components/media/MediaCard";
import { MediaStill } from "@/components/media/MediaStill";
import { isLetterboxedShortArtwork } from "@/lib/artwork";
import {
  getArticles,
  getPublishedSeries,
  getPublishedShorts,
  getSeries,
  getStudioEntries,
  shortsForSeries,
  videosForSeries,
} from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return getPublishedSeries().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const series = getSeries(slug);
  if (!series) return {};
  return pageMetadata({
    title: series.title,
    description: series.overview,
    path: `/series/${series.slug}/`,
    image: series.artwork,
  });
}

export default async function SeriesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const series = getSeries(slug);
  if (!series) notFound();

  const videos = videosForSeries(series.slug);
  const shorts = shortsForSeries(series.slug);
  const letterboxed = isLetterboxedShortArtwork(
    series.artwork,
    getPublishedShorts().map((item) => item.thumbnail),
  );
  const articles = getArticles().filter((article) =>
    article.relatedVideos.some((videoSlug) => videos.some((video) => video.slug === videoSlug)),
  );
  const studio = getStudioEntries().filter((entry) =>
    entry.relatedVideos.some((videoSlug) => videos.some((video) => video.slug === videoSlug)),
  );

  return (
    <div>
      <section className="hero-stage">
        <div
          className={`wrap-wide series-hero ${letterboxed ? "series-hero-portrait" : ""}`}
        >
          {letterboxed && series.artwork ? (
            <MediaStill
              src={series.artwork}
              alt=""
              portrait
              letterboxed
              priority
            />
          ) : null}
          <div className="max-w-xl">
            <Breadcrumbs items={[{ href: "/series/", label: "সিরিজ" }, { label: series.title }]} />
            <h1 className="display mt-4 text-[clamp(2.2rem,5vw,3.6rem)]">{series.title}</h1>
            <p className="mt-4 text-lg text-[var(--text-secondary)]">{series.overview}</p>
          </div>
          {!letterboxed && series.artwork ? (
            <MediaStill src={series.artwork} alt="" priority />
          ) : null}
        </div>
      </section>

      <section className="wrap-wide py-12">
        <h2 className="display text-3xl">এই সিরিজে যা জানা যায়</h2>
        <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">{series.purpose}</p>
      </section>

      {videos.length ? (
        <section className="wrap-wide pb-12">
          <h2 className="display text-3xl">এই সিরিজের ভিডিও</h2>
          <div className="media-grid media-grid-landscape mt-6">
            {videos.map((video) => (
              <MediaCard
                key={video.slug}
                href={`/watch/${video.slug}/`}
                title={video.title}
                websiteTitle={video.websiteTitle}
                image={video.thumbnail}
                durationSeconds={video.durationSeconds}
              />
            ))}
          </div>
        </section>
      ) : null}

      {shorts.length ? (
        <section className="wrap-wide pb-12">
          <h2 className="display text-3xl">
            {videos.length ? "সম্পর্কিত ছোট ভিডিও" : "ছোট ভিডিও"}
          </h2>
          <div className="media-grid media-grid-portrait mt-6">
            {shorts.map((short) => (
              <MediaCard
                key={short.slug}
                href={`/watch/${short.slug}/`}
                title={short.title}
                websiteTitle={short.websiteTitle}
                image={short.thumbnail}
                portrait
              />
            ))}
          </div>
        </section>
      ) : null}

      {!videos.length ? (
        <section className="wrap-wide pb-12">
          <p className="max-w-xl text-[var(--text-secondary)]">
            {shorts.length
              ? "এই সিরিজে এখনো কোনো বড় ভিডিও প্রকাশিত হয়নি।"
              : "এই সিরিজে এখনো কোনো ভিডিও নেই।"}
          </p>
        </section>
      ) : null}

      {articles.length ? (
        <section className="paper py-12">
          <div className="wrap">
            <h2 className="display text-3xl">আরও পড়ুন</h2>
            <ul className="mt-6 space-y-4">
              {articles.map((article) => (
                <li key={article.slug}>
                  <a href={`/library/${article.slug}/`} className="display text-2xl">
                    {article.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {studio.length ? (
        <section className="wrap py-12">
          <h2 className="display text-3xl">নির্মাণের নেপথ্যে</h2>
          <ul className="mt-6 space-y-3">
            {studio.map((entry) => (
              <li key={entry.slug}>
                <a href={`/studio/${entry.slug}/`}>{entry.title}</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
