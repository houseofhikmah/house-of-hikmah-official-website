import Image from "next/image";
import Link from "next/link";
import { MediaCard } from "@/components/media/MediaCard";
import { MediaRail, RailItem } from "@/components/media/MediaRail";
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
import { displayTitle, formatDateBn } from "@/lib/format";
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
  const shorts = getPublishedShorts();
  const series = getPublishedSeries();
  const articles = getArticles();
  const studio = getStudioEntries();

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
          <div className="wrap-wide grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:py-16">
            <div className="max-w-xl">
              {featured.series ? (
                <p className="mb-4 text-[var(--sand)]">
                  {series.find((item) => item.slug === featured.series)?.title}
                </p>
              ) : null}
              <h1 className="display text-[clamp(2.15rem,5vw,3.8rem)]">
                {displayTitle(featured.title)}
              </h1>
              {featured.subtitle ? (
                <p className="mt-4 max-w-lg text-lg text-[var(--text-secondary)]">
                  {featured.subtitle}
                </p>
              ) : null}
              {featured.overview ? (
                <p className="mt-4 max-w-lg text-[var(--text-muted)]">
                  {featured.overview.split("\n").find(Boolean)}
                </p>
              ) : null}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/watch/${featured.slug}/`} className="btn btn-primary">
                  এখন দেখুন
                </Link>
                <Link href={`/watch/${featured.slug}/#details`} className="btn btn-ghost">
                  পর্বের বিবরণ
                </Link>
              </div>
            </div>
            {featured.heroImage ? (
              <Link href={`/watch/${featured.slug}/`} className="hero-still no-underline">
                <Image
                  src={featured.heroImage}
                  alt={displayTitle(featured.title)}
                  width={1280}
                  height={720}
                  priority
                  className="aspect-video w-full object-cover"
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

      {videos.length ? (
        <MediaRail title="সর্বশেষ প্রকাশনা">
          {videos.map((video) => (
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
        <MediaRail title="সংক্ষিপ্ত শিক্ষা">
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
          <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">{articles[0].title}</h2>
              <p className="mt-4 max-w-xl text-lg text-[var(--text-on-paper-muted)]">
                {articles[0].summary}
              </p>
              <Link href={`/library/${articles[0].slug}/`} className="btn btn-primary mt-8">
                নোটটি পড়ুন
              </Link>
            </div>
            <div className="space-y-6">
              {articles.slice(1).map((article) => (
                <Link
                  key={article.slug}
                  href={`/library/${article.slug}/`}
                  className="block border-t border-[var(--border-paper)] pt-5 no-underline"
                >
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
            <h2 className="display kickerless-title">আমাদের স্টুডিওর ভেতর</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {studio.map((entry) => (
                <Link key={entry.slug} href={`/studio/${entry.slug}/`} className="no-underline">
                  {entry.cover ? (
                    <Image
                      src={entry.cover}
                      alt=""
                      width={1280}
                      height={720}
                      className="aspect-[16/9] w-full object-cover"
                    />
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
