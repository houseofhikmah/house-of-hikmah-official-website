import { MediaCard } from "@/components/media/MediaCard";
import { getPublishedShorts, getSeries, getVideo } from "@/lib/content/load";
import { displayTitle } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "সংক্ষিপ্ত ভিডিও",
  description: "House of Hikmah-এর প্রকাশিত Shorts।",
  path: "/shorts/",
});

export default function ShortsPage() {
  const shorts = getPublishedShorts();

  return (
    <div className="wrap-wide pb-16">
      <div className="page-intro">
        <h1 className="display">সংক্ষিপ্ত ভিডিও</h1>
        <p className="page-lead">
          এগুলো মূল YouTube প্রকাশনার সংক্ষিপ্ত রূপ। এখানে কোনো স্বয়ংক্রিয় প্লেয়ার নেই।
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
              image={short.thumbnail}
              portrait
              meta={related ? displayTitle(related.title) : series?.title}
            />
          );
        })}
      </div>
    </div>
  );
}
