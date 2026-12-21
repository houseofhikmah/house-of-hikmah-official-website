import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { JsonLd } from "@/components/editorial/JsonLd";
import { MarkdownBody } from "@/components/editorial/MarkdownBody";
import { MediaCard } from "@/components/media/MediaCard";
import { VideoFacade } from "@/components/media/VideoFacade";
import {
  getArticles,
  getPublishedShorts,
  getPublishedVideos,
  getSeries,
  getShort,
  getVideo,
} from "@/lib/content/load";
import {
  displayTitle,
  formatDateBn,
  formatDuration,
  youtubeWatchUrl,
} from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return [
    ...getPublishedVideos().map((item) => ({ slug: item.slug })),
    ...getPublishedShorts().map((item) => ({ slug: item.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = getVideo(slug);
  const short = getShort(slug);
  const item = video ?? short;
  if (!item) return {};
  return pageMetadata({
    title: displayTitle(item.title),
    description: item.overview?.slice(0, 160) || displayTitle(item.title),
    path: `/watch/${item.slug}/`,
    image: item.thumbnail,
  });
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = getVideo(slug);
  const short = getShort(slug);
  if (!video && !short) notFound();

  if (short && !video) {
    const related = short.relatedVideo ? getVideo(short.relatedVideo) : undefined;
    const series = short.series ? getSeries(short.series) : undefined;
    return (
      <article className="wrap py-10">
        <Breadcrumbs
          items={[
            { href: "/shorts/", label: "সংক্ষিপ্ত ভিডিও" },
            { label: displayTitle(short.title) },
          ]}
        />
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <div className="mx-auto w-full max-w-sm">
            {short.youtubeId ? (
              <VideoFacade
                youtubeId={short.youtubeId}
                title={displayTitle(short.title)}
                poster={short.thumbnail}
                portrait
              />
            ) : null}
          </div>
          <div>
            <h1 className="display text-4xl">{displayTitle(short.title)}</h1>
            <p className="mt-3 text-[var(--text-muted)]">
              {[formatDateBn(short.publishedAt), formatDuration(short.durationSeconds), series?.title]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {short.overview ? (
              <div className="mt-6">
                <MarkdownBody content={short.overview} invert />
              </div>
            ) : null}
            {related ? (
              <p className="mt-6">
                মূল ভিডিও:{" "}
                <a href={`/watch/${related.slug}/`}>{displayTitle(related.title)}</a>
              </p>
            ) : null}
            {short.youtubeId ? (
              <p className="mt-4">
                <a href={youtubeWatchUrl(short.youtubeId)} rel="noreferrer">
                  YouTube-এ দেখুন
                </a>
              </p>
            ) : null}
          </div>
        </div>
      </article>
    );
  }

  if (!video) notFound();
  const series = video.series ? getSeries(video.series) : undefined;
  const relatedShorts = getPublishedShorts().filter((item) =>
    video.relatedShorts.includes(item.slug),
  );
  const relatedVideos = getPublishedVideos().filter((item) =>
    video.relatedVideos?.includes(item.slug),
  );
  const relatedArticles = getArticles().filter((article) =>
    article.relatedVideos.includes(video.slug),
  );
  const creditEntries = video.credits
    ? Object.entries(video.credits).filter(([, value]) => {
        if (Array.isArray(value)) return value.length > 0;
        return Boolean(value);
      })
    : [];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: displayTitle(video.title),
          description: video.overview ?? displayTitle(video.title),
          thumbnailUrl: video.thumbnail ?? undefined,
          uploadDate: video.publishedAt ?? undefined,
          duration: video.durationSeconds ? `PT${video.durationSeconds}S` : undefined,
        }}
      />
      <div className="wrap-wide py-8">
        <Breadcrumbs
          items={[
            { href: "/explore/", label: "ভিডিও" },
            ...(series ? [{ href: `/series/${series.slug}/`, label: series.title }] : []),
            { label: displayTitle(video.title) },
          ]}
        />
        <div className="mt-6">
          {video.youtubeId ? (
            <VideoFacade
              youtubeId={video.youtubeId}
              title={displayTitle(video.title)}
              poster={video.heroImage}
            />
          ) : null}
        </div>
        <div id="details" className="mt-8 max-w-4xl">
          <h1 className="display text-[clamp(2rem,4vw,3.4rem)]">
            {displayTitle(video.title)}
          </h1>
          <p className="mt-3 text-[var(--text-muted)]">
            {[formatDateBn(video.publishedAt), formatDuration(video.durationSeconds), series?.title]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {video.youtubeId ? (
            <p className="mt-3">
              <a href={youtubeWatchUrl(video.youtubeId)} rel="noreferrer">
                YouTube-এ দেখুন
              </a>
            </p>
          ) : null}
        </div>
      </div>

      {video.overview ? (
        <section className="paper py-12">
          <div className="wrap">
            <h2 className="display text-3xl">এই পর্ব সম্পর্কে</h2>
            <div className="mt-5">
              <MarkdownBody content={video.overview} />
            </div>
          </div>
        </section>
      ) : null}

      {video.research ? (
        <section className="wrap py-12">
          <h2 className="display text-3xl">গবেষণা ও সূত্র</h2>
          <div className="mt-5">
            <MarkdownBody content={video.research} invert />
          </div>
        </section>
      ) : null}

      {video.creativeNotes ? (
        <section className="wrap py-4 pb-12">
          <h2 className="display text-3xl">আমাদের সৃজনশীল অবদান ও সীমা</h2>
          <div className="mt-5">
            <MarkdownBody content={video.creativeNotes} invert />
          </div>
        </section>
      ) : null}

      {video.production ? (
        <section className="wrap pb-12">
          <h2 className="display text-3xl">এই পর্বের নির্মাণ</h2>
          <div className="mt-5">
            <MarkdownBody content={video.production} invert />
          </div>
        </section>
      ) : null}

      {creditEntries.length ? (
        <section className="wrap pb-12">
          <h2 className="display text-3xl">Creative Passport</h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            এটি কোনো সনদ বা তৃতীয় পক্ষের অনুমোদন নয়। এখানে কেবল যাচাইকৃত নির্মাণতথ্য রাখা হয়।
          </p>
          <dl className="mt-6 grid gap-4 md:grid-cols-2">
            {creditEntries.map(([key, value]) => (
              <div key={key} className="border-t border-[var(--border)] pt-3">
                <dt className="text-sm text-[var(--text-muted)]">{key}</dt>
                <dd className="mt-1">
                  {Array.isArray(value) ? value.join(", ") : String(value)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {relatedArticles.length ? (
        <section className="paper py-12">
          <div className="wrap">
            <h2 className="display text-3xl">সম্পর্কিত পাঠ</h2>
            <ul className="mt-5 space-y-3">
              {relatedArticles.map((article) => (
                <li key={article.slug}>
                  <a href={`/library/${article.slug}/`}>{article.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {relatedShorts.length ? (
        <section className="wrap-wide py-12">
          <h2 className="display text-3xl">সম্পর্কিত Shorts</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {relatedShorts.map((item) => (
              <MediaCard
                key={item.slug}
                href={`/watch/${item.slug}/`}
                title={item.title}
                image={item.thumbnail}
                portrait
              />
            ))}
          </div>
        </section>
      ) : null}

      {relatedVideos.length ? (
        <section className="wrap-wide pb-16">
          <h2 className="display text-3xl">সম্পর্কিত পর্ব</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedVideos.map((item) => (
              <MediaCard
                key={item.slug}
                href={`/watch/${item.slug}/`}
                title={item.title}
                image={item.thumbnail}
                durationSeconds={item.durationSeconds}
              />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
