import Link from "next/link";
import { MediaStill } from "@/components/media/MediaStill";
import { isLetterboxedShortArtwork } from "@/lib/artwork";
import { getPublishedSeries, getPublishedShorts, videosForSeries } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "সিরিজ",
  description: "House of Hikmah-এর প্রকাশিত সিরিজ ও সংকলন।",
  path: "/series/",
});

export default function SeriesIndexPage() {
  const series = getPublishedSeries();
  const shortThumbs = getPublishedShorts().map((item) => item.thumbnail);

  return (
    <div className="wrap-wide">
      <div className="page-intro">
        <h1 className="display">সিরিজ</h1>
      </div>
      <div className="series-index">
        {series.map((item) => {
          const count = videosForSeries(item.slug).length;
          const letterboxed = isLetterboxedShortArtwork(item.artwork, shortThumbs);
          return (
            <Link
              key={item.slug}
              href={`/series/${item.slug}/`}
              className={letterboxed ? "series-row series-row-portrait" : "series-row"}
            >
              {item.artwork ? (
                <MediaStill
                  src={item.artwork}
                  alt=""
                  portrait={letterboxed}
                  letterboxed={letterboxed}
                />
              ) : null}
              <div>
                <h2 className="display text-3xl">{item.title}</h2>
                <p className="mt-3 text-[var(--text-secondary)]">{item.overview}</p>
                <p className="mt-4 text-sm text-[var(--text-muted)]">
                  {count ? `${count}টি প্রকাশিত ভিডিও` : "এই সংকলনে এখনো কোনো দীর্ঘ ভিডিও নেই"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
