import Link from "next/link";
import { getArticles } from "@/lib/content/load";
import { formatDateBn } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "জ্ঞানভাণ্ডার",
  description: "House of Hikmah-এর প্রকাশিত পাঠনোটি ও সারাংশ।",
  path: "/library/",
});

export default function LibraryPage() {
  const articles = getArticles();

  return (
    <div className="paper min-h-[70vh]">
      <div className="wrap py-14">
        <h1 className="display text-4xl">জ্ঞানভাণ্ডার</h1>
        <p className="mt-3 max-w-2xl text-[var(--text-on-paper-muted)]">
          প্রকাশিত ভিডিওর সঙ্গে পড়ার মতো নোট ও সারাংশ। এটি সাধারণ ব্লগ নয়।
        </p>
        {articles.length ? (
          <div className="mt-10 space-y-8">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/library/${article.slug}/`}
                className="block border-t border-[var(--border-paper)] pt-6 no-underline"
              >
                <p className="text-sm text-[var(--text-on-paper-muted)]">
                  {formatDateBn(article.publishedAt)}
                </p>
                <h2 className="display mt-2 text-3xl">{article.title}</h2>
                <p className="mt-2 max-w-2xl text-[var(--text-on-paper-muted)]">{article.summary}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-10">এখনো কোনো পাঠ প্রকাশিত হয়নি।</p>
        )}
      </div>
    </div>
  );
}
