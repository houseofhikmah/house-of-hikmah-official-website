import Link from "next/link";
import { getArticles } from "@/lib/content/load";
import { formatDateBn } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "পড়ার জায়গা",
  description: "ভিডিওর বাইরেও জানার আছে অনেক কিছু—তথ্যসূত্র, বিস্তারিত আলোচনা এবং নির্বাচিত লেখা।",
  path: "/library/",
});

export default function LibraryPage() {
  const articles = getArticles();

  return (
    <div className="paper min-h-[70vh]">
      <div className="wrap py-14">
        <h1 className="display text-4xl">পড়ার জায়গা</h1>
        <p className="mt-3 max-w-2xl text-[var(--text-on-paper-muted)]">
          কোনো বিষয় আরও গভীরভাবে জানতে চান? ভিডিওর সঙ্গে যুক্ত তথ্যসূত্র, বিস্তারিত আলোচনা এবং নির্বাচিত লেখা এখানে পাবেন।
        </p>
        {articles.length ? (
          <div className="library-list">
            {articles.map((article) => (
              <Link key={article.slug} href={`/library/${article.slug}/`} className="library-item">
                <p className="text-sm text-[var(--text-on-paper-muted)]">
                  {formatDateBn(article.publishedAt)}
                </p>
                <h2 className="display mt-2 text-3xl">{article.title}</h2>
                <p className="mt-2 max-w-2xl text-[var(--text-on-paper-muted)]">{article.summary}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-10">এখনো কোনো লেখা প্রকাশিত হয়নি।</p>
        )}
      </div>
    </div>
  );
}
