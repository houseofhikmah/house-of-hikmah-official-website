import Link from "next/link";
import { MediaCard } from "@/components/media/MediaCard";
import { MediaRail, RailItem } from "@/components/media/MediaRail";
import { MediaStill } from "@/components/media/MediaStill";
import { JsonLd } from "@/components/editorial/JsonLd";
import {
  getArticles,
  getFeaturedVideo,
  getPublishedSeries,
  getPublishedShorts,
  getPublishedVideos,
  getSite,
  getStudioEntries,
  videosForSeries,
} from "@/lib/content/load";
import { displayTitle, formatDateBn, formatDuration } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "হাউস অব হিকমাহ",
  description:
    "House of Hikmah-এর প্রকাশিত শিক্ষামূলক ভিডিও, সিরিজ ও পাঠনোটি।",
  path: "/",
});

export default function HomePage() {
  const site = getSite();
  const featured = getFeaturedVideo();
  const videos = getPublishedVideos();
  const latest = featured
    ? videos.filter((video) => video.slug !== featured.slug)
    : videos;
  const shorts = getPublishedShorts();
  const series = getPublishedSeries();
  const articles = getArticles();
  const studio = getStudioEntries();
  const featuredStill = featured?.thumbnail ?? featured?.heroImage ?? null;
  const featuredSeries = featured?.series
    ? series.find((item) => item.slug === featured.series)
    : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          inLanguage: "bn",
          description: site.missionBn,
        }}
      />
      {featured ? (
        <section className="hero-stage">
          <div className="wrap-wide hero-grid">
            <div className="hero-copy">
              {featuredSeries ? <p className="hero-series">{featuredSeries.title}</p> : null}
              <h1 className="display hero-title">{displayTitle(featured.title)}</h1>
              {featured.subtitle ? <p className="hero-subtitle">{featured.subtitle}</p> : null}
              {featured.overview ? (
                <p className="hero-overview">{featured.overview.split("\n").find(Boolean)}</p>
              ) : null}
              <div className="hero-actions">
                <Link href={`/watch/${featured.slug}/`} className="btn btn-primary">
                  এখন দেখুন
                </Link>
                <Link href={`/watch/${featured.slug}/#details`} className="btn btn-ghost">
                  পর্বের বিবরণ
                </Link>
              </div>
            </div>
            {featuredStill ? (
              <Link href={`/watch/${featured.slug}/`} className="hero-still-link">
                <MediaStill
                  src={featuredStill}
                  alt={displayTitle(featured.title)}
                  priority
                />
              </Link>
            ) : null}
          </div>
        </section>
      ) : (
        <section className="wrap py-24">
          <h1 className="display text-5xl">{site.nameBn}</h1>
          <p className="mt-4 max-w-xl text-[var(--text-secondary)]">{site.missionBn}</p>
        </section>
      )}

      {latest.length ? (
        <MediaRail title="সর্বশেষ প্রকাশনা">
          {latest.map((video) => (
            <RailItem key={video.slug}>
              <MediaCard
                href={`/watch/${video.slug}/`}
                title={video.title}
                image={video.thumbnail}
                durationSeconds={video.durationSeconds}
                meta={formatDateBn(video.publishedAt)}
              />
            </RailItem>
          ))}
        </MediaRail>
      ) : null}

      {series.map((item) => {
        const items = videosForSeries(item.slug);
        if (!items.length) return null;
        if (items.length === 1) {
          const video = items[0];
          const lead = video.overview?.split("\n").find(Boolean);
          return (
            <section key={item.slug} className="rail-section">
              <div className="wrap-wide">
                <h2 className="display rail-title">{item.title}</h2>
                <Link href={`/watch/${video.slug}/`} className="series-feature">
                  {video.thumbnail ? <MediaStill src={video.thumbnail} alt="" /> : null}
                  <div>
                    <h3 className="display series-feature-title">{displayTitle(video.title)}</h3>
                    {video.subtitle ? <p className="series-feature-subtitle">{video.subtitle}</p> : null}
                    {lead ? <p className="series-feature-lead">{lead}</p> : null}
                    <p className="series-feature-meta">
                      {formatDateBn(video.publishedAt)}
                      {video.durationSeconds ? (
                        <span>{formatDuration(video.durationSeconds)}</span>
                      ) : null}
                    </p>
                  </div>
                </Link>
              </div>
            </section>
          );
        }
        return (
          <MediaRail key={item.slug} title={item.title}>
            {items.map((video) => (
              <RailItem key={video.slug}>
                <MediaCard
                  href={`/watch/${video.slug}/`}
                  title={video.title}
                  image={video.thumbnail}
                  durationSeconds={video.durationSeconds}
                />
              </RailItem>
            ))}
          </MediaRail>
        );
      })}

      {shorts.length ? (
        <MediaRail title="সংক্ষিপ্ত শিক্ষা" portrait>
          {shorts.map((short) => (
            <RailItem key={short.slug} portrait>
              <MediaCard
                href={`/watch/${short.slug}/`}
                title={short.title}
                image={short.thumbnail}
                durationSeconds={short.durationSeconds}
                portrait
              />
            </RailItem>
          ))}
        </MediaRail>
      ) : null}

      {articles[0] ? (
        <section className="paper section">
          <div className="wrap editorial-feature">
            <div className="editorial-lead">
              <h2 className="display">{articles[0].title}</h2>
              <p>{articles[0].summary}</p>
              <Link href={`/library/${articles[0].slug}/`} className="btn btn-primary mt-8">
                নোটটি পড়ুন
              </Link>
            </div>
            <div className="editorial-more">
              {articles.slice(1).map((article) => (
                <Link key={article.slug} href={`/library/${article.slug}/`}>
                  <p className="display text-2xl">{article.title}</p>
                  <p className="mt-2 text-[var(--text-on-paper-muted)]">{article.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {studio.length ? (
        <section className="section">
          <div className="wrap-wide">
            <h2 className="display rail-title">আমাদের স্টুডিওর ভেতর</h2>
            <div className="studio-home mt-8">
              {studio.map((entry, index) => (
                <Link
                  key={entry.slug}
                  href={`/studio/${entry.slug}/`}
                  className={index === 0 ? "studio-feature" : "studio-side"}
                >
                  {entry.cover ? (
                    <MediaStill src={entry.cover} alt="" />
                  ) : null}
                  <h3 className="display mt-4 text-2xl">{entry.title}</h3>
                  <p className="mt-2 text-[var(--text-secondary)]">{entry.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
