import fs from "node:fs";
import path from "node:path";

const videosDir = path.join(process.cwd(), "content/videos");
const skip = new Set([
  "allahs-blessing-iron",
  "virtues-of-rajab",
  "mercy",
  "ayyatul-kursi-ring-structure",
]);

function useful(line: string) {
  const trimmed = line.replace(/^[-*]\s*/, "").trim();
  if (!trimmed || trimmed.startsWith("#")) return false;
  if (/https?:\/\//.test(trimmed)) return true;
  if (/^(সহিহ|সূরা|Sahih|Surah)/i.test(trimmed)) return true;
  if (/(বুখারি|মুসলিম|Bukhari|Muslim)\s*[0-9০-৯]/.test(trimmed)) return true;
  return false;
}

for (const slug of fs.readdirSync(videosDir)) {
  if (skip.has(slug)) continue;
  const file = path.join(videosDir, slug, "research.md");
  if (!fs.existsSync(file)) continue;
  const lines = fs
    .readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter(useful)
    .map((line) => (line.startsWith("- ") ? line : `- ${line.replace(/^[-*]\s*/, "")}`));
  const unique = [...new Set(lines)];
  if (!unique.length) {
    fs.writeFileSync(
      file,
      "## প্রকাশিত তথ্যসূত্র\n\nএই ভিডিওর প্রকাশিত বিবরণে আলাদা সূত্রতালিকা পাওয়া যায়নি। নতুন কোনো সূত্র এখানে যোগ করা হয়নি।\n",
    );
    continue;
  }
  fs.writeFileSync(
    file,
    `## প্রকাশিত তথ্যসূত্র\n\nএই তালিকা ভিডিওর প্রকাশিত বিবরণ থেকে নেওয়া। নতুন কোনো সূত্র এখানে যোগ করা হয়নি।\n\n${unique.join("\n")}\n`,
  );
}

console.log("Remaining research notes cleaned.");
