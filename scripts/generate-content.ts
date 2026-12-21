import fs from "node:fs";
import path from "node:path";

type InventoryItem = {
  id: string;
  title: string;
  uploadDate: string | null;
  durationSeconds: number | null;
  description: string | null;
};

type Inventory = {
  videos: InventoryItem[];
  shorts: InventoryItem[];
};

const root = process.cwd();
const inventory = JSON.parse(
  fs.readFileSync(path.join(root, "content/_import/youtube-inventory.json"), "utf8"),
) as Inventory;

const videoCatalog: Record<
  string,
  {
    slug: string;
    series: string | null;
    subtitle: string | null;
    tags: string[];
    relatedShorts: string[];
    relatedVideos: string[];
    featured?: boolean;
  }
> = {
  JFs9AUDTxXc: {
    slug: "fifty-nights-wait",
    series: "hadith-stories",
    subtitle: "৫০ রাতের অপেক্ষা",
    tags: ["হাদিস", "তওবা", "কাব ইবনে মালিক", "সূরা আত-তাওবা"],
    relatedShorts: [],
    relatedVideos: ["the-way-back", "one-share-allahs-mercy"],
  },
  pOEBrpEK1kE: {
    slug: "allahs-blessing-iron",
    series: "quran-explained",
    subtitle: "মহাবিশ্ব থেকে মানবদেহে",
    tags: ["কুরআন", "বিজ্ঞান", "লোহা", "সূরা আল-হাদীদ"],
    relatedShorts: [],
    relatedVideos: ["ayyatul-kursi-ring-structure"],
    featured: true,
  },
  "9iYBgpUBOM0": {
    slug: "virtues-of-rajab",
    series: "islamic-months",
    subtitle: "রমজানের প্রস্তুতি শুরু হোক রজব থেকেই",
    tags: ["রজব", "রমজান", "হিজরি মাস"],
    relatedShorts: [
      "miraj-gift",
      "rajab-command",
      "ramadan-prep-from-rajab",
    ],
    relatedVideos: [],
  },
  ["-a-wA2TIopw"]: {
    slug: "witness-allah-1000-dinars",
    series: "hadith-stories",
    subtitle: "এক হাজার দিনারের বিস্ময়কর ঘটনা",
    tags: ["হাদিস", "তাওয়াক্কুল", "আমানত"],
    relatedShorts: [],
    relatedVideos: ["one-share-allahs-mercy", "thirsty-dog"],
  },
  OxA8pPf6l5c: {
    slug: "ayyatul-kursi-ring-structure",
    series: "quran-explained",
    subtitle: "আয়াতুল কুরসির বৃত্তাকার বিন্যাস",
    tags: ["আয়াতুল কুরসি", "কুরআন", "সূরা আল-বাকারা"],
    relatedShorts: [
      "kursi-center",
      "kursi-owner",
      "kursi-no-sleep",
      "kursi-beginning-end",
      "kursi-secret",
    ],
    relatedVideos: ["allahs-blessing-iron"],
  },
  aXI_UOza4vI: {
    slug: "one-share-allahs-mercy",
    series: "hadith-stories",
    subtitle: "মায়ের ভালোবাসার চেয়েও বেশি আল্লাহর রহমত",
    tags: ["হাদিস", "রহমত", "মা"],
    relatedShorts: [],
    relatedVideos: ["the-way-back", "mercy"],
  },
  v1VwbBa2l_A: {
    slug: "one-hundred-years",
    series: "quran-stories",
    subtitle: "কুরআনের এক বিস্ময়কর ঘটনা",
    tags: ["কুরআন", "পুনরুত্থান", "সূরা আল-বাকারা"],
    relatedShorts: [],
    relatedVideos: ["people-of-thamud", "ashab-al-fil"],
  },
  ["-VQUrc_S9MQ"]: {
    slug: "thirsty-dog",
    series: "hadith-stories",
    subtitle: "হাদিসের গল্প",
    tags: ["হাদিস", "দয়া", "মানবিকতা"],
    relatedShorts: [],
    relatedVideos: ["mercy", "thorn"],
  },
  lxAVc6HT1RQ: {
    slug: "people-of-thamud",
    series: "quran-stories",
    subtitle: "সালিহ (আ.)-এর কাহিনি",
    tags: ["সামূদ", "সালিহ", "কুরআনের গল্প"],
    relatedShorts: ["thamud-reminder"],
    relatedVideos: ["ashab-al-fil", "one-hundred-years"],
  },
  BuksZeNx_4M: {
    slug: "ashab-al-fil",
    series: "quran-stories",
    subtitle: "আসহাবে ফীল",
    tags: ["আসহাবে ফীল", "সূরা আল-ফীল", "মক্কা"],
    relatedShorts: ["ashab-fil-beginning"],
    relatedVideos: ["people-of-thamud", "one-hundred-years"],
  },
  uBb9MVCL6_w: {
    slug: "the-way-back",
    series: "hadith-stories",
    subtitle: "এত গুনাহের পরও কি আল্লাহ ক্ষমা করবেন?",
    tags: ["হাদিস", "তওবা", "ক্ষমা"],
    relatedShorts: [],
    relatedVideos: ["fifty-nights-wait", "one-share-allahs-mercy", "hidden-charity"],
  },
  "8woZmdC3xXk": {
    slug: "hidden-charity",
    series: "hadith-stories",
    subtitle: "তিন রাতের গোপন দান",
    tags: ["হাদিস", "সদকা", "নিয়ত"],
    relatedShorts: [],
    relatedVideos: ["the-account", "thorn"],
  },
  NaQ1_Kgy5_Q: {
    slug: "the-account",
    series: "hadith-stories",
    subtitle: "ঋণ ক্ষমা ও নিজের হিসাব",
    tags: ["হাদিস", "ঋণ", "ক্ষমা"],
    relatedShorts: ["debt-collector-walked-away", "debt-collector-arrived"],
    relatedVideos: ["hidden-charity"],
  },
  VWlFhmp8zZ4: {
    slug: "thorn",
    series: "hadith-stories",
    subtitle: "পথ থেকে কাঁটা সরানোর ছোট কাজ",
    tags: ["হাদিস", "দয়া", "ক্ষমা"],
    relatedShorts: [],
    relatedVideos: ["mercy", "thirsty-dog"],
  },
  WkVdtVZjiuk: {
    slug: "mercy",
    series: "hadith-stories",
    subtitle: "একটি তৃষ্ণার্ত কুকুর ও একটি দয়ার কাজ",
    tags: ["হাদিস", "রহমত", "দয়া"],
    relatedShorts: [],
    relatedVideos: ["thirsty-dog", "one-share-allahs-mercy"],
  },
  hqXiI1hkcQk: {
    slug: "man-with-two-gardens",
    series: "quran-stories",
    subtitle: "সূরা আল-কাহফের একটি উপমা",
    tags: ["সূরা আল-কাহফ", "কৃতজ্ঞতা", "অহংকার"],
    relatedShorts: [],
    relatedVideos: ["one-hundred-years"],
  },
};

const shortCatalog: Record<
  string,
  { slug: string; series: string | null; relatedVideo: string | null; tags: string[] }
> = {
  XT6efDxGSsQ: {
    slug: "miraj-gift",
    series: "islamic-months",
    relatedVideo: "virtues-of-rajab",
    tags: ["মেরাজ", "নামাজ"],
  },
  lzJpfJzANcc: {
    slug: "rajab-command",
    series: "islamic-months",
    relatedVideo: "virtues-of-rajab",
    tags: ["রজব", "কুরআন"],
  },
  vK8nD_P94SY: {
    slug: "ramadan-prep-from-rajab",
    series: "islamic-months",
    relatedVideo: "virtues-of-rajab",
    tags: ["রজব", "রমজান"],
  },
  tJhR7xtXoiM: {
    slug: "kursi-center",
    series: "quran-explained",
    relatedVideo: "ayyatul-kursi-ring-structure",
    tags: ["আয়াতুল কুরসি"],
  },
  "4rCnO1ERbvM": {
    slug: "kursi-owner",
    series: "quran-explained",
    relatedVideo: "ayyatul-kursi-ring-structure",
    tags: ["আয়াতুল কুরসি"],
  },
  "07PZDqUcnyQ": {
    slug: "kursi-no-sleep",
    series: "quran-explained",
    relatedVideo: "ayyatul-kursi-ring-structure",
    tags: ["আয়াতুল কুরসি"],
  },
  "8bb0mEjxW6s": {
    slug: "kursi-beginning-end",
    series: "quran-explained",
    relatedVideo: "ayyatul-kursi-ring-structure",
    tags: ["আয়াতুল কুরসি"],
  },
  "XN8-T3NbEJc": {
    slug: "kursi-secret",
    series: "quran-explained",
    relatedVideo: "ayyatul-kursi-ring-structure",
    tags: ["আয়াতুল কুরসি"],
  },
  jwo9dxcX9Eg: {
    slug: "allah-beside-you",
    series: "islamic-reminders",
    relatedVideo: null,
    tags: ["রিমাইন্ডার", "কুরআন"],
  },
  xB5C3ixDhFo: {
    slug: "thamud-reminder",
    series: "quran-stories",
    relatedVideo: "people-of-thamud",
    tags: ["সামূদ"],
  },
  qwciUKQS_Es: {
    slug: "mystery-of-the-bee",
    series: "islamic-reminders",
    relatedVideo: null,
    tags: ["মৌমাছি", "কুরআন", "বিজ্ঞান"],
  },
  W46ZQJSevEc: {
    slug: "when-you-feel-you-cannot",
    series: "islamic-reminders",
    relatedVideo: null,
    tags: ["সবর", "কুরআন"],
  },
  "3Wxrg8BmHKA": {
    slug: "ashab-fil-beginning",
    series: "quran-stories",
    relatedVideo: "ashab-al-fil",
    tags: ["আসহাবে ফীল"],
  },
  Rd6bzZxr62M: {
    slug: "debt-collector-walked-away",
    series: "hadith-stories",
    relatedVideo: "the-account",
    tags: ["হাদিস"],
  },
  "2KnVarPgztQ": {
    slug: "debt-collector-arrived",
    series: "hadith-stories",
    relatedVideo: "the-account",
    tags: ["হাদিস"],
  },
};

function cleanTitle(title: string) {
  return title.replace(/\s+#\S+/g, "").replace(/\s{2,}/g, " ").trim();
}

function firstParagraphs(description: string | null, count = 3) {
  if (!description) return "";
  const blocks = description
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .filter((block) => !/^#/.test(block))
    .filter((block) => !/subscribe/i.test(block))
    .filter((block) => !/সাবস্ক্রাইব/.test(block));
  return blocks.slice(0, count).join("\n\n");
}

function extractSources(description: string | null) {
  if (!description) return "";
  const lines = description.split("\n").map((line) => line.trim());
  const useful = lines.filter(
    (line) =>
      /quran\.com|sunnah\.com|সহিহ|সূরা|হাদিস|Bukhari|Muslim|NASA|তাফসির/i.test(
        line,
      ) && line.length < 240,
  );
  if (!useful.length) return "";
  return ["## প্রকাশিত তথ্যসূত্র", "", ...useful.map((line) => `- ${line}`)].join(
    "\n",
  );
}

function extractCreativeNotes(description: string | null) {
  if (!description) return "";
  const notes = description
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter((block) =>
      /AI|অ্যানিমেশন|চিত্রায়ণ|পুনর্নির্মাণ|নাট্য|দ্রষ্টব্য|Disclaimer|artistic|dramatized/i.test(
        block,
      ),
    );
  if (!notes.length) return "";
  return ["## প্রকাশিত নির্মাণ-সংক্রান্ত নোট", "", ...notes].join("\n\n");
}

function writeJson(file: string, data: unknown) {
  if (fs.existsSync(file)) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}

function writeText(file: string, data: string) {
  if (!data.trim()) return;
  if (fs.existsSync(file)) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${data.trim()}\n`);
}

for (const video of inventory.videos) {
  const meta = videoCatalog[video.id];
  if (!meta) throw new Error(`Missing catalog entry for video ${video.id}`);
  const dir = path.join(root, "content/videos", meta.slug);
  writeJson(path.join(dir, "metadata.json"), {
    id: `HOH-VID-${video.id}`,
    slug: meta.slug,
    title: cleanTitle(video.title),
    subtitle: meta.subtitle,
    language: "bn",
    series: meta.series,
    episode: null,
    type: "long-video",
    youtubeId: video.id,
    durationSeconds: video.durationSeconds,
    publishedAt: video.uploadDate,
    status: "published",
    featured: Boolean(meta.featured),
    thumbnail: `/thumbnails/${video.id}.webp`,
    heroImage: `/thumbnails/${video.id}.webp`,
    tags: meta.tags,
    relatedShorts: meta.relatedShorts,
    relatedVideos: meta.relatedVideos,
  });
  writeText(path.join(dir, "overview.md"), firstParagraphs(video.description, 4));
  writeText(path.join(dir, "research.md"), extractSources(video.description));
  writeText(
    path.join(dir, "creative-notes.md"),
    extractCreativeNotes(video.description),
  );
}

for (const short of inventory.shorts) {
  const meta = shortCatalog[short.id];
  if (!meta) throw new Error(`Missing catalog entry for short ${short.id}`);
  const dir = path.join(root, "content/shorts", meta.slug);
  writeJson(path.join(dir, "metadata.json"), {
    id: `HOH-SH-${short.id}`,
    slug: meta.slug,
    title: cleanTitle(short.title),
    language: "bn",
    series: meta.series,
    relatedVideo: meta.relatedVideo,
    youtubeId: short.id,
    durationSeconds: short.durationSeconds,
    publishedAt: short.uploadDate,
    status: "published",
    thumbnail: `/thumbnails/${short.id}.webp`,
    tags: meta.tags,
  });
  writeText(path.join(dir, "overview.md"), firstParagraphs(short.description, 3));
}

console.log(
  `Generated ${inventory.videos.length} videos and ${inventory.shorts.length} shorts.`,
);
