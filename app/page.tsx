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
import { formatDateBn, formatDuration, languageLabel, siteTitle } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "হাউস অব হিকমাহ",
  description:
    "কুরআনের গল্প, সহিহ হাদিসের শিক্ষা, ইসলামের ইতিহাস এবং জীবনের গুরুত্বপূর্ণ প্রশ্নগুলোকে সহজ ভাষায় জানার একটি ছোট্ট উদ্যোগ।",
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
  const featuredTitle = featured
    ? siteTitle(featured.title, featured.websiteTitle)
    : null;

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
              <p className="hero-series">{site.taglineBn}</p>
              <h1 className="display hero-title">{featuredTitle}</h1>
              {featured.overview ? (
                <p className="hero-overview">{featured.overview.split("\n").find(Boolean)}</p>
              ) : null}
              <div className="hero-actions">
                <Link href={`/watch/${featured.slug}/`} className="btn btn-primary">
                  ভিডিওটি দেখুন
                </Link>
                <Link href={`/watch/${featured.slug}/#details`} className="btn btn-ghost">
                  বিস্তারিত জানুন
                </Link>
              </div>
            </div>
            {featuredStill ? (
              <Link href={`/watch/${featured.slug}/`} className="hero-still-link">
                <MediaStill
                  src={featuredStill}
                  alt={featuredTitle ?? ""}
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
        <MediaRail title="নতুন যা এসেছে">
          {latest.map((video) => (
            <RailItem key={video.slug}>
              <MediaCard
                href={`/watch/${video.slug}/`}
                title={video.title}
                websiteTitle={video.websiteTitle}
                image={video.thumbnail}
                durationSeconds={video.durationSeconds}
                meta={[languageLabel(video.language), formatDateBn(video.publishedAt)]
                  .filter(Boolean)
                  .join(" · ")}
              />
            </RailItem>
          ))}
        </MediaRail>
      ) : null}

      {series.length ? (
        <section className="rail-section">
          <div className="wrap-wide">
            <h2 className="display rail-title">একটি গল্প, অনেকগুলো শিক্ষা</h2>
            <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">
              আমাদের ধারাবাহিক আয়োজনগুলোতে একেকটি বিষয়কে একটু একটু করে গভীরভাবে জানার চেষ্টা করি।
            </p>
          </div>
        </section>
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
                    <h3 className="display series-feature-title">
                      {siteTitle(video.title, video.websiteTitle)}
                    </h3>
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
                  websiteTitle={video.websiteTitle}
                  image={video.thumbnail}
                  durationSeconds={video.durationSeconds}
                  meta={languageLabel(video.language)}
                />
              </RailItem>
            ))}
          </MediaRail>
        );
      })}

      {shorts.length ? (
        <MediaRail title="এক মিনিটের শিক্ষা" portrait>
          {shorts.map((short) => (
            <RailItem key={short.slug} portrait>
              <MediaCard
                href={`/watch/${short.slug}/`}
                title={short.title}
                websiteTitle={short.websiteTitle}
                image={short.thumbnail}
                durationSeconds={short.durationSeconds}
                portrait
                meta={languageLabel(short.language)}
              />
            </RailItem>
          ))}
        </MediaRail>
      ) : null}

      {articles[0] ? (
        <section className="paper section">
          <div className="wrap editorial-feature">
            <div className="editorial-lead">
              <p className="text-sm text-[var(--text-on-paper-muted)]">পড়ার জায়গা</p>
              <h2 className="display mt-2">ভিডিওর বাইরেও জানার আছে অনেক কিছু</h2>
              <p>কোনো বিষয় আরও গভীরভাবে জানতে চান? ভিডিওর সঙ্গে যুক্ত তথ্যসূত্র, বিস্তারিত আলোচনা এবং নির্বাচিত লেখা এখানে পাবেন।</p>
              <h3 className="display mt-8 text-2xl">{articles[0].title}</h3>
              <p>{articles[0].summary}</p>
              <Link href={`/library/${articles[0].slug}/`} className="btn btn-primary mt-8">
                বিস্তারিত পড়ুন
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
            <h2 className="display rail-title">একটি ভিডিওর পেছনের গল্প</h2>
            <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">
              পর্দায় কয়েক মিনিটের একটি ভিডিও। তার পেছনে থাকে বিষয় বেছে নেওয়া, তথ্য খোঁজা, গল্প সাজানো এবং অনেক ছোট ছোট সিদ্ধান্ত।
            </p>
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
