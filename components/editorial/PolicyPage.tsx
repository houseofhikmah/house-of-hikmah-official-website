import { MarkdownBody } from "@/components/editorial/MarkdownBody";
import { readPolicy } from "@/lib/content/load";

export function PolicyPage({
  title,
  name,
}: {
  title: string;
  name: string;
}) {
  return (
    <article className="paper min-h-[70vh]">
      <div className="wrap py-14">
        <h1 className="display text-4xl">{title}</h1>
        <div className="mt-8">
          <MarkdownBody content={readPolicy(name)} />
        </div>
      </div>
    </article>
  );
}
