import Image from "next/image";
import Link from "next/link";
import { getPublishedSeries, videosForSeries } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "সিরিজ",
  description: "House of Hikmah-এর প্রকাশিত সিরিজ ও সংকলন।",
  path: "/series/",
});

export default function SeriesIndexPage() {
  const series = getPublishedSeries();

  return (
    <div className="wrap-wide py-12">
      <h1 className="display text-4xl">সিরিজ</h1>
      <div className="mt-10 grid gap-10">
        {series.map((item) => {
          const count = videosForSeries(item.slug).length;
          return (
            <Link
              key={item.slug}
              href={`/series/${item.slug}/`}
              className="grid gap-6 no-underline md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center"
            >
              {item.artwork ? (
                <Image
                  src={item.artwork}
                  alt=""
                  width={1280}
                  height={720}
                  className="aspect-[16/9] w-full object-cover"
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
