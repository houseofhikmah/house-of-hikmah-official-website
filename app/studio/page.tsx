import Link from "next/link";
import { MediaStill } from "@/components/media/MediaStill";
import { getStudioEntries } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "আমাদের স্টুডিও",
  description: "House of Hikmah-এর প্রকাশিত নির্মাণ ও সম্পাদনা নোট।",
  path: "/studio/",
});

export default function StudioPage() {
  const entries = getStudioEntries();

  return (
    <div className="wrap-wide pb-16">
      <div className="page-intro">
        <h1 className="display">আমাদের স্টুডিও</h1>
        <p className="page-lead">
          এখানে কেবল প্রকাশ্য নথি থেকে নেওয়া নির্মাণ-নোট রাখা হয়েছে। অপ্রকাশিত খসড়া এখানে নেই।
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
