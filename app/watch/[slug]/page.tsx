import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { JsonLd } from "@/components/editorial/JsonLd";
import { MarkdownBody } from "@/components/editorial/MarkdownBody";
import { MediaCard } from "@/components/media/MediaCard";
import { VideoFacade } from "@/components/media/VideoFacade";
import { WatchPlayButton } from "@/components/watch/WatchPlayButton";
import { WatchShare } from "@/components/watch/WatchShare";
import { WatchStudyNav } from "@/components/watch/WatchStudyNav";
import { WatchSynopsis } from "@/components/watch/WatchSynopsis";
import {
  getArticles,
  getPublishedShorts,
  getPublishedVideos,
  getSeries,
  getShort,
  getVideo,
} from "@/lib/content/load";
import { compactSourceLabels, parseResearch } from "@/lib/content/sources";
import {
  formatDateBn,
  formatDuration,
  languageLabel,
  siteTitle,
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
    title: siteTitle(item.title, item.websiteTitle),
    description: item.overview?.slice(0, 160) || siteTitle(item.title, item.websiteTitle),
    path: `/watch/${item.slug}/`,
    image: item.thumbnail,
  });
}

function sourceKindLabel(kind: string) {
  if (kind === "quran") return "কুরআন";
  if (kind === "hadith") return "হাদিস";
  if (kind === "tafsir") return "তাফসির";
  if (kind === "science") return "বৈজ্ঞানিক সূত্র";
  return "সূত্র";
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
    const title = siteTitle(short.title, short.websiteTitle);
    return (
      <article className="watch-page">
        <div className="wrap watch-short">
          <Breadcrumbs
            items={[
              { href: "/shorts/", label: "এক মিনিটের শিক্ষা" },
              { label: title },
            ]}
          />
          <div className="watch-short-grid">
            <div className="watch-short-player">
              {short.youtubeId ? (
                <VideoFacade
                  youtubeId={short.youtubeId}
                  title={title}
                  poster={short.thumbnail}
                  portrait
                />
              ) : null}
            </div>
            <div id="details">
              {series ? <p className="watch-kicker">{series.title}</p> : null}
              <h1 className="display watch-title">{title}</h1>
              <ul className="watch-chips">
                {[
                  languageLabel(short.language),
                  formatDuration(short.durationSeconds),
                  formatDateBn(short.publishedAt),
                ]
                  .filter(Boolean)
                  .map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
              </ul>
              {short.overview ? <WatchSynopsis content={short.overview} /> : null}
              {related ? (
                <p className="watch-related-link">
                  মূল ভিডিও:{" "}
                  <a href={`/watch/${related.slug}/`}>
                    {siteTitle(related.title, related.websiteTitle)}
                  </a>
                </p>
              ) : null}
              {short.youtubeId ? (
                <p className="watch-youtube-link">
                  <a href={youtubeWatchUrl(short.youtubeId)} rel="noreferrer">
                    ইউটিউবে দেখুন
                  </a>
                </p>
              ) : null}
            </div>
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
  const title = siteTitle(video.title, video.websiteTitle);
  const research = parseResearch(video.research);
  const scriptureSources = research.sources.filter(
    (source) =>
      (source.kind === "quran" || source.kind === "hadith") &&
      Boolean(source.href || /[\d০-৯]/.test(source.label)),
  );
  const studyItems = [
    scriptureSources.length ? { href: "#scripture", label: "আয়াত ও হাদিস" } : null,
    video.overview ? { href: "#details", label: "এই ভিডিওটি সম্পর্কে" } : null,
    video.creativeNotes ? { href: "#telling", label: "এই বর্ণনা সম্পর্কে" } : null,
    video.research ? { href: "#sources", label: "তথ্যসূত্র" } : null,
  ].filter((item): item is { href: string; label: string } => Boolean(item));
  const chips = [
    formatDuration(video.durationSeconds),
    languageLabel(video.language),
    formatDateBn(video.publishedAt),
  ].filter((chip): chip is string => Boolean(chip));
  const compactSources = compactSourceLabels(research.sources);

  return (
    <article className="watch-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: title,
          description: video.overview ?? title,
          thumbnailUrl: video.thumbnail ?? undefined,
          uploadDate: video.publishedAt ?? undefined,
          duration: video.durationSeconds ? `PT${video.durationSeconds}S` : undefined,
        }}
      />

      <div id="player" className="watch-player">
        {video.youtubeId ? (
          <VideoFacade
            youtubeId={video.youtubeId}
            title={title}
            poster={video.thumbnail ?? video.heroImage}
          />
        ) : null}
      </div>

      <div className="wrap watch-details" id="details">
        <Breadcrumbs
          items={[
            { href: "/", label: "মূল পাতা" },
            ...(series
              ? [{ href: `/series/${series.slug}/`, label: series.title }]
              : [{ href: "/explore/", label: "ভিডিও" }]),
          ]}
        />
        {series ? <p className="watch-kicker">{series.title}</p> : null}
        <h1 className="display watch-title">{title}</h1>
        {chips.length ? (
          <ul className="watch-chips">
            {chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        ) : null}
        <div className="watch-actions">
          {video.youtubeId ? <WatchPlayButton /> : null}
          {video.youtubeId ? (
            <a className="watch-youtube-link" href={youtubeWatchUrl(video.youtubeId)} rel="noreferrer">
              ইউটিউবে দেখুন
            </a>
          ) : null}
          <WatchShare title={title} />
        </div>
        {video.overview ? <WatchSynopsis content={video.overview} /> : null}
        {compactSources.length ? (
          <p className="watch-source-line">
            তথ্যসূত্র:{" "}
            {compactSources.map((label, index) => (
              <span key={label}>
                {index > 0 ? " · " : null}
                <a href="#sources">{label}</a>
              </span>
            ))}
            {research.sources.length > compactSources.length ? (
              <>
                {" · "}
                <a href="#sources">সব সূত্র দেখুন</a>
              </>
            ) : null}
          </p>
        ) : research.notes[0] ? (
          <p className="watch-source-line">
            তথ্যসূত্র: <a href="#sources">{research.notes[0]}</a>
          </p>
        ) : null}
      </div>

      <WatchStudyNav items={studyItems} />

      {scriptureSources.length ? (
        <section className="wrap watch-study" id="scripture">
          <h2 className="display watch-study-title">আয়াত ও হাদিস</h2>
          <div className="watch-source-grid">
            {scriptureSources.map((source) => (
              <article key={`${source.label}-${source.href ?? ""}`} className="watch-source-card">
                <p className="watch-source-kind">{sourceKindLabel(source.kind)}</p>
                <h3>{source.label}</h3>
                {source.href ? (
                  <p>
                    <a href={source.href} rel="noreferrer">
                      {source.kind === "quran" ? "কুরআনে পড়ুন" : "মূল সূত্র খুলুন"}
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {video.creativeNotes ? (
        <section className="wrap watch-study" id="telling">
          <h2 className="display watch-study-title">এই বর্ণনা সম্পর্কে</h2>
          <MarkdownBody content={video.creativeNotes} invert />
        </section>
      ) : null}

      {video.research ? (
        <section className="wrap watch-study" id="sources">
          <h2 className="display watch-study-title">তথ্যসূত্র</h2>
          {research.sources.length ? (
            <ul className="watch-source-list">
              {research.sources.map((source) => (
                <li key={`${source.label}-${source.href ?? ""}`}>
                  {source.href ? (
                    <a href={source.href} rel="noreferrer">
                      {source.label}
                    </a>
                  ) : (
                    source.label
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          {research.notes.length ? (
            <div className="watch-source-notes">
              {research.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {video.production ? (
        <section className="wrap watch-study">
          <h2 className="display watch-study-title">নির্মাণের তথ্য</h2>
          <MarkdownBody content={video.production} invert />
        </section>
      ) : null}

      {creditEntries.length ? (
        <section className="wrap watch-study">
          <h2 className="display watch-study-title">নির্মাণে যা জানা গেছে</h2>
          <p className="watch-credit-note">এখানে কেবল যাচাই করা নির্মাণতথ্য রাখা হয়।</p>
          <dl className="watch-credits">
            {creditEntries.map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{Array.isArray(value) ? value.join(", ") : String(value)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {relatedArticles.length ? (
        <section className="wrap watch-study">
          <h2 className="display watch-study-title">আরও পড়ুন</h2>
          <ul className="watch-source-list">
            {relatedArticles.map((article) => (
              <li key={article.slug}>
                <a href={`/library/${article.slug}/`}>{article.title}</a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {relatedShorts.length ? (
        <section className="wrap-wide watch-related">
          <h2 className="display watch-study-title">সম্পর্কিত ছোট ভিডিও</h2>
          <div className="media-grid media-grid-portrait mt-6">
            {relatedShorts.map((item) => (
              <MediaCard
                key={item.slug}
                href={`/watch/${item.slug}/`}
                title={item.title}
                websiteTitle={item.websiteTitle}
                image={item.thumbnail}
                portrait
              />
            ))}
          </div>
        </section>
      ) : null}

      {relatedVideos.length ? (
        <section className="wrap-wide watch-related">
          <h2 className="display watch-study-title">সম্পর্কিত ভিডিও</h2>
          <div className="media-grid media-grid-landscape mt-6">
            {relatedVideos.map((item) => (
              <MediaCard
                key={item.slug}
                href={`/watch/${item.slug}/`}
                title={item.title}
                websiteTitle={item.websiteTitle}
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
