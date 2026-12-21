import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export function readOptionalMarkdown(filePath: string): string | undefined {
  if (!fs.existsSync(filePath)) return undefined;
  const raw = fs.readFileSync(filePath, "utf8").trim();
  return raw.length ? raw : undefined;
}

export function readMarkdownFile(filePath: string): {
  data: Record<string, unknown>;
  content: string;
} {
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = matter(raw);
  return { data: parsed.data, content: parsed.content.trim() };
}

export function contentRoot() {
  return path.join(process.cwd(), "content");
}

export function publicAssetExists(assetPath: string | null | undefined) {
  if (!assetPath) return true;
  const relative = assetPath.replace(/^\//, "");
  return fs.existsSync(path.join(process.cwd(), "public", relative));
}
