import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { JsonLd } from "@/components/editorial/JsonLd";
import { MarkdownBody } from "@/components/editorial/MarkdownBody";
import { getArticle, getArticles, getVideo } from "@/lib/content/load";
import { formatDateBn, siteTitle } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

function TableOfContents({ content }: { content: string }) {
  const headings = content
    .split("\n")
    .map((line) => line.match(/^##\s+(.+)$/)?.[1])
    .filter((heading): heading is string => Boolean(heading));
  if (headings.length < 2) return null;
  return (
    <nav aria-label="সূচি" className="mt-8 max-w-[var(--measure)]">
      <p className="font-semibold">এই লেখায় যা আছে</p>
      <ol className="mt-2 list-decimal space-y-1 ps-5">
        {headings.map((heading) => (
          <li key={heading}>
            <a href={`#${heading.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "")}`}>
              {heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function generateStaticParams() {
  return getArticles().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: `/library/${article.slug}/`,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="paper min-h-[70vh]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          datePublished: article.publishedAt ?? undefined,
          inLanguage: "bn",
        }}
      />
      <div className="wrap py-12">
        <Breadcrumbs
          items={[{ href: "/library/", label: "পড়ার জায়গা" }, { label: article.title }]}
        />
        <h1 className="display mt-5 text-[clamp(2rem,4vw,3.3rem)]">{article.title}</h1>
        <p className="mt-3 text-[var(--text-on-paper-muted)]">
          {formatDateBn(article.publishedAt)}
        </p>
        {article.sources.length ? (
          <p className="mt-3 text-sm text-[var(--text-on-paper-muted)]">
            তথ্যসূত্র এই লেখার শেষে এবং মূল ভিডিওর পাতায় রাখা হয়েছে।
          </p>
        ) : null}
        <TableOfContents content={article.body} />
        <div className="mt-8">
          <MarkdownBody content={article.body} />
        </div>
        {article.sources.length ? (
          <section className="mt-10">
            <h2 className="display text-2xl">তথ্যসূত্র</h2>
            <ul className="mt-3 space-y-2">
              {article.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {article.relatedVideos.length ? (
          <div className="mt-10">
            <h2 className="display text-2xl">এই বিষয়ের ভিডিও</h2>
            <ul className="mt-3 space-y-2">
              {article.relatedVideos.map((videoSlug) => {
                const video = getVideo(videoSlug);
                return video ? (
                  <li key={videoSlug}>
                    <a href={`/watch/${video.slug}/`}>{siteTitle(video.title, video.websiteTitle)}</a>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
