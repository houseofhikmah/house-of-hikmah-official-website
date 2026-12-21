import Link from "next/link";
import { MediaStill } from "@/components/media/MediaStill";
import { getStudioEntries } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "নির্মাণের নেপথ্যে",
  description: "একটি ভিডিওর পেছনের কাজ—তথ্য খোঁজা, দৃশ্য তৈরি এবং সৃজনশীল সিদ্ধান্ত।",
  path: "/studio/",
});

export default function StudioPage() {
  const entries = getStudioEntries();

  return (
    <div className="wrap-wide pb-16">
      <div className="page-intro">
        <h1 className="display">নির্মাণের নেপথ্যে</h1>
        <p className="page-lead">
          পর্দায় কয়েক মিনিটের একটি ভিডিও। তার পেছনে থাকে বিষয় বেছে নেওয়া, তথ্য খোঁজা, গল্প সাজানো এবং দৃশ্য তৈরি। সেই কাজের কিছু অংশ এখানে তুলে ধরা হয়েছে।
        </p>
      </div>
      <div className="studio-home mt-10">
        {entries.map((entry, index) => (
          <Link
            key={entry.slug}
            href={`/studio/${entry.slug}/`}
            className={index === 0 ? "studio-feature" : "studio-side"}
          >
            {entry.cover ? <MediaStill src={entry.cover} alt="" /> : null}
            <h2 className="display mt-4 text-3xl">{entry.title}</h2>
            <p className="mt-2 text-[var(--text-secondary)]">{entry.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
