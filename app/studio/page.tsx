import Image from "next/image";
import Link from "next/link";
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
    <div className="wrap-wide py-12">
      <h1 className="display text-4xl">আমাদের স্টুডিও</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-secondary)]">
        এখানে কেবল প্রকাশ্য নথি থেকে নেওয়া নির্মাণ-নোট রাখা হয়েছে। অপ্রকাশিত খসড়া এখানে নেই।
      </p>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {entries.map((entry) => (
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
            <h2 className="display mt-4 text-3xl">{entry.title}</h2>
            <p className="mt-2 text-[var(--text-secondary)]">{entry.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
