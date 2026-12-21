import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { MarkdownBody } from "@/components/editorial/MarkdownBody";
import { getStudioEntries, getStudioEntry } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return getStudioEntries().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getStudioEntry(slug);
  if (!entry) return {};
  return pageMetadata({
    title: entry.title,
    description: entry.summary,
    path: `/studio/${entry.slug}/`,
    image: entry.cover,
  });
}

export default async function StudioArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getStudioEntry(slug);
  if (!entry) notFound();

  return (
    <article className="paper min-h-[70vh]">
      <div className="wrap py-12">
        <Breadcrumbs
          items={[{ href: "/studio/", label: "নির্মাণের নেপথ্যে" }, { label: entry.title }]}
        />
        <h1 className="display mt-5 text-[clamp(2rem,4vw,3.3rem)]">{entry.title}</h1>
        <div className="mt-8">
          <MarkdownBody content={entry.body} />
        </div>
      </div>
    </article>
  );
}
