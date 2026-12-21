import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const ARABIC = /[\u0600-\u06FF]/;

function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return nodeText((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return "";
}

function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

export function MarkdownBody({
  content,
  invert = false,
}: {
  content: string;
  invert?: boolean;
}) {
  return (
    <div className={`prose-bn ${invert ? "prose-invert" : ""}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a href={href} rel={href?.startsWith("http") ? "noreferrer" : undefined}>
              {children}
            </a>
          ),
          h2: ({ children }) => <h2 id={slugify(nodeText(children))}>{children}</h2>,
          blockquote: ({ children }) => {
            const arabic = ARABIC.test(nodeText(children));
            return (
              <blockquote
                lang={arabic ? "ar" : undefined}
                dir={arabic ? "rtl" : undefined}
                className={arabic ? "arabic" : undefined}
              >
                {children}
              </blockquote>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
