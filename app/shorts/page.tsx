import { MediaCard } from "@/components/media/MediaCard";
import { getPublishedShorts, getSeries, getVideo } from "@/lib/content/load";
import { languageLabel, siteTitle } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "এক মিনিটের শিক্ষা",
  description: "অল্প সময়ে কুরআন, হাদিস ও জীবনের শিক্ষা নিয়ে ছোট ভিডিও।",
  path: "/shorts/",
});

export default function ShortsPage() {
  const shorts = getPublishedShorts();

  return (
    <div className="wrap-wide pb-16">
      <div className="page-intro">
        <h1 className="display">এক মিনিটের শিক্ষা</h1>
        <p className="page-lead">
          অল্প সময়ে একটি আয়াত, একটি হাদিসের শিক্ষা, বা জীবনের একটি প্রশ্ন নিয়ে ছোট ভিডিও।
        </p>
      </div>
      <div className="media-grid media-grid-portrait mt-8">
        {shorts.map((short) => {
          const series = short.series ? getSeries(short.series) : undefined;
          const related = short.relatedVideo ? getVideo(short.relatedVideo) : undefined;
          return (
            <MediaCard
              key={short.slug}
              href={`/watch/${short.slug}/`}
              title={short.title}
              websiteTitle={short.websiteTitle}
              image={short.thumbnail}
              portrait
              meta={
                [
                  languageLabel(short.language),
                  related ? siteTitle(related.title, related.websiteTitle) : series?.title,
                ]
                  .filter(Boolean)
                  .join(" · ") || undefined
              }
            />
          );
        })}
      </div>
    </div>
  );
}
