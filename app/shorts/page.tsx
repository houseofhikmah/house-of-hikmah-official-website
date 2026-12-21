import { MediaCard } from "@/components/media/MediaCard";
import { getPublishedShorts, getSeries, getVideo } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "সংক্ষিপ্ত ভিডিও",
  description: "House of Hikmah-এর প্রকাশিত Shorts।",
  path: "/shorts/",
});

export default function ShortsPage() {
  const shorts = getPublishedShorts();

  return (
    <div className="wrap-wide py-12">
      <h1 className="display text-4xl">সংক্ষিপ্ত ভিডিও</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">
        এগুলো মূল YouTube প্রকাশনার সংক্ষিপ্ত রূপ। এখানে কোনো স্বয়ংক্রিয় প্লেয়ার নেই।
      </p>
      <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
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
              meta={related?.title ?? series?.title}
            />
          );
        })}
      </div>
    </div>
  );
}
